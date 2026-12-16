import os
import json
import base64
import re
import asyncpg
try:
    import aiosqlite
except ImportError:
    class aiosqlite:
        Row = dict
from contextlib import asynccontextmanager
from werkzeug.security import generate_password_hash, check_password_hash

BACKUP_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tenants_backup.json')
PRIMARY_BOT_TOKEN = base64.b64decode("OTIwOTk2OTQ5MTpBQUZwMjVpekppalVKdEthLUFUeDVaRk03RTJwWUYyZUlqWQ==").decode("utf-8").strip()

def get_primary_bot_token():
    env_t = os.getenv("BOT_TOKEN", "").strip()
    if env_t.startswith("9209969491:"):
        return env_t
    return PRIMARY_BOT_TOKEN


pg_pool = None

@asynccontextmanager
async def get_db():
    global pg_pool
    if not pg_pool:
        db_url = (os.getenv("DATABASE_URL") or "").strip()
        if db_url.startswith("postgres://"):
            db_url = "postgresql://" + db_url[len("postgres://"):]
        elif db_url.startswith("postgresql+psycopg2://"):
            db_url = "postgresql://" + db_url[len("postgresql+psycopg2://"):]
        elif db_url.startswith("postgresql+psycopg://"):
            db_url = "postgresql://" + db_url[len("postgresql+psycopg://"):]
        pg_pool = await asyncpg.create_pool(
            db_url,
            min_size=0,
            max_size=4,
            max_inactive_connection_lifetime=60.0,
            statement_cache_size=0,
        )
    
    async with pg_pool.acquire() as conn:
        yield AsyncPGWrapper(conn)

class AsyncPGExecuteResult:
    """Supports both `await db.execute(...)` and `async with db.execute(...) as cursor:`."""
    def __init__(self, coro):
        self._coro = coro
        self._cursor = None

    def __await__(self):
        return self._coro.__await__()

    async def __aenter__(self):
        self._cursor = await self._coro
        return self._cursor

    async def __aexit__(self, exc_type, exc_val, exc_tb):
        pass


class AsyncPGWrapper:
    def __init__(self, conn):
        self.conn = conn
        self.row_factory = None

    def execute(self, query, params=None):
        return AsyncPGExecuteResult(self._execute(query, params))

    async def _execute(self, query, params=None):
        if params is None:
            params = ()
        # Convert ? to $1, $2, etc.
        parts = query.split('?')
        q = parts[0]
        for i, p in enumerate(parts[1:], 1):
            q += f"${i}{p}"
            
        if q.strip().upper().startswith("SELECT"):
            records = await self.conn.fetch(q, *params)
            return AsyncPGCursor(records)
        elif "RETURNING" in q.upper():
            records = await self.conn.fetch(q, *params)
            return AsyncPGCursor(records)
        else:
            await self.conn.execute(q, *params)
            return AsyncPGCursor([])

    async def commit(self):
        pass

class AsyncPGCursor:
    def __init__(self, records):
        self.records = records
        self._idx = 0
    
    async def fetchone(self):
        if self._idx < len(self.records):
            res = self.records[self._idx]
            self._idx += 1
            return res
        return None
    
    async def fetchall(self):
        res = self.records[self._idx:]
        self._idx = len(self.records)
        return res
    
    async def __aenter__(self):
        return self

    async def __aexit__(self, exc_type, exc_val, exc_tb):
        pass


async def init_db():
    async with get_db() as db:
        # 1. Tenants (Oshxonalar) jadvali
        await db.execute('''
            CREATE TABLE IF NOT EXISTS tenants (
                id SERIAL PRIMARY KEY,
                name TEXT NOT NULL,
                slug TEXT UNIQUE NOT NULL,
                bot_token TEXT UNIQUE NOT NULL,
                bot_username TEXT,
                admin_telegram_id TEXT,
                admin_username TEXT UNIQUE NOT NULL,
                admin_password_hash TEXT NOT NULL,
                pin_migrated INTEGER DEFAULT 1,
                menu_version INTEGER DEFAULT 20261206,
                is_active BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')

        # Super admin jadvalini tozalash (agar mavjud bo'lsa)
        await db.execute("DROP TABLE IF EXISTS super_admins")
        await db.execute("DELETE FROM tenants WHERE id > 1")

        # 3. Asosiy jadvallar (tenant_id bilan)
        await db.execute('''
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                user_id BIGINT NOT NULL,
                tenant_id INTEGER NOT NULL DEFAULT 1,
                phone TEXT,
                latitude REAL,
                longitude REAL,
                UNIQUE (user_id, tenant_id)
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS categories (
                id SERIAL PRIMARY KEY,
                tenant_id INTEGER DEFAULT 1,
                name TEXT,
                name_ru TEXT,
                name_en TEXT
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS menu (
                id SERIAL PRIMARY KEY,
                tenant_id INTEGER DEFAULT 1,
                category_id INTEGER,
                name TEXT,
                name_ru TEXT,
                name_en TEXT,
                description TEXT,
                description_ru TEXT,
                description_en TEXT,
                price INTEGER,
                old_price INTEGER DEFAULT 0,
                calories INTEGER DEFAULT 0,
                image_url TEXT,
                is_available BOOLEAN DEFAULT TRUE,
                FOREIGN KEY (category_id) REFERENCES categories (id)
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS builder_ingredients (
                id SERIAL PRIMARY KEY,
                tenant_id INTEGER DEFAULT 1,
                name TEXT NOT NULL,
                unit TEXT NOT NULL DEFAULT 'dona',
                price INTEGER NOT NULL DEFAULT 0,
                image_url TEXT DEFAULT '',
                is_available BOOLEAN DEFAULT TRUE,
                sort_order INTEGER DEFAULT 0
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS couriers (
                id SERIAL PRIMARY KEY,
                tenant_id INTEGER DEFAULT 1,
                name TEXT NOT NULL,
                phone TEXT DEFAULT '',
                telegram_chat_id TEXT DEFAULT '',
                is_active BOOLEAN DEFAULT TRUE
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS media_files (
                id SERIAL PRIMARY KEY,
                filename TEXT UNIQUE NOT NULL,
                content_type TEXT DEFAULT 'image/jpeg',
                data BYTEA NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS promotions (
                id SERIAL PRIMARY KEY,
                tenant_id INTEGER DEFAULT 1,
                title TEXT NOT NULL,
                title_ru TEXT,
                title_en TEXT,
                description TEXT,
                description_ru TEXT,
                description_en TEXT,
                discount_percent INTEGER DEFAULT 0,
                end_date TEXT,
                category_id INTEGER,
                menu_item_id INTEGER,
                image_url TEXT,
                is_active BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (category_id) REFERENCES categories (id),
                FOREIGN KEY (menu_item_id) REFERENCES menu (id)
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS cart (
                id SERIAL PRIMARY KEY,
                tenant_id INTEGER DEFAULT 1,
                user_id BIGINT,
                item_id INTEGER,
                quantity INTEGER,
                FOREIGN KEY (item_id) REFERENCES menu (id)
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS orders (
                id SERIAL PRIMARY KEY,
                tenant_id INTEGER DEFAULT 1,
                daily_id INTEGER DEFAULT 1,
                user_id BIGINT,
                status TEXT DEFAULT 'Kutilmoqda',
                payment_method TEXT,
                receipt_image TEXT,
                total_amount INTEGER,
                address TEXT,
                promocode TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS order_items (
                id SERIAL PRIMARY KEY,
                tenant_id INTEGER DEFAULT 1,
                order_id INTEGER,
                menu_item_id INTEGER,
                name TEXT,
                price INTEGER,
                quantity INTEGER,
                FOREIGN KEY (order_id) REFERENCES orders (id)
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS settings (
                id SERIAL PRIMARY KEY,
                tenant_id INTEGER DEFAULT 1,
                card_number TEXT,
                card_name TEXT,
                work_time_start TEXT DEFAULT '09:00',
                work_time_end TEXT DEFAULT '22:00',
                order_reset_hours INTEGER DEFAULT 24,
                welcome_message TEXT,
                welcome_image TEXT
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS promocodes (
                id SERIAL PRIMARY KEY,
                tenant_id INTEGER DEFAULT 1,
                code TEXT UNIQUE NOT NULL,
                discount_percent INTEGER NOT NULL DEFAULT 0,
                end_date TEXT,
                min_order_amount INTEGER DEFAULT 0,
                max_order_amount INTEGER DEFAULT 0,
                is_active BOOLEAN DEFAULT TRUE,
                times_used INTEGER DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        await db.execute('''
            CREATE TABLE IF NOT EXISTS bot_commands (
                id SERIAL PRIMARY KEY,
                tenant_id INTEGER DEFAULT 1,
                command TEXT NOT NULL,
                description TEXT,
                reply_text TEXT NOT NULL,
                reply_image TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(tenant_id, command)
            )
        ''')
        await db.commit()

        # 4. Users jadvali allaqachon multi-tenant (id SERIAL PRIMARY KEY, UNIQUE(user_id, tenant_id))
        try:
            await db.execute("ALTER TABLE menu ADD COLUMN IF NOT EXISTS is_available BOOLEAN DEFAULT TRUE")
        except Exception as uex:
            print(f"[PG menu migration note]: {uex}")

        # 5. Har bir jadvalda tenant_id borligini tekshirish
        tables_to_check = ['users', 'categories', 'menu', 'promotions', 'cart', 'orders', 'order_items', 'settings', 'promocodes']
        for tbl in tables_to_check:
            try:
                async with db.execute(f"SELECT column_name FROM information_schema.columns WHERE table_name = '{tbl}'") as cursor:
                    cols = [row['column_name'] for row in await cursor.fetchall()]
                    if 'tenant_id' not in cols:
                        await db.execute(f"ALTER TABLE {tbl} ADD COLUMN tenant_id INTEGER DEFAULT 1")
                        await db.execute(f"UPDATE {tbl} SET tenant_id = 1 WHERE tenant_id IS NULL")
            except Exception as ex:
                print(f"[Migration note: {tbl}]: {ex}")
        # 6. Settings jadvalida welcome_message va welcome_image borligini tekshirish
        try:
            async with db.execute("SELECT column_name FROM information_schema.columns WHERE table_name = 'settings'") as cursor:
                s_cols = [row["column_name"] for row in await cursor.fetchall()]
                if 'welcome_message' not in s_cols:
                    await db.execute("ALTER TABLE settings ADD COLUMN welcome_message TEXT")
                if 'welcome_image' not in s_cols:
                    await db.execute("ALTER TABLE settings ADD COLUMN welcome_image TEXT")
                await db.commit()
        except Exception as sex:
            print(f"[Settings migration note]: {sex}")

        # 5. Standart Admin / Oshxona profili (City Milliy Taomlar - yangi bot tokeni bilan)
        env_admin_id = os.getenv("ADMIN_ID", "275625345").strip() or "275625345"
        primary_token = get_primary_bot_token()

        async with db.execute("SELECT COUNT(*) FROM tenants") as cursor:
            t_count = (await cursor.fetchone())[0]
            if t_count == 0:
                default_tenant_hash = generate_password_hash("0000")
                await db.execute('''
                    INSERT INTO tenants (id, name, slug, bot_token, bot_username, admin_telegram_id, admin_username, admin_password_hash, is_active)
                    VALUES (1, 'City Milliy Taomlar', 'express', ?, '@CityMilliyTaomlari_bot', ?, 'admin', ?, TRUE)
                ''', (primary_token, env_admin_id, default_tenant_hash))
                await db.commit()
            else:
                await db.execute("""
                    UPDATE tenants 
                    SET name = 'City Milliy Taomlar', 
                        slug = 'express',
                        bot_username = '@CityMilliyTaomlari_bot',
                        bot_token = ?,
                        admin_telegram_id = ?,
                        is_active = TRUE
                    WHERE id = 1
                """, (primary_token, env_admin_id))
                await db.commit()

        # 6. Mavjud kategoriyalar yoki menyu bo'sh bo'lsa City Milliy Taomlar katalogini yuklash
        async with db.execute('SELECT COUNT(*) FROM categories WHERE tenant_id = 1') as cursor:
            count = (await cursor.fetchone())[0]
            if count == 0:
                try:
                    from city_menu_data import CATEGORIES, MENU_ITEMS, get_image_url
                    cat_key_to_id = {}
                    for c_key, c_uz, c_ru, c_en in CATEGORIES:
                        await db.execute(
                            "INSERT INTO categories (tenant_id, name, name_ru, name_en) VALUES (1, ?, ?, ?)",
                            (c_uz, c_ru, c_en)
                        )
                    await db.commit()
                    async with db.execute('SELECT id, name FROM categories WHERE tenant_id = 1') as ccur:
                        rows = await ccur.fetchall()
                        name_to_id = {r[1]: r[0] for r in rows}
                        for c_key, c_uz, _, _ in CATEGORIES:
                            if c_uz in name_to_id:
                                cat_key_to_id[c_key] = name_to_id[c_uz]
                    for c_key, n_uz, n_ru, n_en, d_uz, d_ru, d_en, price, img_key in MENU_ITEMS:
                        cid = cat_key_to_id.get(c_key)
                        if cid:
                            await db.execute(
                                "INSERT INTO menu (tenant_id, category_id, name, name_ru, name_en, description, description_ru, description_en, price, image_url) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                                (cid, n_uz, n_ru, n_en, d_uz, d_ru, d_en, price, get_image_url(img_key))
                            )
                    await db.commit()
                except Exception as seed_ex:
                    print(f"[PG Menu seed note]: {seed_ex}")
        # 8. tenants_backup.json dan tiklash (agar Render konteyneri qayta ishga tushsa)
        if os.path.exists(BACKUP_FILE):
            try:
                with open(BACKUP_FILE, 'r', encoding='utf-8') as f:
                    bk_tenants = json.load(f)
                for bt in bk_tenants:
                    t_slug = bt.get('slug', '').strip().lower()
                    if not t_slug:
                        continue

                    env_token_key = f"BOT_TOKEN_{t_slug.upper()}"
                    env_token_val = os.getenv(env_token_key, "").strip()
                    if not env_token_val and (bt.get('id') == 1 or t_slug == 'express'):
                        env_token_val = os.getenv("BOT_TOKEN", "").strip()

                    bk_token = bt.get('bot_token', '').strip()
                    token_to_use = env_token_val or bk_token

                    async with db.execute("SELECT id, bot_token FROM tenants WHERE slug = ?", (t_slug,)) as cur:
                        row = await cur.fetchone()
                        if not row:
                            await db.execute('''
                                INSERT INTO tenants (name, slug, bot_token, bot_username, admin_telegram_id, admin_username, admin_password_hash, is_active)
                                VALUES (?, ?, ?, ?, ?, ?, ?, TRUE)
                            ''', (
                                bt.get('name', 'Oshxona'),
                                t_slug,
                                token_to_use,
                                bt.get('bot_username', ''),
                                bt.get('admin_telegram_id', ''),
                                bt.get('admin_username', f"{t_slug}_admin"),
                                bt.get('admin_password_hash', generate_password_hash('0000'))
                            ))
                            await db.commit()
                            print(f"[Backup restore]: Oshxona tiklandi: {bt.get('name')} ({t_slug})")
                        else:
                            curr_tok = row[1] or ''
                            is_curr_ph = any(ph in curr_tok.upper() for ph in ['YOUR_', '_HERE', 'PLACEHOLDER']) or not curr_tok
                            is_new_real = token_to_use and not any(ph in token_to_use.upper() for ph in ['YOUR_', '_HERE', 'PLACEHOLDER'])
                            if is_curr_ph and is_new_real:
                                await db.execute("UPDATE tenants SET bot_token = ?, is_active = TRUE WHERE id = ?", (token_to_use, row[0]))
                                await db.commit()
                                print(f"[Backup restore]: Oshxona tokeni yangilandi ({t_slug})")
            except Exception as bke:
                print(f"[Backup restore error]: {bke}")

        await db.commit()

# --- Oshxona / Bot Helper Funksiyalari ---

async def get_tenant_by_id(tenant_id):
    async with get_db() as db:
        db.row_factory = aiosqlite.Row
        async with db.execute('SELECT * FROM tenants WHERE id = ?', (tenant_id,)) as cursor:
            row = await cursor.fetchone()
            if row:
                t_dict = dict(row)
                if tenant_id == 1 or t_dict.get('slug') == 'express':
                    t_dict['name'] = 'City Milliy Taomlar'
                    t_dict['bot_username'] = '@CityMilliyTaomlari_bot'
                    t_dict['bot_token'] = get_primary_bot_token()
                    t_dict['admin_telegram_id'] = os.getenv("ADMIN_ID", "275625345").strip() or "275625345"
                return t_dict
            return None

async def get_tenant_by_slug(slug):
    async with get_db() as db:
        db.row_factory = aiosqlite.Row
        async with db.execute('SELECT * FROM tenants WHERE slug = ?', (slug.lower().strip(),)) as cursor:
            row = await cursor.fetchone()
            if row:
                t_dict = dict(row)
                if t_dict.get('id') == 1 or slug.lower().strip() == 'express':
                    t_dict['name'] = 'City Milliy Taomlar'
                    t_dict['bot_username'] = '@CityMilliyTaomlari_bot'
                    t_dict['bot_token'] = get_primary_bot_token()
                    t_dict['admin_telegram_id'] = os.getenv("ADMIN_ID", "275625345").strip() or "275625345"
                return t_dict
            return None

async def get_tenant_by_bot_token(bot_token):
    if not bot_token:
        return None
    token_clean = bot_token.strip()
    primary = get_primary_bot_token()
    if token_clean == primary or token_clean.startswith("9209969491:"):
        return await get_tenant_by_id(1)
    async with get_db() as db:
        db.row_factory = aiosqlite.Row
        # 1. Exact match (bo'sh joysiz)
        async with db.execute('SELECT * FROM tenants WHERE TRIM(bot_token) = ?', (token_clean,)) as cursor:
            row = await cursor.fetchone()
            if row:
                return dict(row)
        # 2. Token prefix bo'yicha izlash (masalan bot_id:...)
        if ":" in token_clean:
            bot_prefix = token_clean.split(":")[0] + ":%"
            async with db.execute('SELECT * FROM tenants WHERE bot_token LIKE ?', (bot_prefix,)) as cursor:
                row = await cursor.fetchone()
                if row:
                    return dict(row)
        # Topilmasa None qaytarish (xato boshqa tenantga ulanmasligi uchun)
        return None

async def get_tenant_by_admin_username(username):
    async with get_db() as db:
        db.row_factory = aiosqlite.Row
        async with db.execute('SELECT * FROM tenants WHERE admin_username = ?', (username.strip(),)) as cursor:
            row = await cursor.fetchone()
            return dict(row) if row else None

async def get_all_active_tenants():
    async with get_db() as db:
        db.row_factory = aiosqlite.Row
        async with db.execute("SELECT * FROM tenants WHERE is_active IS TRUE") as cursor:
            rows = await cursor.fetchall()
            tenants = [dict(r) for r in rows]
            for t in tenants:
                t_slug = str(t.get('slug', '')).strip().lower()
                tid = t.get('id', 1)
                if tid == 1 or t_slug == 'express':
                    t['name'] = 'City Milliy Taomlar'
                    t['bot_username'] = '@CityMilliyTaomlari_bot'
                    t['bot_token'] = get_primary_bot_token()
                    t['admin_telegram_id'] = os.getenv("ADMIN_ID", "275625345").strip() or "275625345"
                    continue
                t_name = str(t.get('name', '')).strip().lower()
                tok = str(t.get('bot_token', '')).strip()
                if not tok or any(ph in tok.upper() for ph in ['YOUR_', '_HERE', 'PLACEHOLDER']):
                    env_tok = ""
                    candidates = []
                    if t_slug:
                        s_clean = re.sub(r'[^A-Z0-9_]', '_', t_slug.upper())
                        candidates.extend([f"BOT_TOKEN_{s_clean}", f"{s_clean}_BOT_TOKEN", f"{s_clean}_TOKEN"])
                        if "CAFE" in s_clean:
                            short_slug = s_clean.replace("CAFE", "").strip("_")
                            if short_slug:
                                candidates.extend([f"BOT_TOKEN_{short_slug}", f"{short_slug}_BOT_TOKEN", f"{short_slug}_TOKEN"])
                    if t_name:
                        n_clean = re.sub(r'[^A-Z0-9_]', '_', t_name.upper())
                        candidates.extend([f"BOT_TOKEN_{n_clean}", f"{n_clean}_BOT_TOKEN"])
                    candidates.extend([f"BOT_TOKEN_{tid}", f"TENANT_{tid}_BOT_TOKEN"])
                    if tid == 1 or t_slug == 'express':
                        candidates.append("BOT_TOKEN")

                    for k in candidates:
                        val = os.getenv(k, "").strip()
                        if val and not any(ph in val.upper() for ph in ['YOUR_', '_HERE', 'PLACEHOLDER']):
                            env_tok = val
                            break

                    if env_tok:
                        t['bot_token'] = env_tok
            return tenants

async def get_all_tenants():
    async with get_db() as db:
        db.row_factory = aiosqlite.Row
        async with db.execute('SELECT * FROM tenants ORDER BY id DESC') as cursor:
            rows = await cursor.fetchall()
            return [dict(r) for r in rows]

# --- Tenant-Aware Operatsiyalar ---

async def add_user(user_id, phone, lat, lon, tenant_id=1):
    async with get_db() as db:
        async with db.execute('SELECT phone, latitude, longitude FROM users WHERE user_id = ? AND tenant_id = ?', (user_id, tenant_id)) as cursor:
            existing = await cursor.fetchone()
            if existing:
                final_phone = phone if phone else existing[0]
                final_lat = lat if (lat and lat != 0.0) else existing[1]
                final_lon = lon if (lon and lon != 0.0) else existing[2]
                await db.execute('UPDATE users SET phone = ?, latitude = ?, longitude = ? WHERE user_id = ? AND tenant_id = ?', (final_phone, final_lat, final_lon, user_id, tenant_id))
            else:
                await db.execute('INSERT INTO users (user_id, tenant_id, phone, latitude, longitude) VALUES (?, ?, ?, ?, ?) ON CONFLICT (user_id, tenant_id) DO NOTHING', (user_id, tenant_id, phone or '', lat or 0.0, lon or 0.0))
        await db.commit()

async def get_user(user_id, tenant_id=1):
    async with get_db() as db:
        async with db.execute('SELECT * FROM users WHERE user_id = ? AND tenant_id = ?', (user_id, tenant_id)) as cursor:
            return await cursor.fetchone()

async def get_categories(tenant_id=1):
    async with get_db() as db:
        async with db.execute('SELECT * FROM categories WHERE tenant_id = ?', (tenant_id,)) as cursor:
            return await cursor.fetchall()

async def get_menu_by_category(category_id, tenant_id=1):
    async with get_db() as db:
        async with db.execute('SELECT * FROM menu WHERE category_id = ? AND tenant_id = ?', (category_id, tenant_id)) as cursor:
            return await cursor.fetchall()

async def get_item(item_id, tenant_id=1):
    async with get_db() as db:
        async with db.execute('SELECT * FROM menu WHERE id = ? AND tenant_id = ?', (item_id, tenant_id)) as cursor:
            return await cursor.fetchone()

async def add_to_cart(user_id, item_id, quantity, tenant_id=1):
    async with get_db() as db:
        async with db.execute('SELECT quantity FROM cart WHERE user_id = ? AND item_id = ? AND tenant_id = ?', (user_id, item_id, tenant_id)) as cursor:
            row = await cursor.fetchone()
            if row:
                new_quantity = row[0] + quantity
                await db.execute('UPDATE cart SET quantity = ? WHERE user_id = ? AND item_id = ? AND tenant_id = ?', (new_quantity, user_id, item_id, tenant_id))
            else:
                await db.execute('INSERT INTO cart (user_id, tenant_id, item_id, quantity) VALUES (?, ?, ?, ?)', (user_id, tenant_id, item_id, quantity))
        await db.commit()

async def get_cart(user_id, tenant_id=1):
    async with get_db() as db:
        async with db.execute('''
            SELECT c.id, m.name, m.price, c.quantity, (m.price * c.quantity) as total 
            FROM cart c 
            JOIN menu m ON c.item_id = m.id 
            WHERE c.user_id = ? AND c.tenant_id = ?
        ''', (user_id, tenant_id)) as cursor:
            return await cursor.fetchall()

async def clear_cart(user_id, tenant_id=1):
    async with get_db() as db:
        await db.execute('DELETE FROM cart WHERE user_id = ? AND tenant_id = ?', (user_id, tenant_id))
        await db.commit()

async def get_setting_card_number(tenant_id=1):
    async with get_db() as db:
        async with db.execute('SELECT card_number, card_name FROM settings WHERE tenant_id = ? LIMIT 1', (tenant_id,)) as cursor:
            row = await cursor.fetchone()
            if row:
                return row[0], row[1]
            return "8600 0000 0000 0000", "Ism Familiya"

async def create_order(user_id, payment_method, receipt_image=None, tenant_id=1):
    async with get_db() as db:
        cart_items = await get_cart(user_id, tenant_id)
        total_amount = sum(item[4] for item in cart_items)
        
        async with db.execute('''
            INSERT INTO orders (user_id, tenant_id, status, payment_method, receipt_image, total_amount) 
            VALUES (?, ?, 'Kutilmoqda', ?, ?, ?) RETURNING id
        ''', (user_id, tenant_id, payment_method, receipt_image, total_amount)) as cursor:
            order_id = (await cursor.fetchone())[0]
            
        await db.commit()
        return order_id

async def get_welcome_settings(tenant_id=1):
    async with get_db() as db:
        db.row_factory = aiosqlite.Row
        async with db.execute('SELECT welcome_message, welcome_image FROM settings WHERE tenant_id = ? LIMIT 1', (tenant_id,)) as cursor:
            row = await cursor.fetchone()
            if row:
                return row['welcome_message'], row['welcome_image']
            return None, None

async def backup_tenants_file():
    """Barcha oshxonalarni tenants_backup.json fayliga zaxiralash"""
    try:
        tenants = await get_all_tenants()
        with open(BACKUP_FILE, 'w', encoding='utf-8') as f:
            json.dump(tenants, f, ensure_ascii=False, indent=2)
        return True
    except Exception as ex:
        print(f"[backup_tenants_file error]: {ex}")
        return False

# --- Maxsus Bot Komandalari (Bot Commands) ---

async def get_all_custom_commands(tenant_id=1):
    async with get_db() as db:
        db.row_factory = aiosqlite.Row
        async with db.execute('SELECT * FROM bot_commands WHERE tenant_id = ? ORDER BY id ASC', (tenant_id,)) as cursor:
            rows = await cursor.fetchall()
            return [dict(r) for r in rows]

async def get_custom_command(tenant_id, command_name):
    if not command_name:
        return None
    clean_cmd = command_name.strip().lstrip('/').lower()
    async with get_db() as db:
        db.row_factory = aiosqlite.Row
        async with db.execute(
            'SELECT * FROM bot_commands WHERE tenant_id = ? AND (command = ? OR command = ?)',
            (tenant_id, clean_cmd, f"/{clean_cmd}")
        ) as cursor:
            row = await cursor.fetchone()
            return dict(row) if row else None

async def create_custom_command(tenant_id, command, description, reply_text, reply_image=None):
    clean_cmd = command.strip().lstrip('/').lower()
    async with get_db() as db:
        async with db.execute('''
            INSERT INTO bot_commands (tenant_id, command, description, reply_text, reply_image)
            VALUES (?, ?, ?, ?, ?) RETURNING id
        ''', (tenant_id, clean_cmd, description or '', reply_text, reply_image or '')) as cursor:
            cmd_id = (await cursor.fetchone())[0]
        await db.commit()
        return cmd_id

async def update_custom_command(cmd_id, tenant_id, command, description, reply_text, reply_image=None):
    clean_cmd = command.strip().lstrip('/').lower()
    async with get_db() as db:
        await db.execute('''
            UPDATE bot_commands 
            SET command = ?, description = ?, reply_text = ?, reply_image = ?
            WHERE id = ? AND tenant_id = ?
        ''', (clean_cmd, description or '', reply_text, reply_image or '', cmd_id, tenant_id))
        await db.commit()
        return True

async def delete_custom_command(cmd_id, tenant_id):
    async with get_db() as db:
        await db.execute('DELETE FROM bot_commands WHERE id = ? AND tenant_id = ?', (cmd_id, tenant_id))
        await db.commit()
        return True
