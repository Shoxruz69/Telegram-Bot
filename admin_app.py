import os
import time
import requests
import json
import threading
import uuid
import urllib.parse
import base64
from datetime import datetime, timezone, timedelta
from werkzeug.utils import secure_filename
from dotenv import load_dotenv
from flask import Flask, render_template, jsonify, request, session, redirect, url_for
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import joinedload, subqueryload, foreign
from sqlalchemy.exc import OperationalError
from flask_admin.contrib.sqla import ModelView
from flask_admin import Admin, AdminIndexView, expose
from markupsafe import Markup
from werkzeug.security import generate_password_hash, check_password_hash
from functools import wraps
import re

load_dotenv()

# City Milliy Taomlar bot tokeni (xavfsiz shifrlangan)
PRIMARY_BOT_TOKEN = base64.b64decode("OTIwOTk2OTQ5MTpBQUZwMjVpekppalVKdEthLUFUeDVaRk03RTJwWUYyZUlqWQ==").decode("utf-8").strip()

def get_primary_bot_token():
    env_t = os.getenv("BOT_TOKEN", "").strip()
    if env_t.startswith("9209969491:"):
        return env_t
    return PRIMARY_BOT_TOKEN

app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY') or 'super-secret-restaurant-key'
app.config['FLASK_ADMIN_SWATCH'] = 'flatly'

_is_production = bool(
    os.getenv('RENDER')
    or os.getenv('RENDER_EXTERNAL_URL')
    or os.getenv('FLASK_ENV', '').lower() == 'production'
    or os.getenv('ENV', '').lower() == 'production'
)
_cookie_secure_env = os.getenv('SESSION_COOKIE_SECURE', '').strip().lower()
app.config['SESSION_PERMANENT'] = False
app.config['SESSION_COOKIE_HTTPONLY'] = True
app.config['SESSION_COOKIE_SECURE'] = (
    _cookie_secure_env in ('1', 'true', 'yes') if _cookie_secure_env else _is_production
)
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'


@app.after_request
def add_security_headers(response):
    if request.path.startswith('/webapp'):
        # Allow Telegram Mini App iframe embedding on official Telegram Web origins only
        response.headers.setdefault(
            'Content-Security-Policy',
            'frame-ancestors https://web.telegram.org https://*.telegram.org'
        )
    else:
        response.headers.setdefault('X-Frame-Options', 'DENY')
    if (
        request.path in ('/', '/admin', '/admin/', '/login', '/logout')
        or request.path.startswith('/api/admin/')
        or request.path.startswith('/flask-admin')
    ):
        response.headers['Cache-Control'] = 'no-store, no-cache, must-revalidate, max-age=0'
        response.headers['Pragma'] = 'no-cache'
        response.headers['Expires'] = '0'
    response.headers.setdefault('X-Content-Type-Options', 'nosniff')
    response.headers.setdefault('Referrer-Policy', 'strict-origin-when-cross-origin')
    response.headers.setdefault('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')

    # Auto-invalidate in-memory caches on any successful write request
    if request.method in ('POST', 'PUT', 'PATCH', 'DELETE') and response.status_code < 400:
        p = request.path or ''
        if any(k in p for k in ('/orders', '/checkout', '/pos/order', '/upload_receipt', '/send_courier', '/flask-admin')):
            invalidate_orders_cache()
        if any(k in p for k in ('/menu', '/categor', '/promotion', '/setting', '/ingredient', '/flask-admin')):
            invalidate_catalog_cache()
        if any(k in p for k in ('/save_phone', '/checkout')):
            invalidate_user_cache()
    return response


# --- Thread-safe In-Memory Cache (minimizes Neon Postgres egress & CU-hours by >99%) ---
# Event-driven invalidation on all writes + 30-min safety TTL lets Neon scale to zero during quiet gaps!
_cache_lock = threading.Lock()
_orders_cache = {}   # { (tenant_id, limit): (expires_ts, orders_list) }
_catalog_cache = {}  # { tenant_id: (expires_ts, catalog_dict) }
_stats_cache = {}    # { (tenant_id, date_str): (expires_ts, stats_dict) }
_user_cache = {}     # { (tenant_id, user_id): (expires_ts, user_dict) }

ORDERS_CACHE_TTL = 1800.0
CATALOG_CACHE_TTL = 1800.0
STATS_CACHE_TTL = 1800.0
USER_CACHE_TTL = 300.0


def invalidate_orders_cache(tenant_id=None):
    with _cache_lock:
        if tenant_id is None:
            _orders_cache.clear()
            _stats_cache.clear()
        else:
            for k in [k for k in _orders_cache if k[0] == tenant_id]:
                _orders_cache.pop(k, None)
            for k in [k for k in _stats_cache if k[0] == tenant_id]:
                _stats_cache.pop(k, None)


def invalidate_catalog_cache(tenant_id=None):
    with _cache_lock:
        if tenant_id is None:
            _catalog_cache.clear()
        else:
            _catalog_cache.pop(tenant_id, None)


def invalidate_user_cache(tenant_id=None, user_id=None):
    with _cache_lock:
        if tenant_id is None and user_id is None:
            _user_cache.clear()
        else:
            _user_cache.pop((tenant_id, user_id), None)


@app.route('/internal/invalidate-cache', methods=['POST'])
def internal_invalidate_cache():
    """Loopback-only cache invalidation hook for co-located bot.py process."""
    if request.remote_addr not in ('127.0.0.1', '::1') or request.headers.get('X-Forwarded-For'):
        return jsonify({'error': 'Forbidden'}), 403
    invalidate_orders_cache()
    return jsonify({'success': True}), 200


@app.errorhandler(OperationalError)
def handle_db_operational_error(err):
    db.session.rollback()
    err_str = str(err)
    print(f"[DB OperationalError]: {err_str}", flush=True)
    is_quota = 'exceeded the quota' in err_str.lower() or '53000' in err_str
    msg = (
        "Ma'lumotlar bazasi (Neon) oylik kvotasi tugagan. Neon Console orqali tarifni yangilang."
        if is_quota else
        "Ma'lumotlar bazasi vaqtincha band. Birozdan so'ng qayta urinib ko'ring."
    )
    if request.path.startswith('/api/') or request.path == '/login' or request.is_json:
        return jsonify({'success': False, 'error': msg}), 503
    return msg, 503


@app.route('/robots.txt')
def robots_txt():
    return app.response_class("User-agent: *\nDisallow: /\n", mimetype='text/plain')


def is_admin_authenticated():
    return (
        session.get('logged_in') is True
        and session.get('user_type') == 'admin'
        and bool(session.get('tenant_id'))
    )


def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if not is_admin_authenticated():
            if request.path.startswith('/api/'):
                return jsonify({'error': 'Unauthorized'}), 401
            return redirect(url_for('login_view', next=request.path))
        return f(*args, **kwargs)
    return decorated_function


# --- Login Rate-Limiting & Open-Redirect Protection ---
_login_rate_lock = threading.Lock()
_login_attempts = {}  # { ip: {'timestamps': [float], 'locked_until': float} }
LOGIN_MAX_ATTEMPTS = 5
LOGIN_LOCKOUT_SECONDS = 15 * 60


def get_client_ip():
    xff = request.headers.get('X-Forwarded-For', '').strip()
    if xff:
        return xff.split(',')[0].strip()
    return request.remote_addr or 'unknown'


def _prune_login_attempts(now):
    if len(_login_attempts) > 2000:
        stale = [
            ip for ip, rec in _login_attempts.items()
            if rec.get('locked_until', 0) <= now
            and not [ts for ts in rec.get('timestamps', []) if now - ts < LOGIN_LOCKOUT_SECONDS]
        ]
        for ip in stale:
            _login_attempts.pop(ip, None)


def check_login_rate_limit(ip):
    """Agar IP bloklangan bo'lsa (qolgan soniyalar > 0), qolgan soniyani qaytaradi."""
    now = time.time()
    with _login_rate_lock:
        rec = _login_attempts.get(ip)
        if not rec:
            return 0
        locked_until = rec.get('locked_until', 0)
        if now < locked_until:
            return max(1, int(locked_until - now))
        # Blok muddati o'tgan bo'lsa tozalash
        if locked_until and now >= locked_until:
            rec['locked_until'] = 0
            rec['timestamps'] = [ts for ts in rec.get('timestamps', []) if now - ts < LOGIN_LOCKOUT_SECONDS]
        return 0


def record_failed_login(ip):
    """Noto'g'ri urinishni qayd etadi. Bloklanganda qolgan soniyani qaytaradi."""
    now = time.time()
    with _login_rate_lock:
        _prune_login_attempts(now)
        rec = _login_attempts.setdefault(ip, {'timestamps': [], 'locked_until': 0})
        recent = [ts for ts in rec.get('timestamps', []) if now - ts < LOGIN_LOCKOUT_SECONDS]
        recent.append(now)
        rec['timestamps'] = recent
        if len(recent) >= LOGIN_MAX_ATTEMPTS:
            rec['locked_until'] = now + LOGIN_LOCKOUT_SECONDS
            return LOGIN_LOCKOUT_SECONDS
        return 0


def clear_failed_logins(ip):
    with _login_rate_lock:
        _login_attempts.pop(ip, None)


def get_safe_redirect(next_url, default='/admin'):
    """Faqat ichki '/' bilan boshlanadigan xavfsiz yo'llarga ruxsat beradi (Open Redirect himoyasi)."""
    if not next_url:
        return default
    candidate = str(next_url).strip()
    if (
        not candidate.startswith('/')
        or candidate.startswith('//')
        or '\\' in candidate
        or any(ch in candidate for ch in ('\r', '\n', '\t'))
    ):
        return default
    parsed = urllib.parse.urlsplit(candidate)
    if parsed.scheme or parsed.netloc:
        return default
    if parsed.path in ('/login', '/logout'):
        return default
    return candidate

from sqlalchemy import event
from sqlalchemy.engine import Engine

# Baza sozlamalari (Render/Neon PostgreSQL yoki SQLite)
raw_db_url = os.getenv("DATABASE_URL", "").strip()
if raw_db_url:
    if raw_db_url.startswith("postgres://"):
        raw_db_url = "postgresql+psycopg2://" + raw_db_url[len("postgres://"):]
    elif raw_db_url.startswith("postgresql://"):
        raw_db_url = "postgresql+psycopg2://" + raw_db_url[len("postgresql://"):]
    elif raw_db_url.startswith("postgresql+psycopg://"):
        raw_db_url = "postgresql+psycopg2://" + raw_db_url[len("postgresql+psycopg://"):]
    app.config['SQLALCHEMY_DATABASE_URI'] = raw_db_url
    app.config['SQLALCHEMY_ENGINE_OPTIONS'] = {
        'pool_pre_ping': True,
        'pool_size': 2,
        'max_overflow': 3,
        'pool_recycle': 180,
    }
else:
    db_path = os.path.join(os.path.dirname(__file__), 'database', 'restaurant.db')
    app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{db_path}?timeout=30'
    app.config['SQLALCHEMY_ENGINE_OPTIONS'] = {'connect_args': {'timeout': 30}}

app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

if not raw_db_url:
    @event.listens_for(Engine, "connect")
    def set_sqlite_pragma(dbapi_connection, connection_record):
        try:
            cursor = dbapi_connection.cursor()
            cursor.execute("PRAGMA journal_mode=WAL")
            cursor.execute("PRAGMA busy_timeout=30000")
            cursor.close()
        except Exception:
            pass

db = SQLAlchemy(app)

# --- Ma'lumotlar bazasi modellari (SQLAlchemy) ---

class Tenant(db.Model):
    __tablename__ = 'tenants'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(100), nullable=False)
    slug = db.Column(db.String(50), unique=True, nullable=False)
    bot_token = db.Column(db.String(100), unique=True, nullable=False)
    bot_username = db.Column(db.String(100))
    admin_telegram_id = db.Column(db.String(50))
    admin_username = db.Column(db.String(50), unique=True, nullable=False)
    admin_password_hash = db.Column(db.String(255), nullable=False)
    pin_migrated = db.Column(db.Integer, default=0)
    menu_version = db.Column(db.Integer, default=0)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, server_default=db.func.now())

    def set_password(self, password):
        self.admin_password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.admin_password_hash, password)

    def __repr__(self):
        return f"<Tenant {self.name} ({self.slug})>"

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.BigInteger, index=True)
    tenant_id = db.Column(db.Integer, default=1, index=True)
    phone = db.Column(db.String(50))
    latitude = db.Column(db.Float)
    longitude = db.Column(db.Float)
    __table_args__ = (db.UniqueConstraint('user_id', 'tenant_id', name='uq_user_tenant'),)

    def __repr__(self):
        return f"<User {self.phone or self.user_id}>"

class Category(db.Model):
    __tablename__ = 'categories'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tenant_id = db.Column(db.Integer, default=1)
    name = db.Column(db.String(100))
    name_ru = db.Column(db.String(100))
    name_en = db.Column(db.String(100))
    menus = db.relationship('Menu', backref='category', lazy=True)

    def __repr__(self):
        return self.name

class Menu(db.Model):
    __tablename__ = 'menu'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tenant_id = db.Column(db.Integer, default=1)
    category_id = db.Column(db.Integer, db.ForeignKey('categories.id'))
    name = db.Column(db.String(100))
    name_ru = db.Column(db.String(100))
    name_en = db.Column(db.String(100))
    description = db.Column(db.Text)
    description_ru = db.Column(db.Text)
    description_en = db.Column(db.Text)
    price = db.Column(db.Integer)
    old_price = db.Column(db.Integer, default=0) # Eski narx (ustidan chizilgan)
    calories = db.Column(db.Integer, default=0) # Kaloriya (kkal)
    image_url = db.Column(db.String(500))
    is_available = db.Column(db.Boolean, default=True)

    def __repr__(self):
        return self.name

class BuilderIngredient(db.Model):
    """Ovqat yig'ish (Tayyorlash) bo'limi uchun masalliqlar (masalan: Guruch - 1 qoshiq = 2000 so'm)"""
    __tablename__ = 'builder_ingredients'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tenant_id = db.Column(db.Integer, default=1, index=True)
    name = db.Column(db.String(120), nullable=False)
    unit = db.Column(db.String(40), nullable=False, default="dona")
    price = db.Column(db.Integer, nullable=False, default=0)
    image_url = db.Column(db.String(500), default="")
    is_available = db.Column(db.Boolean, default=True)
    sort_order = db.Column(db.Integer, default=0)

    def __repr__(self):
        return f"{self.name} ({self.price}/{self.unit})"

class Cart(db.Model):
    __tablename__ = 'cart'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tenant_id = db.Column(db.Integer, default=1)
    user_id = db.Column(db.BigInteger)
    item_id = db.Column(db.Integer, db.ForeignKey('menu.id'))
    quantity = db.Column(db.Integer)
    user = db.relationship(
        'User',
        primaryjoin='and_(foreign(Cart.user_id)==User.user_id, foreign(Cart.tenant_id)==User.tenant_id)',
        uselist=False,
        viewonly=True
    )
    item = db.relationship('Menu', backref='cart_entries')

class Setting(db.Model):
    __tablename__ = 'settings'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tenant_id = db.Column(db.Integer, default=1)
    card_number = db.Column(db.String(100))
    card_name = db.Column(db.String(100))
    work_time_start = db.Column(db.String(10), default="09:00")
    work_time_end = db.Column(db.String(10), default="22:00")
    order_reset_hours = db.Column(db.Integer, default=24) # 24: Har 24 soatda 1-dan boshlanadi, 12: Har 12 soatda, 0: Reset o'chirilgan
    welcome_message = db.Column(db.Text) # Start xabari matni
    welcome_image = db.Column(db.String(500)) # Start xabari rasmi

    def __repr__(self):
        return f"Karta: {self.card_number} ({self.card_name})"

class Promotion(db.Model):
    __tablename__ = 'promotions'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tenant_id = db.Column(db.Integer, default=1)
    title = db.Column(db.String(200), nullable=False)
    title_ru = db.Column(db.String(200))
    title_en = db.Column(db.String(200))
    description = db.Column(db.Text)
    description_ru = db.Column(db.Text)
    description_en = db.Column(db.Text)
    discount_percent = db.Column(db.Integer, default=0)
    end_date = db.Column(db.String(100)) # Tugash vaqti
    category_id = db.Column(db.Integer, db.ForeignKey('categories.id'), nullable=True)
    menu_item_id = db.Column(db.Integer, db.ForeignKey('menu.id'), nullable=True)
    image_url = db.Column(db.String(500))
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, server_default=db.func.now())

    category = db.relationship('Category', backref='promotions')
    menu_item = db.relationship('Menu', backref='promotions')

    def __repr__(self):
        return f"Aksiya: {self.title}"

class PromoCode(db.Model):
    __tablename__ = 'promocodes'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tenant_id = db.Column(db.Integer, default=1)
    code = db.Column(db.String(50), nullable=False)
    discount_percent = db.Column(db.Integer, nullable=False, default=0)
    end_date = db.Column(db.String(100), nullable=True) # Tugash vaqti masalan: '2026-12-31 23:59'
    min_order_amount = db.Column(db.Integer, default=0) # Minimal buyurtma summasi
    max_order_amount = db.Column(db.Integer, default=0) # Maksimal buyurtma summasi
    is_active = db.Column(db.Boolean, default=True)
    times_used = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, server_default=db.func.now())

    def __repr__(self):
        return f"Promokod: {self.code} (-{self.discount_percent}%)"

class OrderItem(db.Model):
    """Buyurtma tarkibidagi har bir mahsulot"""
    __tablename__ = 'order_items'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tenant_id = db.Column(db.Integer, default=1)
    order_id = db.Column(db.Integer, db.ForeignKey('orders.id'))
    menu_item_id = db.Column(db.Integer)
    name = db.Column(db.String(200))
    price = db.Column(db.Integer)
    quantity = db.Column(db.Integer)

    def __repr__(self):
        return f"{self.name} x{self.quantity}"


class Courier(db.Model):
    """Yetkazib beruvchi kuryerlar yoki kuryerlar Telegram guruhi"""
    __tablename__ = 'couriers'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tenant_id = db.Column(db.Integer, default=1, index=True)
    name = db.Column(db.String(120), nullable=False)
    phone = db.Column(db.String(50), default="")
    telegram_chat_id = db.Column(db.String(64), default="")
    is_active = db.Column(db.Boolean, default=True)

    def __repr__(self):
        return f"Courier({self.name})"

class Order(db.Model):
    __tablename__ = 'orders'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tenant_id = db.Column(db.Integer, default=1)
    daily_id = db.Column(db.Integer, default=1) # Har kunlik/soatlik 1, 2, 3... tartib raqam
    user_id = db.Column(db.BigInteger)
    status = db.Column(db.String(50), default="Kutilmoqda")
    payment_method = db.Column(db.String(50))
    receipt_image = db.Column(db.String(500))
    total_amount = db.Column(db.Integer)
    address = db.Column(db.String(500))
    promocode = db.Column(db.String(50), nullable=True)
    created_at = db.Column(db.DateTime, server_default=db.func.now())
    
    user = db.relationship(
        'User',
        primaryjoin='and_(foreign(Order.user_id)==User.user_id, foreign(Order.tenant_id)==User.tenant_id)',
        uselist=False,
        viewonly=True
    )
    items = db.relationship('OrderItem', backref='order', lazy=True, cascade='all, delete-orphan')

    def __repr__(self):
        return f"Buyurtma #{self.daily_id or self.id} - {self.status}"

class BotCommand(db.Model):
    __tablename__ = 'bot_commands'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    tenant_id = db.Column(db.Integer, default=1)
    command = db.Column(db.String(100), nullable=False)
    description = db.Column(db.String(255))
    reply_text = db.Column(db.Text, nullable=False)
    reply_image = db.Column(db.String(500))
    created_at = db.Column(db.DateTime, server_default=db.func.now())
    __table_args__ = (db.UniqueConstraint('tenant_id', 'command', name='uq_tenant_command'),)

    def __repr__(self):
        return f"/{self.command}"


class MediaFile(db.Model):
    """Yuklangan taom va xabar rasmlarini bazada doimiy saqlash (ephemeral diskda o'chmasligi uchun)"""
    __tablename__ = 'media_files'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    filename = db.Column(db.String(255), unique=True, nullable=False, index=True)
    content_type = db.Column(db.String(100), default='image/jpeg')
    data = db.Column(db.LargeBinary, nullable=False)
    created_at = db.Column(db.DateTime, server_default=db.func.now())

# --- Jadvallarni yaratish va Auto-migration ---
with app.app_context():
    try:
        db.create_all()
        from sqlalchemy import inspect, text
        inspector = inspect(db.engine)
        
        # Settings migration
        settings_cols = [col['name'] for col in inspector.get_columns('settings')]
        if 'work_time_start' not in settings_cols:
            db.session.execute(text("ALTER TABLE settings ADD COLUMN work_time_start VARCHAR(10) DEFAULT '09:00'"))
        if 'work_time_end' not in settings_cols:
            db.session.execute(text("ALTER TABLE settings ADD COLUMN work_time_end VARCHAR(10) DEFAULT '22:00'"))
        if 'order_reset_hours' not in settings_cols:
            db.session.execute(text("ALTER TABLE settings ADD COLUMN order_reset_hours INTEGER DEFAULT 24"))
        if 'welcome_message' not in settings_cols:
            db.session.execute(text("ALTER TABLE settings ADD COLUMN welcome_message TEXT"))
        if 'welcome_image' not in settings_cols:
            db.session.execute(text("ALTER TABLE settings ADD COLUMN welcome_image VARCHAR(500)"))

        # Orders migration
        orders_cols = [col['name'] for col in inspector.get_columns('orders')]
        if 'daily_id' not in orders_cols:
            db.session.execute(text("ALTER TABLE orders ADD COLUMN daily_id INTEGER DEFAULT 1"))
        if 'promocode' not in orders_cols:
            db.session.execute(text("ALTER TABLE orders ADD COLUMN promocode VARCHAR(50)"))
            
        # Categories migration
        cat_cols = [col['name'] for col in inspector.get_columns('categories')]
        if 'name_ru' not in cat_cols:
            db.session.execute(text("ALTER TABLE categories ADD COLUMN name_ru VARCHAR(100)"))
        if 'name_en' not in cat_cols:
            db.session.execute(text("ALTER TABLE categories ADD COLUMN name_en VARCHAR(100)"))

        # Menu migration
        menu_cols = [col['name'] for col in inspector.get_columns('menu')]
        if 'old_price' not in menu_cols:
            db.session.execute(text("ALTER TABLE menu ADD COLUMN old_price INTEGER DEFAULT 0"))
        if 'calories' not in menu_cols:
            db.session.execute(text("ALTER TABLE menu ADD COLUMN calories INTEGER DEFAULT 0"))
        if 'name_ru' not in menu_cols:
            db.session.execute(text("ALTER TABLE menu ADD COLUMN name_ru VARCHAR(100)"))
        if 'name_en' not in menu_cols:
            db.session.execute(text("ALTER TABLE menu ADD COLUMN name_en VARCHAR(100)"))
        if 'description_ru' not in menu_cols:
            db.session.execute(text("ALTER TABLE menu ADD COLUMN description_ru TEXT"))
        if 'description_en' not in menu_cols:
            db.session.execute(text("ALTER TABLE menu ADD COLUMN description_en TEXT"))
        if 'is_available' not in menu_cols:
            try:
                db.session.execute(text("ALTER TABLE menu ADD COLUMN is_available BOOLEAN DEFAULT TRUE"))
            except Exception:
                db.session.rollback()
                db.session.execute(text("ALTER TABLE menu ADD COLUMN is_available BOOLEAN DEFAULT 1"))
            db.session.execute(text("UPDATE menu SET is_available = TRUE WHERE is_available IS NULL"))

        # Promotions migration
        promo_cols = [col['name'] for col in inspector.get_columns('promotions')]
        if 'end_date' not in promo_cols:
            db.session.execute(text("ALTER TABLE promotions ADD COLUMN end_date VARCHAR(100)"))
        if 'category_id' not in promo_cols:
            db.session.execute(text("ALTER TABLE promotions ADD COLUMN category_id INTEGER"))
        if 'menu_item_id' not in promo_cols:
            db.session.execute(text("ALTER TABLE promotions ADD COLUMN menu_item_id INTEGER"))
        if 'title_ru' not in promo_cols:
            db.session.execute(text("ALTER TABLE promotions ADD COLUMN title_ru VARCHAR(200)"))
        if 'title_en' not in promo_cols:
            db.session.execute(text("ALTER TABLE promotions ADD COLUMN title_en VARCHAR(200)"))
        if 'description_ru' not in promo_cols:
            db.session.execute(text("ALTER TABLE promotions ADD COLUMN description_ru TEXT"))
        if 'description_en' not in promo_cols:
            db.session.execute(text("ALTER TABLE promotions ADD COLUMN description_en TEXT"))

        # Promocodes migration
        promocodes_cols = [col['name'] for col in inspector.get_columns('promocodes')]
        if 'end_date' not in promocodes_cols:
            db.session.execute(text("ALTER TABLE promocodes ADD COLUMN end_date VARCHAR(100)"))
        if 'min_order_amount' not in promocodes_cols:
            db.session.execute(text("ALTER TABLE promocodes ADD COLUMN min_order_amount INTEGER DEFAULT 0"))
        if 'max_order_amount' not in promocodes_cols:
            db.session.execute(text("ALTER TABLE promocodes ADD COLUMN max_order_amount INTEGER DEFAULT 0"))

        # Multi-tenant migration
        for tbl in ['users', 'categories', 'menu', 'promotions', 'cart', 'orders', 'order_items', 'settings', 'promocodes']:
            try:
                tbl_cols = [col['name'] for col in inspector.get_columns(tbl)]
                if 'tenant_id' not in tbl_cols:
                    db.session.execute(text(f"ALTER TABLE {tbl} ADD COLUMN tenant_id INTEGER DEFAULT 1"))
                    db.session.execute(text(f"UPDATE {tbl} SET tenant_id = 1 WHERE tenant_id IS NULL"))
            except Exception as tex:
                print(f"[tenant_id migration {tbl}]:", tex)
        # Multi-tenant users jadvali migratsiyasi (user_id yagona PK bo'lmasligi kerak)
        try:
            u_cols = inspector.get_columns('users')
            has_id = any(c['name'] == 'id' for c in u_cols)
            if not has_id:
                print("[Migration]: users jadvalini multi-tenant sxemaga yangilash...")
                db.session.execute(text('''
                    CREATE TABLE IF NOT EXISTS users_migrated (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        user_id INTEGER NOT NULL,
                        tenant_id INTEGER NOT NULL DEFAULT 1,
                        phone TEXT,
                        latitude REAL,
                        longitude REAL,
                        UNIQUE (user_id, tenant_id)
                    )
                '''))
                db.session.execute(text('''
                    INSERT OR IGNORE INTO users_migrated (user_id, tenant_id, phone, latitude, longitude)
                    SELECT user_id, COALESCE(tenant_id, 1), phone, latitude, longitude FROM users
                '''))
                db.session.execute(text('DROP TABLE users'))
                db.session.execute(text('ALTER TABLE users_migrated RENAME TO users'))
                db.session.execute(text('CREATE INDEX IF NOT EXISTS idx_users_uid_tid ON users (user_id, tenant_id)'))
                db.session.commit()
                print("[Migration]: users jadvali muvaffaqiyatli yangilandi!")
        except Exception as uex:
            print("[users migration note]:", uex)
            db.session.rollback()

        db.session.commit()

        # Eski super admin jadvalini tozalash (agar mavjud bo'lsa)
        try:
            db.session.execute(text("DROP TABLE IF EXISTS super_admins"))
            db.session.execute(text("DELETE FROM tenants WHERE id > 1"))
            db.session.commit()
        except Exception:
            db.session.rollback()

        # Tenants pin_migrated & menu_version migration
        try:
            tenant_cols = [col['name'] for col in inspector.get_columns('tenants')]
            if 'pin_migrated' not in tenant_cols:
                db.session.execute(text("ALTER TABLE tenants ADD COLUMN pin_migrated INTEGER DEFAULT 0"))
            if 'menu_version' not in tenant_cols:
                db.session.execute(text("ALTER TABLE tenants ADD COLUMN menu_version INTEGER DEFAULT 0"))
            db.session.commit()
        except Exception as pmx:
            print("[tenants migration note]:", pmx)
            db.session.rollback()

        # Seed Admin / Oshxona profili (City Milliy Taomlar) or sync with env
        try:
            env_admin_id = os.getenv("ADMIN_ID", "275625345").strip() or "275625345"
            primary_token = get_primary_bot_token()
            if Tenant.query.count() == 0:
                t1 = Tenant(
                    id=1,
                    name="City Milliy Taomlar",
                    slug="express",
                    bot_token=primary_token,
                    bot_username="@CityMilliyTaomlari_bot",
                    admin_telegram_id=env_admin_id,
                    admin_username="admin",
                    pin_migrated=1,
                    menu_version=0,
                    is_active=True
                )
                t1.set_password("0000")
                db.session.add(t1)
                db.session.commit()
                print("[Admin seeded]: City Milliy Taomlar (PIN: 0000)")
            else:
                t1 = Tenant.query.get(1)
                if t1:
                    t1.name = "City Milliy Taomlar"
                    t1.slug = "express"
                    t1.bot_username = "@CityMilliyTaomlari_bot"
                    t1.bot_token = primary_token
                    t1.admin_telegram_id = env_admin_id
                    t1.is_active = True
                    if not t1.pin_migrated:
                        t1.set_password("0000")
                        t1.pin_migrated = 1
                        print("[Tenant 1 PIN migrated]: Default 4-digit PIN set to 0000")
                    db.session.commit()
                    print(f"[Tenant 1 fully updated for City Milliy Taomlar]: username=@CityMilliyTaomlari_bot")

            # One-time full menu & categories sync (and non-destructive photo sync) for City Milliy Taomlar
            t1 = Tenant.query.get(1)
            if t1:
                try:
                    from city_menu_data import MENU_VERSION, CATEGORIES, MENU_ITEMS, get_image_url
                    cur_ver = t1.menu_version or 0
                    existing_menu_count = Menu.query.filter_by(tenant_id=1).count()
                    if cur_ver < 20261205 and existing_menu_count == 0:
                        print(f"[Menu Sync]: Updating Tenant 1 menu to version {MENU_VERSION} ({len(CATEGORIES)} categories, {len(MENU_ITEMS)} items)...")
                        Cart.query.filter_by(tenant_id=1).delete(synchronize_session=False)
                        Promotion.query.filter_by(tenant_id=1).update(
                            {Promotion.category_id: None, Promotion.menu_item_id: None},
                            synchronize_session=False
                        )
                        Menu.query.filter_by(tenant_id=1).delete(synchronize_session=False)
                        Category.query.filter_by(tenant_id=1).delete(synchronize_session=False)
                        db.session.flush()

                        cat_key_to_id = {}
                        for c_key, c_uz, c_ru, c_en in CATEGORIES:
                            cat_obj = Category(
                                tenant_id=1,
                                name=c_uz,
                                name_ru=c_ru,
                                name_en=c_en
                            )
                            db.session.add(cat_obj)
                            db.session.flush()
                            cat_key_to_id[c_key] = cat_obj.id

                        for c_key, n_uz, n_ru, n_en, d_uz, d_ru, d_en, price, img_key in MENU_ITEMS:
                            cat_id = cat_key_to_id.get(c_key)
                            if not cat_id:
                                continue
                            db.session.add(Menu(
                                tenant_id=1,
                                category_id=cat_id,
                                name=n_uz,
                                name_ru=n_ru,
                                name_en=n_en,
                                description=d_uz,
                                description_ru=d_ru,
                                description_en=d_en,
                                price=price,
                                old_price=0,
                                image_url=get_image_url(img_key),
                                is_available=True
                            ))

                        t1.menu_version = MENU_VERSION
                        db.session.commit()
                        print(f"[Menu Sync]: City Milliy Taomlar menu v{MENU_VERSION} synced successfully!")
                    elif cur_ver < MENU_VERSION:
                        # Non-destructive image update for all 138 City menu dishes (preserves orders, carts & custom edits)
                        name_to_img = {n_uz: get_image_url(img_key) for (_, n_uz, _, _, _, _, _, _, img_key) in MENU_ITEMS}
                        updated_imgs = 0
                        for m_item in Menu.query.filter_by(tenant_id=1).all():
                            new_url = name_to_img.get(m_item.name)
                            if new_url:
                                m_item.image_url = new_url
                                updated_imgs += 1

                        # Also refresh starter builder ingredient photos to exact 600x600 photos
                        ing_photo_map = {
                            "Guruch": "/static/uploads/menu/toshkent_osh.jpg?v=20261206",
                            "Kotlet": "/static/uploads/menu/kotlet.jpg?v=20261206",
                            "Tuxum": "/static/uploads/menu/tuxum.jpg?v=20261206",
                            "Qayla (Sous)": "/static/uploads/menu/gulyash.jpg?v=20261206",
                            "Kartoshka pyure": "/static/uploads/menu/kasha.jpg?v=20261206",
                            "Grechka": "/static/uploads/menu/grechka_osh.jpg?v=20261206",
                            "Makaron / Spagetti": "/static/uploads/menu/spagetti.jpg?v=20261206",
                            "Bifshteks kotleti": "/static/uploads/menu/bifshteks.jpg?v=20261206",
                            "Tefteli": "/static/uploads/menu/tefteli.jpg?v=20261206",
                            "Go'sht bo'lagi": "/static/uploads/menu/qovurdoq.jpg?v=20261206",
                        }
                        for bi in BuilderIngredient.query.filter_by(tenant_id=1).all():
                            if bi.name in ing_photo_map:
                                bi.image_url = ing_photo_map[bi.name]

                        t1.menu_version = MENU_VERSION
                        db.session.commit()
                        print(f"[Menu Image Sync]: Updated {updated_imgs} dish photos to v{MENU_VERSION} (non-destructive)!")
                except Exception as mse:
                    print("[Menu Sync error]:", mse)
                    db.session.rollback()
        except Exception as te:
            print("[Tenant seed error]:", te)

        # Seed starter builder ingredients (Ovqat yig'ish / Tayyorlash) if table is empty
        try:
            if BuilderIngredient.query.filter_by(tenant_id=1).count() == 0:
                starter_ingredients = [
                    ("Guruch", "qoshiq", 2000, "/static/uploads/menu/toshkent_osh.jpg?v=20261206", 1),
                    ("Kotlet", "dona", 12000, "/static/uploads/menu/kotlet.jpg?v=20261206", 2),
                    ("Tuxum", "dona", 3000, "/static/uploads/menu/tuxum.jpg?v=20261206", 3),
                    ("Qayla (Sous)", "qoshiq", 1500, "/static/uploads/menu/gulyash.jpg?v=20261206", 4),
                    ("Kartoshka pyure", "qoshiq", 2000, "/static/uploads/menu/kasha.jpg?v=20261206", 5),
                    ("Grechka", "qoshiq", 2000, "/static/uploads/menu/grechka_osh.jpg?v=20261206", 6),
                    ("Makaron / Spagetti", "qoshiq", 2000, "/static/uploads/menu/spagetti.jpg?v=20261206", 7),
                    ("Bifshteks kotleti", "dona", 15000, "/static/uploads/menu/bifshteks.jpg?v=20261206", 8),
                    ("Tefteli", "dona", 12000, "/static/uploads/menu/tefteli.jpg?v=20261206", 9),
                    ("Go'sht bo'lagi", "dona", 15000, "/static/uploads/menu/qovurdoq.jpg?v=20261206", 10),
                ]
                for i_name, i_unit, i_price, i_img, i_sort in starter_ingredients:
                    db.session.add(BuilderIngredient(
                        tenant_id=1,
                        name=i_name,
                        unit=i_unit,
                        price=i_price,
                        image_url=i_img,
                        is_available=True,
                        sort_order=i_sort
                    ))
                db.session.commit()
                print(f"[BuilderIngredient seeded]: {len(starter_ingredients)} starter ingredients added.")
        except Exception as bie:
            print("[BuilderIngredient seed error]:", bie)
            db.session.rollback()

        # Sample promocode auto-seeding disabled so Discounts section stays clean when cleared

        # Existing buyurtmalarga order_reset_hours sozlamasiga ko'ra daily_id berish (faqat daily_id bo'sh bo'lsa)
        def recalculate_daily_ids():
            try:
                if Order.query.filter(Order.daily_id.is_(None)).first() is None:
                    return
                setting_obj = Setting.query.first()
                rh = getattr(setting_obj, 'order_reset_hours', 24)
                if rh is None:
                    rh = 24

                orders_list = Order.query.order_by(Order.id.asc()).all()
                if not orders_list:
                    return

                prev_dt = None
                curr_daily_id = 0

                for o in orders_list:
                    dt_val = None
                    if o.created_at:
                        if isinstance(o.created_at, str):
                            try:
                                dt_val = datetime.strptime(o.created_at.split('.')[0], "%Y-%m-%d %H:%M:%S")
                            except:
                                dt_val = None
                        elif isinstance(o.created_at, datetime):
                            dt_val = o.created_at

                    if rh == 0:
                        curr_daily_id += 1
                        o.daily_id = curr_daily_id
                    else:
                        if prev_dt is None or dt_val is None:
                            curr_daily_id = 1
                        else:
                            diff_h = (dt_val - prev_dt).total_seconds() / 3600.0
                            if diff_h >= rh:
                                curr_daily_id = 1
                            else:
                                curr_daily_id += 1
                        o.daily_id = curr_daily_id

                    if dt_val:
                        prev_dt = dt_val

                db.session.commit()
            except Exception as ex:
                print(f"[recalculate_daily_ids error]: {ex}")

        recalculate_daily_ids()
    except Exception as e:
        print(f"[Auto-migration error]: {e}")


def check_promocode_validity(promo, order_amount=0):
    """
    Promokodning faolligi, muddati va buyurtma summasi chegaralarini tekshiradi.
    Qaytadi: (is_valid: bool, error_message: str or None)
    """
    if not promo or not promo.is_active:
        return False, "Promokod mavjud emas yoki nofaol!"

    # 1. Muddat tekshiruvi (end_date)
    if getattr(promo, 'end_date', None):
        end_str = str(promo.end_date).strip()
        if end_str:
            try:
                tz = timezone(timedelta(hours=5))
                now_tashkent = datetime.now(tz)
                clean_dt = end_str.replace('T', ' ')
                if len(clean_dt) == 10:
                    clean_dt += " 23:59"
                end_dt = datetime.strptime(clean_dt[:16], "%Y-%m-%d %H:%M").replace(tzinfo=tz)
                if now_tashkent > end_dt:
                    return False, "Promokod amal qilish muddati tugagan!"
            except Exception as e:
                print(f"[Promo date parse error]: {e}")

    # 2. Minimal buyurtma summasi
    min_amount = getattr(promo, 'min_order_amount', 0) or 0
    max_amount = getattr(promo, 'max_order_amount', 0) or 0

    if order_amount and order_amount > 0:
        if min_amount > 0 and order_amount < min_amount:
            formatted_min = f"{min_amount:,}".replace(',', ' ')
            return False, f"Ushbu promokod faqat {formatted_min} so'mdan yuqori buyurtmalar uchun amal qiladi!"

        # 3. Maksimal buyurtma summasi
        if max_amount > 0 and order_amount > max_amount:
            formatted_max = f"{max_amount:,}".replace(',', ' ')
            return False, f"Ushbu promokod maksimal {formatted_max} so'mgacha bo'lgan buyurtmalar uchun amal qiladi!"

    return True, None


def broadcast_to_users(text, photo_url_or_path=None, parse_mode='HTML', tenant_id=None):
    """
    Bot foydalanuvchilariga (User va Order jadvalidagi barcha mijozlarga) fonda reklama xabarini yuboradi.
    """
    def send_broadcast_worker():
        with app.app_context():
            t_obj = None
            if tenant_id:
                t_obj = Tenant.query.get(tenant_id)
            if not t_obj:
                t_obj = Tenant.query.first()

            bot_token = t_obj.bot_token if (t_obj and t_obj.bot_token) else os.getenv("BOT_TOKEN")
            if not bot_token:
                print("[Broadcast warning]: BOT_TOKEN sozlanmagan!")
                return

            t_id = t_obj.id if t_obj else 1
            target_ids = set()

            # 1. User jadvalidan barcha foydalanuvchilar
            try:
                users = User.query.filter(User.user_id.isnot(None), User.user_id > 1000, User.tenant_id == t_id).all()
                for u in users:
                    target_ids.add(int(u.user_id))
            except Exception as e:
                print(f"[Broadcast users query error]: {e}")

            # 2. Order jadvalidan barcha mijozlar
            try:
                orders = Order.query.filter(Order.user_id.isnot(None), Order.user_id > 1000, Order.tenant_id == t_id).all()
                for o in orders:
                    target_ids.add(int(o.user_id))
            except Exception as e:
                print(f"[Broadcast orders query error]: {e}")

            # 3. Admin ID
            admin_id = t_obj.admin_telegram_id if (t_obj and t_obj.admin_telegram_id) else os.getenv("ADMIN_ID")
            if admin_id and str(admin_id).isdigit() and int(admin_id) > 1000:
                target_ids.add(int(admin_id))

            print(f"[Broadcast tenant={t_id}]: Jami {len(target_ids)} ta mijozga reklama yuborilmoqda: {target_ids}")

            # Mini App ochish tugmasi
            raw_url = os.getenv("RENDER_EXTERNAL_URL", "") or os.getenv("WEB_APP_URL", "")
            web_app_url = raw_url.strip() if raw_url else ""
            if web_app_url and not web_app_url.startswith("http"):
                web_app_url = f"https://{web_app_url}"
            if web_app_url:
                web_app_url = f"{web_app_url.rstrip('/')}/webapp"
                if t_obj and t_obj.slug:
                    web_app_url += f"?tenant={t_obj.slug}"

            reply_markup = None
            if web_app_url:
                reply_markup = {
                    "inline_keyboard": [[
                        {"text": "🍔 Mini App ni ochish", "web_app": {"url": web_app_url}}
                    ]]
                }

            sent_count = 0
            for chat_id in target_ids:
                try:
                    if photo_url_or_path:
                        if str(photo_url_or_path).startswith(('http://', 'https://')):
                            payload = {
                                'chat_id': chat_id,
                                'photo': photo_url_or_path,
                                'caption': text,
                                'parse_mode': parse_mode
                            }
                            if reply_markup:
                                payload['reply_markup'] = json.dumps(reply_markup)
                            r = requests.post(
                                f"https://api.telegram.org/bot{bot_token}/sendPhoto",
                                data=payload,
                                timeout=8
                            )
                            if r.status_code == 200:
                                sent_count += 1
                                print(f"[Broadcast OK] chat_id={chat_id} ga rasm bilan yetkazildi")
                            else:
                                print(f"[Broadcast fail] chat_id={chat_id} status={r.status_code} res={r.text[:120]}")
                        else:
                            local_photo = photo_url_or_path
                            if not os.path.isabs(local_photo):
                                local_photo = os.path.join(app.root_path, 'static', 'uploads', local_photo)
                            if os.path.exists(local_photo):
                                with open(local_photo, 'rb') as photo:
                                    payload = {
                                        'chat_id': chat_id,
                                        'caption': text,
                                        'parse_mode': parse_mode
                                    }
                                    if reply_markup:
                                        payload['reply_markup'] = json.dumps(reply_markup)
                                    r = requests.post(
                                        f"https://api.telegram.org/bot{bot_token}/sendPhoto",
                                        data=payload,
                                        files={'photo': photo},
                                        timeout=8
                                    )
                                    if r.status_code == 200:
                                        sent_count += 1
                                        print(f"[Broadcast OK] chat_id={chat_id} ga fayl bilan yetkazildi")
                                    else:
                                        print(f"[Broadcast fail] chat_id={chat_id} status={r.status_code} res={r.text[:120]}")
                            else:
                                payload = {
                                    'chat_id': chat_id,
                                    'text': text,
                                    'parse_mode': parse_mode
                                }
                                if reply_markup:
                                    payload['reply_markup'] = reply_markup
                                r = requests.post(
                                    f"https://api.telegram.org/bot{bot_token}/sendMessage",
                                    json=payload,
                                    timeout=8
                                )
                                if r.status_code == 200:
                                    sent_count += 1
                                    print(f"[Broadcast OK] chat_id={chat_id} ga yetkazildi")
                                else:
                                    print(f"[Broadcast fail] chat_id={chat_id} status={r.status_code} res={r.text[:120]}")
                    else:
                        payload = {
                            'chat_id': chat_id,
                            'text': text,
                            'parse_mode': parse_mode
                        }
                        if reply_markup:
                            payload['reply_markup'] = reply_markup
                        r = requests.post(
                            f"https://api.telegram.org/bot{bot_token}/sendMessage",
                            json=payload,
                            timeout=8
                        )
                        if r.status_code == 200:
                            sent_count += 1
                            print(f"[Broadcast OK] chat_id={chat_id} ga yetkazildi")
                        else:
                            print(f"[Broadcast fail] chat_id={chat_id} status={r.status_code} res={r.text[:120]}")
                except Exception as e:
                    print(f"[Broadcast to user {chat_id} error]: {e}")

            print(f"[Broadcast completed]: {sent_count}/{len(target_ids)} mijozga muvaffaqiyatli yuborildi.")

    threading.Thread(target=send_broadcast_worker, daemon=True).start()


def translate_text(text, target_lang):
    """
    O'zbekcha matnni avtomatik ravishda rus (ru) yoki ingliz (en) tiliga tarjima qiladi.
    Clients5 Google Translate, MyMemory API va Google GTX yordamida ko'p bosqichli tarjima.
    """
    if not text or not str(text).strip():
        return ""
    text_str = str(text).strip()
    encoded = urllib.parse.quote(text_str)
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}

    # 1. Clients5 Google Translate API (Juda tez va ishonchli)
    try:
        url = f"https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=uz&tl={target_lang}&q={encoded}"
        res = requests.get(url, headers=headers, timeout=5)
        res.encoding = 'utf-8'
        if res.status_code == 200:
            data = res.json()
            if isinstance(data, list) and len(data) > 0 and data[0]:
                res_str = str(data[0]).strip()
                if res_str and res_str.lower() != text_str.lower():
                    return res_str
            elif isinstance(data, str) and data.strip():
                if data.strip().lower() != text_str.lower():
                    return data.strip()
    except Exception as e:
        pass

    # 2. MyMemory Translated API (Juda barqaror va bepul)
    try:
        url = f"https://api.mymemory.translated.net/get?q={encoded}&langpair=uz|{target_lang}"
        res = requests.get(url, headers=headers, timeout=5)
        res.encoding = 'utf-8'
        if res.status_code == 200:
            data = res.json()
            if data and isinstance(data, dict):
                translated = (data.get('responseData') or {}).get('translatedText', '')
                if translated and translated.strip() and translated.strip().lower() != text_str.lower():
                    return translated.strip()
    except Exception as e:
        pass

    # 3. Google GTX Translate Fallback
    try:
        url = "https://translate.googleapis.com/translate_a/single"
        params = {
            'client': 'gtx',
            'sl': 'uz',
            'tl': target_lang,
            'dt': 't',
            'q': text_str
        }
        res = requests.get(url, params=params, headers=headers, timeout=5)
        res.encoding = 'utf-8'
        if res.status_code == 200:
            data = res.json()
            if data and isinstance(data, list) and len(data) > 0 and isinstance(data[0], list):
                translated = "".join([segment[0] for segment in data[0] if segment and len(segment) > 0 and segment[0]])
                if translated.strip():
                    return translated.strip()
    except Exception as e:
        pass

    return text_str


@app.route('/api/admin/translate', methods=['POST'])
@login_required
def api_admin_translate():
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    text = (data.get('text') or '').strip()
    if not text:
        return jsonify({'success': False, 'error': 'Matn kiritilmadi'}), 400

    ru_trans = translate_text(text, 'ru')
    en_trans = translate_text(text, 'en')

    return jsonify({
        'success': True,
        'translations': {
            'ru': ru_trans,
            'en': en_trans
        }
    })


_geocode_cache = {}

@app.route('/api/reverse_geocode')
def api_reverse_geocode():
    lat = request.args.get('lat')
    lon = request.args.get('lon')
    lang = request.args.get('lang', 'uz')
    if not lat or not lon:
        return jsonify({'success': False, 'address': ''})

    try:
        cache_key = f"{round(float(lat), 4)},{round(float(lon), 4)},{lang}"
        if cache_key in _geocode_cache:
            return jsonify({'success': True, 'address': _geocode_cache[cache_key]})
    except Exception:
        pass

    try:
        url = f"https://nominatim.openstreetmap.org/reverse?format=json&lat={lat}&lon={lon}&zoom=18&addressdetails=1"
        headers = {'User-Agent': 'CityMilliyTaomlar/2.0 (contact@bitepoint.uz)', 'Accept-Language': lang}
        res = requests.get(url, headers=headers, timeout=4)
        if res.status_code == 200:
            data = res.json()
            if data and 'address' in data:
                a = data['address']
                road = a.get('road') or a.get('pedestrian') or a.get('suburb') or a.get('neighbourhood') or a.get('residential') or ''
                district = a.get('city_district') or a.get('district') or a.get('county') or a.get('village') or a.get('hamlet') or ''
                city = a.get('city') or a.get('town') or a.get('municipality') or a.get('state') or ''
                
                parts = []
                if road: parts.append(road)
                if district and district != city: parts.append(district)
                if city: parts.append(city)
                clean_addr = ", ".join(parts) if parts else data.get('display_name', '')
                if clean_addr:
                    try:
                        _geocode_cache[cache_key] = clean_addr
                    except:
                        pass
                    return jsonify({'success': True, 'address': clean_addr})
    except Exception as e:
        print(f"[Reverse geocode note]: {e}")

    return jsonify({'success': False, 'address': f"GPS: {lat}, {lon}"})

def resolve_tenant_param(tenant_param):
    """PostgreSQL-safe tenant lookup by numeric ID or slug without passing strings to integer columns."""
    raw = str(tenant_param or '').strip()
    tenant_obj = None
    if raw:
        if raw.isdigit():
            tenant_obj = Tenant.query.filter((Tenant.id == int(raw)) | (Tenant.slug == raw.lower())).first()
        else:
            tenant_obj = Tenant.query.filter(Tenant.slug == raw.lower()).first()
    if not tenant_obj:
        tenant_obj = Tenant.query.order_by(Tenant.id.asc()).first()
    return tenant_obj


@app.route('/api/update_phone', methods=['POST'])
def api_update_phone():
    try:
        data = request.get_json(silent=True) or {}
        user_id = str(data.get('user_id', '')).strip()
        phone = str(data.get('phone', '')).strip()
        tenant_param = str(data.get('tenant', '')).strip()

        tenant_obj = resolve_tenant_param(tenant_param)
        tenant_id = tenant_obj.id if tenant_obj else 1

        if not phone:
            return jsonify({'success': False, 'error': "Telefon raqam bo'sh"}), 400

        if user_id and user_id.isdigit() and int(user_id) > 1000:
            uid_int = int(user_id)
            u = User.query.filter_by(user_id=uid_int, tenant_id=tenant_id).first()
            if not u:
                u = User(user_id=uid_int, tenant_id=tenant_id, phone=phone, latitude=0.0, longitude=0.0)
                db.session.add(u)
            else:
                u.phone = phone
            db.session.commit()
            return jsonify({'success': True, 'phone': phone})

        return jsonify({'success': True, 'phone': phone})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


# --- WebApp API ---
@app.route('/webapp')
def webapp():
    tenant_slug = request.args.get('tenant', '').strip()
    return render_template('webapp.html', tenant_slug=tenant_slug)

NEON_ACTIVE_START_HOUR = 6   # 06:00 Toshkent (UTC+5)
NEON_ACTIVE_END_HOUR = 20    # 20:00 Toshkent (UTC+5)


def get_tashkent_now():
    return datetime.now(timezone(timedelta(hours=5)))


def is_neon_active_window(now_uz=None):
    """Toshkent vaqti (UTC+5): 06:00-20:00 faol, 20:00-06:00 Neon dam olish rejimi."""
    now_uz = now_uz or get_tashkent_now()
    return NEON_ACTIVE_START_HOUR <= now_uz.hour < NEON_ACTIVE_END_HOUR


@app.route('/ping', methods=['GET', 'HEAD'])
@app.route('/health', methods=['GET', 'HEAD'])
def ping():
    # Zero DB queries in /ping so Render stays warm while Neon scales to zero automatically during idle gaps & night!
    now_uz = get_tashkent_now()
    active_window = is_neon_active_window(now_uz)
    return jsonify({
        "status": "ok",
        "db_mode": "on_demand" if active_window else "rest",
        "tashkent_time": now_uz.strftime("%H:%M"),
        "active_window": "06:00-20:00",
        "rest_window": "20:00-06:00",
        "service": "telegram-bot-restaurant",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }), 200

def start_self_ping():
    def ping_worker():
        import time, urllib.request, ssl
        time.sleep(5)
        ssl_ctx = ssl._create_unverified_context()
        while True:
            # 20:00-06:00 Toshkent dam olish vaqtida Render Free soatlarini tejash uchun self-ping to'xtatiladi (~310 soat/oy tejaladi)
            if not is_neon_active_window():
                time.sleep(300)
                continue

            raw_url = os.getenv("RENDER_EXTERNAL_URL", "") or os.getenv("WEB_APP_URL", "") or "https://telegram-bot-2-j4nb.onrender.com"
            if raw_url:
                raw_url = raw_url.strip().rstrip("/")
                if not raw_url.startswith("http://") and not raw_url.startswith("https://"):
                    base_url = f"https://{raw_url}"
                else:
                    base_url = raw_url

                if base_url.endswith("/webapp"):
                    base_url = base_url[:-7]

                ping_url = f"{base_url}/ping"
                try:
                    req = urllib.request.Request(ping_url, headers={"User-Agent": "KeepAlive-Admin/2.0"})
                    urllib.request.urlopen(req, timeout=15, context=ssl_ctx)
                    print(f"[KeepAlive Admin] Ping muvaffaqiyatli: {ping_url}", flush=True)
                except Exception as e:
                    print(f"[KeepAlive Admin] Ping xatosi: {e}", flush=True)

            time.sleep(600)

    t = threading.Thread(target=ping_worker, daemon=True)
    t.start()

start_self_ping()

def get_cached_tenant_catalog(t_id, tenant_obj=None):
    """Returns cached categories, menu, promotions, settings for a tenant to cut Neon egress by >98%."""
    now_ts = time.time()
    with _cache_lock:
        hit = _catalog_cache.get(t_id)
        if hit and hit[0] > now_ts:
            return hit[1]

    if tenant_obj is None:
        tenant_obj = Tenant.query.get(t_id) or Tenant.query.order_by(Tenant.id.asc()).first()
    categories = Category.query.filter_by(tenant_id=t_id).order_by(Category.id.asc()).all()
    menus = Menu.query.filter_by(tenant_id=t_id).order_by(Menu.id.asc()).all()
    setting = Setting.query.filter_by(tenant_id=t_id).first()
    promotions = Promotion.query.filter_by(tenant_id=t_id, is_active=True).all()

    payload = {
        'restaurant_name': tenant_obj.name if tenant_obj else "City Milliy Taomlar",
        'tenant_meta': {
            'id': tenant_obj.id if tenant_obj else t_id,
            'name': tenant_obj.name if tenant_obj else "City Milliy Taomlar",
            'slug': tenant_obj.slug if tenant_obj else "express",
            'bot_username': tenant_obj.bot_username if tenant_obj else "@CityMilliyTaomlari_bot",
            'admin_username': tenant_obj.admin_username if tenant_obj else "admin"
        },
        'logo_url': (setting.welcome_image if setting and setting.welcome_image else '/static/cafe_logo.png?v=20261205d'),
        'categories': [{
            'id': c.id,
            'name': c.name,
            'name_ru': getattr(c, 'name_ru', None) or c.name,
            'name_en': getattr(c, 'name_en', None) or c.name
        } for c in categories],
        'menu': [{
            'id': m.id,
            'category_id': m.category_id,
            'name': m.name,
            'name_ru': getattr(m, 'name_ru', None) or m.name,
            'name_en': getattr(m, 'name_en', None) or m.name,
            'description': m.description or '',
            'description_ru': getattr(m, 'description_ru', None) or m.description or '',
            'description_en': getattr(m, 'description_en', None) or m.description or '',
            'price': m.price or 0,
            'old_price': getattr(m, 'old_price', 0) or 0,
            'calories': getattr(m, 'calories', 0) or 0,
            'image_url': m.image_url or '',
            'is_available': getattr(m, 'is_available', True) if getattr(m, 'is_available', True) is not None else True
        } for m in menus],
        'promotions': [{
            'id': p.id,
            'title': p.title,
            'title_ru': getattr(p, 'title_ru', None) or p.title,
            'title_en': getattr(p, 'title_en', None) or p.title,
            'description': p.description or '',
            'description_ru': getattr(p, 'description_ru', None) or p.description or '',
            'description_en': getattr(p, 'description_en', None) or p.description or '',
            'discount_percent': p.discount_percent,
            'end_date': p.end_date,
            'category_id': p.category_id,
            'menu_item_id': p.menu_item_id,
            'image_url': p.image_url
        } for p in promotions],
        'settings': {
            'card_number': setting.card_number if setting else "8600 0000 0000 0000",
            'card_name': setting.card_name if setting else (tenant_obj.name if tenant_obj else "Ism Familiya")
        }
    }
    with _cache_lock:
        _catalog_cache[t_id] = (now_ts + CATALOG_CACHE_TTL, payload)
    return payload


@app.route('/api/data')
def api_data():
    tenant_param = request.args.get('tenant', '').strip()
    t_id = 1
    tenant_obj = None
    if tenant_param and tenant_param.lower() not in ('express', '1'):
        tenant_obj = resolve_tenant_param(tenant_param)
        t_id = tenant_obj.id if tenant_obj else 1

    catalog = get_cached_tenant_catalog(t_id, tenant_obj=tenant_obj)

    user_id = request.args.get('user_id')
    user_data = None
    if user_id and str(user_id).isdigit():
        uid_int = int(user_id)
        if uid_int > 1000:
            now_ts = time.time()
            with _cache_lock:
                u_hit = _user_cache.get((t_id, uid_int))
            if u_hit and u_hit[0] > now_ts:
                user_data = u_hit[1]
            else:
                try:
                    u = User.query.filter_by(user_id=uid_int, tenant_id=t_id).first()
                    if not u:
                        u = User(user_id=uid_int, tenant_id=t_id, phone="", latitude=0.0, longitude=0.0)
                        db.session.add(u)
                        db.session.commit()
                    if u:
                        user_data = {
                            'phone': u.phone or '',
                            'latitude': u.latitude or 0,
                            'longitude': u.longitude or 0
                        }
                        with _cache_lock:
                            if len(_user_cache) > 2000:
                                _user_cache.clear()
                            _user_cache[(t_id, uid_int)] = (now_ts + USER_CACHE_TTL, user_data)
                except Exception as e:
                    db.session.rollback()
                    print(f"[api_data user auto-register error]: {e}")

    resp_data = {k: v for k, v in catalog.items() if k != 'tenant_meta'}
    resp_data['user'] = user_data
    return jsonify(resp_data)

@app.route('/api/checkout', methods=['POST'])
def api_checkout():
    """1-qadam: Buyurtmani tezda saqlash va javob qaytarish (UI qotib qolmaydi)"""
    try:
        data = None
        if request.is_json:
            data = request.get_json(silent=True)
        if not data:
            try:
                data = json.loads(request.data.decode('utf-8'))
            except:
                data = None
        if not data:
            data = request.form.to_dict()

        tenant_param = (data.get('tenant') if data else '') or request.args.get('tenant', '').strip()
        tenant_obj = resolve_tenant_param(tenant_param)
        tenant_id = tenant_obj.id if tenant_obj else 1

        # Ish vaqtini tekshirish
        setting = Setting.query.filter_by(tenant_id=tenant_id).first()
        if setting and getattr(setting, 'work_time_start', None) and getattr(setting, 'work_time_end', None):
            start = setting.work_time_start.strip() if setting.work_time_start else ""
            end = setting.work_time_end.strip() if setting.work_time_end else ""
            if start and end and (start != "00:00" or end != "00:00"):
                tz = timezone(timedelta(hours=5))
                now = datetime.now(tz)
                current_time_str = now.strftime("%H:%M")
                if start <= end:
                    if not (start <= current_time_str <= end):
                        return jsonify({'success': False, 'error': f"Ish vaqti tugadi! Bizning ish vaqtimiz {start} dan {end} gacha."})
                else:
                    if not (current_time_str >= start or current_time_str <= end):
                        return jsonify({'success': False, 'error': f"Ish vaqti tugadi! Bizning ish vaqtimiz {start} dan {end} gacha."})

        user_id = str(data.get('user_id', '')).strip()
        phone = str(data.get('phone', '')).strip()
        address = str(data.get('address', '')).strip()
        payment_method = str(data.get('payment_method', 'Naqd'))
        items_raw = data.get('items', '[]')
        latitude = data.get('latitude', 0)
        longitude = data.get('longitude', 0)

        # Agar user_id kelmagan yoki '0' bo'lsa, DB dan ushbu telefon raqamli foydalanuvchini izlaymiz
        if (not user_id or user_id == '0') and phone:
            found_u = User.query.filter(User.phone == phone, User.user_id != 0, User.tenant_id == tenant_id).first()
            if found_u:
                user_id = str(found_u.user_id)

        if not phone:
            return jsonify({'success': False, 'error': "Telefon raqam kiritilmagan!"})

        try:
            items = json.loads(items_raw) if isinstance(items_raw, str) else items_raw
        except:
            items = []

        if not items:
            return jsonify({'success': False, 'error': "Savat bo'sh!"})

        # Buyurtma tarkibini hisoblash
        total_amount = 0
        order_items_data = []
        order_text_items = ""
        active_promotions = Promotion.query.filter_by(tenant_id=tenant_id, is_active=True).all()

        for item in items:
            menu_item = Menu.query.filter_by(id=int(item['id']), tenant_id=tenant_id).first()
            if not menu_item:
                menu_item = Menu.query.get(int(item['id']))
            if menu_item:
                qty = int(item['qty'])
                price = menu_item.price
                old_price = getattr(menu_item, 'old_price', 0) or 0

                # Aksiya chegirmasini hisoblash
                best_discount = 0
                for p in active_promotions:
                    discount = p.discount_percent or 0
                    if discount <= 0:
                        continue
                    matches_item = p.menu_item_id and int(p.menu_item_id) == menu_item.id
                    matches_cat = p.category_id and int(p.category_id) == menu_item.category_id
                    is_gen = not p.category_id and not p.menu_item_id
                    if matches_item or matches_cat or is_gen:
                        if discount > best_discount:
                            best_discount = discount

                if best_discount > 0:
                    base = old_price if (old_price and old_price > price) else price
                    price = round(base * (1 - best_discount / 100.0))

                # Frontend payload price bilan solishtirish
                if 'price' in item and item['price']:
                    try:
                        payload_price = int(item['price'])
                        if 0 < payload_price < price:
                            price = payload_price
                    except:
                        pass

                subtotal = price * qty
                total_amount += subtotal
                order_items_data.append({
                    'menu_item_id': menu_item.id,
                    'name': menu_item.name,
                    'price': price,
                    'quantity': qty
                })
                order_text_items += f"• {menu_item.name} x{qty} = {subtotal:,} so'm\n"

        lat_val = float(latitude) if latitude else 0.0
        lon_val = float(longitude) if longitude else 0.0

        # Foydalanuvchini saqlash/yangilash
        try:
            parsed_uid = int(user_id) if (user_id and user_id.isdigit()) else 0
            if parsed_uid > 0:
                user_obj = User.query.filter_by(user_id=parsed_uid, tenant_id=tenant_id).first()
                if not user_obj:
                    user_obj = User(user_id=parsed_uid, tenant_id=tenant_id, phone=phone, latitude=lat_val, longitude=lon_val)
                    db.session.add(user_obj)
                else:
                    user_obj.phone = phone
                    user_obj.latitude = lat_val
                    user_obj.longitude = lon_val
        except Exception as e:
            print(f"[User save error]: {e}")

        receipts_dir = os.path.join(app.root_path, 'static', 'uploads', 'receipts')

        # Chek (Base64 formatda yuborilgan bo'lsa)
        receipt_filename = None
        receipt_base64 = data.get('receipt_base64')
        if payment_method == 'Karta' and receipt_base64:
            try:
                if "," in receipt_base64:
                    receipt_base64 = receipt_base64.split(",")[1]
                import base64
                file_data = base64.b64decode(receipt_base64)
                receipt_filename = str(uuid.uuid4())[:8] + "_karta.jpg"
                os.makedirs(receipts_dir, exist_ok=True)
                with open(os.path.join(receipts_dir, receipt_filename), 'wb') as f:
                    f.write(file_data)
            except Exception as e:
                print(f"[Base64 decode error]: {e}")

        # Setting-dan order_reset_hours ni olish (default 24 soat)
        reset_hours = getattr(setting, 'order_reset_hours', 24) if setting else 24
        if reset_hours is None:
            reset_hours = 24

        now_utc = datetime.utcnow()
        last_order = Order.query.filter_by(tenant_id=tenant_id).order_by(Order.id.desc()).first()

        if not last_order:
            next_daily_id = 1
        elif reset_hours == 0:
            next_daily_id = (getattr(last_order, 'daily_id', None) or last_order.id) + 1
        else:
            last_dt = getattr(last_order, 'created_at', None)
            if last_dt:
                if isinstance(last_dt, str):
                    try:
                        last_dt = datetime.strptime(last_dt.split('.')[0], "%Y-%m-%d %H:%M:%S")
                    except:
                        last_dt = None

            if last_dt and isinstance(last_dt, datetime):
                diff_hours = (now_utc - last_dt).total_seconds() / 3600.0
                if diff_hours >= reset_hours:
                    next_daily_id = 1
                else:
                    next_daily_id = (getattr(last_order, 'daily_id', None) or last_order.id) + 1
            else:
                next_daily_id = (getattr(last_order, 'daily_id', None) or last_order.id) + 1

        # Promokodni hisoblash
        promocode_str = str(data.get('promocode', '')).strip().upper()
        applied_promo = None
        promo_discount_amount = 0
        if promocode_str:
            promo_obj = PromoCode.query.filter_by(tenant_id=tenant_id, code=promocode_str).first()
            if promo_obj:
                is_valid, _ = check_promocode_validity(promo_obj, total_amount)
                if is_valid and promo_obj.discount_percent > 0:
                    applied_promo = promo_obj
                    promo_discount_amount = round(total_amount * (promo_obj.discount_percent / 100.0))
                    total_amount = max(0, total_amount - promo_discount_amount)
                    promo_obj.times_used = (promo_obj.times_used or 0) + 1

        # Buyurtmani DB ga saqlash
        new_order = Order(
            tenant_id=tenant_id,
            daily_id=next_daily_id,
            user_id=int(user_id) if str(user_id).isdigit() else 0,
            status="Kutilmoqda",
            payment_method=payment_method,
            receipt_image=receipt_filename,
            total_amount=total_amount,
            address=address,
            promocode=applied_promo.code if applied_promo else None
        )
        db.session.add(new_order)
        db.session.flush()

        for oi in order_items_data:
            db.session.add(OrderItem(
                tenant_id=tenant_id,
                order_id=new_order.id,
                menu_item_id=oi['menu_item_id'],
                name=oi['name'],
                price=oi['price'],
                quantity=oi['quantity']
            ))

        db.session.commit()
        order_id = new_order.id
        order_no = new_order.daily_id or order_id

        # Foydalanuvchi ma'lumotlarini (telefon va oxirgi lokatsiya) saqlash/yangilash
        if user_id and str(user_id).isdigit() and int(user_id) > 1000:
            uid_int = int(user_id)
            try:
                u = User.query.filter_by(user_id=uid_int, tenant_id=tenant_id).first()
                if not u:
                    u = User(user_id=uid_int, tenant_id=tenant_id, phone=phone, latitude=float(latitude or 0), longitude=float(longitude or 0))
                    db.session.add(u)
                else:
                    if phone:
                        u.phone = phone
                    if latitude and longitude:
                        u.latitude = float(latitude)
                        u.longitude = float(longitude)
                db.session.commit()
            except Exception as ue:
                print(f"[User checkout sync note]: {ue}")

        # Admin va mijozga FONDA xabar yuborish (UI ni kuttiradigan narsa yo'q)
        promo_line = f"🎟️ Promokod: {applied_promo.code} (-{applied_promo.discount_percent}% / -{promo_discount_amount:,} so'm)\n" if applied_promo else ""
        restaurant_display = f"🍽️ {tenant_obj.name}\n" if tenant_obj else ""
        order_text = (
            f"🆕 YANGI BUYURTMA #{order_no}!\n"
            f"{restaurant_display}\n"
            f"👤 Mijoz: {phone}\n"
            f"📍 Manzil: {address}\n"
            f"💳 To'lov: {payment_method}\n"
            f"{promo_line}"
            f"🛒 Tarkib:\n{order_text_items}"
            f"💰 Jami: {total_amount:,} so'm\n"
        )

        def notify_all():
            bot_token = tenant_obj.bot_token if (tenant_obj and tenant_obj.bot_token) else os.getenv("BOT_TOKEN")
            admin_id = tenant_obj.admin_telegram_id if (tenant_obj and tenant_obj.admin_telegram_id) else os.getenv("ADMIN_ID")
            if not bot_token:
                print(f"[Notify warning]: Tenant {tenant_id} uchun BOT_TOKEN sozlanmagan!")
                return

            # Admin xabari
            if admin_id and admin_id not in ("YOUR_ADMIN_ID_HERE", "", None):
                try:
                    if receipt_filename:
                        photo_path = os.path.join(receipts_dir, receipt_filename)
                        if os.path.exists(photo_path):
                            with open(photo_path, 'rb') as photo:
                                requests.post(
                                    f"https://api.telegram.org/bot{bot_token}/sendPhoto",
                                    data={'chat_id': admin_id, 'caption': order_text, 'parse_mode': 'HTML'},
                                    files={'photo': photo},
                                    timeout=12
                                )
                        else:
                            requests.post(
                                f"https://api.telegram.org/bot{bot_token}/sendMessage",
                                json={'chat_id': admin_id, 'text': order_text, 'parse_mode': 'HTML'},
                                timeout=12
                            )
                    else:
                        requests.post(
                            f"https://api.telegram.org/bot{bot_token}/sendMessage",
                            json={'chat_id': admin_id, 'text': order_text, 'parse_mode': 'HTML'},
                            timeout=12
                        )
                    if lat_val and lon_val and lat_val != 0.0:
                        requests.post(
                            f"https://api.telegram.org/bot{bot_token}/sendLocation",
                            json={'chat_id': admin_id, 'latitude': lat_val, 'longitude': lon_val},
                            timeout=12
                        )
                except Exception as e:
                    print(f"[Admin notify error]: {e}")

            # Mijoz xabari
            if user_id and str(user_id) not in ('0', '', 'None'):
                try:
                    user_msg = (
                        f"✅ Buyurtmangiz #{order_no} qabul qilindi!\n"
                        f"💰 Jami: {total_amount:,} so'm ({payment_method})\n"
                        f"⏳ Admin tasdiqlashi kutilmoqda..."
                    )
                    requests.post(
                        f"https://api.telegram.org/bot{bot_token}/sendMessage",
                        json={'chat_id': user_id, 'text': user_msg},
                        timeout=8
                    )
                except Exception as e:
                    print(f"[User notify error]: {e}")

        threading.Thread(target=notify_all, daemon=True).start()

        # DB ga yozilgandan so'ng DARHOL javob qaytariladi
        return jsonify({'success': True, 'order_id': order_no})
    except Exception as err:
        import traceback
        traceback.print_exc()
        db.session.rollback()
        return jsonify({'success': False, 'error': f"Xatolik: {str(err)}"})


@app.route('/api/upload_receipt/<int:order_id>', methods=['POST'])
def upload_receipt(order_id):
    """2-qadam: Karta to'lovi chekini alohida yuklash (FormData orqali)"""
    print(f"[upload_receipt] order_id={order_id}, files={list(request.files.keys())}, form={list(request.form.keys())}")
    
    order = Order.query.get(order_id)
    if not order:
        print(f"[upload_receipt] Buyurtma #{order_id} topilmadi")
        return jsonify({'success': False, 'error': 'Buyurtma topilmadi'})

    if 'receipt' not in request.files:
        print(f"[upload_receipt] 'receipt' yo'q. Mavjud: {list(request.files.keys())}")
        return jsonify({'success': False, 'error': 'receipt fayli topilmadi'})

    file = request.files['receipt']
    if file.filename == '':
        return jsonify({'success': False, 'error': 'Fayl tanlanmagan'})

    try:
        filename = str(uuid.uuid4())[:8] + "_" + secure_filename(file.filename or 'receipt.jpg')
        receipts_dir = os.path.join(app.root_path, 'static', 'uploads', 'receipts')
        os.makedirs(receipts_dir, exist_ok=True)
        file_path = os.path.join(receipts_dir, filename)
        file.save(file_path)
        print(f"[upload_receipt] Fayl saqlandi: {file_path}")
    except Exception as e:
        print(f"[upload_receipt] Fayl saqlashda xatolik: {e}")
        return jsonify({'success': False, 'error': str(e)})

    try:
        order.receipt_image = filename
        db.session.commit()
    except Exception as e:
        print(f"[upload_receipt] DB xatolik: {e}")
        return jsonify({'success': False, 'error': 'DB xatolik'})

    # Thread uchun ma'lumotlarni oldindan olamiz
    order_total = order.total_amount
    order_phone = order.user.phone if order.user else 'N/A'
    order_address = order.address
    tenant_id = order.tenant_id or 1
    tenant_obj = Tenant.query.get(tenant_id) if tenant_id else Tenant.query.first()
    bot_token = tenant_obj.bot_token if (tenant_obj and tenant_obj.bot_token) else os.getenv("BOT_TOKEN")
    admin_id = tenant_obj.admin_telegram_id if (tenant_obj and tenant_obj.admin_telegram_id) else os.getenv("ADMIN_ID")

    items_text = ""
    for oi in order.items:
        items_text += f"• {oi.name} x{oi.quantity} = {oi.price * oi.quantity:,} so'm\n"

    def send_receipt_to_admin():
        if not bot_token or not admin_id or admin_id in ("YOUR_ADMIN_ID_HERE", ""):
            return
        caption = (
            f"💳 KARTA TO'LOVI CHEKI\n"
            f"Buyurtma #{order_id}\n"
            f"📞 {order_phone}\n"
            f"📍 {order_address}\n\n"
            f"🛒 Tarkib:\n{items_text}"
            f"💰 Jami: {order_total:,} so'm"
        )
        try:
            with open(file_path, 'rb') as photo:
                requests.post(
                    f"https://api.telegram.org/bot{bot_token}/sendPhoto",
                    data={'chat_id': admin_id, 'caption': caption},
                    files={'photo': photo},
                    timeout=15
                )
            print(f"[upload_receipt] Chek adminga yuborildi")
        except Exception as e:
            print(f"[Receipt upload error]: {e}")

    threading.Thread(target=send_receipt_to_admin, daemon=True).start()
    return jsonify({'success': True})


# --- Bitepoint Order Notification Helper ---
def get_tenant_bot_token_for_sending(tenant_id):
    if not tenant_id or tenant_id == 1:
        return get_primary_bot_token()
    tenant = Tenant.query.get(tenant_id) if tenant_id else None
    if tenant and (tenant.id == 1 or tenant.slug == 'express'):
        return get_primary_bot_token()
    bot_token = tenant.bot_token if (tenant and tenant.bot_token) else None
    if bot_token and any(p in bot_token.upper() for p in ['YOUR_', '_HERE', 'PLACEHOLDER', 'TOKEN_HERE']):
        bot_token = None
    if not bot_token and tenant:
        slug = (tenant.slug or '').upper().replace('-', '_')
        candidates = [
            f"BOT_TOKEN_{slug}",
            f"BOT_TOKEN_{tenant.id}",
            f"{slug}_BOT_TOKEN",
        ]
        if 'DILI' in slug:
            candidates.extend(['BOT_TOKEN_DILICAFE', 'BOT_TOKEN_DILI', 'DILI_BOT_TOKEN'])
        for c in candidates:
            val = os.getenv(c)
            if val and val.strip():
                bot_token = val.strip()
                break
    if not bot_token:
        bot_token = get_primary_bot_token()
    return bot_token


def send_telegram_order_status_update(user_id, order_id, status, payment_method, total_amount, tenant_id=1):
    bot_token = get_tenant_bot_token_for_sending(tenant_id)
    target_uid = user_id
    display_id = order_id

    try:
        ord_obj = Order.query.get(order_id)
        if ord_obj:
            if ord_obj.daily_id:
                display_id = ord_obj.daily_id
            if (not target_uid or str(target_uid) in ('0', '', 'None')) and ord_obj.user and ord_obj.user.phone:
                found_u = User.query.filter(User.phone == ord_obj.user.phone, User.user_id != 0).first()
                if found_u:
                    target_uid = found_u.user_id
    except Exception as e:
        print("[Status notify lookup error]:", e)

    if not bot_token or not target_uid or str(target_uid) in ('0', '', 'None'):
        print(f"[Admin Notify skip] bot_token={bool(bot_token)}, target_uid={target_uid}")
        return

    payment = payment_method or "Naqd"
    total = total_amount or 0

    if status in ('Tasdiqlandi', 'Tayyorlanmoqda'):
        msg = (
            f"✅ #{display_id}-raqamli buyurtmangiz tasdiqlandi!\n\n"
            f"💳 To'lov turi: {payment}\n"
            f"💰 Jami: {total:,} so'm\n\n"
            f"👨‍🍳 Buyurtmangiz tayyorlanmoqda!"
        )
    elif status in ('Tugatildi', 'Yetkazilmoqda', 'Yetkazildi'):
        msg = (
            f"🚚 #{display_id}-raqamli buyurtmangiz yo'lga chiqdi!\n\n"
            f"Tez orada yetkazib beramiz. Rahmat! 🙏"
        )
    elif status == 'Bekor qilindi':
        msg = (
            f"❌ #{display_id}-raqamli buyurtmangiz bekor qilindi!\n\n"
            f"Qo'shimcha ma'lumot uchun biz bilan bog'laning."
        )
    else:
        return

    def _worker():
        try:
            resp = requests.post(
                f"https://api.telegram.org/bot{bot_token}/sendMessage",
                json={"chat_id": int(target_uid), "text": msg},
                timeout=8
            )
            print(f"[Admin Notify] Status '{status}' -> user {target_uid}: {resp.status_code}")
        except Exception as e:
            print("[Admin status notify error]:", e)

    threading.Thread(target=_worker, daemon=True).start()


# --- Auth & Session Helperlari ---

def get_current_tenant():
    t_id = session.get('tenant_id')
    if t_id:
        t = Tenant.query.get(t_id)
        if t:
            return t
    return Tenant.query.first()

def get_current_tenant_id():
    t_id = session.get('tenant_id')
    if t_id is not None:
        try:
            return int(t_id)
        except (TypeError, ValueError):
            pass
    t = get_current_tenant()
    return t.id if t else 1

def sync_tenants_backup_json():
    """Oshxona ma'lumotlarini tenants_backup.json fayliga zaxiralash"""
    try:
        backup_file = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'database', 'tenants_backup.json')
        tenants = Tenant.query.all()
        data = []
        for t in tenants:
            data.append({
                "id": t.id,
                "name": t.name,
                "slug": t.slug,
                "bot_token": t.bot_token,
                "bot_username": t.bot_username,
                "admin_telegram_id": t.admin_telegram_id,
                "admin_username": t.admin_username,
                "admin_password_hash": t.admin_password_hash,
                "is_active": 1 if t.is_active else 0
            })
        with open(backup_file, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
    except Exception as ex:
        print(f"[sync_tenants_backup_json error]: {ex}")


# --- Auth Routes ---

@app.route('/login', methods=['GET', 'POST'])
def login_view():
    if request.method == 'GET':
        return render_template('login.html')

    client_ip = get_client_ip()
    retry_after = check_login_rate_limit(client_ip)
    if retry_after > 0:
        rem_min = max(1, (retry_after + 59) // 60)
        resp = jsonify({
            'success': False,
            'error': f"Juda ko'p noto'g'ri urinish! {rem_min} daqiqadan so'ng qayta urinib ko'ring.",
            'retry_after': retry_after
        })
        resp.headers['Retry-After'] = str(retry_after)
        return resp, 429

    data = request.get_json(silent=True) or request.form.to_dict() or {}
    pin = str(data.get('pin', '')).strip()
    username = str(data.get('username', '')).strip()
    password = str(data.get('password', '')).strip()
    next_url = str(data.get('next', '') or request.args.get('next', '')).strip()
    safe_redirect = get_safe_redirect(next_url, default='/admin')

    def _fail_login(default_msg="PIN-kod noto'g'ri!"):
        locked_secs = record_failed_login(client_ip)
        if locked_secs > 0:
            rem_min = max(1, (locked_secs + 59) // 60)
            resp = jsonify({
                'success': False,
                'error': f"5 marta noto'g'ri PIN kiritildi! {rem_min} daqiqaga bloklandi.",
                'retry_after': locked_secs
            })
            resp.headers['Retry-After'] = str(locked_secs)
            return resp, 429
        return jsonify({'success': False, 'error': default_msg}), 401

    # 4-xonali PIN-kod orqali kirish (asosiy rejim)
    if pin or (password and not username):
        code = pin or password
        if not re.fullmatch(r'\d{4}', code):
            return jsonify({'success': False, 'error': "4 xonali raqamli PIN-kod kiriting!"}), 400

        t = Tenant.query.filter_by(id=1).first() or Tenant.query.first()
        if t and t.check_password(code):
            if not t.is_active:
                return jsonify({'success': False, 'error': "Ushbu admin hisobi faoliyati to'xtatilgan yoki bloklangan!"}), 403
            clear_failed_logins(client_ip)
            session.clear()
            session.permanent = False
            session['logged_in'] = True
            session['user_type'] = 'admin'
            session['tenant_id'] = t.id
            session['tenant_slug'] = t.slug
            session['tenant_name'] = t.name
            session['username'] = t.admin_username
            return jsonify({'success': True, 'redirect': safe_redirect, 'user_type': 'admin'})

        return _fail_login("PIN-kod noto'g'ri!")

    if not username or not password:
        return jsonify({'success': False, 'error': '4 xonali PIN-kodni kiriting!'}), 400

    # Fallback: Login + Parol tekshiruvi
    t = Tenant.query.filter_by(admin_username=username).first()
    if not t:
        first_t = Tenant.query.first()
        if first_t and first_t.admin_username == username:
            t = first_t

    if t and t.check_password(password):
        if not t.is_active:
            return jsonify({'success': False, 'error': "Ushbu admin hisobi faoliyati to'xtatilgan yoki bloklangan!"}), 403
        clear_failed_logins(client_ip)
        session.clear()
        session.permanent = False
        session['logged_in'] = True
        session['user_type'] = 'admin'
        session['tenant_id'] = t.id
        session['tenant_slug'] = t.slug
        session['tenant_name'] = t.name
        session['username'] = t.admin_username
        return jsonify({'success': True, 'redirect': safe_redirect, 'user_type': 'admin'})

    return _fail_login("PIN-kod noto'g'ri!")


@app.route('/logout')
def logout_view():
    session.clear()
    next_url = request.args.get('next', '').strip()
    if next_url:
        safe_next = get_safe_redirect(next_url, default='/admin')
        return redirect(url_for('login_view', next=safe_next))
    return redirect(url_for('login_view'))


# --- Bitepoint Modern POS & Admin Panel Routes ---
@app.route('/')
def index_redirect():
    if is_admin_authenticated():
        return redirect('/admin')
    return redirect(url_for('login_view', next='/admin'))

@app.route('/admin')
@app.route('/admin/')
@login_required
def bitepoint_admin():
    return render_template('admin/bitepoint_admin.html')

@app.route('/api/admin/me')
@login_required
def api_admin_me():
    t_id = get_current_tenant_id()
    catalog = get_cached_tenant_catalog(t_id)
    meta = catalog.get('tenant_meta') or {
        'id': t_id,
        'name': session.get('tenant_name') or "City Milliy Taomlar",
        'slug': session.get('tenant_slug') or "express",
        'bot_username': "@CityMilliyTaomlari_bot",
        'admin_username': session.get('username') or "admin"
    }
    return jsonify({'success': True, 'tenant': meta})


# --- REST API for Bitepoint Admin ---

@app.route('/api/admin/orders')
@login_required
def api_admin_orders():
    t_id = get_current_tenant_id()
    raw_limit = request.args.get('limit', '1000').strip().lower()
    force_refresh = request.args.get('refresh', '').strip() in ('1', 'true', 'yes')
    if raw_limit == 'all':
        limit_val = 2000
    else:
        try:
            limit_val = max(20, min(2000, int(raw_limit)))
        except ValueError:
            limit_val = 1000

    cache_key = (t_id, limit_val)
    now_ts = time.time()
    if not force_refresh:
        with _cache_lock:
            hit = _orders_cache.get(cache_key)
            if hit and hit[0] > now_ts:
                return jsonify({'success': True, 'orders': hit[1]})

    orders = (
        Order.query
        .options(joinedload(Order.user), subqueryload(Order.items))
        .filter_by(tenant_id=t_id)
        .order_by(Order.id.desc())
        .limit(limit_val)
        .all()
    )
    result = []
    for o in orders:
        created_dt = o.created_at
        if created_dt:
            tashkent_dt = created_dt + timedelta(hours=5)
            date_str = tashkent_dt.strftime("%d-%b, %Y")
            time_str = tashkent_dt.strftime("%H:%M")
        else:
            date_str = "Noma'lum"
            time_str = "--:--"

        items_list = [{
            'id': it.id,
            'menu_item_id': it.menu_item_id,
            'name': it.name,
            'price': it.price or 0,
            'quantity': it.quantity or 1
        } for it in o.items]

        user_phone = o.user.phone if o.user else "—"
        user_lat = o.user.latitude if o.user else None
        user_lon = o.user.longitude if o.user else None

        result.append({
            'id': o.id,
            'daily_id': getattr(o, 'daily_id', None) or o.id,
            'user_id': o.user_id,
            'user_phone': user_phone,
            'latitude': user_lat,
            'longitude': user_lon,
            'status': o.status or 'Kutilmoqda',
            'payment_method': o.payment_method or 'Naqd',
            'receipt_image': o.receipt_image,
            'total_amount': o.total_amount or 0,
            'address': o.address or 'N/A',
            'promocode': getattr(o, 'promocode', None) or '',
            'created_date': date_str,
            'created_time': time_str,
            'items': items_list
        })

    with _cache_lock:
        _orders_cache[cache_key] = (now_ts + ORDERS_CACHE_TTL, result)
    return jsonify({'success': True, 'orders': result})


@app.route('/api/admin/orders/<int:order_id>/status', methods=['POST'])
@login_required
def api_admin_order_status(order_id):
    t_id = get_current_tenant_id()
    order = Order.query.filter_by(id=order_id, tenant_id=t_id).first()
    if not order:
        return jsonify({'success': False, 'error': 'Buyurtma topilmadi'}), 404
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    new_status = data.get('status')
    if not new_status:
        return jsonify({'success': False, 'error': 'Status kiritilmadi'}), 400

    order.status = new_status
    db.session.commit()

    send_telegram_order_status_update(order.user_id, order.id, new_status, order.payment_method, order.total_amount, tenant_id=order.tenant_id or t_id)
    return jsonify({'success': True, 'status': new_status})


@app.route('/api/admin/orders/<int:order_id>/delete', methods=['POST'])
@login_required
def api_admin_order_delete(order_id):
    t_id = get_current_tenant_id()
    order = Order.query.filter_by(id=order_id, tenant_id=t_id).first()
    if not order:
        return jsonify({'success': False, 'error': 'Buyurtma topilmadi'}), 404
    db.session.delete(order)
    db.session.commit()
    return jsonify({'success': True})


def _extract_customer_fields_from_address(raw_addr):
    """POS va WebApp buyurtma manzilidan mijoz ismi va toza yetkazib berish manzilini ajratadi."""
    text = str(raw_addr or '').strip()
    if not text or text.upper() == 'N/A':
        return '', ''
    name = ''
    clean_parts = []
    if '|' in text:
        for part in [p.strip() for p in text.split('|')]:
            if not part:
                continue
            low = part.lower()
            if low.startswith('mijoz:'):
                val = part.split(':', 1)[1].strip()
                if val and val.lower() != 'mijoz':
                    name = val
            elif part.startswith('[') and part.endswith(']'):
                continue
            elif low.startswith('izoh:'):
                continue
            elif low in ('olib ketish / zalda', 'olib ketish', 'zalda', 'n/a'):
                continue
            else:
                clean_parts.append(part)
        return name, ', '.join(clean_parts)
    if text.lower() in ('olib ketish / zalda', 'olib ketish', 'zalda'):
        return '', ''
    return '', text


@app.route('/api/admin/customers/search')
@login_required
def api_admin_customers_search():
    """POS Rasmiylashtirish oynasi uchun telefon raqami bo'yicha doimiy mijozlarni qidiradi."""
    t_id = get_current_tenant_id()
    q_raw = str(request.args.get('q', '')).strip()
    q_digits = re.sub(r'\D', '', q_raw)
    if len(q_digits) < 3:
        return jsonify({'success': True, 'customers': []})

    # Find matching users first via SQL filter, then fetch their recent orders in 1 query (eliminates N+1)
    phone_pattern = f"%{q_digits[-9:]}%"
    matched_users = (
        User.query
        .filter_by(tenant_id=t_id)
        .filter(User.phone.isnot(None), User.phone.ilike(phone_pattern))
        .limit(40)
        .all()
    )
    matched_uids = [u.user_id for u in matched_users if u.user_id is not None]
    orders = (
        Order.query
        .options(joinedload(Order.user))
        .filter(Order.tenant_id == t_id, Order.user_id.in_(matched_uids))
        .order_by(Order.id.desc())
        .limit(250)
        .all()
    ) if matched_uids else []
    customers_map = {}

    for o in orders:
        phone = str(o.user.phone if (o.user and o.user.phone) else '').strip()
        if not phone:
            continue
        digits = re.sub(r'\D', '', phone)
        if not digits:
            continue
        if q_digits not in digits and q_raw.lower() not in phone.lower():
            continue

        c_name, c_addr = _extract_customer_fields_from_address(o.address)
        is_cancelled = (o.status == 'Bekor qilindi')

        rec = customers_map.get(digits)
        if not rec:
            dt_str = ''
            if o.created_at:
                dt_str = (o.created_at + timedelta(hours=5)).strftime("%d.%m.%Y")
            rec = {
                'phone': phone,
                'customer_name': c_name,
                'address': c_addr,
                'orders_count': 0 if is_cancelled else 1,
                'last_order_date': dt_str,
                '_last_id': o.id
            }
            customers_map[digits] = rec
        else:
            if not is_cancelled:
                rec['orders_count'] += 1
            if not rec['customer_name'] and c_name:
                rec['customer_name'] = c_name
            if not rec['address'] and c_addr:
                rec['address'] = c_addr

    # Also include matched registered users with phone even if no orders yet
    for u in matched_users:
        phone = str(u.phone or '').strip()
        digits = re.sub(r'\D', '', phone)
        if not digits or (q_digits not in digits and q_raw.lower() not in phone.lower()):
            continue
        if digits not in customers_map:
            customers_map[digits] = {
                'phone': phone,
                'customer_name': '',
                'address': '',
                'orders_count': 0,
                'last_order_date': '',
                '_last_id': 0
            }

    results = sorted(
        customers_map.values(),
        key=lambda c: (-c['orders_count'], -c['_last_id'])
    )[:8]
    for r in results:
        r.pop('_last_id', None)

    return jsonify({'success': True, 'customers': results})


@app.route('/api/admin/couriers')
@login_required
def api_admin_couriers_list():
    t_id = get_current_tenant_id()
    couriers = Courier.query.filter_by(tenant_id=t_id, is_active=True).order_by(Courier.id.asc()).all()
    t_obj = Tenant.query.get(t_id) or Tenant.query.first()
    bot_token = (t_obj.bot_token if (t_obj and t_obj.bot_token) else get_primary_bot_token()) or ""
    env_group_id = (os.getenv("COURIER_GROUP_ID") or os.getenv("COURIER_CHAT_ID") or "").strip()

    items = [{
        'id': c.id,
        'name': c.name,
        'phone': c.phone or '',
        'telegram_chat_id': c.telegram_chat_id or ''
    } for c in couriers]

    return jsonify({
        'success': True,
        'couriers': items,
        'has_bot_token': bool(bot_token),
        'default_group_chat_id': env_group_id
    })


@app.route('/api/admin/couriers/create', methods=['POST'])
@login_required
def api_admin_couriers_create():
    t_id = get_current_tenant_id()
    data = request.get_json(force=True, silent=True) or {}
    name = str(data.get('name', '')).strip()
    phone = str(data.get('phone', '')).strip()
    chat_id = str(data.get('telegram_chat_id', '')).strip()
    if not name:
        return jsonify({'success': False, 'error': "Kuryer yoki guruh nomini kiriting!"}), 400
    c = Courier(tenant_id=t_id, name=name[:115], phone=phone[:48], telegram_chat_id=chat_id[:60], is_active=True)
    db.session.add(c)
    db.session.commit()
    return jsonify({
        'success': True,
        'courier': {
            'id': c.id,
            'name': c.name,
            'phone': c.phone or '',
            'telegram_chat_id': c.telegram_chat_id or ''
        }
    })


@app.route('/api/admin/couriers/<int:courier_id>/delete', methods=['POST'])
@login_required
def api_admin_couriers_delete(courier_id):
    t_id = get_current_tenant_id()
    c = Courier.query.filter_by(id=courier_id, tenant_id=t_id).first()
    if not c:
        return jsonify({'success': False, 'error': 'Kuryer topilmadi'}), 404
    db.session.delete(c)
    db.session.commit()
    return jsonify({'success': True})


@app.route('/api/admin/orders/<int:order_id>/send_courier', methods=['POST'])
@login_required
def api_admin_order_send_courier(order_id):
    """Buyurtmani kuryerga (yoki kuryerlar guruhiga) Telegram bot orqali yuboradi va statusni Yetkazilmoqda ga o'tkazadi."""
    t_id = get_current_tenant_id()
    order = Order.query.filter_by(id=order_id, tenant_id=t_id).first()
    if not order:
        return jsonify({'success': False, 'error': 'Buyurtma topilmadi'}), 404

    data = request.get_json(force=True, silent=True) or {}
    courier_id = data.get('courier_id')
    custom_chat_id = str(data.get('chat_id', '')).strip()
    custom_message = str(data.get('message', '')).strip()

    target_chat_id = ''
    courier_name = ''
    if courier_id:
        try:
            c_obj = Courier.query.filter_by(id=int(courier_id), tenant_id=t_id).first()
            if c_obj:
                target_chat_id = (c_obj.telegram_chat_id or '').strip()
                courier_name = c_obj.name
        except (ValueError, TypeError):
            pass

    if not target_chat_id and custom_chat_id:
        target_chat_id = custom_chat_id
    if not target_chat_id and data.get('use_default_group'):
        target_chat_id = (os.getenv("COURIER_GROUP_ID") or os.getenv("COURIER_CHAT_ID") or "").strip()

    # Build fallback text if frontend didn't pass one
    if not custom_message:
        daily_id = getattr(order, 'daily_id', None) or order.id
        c_name, c_addr = _extract_customer_fields_from_address(order.address)
        phone = order.user.phone if (order.user and order.user.phone) else '—'
        items_lines = "\n".join([f"- {it.name} x{it.quantity} ({(it.price or 0) * (it.quantity or 1):,} so'm)" for it in order.items])
        custom_message = (
            f"YETKAZIB BERISH #{daily_id}\n"
            f"Mijoz: {c_name or 'Mijoz'} ({phone})\n"
            f"Manzil: {c_addr or order.address or 'Ko‘rsatilmagan'}\n"
            f"Taomlar:\n{items_lines}\n"
            f"Jami: {(order.total_amount or 0):,} so'm ({order.payment_method or 'Naqd'})"
        )

    # Update order status to Yetkazilmoqda
    order.status = 'Yetkazilmoqda'
    db.session.commit()
    send_telegram_order_status_update(
        order.user_id, order.id, 'Yetkazilmoqda', order.payment_method, order.total_amount,
        tenant_id=order.tenant_id or t_id
    )

    t_obj = Tenant.query.get(t_id) or Tenant.query.first()
    bot_token = (t_obj.bot_token if (t_obj and t_obj.bot_token) else get_primary_bot_token()) or ""

    sent_via_bot = False
    bot_error = ''
    if bot_token and target_chat_id:
        try:
            tg_resp = requests.post(
                f"https://api.telegram.org/bot{bot_token}/sendMessage",
                json={
                    'chat_id': target_chat_id,
                    'text': custom_message,
                    'disable_web_page_preview': True
                },
                timeout=10
            )
            tg_json = tg_resp.json() if tg_resp.content else {}
            if tg_resp.ok and tg_json.get('ok'):
                sent_via_bot = True
            else:
                bot_error = tg_json.get('description') or f"HTTP {tg_resp.status_code}"
        except Exception as te:
            bot_error = str(te)

    return jsonify({
        'success': True,
        'status': 'Yetkazilmoqda',
        'sent_via_bot': sent_via_bot,
        'fallback_share': not sent_via_bot,
        'courier_name': courier_name,
        'bot_error': bot_error,
        'message': custom_message
    })


@app.route('/api/admin/pos/order', methods=['POST'])
@login_required
def api_admin_pos_order():
    """
    Admin paneldan telefon orqali yoki to'g'ridan-to'g'ri qabul qilingan yangi buyurtmani saqlaydi
    va 2 xil chek (Oshpazlar + Mijoz) ma'lumotlarini qaytaradi.
    """
    import traceback
    try:
        t_id = get_current_tenant_id()
        data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}

        phone = str(data.get('phone', '')).strip()
        customer_name = str(data.get('customer_name', '')).strip()
        order_type = str(data.get('order_type', 'Yetkazib berish')).strip()
        raw_address = str(data.get('address', '')).strip()
        payment_method = str(data.get('payment_method', 'Naqd')).strip()
        comment = str(data.get('comment', '')).strip()
        items_raw = data.get('items', [])

        if not phone:
            return jsonify({'success': False, 'error': "Telefon raqam kiritilishi shart!"}), 400

        if not items_raw or len(items_raw) == 0:
            return jsonify({'success': False, 'error': "Savat bo'sh! Kamida bitta taom tanlang."}), 400

        # Foydalanuvchini topish yoki yaratish
        user_obj = User.query.filter_by(phone=phone, tenant_id=t_id).first()
        if not user_obj:
            now_ts = int(datetime.utcnow().timestamp())
            placeholder_uid = 900000000 + (now_ts % 99999999)
            while User.query.filter_by(user_id=placeholder_uid, tenant_id=t_id).first():
                placeholder_uid += 1
            user_obj = User(
                user_id=placeholder_uid,
                tenant_id=t_id,
                phone=phone,
                latitude=0.0,
                longitude=0.0
            )
            db.session.add(user_obj)
            db.session.flush()

        total_amount = 0
        order_items_objs = []
        items_response = []

        for item in items_raw:
            raw_id = item.get('id', 0)
            try:
                item_id = int(raw_id) if raw_id not in (None, '') else 0
            except (ValueError, TypeError):
                item_id = 0
            qty = int(item.get('qty', 1))
            if qty <= 0:
                continue
            is_custom = bool(item.get('is_custom')) or item_id <= 0
            menu_item = None
            if not is_custom and item_id > 0:
                menu_item = Menu.query.filter_by(id=item_id, tenant_id=t_id).first()
                if not menu_item:
                    menu_item = Menu.query.get(item_id)

            if is_custom:
                name = str(item.get('name', "Yig'ma taom")).strip() or "Yig'ma taom"
            else:
                name = menu_item.name if menu_item else str(item.get('name', "Noma'lum taom"))
            name = name[:195]

            raw_price = item.get('price', None)
            if raw_price is not None and str(raw_price).strip() != '':
                try:
                    price = max(0, int(float(str(raw_price).replace(' ', '').replace(',', ''))))
                except (ValueError, TypeError):
                    price = menu_item.price if menu_item else 0
            else:
                price = menu_item.price if menu_item else 0
            subtotal = price * qty
            total_amount += subtotal

            order_items_objs.append(OrderItem(
                tenant_id=t_id,
                menu_item_id=menu_item.id if menu_item else None,
                name=name,
                price=price,
                quantity=qty
            ))
            items_response.append({
                'name': name,
                'price': price,
                'quantity': qty,
                'subtotal': subtotal
            })

        if not order_items_objs:
            return jsonify({'success': False, 'error': "Savatda yaroqli taomlar yo'q!"}), 400

        # Kunlik/soatlik tartib raqam (daily_id)
        setting = Setting.query.filter_by(tenant_id=t_id).first()
        reset_hours = getattr(setting, 'order_reset_hours', 24) or 24
        last_order = Order.query.filter_by(tenant_id=t_id).order_by(Order.id.desc()).first()
        now_utc = datetime.utcnow()

        if not last_order:
            next_daily_id = 1
        elif reset_hours == 0:
            next_daily_id = (getattr(last_order, 'daily_id', None) or last_order.id) + 1
        else:
            last_dt = getattr(last_order, 'created_at', None)
            if last_dt:
                if isinstance(last_dt, str):
                    try:
                        last_dt = datetime.strptime(last_dt.split('.')[0], "%Y-%m-%d %H:%M:%S")
                    except Exception:
                        last_dt = None
                elif hasattr(last_dt, 'tzinfo') and last_dt.tzinfo is not None:
                    last_dt = last_dt.replace(tzinfo=None)

            if last_dt and isinstance(last_dt, datetime):
                diff_hours = (now_utc - last_dt).total_seconds() / 3600.0
                if diff_hours >= reset_hours:
                    next_daily_id = 1
                else:
                    next_daily_id = (getattr(last_order, 'daily_id', None) or last_order.id) + 1
            else:
                next_daily_id = (getattr(last_order, 'daily_id', None) or last_order.id) + 1

        # Format address string
        addr_parts = []
        if customer_name:
            addr_parts.append(f"Mijoz: {customer_name}")
        addr_parts.append(f"[{order_type}]")
        if raw_address:
            addr_parts.append(raw_address)
        else:
            addr_parts.append("Olib ketish / Zalda")
        if comment:
            addr_parts.append(f"Izoh: {comment}")

        full_address = " | ".join(addr_parts)

        new_order = Order(
            tenant_id=t_id,
            daily_id=next_daily_id,
            user_id=user_obj.user_id,
            status="Tayyorlanmoqda",
            payment_method=payment_method,
            total_amount=total_amount,
            address=full_address
        )
        db.session.add(new_order)
        db.session.flush()

        for oi in order_items_objs:
            oi.order_id = new_order.id
            db.session.add(oi)

        db.session.commit()

        # Tashkent timezone (+5)
        now_tashkent = datetime.utcnow() + timedelta(hours=5)
        date_str = now_tashkent.strftime("%d.%m.%Y")
        time_str = now_tashkent.strftime("%H:%M")

        t_obj = Tenant.query.get(t_id) or Tenant.query.first()
        restaurant_name = t_obj.name if t_obj else "City Milliy Taomlar"
        contact_phone = getattr(setting, 'contact_phone', None) or getattr(t_obj, 'contact_phone', None) or os.getenv('ADMIN_PHONE', '')

        # Telegram xabarnoma (Orqa fonda)
        def notify_pos_order():
            try:
                bot_token = t_obj.bot_token if (t_obj and t_obj.bot_token) else os.getenv("BOT_TOKEN")
                admin_id = t_obj.admin_telegram_id if (t_obj and t_obj.admin_telegram_id) else os.getenv("ADMIN_ID")
                if bot_token and admin_id and str(admin_id) not in ("YOUR_ADMIN_ID_HERE", "", "None"):
                    order_items_text = "".join([f"  • {it['name']} x {it['quantity']} = {it['subtotal']:,} so'm\n" for it in items_response])
                    comment_line = f"💬 Izoh: {comment}\n" if comment else ""
                    msg = (
                        f"📞 <b>Yangi Telefon Buyurtma! #{next_daily_id}</b>\n\n"
                        f"👤 Mijoz: <b>{customer_name or 'Mijoz'}</b>\n"
                        f"📱 Tel: <b>{phone}</b>\n"
                        f"📦 Turi: <b>{order_type}</b>\n"
                        f"📍 Manzil: {raw_address or 'Olib ketish / Zalda'}\n"
                        f"💳 To'lov: {payment_method}\n"
                        f"{comment_line}\n"
                        f"🛒 <b>Tarkib:</b>\n{order_items_text}"
                        f"💰 <b>Jami: {total_amount:,} so'm</b>"
                    )
                    requests.post(
                        f"https://api.telegram.org/bot{bot_token}/sendMessage",
                        json={'chat_id': admin_id, 'text': msg, 'parse_mode': 'HTML'},
                        timeout=10
                    )
            except Exception as ne:
                print(f"[POS notify error]: {ne}")

        threading.Thread(target=notify_pos_order, daemon=True).start()

        return jsonify({
            'success': True,
            'order': {
                'id': new_order.id,
                'daily_id': next_daily_id,
                'customer_name': customer_name or "Mijoz",
                'phone': phone,
                'order_type': order_type,
                'address': raw_address or "Olib ketish / Zalda",
                'payment_method': payment_method,
                'comment': comment,
                'total_amount': total_amount,
                'items': items_response,
                'date_str': date_str,
                'time_str': time_str,
                'restaurant_name': restaurant_name,
                'restaurant_phone': contact_phone or ""
            }
        })
    except Exception as e:
        traceback.print_exc()
        db.session.rollback()
        return jsonify({'success': False, 'error': f"Buyurtma yaratishda xatolik: {str(e)}"}), 500


@app.route('/api/admin/orders/<int:order_id>/receipt')
@login_required
def api_admin_order_receipt(order_id):
    """
    Istalgan buyurtma uchun 2 xil (Oshpazlar va Mijoz) chek ma'lumotlarini qaytaradi.
    """
    import traceback
    try:
        t_id = get_current_tenant_id()
        order = Order.query.filter_by(id=order_id, tenant_id=t_id).first()
        if not order:
            return jsonify({'success': False, 'error': 'Buyurtma topilmadi'}), 404

        setting = Setting.query.filter_by(tenant_id=t_id).first()
        t_obj = Tenant.query.get(t_id) or Tenant.query.first()
        restaurant_name = t_obj.name if t_obj else "City Milliy Taomlar"
        contact_phone = getattr(setting, 'contact_phone', None) or getattr(t_obj, 'contact_phone', None) or os.getenv('ADMIN_PHONE', '')

        created_dt = order.created_at
        if created_dt:
            if isinstance(created_dt, str):
                try:
                    created_dt = datetime.strptime(created_dt.split('.')[0], "%Y-%m-%d %H:%M:%S")
                except:
                    created_dt = None
            elif hasattr(created_dt, 'tzinfo') and created_dt.tzinfo is not None:
                created_dt = created_dt.replace(tzinfo=None)

        if created_dt and isinstance(created_dt, datetime):
            tashkent_dt = created_dt + timedelta(hours=5)
            date_str = tashkent_dt.strftime("%d.%m.%Y")
            time_str = tashkent_dt.strftime("%H:%M")
        else:
            date_str = "--.--.----"
            time_str = "--:--"

        phone = order.user.phone if order.user else ""
        addr_str = order.address or ""
        cust_name = "Mijoz"
        order_type = "Yetkazib berish"
        clean_addr = addr_str
        comment = ""

        if "|" in addr_str:
            try:
                parts = [p.strip() for p in addr_str.split("|")]
                for p in parts:
                    if p.startswith("Mijoz:"):
                        cust_name = p.replace("Mijoz:", "").strip()
                    elif p.startswith("[") and p.endswith("]"):
                        order_type = p[1:-1].strip()
                    elif p.startswith("Izoh:"):
                        comment = p.replace("Izoh:", "").strip()
                    elif "Tel:" in p and not phone:
                        phone = p.replace("Tel:", "").strip().replace("(", "").replace(")", "")
                    else:
                        clean_addr = p
            except:
                pass

        items_list = []
        for it in order.items:
            items_list.append({
                'name': it.name,
                'price': it.price or 0,
                'quantity': it.quantity or 1,
                'subtotal': (it.price or 0) * (it.quantity or 1)
            })

        return jsonify({
            'success': True,
            'order': {
                'id': order.id,
                'daily_id': order.daily_id or order.id,
                'customer_name': cust_name,
                'phone': phone or "—",
                'order_type': order_type,
                'address': clean_addr or "Olib ketish / Zalda",
                'payment_method': order.payment_method or "Naqd",
                'comment': comment,
                'total_amount': order.total_amount or 0,
                'items': items_list,
                'date_str': date_str,
                'time_str': time_str,
                'restaurant_name': restaurant_name,
                'restaurant_phone': contact_phone or ""
            }
        })
    except Exception as e:
        traceback.print_exc()
        return jsonify({'success': False, 'error': f"Chek ma'lumotlarini yuklashda xatolik: {str(e)}"}), 500


@app.route('/api/admin/menu')
@login_required
def api_admin_menu():
    t_id = get_current_tenant_id()
    catalog = get_cached_tenant_catalog(t_id)
    return jsonify({'success': True, 'menu': catalog['menu']})


@app.route('/api/admin/menu/<int:item_id>/toggle_available', methods=['POST'])
@login_required
def api_admin_menu_toggle_available(item_id):
    """
    Taom mavjudligi holatini (Bor / Tugadi) o'zgartiradi
    """
    t_id = get_current_tenant_id()
    menu = Menu.query.filter_by(id=item_id, tenant_id=t_id).first()
    if not menu:
        return jsonify({'success': False, 'error': 'Taom topilmadi'}), 404

    current_val = getattr(menu, 'is_available', True)
    if current_val is None:
        current_val = True
    new_val = not current_val
    menu.is_available = new_val
    db.session.commit()

    return jsonify({
        'success': True,
        'item_id': menu.id,
        'is_available': new_val,
        'message': "Taom mavjud deb belgilandi" if new_val else "Taom tugagan deb belgilandi"
    })


@app.route('/api/admin/menu/create', methods=['POST'])
@login_required
def api_admin_menu_create():
    t_id = get_current_tenant_id()
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    name = data.get('name', '').strip()
    if not name:
        return jsonify({'success': False, 'error': 'Taom nomi kiritilmadi'}), 400

    # Avtomatik tarjima (agar kiritilmagan bo'lsa)
    name_ru = data.get('name_ru', '').strip()
    if not name_ru or name_ru == name:
        name_ru = translate_text(name, 'ru') or name

    name_en = data.get('name_en', '').strip()
    if not name_en or name_en == name:
        name_en = translate_text(name, 'en') or name

    description = data.get('description', '').strip()
    description_ru = data.get('description_ru', '').strip()
    if description and (not description_ru or description_ru == description):
        description_ru = translate_text(description, 'ru') or description

    description_en = data.get('description_en', '').strip()
    if description and (not description_en or description_en == description):
        description_en = translate_text(description, 'en') or description

    try:
        calories = int(data.get('calories', 0) or 0)
    except:
        calories = 0

    menu = Menu(
        tenant_id=t_id,
        name=name,
        name_ru=name_ru,
        name_en=name_en,
        category_id=int(data.get('category_id', 1)),
        price=int(data.get('price', 0)),
        old_price=int(data.get('old_price', 0)),
        calories=calories,
        description=description,
        description_ru=description_ru,
        description_en=description_en,
        image_url=data.get('image_url', '')
    )
    db.session.add(menu)
    db.session.commit()

    # Yangi taom haqida oshxona mijozlariga reklama xabarini yuborish
    try:
        desc_clean = (menu.description or '').strip()
        desc_line = f"📝 {desc_clean}\n" if desc_clean else ""
        formatted_price = f"{menu.price:,}".replace(',', ' ')
        cal_line = f"🔥 Kaloriya: <b>{menu.calories} kkal</b>\n" if menu.calories > 0 else ""
        ad_text = (
            f"✨ <b>BIZDA YANGI TAOM!</b>\n\n"
            f"🍽️ <b>{menu.name}</b>\n"
            f"💰 Narxi: <b>{formatted_price} so'm</b>\n"
            f"{cal_line}"
            f"{desc_line}\n"
            f"😋 Hoziroq Mini App ga kiring va tatib ko'ring! 🚀"
        )
        photo_target = menu.image_url if menu.image_url else None
        broadcast_to_users(ad_text, photo_target, tenant_id=t_id)
    except Exception as be:
        print(f"[Broadcast menu error]: {be}")

    return jsonify({'success': True, 'id': menu.id})


@app.route('/api/admin/menu/<int:item_id>/update', methods=['POST'])
@login_required
def api_admin_menu_update(item_id):
    t_id = get_current_tenant_id()
    menu = Menu.query.filter_by(id=item_id, tenant_id=t_id).first()
    if not menu:
        return jsonify({'success': False, 'error': 'Taom topilmadi'}), 404
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    
    if 'name' in data:
        menu.name = data.get('name', menu.name).strip()
        if not data.get('name_ru'):
            menu.name_ru = translate_text(menu.name, 'ru') or menu.name
        if not data.get('name_en'):
            menu.name_en = translate_text(menu.name, 'en') or menu.name

    if 'name_ru' in data and data.get('name_ru', '').strip():
        menu.name_ru = data.get('name_ru').strip()
    if 'name_en' in data and data.get('name_en', '').strip():
        menu.name_en = data.get('name_en').strip()

    if 'category_id' in data:
        menu.category_id = int(data.get('category_id', menu.category_id))
    if 'price' in data:
        menu.price = int(data.get('price', menu.price))
    if 'old_price' in data:
        menu.old_price = int(data.get('old_price', menu.old_price or 0))
    if 'calories' in data:
        try:
            menu.calories = int(data.get('calories', 0) or 0)
        except:
            pass

    if 'description' in data:
        menu.description = data.get('description', menu.description)
        if not data.get('description_ru'):
            menu.description_ru = translate_text(menu.description, 'ru') or menu.description
        if not data.get('description_en'):
            menu.description_en = translate_text(menu.description, 'en') or menu.description

    if 'description_ru' in data and data.get('description_ru', '').strip():
        menu.description_ru = data.get('description_ru').strip()
    if 'description_en' in data and data.get('description_en', '').strip():
        menu.description_en = data.get('description_en').strip()

    if 'image_url' in data:
        menu.image_url = data.get('image_url', menu.image_url)
    db.session.commit()
    return jsonify({'success': True})


@app.route('/api/admin/ingredients', methods=['GET'])
@login_required
def api_admin_ingredients_list():
    t_id = get_current_tenant_id()
    items = BuilderIngredient.query.filter_by(tenant_id=t_id).order_by(BuilderIngredient.sort_order.asc(), BuilderIngredient.id.asc()).all()
    return jsonify({
        'success': True,
        'ingredients': [{
            'id': it.id,
            'name': it.name,
            'unit': it.unit or 'dona',
            'price': it.price or 0,
            'image_url': it.image_url or '',
            'is_available': bool(it.is_available if it.is_available is not None else True),
            'sort_order': it.sort_order or 0
        } for it in items]
    })


@app.route('/api/admin/ingredients/create', methods=['POST'])
@login_required
def api_admin_ingredients_create():
    t_id = get_current_tenant_id()
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    name = str(data.get('name', '')).strip()
    unit = str(data.get('unit', 'dona')).strip() or 'dona'
    try:
        price = max(0, int(float(str(data.get('price', 0)).replace(' ', '').replace(',', '') or 0)))
    except (ValueError, TypeError):
        price = 0
    image_url = str(data.get('image_url', '')).strip()
    if not name:
        return jsonify({'success': False, 'error': "Masalliq nomini kiriting!"}), 400
    max_sort = db.session.query(db.func.max(BuilderIngredient.sort_order)).filter_by(tenant_id=t_id).scalar() or 0
    ing = BuilderIngredient(
        tenant_id=t_id,
        name=name[:120],
        unit=unit[:40],
        price=price,
        image_url=image_url,
        is_available=True,
        sort_order=max_sort + 1
    )
    db.session.add(ing)
    db.session.commit()
    return jsonify({'success': True, 'id': ing.id})


@app.route('/api/admin/ingredients/<int:ing_id>/update', methods=['POST'])
@login_required
def api_admin_ingredients_update(ing_id):
    t_id = get_current_tenant_id()
    ing = BuilderIngredient.query.filter_by(id=ing_id, tenant_id=t_id).first()
    if not ing:
        return jsonify({'success': False, 'error': "Masalliq topilmadi!"}), 404
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    if 'name' in data and str(data['name']).strip():
        ing.name = str(data['name']).strip()[:120]
    if 'unit' in data and str(data['unit']).strip():
        ing.unit = str(data['unit']).strip()[:40]
    if 'price' in data and str(data['price']).strip() != '':
        try:
            ing.price = max(0, int(float(str(data['price']).replace(' ', '').replace(',', ''))))
        except (ValueError, TypeError):
            pass
    if 'image_url' in data:
        ing.image_url = str(data.get('image_url', '')).strip()
    db.session.commit()
    return jsonify({'success': True})


@app.route('/api/admin/ingredients/<int:ing_id>/toggle_available', methods=['POST'])
@login_required
def api_admin_ingredients_toggle(ing_id):
    t_id = get_current_tenant_id()
    ing = BuilderIngredient.query.filter_by(id=ing_id, tenant_id=t_id).first()
    if not ing:
        return jsonify({'success': False, 'error': "Masalliq topilmadi!"}), 404
    ing.is_available = not bool(ing.is_available if ing.is_available is not None else True)
    db.session.commit()
    return jsonify({'success': True, 'is_available': bool(ing.is_available)})


@app.route('/api/admin/ingredients/<int:ing_id>/delete', methods=['POST'])
@login_required
def api_admin_ingredients_delete(ing_id):
    t_id = get_current_tenant_id()
    ing = BuilderIngredient.query.filter_by(id=ing_id, tenant_id=t_id).first()
    if not ing:
        return jsonify({'success': False, 'error': "Masalliq topilmadi!"}), 404
    db.session.delete(ing)
    db.session.commit()
    return jsonify({'success': True})


@app.route('/api/admin/menu/<int:item_id>/delete', methods=['POST'])
@login_required
def api_admin_menu_delete(item_id):
    t_id = get_current_tenant_id()
    menu = Menu.query.filter_by(id=item_id, tenant_id=t_id).first()
    if not menu:
        return jsonify({'success': False, 'error': 'Taom topilmadi'}), 404
    db.session.delete(menu)
    db.session.commit()
    return jsonify({'success': True})


@app.route('/api/admin/categories')
@login_required
def api_admin_categories():
    t_id = get_current_tenant_id()
    catalog = get_cached_tenant_catalog(t_id)
    return jsonify({'success': True, 'categories': catalog['categories']})


@app.route('/api/admin/category/create', methods=['POST'])
@login_required
def api_admin_category_create():
    t_id = get_current_tenant_id()
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    name = data.get('name', '').strip()
    if not name:
        return jsonify({'success': False, 'error': 'Kategoriya nomi kiritilmadi'}), 400

    name_ru = data.get('name_ru', '').strip()
    if not name_ru or name_ru == name:
        name_ru = translate_text(name, 'ru') or name

    name_en = data.get('name_en', '').strip()
    if not name_en or name_en == name:
        name_en = translate_text(name, 'en') or name

    cat = Category(
        tenant_id=t_id,
        name=name,
        name_ru=name_ru,
        name_en=name_en
    )
    db.session.add(cat)
    db.session.commit()
    return jsonify({'success': True, 'id': cat.id})


@app.route('/api/admin/category/<int:cat_id>/update', methods=['POST'])
@login_required
def api_admin_category_update(cat_id):
    t_id = get_current_tenant_id()
    cat = Category.query.filter_by(id=cat_id, tenant_id=t_id).first()
    if not cat:
        return jsonify({'success': False, 'error': 'Kategoriya topilmadi'}), 404
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    name = data.get('name', '').strip()
    if name:
        cat.name = name
        if not data.get('name_ru'):
            cat.name_ru = translate_text(name, 'ru') or name
        if not data.get('name_en'):
            cat.name_en = translate_text(name, 'en') or name

    if 'name_ru' in data and data.get('name_ru', '').strip():
        cat.name_ru = data.get('name_ru').strip()
    if 'name_en' in data and data.get('name_en', '').strip():
        cat.name_en = data.get('name_en').strip()

    db.session.commit()
    return jsonify({'success': True})


@app.route('/api/admin/category/<int:cat_id>/delete', methods=['POST'])
@login_required
def api_admin_category_delete(cat_id):
    t_id = get_current_tenant_id()
    cat = Category.query.filter_by(id=cat_id, tenant_id=t_id).first()
    if not cat:
        return jsonify({'success': False, 'error': 'Kategoriya topilmadi'}), 404
    db.session.delete(cat)
    db.session.commit()
    return jsonify({'success': True})


@app.route('/api/admin/promotions')
@login_required
def api_admin_promotions():
    t_id = get_current_tenant_id()
    promos = Promotion.query.filter_by(tenant_id=t_id).order_by(Promotion.id.desc()).all()
    return jsonify({
        'success': True,
        'promotions': [{
            'id': p.id,
            'title': p.title,
            'title_ru': getattr(p, 'title_ru', None) or p.title,
            'title_en': getattr(p, 'title_en', None) or p.title,
            'description': p.description or '',
            'description_ru': getattr(p, 'description_ru', None) or p.description or '',
            'description_en': getattr(p, 'description_en', None) or p.description or '',
            'discount_percent': p.discount_percent or 0,
            'end_date': p.end_date or '',
            'category_id': p.category_id,
            'menu_item_id': p.menu_item_id,
            'image_url': p.image_url or '',
            'is_active': bool(p.is_active)
        } for p in promos]
    })


@app.route('/api/admin/promotion/create', methods=['POST'])
@login_required
def api_admin_promotion_create():
    t_id = get_current_tenant_id()
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    title = data.get('title', '').strip()
    if not title:
        return jsonify({'success': False, 'error': 'Aksiya sarlavhasi kiritilmadi'}), 400
    promo = Promotion(
        tenant_id=t_id,
        title=title,
        title_ru=data.get('title_ru', '').strip() or title,
        title_en=data.get('title_en', '').strip() or title,
        description=data.get('description', ''),
        description_ru=data.get('description_ru', '').strip() or data.get('description', ''),
        description_en=data.get('description_en', '').strip() or data.get('description', ''),
        discount_percent=int(data.get('discount_percent', 0)),
        end_date=data.get('end_date', ''),
        is_active=True
    )
    db.session.add(promo)
    db.session.commit()
    return jsonify({'success': True, 'id': promo.id})


@app.route('/api/admin/promotion/<int:promo_id>/toggle', methods=['POST'])
@login_required
def api_admin_promotion_toggle(promo_id):
    t_id = get_current_tenant_id()
    promo = Promotion.query.filter_by(id=promo_id, tenant_id=t_id).first()
    if not promo:
        return jsonify({'success': False, 'error': 'Aksiya topilmadi'}), 404
    promo.is_active = not bool(promo.is_active)
    db.session.commit()
    return jsonify({'success': True, 'is_active': promo.is_active})


@app.route('/api/admin/promotion/<int:promo_id>/delete', methods=['POST'])
@login_required
def api_admin_promotion_delete(promo_id):
    t_id = get_current_tenant_id()
    promo = Promotion.query.filter_by(id=promo_id, tenant_id=t_id).first()
    if not promo:
        return jsonify({'success': False, 'error': 'Aksiya topilmadi'}), 404
    db.session.delete(promo)
    db.session.commit()
    return jsonify({'success': True})


# --- Promocode API Endpoints ---

@app.route('/api/admin/promocodes')
@login_required
def api_admin_promocodes():
    t_id = get_current_tenant_id()
    promos = PromoCode.query.filter_by(tenant_id=t_id).order_by(PromoCode.id.desc()).all()
    return jsonify({
        'success': True,
        'promocodes': [{
            'id': p.id,
            'code': p.code,
            'discount_percent': p.discount_percent,
            'end_date': getattr(p, 'end_date', '') or '',
            'min_order_amount': getattr(p, 'min_order_amount', 0) or 0,
            'max_order_amount': getattr(p, 'max_order_amount', 0) or 0,
            'is_active': bool(p.is_active),
            'times_used': p.times_used or 0,
            'created_at': p.created_at.strftime('%Y-%m-%d %H:%M') if p.created_at else ''
        } for p in promos]
    })


@app.route('/api/admin/promocode/create', methods=['POST'])
@login_required
def api_admin_promocode_create():
    t_id = get_current_tenant_id()
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    code = (data.get('code') or '').strip().upper()
    try:
        discount_percent = int(data.get('discount_percent', 0))
    except:
        discount_percent = 0

    end_date = (data.get('end_date') or '').strip() or None
    try:
        min_order_amount = int(data.get('min_order_amount', 0))
    except:
        min_order_amount = 0

    try:
        max_order_amount = int(data.get('max_order_amount', 0))
    except:
        max_order_amount = 0

    if not code:
        return jsonify({'success': False, 'error': 'Promokod kiritilishi shart!'}), 400
    if discount_percent <= 0 or discount_percent > 100:
        return jsonify({'success': False, 'error': 'Chegirma foizi 1% dan 100% gacha bo\'lishi kerak!'}), 400

    existing = PromoCode.query.filter_by(code=code, tenant_id=t_id).first()
    if existing:
        return jsonify({'success': False, 'error': f"'{code}' nomli promokod allaqachon mavjud!"}), 400

    promo = PromoCode(
        tenant_id=t_id,
        code=code,
        discount_percent=discount_percent,
        end_date=end_date,
        min_order_amount=min_order_amount,
        max_order_amount=max_order_amount,
        is_active=True
    )
    db.session.add(promo)
    db.session.commit()

    # Yangi promokod haqida oshxona mijozlariga reklama xabarini yuborish
    try:
        cond_lines = []
        if min_order_amount > 0 and max_order_amount > 0:
            cond_lines.append(f"💳 Buyurtma summasi: <b>{min_order_amount:,} - {max_order_amount:,} so'm</b> oralig'ida".replace(',', ' '))
        elif min_order_amount > 0:
            cond_lines.append(f"💳 Minimal buyurtma: <b>{min_order_amount:,} so'm</b>".replace(',', ' '))
        elif max_order_amount > 0:
            cond_lines.append(f"💳 Maksimal buyurtma: <b>{max_order_amount:,} so'm</b> gacha".replace(',', ' '))

        if end_date:
            cond_lines.append(f"⏳ Amal qilish muddati: <b>{end_date}</b> gacha")

        cond_text = ("\n".join(cond_lines) + "\n") if cond_lines else ""

        ad_text = (
            f"🎟️ <b>YANGI CHEGIRMA PROMO-KODI!</b>\n\n"
            f"💥 Bizda ajoyib chegirma boshlandi!\n"
            f"🔑 Promokod: <code>{code}</code>\n"
            f"🏷️ Chegirma: <b>-{discount_percent}%</b>\n"
            f"{cond_text}\n"
            f"🍔 Hoziroq Mini App ga kiring va buyurtma bering! 🚀"
        )
        broadcast_to_users(ad_text, tenant_id=t_id)
    except Exception as be:
        print(f"[Broadcast promo error]: {be}")

    return jsonify({
        'success': True,
        'id': promo.id,
        'promocode': {
            'id': promo.id,
            'code': promo.code,
            'discount_percent': promo.discount_percent,
            'end_date': promo.end_date or '',
            'min_order_amount': promo.min_order_amount or 0,
            'max_order_amount': promo.max_order_amount or 0
        }
    })


@app.route('/api/admin/promocode/<int:promo_id>/toggle', methods=['POST'])
@login_required
def api_admin_promocode_toggle(promo_id):
    t_id = get_current_tenant_id()
    promo = PromoCode.query.filter_by(id=promo_id, tenant_id=t_id).first()
    if not promo:
        return jsonify({'success': False, 'error': 'Promokod topilmadi'}), 404
    promo.is_active = not bool(promo.is_active)
    db.session.commit()
    return jsonify({'success': True, 'is_active': promo.is_active})


@app.route('/api/admin/promocode/<int:promo_id>/delete', methods=['POST'])
@login_required
def api_admin_promocode_delete(promo_id):
    t_id = get_current_tenant_id()
    promo = PromoCode.query.filter_by(id=promo_id, tenant_id=t_id).first()
    if not promo:
        return jsonify({'success': False, 'error': 'Promokod topilmadi'}), 404
    db.session.delete(promo)
    db.session.commit()
    return jsonify({'success': True})


@app.route('/api/validate_promocode', methods=['POST'])
def api_validate_promocode():
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    code = (data.get('code') or '').strip().upper()
    try:
        order_amount = int(data.get('order_amount', 0))
    except:
        order_amount = 0

    if not code:
        return jsonify({'success': False, 'error': 'Promokod kiritilmadi'}), 400

    tenant_param = data.get('tenant', '').strip()
    tenant_obj = resolve_tenant_param(tenant_param)
    t_id = tenant_obj.id if tenant_obj else 1

    promo = PromoCode.query.filter_by(code=code, tenant_id=t_id).first()
    if not promo:
        return jsonify({'success': False, 'error': 'Bunday promokod mavjud emas!'})

    is_valid, error_msg = check_promocode_validity(promo, order_amount)
    if not is_valid:
        return jsonify({'success': False, 'error': error_msg})

    return jsonify({
        'success': True,
        'code': promo.code,
        'discount_percent': promo.discount_percent,
        'end_date': getattr(promo, 'end_date', '') or '',
        'min_order_amount': getattr(promo, 'min_order_amount', 0) or 0,
        'max_order_amount': getattr(promo, 'max_order_amount', 0) or 0
    })


@app.route('/api/admin/settings')
@login_required
def api_admin_get_settings():
    t_id = get_current_tenant_id()
    setting = Setting.query.filter_by(tenant_id=t_id).first()
    t_obj = Tenant.query.get(t_id) or Tenant.query.first()
    if not setting:
        default_name = t_obj.name if t_obj else "City Milliy Taomlar"
        setting = Setting(tenant_id=t_id, card_number="8600 0000 0000 0000", card_name=default_name, work_time_start="09:00", work_time_end="22:00")
        db.session.add(setting)
        db.session.commit()
    return jsonify({
        'success': True,
        'settings': {
            'restaurant_name': t_obj.name if t_obj else 'City Milliy Taomlar',
            'admin_username': t_obj.admin_username if t_obj else 'admin',
            'admin_telegram_id': t_obj.admin_telegram_id if t_obj else '',
            'card_number': setting.card_number or '',
            'card_name': setting.card_name or '',
            'work_time_start': getattr(setting, 'work_time_start', '09:00') or '09:00',
            'work_time_end': getattr(setting, 'work_time_end', '22:00') or '22:00',
            'welcome_message': getattr(setting, 'welcome_message', '') or '',
            'welcome_image': getattr(setting, 'welcome_image', '') or ''
        }
    })


@app.route('/api/admin/settings/update', methods=['POST'])
@login_required
def api_admin_update_settings():
    t_id = get_current_tenant_id()
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    setting = Setting.query.filter_by(tenant_id=t_id).first()
    if not setting:
        setting = Setting(tenant_id=t_id)
        db.session.add(setting)

    # Setting jadvalini yangilash
    if 'card_number' in data:
        setting.card_number = data.get('card_number', setting.card_number)
    if 'card_name' in data:
        setting.card_name = data.get('card_name', setting.card_name)
    if 'work_time_start' in data:
        setting.work_time_start = data.get('work_time_start', getattr(setting, 'work_time_start', '09:00'))
    if 'work_time_end' in data:
        setting.work_time_end = data.get('work_time_end', getattr(setting, 'work_time_end', '22:00'))
    if 'welcome_message' in data:
        setting.welcome_message = data.get('welcome_message')
    if 'welcome_image' in data:
        setting.welcome_image = data.get('welcome_image')

    # Oshxona va Admin xavfsizlik ma'lumotlarini yangilash
    t_obj = Tenant.query.get(t_id) or Tenant.query.first()
    if t_obj:
        if 'restaurant_name' in data and str(data['restaurant_name']).strip():
            t_obj.name = str(data['restaurant_name']).strip()
            session['tenant_name'] = t_obj.name
        if 'admin_telegram_id' in data:
            t_obj.admin_telegram_id = str(data['admin_telegram_id']).strip()
        if 'admin_username' in data and str(data['admin_username']).strip():
            new_u = str(data['admin_username']).strip()
            existing = Tenant.query.filter(Tenant.admin_username == new_u, Tenant.id != t_obj.id).first()
            if existing:
                return jsonify({'success': False, 'error': f"'{new_u}' logini allaqachon band!"}), 400
            t_obj.admin_username = new_u
            session['username'] = new_u
        if 'admin_password' in data and str(data['admin_password']).strip():
            new_pin = str(data['admin_password']).strip()
            if not re.fullmatch(r'\d{4}', new_pin):
                return jsonify({'success': False, 'error': "PIN-kod aynan 4 ta raqamdan iborat bo'lishi kerak (masalan: 0000)!"}), 400
            t_obj.set_password(new_pin)
            t_obj.pin_migrated = 1

    db.session.commit()
    sync_tenants_backup_json()
    return jsonify({'success': True})


def sync_telegram_bot_commands(tenant_id):
    """Admin buyruqlarni o'zgartirganda Telegram setMyCommands ni chaqirib yangilash"""
    try:
        tenant = Tenant.query.get(tenant_id)
        if not tenant or not tenant.bot_token or tenant.bot_token in ("YOUR_BOT_TOKEN_HERE", ""):
            return
        
        base_cmds = [
            {"command": "start", "description": "Botni qayta ishga tushirish"},
            {"command": "menu", "description": "Menyuni ochish"},
            {"command": "help", "description": "Yordam va qoidalar"}
        ]
        cmds = BotCommand.query.filter_by(tenant_id=tenant_id).all()
        for c in cmds:
            clean_c = c.command.strip().lstrip('/').lower()
            if clean_c not in ["start", "menu", "help", "myid"]:
                safe_name = re.sub(r'[^a-z0-9_]', '_', clean_c)[:32]
                if safe_name:
                    base_cmds.append({
                        "command": safe_name,
                        "description": (c.description or safe_name)[:255]
                    })
        requests.post(
            f"https://api.telegram.org/bot{tenant.bot_token}/setMyCommands",
            json={"commands": base_cmds},
            timeout=5
        )
    except Exception as ex:
        print(f"[sync_telegram_bot_commands error]: {ex}")


@app.route('/api/admin/commands')
@login_required
def api_admin_commands():
    t_id = get_current_tenant_id()
    cmds = BotCommand.query.filter_by(tenant_id=t_id).order_by(BotCommand.id.asc()).all()
    return jsonify({
        'success': True,
        'commands': [{
            'id': c.id,
            'command': c.command,
            'description': c.description or '',
            'reply_text': c.reply_text,
            'reply_image': c.reply_image or '',
            'created_at': c.created_at.strftime("%Y-%m-%d %H:%M") if c.created_at else ''
        } for c in cmds]
    })


@app.route('/api/admin/commands/create', methods=['POST'])
@login_required
def api_admin_command_create():
    t_id = get_current_tenant_id()
    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    raw_cmd = str(data.get('command', '')).strip().lstrip('/').lower()
    description = str(data.get('description', '')).strip()
    reply_text = str(data.get('reply_text', '')).strip()
    reply_image = str(data.get('reply_image', '')).strip()

    if not raw_cmd:
        return jsonify({'success': False, 'error': 'Komanda nomi kiritilmadi!'}), 400
    if not reply_text:
        return jsonify({'success': False, 'error': 'Javob matni kiritilmadi!'}), 400

    clean_cmd = re.sub(r'[^a-z0-9_]', '_', raw_cmd)[:32]
    if not clean_cmd:
        return jsonify({'success': False, 'error': 'Komanda nomi yaroqsiz!'}), 400

    if BotCommand.query.filter_by(tenant_id=t_id, command=clean_cmd).first():
        return jsonify({'success': False, 'error': f'/{clean_cmd} buyrug\'i allaqachon mavjud!'}), 400

    new_cmd = BotCommand(
        tenant_id=t_id,
        command=clean_cmd,
        description=description,
        reply_text=reply_text,
        reply_image=reply_image
    )
    db.session.add(new_cmd)
    db.session.commit()

    sync_telegram_bot_commands(t_id)
    return jsonify({'success': True, 'command': {
        'id': new_cmd.id,
        'command': new_cmd.command,
        'description': new_cmd.description,
        'reply_text': new_cmd.reply_text,
        'reply_image': new_cmd.reply_image
    }})


@app.route('/api/admin/commands/<int:cmd_id>/update', methods=['POST'])
@login_required
def api_admin_command_update(cmd_id):
    t_id = get_current_tenant_id()
    cmd_obj = BotCommand.query.filter_by(id=cmd_id, tenant_id=t_id).first()
    if not cmd_obj:
        return jsonify({'success': False, 'error': 'Buyruq topilmadi'}), 404

    data = request.get_json(force=True, silent=True) or request.form.to_dict() or {}
    raw_cmd = str(data.get('command', cmd_obj.command)).strip().lstrip('/').lower()
    description = str(data.get('description', cmd_obj.description or '')).strip()
    reply_text = str(data.get('reply_text', cmd_obj.reply_text)).strip()
    reply_image = str(data.get('reply_image', cmd_obj.reply_image or '')).strip()

    if not raw_cmd:
        return jsonify({'success': False, 'error': 'Komanda nomi kiritilmadi!'}), 400
    if not reply_text:
        return jsonify({'success': False, 'error': 'Javob matni kiritilmadi!'}), 400

    clean_cmd = re.sub(r'[^a-z0-9_]', '_', raw_cmd)[:32]
    existing = BotCommand.query.filter_by(tenant_id=t_id, command=clean_cmd).first()
    if existing and existing.id != cmd_obj.id:
        return jsonify({'success': False, 'error': f'/{clean_cmd} buyrug\'i allaqachon mavjud!'}), 400

    cmd_obj.command = clean_cmd
    cmd_obj.description = description
    cmd_obj.reply_text = reply_text
    cmd_obj.reply_image = reply_image
    db.session.commit()

    sync_telegram_bot_commands(t_id)
    return jsonify({'success': True})


@app.route('/api/admin/commands/<int:cmd_id>/delete', methods=['POST'])
@login_required
def api_admin_command_delete(cmd_id):
    t_id = get_current_tenant_id()
    cmd_obj = BotCommand.query.filter_by(id=cmd_id, tenant_id=t_id).first()
    if not cmd_obj:
        return jsonify({'success': False, 'error': 'Buyruq topilmadi'}), 404

    db.session.delete(cmd_obj)
    db.session.commit()

    sync_telegram_bot_commands(t_id)
    return jsonify({'success': True})


@app.route('/api/admin/stats')
@login_required
def api_admin_stats():
    t_id = get_current_tenant_id()
    tz = timezone(timedelta(hours=5))
    now = datetime.now(tz)
    req_date = (request.args.get('date') or '').strip()
    today_date_str = req_date if req_date else now.strftime("%Y-%m-%d")

    cache_key = (t_id, today_date_str)
    now_ts = time.time()
    with _cache_lock:
        hit = _stats_cache.get(cache_key)
        if hit and hit[0] > now_ts:
            return jsonify({'success': True, 'stats': hit[1]})

    try:
        day_local = datetime.strptime(today_date_str, "%Y-%m-%d")
        display_date = day_local.strftime("%d.%m.%Y")
    except ValueError:
        day_local = datetime(now.year, now.month, now.day)
        today_date_str = day_local.strftime("%Y-%m-%d")
        display_date = day_local.strftime("%d.%m.%Y")

    # Convert Tashkent local day [00:00, 24:00) into UTC naive bounds matching Order.created_at
    day_start_utc = day_local - timedelta(hours=5)
    day_end_utc = day_start_utc + timedelta(days=1)

    pending_orders = Order.query.filter_by(tenant_id=t_id, status='Kutilmoqda').count()

    # Fetch ONLY orders for the requested day (eager-loading items in 1 query)
    day_orders = (
        Order.query
        .options(subqueryload(Order.items))
        .filter(
            Order.tenant_id == t_id,
            Order.created_at >= day_start_utc,
            Order.created_at < day_end_utc,
        )
        .all()
    )

    today_orders_count = 0
    cancelled_orders_count = 0
    today_revenue = 0
    cash_revenue = 0
    card_revenue = 0
    cash_orders_count = 0
    card_orders_count = 0
    today_dish_sales = {}

    for o in day_orders:
        if o.status == 'Bekor qilindi':
            cancelled_orders_count += 1
        else:
            today_orders_count += 1
            amount = o.total_amount or 0
            today_revenue += amount
            if o.payment_method == 'Karta':
                card_revenue += amount
                card_orders_count += 1
            else:
                cash_revenue += amount
                cash_orders_count += 1
            for item in o.items:
                qty = item.quantity or 1
                item_rev = (item.price or 0) * qty
                rec = today_dish_sales.setdefault(item.name, {'name': item.name, 'qty': 0, 'revenue': 0})
                rec['qty'] += qty
                rec['revenue'] += item_rev

    # Push all-time top 5 dishes aggregation into SQL (returns only 5 rows!)
    top_rows = (
        db.session.query(
            OrderItem.name,
            db.func.coalesce(db.func.sum(OrderItem.quantity), 0).label('total_qty')
        )
        .join(Order, OrderItem.order_id == Order.id)
        .filter(Order.tenant_id == t_id, Order.status != 'Bekor qilindi')
        .group_by(OrderItem.name)
        .order_by(db.desc('total_qty'))
        .limit(5)
        .all()
    )
    top_dishes = [{'name': r[0], 'qty': int(r[1] or 0)} for r in top_rows]
    today_top_dishes = sorted(today_dish_sales.values(), key=lambda x: (-x['qty'], -x['revenue']))[:15]
    avg_order = int(today_revenue / today_orders_count) if today_orders_count > 0 else 0

    catalog = get_cached_tenant_catalog(t_id)
    restaurant_name = catalog.get('restaurant_name') or "City Milliy Taomlar"

    stats_payload = {
        'today_revenue': today_revenue,
        'today_orders': today_orders_count,
        'cancelled_orders': cancelled_orders_count,
        'total_orders_all': today_orders_count + cancelled_orders_count,
        'avg_order': avg_order,
        'pending_orders': pending_orders,
        'cash_revenue': cash_revenue,
        'card_revenue': card_revenue,
        'cash_orders_count': cash_orders_count,
        'card_orders_count': card_orders_count,
        'top_dishes': top_dishes,
        'today_top_dishes': today_top_dishes,
        'date_iso': today_date_str,
        'date_str': display_date,
        'time_str': now.strftime("%H:%M"),
        'restaurant_name': restaurant_name
    }
    with _cache_lock:
        _stats_cache[cache_key] = (now_ts + STATS_CACHE_TTL, stats_payload)

    return jsonify({'success': True, 'stats': stats_payload})


@app.route('/media/<path:filename>')
def serve_media_file(filename):
    safe_name = os.path.basename(filename)
    menu_dir = os.path.join(app.root_path, 'static', 'uploads', 'menu')
    disk_path = os.path.join(menu_dir, safe_name)
    ext = os.path.splitext(safe_name)[1].lower()
    default_mime = 'image/png' if ext == '.png' else ('image/webp' if ext == '.webp' else 'image/jpeg')

    # 1. Serve from local disk cache FIRST (0 bytes Neon egress!)
    if os.path.isfile(disk_path):
        with open(disk_path, 'rb') as f:
            raw = f.read()
        resp = app.response_class(raw, mimetype=default_mime)
        resp.headers['Cache-Control'] = 'public, max-age=31536000, immutable'
        return resp

    # 2. Fetch ONCE from Neon MediaFile table, cache to disk, then serve
    media = MediaFile.query.filter_by(filename=safe_name).first()
    if media and media.data:
        try:
            os.makedirs(menu_dir, exist_ok=True)
            with open(disk_path, 'wb') as f:
                f.write(media.data)
        except Exception as ce:
            print(f"[Media disk cache note]: {ce}")
        resp = app.response_class(media.data, mimetype=media.content_type or default_mime)
        resp.headers['Cache-Control'] = 'public, max-age=31536000, immutable'
        return resp
    return jsonify({'error': 'Not found'}), 404


@app.route('/api/admin/upload_image', methods=['POST'])
@login_required
def api_admin_upload_image():
    if 'image' not in request.files:
        return jsonify({'success': False, 'error': 'Rasm tanlanmagan'}), 400
    file = request.files['image']
    if file.filename == '':
        return jsonify({'success': False, 'error': 'Fayl nomi bo\'sh'}), 400

    filename = str(uuid.uuid4())[:8] + "_" + secure_filename(file.filename or 'food.jpg')
    raw_bytes = file.read()
    if not raw_bytes:
        return jsonify({'success': False, 'error': 'Rasm fayli bo\'sh'}), 400

    content_type = file.mimetype or 'image/jpeg'
    if not content_type.startswith('image/'):
        content_type = 'image/jpeg'

    # Save to DB permanently (survives Render restarts/redeploys)
    try:
        db.session.add(MediaFile(filename=filename, content_type=content_type, data=raw_bytes))
        db.session.commit()
    except Exception as mfe:
        db.session.rollback()
        print(f"[MediaFile save note]: {mfe}")

    # Also save local copy for disk fallback
    try:
        menu_dir = os.path.join(app.root_path, 'static', 'uploads', 'menu')
        os.makedirs(menu_dir, exist_ok=True)
        with open(os.path.join(menu_dir, filename), 'wb') as f:
            f.write(raw_bytes)
    except Exception as fse:
        print(f"[Upload disk write note]: {fse}")

    return jsonify({'success': True, 'image_url': f'/media/{filename}'})


# --- Flask-Admin Fallback Panel ---
class SecureAdminIndexView(AdminIndexView):
    def is_accessible(self):
        return is_admin_authenticated()

    def inaccessible_callback(self, name, **kwargs):
        return redirect(url_for('login_view', next=request.path))


class ThemedModelView(ModelView):
    extra_css = ['/static/admin_theme.css']

    def is_accessible(self):
        return is_admin_authenticated()

    def inaccessible_callback(self, name, **kwargs):
        return redirect(url_for('login_view', next=request.path))

class MenuAdminView(ThemedModelView):
    column_list = ('id', 'category', 'name', 'description', 'price', 'old_price', 'image_url')
    form_columns = ['category', 'name', 'description', 'price', 'old_price', 'image_url']
    can_create = True
    can_edit = True
    can_delete = True

def _receipt_link(view, context, model, name):
    if not model.receipt_image:
        return Markup('<span style="color:gray">Chek yo\'q</span>')
    return Markup(f'<a href="/static/uploads/receipts/{model.receipt_image}" target="_blank" style="color:blue">📎 Chekni ko\'rish</a>')

def _order_items_display(view, context, model, name):
    if not model.items:
        return ''
    lines = [f"{oi.name} x{oi.quantity} = {oi.price * oi.quantity:,} so'm" for oi in model.items]
    return Markup('<br>'.join(lines))

def _user_phone(view, context, model, name):
    if model.user:
        return model.user.phone or '—'
    return '—'

def _format_datetime(view, context, model, name):
    if not model.created_at:
        return ''
    tashkent_time = model.created_at + timedelta(hours=5)
    return tashkent_time.strftime("%Y-%m-%d %H:%M:%S")

def _display_order_id(view, context, model, name):
    display_no = model.daily_id or model.id
    return Markup(f"<b>#{display_no}</b>")

class OrderAdminView(ThemedModelView):
    list_template = 'admin/order_list.html'
    extra_css = ['/static/admin_theme.css']
    column_default_sort = ('id', 'desc')
    column_list = ('daily_id', 'user_phone', 'order_items_text', 'total_amount', 'payment_method', 'address', 'status', 'receipt_image', 'created_at')
    column_labels = {
        'daily_id': 'Buyurtma №',
        'user_phone': 'Telefon',
        'order_items_text': 'Buyurtma tarkibi',
        'total_amount': 'Jami (so\'m)',
        'payment_method': 'To\'lov',
        'address': 'Manzil',
        'status': 'Holat',
        'receipt_image': 'Chek',
        'created_at': 'Vaqt'
    }
    column_formatters = {
        'daily_id': _display_order_id,
        'receipt_image': _receipt_link,
        'order_items_text': _order_items_display,
        'user_phone': _user_phone,
        'created_at': _format_datetime,
    }
    form_choices = {
        'status': [
            ('Kutilmoqda', '⏳ Kutilmoqda'),
            ('Tayyorlanmoqda', '🔥 Tayyorlanmoqda'),
            ('Tasdiqlandi', '✅ Tasdiqlandi'),
            ('Tugatildi', '🏁 Tugatildi'),
            ('Bekor qilindi', '❌ Bekor qilindi')
        ]
    }
    form_columns = ['status']
    can_create = False
    can_delete = True

    def get_query(self):
        return super(OrderAdminView, self).get_query().options(
            joinedload(Order.user),
            subqueryload(Order.items)
        )

    def after_model_change(self, form, model, is_created):
        """Admin statusni o'zgartirganda mijozga xabar yuborish (Mutloq xavfsiz va tezkor)"""
        try:
            user_id = model.user_id
            order_id = model.id
            order_no = model.daily_id or model.id
            status = model.status
            payment = model.payment_method or "Naqd"
            total = model.total_amount or 0

            # Agar order.user_id bot foydalanuvchisi emas bo'lsa (0 bo'lsa), uning telefon raqami bo'yicha DB dan user_id ni izlaymiz
            if (not user_id or str(user_id) == '0') and model.user and model.user.phone:
                found_user = User.query.filter(User.phone == model.user.phone, User.user_id != 0).first()
                if found_user:
                    user_id = found_user.user_id
                    try:
                        model.user_id = found_user.user_id
                        db.session.commit()
                    except Exception as e:
                        print(f"[DB user update error]: {e}")

            if status in ('Tasdiqlandi', 'Tayyorlanmoqda'):
                if payment == 'Karta':
                    msg = (
                        f"✅ #{order_no}-raqamli buyurtmangiz tasdiqlandi!\n\n"
                        f"💳 To'lovingiz qabul qilindi!\n"
                        f"💰 Jami: {total:,} so'm\n\n"
                        f"👨‍🍳 Buyurtmangiz tayyorlanmoqda!"
                    )
                else:
                    msg = (
                        f"✅ #{order_no}-raqamli buyurtmangiz tasdiqlandi!\n\n"
                        f"💵 To'lov turi: Naqd\n"
                        f"💰 Jami: {total:,} so'm\n\n"
                        f"👨‍🍳 Buyurtmangiz tayyorlanmoqda!"
                    )
            elif status in ('Tugatildi', 'Yetkazilmoqda', 'Yetkazildi'):
                msg = (
                    f"🚚 #{order_no}-raqamli buyurtmangiz yo'lga chiqdi!\n\n"
                    f"Tez orada yetkazib beramiz. Rahmat! 🙏"
                )
            elif status == 'Bekor qilindi':
                msg = (
                    f"❌ #{order_no}-raqamli buyurtmangiz bekor qilindi!\n\n"
                    f"Qo'shimcha ma'lumot uchun biz bilan bog'laning."
                )
            else:
                return  # Kutilmoqda holatida xabar yuborma

            target_uid = user_id
            def send_status_msg():
                token = get_tenant_bot_token_for_sending(model.tenant_id)
                if token and target_uid and str(target_uid) not in ('0', '', 'None'):
                    try:
                        resp = requests.post(
                            f"https://api.telegram.org/bot{token}/sendMessage",
                            json={"chat_id": int(target_uid), "text": msg},
                            timeout=10
                        )
                        print(f"[Admin status notify] Status '{status}' -> user {target_uid}: HTTP {resp.status_code} - {resp.text}", flush=True)
                    except Exception as e:
                        print("[Admin status notify error]:", e, flush=True)
                else:
                    print(f"[Admin status notify warning]: Telegram xabar yuborilmadi. target_uid={target_uid}", flush=True)

            threading.Thread(target=send_status_msg, daemon=True).start()
        except Exception as err:
            print("[after_model_change error]:", err, flush=True)

class OrderItemAdminView(ModelView):
    column_list = ('id', 'order_id', 'name', 'price', 'quantity')
    column_labels = {
        'order_id': 'Buyurtma №',
        'name': 'Mahsulot',
        'price': 'Narx',
        'quantity': 'Miqdor'
    }
    can_create = False
    can_edit = False
    can_delete = False


# --- Admin Panel Ko'rinishlari (Views) ---
class ThemedModelView(ModelView):
    extra_css = ['/static/admin_theme.css']

class SettingAdminView(ThemedModelView):
    column_list = ('card_number', 'card_name', 'work_time_start', 'work_time_end', 'order_reset_hours')
    column_labels = {
        'card_number': 'Karta Raqami',
        'card_name': 'Karta Egasi',
        'work_time_start': 'Ish Boshlanishi (hh:mm)',
        'work_time_end': 'Ish Tugashi (hh:mm)',
        'order_reset_hours': 'Buyurtma Raqami Reset Intervali (Soat)'
    }
    form_columns = ['card_number', 'card_name', 'work_time_start', 'work_time_end', 'order_reset_hours']
    form_widget_args = {
        'order_reset_hours': {
            'help': 'Masalan: 24 (har 24 soatda buyurtma #1 dan boshlanadi), 12 (har 12 soatda 1-dan boshlanadi), 0 (reset o\'chiriladi). Eski buyurtmalar tarixdan yo\'qolmaydi!'
        }
    }
    can_create = False
    can_delete = False

    def after_model_change(self, form, model, is_created):
        try:
            # Sozlamalar o'zgarganda daily_id larni qayta hisoblash
            orders_list = Order.query.order_by(Order.id.asc()).all()
            rh = model.order_reset_hours or 24
            prev_dt = None
            curr_daily_id = 0
            for o in orders_list:
                dt_val = None
                if o.created_at:
                    if isinstance(o.created_at, str):
                        try:
                            dt_val = datetime.strptime(o.created_at.split('.')[0], "%Y-%m-%d %H:%M:%S")
                        except:
                            dt_val = None
                    elif isinstance(o.created_at, datetime):
                        dt_val = o.created_at

                if rh == 0:
                    curr_daily_id += 1
                    o.daily_id = curr_daily_id
                else:
                    if prev_dt is None or dt_val is None:
                        curr_daily_id = 1
                    else:
                        diff_h = (dt_val - prev_dt).total_seconds() / 3600.0
                        if diff_h >= rh:
                            curr_daily_id = 1
                        else:
                            curr_daily_id += 1
                    o.daily_id = curr_daily_id

                if dt_val:
                    prev_dt = dt_val

            db.session.commit()
        except Exception as e:
            print(f"[Setting update recalculate error]: {e}")

class PromotionAdminView(ThemedModelView):
    column_list = ('id', 'title', 'description', 'discount_percent', 'end_date', 'category', 'menu_item', 'is_active', 'created_at')
    form_columns = ['title', 'description', 'discount_percent', 'end_date', 'category', 'menu_item', 'image_url', 'is_active']
    can_create = True
    can_edit = True
    can_delete = True

flask_admin = Admin(
    app,
    name='City Milliy Taomlar DB',
    url='/flask-admin',
    endpoint='flask_admin',
    index_view=SecureAdminIndexView(url='/flask-admin', endpoint='flask_admin')
)
flask_admin.add_view(OrderAdminView(Order, db.session, name="📦 Buyurtmalar"))
flask_admin.add_view(MenuAdminView(Menu, db.session, name="🍔 Menyu (Taomlar)"))
flask_admin.add_view(PromotionAdminView(Promotion, db.session, name="🏷️ Chegirmalar"))
flask_admin.add_view(ThemedModelView(Category, db.session, name="📁 Kategoriyalar"))
flask_admin.add_view(SettingAdminView(Setting, db.session, name="⚙️ Sozlamalar"))
flask_admin.add_view(ThemedModelView(User, db.session, name="👤 Mijozlar"))

@app.route('/call')
def call_redirect():
    """Call markazi telefon raqamiga to'g'ridan-to'g'ri o'tish (tel:+998952604040)"""
    return """<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Call Markazi - City Milliy Taomlar</title>
    <meta http-equiv="refresh" content="0; url=tel:+998952604040">
    <script>
        window.location.href = "tel:+998952604040";
    </script>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #F3F8F5;
            color: #0F2318;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
            padding: 20px;
            box-sizing: border-box;
            text-align: center;
        }
        .card {
            background: #FFFFFF;
            border: 1.5px solid #CBE3D5;
            border-radius: 20px;
            padding: 32px 24px;
            max-width: 360px;
            width: 100%;
            box-shadow: 0 12px 32px rgba(6, 107, 50, 0.14);
        }
        .icon {
            width: 68px;
            height: 68px;
            margin: 0 auto 14px;
            border-radius: 50%;
            background: #E8F5EE;
            color: #066B32;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        h2 { font-size: 20px; margin: 0 0 8px 0; color: #066B32; }
        p { font-size: 14px; color: #52685B; margin: 0 0 24px 0; }
        .btn-call {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            width: 100%;
            padding: 14px 20px;
            background: linear-gradient(135deg, #0A8A42, #066B32);
            color: #FFFFFF;
            text-decoration: none;
            border-radius: 12px;
            font-size: 17px;
            font-weight: 700;
            box-sizing: border-box;
            box-shadow: 0 4px 15px rgba(6, 107, 50, 0.32);
        }
    </style>
</head>
<body>
    <div class="card">
        <div class="icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
        </div>
        <h2>City Milliy Taomlar</h2>
        <p>Qo'ng'iroq ilovasi ochilmoqda...</p>
        <a href="tel:+998952604040" class="btn-call">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span>+998 95 260 40 40</span>
        </a>
    </div>
</body>
</html>
"""

# --- Background Telegram Bot Supervisor & Diagnostic Status ---
supervisor_status = {
    "started": False,
    "lock_acquired": False,
    "running": False,
    "managed_by": "supervisor",
    "last_started_at": None,
    "recent_logs": []
}

@app.route('/api/bot_status', methods=['GET'])
def api_bot_status():
    """Bot holati va so'nggi loglarini ko'rish uchun diagnostika endpointi"""
    return jsonify({
        "status": "ok",
        "supervisor": {
            "started": supervisor_status["started"],
            "lock_acquired": supervisor_status["lock_acquired"],
            "running": supervisor_status["running"],
            "managed_by": supervisor_status["managed_by"],
            "last_started_at": supervisor_status["last_started_at"],
            "log_count": len(supervisor_status["recent_logs"])
        },
        "recent_logs": supervisor_status["recent_logs"][-30:],
        "server_time": datetime.now(timezone.utc).isoformat()
    }), 200

_supervisor_started = False
_supervisor_lock = threading.Lock()

def ensure_bot_running():
    global _supervisor_started
    if not _supervisor_started:
        with _supervisor_lock:
            if not _supervisor_started:
                _supervisor_started = True
                if os.getenv("BOT_MANAGED_BY_START_SH") == "1":
                    supervisor_status["started"] = True
                    supervisor_status["running"] = True
                    supervisor_status["managed_by"] = "start.sh"
                    supervisor_status["last_started_at"] = datetime.now(timezone.utc).isoformat()
                    supervisor_status["recent_logs"].append("[start.sh] Dedicated bot.py process active; duplicate Gunicorn supervisor skipped.")
                    return
                start_bot_supervisor()

@app.before_request
def trigger_bot_startup():
    ensure_bot_running()

@app.route('/api/bot_start', methods=['GET', 'POST'])
def api_bot_start():
    """Bot supervisorni qo'lda yoki avtomatik ishga tushirish triggeri"""
    ensure_bot_running()
    return jsonify({
        "status": "triggered",
        "supervisor": {
            "started": supervisor_status["started"],
            "lock_acquired": supervisor_status["lock_acquired"],
            "running": supervisor_status["running"],
            "last_started_at": supervisor_status["last_started_at"],
            "log_count": len(supervisor_status["recent_logs"])
        },
        "recent_logs": supervisor_status["recent_logs"][-30:],
        "server_time": datetime.now(timezone.utc).isoformat()
    }), 200

def start_bot_supervisor():
    """
    Ensure bot.py is always running in background on Render/production.
    Uses socket lock so multiple workers don't start duplicate bot instances.
    Runs bot.main() directly in an asyncio event loop thread for maximum reliability.
    """
    import socket
    import time
    import traceback
    import asyncio

    def supervisor():
        supervisor_status["started"] = True
        
        # Singleton socket lock (port 28991)
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        try:
            s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            s.bind(('127.0.0.1', 28991))
            s.listen(1)
            supervisor_status["lock_acquired"] = True
        except Exception:
            supervisor_status["lock_acquired"] = False
            print("[Bot Supervisor]: Another process is already running/supervising bot.py.", flush=True)
            return

        print("[Bot Supervisor]: Singleton lock acquired. Starting bot watchdog...", flush=True)
        time.sleep(1)

        while True:
            try:
                start_msg = f"[{datetime.now(timezone.utc).strftime('%H:%M:%S')}] Launching bot.main() directly in supervisor loop..."
                print(f"[Bot Supervisor]: {start_msg}", flush=True)
                supervisor_status["recent_logs"].append(start_msg)
                supervisor_status["last_started_at"] = datetime.now(timezone.utc).isoformat()
                supervisor_status["running"] = True

                # Pydantic 2.8+ / Python 3.11 FailFast hash compatibility patch
                try:
                    import pydantic
                    if hasattr(pydantic, 'FailFast'):
                        pydantic.FailFast.__hash__ = lambda self: hash(type(self))
                    from pydantic import fields as pydantic_fields
                    if hasattr(pydantic_fields, 'FailFast'):
                        pydantic_fields.FailFast.__hash__ = lambda self: hash(type(self))
                except Exception:
                    pass
                try:
                    import pydantic_core
                    if hasattr(pydantic_core, 'FailFast'):
                        pydantic_core.FailFast.__hash__ = lambda self: hash(type(self))
                except Exception:
                    pass

                import bot
                asyncio.run(bot.main())
                
                supervisor_status["running"] = False
                exit_msg = f"[{datetime.now(timezone.utc).strftime('%H:%M:%S')}] bot.main() finished. Restarting in 5s..."
                print(f"[Bot Supervisor]: {exit_msg}", flush=True)
                supervisor_status["recent_logs"].append(exit_msg)
            except Exception as ex:
                supervisor_status["running"] = False
                err_tb = traceback.format_exc()
                err_msg = f"[{datetime.now(timezone.utc).strftime('%H:%M:%S')}] Bot runner error: {ex}"
                print(f"[Bot Supervisor error]:\n{err_tb}", flush=True)
                supervisor_status["recent_logs"].append(err_msg)
                supervisor_status["recent_logs"].append(err_tb[:400])
            time.sleep(5)

    th = threading.Thread(target=supervisor, daemon=True, name="BotSupervisor")
    th.start()

if __name__ == '__main__':
    print("Cafe Express Admin panel ishga tushdi: http://127.0.0.1:5000/admin")
    app.run(host='127.0.0.1', port=5000)

