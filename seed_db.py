import sqlite3
from city_menu_data import MENU_VERSION, CATEGORIES, MENU_ITEMS, get_image_url

conn = sqlite3.connect('database/restaurant.db')
cursor = conn.cursor()


def ensure_column(table, col_name, col_type):
    cursor.execute(f"PRAGMA table_info({table})")
    cols = [row[1] for row in cursor.fetchall()]
    if col_name not in cols:
        cursor.execute(f"ALTER TABLE {table} ADD COLUMN {col_name} {col_type}")


ensure_column('categories', 'tenant_id', 'INTEGER DEFAULT 1')
ensure_column('categories', 'name_ru', 'TEXT')
ensure_column('categories', 'name_en', 'TEXT')

ensure_column('menu', 'tenant_id', 'INTEGER DEFAULT 1')
ensure_column('menu', 'name_ru', 'TEXT')
ensure_column('menu', 'name_en', 'TEXT')
ensure_column('menu', 'description_ru', 'TEXT')
ensure_column('menu', 'description_en', 'TEXT')
ensure_column('menu', 'old_price', 'INTEGER DEFAULT 0')
ensure_column('menu', 'is_available', 'BOOLEAN DEFAULT 1')

cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='tenants'")
if cursor.fetchone():
    ensure_column('tenants', 'menu_version', 'INTEGER DEFAULT 0')

cursor.execute('DELETE FROM cart WHERE tenant_id = 1')
cursor.execute('UPDATE promotions SET category_id = NULL, menu_item_id = NULL WHERE tenant_id = 1')
cursor.execute('DELETE FROM menu WHERE tenant_id = 1')
cursor.execute('DELETE FROM categories WHERE tenant_id = 1')

cat_key_to_id = {}
for c_key, c_uz, c_ru, c_en in CATEGORIES:
    cursor.execute(
        'INSERT INTO categories (tenant_id, name, name_ru, name_en) VALUES (1, ?, ?, ?)',
        (c_uz, c_ru, c_en)
    )
    cat_key_to_id[c_key] = cursor.lastrowid

for c_key, n_uz, n_ru, n_en, d_uz, d_ru, d_en, price, img_key in MENU_ITEMS:
    cat_id = cat_key_to_id[c_key]
    cursor.execute(
        '''INSERT INTO menu (tenant_id, category_id, name, name_ru, name_en, description, description_ru, description_en, price, old_price, image_url, is_available)
           VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 1)''',
        (cat_id, n_uz, n_ru, n_en, d_uz, d_ru, d_en, price, get_image_url(img_key))
    )

cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='tenants'")
if cursor.fetchone():
    cursor.execute('UPDATE tenants SET menu_version = ? WHERE id = 1', (MENU_VERSION,))

conn.commit()
conn.close()
print(f"Seeded {len(CATEGORIES)} categories and {len(MENU_ITEMS)} menu items (v{MENU_VERSION})!")
