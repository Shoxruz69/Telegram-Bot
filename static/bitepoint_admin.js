/**
 * BITEPOINT POS & RESTAURANT ADMIN SYSTEM - JAVASCRIPT
 * Multi-Language: Uzbek (uz), Russian (ru), English (en)
 */

// I18N DICTIONARY
const i18n = {
  uz: {
    // Navigation
    orders: "Buyurtmalar",
    menu: "Menyu",
    categories: "Kategoriyalar",
    nav_pos: "Telefon Buyurtma",
    pos_title: "Telefon orqali buyurtma (Kassa)",
    discounts: "Chegirmalar",
    accounting: "Hisobot",
    settings: "Sozlamalar",
    client_app: "Mijoz WebApp",
    admin_role: "Admin / Menejer",
    
    // Status Filters & Header
    all: "Barchasi",
    on_process: "Jarayonda",
    completed: "Bajarildi",
    cancelled: "Bekor qilindi",
    search_placeholder: "Qidirish (ism, tel, buyurtma #)...",
    new_btn: "Yangi",
    add_dish: "Yangi Taom",
    add_category: "Yangi Kategoriya",
    add_discount: "Yangi Aksiya",

    // Order Card
    order: "Buyurtma",
    dine_in: "Zalda",
    takeaway: "Olib ketish",
    delivery: "Yetkazib berish",
    table: "Stol",
    dishes_col: "Taomlar",
    qty_col: "Soni",
    price_col: "Narxi",
    total_lbl: "Jami:",
    see_details: "Batafsil",
    pay_bills: "To'lov / Tasdiqlash",
    deliver_order: "Yetkazib berish",
    complete_order: "Tugatish",
    view_btn: "Ko'rish",
    receipt_attached: "Chek mavjud",
    cash: "Naqd",
    card: "Karta",
    more_items: "ta ko'proq...",
    no_orders_found: "Hozircha buyurtmalar yo'q",
    no_orders_sub: "Ushbu filtr bo'yicha hech qanday buyurtma topilmadi.",
    share_telegram: "Telegram orqali ulashish (Taksi / Kuryer)",

    // Status Texts
    status_ready: "Tasdiqlandi",
    status_ready_sub: "Tayyor / Yetkazilmoqda",
    status_cooking: "Oshxonada",
    status_cooking_sub: "Tayyorlanmoqda",
    status_pending: "Kutilmoqda",
    status_pending_sub: "Tasdiqlash kerak",
    status_cancelled: "Bekor qilindi",
    status_cancelled_sub: "Rad etildi",

    // Payment / Details Modal
    modal_payment_title: "To'lov va Buyurtma Tafsilotlari",
    modal_items_subtotal: "Mahsulotlar summasi:",
    modal_delivery_fee: "Yetkazish / Xizmat:",
    modal_grand_total: "Jami To'lov:",
    modal_cancel_order: "Buyurtmani Bekor Qilish",
    modal_received_amount: "Mijozdan qabul qilingan summa:",
    modal_change: "Qaytim (Сдача):",
    modal_need_more: "Yana",
    modal_need_more_suffix: "kerak",
    modal_pay_now: "Tasdiqlash (Mijozga xabar yuborish)",
    modal_deliver_now: "Yetkazib berish (Mijozga xabar yuborish)",
    modal_card_receipt_alert: "Karta To'lovi Cheki Yuklangan",
    modal_view_receipt: "Chekni Ko'rish",
    view_map: "Xaritada ko'rish",
    address_lbl: "Manzil:",
    not_specified: "Ko'rsatilmagan",

    // Menu Management
    menu_management_title: "Menyu Boshqaruvi",
    all_categories: "Barchasi",
    edit_btn: "Tahrirlash",
    delete_btn: "O'chirish",
    add_dish_modal_title: "Yangi Taom Qo'shish",
    edit_dish_modal_title: "Taomni Tahrirlash",
    dish_name_lbl: "Taom Nomi",
    dish_name_placeholder: "Masalan: Double Cheeseburger",
    dish_category_lbl: "Kategoriya",
    dish_price_lbl: "Sotuv Narxi (so'm)",
    dish_old_price_lbl: "Eski Narxi (Aksiya uchun)",
    dish_desc_lbl: "Tavsif / Tarkibi",
    dish_desc_placeholder: "Taom haqida qisqacha ma'lumot...",
    dish_image_lbl: "Rasm URL yoki Fayldan yuklash",
    save_btn: "Saqlash",

    // Categories
    categories_title: "Kategoriyalar Boshqaruvi",
    cat_dishes_count: "ta taom mavjud",
    add_cat_modal_title: "Yangi Kategoriya Qo'shish",
    edit_cat_modal_title: "Kategoriyani Tahrirlash",
    cat_name_lbl: "Kategoriya Nomi",
    cat_name_placeholder: "Masalan: Milliy Taomlar",

    // Discounts & Promotions
    discounts_title: "Aksiyalar & Chegirmalar",
    active_promo: "Faol Aksiya",
    inactive_promo: "Nofaol",
    end_date_lbl: "Tugash vaqti:",
    turn_on: "Yoqish",
    turn_off: "O'chirish",
    add_promo_modal_title: "Yangi Aksiya / Chegirma",
    promo_title_lbl: "Aksiya Sarlavhasi",
    promo_discount_lbl: "Chegirma Foizi (%)",
    promo_end_date_lbl: "Tugash Sanasi va Vaqti",
    promo_desc_lbl: "Aksiya Shartlari / Tavsifi",
    promocodes: "Promokodlar",
    add_promocode: "Yangi Promokod",
    promocode_lbl: "Promokod Kodi",
    promocode_discount_lbl: "Chegirma Foizi (%)",
    times_used_suffix: "marta ishlatildi",
    promocode_saved: "Promokod muvaffaqiyatli saqlandi!",
    promocode_deleted: "Promokod o'chirildi!",
    no_promocodes_found: "Hozircha promokodlar yo'q",
    promo_expiry_lbl: "Muddati:",
    promo_range_lbl: "Buyurtma summasi:",
    promo_all_orders: "Barcha buyurtmalarga",
    promo_unlimited: "Cheksiz",

    // Accounting & Stats
    accounting_title: "Kassa & Hisobot",
    today_revenue: "Bugungi Savdo",
    today_orders: "Buyurtmalar Soni",
    avg_order: "O'rtacha Chek",
    pending_orders: "Kutilayotgan",
    payment_split_title: "To'lov Turlari Taqsimoti",
    cash_split_lbl: "Naqd to'lov:",
    card_split_lbl: "Karta orqali:",
    top_dishes_title: "Eng Ko'p Sotilgan Taomlar",
    sold_qty_suffix: "ta sotildi",
    no_sales_yet: "Hozircha sotuvlar yo'q",

    // Settings
    settings_title: "Sozlamalar",
    settings_box_title: "Tizim va To'lov Sozlamalari",
    card_number_lbl: "Karta Raqami (Mijozlar to'lashi uchun)",
    card_name_lbl: "Karta Egasi Ism-Familiyasi",
    work_start_lbl: "Ish Vaqti Boshi",
    work_end_lbl: "Ish Vaqti Tugashi",
    save_settings_btn: "Sozlamalarni Saqlash",

    // Toasts
    order_status_updated: "Buyurtma statusi o'zgartirildi!",
    order_cancelled_confirm: "Buyurtmani bekor qilishga ishonchingiz komilmi?",
    dish_saved: "Taom muvaffaqiyatli saqlandi!",
    dish_deleted: "Taom o'chirildi!",
    category_saved: "Kategoriya muvaffaqiyatli saqlandi!",
    category_deleted: "Kategoriya o'chirildi!",
    promo_saved: "Aksiya saqlandi!",
    settings_saved: "Sozlamalar muvaffaqiyatli saqlandi!",
    img_uploading: "Rasm yuklanmoqda...",
    img_uploaded: "Rasm muvaffaqiyatli yuklandi!",
    new_order_toast: "Yangi buyurtma qabul qilindi!"
  },

  ru: {
    // Navigation
    orders: "Заказы",
    menu: "Меню",
    categories: "Категории",
    nav_pos: "Телефон заказы",
    pos_title: "Заказы по телефону (Касса)",
    discounts: "Акции",
    accounting: "Бухгалтерия",
    settings: "Настройки",
    client_app: "Клиентское WebApp",
    admin_role: "Админ / Менеджер",

    // Status Filters & Header
    all: "Все",
    on_process: "В процессе",
    completed: "Завершенные",
    cancelled: "Отмененные",
    search_placeholder: "Поиск (имя, телефон, заказ #)...",
    new_btn: "Новый",
    add_dish: "Добавить блюдо",
    add_category: "Добавить категорию",
    add_discount: "Добавить акцию",

    // Order Card
    order: "Заказ",
    dine_in: "В зале",
    takeaway: "С собой",
    delivery: "Доставка",
    table: "Стол",
    dishes_col: "Блюда",
    qty_col: "Кол-во",
    price_col: "Сумма",
    total_lbl: "Итого:",
    see_details: "Детали",
    pay_bills: "Оплата / Принять",
    deliver_order: "Доставить",
    complete_order: "Завершить",
    view_btn: "Просмотр",
    receipt_attached: "Чек прикреплен",
    cash: "Наличные",
    card: "Картой",
    more_items: "еще...",
    no_orders_found: "Заказов пока нет",
    no_orders_sub: "По данному фильтру заказов не найдено.",
    share_telegram: "Отправить в Telegram (Такси / Курьер)",

    // Status Texts
    status_ready: "Подтвержден",
    status_ready_sub: "Готов / В пути",
    status_cooking: "На кухне",
    status_cooking_sub: "Готовится",
    status_pending: "Ожидает",
    status_pending_sub: "Требует подтверждения",
    status_cancelled: "Отменен",
    status_cancelled_sub: "Отклонен",

    // Payment / Details Modal
    modal_payment_title: "Детали заказа и оплата",
    modal_items_subtotal: "Сумма товаров:",
    modal_delivery_fee: "Доставка / Сервис:",
    modal_grand_total: "Итого к оплате:",
    modal_cancel_order: "Отменить заказ",
    modal_received_amount: "Принятая сумма от клиента:",
    modal_change: "Сдача:",
    modal_need_more: "Не хватает еще",
    modal_need_more_suffix: "",
    modal_pay_now: "Подтвердить (Уведомить клиента)",
    modal_deliver_now: "Доставить (Уведомить клиента)",
    modal_card_receipt_alert: "Чек оплаты картой загружен",
    modal_view_receipt: "Посмотреть чек",
    view_map: "На карте",
    address_lbl: "Адрес:",
    not_specified: "Не указан",

    // Menu Management
    menu_management_title: "Управление меню",
    all_categories: "Все",
    edit_btn: "Изменить",
    delete_btn: "Удалить",
    add_dish_modal_title: "Добавить новое блюдо",
    edit_dish_modal_title: "Редактировать блюдо",
    dish_name_lbl: "Название блюда",
    dish_name_placeholder: "Например: Двойной чизбургер",
    dish_category_lbl: "Категория",
    dish_price_lbl: "Цена продажи (сум)",
    dish_old_price_lbl: "Старая цена (для акции)",
    dish_desc_lbl: "Описание / Состав",
    dish_desc_placeholder: "Краткая информация о блюде...",
    dish_image_lbl: "Ссылка на фото или загрузка",
    save_btn: "Сохранить",

    // Categories
    categories_title: "Управление категориями",
    cat_dishes_count: "блюд доступно",
    add_cat_modal_title: "Добавить категорию",
    edit_cat_modal_title: "Редактировать категорию",
    cat_name_lbl: "Название категории",
    cat_name_placeholder: "Например: Национальные блюда",

    // Discounts & Promotions
    discounts_title: "Акции и скидки",
    active_promo: "Активна",
    inactive_promo: "Неактивна",
    end_date_lbl: "Дата окончания:",
    turn_on: "Включить",
    turn_off: "Отключить",
    add_promo_modal_title: "Новая акция / скидка",
    promo_title_lbl: "Заголовок акции",
    promo_discount_lbl: "Процент скидки (%)",
    promo_end_date_lbl: "Дата и время окончания",
    promo_desc_lbl: "Условия акции / Описание",
    promocodes: "Промокоды",
    add_promocode: "Новый промокод",
    promocode_lbl: "Код промокода",
    promocode_discount_lbl: "Процент скидки (%)",
    times_used_suffix: "раз использован",
    promocode_saved: "Промокод успешно сохранен!",
    promocode_deleted: "Промокод удален!",
    no_promocodes_found: "Пока нет промокодов",
    promo_expiry_lbl: "Срок действия:",
    promo_range_lbl: "Сумма заказа:",
    promo_all_orders: "На все заказы",
    promo_unlimited: "Бессрочно",

    // Accounting & Stats
    accounting_title: "Касса и отчеты",
    today_revenue: "Выручка за сегодня",
    today_orders: "Количество заказов",
    avg_order: "Средний чек",
    pending_orders: "В ожидании",
    payment_split_title: "Распределение способов оплаты",
    cash_split_lbl: "Наличные:",
    card_split_lbl: "Безналичные:",
    top_dishes_title: "Топ популярных блюд",
    sold_qty_suffix: "шт продано",
    no_sales_yet: "Продаж пока нет",

    // Settings
    settings_title: "Настройки",
    settings_box_title: "Настройки системы и реквизиты",
    card_number_lbl: "Номер карты для оплаты",
    card_name_lbl: "Имя владельца карты",
    work_start_lbl: "Время открытия",
    work_end_lbl: "Время закрытия",
    save_settings_btn: "Сохранить настройки",

    // Toasts
    order_status_updated: "Статус заказа обновлен!",
    order_cancelled_confirm: "Вы уверены, что хотите отменить этот заказ?",
    dish_saved: "Блюдо успешно сохранено!",
    dish_deleted: "Блюдо удалено!",
    category_saved: "Категория успешно сохранена!",
    category_deleted: "Категория удалена!",
    promo_saved: "Акция сохранена!",
    settings_saved: "Настройки успешно сохранены!",
    img_uploading: "Изображение загружается...",
    img_uploaded: "Изображение успешно загружено!",
    new_order_toast: "Принят новый заказ!"
  },

  en: {
    // Navigation
    orders: "Orders",
    menu: "Menu",
    categories: "Categories",
    nav_pos: "Phone Orders",
    pos_title: "Phone Orders (POS)",
    discounts: "Discounts",
    accounting: "Accounting",
    settings: "Settings",
    client_app: "Customer WebApp",
    admin_role: "Admin / Manager",

    // Status Filters & Header
    all: "All",
    on_process: "On Process",
    completed: "Completed",
    cancelled: "Cancelled",
    search_placeholder: "Search a name, order, or etc",
    new_btn: "New",
    add_dish: "Add Dish",
    add_category: "Add Category",
    add_discount: "Add Discount",

    // Order Card
    order: "Order",
    dine_in: "Dine In",
    takeaway: "Takeaway",
    delivery: "Delivery",
    table: "Table",
    dishes_col: "Items",
    qty_col: "Qty",
    price_col: "Price",
    total_lbl: "Total:",
    see_details: "See Details",
    pay_bills: "Pay Bills",
    deliver_order: "Deliver",
    complete_order: "Complete",
    view_btn: "View",
    receipt_attached: "Receipt attached",
    cash: "Cash",
    card: "Card",
    more_items: "more...",
    no_orders_found: "No orders yet",
    no_orders_sub: "No orders found matching this filter.",
    share_telegram: "Share via Telegram (Taxi / Courier)",

    // Status Texts
    status_ready: "Ready",
    status_ready_sub: "Ready to serve",
    status_cooking: "In Kitchen",
    status_cooking_sub: "Cooking Now",
    status_pending: "In Progress",
    status_pending_sub: "Requires confirmation",
    status_cancelled: "Cancelled",
    status_cancelled_sub: "Rejected",

    // Payment / Details Modal
    modal_payment_title: "Payment & Order Details",
    modal_items_subtotal: "Items Total:",
    modal_delivery_fee: "Delivery / Service:",
    modal_grand_total: "Grand Total:",
    modal_cancel_order: "Cancel Order",
    modal_received_amount: "Amount received from customer:",
    modal_change: "Change:",
    modal_need_more: "Still need",
    modal_need_more_suffix: "more",
    modal_pay_now: "Pay Now (Confirm Order)",
    modal_deliver_now: "Deliver (Notify Customer)",
    modal_card_receipt_alert: "Card Payment Receipt Attached",
    modal_view_receipt: "View Receipt",
    view_map: "View on Map",
    address_lbl: "Address:",
    not_specified: "Not specified",

    // Menu Management
    menu_management_title: "Menu Management",
    all_categories: "All",
    edit_btn: "Edit",
    delete_btn: "Delete",
    add_dish_modal_title: "Add New Dish",
    edit_dish_modal_title: "Edit Dish",
    dish_name_lbl: "Dish Name",
    dish_name_placeholder: "e.g. Double Cheeseburger",
    dish_category_lbl: "Category",
    dish_price_lbl: "Price (UZS)",
    dish_old_price_lbl: "Old Price (for discount)",
    dish_desc_lbl: "Description / Ingredients",
    dish_desc_placeholder: "Brief information about dish...",
    dish_image_lbl: "Image URL or Upload",
    save_btn: "Save",

    // Categories
    categories_title: "Category Management",
    cat_dishes_count: "dishes available",
    add_cat_modal_title: "Add New Category",
    edit_cat_modal_title: "Edit Category",
    cat_name_lbl: "Category Name",
    cat_name_placeholder: "e.g. Fast Food",

    // Discounts & Promotions
    discounts_title: "Discounts & Promotions",
    active_promo: "Active",
    inactive_promo: "Inactive",
    end_date_lbl: "End date:",
    turn_on: "Activate",
    turn_off: "Deactivate",
    add_promo_modal_title: "New Discount / Promo",
    promo_title_lbl: "Promotion Title",
    promo_discount_lbl: "Discount Percentage (%)",
    promo_end_date_lbl: "End Date and Time",
    promo_desc_lbl: "Terms & Conditions",
    promocodes: "Promo Codes",
    add_promocode: "New Promo Code",
    promocode_lbl: "Promo Code",
    promocode_discount_lbl: "Discount Percentage (%)",
    times_used_suffix: "times used",
    promocode_saved: "Promo code saved successfully!",
    promocode_deleted: "Promo code deleted!",
    no_promocodes_found: "No promo codes yet",
    promo_expiry_lbl: "Expires:",
    promo_range_lbl: "Order amount:",
    promo_all_orders: "All orders",
    promo_unlimited: "No limit",

    // Accounting & Stats
    accounting_title: "Accounting & Reports",
    today_revenue: "Today's Revenue",
    today_orders: "Total Orders",
    avg_order: "Average Check",
    pending_orders: "Pending Orders",
    payment_split_title: "Payment Method Split",
    cash_split_lbl: "Cash:",
    card_split_lbl: "Card:",
    top_dishes_title: "Top Selling Dishes",
    sold_qty_suffix: "sold",
    no_sales_yet: "No sales yet",

    // Settings
    settings_title: "Settings",
    settings_box_title: "System & Payment Settings",
    card_number_lbl: "Card Number (for payments)",
    card_name_lbl: "Card Holder Name",
    work_start_lbl: "Opening Time",
    work_end_lbl: "Closing Time",
    save_settings_btn: "Save Settings",

    // Toasts
    order_status_updated: "Order status updated!",
    order_cancelled_confirm: "Are you sure you want to cancel this order?",
    dish_saved: "Dish saved successfully!",
    dish_deleted: "Dish deleted!",
    category_saved: "Category saved successfully!",
    category_deleted: "Category deleted!",
    promo_saved: "Promotion saved!",
    settings_saved: "Settings saved successfully!",
    img_uploading: "Uploading image...",
    img_uploaded: "Image uploaded successfully!",
    new_order_toast: "New order received!"
  }
};

// Global App State
const state = {
  lang: localStorage.getItem('bitepoint_lang') || 'uz',
  theme: localStorage.getItem('bitepoint_theme') || 'light',
  currentTab: 'orders',       // 'orders' | 'menu' | 'categories' | 'promotions' | 'accounting' | 'settings'
  promoSubTab: 'promos',      // 'promos' | 'promocodes'
  orderStatusFilter: 'all',    // 'all' | 'process' | 'completed' | 'cancelled'
  searchQuery: '',
  orders: [],
  categories: [],
  menuItems: [],
  promotions: [],
  promocodes: [],
  settings: {},
  stats: {},
  selectedOrder: null,
  calcInput: '',
  audioEnabled: true,
  lastKnownOrderCount: 0,
  ordersInitialized: false,
  isFetchingOrders: false,
  pollTimer: null,
  expandedOrders: new Set(),
  posCart: {},              // { [key]: { dish, qty, customPrice?, isCustom? } }
  posSelectedCat: null,
  posSearch: '',
  posMode: 'ready',         // 'ready' | 'builder'
  menuSubTab: 'ready',      // 'ready' | 'builder'
  menuSelectedCat: null,
  builderIngredients: [],
  builderDraft: {},         // { [ingredientId]: qty }
  builderSearch: '',
  posOrderType: 'Yetkazib berish',
  posPaymentMethod: 'Naqd',
  currentReceiptOrder: null
};

// Translation Helper
function t(key) {
  const currentDict = i18n[state.lang] || i18n.uz;
  return currentDict[key] || key;
}

// Multilingual Helper Getters
function getDishName(dish) {
  if (!dish) return '';
  if (state.lang === 'ru' && dish.name_ru) return dish.name_ru;
  if (state.lang === 'en' && dish.name_en) return dish.name_en;
  return dish.name || '';
}

function getDishDesc(dish) {
  if (!dish) return '';
  if (state.lang === 'ru' && dish.description_ru) return dish.description_ru;
  if (state.lang === 'en' && dish.description_en) return dish.description_en;
  return dish.description || '';
}

function getCategoryName(cat) {
  if (!cat) return '';
  if (state.lang === 'ru' && cat.name_ru) return cat.name_ru;
  if (state.lang === 'en' && cat.name_en) return cat.name_en;
  return cat.name || '';
}

function getPromoTitle(promo) {
  if (!promo) return '';
  if (state.lang === 'ru' && promo.title_ru) return promo.title_ru;
  if (state.lang === 'en' && promo.title_en) return promo.title_en;
  return promo.title || '';
}

function getPromoDesc(promo) {
  if (!promo) return '';
  if (state.lang === 'ru' && promo.description_ru) return promo.description_ru;
  if (state.lang === 'en' && promo.description_en) return promo.description_en;
  return promo.description || '';
}

// ==========================================================================
// SECURITY HELPERS (XSS ESCAPING, SAFE URLS, AUTHENTICATED API FETCH, MODAL)
// ==========================================================================

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeUrl(url, fallback = '') {
  const raw = String(url || '').trim();
  if (!raw) return fallback ? escapeHtml(fallback) : '';
  const isSafeRelative = raw.startsWith('/') && !raw.startsWith('//');
  const isSafeHttp = /^https?:\/\//i.test(raw);
  if (!isSafeRelative && !isSafeHttp) {
    return fallback ? escapeHtml(fallback) : '';
  }
  return escapeHtml(raw);
}

function handleDishImgError(imgEl) {
  if (!imgEl || !imgEl.parentElement) return;
  const title = imgEl.getAttribute('data-placeholder-title') || imgEl.getAttribute('alt') || '';
  const extraClass = imgEl.getAttribute('data-placeholder-class') || '';
  const box = document.createElement('div');
  box.className = `dish-text-placeholder${extraClass ? ' ' + extraClass : ''}`;
  box.setAttribute('aria-label', title);
  const label = document.createElement('span');
  label.className = 'dish-text-placeholder-label';
  label.textContent = title;
  box.appendChild(label);
  imgEl.replaceWith(box);
}

function renderDishMediaHtml(rawUrl, displayTitle, options = {}) {
  const imgClass = options.imgClass || '';
  const placeholderClass = options.placeholderClass || '';
  const isUnavailable = Boolean(options.isUnavailable);
  const safeTitle = escapeHtml(displayTitle || '');
  const cleanSrc = safeUrl(rawUrl, '');
  const unavailClass = isUnavailable ? 'is-unavailable' : '';
  const fullPlaceholderClass = [placeholderClass, unavailClass].filter(Boolean).join(' ');

  if (!cleanSrc) {
    return `<div class="dish-text-placeholder${fullPlaceholderClass ? ' ' + fullPlaceholderClass : ''}" aria-label="${safeTitle}"><span class="dish-text-placeholder-label">${safeTitle}</span></div>`;
  }

  const imgStyle = isUnavailable ? 'filter: grayscale(40%); opacity: 0.82;' : '';
  return `<img src="${cleanSrc}"${imgClass ? ` class="${imgClass}"` : ''} alt="${safeTitle}" data-placeholder-title="${safeTitle}" data-placeholder-class="${escapeHtml(fullPlaceholderClass)}" loading="lazy" decoding="async" onerror="handleDishImgError(this)"${imgStyle ? ` style="${imgStyle}"` : ''}>`;
}

function safeTel(phone) {
  return escapeHtml(String(phone || '').replace(/[^0-9+\-()\s]/g, ''));
}

async function apiFetch(url, options = {}) {
  const res = await fetch(url, options);
  if (res.status === 401) {
    try {
      sessionStorage.removeItem('admin_pin_ok');
    } catch (e) {}
    if (state.pollTimer) {
      clearInterval(state.pollTimer);
      state.pollTimer = null;
    }
    const nextPath = encodeURIComponent(window.location.pathname + window.location.search);
    window.location.href = `/login?next=${nextPath}`;
    const err = new Error('Unauthorized');
    err.isUnauthorized = true;
    throw err;
  }
  return res;
}

function showConfirmModal(message, options = {}) {
  return new Promise((resolve) => {
    const modal = document.getElementById('app-confirm-modal');
    const titleEl = document.getElementById('confirm-modal-title');
    const msgEl = document.getElementById('confirm-modal-message');
    const okBtn = document.getElementById('confirm-modal-ok');
    const cancelBtn = document.getElementById('confirm-modal-cancel');

    if (!modal || !okBtn || !cancelBtn || !msgEl) {
      resolve(false);
      return;
    }

    const defaultTitle = state.lang === 'ru' ? 'Подтверждение' : state.lang === 'en' ? 'Confirmation' : 'Tasdiqlash';
    const defaultOk = state.lang === 'ru' ? 'Подтвердить' : state.lang === 'en' ? 'Confirm' : 'Tasdiqlash';
    const defaultCancel = state.lang === 'ru' ? 'Отмена' : state.lang === 'en' ? 'Cancel' : 'Bekor qilish';

    if (titleEl) titleEl.textContent = options.title || defaultTitle;
    msgEl.textContent = String(message || '');
    okBtn.textContent = options.confirmText || defaultOk;
    cancelBtn.textContent = options.cancelText || defaultCancel;

    let settled = false;
    const cleanup = (result) => {
      if (settled) return;
      settled = true;
      modal.classList.remove('active');
      okBtn.removeEventListener('click', onOk);
      cancelBtn.removeEventListener('click', onCancel);
      modal.removeEventListener('click', onBackdrop);
      document.removeEventListener('keydown', onKeyDown);
      resolve(result);
    };

    const onOk = () => cleanup(true);
    const onCancel = () => cleanup(false);
    const onBackdrop = (e) => {
      if (e.target === modal) cleanup(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') cleanup(false);
    };

    okBtn.addEventListener('click', onOk);
    cancelBtn.addEventListener('click', onCancel);
    modal.addEventListener('click', onBackdrop);
    document.addEventListener('keydown', onKeyDown);

    modal.classList.add('active');
    setTimeout(() => okBtn.focus(), 50);
  });
}

async function translateViaBackend(text) {
  if (!text || !text.trim()) return { ru: '', en: '' };
  try {
    const res = await apiFetch('/api/admin/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: text.trim() })
    });
    const data = await res.json();
    if (data.success && data.translations) {
      return {
        ru: data.translations.ru || '',
        en: data.translations.en || ''
      };
    }
  } catch (err) {
    if (err && err.isUnauthorized) throw err;
  }
  return { ru: '', en: '' };
}

// Theme Handling
function toggleAdminTheme() {
  const newTheme = state.theme === 'dark' ? 'light' : 'dark';
  state.theme = newTheme;
  localStorage.setItem('bitepoint_theme', newTheme);
  applyAdminTheme();
}

function applyAdminTheme() {
  const isLight = state.theme === 'light';
  document.body.classList.toggle('light-theme', isLight);
  const btn = document.getElementById('admin-theme-btn');
  if (btn) {
    btn.innerHTML = isLight 
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    btn.title = isLight ? "Tungi rejim" : "Kunduzgi rejim";
  }
}

// Switch Language
function setLanguage(lang) {
  if (!i18n[lang]) lang = 'uz';
  state.lang = lang;
  localStorage.setItem('bitepoint_lang', lang);

  // Update language selector button active states
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  applyTranslationsToStaticElements();
  updateCurrentDate();
  switchTab(state.currentTab);
}

// Sound chime using Web Audio API
function playChimeSound() {
  if (!state.audioEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;
    
    // Note 1: E5 (659.25 Hz)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(659.25, now);
    gain1.gain.setValueAtTime(0.3, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.5);

    // Note 2: G#5 (830.61 Hz)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(830.61, now + 0.12);
    gain2.gain.setValueAtTime(0.3, now + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.12);
    osc2.stop(now + 0.7);

    // Note 3: B5 (987.77 Hz)
    const osc3 = ctx.createOscillator();
    const gain3 = ctx.createGain();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(987.77, now + 0.24);
    gain3.gain.setValueAtTime(0.4, now + 0.24);
    gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    osc3.connect(gain3);
    gain3.connect(ctx.destination);
    osc3.start(now + 0.24);
    osc3.stop(now + 0.9);
  } catch (e) {
    console.log("Audio not allowed yet:", e);
  }
}

// Toast Notifications
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const iconSvg = type === 'success' 
    ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`
    : type === 'error'
    ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`
    : type === 'warning'
    ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
    : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span style="display: flex; align-items: center;">${iconSvg}</span>
    <span>${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Format Price
function formatPrice(amount) {
  if (!amount && amount !== 0) return "0 " + (state.lang === 'en' ? "UZS" : "so'm");
  const suffix = state.lang === 'en' ? " UZS" : (state.lang === 'ru' ? " сум" : " so'm");
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + suffix;
}

// Format Date
function updateCurrentDate() {
  const dateEl = document.getElementById('current-date-text');
  if (dateEl) {
    const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    const locale = state.lang === 'uz' ? 'uz-UZ' : (state.lang === 'ru' ? 'ru-RU' : 'en-US');
    const today = new Date();
    dateEl.textContent = today.toLocaleDateString(locale, options);
  }
}

// Apply Translations to Static HTML
function applyTranslationsToStaticElements() {
  // Sidebar items
  const mapText = (selector, text) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = text;
  };

  mapText('#nav-orders-text', t('orders'));
  mapText('#nav-pos-text', t('nav_pos'));
  mapText('#nav-menu-text', t('menu'));
  mapText('#nav-categories-text', t('categories'));
  mapText('#nav-promotions-text', t('discounts'));
  mapText('#nav-accounting-text', t('accounting'));
  mapText('#nav-settings-text', t('settings'));
  mapText('#user-role-text', t('admin_role'));
  mapText('#btn-webapp-text', t('client_app'));

  // Search input placeholder
  const searchInput = document.getElementById('global-search');
  if (searchInput) searchInput.placeholder = t('search_placeholder');

  // Filter Tabs
  mapText('#tab-all-text', t('all'));
  mapText('#tab-process-text', t('on_process'));
  mapText('#tab-completed-text', t('completed'));
  mapText('#tab-cancelled-text', t('cancelled'));

  // Settings tab titles & labels
  mapText('#lbl-setting-box-title', t('settings_box_title'));
  mapText('#lbl-setting-card-number', t('card_number_lbl'));
  mapText('#lbl-setting-card-name', t('card_name_lbl'));
  mapText('#lbl-setting-work-start', t('work_start_lbl'));
  mapText('#lbl-setting-work-end', t('work_end_lbl'));
  mapText('#btn-save-settings-text', t('save_settings_btn'));

  // Stats labels
  mapText('#stat-today-revenue-title', t('today_revenue'));
  mapText('#stat-today-orders-title', t('today_orders'));
  mapText('#stat-avg-order-title', t('avg_order'));
  mapText('#stat-pending-orders-title', t('pending_orders'));
  mapText('#stat-payment-split-title', t('payment_split_title'));
  mapText('#stat-cash-lbl', t('cash_split_lbl'));
  mapText('#stat-card-lbl', t('card_split_lbl'));
  mapText('#stat-top-dishes-title', t('top_dishes_title'));

  // Modal labels
  mapText('#modal-payment-title-text', t('modal_payment_title'));
  mapText('#modal-subtotal-lbl', t('modal_items_subtotal'));
  mapText('#modal-delivery-lbl', t('modal_delivery_fee'));
  mapText('#modal-grandtotal-lbl', t('modal_grand_total'));
  mapText('#modal-numpad-lbl', t('modal_received_amount'));
  mapText('#modal-change-lbl', t('modal_change'));
  mapText('#btn-pay-now-text', t('modal_pay_now'));
  mapText('#btn-cancel-order-text', t('modal_cancel_order'));
  mapText('#modal-btn-share-telegram-text', t('share_telegram'));
}

async function fetchAdminMe() {
  try {
    const res = await apiFetch('/api/admin/me');
    const data = await res.json();
    if (data.success && data.tenant) {
      state.tenant = data.tenant;
      const brandEl = document.getElementById('sidebar-brand-name');
      if (brandEl) brandEl.innerText = data.tenant.name;
      const userEl = document.getElementById('sidebar-user-name');
      if (userEl) userEl.innerText = data.tenant.name;
      const avatarEl = document.getElementById('sidebar-avatar');
      if (avatarEl) {
        const initials = data.tenant.name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
        avatarEl.innerText = initials || 'CE';
      }
      document.title = `${data.tenant.name} — Admin Panel`;
    }
  } catch (e) {
    if (e && e.isUnauthorized) return;
    console.error('Error fetching admin me:', e);
  }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  // Fetch tenant info
  fetchAdminMe();

  // Apply theme immediately
  applyAdminTheme();

  // Set active language button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });

  applyTranslationsToStaticElements();
  updateCurrentDate();
  initNavigation();
  initSearchAndFilters();
  initAudioToggle();
  enhanceCustomSelects();
  
  // Initial data load
  fetchOrders(true);
  fetchMenuAndCategories();
  fetchSettings();

  // Start real-time background polling every 12 seconds during active cafe hours (06:00-20:00 Tashkent UTC+5)
  // Pauses when tab is hidden or during 20:00-06:00 rest window to keep Neon Postgres egress & CU-hours ultra-low.
  function isNeonActiveWindowUz() {
    const uzDate = new Date(Date.now() + 5 * 60 * 60 * 1000);
    const uzHour = uzDate.getUTCHours();
    return uzHour >= 6 && uzHour < 20;
  }

  state.pollTimer = setInterval(() => {
    if (document.hidden || !isNeonActiveWindowUz()) return;
    fetchOrders(false);
  }, 12000);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isNeonActiveWindowUz()) {
      fetchOrders(false);
    }
  });
});

// Navigation Handling
function initNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = item.dataset.tab;
      switchTab(tab);
    });
  });
}

function switchTab(tab) {
  state.currentTab = tab;
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  const activeNavItem = document.querySelector(`.nav-item[data-tab="${tab}"]`);
  if (activeNavItem) activeNavItem.classList.add('active');

  // Hide all view panels
  document.querySelectorAll('.view-panel').forEach(p => p.style.display = 'none');
  
  // Show target view panel
  const targetPanel = document.getElementById(`view-${tab}`);
  if (targetPanel) targetPanel.style.display = 'block';

  // Update page header title
  const titleEl = document.getElementById('header-title');
  const filterTabs = document.getElementById('header-filter-tabs');
  const actionBtn = document.getElementById('header-action-btn');

  if (tab === 'orders') {
    titleEl.textContent = t('orders');
    filterTabs.style.display = 'flex';
    actionBtn.style.display = 'none';
    renderOrdersGrid();
    fetchOrders(false);
  } else if (tab === 'pos') {
    titleEl.textContent = t('pos_title');
    filterTabs.style.display = 'none';
    actionBtn.style.display = 'none';
    initPosView();
  } else if (tab === 'menu') {
    titleEl.textContent = t('menu_management_title');
    filterTabs.style.display = 'none';
    actionBtn.style.display = 'flex';
    switchMenuSubTab(state.menuSubTab || 'ready');
  } else if (tab === 'categories') {
    titleEl.textContent = t('categories_title');
    filterTabs.style.display = 'none';
    actionBtn.style.display = 'flex';
    actionBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> <span>${t('add_category')}</span>`;
    actionBtn.onclick = () => openCategoryModal();
    renderCategoriesView();
  } else if (tab === 'promotions') {
    titleEl.textContent = t('discounts_title');
    filterTabs.style.display = 'none';
    actionBtn.style.display = 'flex';
    switchPromoSubTab(state.promoSubTab || 'promos');
  } else if (tab === 'accounting') {
    titleEl.textContent = t('accounting_title');
    filterTabs.style.display = 'none';
    actionBtn.style.display = 'none';
    fetchStats();
  } else if (tab === 'settings') {
    titleEl.textContent = t('settings_title');
    filterTabs.style.display = 'none';
    actionBtn.style.display = 'none';
    fetchSettings();
  } else if (tab === 'bot_settings') {
    titleEl.textContent = 'Bot Xabarlari va Buyruqlar';
    filterTabs.style.display = 'none';
    actionBtn.style.display = 'none';
    fetchBotSettings();
    fetchBotCommands();
  }
}

// Search and Filter Handling
function initSearchAndFilters() {
  const searchInput = document.getElementById('global-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.toLowerCase().trim();
      if (state.currentTab === 'orders') {
        renderOrdersGrid();
      } else if (state.currentTab === 'menu') {
        if (state.menuSubTab === 'builder') {
          renderIngredientsMenuView();
        } else {
          renderMenuView();
        }
      } else if (state.currentTab === 'pos') {
        if (state.posMode === 'builder') {
          state.builderSearch = state.searchQuery;
          renderPosBuilderGrid();
        } else {
          state.posSearch = state.searchQuery;
          renderPosMenuGrid();
        }
      }
    });
  }

  document.querySelectorAll('#header-filter-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#header-filter-tabs .tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.orderStatusFilter = btn.dataset.status || 'all';
      renderOrdersGrid();
    });
  });
}

// Audio Alert Toggle
function initAudioToggle() {
  const btn = document.getElementById('btn-audio-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      state.audioEnabled = !state.audioEnabled;
      btn.classList.toggle('active', state.audioEnabled);
      showToast(state.audioEnabled ? (state.lang === 'ru' ? "Звук включен" : state.lang === 'en' ? "Sound enabled" : "Ovozli bildirishnoma yoqildi") : (state.lang === 'ru' ? "Звук отключен" : state.lang === 'en' ? "Sound disabled" : "Ovozli bildirishnoma o'chirildi"), "info");
      if (state.audioEnabled) playChimeSound();
    });
  }
}

// ==========================================================================
// ORDERS LOGIC & RENDERING
// ==========================================================================

async function fetchOrders(isFirstLoad = false) {
  if (state.isFetchingOrders) return;
  state.isFetchingOrders = true;
  try {
    const res = await apiFetch(isFirstLoad ? '/api/admin/orders?refresh=1' : '/api/admin/orders');
    const data = await res.json();
    if (data.success) {
      const oldOrdersMap = new Map(state.orders.map(o => [o.id, o]));
      const newOrders = data.orders || [];
      const incomingOrders = newOrders.filter(o => !oldOrdersMap.has(o.id));

      // Detect new incoming orders across all tabs for sound chime and toast notification
      if (!isFirstLoad && state.ordersInitialized && incomingOrders.length > 0) {
        const latestNewOrder = incomingOrders[0];
        playChimeSound();
        const extraSuffix = incomingOrders.length > 1 ? ` (+${incomingOrders.length - 1})` : '';
        showToast(`${t('new_order_toast')} #${latestNewOrder.id}${extraSuffix} (${formatPrice(latestNewOrder.total_amount)})`, 'success');
      }

      state.orders = newOrders;
      state.ordersInitialized = true;
      updateOrderCounts();
      if (isFirstLoad || state.currentTab === 'orders') {
        renderOrdersGrid();
      }
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("Error fetching orders:", err);
  } finally {
    state.isFetchingOrders = false;
  }
}

function updateOrderCounts() {
  const counts = { all: 0, process: 0, completed: 0, cancelled: 0 };
  let pendingCount = 0;

  state.orders.forEach(o => {
    counts.all++;
    const s = o.status;
    if (s === 'Kutilmoqda' || s === 'Tayyorlanmoqda' || s === 'Tasdiqlandi' || s === 'Yetkazilmoqda') {
      counts.process++;
      if (s === 'Kutilmoqda') pendingCount++;
    } else if (s === 'Tugatildi' || s === 'Yetkazildi') {
      counts.completed++;
    } else if (s === 'Bekor qilindi') {
      counts.cancelled++;
    }
  });

  const countAll = document.getElementById('count-all');
  const countProcess = document.getElementById('count-process');
  const countCompleted = document.getElementById('count-completed');
  const countCancelled = document.getElementById('count-cancelled');
  const navOrdersBadge = document.getElementById('nav-orders-badge');

  if (countAll) countAll.textContent = counts.all;
  if (countProcess) countProcess.textContent = counts.process;
  if (countCompleted) countCompleted.textContent = counts.completed;
  if (countCancelled) countCancelled.textContent = counts.cancelled;

  if (navOrdersBadge) {
    const activeBadgeCount = counts.process;
    if (activeBadgeCount > 0) {
      navOrdersBadge.textContent = activeBadgeCount;
      navOrdersBadge.style.display = 'inline-block';
    } else {
      navOrdersBadge.style.display = 'none';
    }
  }
}

// Generate letter tag for orders (e.g. A4, B2, TA, DL)
function getOrderBadgeInfo(order, index) {
  if (order.address && (order.address.toLowerCase().includes('olib ketish') || order.address.toLowerCase().includes('takeaway') || order.address.toLowerCase().includes('с собой'))) {
    return { text: 'TA', colorClass: 'amber', subtext: t('takeaway') };
  }
  if (order.address && (order.address.toLowerCase().includes('stol') || order.address.toLowerCase().includes('table') || order.address.toLowerCase().includes('стол'))) {
    const match = order.address.match(/\d+/);
    const num = match ? match[0] : (index + 1);
    return { text: `S${num}`, colorClass: 'teal', subtext: `${t('table')} #${num}` };
  }
  const badges = ['A4', 'B2', 'C1', 'D3', 'E5', 'F2', 'TA', 'DL'];
  const colors = ['teal', 'blue', 'amber', 'dark', 'purple'];
  const badgeText = badges[order.id % badges.length];
  const colorClass = colors[order.id % colors.length];
  return { text: badgeText, colorClass, subtext: t('delivery') };
}

function getStatusPillInfo(status) {
  if (status === 'Tugatildi' || status === 'Yetkazildi') {
    return { cls: 'ready', dotText: t('completed') || 'Bajarildi', sub: t('status_ready_sub') || 'Yetkazildi' };
  } else if (status === 'Tayyorlanmoqda' || status === 'Tasdiqlandi') {
    return { cls: 'in-progress', dotText: t('status_cooking_sub') || 'Tayyorlanmoqda', sub: t('on_process') || 'Jarayonda' };
  } else if (status === 'Yetkazilmoqda') {
    return { cls: 'in-progress', dotText: 'Yetkazilmoqda', sub: 'Yo\'lda' };
  } else if (status === 'Kutilmoqda') {
    return { cls: 'in-progress', dotText: t('status_pending') || 'Kutilmoqda', sub: t('status_pending_sub') || 'Tasdiqlash kerak' };
  } else if (status === 'Bekor qilindi') {
    return { cls: 'cancelled', dotText: t('status_cancelled') || 'Bekor qilindi', sub: t('status_cancelled_sub') || 'Rad etildi' };
  }
  return { cls: 'in-progress', dotText: status, sub: '' };
}

function renderOrdersGrid() {
  const container = document.getElementById('orders-grid');
  if (!container) return;

  // Filter orders
  let filtered = state.orders.filter(order => {
    // Status Filter
    if (state.orderStatusFilter === 'process') {
      if (order.status !== 'Kutilmoqda' && order.status !== 'Tayyorlanmoqda' && order.status !== 'Tasdiqlandi' && order.status !== 'Yetkazilmoqda') return false;
    } else if (state.orderStatusFilter === 'completed') {
      if (order.status !== 'Tugatildi' && order.status !== 'Yetkazildi') return false;
    } else if (state.orderStatusFilter === 'cancelled') {
      if (order.status !== 'Bekor qilindi') return false;
    }

    // Search query filter
    if (state.searchQuery) {
      const q = state.searchQuery;
      const phoneMatch = (order.user_phone || '').toLowerCase().includes(q);
      const idMatch = `#${order.id}`.includes(q) || String(order.id).includes(q);
      const addressMatch = (order.address || '').toLowerCase().includes(q);
      const itemsMatch = (order.items || []).some(item => (item.name || '').toLowerCase().includes(q));
      if (!phoneMatch && !idMatch && !addressMatch && !itemsMatch) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: #94A3B8;">
        <div style="display: flex; justify-content: center; margin-bottom: 12px;">
          <div style="width: 56px; height: 56px; border-radius: 50%; background: var(--bg-card-alt); border: 1px solid var(--border-gold); display: flex; align-items: center; justify-content: center; color: var(--gold-primary);">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
        </div>
        <h3 style="font-size: 18px; color: #475569; margin-bottom: 6px;">${t('no_orders_found')}</h3>
        <p style="font-size: 13px;">${t('no_orders_sub')}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map((order, idx) => {
    const badge = getOrderBadgeInfo(order, idx);
    const statusInfo = getStatusPillInfo(order.status);
    const isExpanded = state.expandedOrders.has(order.id);
    const displayItems = isExpanded ? order.items : (order.items || []).slice(0, 3);
    const hasMore = (order.items || []).length > 3 && !isExpanded;
    const remainingCount = (order.items || []).length - 3;
    const isCard = order.payment_method === 'Karta';
    const paymentText = isCard ? t('card') : t('cash');
    const safeOrderId = Number(order.id);
    const safeCustomer = escapeHtml(order.user_phone || 'Mijoz');
    const safeAddressFull = escapeHtml(order.address || '');
    const safeAddressShort = escapeHtml((order.address || '').length > 25 ? order.address.substring(0, 25) + '...' : (order.address || ''));

    return `
      <div class="order-card ${order.status === 'Kutilmoqda' ? 'new-order-highlight' : ''}" id="order-card-${safeOrderId}">
        <div>
          <!-- Header -->
          <div class="card-header">
            <div class="customer-group">
              <div class="table-badge ${escapeHtml(badge.colorClass)}">${escapeHtml(badge.text)}</div>
              <div class="customer-meta">
                <div class="customer-name">${safeCustomer}</div>
                <div class="order-type-sub">${escapeHtml(t('order'))} #${safeOrderId} • ${escapeHtml(badge.subtext)}</div>
              </div>
            </div>
            <div class="status-pill ${escapeHtml(statusInfo.cls)}">
              <span class="dot"></span>
              <span>${escapeHtml(statusInfo.dotText)}</span>
            </div>
          </div>

          <!-- Time & Date -->
          <div class="card-time-row" style="margin-top: 12px;">
            <span>${escapeHtml(order.created_date || 'Bugun')}</span>
            <span>${escapeHtml(order.created_time || '18:00')}</span>
          </div>

          <!-- Items Table -->
          <div class="items-list-container" style="margin-top: 10px;">
            <div class="items-header">
              <span>${escapeHtml(t('dishes_col'))}</span>
              <span style="text-align: center;">${escapeHtml(t('qty_col'))}</span>
              <span style="text-align: right;">${escapeHtml(t('price_col'))}</span>
            </div>
            ${displayItems.map(item => {
              const matched = state.menuItems.find(m => m.id === item.menu_item_id || m.name === item.name);
              const displayName = escapeHtml(matched ? getDishName(matched) : item.name);
              return `
              <div class="item-row">
                <span class="item-name" title="${displayName}">${displayName}</span>
                <span class="item-qty">${escapeHtml(item.quantity)}</span>
                <span class="item-price">${escapeHtml(formatPrice(item.price * item.quantity))}</span>
              </div>
            `;}).join('')}
            ${hasMore ? `
              <button class="more-items-btn" onclick="toggleExpandOrder(${safeOrderId})">+${remainingCount} ${escapeHtml(t('more_items'))}</button>
            ` : ''}
          </div>

          <!-- Badges (Payment & Address & Promocode) -->
          <div class="card-badges-row" style="margin-top: 10px;">
            <span class="card-info-tag">
              ${isCard 
                ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`
                : `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg>`}
              <span>${escapeHtml(paymentText)}</span>
            </span>
            ${order.promocode ? `
              <span class="card-info-tag" style="background: rgba(16, 185, 129, 0.15); border-color: #10B981; color: #10B981; font-weight: 700;">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/></svg>
                <span>${escapeHtml(order.promocode)}</span>
              </span>
            ` : ''}
            ${order.receipt_image ? `
              <span class="card-info-tag receipt-attached" onclick="openReceiptModalByOrder(${safeOrderId})">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                <span>${escapeHtml(t('receipt_attached'))}</span>
              </span>
            ` : ''}
            ${order.address ? `
              <span class="card-info-tag" title="${safeAddressFull}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>${safeAddressShort}</span>
              </span>
            ` : ''}
          </div>
        </div>

        <!-- Footer / Total & Actions -->
        <div class="card-footer-box">
          <div class="total-row">
            <span class="total-label">${escapeHtml(t('total_lbl'))}</span>
            <span class="total-amount">${escapeHtml(formatPrice(order.total_amount))}</span>
          </div>

          <!-- Courier Dispatch button for active orders -->
          ${(order.status !== 'Tugatildi' && order.status !== 'Yetkazildi' && order.status !== 'Bekor qilindi') ? `
            <button type="button" class="btn-courier-dispatch" onclick="openCourierModal(${safeOrderId})" title="Kuryerga yuborish va Yetkazilmoqda qilish">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              <span>Kuryerga</span>
            </button>
          ` : ''}

          <!-- Telegram Share for Taxi / Courier -->
          <button class="btn-share-telegram" onclick="shareOrderToTelegram(${safeOrderId})" title="Telegram orqali ulashish (Taksi / Kuryerga)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .36z"/>
            </svg>
            <span>${escapeHtml(t('share_telegram') || 'Telegramda ulashish (Taksi / Kuryer)')}</span>
          </button>

          <div class="card-actions-row">
            <button type="button" class="btn-card-secondary" style="flex: 1;" onclick="openOrderDetailsModal(${safeOrderId})">${escapeHtml(t('see_details'))}</button>
            <button type="button" class="btn-card-secondary" style="padding: 6px 10px; display: inline-flex; align-items: center; justify-content: center;" onclick="printOrderReceipt(${safeOrderId})" title="Chek chiqarish (Printer)">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
            </button>
            ${order.status === 'Kutilmoqda' ? `
              <button type="button" class="btn-card-primary" style="flex: 1;" onclick="quickUpdateStatus(${safeOrderId}, 'Tayyorlanmoqda')">${escapeHtml(t('pay_bills'))}</button>
            ` : (order.status === 'Tayyorlanmoqda' || order.status === 'Tasdiqlandi' || order.status === 'Yetkazilmoqda') ? `
              <button type="button" class="btn-card-primary btn-deliver" style="flex: 1; background: linear-gradient(135deg, #0A8A42, #066B32); border: none; color: #fff; font-weight: 700; box-shadow: 0 4px 12px rgba(6, 107, 50, 0.25); display: inline-flex; align-items: center; justify-content: center; gap: 6px;" onclick="quickUpdateStatus(${safeOrderId}, 'Tugatildi')">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>${escapeHtml(order.status === 'Yetkazilmoqda' ? (t('complete_order') || 'Tugatish') : t('deliver_order'))}</span>
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function toggleExpandOrder(orderId) {
  if (state.expandedOrders.has(orderId)) {
    state.expandedOrders.delete(orderId);
  } else {
    state.expandedOrders.add(orderId);
  }
  renderOrdersGrid();
}

async function quickUpdateStatus(orderId, newStatus) {
  try {
    const res = await apiFetch(`/api/admin/orders/${orderId}/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    const data = await res.json();
    if (data.success) {
      showToast(t('order_status_updated'), 'success');
      fetchOrders(false);
    } else {
      showToast(data.error || "Error updating status", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server connection error", "error");
  }
}

// ==========================================================================
// PAYMENT / ORDER DETAILS MODAL WITH NUMPAD
// ==========================================================================

function openOrderDetailsModal(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;

  state.selectedOrder = order;
  state.calcInput = String(order.total_amount || 0);

  // Fill in receipt details
  const modalBadge = document.getElementById('modal-order-badge');
  const modalCustomerName = document.getElementById('modal-customer-name');
  const modalCustomerPhone = document.getElementById('modal-customer-phone');
  const modalOrderType = document.getElementById('modal-order-type');
  const modalAddress = document.getElementById('modal-order-address');
  const modalItemsTable = document.getElementById('modal-items-tbody');
  const modalSubtotal = document.getElementById('modal-subtotal');
  const modalGrandTotal = document.getElementById('modal-grandtotal');
  const modalReceiptBox = document.getElementById('modal-receipt-box');

  const badge = getOrderBadgeInfo(order, 0);
  if (modalBadge) {
    modalBadge.className = `table-badge ${badge.colorClass}`;
    modalBadge.textContent = badge.text;
  }
  const safeOrderId = Number(order.id);
  const safeLat = Number(order.latitude);
  const safeLng = Number(order.longitude);
  const hasCoords = order.latitude && order.longitude && Number.isFinite(safeLat) && Number.isFinite(safeLng) && (safeLat !== 0 || safeLng !== 0);

  if (modalCustomerName) modalCustomerName.textContent = order.user_phone || 'Mijoz';
  if (modalCustomerPhone) modalCustomerPhone.innerHTML = `<a href="tel:${safeTel(order.user_phone)}" style="color: inherit; text-decoration: none; display: inline-flex; align-items: center; gap: 6px;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> <span>${escapeHtml(order.user_phone || 'N/A')}</span></a>`;
  const promoStr = order.promocode ? ` • <span style="color: #10B981; font-weight: 700;">${escapeHtml(order.promocode)}</span>` : '';
  if (modalOrderType) modalOrderType.innerHTML = `${escapeHtml(t('order'))} #${safeOrderId} (${escapeHtml(order.payment_method === 'Karta' ? t('card') : t('cash'))})${promoStr}`;
  if (modalAddress) {
    modalAddress.innerHTML = `<div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> <strong>${escapeHtml(t('address_lbl'))}</strong> <span>${escapeHtml(order.address || t('not_specified'))}</span>` +
      (hasCoords ? `<a href="https://maps.google.com/?q=${encodeURIComponent(safeLat)},${encodeURIComponent(safeLng)}" target="_blank" rel="noopener noreferrer" style="color: #0284C7; margin-left: 8px; display: inline-flex; align-items: center; gap: 3px;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg> ${escapeHtml(t('view_map'))}</a>` : '') + `</div>`;
  }

  // Items
  if (modalItemsTable) {
    modalItemsTable.innerHTML = (order.items || []).map(item => {
      const matched = state.menuItems.find(m => m.id === item.menu_item_id || m.name === item.name);
      const displayName = escapeHtml(matched ? getDishName(matched) : item.name);
      return `
      <tr>
        <td style="font-weight: 600;">${displayName}</td>
        <td style="text-align: center; color: var(--text-muted);">${escapeHtml(item.quantity)}x</td>
        <td style="text-align: right; font-weight: 700;">${escapeHtml(formatPrice(item.price * item.quantity))}</td>
      </tr>
    `;}).join('');
  }

  if (modalSubtotal) modalSubtotal.textContent = formatPrice(order.total_amount);
  if (modalGrandTotal) modalGrandTotal.textContent = formatPrice(order.total_amount);

  // Receipt image check
  if (modalReceiptBox) {
    if (order.receipt_image) {
      modalReceiptBox.style.display = 'block';
      modalReceiptBox.innerHTML = `
        <div style="background: rgba(6, 107, 50, 0.1); border: 1px solid var(--border-gold); padding: 12px; border-radius: 10px; display: flex; align-items: center; justify-content: space-between;">
          <span style="font-size: 13px; font-weight: 700; color: var(--gold-primary);">${escapeHtml(t('modal_card_receipt_alert'))}</span>
          <button style="padding: 6px 14px; background: #066B32; color: #FFFFFF; border: none; border-radius: 8px; font-weight: bold; cursor: pointer;" onclick="openReceiptModalByOrder(${safeOrderId})">${escapeHtml(t('modal_view_receipt'))}</button>
        </div>
      `;
    } else {
      modalReceiptBox.style.display = 'none';
    }
  }

  // Action buttons visibility in modal
  const btnPayNow = document.getElementById('modal-btn-pay-now');
  const btnCancel = document.getElementById('modal-btn-cancel-order');
  
  if (btnPayNow) {
    if (order.status === 'Kutilmoqda') {
      btnPayNow.style.display = 'flex';
      btnPayNow.style.background = '';
      btnPayNow.style.boxShadow = '';
      btnPayNow.onclick = confirmPaymentAndClose;
      btnPayNow.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        <span id="btn-pay-now-text">${t('modal_pay_now')}</span>
      `;
    } else if (order.status === 'Tayyorlanmoqda' || order.status === 'Tasdiqlandi') {
      btnPayNow.style.display = 'flex';
      btnPayNow.style.background = 'linear-gradient(135deg, #10B981, #059669)';
      btnPayNow.style.boxShadow = '0 4px 14px rgba(16, 185, 129, 0.35)';
      btnPayNow.onclick = deliverOrderAndClose;
      btnPayNow.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
        <span id="btn-pay-now-text">${t('modal_deliver_now')}</span>
      `;
    } else {
      btnPayNow.style.display = 'none';
    }
  }

  if (btnCancel) {
    if (order.status === 'Bekor qilindi' || order.status === 'Tugatildi' || order.status === 'Yetkazildi') {
      btnCancel.style.display = 'none';
    } else {
      btnCancel.style.display = 'flex';
    }
  }

  // Open Modal
  const overlay = document.getElementById('payment-modal-overlay');
  if (overlay) overlay.classList.add('active');
}

function closeOrderDetailsModal() {
  const overlay = document.getElementById('payment-modal-overlay');
  if (overlay) overlay.classList.remove('active');
  state.selectedOrder = null;
}

async function confirmPaymentAndClose() {
  if (!state.selectedOrder) return;
  const orderId = state.selectedOrder.id;
  await quickUpdateStatus(orderId, 'Tayyorlanmoqda');
  closeOrderDetailsModal();
}

async function deliverOrderAndClose() {
  if (!state.selectedOrder) return;
  const orderId = state.selectedOrder.id;
  await quickUpdateStatus(orderId, 'Tugatildi');
  closeOrderDetailsModal();
}

async function cancelOrderFromModal() {
  if (!state.selectedOrder) return;
  const ok = await showConfirmModal(t('order_cancelled_confirm'));
  if (!ok) return;
  const orderId = state.selectedOrder.id;
  await quickUpdateStatus(orderId, 'Bekor qilindi');
  closeOrderDetailsModal();
}

// Receipt Image Modal
function openReceiptModalByOrder(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order || !order.receipt_image) return;
  openReceiptModal(`/static/uploads/receipts/${encodeURIComponent(order.receipt_image)}`);
}

function openReceiptModal(imageUrl) {
  const modal = document.getElementById('receipt-view-modal');
  const img = document.getElementById('receipt-full-image');
  if (modal && img) {
    const raw = String(imageUrl || '').trim();
    if (raw.startsWith('/') && !raw.startsWith('//') || /^https?:\/\//i.test(raw)) {
      img.src = raw;
      modal.classList.add('active');
    }
  }
}

function closeReceiptModal() {
  const modal = document.getElementById('receipt-view-modal');
  if (modal) modal.classList.remove('active');
}

// ==========================================================================
// MENU & DISHES MANAGEMENT
// ==========================================================================

async function fetchMenuAndCategories() {
  try {
    const [resMenu, resCat, resIng] = await Promise.all([
      apiFetch('/api/admin/menu'),
      apiFetch('/api/admin/categories'),
      apiFetch('/api/admin/ingredients')
    ]);
    const menuData = await resMenu.json();
    const catData = await resCat.json();
    const ingData = await resIng.json();

    if (menuData.success) state.menuItems = menuData.menu || [];
    if (catData.success) state.categories = catData.categories || [];
    if (ingData.success) state.builderIngredients = ingData.ingredients || [];
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("Error fetching menu/categories:", err);
  }
}

async function fetchBuilderIngredients() {
  try {
    const res = await apiFetch('/api/admin/ingredients');
    const data = await res.json();
    if (data.success) {
      state.builderIngredients = data.ingredients || [];
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("Error fetching builder ingredients:", err);
  }
}

function switchMenuSubTab(subTab) {
  state.menuSubTab = subTab === 'builder' ? 'builder' : 'ready';
  const btnReady = document.getElementById('menu-subtab-ready');
  const btnBuilder = document.getElementById('menu-subtab-builder');
  const secReady = document.getElementById('menu-ready-section');
  const secBuilder = document.getElementById('menu-builder-section');
  const actionBtn = document.getElementById('header-action-btn');

  if (btnReady) btnReady.classList.toggle('active', state.menuSubTab === 'ready');
  if (btnBuilder) btnBuilder.classList.toggle('active', state.menuSubTab === 'builder');
  if (secReady) secReady.style.display = state.menuSubTab === 'ready' ? 'block' : 'none';
  if (secBuilder) secBuilder.style.display = state.menuSubTab === 'builder' ? 'block' : 'none';

  if (actionBtn && state.currentTab === 'menu') {
    const label = state.menuSubTab === 'builder' ? "Yangi masalliq" : t('add_dish');
    actionBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> <span>${label}</span>`;
    actionBtn.onclick = () => openDishModal(null, state.menuSubTab);
  }

  if (state.menuSubTab === 'builder') {
    if (!state.builderIngredients || state.builderIngredients.length === 0) {
      fetchBuilderIngredients().then(() => renderIngredientsMenuView());
    } else {
      renderIngredientsMenuView();
    }
  } else {
    renderMenuView();
  }
}

function renderIngredientsMenuView() {
  const container = document.getElementById('ingredients-grid-container');
  if (!container) return;

  let items = state.builderIngredients || [];
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    items = items.filter(i => (i.name || '').toLowerCase().includes(q) || (i.unit || '').toLowerCase().includes(q));
  }

  if (items.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
        <p>Hozircha masalliqlar yo'q. "Yangi masalliq" tugmasi orqali qo'shing (masalan: Guruch — 1 qoshiq 2 000 so'm).</p>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(ing => {
    const isAvail = ing.is_available !== false;
    const safeName = escapeHtml(ing.name);
    const safeUnit = escapeHtml(ing.unit || 'dona');
    const safeIngId = Number(ing.id);
    const mediaHtml = renderDishMediaHtml(ing.image_url, ing.name, { isUnavailable: !isAvail });
    return `
      <div class="menu-card ${!isAvail ? 'out-of-stock' : ''}">
        <div class="menu-img-wrap" style="position: relative;">
          ${mediaHtml}
          <span class="menu-category-tag">1 ${safeUnit}</span>
          ${!isAvail ? `
            <span style="position: absolute; top: 10px; right: 10px; background: #EF4444; color: #FFFFFF; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 6px; box-shadow: 0 2px 8px rgba(0,0,0,0.4);">Tugagan</span>
          ` : ''}
        </div>
        <div class="menu-body">
          <div>
            <h4 class="menu-name" style="${!isAvail ? 'color: var(--text-muted);' : ''}">${safeName}</h4>
            <p class="menu-desc">Ovqat yig'ish uchun • O'lchov: <b>1 ${safeUnit}</b></p>
          </div>
          <div>
            <div class="menu-prices-row">
              <span class="price-current">${escapeHtml(formatPrice(ing.price))} <small style="font-weight: 600; opacity: 0.75;">/ ${safeUnit}</small></span>
            </div>
            <div class="menu-card-actions" style="gap: 6px;">
              <button class="btn-card-secondary" style="flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 5px; padding: 7px 8px;" onclick="openIngredientEditModal(${safeIngId})">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                <span>${escapeHtml(t('edit_btn'))}</span>
              </button>
              ${isAvail ? `
                <button class="btn-card-secondary" style="background: rgba(239, 68, 68, 0.1); color: #EF4444; border-color: rgba(239, 68, 68, 0.35); font-weight: 700; display: inline-flex; align-items: center; justify-content: center; gap: 4px; padding: 7px 10px;" onclick="toggleIngredientAvailability(${safeIngId})">
                  <span>Tugadi</span>
                </button>
              ` : `
                <button class="btn-card-secondary" style="background: rgba(16, 185, 129, 0.15); color: #10B981; border-color: rgba(16, 185, 129, 0.4); font-weight: 700; display: inline-flex; align-items: center; justify-content: center; gap: 4px; padding: 7px 10px;" onclick="toggleIngredientAvailability(${safeIngId})">
                  <span>Bor</span>
                </button>
              `}
              <button class="btn-card-secondary" style="color: #DC2626; display: inline-flex; align-items: center; justify-content: center; padding: 6px 10px;" onclick="deleteIngredient(${safeIngId})" title="${escapeHtml(t('delete_btn'))}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderMenuView() {
  const container = document.getElementById('menu-grid-container');
  const catFilterContainer = document.getElementById('menu-category-filter-pills');
  if (!container) return;

  // Render category filter pills (preserving selected category)
  if (catFilterContainer) {
    const activeCat = state.menuSelectedCat;
    catFilterContainer.innerHTML = `
      <button type="button" class="tab-btn ${activeCat === null ? 'active' : ''}" onclick="filterMenuByCategory(null, this)">${escapeHtml(t('all_categories'))}</button>
      ${state.categories.map(c => `
        <button type="button" class="tab-btn ${activeCat === c.id ? 'active' : ''}" onclick="filterMenuByCategory(${Number(c.id)}, this)">${escapeHtml(getCategoryName(c))}</button>
      `).join('')}
    `;
  }

  renderMenuGridFiltered(state.menuSelectedCat);
}

function filterMenuByCategory(catId, btnElement) {
  state.menuSelectedCat = catId;
  if (btnElement) {
    document.querySelectorAll('#menu-category-filter-pills .tab-btn').forEach(b => b.classList.remove('active'));
    btnElement.classList.add('active');
  }
  renderMenuGridFiltered(catId);
}

function renderMenuGridFiltered(catId) {
  const container = document.getElementById('menu-grid-container');
  if (!container) return;

  let items = state.menuItems;
  if (catId) {
    items = items.filter(i => i.category_id === catId);
  }
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    items = items.filter(i => 
      (getDishName(i) || '').toLowerCase().includes(q) || 
      (getDishDesc(i) || '').toLowerCase().includes(q) ||
      (i.name || '').toLowerCase().includes(q)
    );
  }

  if (items.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
        <p>${t('no_orders_found')}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(dish => {
    const cat = state.categories.find(c => c.id === dish.category_id);
    const rawName = getDishName(dish);
    const dName = escapeHtml(rawName);
    const dDesc = escapeHtml(getDishDesc(dish) || '');
    const cName = escapeHtml(cat ? getCategoryName(cat) : 'Umumiy');
    const isAvail = dish.is_available !== false;
    const safeDishId = Number(dish.id);
    const mediaHtml = renderDishMediaHtml(dish.image_url, rawName, { isUnavailable: !isAvail });
    return `
      <div class="menu-card ${!isAvail ? 'out-of-stock' : ''}">
        <div class="menu-img-wrap" style="position: relative;">
          ${mediaHtml}
          <span class="menu-category-tag">${cName}</span>
          ${!isAvail ? `
            <span style="position: absolute; top: 10px; right: 10px; background: #EF4444; color: #FFFFFF; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 6px; box-shadow: 0 2px 8px rgba(0,0,0,0.4); letter-spacing: 0.5px;">Tugagan</span>
          ` : ''}
        </div>
        <div class="menu-body">
          <div>
            <h4 class="menu-name" style="${!isAvail ? 'color: var(--text-muted);' : ''}">${dName}</h4>
            <p class="menu-desc">${dDesc}</p>
          </div>
          <div>
            ${dish.calories && dish.calories > 0 ? `<div style="margin-bottom: 6px;"><span style="display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 700; color: #F59E0B; background: rgba(245, 158, 11, 0.12); padding: 2px 7px; border-radius: 6px;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg> ${Number(dish.calories)} kkal</span></div>` : ''}
            <div class="menu-prices-row">
              <span class="price-current">${escapeHtml(formatPrice(dish.price))}</span>
              ${dish.old_price && dish.old_price > 0 ? `<span class="price-old">${escapeHtml(formatPrice(dish.old_price))}</span>` : ''}
            </div>
            <div class="menu-card-actions" style="gap: 6px;">
              <button class="btn-card-secondary" style="flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 5px; padding: 7px 8px;" onclick="openDishModal(${safeDishId})">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                <span>${escapeHtml(t('edit_btn'))}</span>
              </button>
              ${isAvail ? `
                <button class="btn-card-secondary" style="background: rgba(239, 68, 68, 0.1); color: #EF4444; border-color: rgba(239, 68, 68, 0.35); font-weight: 700; display: inline-flex; align-items: center; justify-content: center; gap: 4px; padding: 7px 10px;" onclick="toggleDishAvailability(${safeDishId})" title="Taom tugagan deb belgilash">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg>
                  <span>Tugadi</span>
                </button>
              ` : `
                <button class="btn-card-secondary" style="background: rgba(16, 185, 129, 0.15); color: #10B981; border-color: rgba(16, 185, 129, 0.4); font-weight: 700; display: inline-flex; align-items: center; justify-content: center; gap: 4px; padding: 7px 10px;" onclick="toggleDishAvailability(${safeDishId})" title="Yana bor (mavjud) qilish">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  <span>Bor</span>
                </button>
              `}
              <button class="btn-card-secondary" style="color: #DC2626; display: inline-flex; align-items: center; justify-content: center; padding: 6px 10px;" onclick="deleteDish(${safeDishId})" title="${escapeHtml(t('delete_btn'))}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Auto-Translation Functions (routed exclusively through backend /api/admin/translate)
async function autoTranslateDishName() {
  const name = document.getElementById('dish-name') ? document.getElementById('dish-name').value.trim() : '';
  if (!name) return;
  const nameRuEl = document.getElementById('dish-name-ru');
  const nameEnEl = document.getElementById('dish-name-en');
  if (nameRuEl && nameEnEl && (!nameRuEl.value || !nameEnEl.value)) {
    try {
      const tr = await translateViaBackend(name);
      if (!nameRuEl.value && tr.ru) nameRuEl.value = tr.ru;
      if (!nameEnEl.value && tr.en) nameEnEl.value = tr.en;
    } catch (err) {
      if (err && err.isUnauthorized) return;
    }
  }
}

async function autoTranslateDishDesc() {
  const desc = document.getElementById('dish-description') ? document.getElementById('dish-description').value.trim() : '';
  if (!desc) return;
  const descRuEl = document.getElementById('dish-description-ru');
  const descEnEl = document.getElementById('dish-description-en');
  if (descRuEl && descEnEl && (!descRuEl.value || !descEnEl.value)) {
    try {
      const tr = await translateViaBackend(desc);
      if (!descRuEl.value && tr.ru) descRuEl.value = tr.ru;
      if (!descEnEl.value && tr.en) descEnEl.value = tr.en;
    } catch (err) {
      if (err && err.isUnauthorized) return;
    }
  }
}

async function autoTranslateDish() {
  const name = document.getElementById('dish-name') ? document.getElementById('dish-name').value.trim() : '';
  const desc = document.getElementById('dish-description') ? document.getElementById('dish-description').value.trim() : '';
  const nameRuEl = document.getElementById('dish-name-ru');
  const nameEnEl = document.getElementById('dish-name-en');
  const descRuEl = document.getElementById('dish-description-ru');
  const descEnEl = document.getElementById('dish-description-en');

  if (!name && !desc) {
    showToast("Taom nomini kiriting!", "error");
    return;
  }

  showToast(state.lang === 'ru' ? "Перевод выполняется..." : state.lang === 'en' ? "Translating..." : "Tarjima qilinmoqda...", "info");

  try {
    if (name && nameRuEl && nameEnEl) {
      const tr = await translateViaBackend(name);
      nameRuEl.value = tr.ru || name;
      nameEnEl.value = tr.en || name;
    }

    if (desc && descRuEl && descEnEl) {
      const tr = await translateViaBackend(desc);
      descRuEl.value = tr.ru || desc;
      descEnEl.value = tr.en || desc;
    }

    showToast(state.lang === 'ru' ? "Автоматически переведено!" : state.lang === 'en' ? "Auto translated!" : "Avtomatik tarjima qilindi!", "success");
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Tarjima xatoligi!", "error");
  }
}

// Dish & Ingredient Create / Edit Modal
function setDishModalMode(mode) {
  const isBuilder = mode === 'builder';
  const dishForm = document.getElementById('dish-form');
  const ingForm = document.getElementById('ingredient-form');
  const btnReady = document.getElementById('modal-mode-ready');
  const btnBuilder = document.getElementById('modal-mode-builder');
  const title = document.getElementById('dish-modal-title');

  if (dishForm) dishForm.style.display = isBuilder ? 'none' : 'block';
  if (ingForm) ingForm.style.display = isBuilder ? 'block' : 'none';
  if (btnReady) btnReady.classList.toggle('active', !isBuilder);
  if (btnBuilder) btnBuilder.classList.toggle('active', isBuilder);

  if (title) {
    if (isBuilder) {
      const ingId = document.getElementById('ingredient-id')?.value;
      title.textContent = ingId ? "Masalliqni Tahrirlash" : "Yangi Masalliq Qo'shish (Tayyorlash)";
    } else {
      const dId = document.getElementById('dish-id')?.value;
      title.textContent = dId ? t('edit_dish_modal_title') : t('add_dish_modal_title');
    }
  }
}

function openDishModal(dishId = null, initialMode = 'ready') {
  const modal = document.getElementById('dish-modal-overlay');
  const title = document.getElementById('dish-modal-title');
  const form = document.getElementById('dish-form');
  const ingForm = document.getElementById('ingredient-form');
  const catSelect = document.getElementById('dish-category-select');
  const modeSwitcher = document.getElementById('dish-modal-mode-switcher');

  // Populate categories dropdown
  if (catSelect) {
    catSelect.innerHTML = state.categories.map(c => `<option value="${Number(c.id)}">${escapeHtml(getCategoryName(c))}</option>`).join('');
  }

  if (ingForm) ingForm.reset();
  if (document.getElementById('ingredient-id')) document.getElementById('ingredient-id').value = '';

  if (dishId) {
    if (modeSwitcher) modeSwitcher.style.display = 'none';
    const dish = state.menuItems.find(d => d.id === dishId);
    if (!dish) return;
    document.getElementById('dish-id').value = dish.id;
    document.getElementById('dish-name').value = dish.name || '';
    const nameRuEl = document.getElementById('dish-name-ru');
    if (nameRuEl) nameRuEl.value = dish.name_ru || '';
    const nameEnEl = document.getElementById('dish-name-en');
    if (nameEnEl) nameEnEl.value = dish.name_en || '';
    document.getElementById('dish-price').value = dish.price;
    document.getElementById('dish-old-price').value = dish.old_price || '';
    const calEl = document.getElementById('dish-calories');
    if (calEl) calEl.value = dish.calories || '';
    document.getElementById('dish-description').value = dish.description || '';
    const descRuEl = document.getElementById('dish-description-ru');
    if (descRuEl) descRuEl.value = dish.description_ru || '';
    const descEnEl = document.getElementById('dish-description-en');
    if (descEnEl) descEnEl.value = dish.description_en || '';
    document.getElementById('dish-image-url').value = dish.image_url || '';
    if (catSelect) catSelect.value = dish.category_id;
    setDishModalMode('ready');
    if (title) title.textContent = t('edit_dish_modal_title');
    resetDishPortionsUI(true);
  } else {
    if (modeSwitcher) modeSwitcher.style.display = 'grid';
    form.reset();
    document.getElementById('dish-id').value = '';
    const calEl = document.getElementById('dish-calories');
    if (calEl) calEl.value = '';
    setDishModalMode(initialMode === 'builder' ? 'builder' : 'ready');
    resetDishPortionsUI(false);
  }

  refreshCustomSelect(catSelect);
  refreshCustomSelect(document.getElementById('ingredient-unit'));

  if (modal) modal.classList.add('active');
}

function openIngredientEditModal(ingId) {
  const ing = (state.builderIngredients || []).find(i => i.id === ingId);
  if (!ing) return;
  const modal = document.getElementById('dish-modal-overlay');
  const modeSwitcher = document.getElementById('dish-modal-mode-switcher');
  if (modeSwitcher) modeSwitcher.style.display = 'none';

  document.getElementById('ingredient-id').value = ing.id;
  document.getElementById('ingredient-name').value = ing.name || '';
  const unitSel = document.getElementById('ingredient-unit');
  if (unitSel) {
    const hasOpt = Array.from(unitSel.options).some(o => o.value === ing.unit);
    if (!hasOpt && ing.unit) {
      const opt = document.createElement('option');
      opt.value = ing.unit;
      opt.textContent = ing.unit;
      unitSel.appendChild(opt);
    }
    unitSel.value = ing.unit || 'dona';
    refreshCustomSelect(unitSel);
  }
  document.getElementById('ingredient-price').value = ing.price || 0;
  document.getElementById('ingredient-image-url').value = ing.image_url || '';

  setDishModalMode('builder');
  if (modal) modal.classList.add('active');
}

async function uploadIngredientImage(fileInput) {
  const file = fileInput.files[0];
  if (!file) return;
  const formData = new FormData();
  formData.append('image', file);
  try {
    showToast(t('img_uploading'), "info");
    const res = await apiFetch('/api/admin/upload_image', { method: 'POST', body: formData });
    const data = await res.json();
    if (data.success && data.image_url) {
      document.getElementById('ingredient-image-url').value = data.image_url;
      showToast(t('img_uploaded'), "success");
    } else {
      showToast(data.error || "Upload error", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Upload server error", "error");
  }
}

async function saveIngredient(e) {
  e.preventDefault();
  const id = document.getElementById('ingredient-id')?.value;
  const name = (document.getElementById('ingredient-name')?.value || '').trim();
  const unit = (document.getElementById('ingredient-unit')?.value || 'dona').trim();
  const price = parseInt(document.getElementById('ingredient-price')?.value, 10) || 0;
  const image_url = (document.getElementById('ingredient-image-url')?.value || '').trim();

  if (!name) {
    showToast("Masalliq nomini kiriting!", "error");
    return;
  }

  const endpoint = id ? `/api/admin/ingredients/${id}/update` : '/api/admin/ingredients/create';
  try {
    const res = await apiFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, unit, price, image_url })
    });
    const data = await res.json();
    if (data.success) {
      showToast("Masalliq muvaffaqiyatli saqlandi!", "success");
      closeDishModal();
      await fetchBuilderIngredients();
      renderIngredientsMenuView();
      renderPosBuilderGrid();
    } else {
      showToast(data.error || "Xatolik yuz berdi", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server bilan aloqa xatosi", "error");
  }
}

async function toggleIngredientAvailability(ingId) {
  try {
    const res = await apiFetch(`/api/admin/ingredients/${ingId}/toggle_available`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      await fetchBuilderIngredients();
      renderIngredientsMenuView();
      renderPosBuilderGrid();
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server xatosi", "error");
  }
}

async function deleteIngredient(ingId) {
  const ok = await showConfirmModal("Ushbu masalliqni o'chirishni xohlaysizmi?");
  if (!ok) return;
  try {
    const res = await apiFetch(`/api/admin/ingredients/${ingId}/delete`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      showToast("Masalliq o'chirildi!", "success");
      delete state.builderDraft[ingId];
      await fetchBuilderIngredients();
      renderIngredientsMenuView();
      renderPosBuilderGrid();
      updateBuilderSummaryUI();
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("O'chirishda xatolik", "error");
  }
}

function closeDishModal() {
  closeAllCustomSelects();
  const modal = document.getElementById('dish-modal-overlay');
  if (modal) modal.classList.remove('active');
}

const DISH_PORTION_TEMPLATES = {
  portions: [
    { label: '0.5 porsiya', priceHint: '8000' },
    { label: '1 porsiya', priceHint: '16000' },
    { label: '1.5 porsiya', priceHint: '24000' }
  ],
  liters: [
    { label: '0.5L', priceHint: '8000' },
    { label: '1L', priceHint: '12000' },
    { label: '1.5L', priceHint: '15000' }
  ],
  sizes: [
    { label: 'Oddiy', priceHint: '30000' },
    { label: 'Katta', priceHint: '35000' }
  ]
};

function resetDishPortionsUI(isEditMode) {
  const wrap = document.getElementById('dish-portions-toggle-wrap');
  const checkbox = document.getElementById('dish-has-portions');
  const rowsContainer = document.getElementById('dish-portions-rows');

  if (wrap) wrap.style.display = isEditMode ? 'none' : 'block';
  if (checkbox) checkbox.checked = false;
  if (rowsContainer) rowsContainer.innerHTML = '';
  toggleDishPortionsMode(false);
}

function toggleDishPortionsMode(enabled) {
  const isOn = Boolean(enabled);
  const panel = document.getElementById('dish-portions-panel');
  const singlePriceGroup = document.getElementById('dish-single-price-group');
  const priceInput = document.getElementById('dish-price');
  const pricingRow = document.getElementById('dish-pricing-row');
  const rowsContainer = document.getElementById('dish-portions-rows');

  if (panel) panel.style.display = isOn ? 'flex' : 'none';
  if (singlePriceGroup) singlePriceGroup.style.display = isOn ? 'none' : 'block';
  if (priceInput) priceInput.required = !isOn;
  if (pricingRow) pricingRow.style.gridTemplateColumns = isOn ? '1fr 1fr' : '1fr 1fr 1fr';

  if (isOn && rowsContainer && rowsContainer.children.length === 0) {
    applyDishPortionTemplate('portions', false);
  }
  updateDishPortionsMeta();
}

function updateDishPortionsMeta() {
  const rowsContainer = document.getElementById('dish-portions-rows');
  const subEl = document.getElementById('dish-portions-toggle-sub');
  const checkbox = document.getElementById('dish-has-portions');
  const count = rowsContainer ? rowsContainer.children.length : 0;

  if (rowsContainer) {
    Array.from(rowsContainer.querySelectorAll('.dish-portion-remove-btn')).forEach(btn => {
      btn.disabled = count <= 1;
    });
  }

  if (subEl) {
    if (checkbox && checkbox.checked && count > 0) {
      subEl.textContent = `Bitta formadan ${count} ta porsiyani birdan saqlash`;
    } else {
      subEl.textContent = "Bitta formadan bir nechta porsiyani birdan saqlash";
    }
  }
}

function addDishPortionRow(labelVal = '', priceVal = '', pricePlaceholder = "Narxi (so'm)", shouldFocus = true) {
  const rowsContainer = document.getElementById('dish-portions-rows');
  if (!rowsContainer) return null;

  const row = document.createElement('div');
  row.className = 'dish-portion-row';

  const labelInput = document.createElement('input');
  labelInput.type = 'text';
  labelInput.className = 'dish-portion-label-input';
  labelInput.placeholder = 'Porsiya nomi (masalan: 0.5 porsiya)';
  labelInput.value = labelVal || '';

  const priceInput = document.createElement('input');
  priceInput.type = 'number';
  priceInput.min = '0';
  priceInput.inputMode = 'numeric';
  priceInput.className = 'dish-portion-price-input';
  priceInput.placeholder = pricePlaceholder || "Narxi (so'm)";
  priceInput.value = priceVal !== '' && priceVal !== null && priceVal !== undefined ? String(priceVal) : '';

  const delBtn = document.createElement('button');
  delBtn.type = 'button';
  delBtn.className = 'dish-portion-remove-btn';
  delBtn.title = "O'chirish";
  delBtn.textContent = '×';
  delBtn.addEventListener('click', () => {
    if (rowsContainer.children.length <= 1) return;
    row.remove();
    updateDishPortionsMeta();
  });

  row.appendChild(labelInput);
  row.appendChild(priceInput);
  row.appendChild(delBtn);
  rowsContainer.appendChild(row);
  updateDishPortionsMeta();

  if (shouldFocus) {
    (labelVal ? priceInput : labelInput).focus();
  }
  return row;
}

function applyDishPortionTemplate(templateKey, shouldFocusFirst = true) {
  const rowsContainer = document.getElementById('dish-portions-rows');
  const tpl = DISH_PORTION_TEMPLATES[templateKey];
  if (!rowsContainer || !tpl) return;

  rowsContainer.innerHTML = '';
  let firstPriceInput = null;
  tpl.forEach((item, idx) => {
    const row = addDishPortionRow(item.label, '', item.priceHint || "Narxi (so'm)", false);
    if (idx === 0 && row) {
      firstPriceInput = row.querySelector('.dish-portion-price-input');
    }
  });
  updateDishPortionsMeta();
  if (shouldFocusFirst && firstPriceInput) {
    firstPriceInput.focus();
  }
}

function formatDishNameWithPortion(baseName, portionLabel) {
  const cleanBase = String(baseName || '').trim();
  const cleanPortion = String(portionLabel || '').trim().replace(/^\((.*)\)$/, '$1').trim();
  if (!cleanPortion) return cleanBase;

  // Volume suffixes (0.5L, 1L, 1.5L, 500ml) append without parentheses: "Coca-Cola 0.5L"
  if (/^\d+(?:[.,]\d+)?\s*(?:l|л|ml|мл)$/i.test(cleanPortion)) {
    return `${cleanBase} ${cleanPortion}`;
  }
  // All other portions/sizes append in parentheses: "Kasha (0.5 porsiya)", "Bifshteks (Katta)"
  return `${cleanBase} (${cleanPortion})`;
}

async function saveDish(e) {
  e.preventDefault();
  const id = document.getElementById('dish-id').value;
  const name = document.getElementById('dish-name').value.trim();
  const name_ru = document.getElementById('dish-name-ru') ? document.getElementById('dish-name-ru').value.trim() : '';
  const name_en = document.getElementById('dish-name-en') ? document.getElementById('dish-name-en').value.trim() : '';
  const price = parseInt(document.getElementById('dish-price').value, 10) || 0;
  const old_price = parseInt(document.getElementById('dish-old-price').value, 10) || 0;
  const calories = document.getElementById('dish-calories') ? (parseInt(document.getElementById('dish-calories').value, 10) || 0) : 0;
  const category_id = parseInt(document.getElementById('dish-category-select').value, 10) || 1;
  const description = document.getElementById('dish-description').value.trim();
  const description_ru = document.getElementById('dish-description-ru') ? document.getElementById('dish-description-ru').value.trim() : '';
  const description_en = document.getElementById('dish-description-en') ? document.getElementById('dish-description-en').value.trim() : '';
  const image_url = document.getElementById('dish-image-url').value.trim();

  const hasPortionsToggle = document.getElementById('dish-has-portions');
  const isMultiPortionCreate = !id && hasPortionsToggle && hasPortionsToggle.checked;

  if (isMultiPortionCreate) {
    const rowsContainer = document.getElementById('dish-portions-rows');
    const rowEls = rowsContainer ? Array.from(rowsContainer.querySelectorAll('.dish-portion-row')) : [];
    const portionEntries = [];

    for (const rowEl of rowEls) {
      const labelEl = rowEl.querySelector('.dish-portion-label-input');
      const priceEl = rowEl.querySelector('.dish-portion-price-input');
      const pLabel = labelEl ? labelEl.value.trim() : '';
      const rawPrice = priceEl ? priceEl.value.trim() : '';

      // Skip completely empty rows
      if (!pLabel && !rawPrice) continue;

      const pPrice = parseInt(rawPrice, 10);
      if (!pLabel) {
        showToast("Porsiya nomini kiriting!", "error");
        if (labelEl) labelEl.focus();
        return;
      }
      if (!rawPrice || isNaN(pPrice) || pPrice <= 0) {
        showToast(`"${pLabel}" uchun narxni kiriting!`, "error");
        if (priceEl) priceEl.focus();
        return;
      }
      portionEntries.push({ label: pLabel, price: pPrice });
    }

    if (portionEntries.length === 0) {
      showToast("Kamida bitta porsiya nomi va narxini kiriting!", "error");
      return;
    }

    const submitBtn = document.querySelector('#dish-form button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    let createdCount = 0;
    let lastError = '';
    try {
      for (const entry of portionEntries) {
        const baseRu = name_ru || name;
        const baseEn = name_en || name;
        const payload = {
          name: formatDishNameWithPortion(name, entry.label),
          name_ru: formatDishNameWithPortion(baseRu, entry.label),
          name_en: formatDishNameWithPortion(baseEn, entry.label),
          price: entry.price,
          old_price,
          calories,
          category_id,
          description,
          description_ru: description_ru || description,
          description_en: description_en || description,
          image_url
        };
        const res = await apiFetch('/api/admin/menu/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data.success) {
          createdCount++;
        } else {
          lastError = data.error || 'Error';
        }
      }

      if (createdCount > 0) {
        showToast(`${createdCount} ta porsiya muvaffaqiyatli qo'shildi`, "success");
        closeDishModal();
        await fetchMenuAndCategories();
        renderMenuView();
        if (state.currentTab === 'pos') {
          renderPosMenuGrid();
        }
      } else {
        showToast(lastError || "Saqlashda xatolik yuz berdi", "error");
      }
    } catch (err) {
      if (err && err.isUnauthorized) return;
      showToast("Server connection error", "error");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
    return;
  }

  const payload = { 
    name, 
    name_ru: name_ru || name, 
    name_en: name_en || name, 
    price, 
    old_price, 
    calories,
    category_id, 
    description, 
    description_ru: description_ru || description, 
    description_en: description_en || description, 
    image_url 
  };
  const endpoint = id ? `/api/admin/menu/${id}/update` : '/api/admin/menu/create';

  const submitBtn = document.querySelector('#dish-form button[type="submit"]');
  if (submitBtn && submitBtn.disabled) return;
  if (submitBtn) submitBtn.disabled = true;

  try {
    const res = await apiFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) {
      showToast(t('dish_saved'), "success");
      closeDishModal();
      await fetchMenuAndCategories();
      renderMenuView();
      if (state.currentTab === 'pos') {
        renderPosMenuGrid();
      }
    } else {
      showToast(data.error || "Error", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server connection error", "error");
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

async function deleteDish(dishId) {
  const ok = await showConfirmModal(t('dish_deleted') + "?");
  if (!ok) return;
  try {
    const res = await apiFetch(`/api/admin/menu/${dishId}/delete`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      showToast(t('dish_deleted'), "success");
      await fetchMenuAndCategories();
      renderMenuView();
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Error deleting dish", "error");
  }
}

async function toggleDishAvailability(dishId) {
  try {
    const res = await apiFetch(`/api/admin/menu/${dishId}/toggle_available`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      const dish = (state.menuItems || []).find(d => d.id === dishId);
      if (dish) {
        dish.is_available = data.is_available;
      }
      showToast(
        data.is_available
          ? "Taom yana mavjud (bor) deb belgilandi!"
          : "Taom tugagan deb belgilandi!",
        data.is_available ? "success" : "warning"
      );
      renderMenuView();
      if (state.currentTab === 'pos') {
        renderPosMenuGrid();
      }
    } else {
      showToast(data.error || "Xatolik yuz berdi", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("toggleDishAvailability error:", err);
    showToast("Server xatosi!", "error");
  }
}

// Upload Image helper
async function uploadDishImage(fileInput) {
  const file = fileInput.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append('image', file);

  try {
    showToast(t('img_uploading'), "info");
    const res = await apiFetch('/api/admin/upload_image', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    if (data.success && data.image_url) {
      document.getElementById('dish-image-url').value = data.image_url;
      showToast(t('img_uploaded'), "success");
    } else {
      showToast(data.error || "Upload error", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Upload server error", "error");
  }
}

// ==========================================================================
// CATEGORIES MANAGEMENT (WITH DEDICATED MODAL)
// ==========================================================================

function renderCategoriesView() {
  const container = document.getElementById('categories-list-container');
  if (!container) return;

  container.innerHTML = state.categories.map(cat => {
    const count = state.menuItems.filter(m => m.category_id === cat.id).length;
    const catDisplayName = escapeHtml(getCategoryName(cat));
    const safeCatId = Number(cat.id);
    return `
      <div class="stat-card" style="justify-content: space-between;">
        <div style="display: flex; align-items: center; gap: 14px;">
          <div class="stat-icon yellow">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
            </svg>
          </div>
          <div>
            <h4 style="font-size: 16px; font-weight: 700;">${catDisplayName}</h4>
            <span style="font-size: 12px; color: var(--text-muted);">${count} ${escapeHtml(t('cat_dishes_count'))}</span>
          </div>
        </div>
        <div style="display: flex; gap: 8px;">
          <button class="btn-card-secondary" style="padding: 6px 12px; display: inline-flex; align-items: center; justify-content: center;" onclick="openCategoryModal(${safeCatId})" title="${escapeHtml(t('edit_btn'))}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
          <button class="btn-card-secondary" style="padding: 6px 12px; color: #DC2626; display: inline-flex; align-items: center; justify-content: center;" onclick="deleteCategory(${safeCatId})" title="${escapeHtml(t('delete_btn'))}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openCategoryModal(catId = null) {
  const modal = document.getElementById('category-modal-overlay');
  const title = document.getElementById('category-modal-title');
  const idInput = document.getElementById('category-id');
  const nameInput = document.getElementById('category-name-input');
  const nameRuInput = document.getElementById('category-name-ru-input');
  const nameEnInput = document.getElementById('category-name-en-input');

  if (catId) {
    const cat = state.categories.find(c => c.id === catId);
    title.textContent = t('edit_cat_modal_title');
    idInput.value = catId;
    nameInput.value = cat ? (cat.name || '') : '';
    if (nameRuInput) nameRuInput.value = cat ? (cat.name_ru || '') : '';
    if (nameEnInput) nameEnInput.value = cat ? (cat.name_en || '') : '';
  } else {
    title.textContent = t('add_cat_modal_title');
    idInput.value = '';
    nameInput.value = '';
    if (nameRuInput) nameRuInput.value = '';
    if (nameEnInput) nameEnInput.value = '';
  }

  if (modal) modal.classList.add('active');
  setTimeout(() => nameInput && nameInput.focus(), 100);
}

function closeCategoryModal() {
  const modal = document.getElementById('category-modal-overlay');
  if (modal) modal.classList.remove('active');
}

async function autoTranslateCategory(isExplicit = false) {
  const name = document.getElementById('category-name-input') ? document.getElementById('category-name-input').value.trim() : '';
  if (!name) {
    if (isExplicit) showToast("Kategoriya nomini kiriting!", "error");
    return;
  }
  const nameRuEl = document.getElementById('category-name-ru-input');
  const nameEnEl = document.getElementById('category-name-en-input');
  if (nameRuEl && nameEnEl && (isExplicit || !nameRuEl.value || !nameEnEl.value)) {
    if (isExplicit) showToast("Tarjima qilinmoqda...", "info");
    try {
      const tr = await translateViaBackend(name);
      if (isExplicit || !nameRuEl.value) nameRuEl.value = tr.ru || name;
      if (isExplicit || !nameEnEl.value) nameEnEl.value = tr.en || name;
      if (isExplicit) showToast("Avtomatik tarjima qilindi!", "success");
    } catch (err) {
      if (err && err.isUnauthorized) return;
      if (isExplicit) showToast("Tarjima xatoligi!", "error");
    }
  }
}

async function saveCategoryForm(e) {
  e.preventDefault();
  const id = document.getElementById('category-id').value;
  const name = document.getElementById('category-name-input').value.trim();
  const name_ru = document.getElementById('category-name-ru-input') ? document.getElementById('category-name-ru-input').value.trim() : '';
  const name_en = document.getElementById('category-name-en-input') ? document.getElementById('category-name-en-input').value.trim() : '';

  if (!name) return;

  const payload = { name, name_ru: name_ru || '', name_en: name_en || '' };
  const endpoint = id ? `/api/admin/category/${id}/update` : '/api/admin/category/create';

  const submitBtn = document.querySelector('#category-form button[type="submit"]');
  if (submitBtn && submitBtn.disabled) return;
  if (submitBtn) submitBtn.disabled = true;

  try {
    const res = await apiFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) {
      showToast(t('category_saved'), "success");
      closeCategoryModal();
      await fetchMenuAndCategories();
      renderCategoriesView();
      if (state.currentTab === 'menu') renderMenuView();
    } else {
      showToast(data.error || "Error", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server connection error", "error");
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

async function deleteCategory(id) {
  const ok = await showConfirmModal(t('category_deleted') + "?");
  if (!ok) return;
  try {
    const res = await apiFetch(`/api/admin/category/${id}/delete`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      showToast(t('category_deleted'), "success");
      await fetchMenuAndCategories();
      renderCategoriesView();
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Error deleting category", "error");
  }
}

// ==========================================================================
// PROMOTIONS MANAGEMENT
// ==========================================================================

async function fetchPromotions() {
  try {
    const res = await apiFetch('/api/admin/promotions');
    const data = await res.json();
    if (data.success) {
      state.promotions = data.promotions || [];
      renderPromotionsView();
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("Error fetching promotions:", err);
  }
}

function renderPromotionsView() {
  const container = document.getElementById('promotions-grid-container');
  if (!container) return;

  if (state.promotions.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
        <p>${escapeHtml(t('no_orders_found'))}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.promotions.map(p => {
    const pTitle = escapeHtml(getPromoTitle(p));
    const pDesc = escapeHtml(getPromoDesc(p) || '');
    const safePromoId = Number(p.id);
    return `
      <div class="stat-card" style="flex-direction: column; align-items: stretch; gap: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span class="status-pill ${p.is_active ? 'ready' : 'cancelled'}">
            <span class="dot"></span>
            <span>${escapeHtml(p.is_active ? t('active_promo') : t('inactive_promo'))}</span>
          </span>
          <span style="font-size: 16px; font-weight: 800; color: var(--gold-primary);">-${Number(p.discount_percent || 0)}%</span>
        </div>
        <div>
          <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 4px;">${pTitle}</h4>
          <p style="font-size: 13px; color: var(--text-muted);">${pDesc}</p>
          <div style="font-size: 11px; color: var(--text-light); margin-top: 6px;">${escapeHtml(t('end_date_lbl'))} ${escapeHtml(p.end_date || t('not_specified'))}</div>
        </div>
        <div style="display: flex; gap: 8px; border-top: 1px solid var(--border-subtle); padding-top: 10px;">
          <button class="btn-card-secondary" style="flex: 1;" onclick="togglePromoStatus(${safePromoId})">
            ${escapeHtml(p.is_active ? t('turn_off') : t('turn_on'))}
          </button>
          <button class="btn-card-secondary" style="color: #DC2626; padding: 6px 12px; display: inline-flex; align-items: center; justify-content: center;" onclick="deletePromo(${safePromoId})" title="${escapeHtml(t('delete_btn'))}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openPromotionModal() {
  const modal = document.getElementById('promo-modal-overlay');
  if (modal) modal.classList.add('active');
}

function closePromotionModal() {
  const modal = document.getElementById('promo-modal-overlay');
  if (modal) modal.classList.remove('active');
}

async function savePromotion(e) {
  e.preventDefault();
  const title = document.getElementById('promo-title').value.trim();
  const title_ru = document.getElementById('promo-title-ru') ? document.getElementById('promo-title-ru').value.trim() : '';
  const title_en = document.getElementById('promo-title-en') ? document.getElementById('promo-title-en').value.trim() : '';
  const description = document.getElementById('promo-desc').value.trim();
  const description_ru = document.getElementById('promo-desc-ru') ? document.getElementById('promo-desc-ru').value.trim() : '';
  const description_en = document.getElementById('promo-desc-en') ? document.getElementById('promo-desc-en').value.trim() : '';
  const discount_percent = parseInt(document.getElementById('promo-discount').value, 10) || 0;
  const end_date = document.getElementById('promo-end-date').value;

  try {
    const res = await apiFetch('/api/admin/promotion/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        title, 
        title_ru: title_ru || title, 
        title_en: title_en || title, 
        description, 
        description_ru: description_ru || description, 
        description_en: description_en || description, 
        discount_percent, 
        end_date 
      })
    });
    const data = await res.json();
    if (data.success) {
      showToast(t('promo_saved'), "success");
      closePromotionModal();
      fetchPromotions();
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Error saving promo", "error");
  }
}

async function togglePromoStatus(id) {
  try {
    const res = await apiFetch(`/api/admin/promotion/${id}/toggle`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      showToast(t('order_status_updated'), "success");
      fetchPromotions();
    } else {
      showToast(data.error || "Xatolik yuz berdi", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server bilan aloqa xatosi", "error");
  }
}

async function deletePromo(id) {
  const ok = await showConfirmModal("Ushbu aksiyani o'chirishni tasdiqlaysizmi?");
  if (!ok) return;
  try {
    const res = await apiFetch(`/api/admin/promotion/${id}/delete`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      showToast("Aksiya o'chirildi!", "success");
      fetchPromotions();
    } else {
      showToast(data.error || "O'chirishda xatolik", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server bilan aloqa xatosi", "error");
  }
}

// Sub-Tab Switcher for Discounts View (Aksiyalar vs Promokodlar)
function switchPromoSubTab(subTab) {
  state.promoSubTab = subTab;
  const btnPromos = document.getElementById('subtab-promos');
  const btnPromocodes = document.getElementById('subtab-promocodes');
  const gridPromos = document.getElementById('promotions-grid-container');
  const gridPromocodes = document.getElementById('promocodes-grid-container');
  const actionBtn = document.getElementById('header-action-btn');

  if (btnPromos) btnPromos.classList.toggle('active', subTab === 'promos');
  if (btnPromocodes) btnPromocodes.classList.toggle('active', subTab === 'promocodes');

  if (subTab === 'promos') {
    if (gridPromos) gridPromos.style.display = 'grid';
    if (gridPromocodes) gridPromocodes.style.display = 'none';
    if (actionBtn) {
      actionBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> <span>${t('add_discount')}</span>`;
      actionBtn.onclick = () => openPromotionModal();
    }
    fetchPromotions();
  } else {
    if (gridPromos) gridPromos.style.display = 'none';
    if (gridPromocodes) gridPromocodes.style.display = 'grid';
    if (actionBtn) {
      actionBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> <span>${t('add_promocode')}</span>`;
      actionBtn.onclick = () => openPromoCodeModal();
    }
    fetchPromoCodes();
  }
}

// Promocodes CRUD
async function fetchPromoCodes() {
  try {
    const res = await apiFetch('/api/admin/promocodes');
    const data = await res.json();
    if (data.success) {
      state.promocodes = data.promocodes || [];
      renderPromoCodesView();
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("Error fetching promocodes:", err);
  }
}

function renderPromoCodesView() {
  const container = document.getElementById('promocodes-grid-container');
  if (!container) return;

  if (state.promocodes.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
        <p>${escapeHtml(t('no_promocodes_found'))}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.promocodes.map(p => {
    let rangeText = t('promo_all_orders');
    if (p.min_order_amount > 0 && p.max_order_amount > 0) {
      rangeText = `${formatPrice(p.min_order_amount)} — ${formatPrice(p.max_order_amount)}`;
    } else if (p.min_order_amount > 0) {
      rangeText = `Min. ${formatPrice(p.min_order_amount)}`;
    } else if (p.max_order_amount > 0) {
      rangeText = `Maks. ${formatPrice(p.max_order_amount)}`;
    }
    const safePcId = Number(p.id);

    return `
      <div class="stat-card" style="flex-direction: column; align-items: stretch; gap: 14px; position: relative;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span class="status-pill ${p.is_active ? 'ready' : 'cancelled'}">
            <span class="dot"></span>
            <span>${escapeHtml(p.is_active ? t('active_promo') : t('inactive_promo'))}</span>
          </span>
          <span style="font-size: 18px; font-weight: 800; color: #10B981;">-${Number(p.discount_percent || 0)}%</span>
        </div>
        <div>
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
            <div style="width: 28px; height: 28px; border-radius: 6px; background: rgba(6, 107, 50, 0.14); display: flex; align-items: center; justify-content: center; color: var(--gold-primary);">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"></path><line x1="13" y1="5" x2="13" y2="19" stroke-dasharray="2 2"></line></svg>
            </div>
            <span style="font-size: 18px; font-weight: 800; font-family: monospace; letter-spacing: 1.5px; color: var(--gold-primary);">${escapeHtml(p.code)}</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: var(--text-muted);">
            <div style="display: flex; align-items: center; gap: 6px;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
              <span><strong>${escapeHtml(t('promo_range_lbl'))}</strong> ${escapeHtml(rangeText)}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>${escapeHtml(p.end_date ? p.end_date : t('promo_unlimited'))}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
              <span>${Number(p.times_used || 0)} ${escapeHtml(t('times_used_suffix'))}</span>
            </div>
          </div>
        </div>
        <div style="display: flex; gap: 8px; border-top: 1px solid var(--border-subtle); padding-top: 10px;">
          <button class="btn-card-secondary" style="flex: 1;" onclick="togglePromoCodeStatus(${safePcId})">
            ${escapeHtml(p.is_active ? t('turn_off') : t('turn_on'))}
          </button>
          <button class="btn-card-secondary" style="color: #DC2626; padding: 6px 12px; display: inline-flex; align-items: center; justify-content: center;" onclick="deletePromoCode(${safePcId})" title="${escapeHtml(t('delete_btn'))}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openPromoCodeModal() {
  const modal = document.getElementById('promocode-modal-overlay');
  const codeInput = document.getElementById('promocode-code-input');
  const discInput = document.getElementById('promocode-discount-input');
  const endDateInput = document.getElementById('promocode-end-date');
  const minInput = document.getElementById('promocode-min-amount');
  const maxInput = document.getElementById('promocode-max-amount');

  if (codeInput) codeInput.value = '';
  if (discInput) discInput.value = '3';
  if (endDateInput) endDateInput.value = '';
  if (minInput) minInput.value = '';
  if (maxInput) maxInput.value = '';

  if (modal) modal.classList.add('active');
  setTimeout(() => codeInput && codeInput.focus(), 100);
}

function closePromoCodeModal() {
  const modal = document.getElementById('promocode-modal-overlay');
  if (modal) modal.classList.remove('active');
}

async function savePromoCodeForm(e) {
  e.preventDefault();
  const code = document.getElementById('promocode-code-input').value.trim().toUpperCase();
  const discount_percent = parseInt(document.getElementById('promocode-discount-input').value, 10) || 0;
  const end_date = document.getElementById('promocode-end-date') ? document.getElementById('promocode-end-date').value.trim() : '';
  const min_order_amount = document.getElementById('promocode-min-amount') ? (parseInt(document.getElementById('promocode-min-amount').value, 10) || 0) : 0;
  const max_order_amount = document.getElementById('promocode-max-amount') ? (parseInt(document.getElementById('promocode-max-amount').value, 10) || 0) : 0;

  if (!code) {
    showToast("Promokod kodini kiriting!", "error");
    return;
  }

  try {
    const res = await apiFetch('/api/admin/promocode/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code,
        discount_percent,
        end_date,
        min_order_amount,
        max_order_amount
      })
    });
    const data = await res.json();
    if (data.success) {
      showToast(t('promocode_saved'), "success");
      closePromoCodeModal();
      fetchPromoCodes();
    } else {
      showToast(data.error || "Error", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server connection error", "error");
  }
}

async function togglePromoCodeStatus(id) {
  try {
    const res = await apiFetch(`/api/admin/promocode/${id}/toggle`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      showToast(t('order_status_updated'), "success");
      fetchPromoCodes();
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Error", "error");
  }
}

async function deletePromoCode(id) {
  const ok = await showConfirmModal(t('promocode_deleted') + "?");
  if (!ok) return;
  try {
    const res = await apiFetch(`/api/admin/promocode/${id}/delete`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      showToast(t('promocode_deleted'), "success");
      fetchPromoCodes();
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Error deleting promocode", "error");
  }
}

// ==========================================================================
// ACCOUNTING & STATS
// ==========================================================================

async function loadStatsData() {
  await fetchStats();
}

async function fetchStats() {
  try {
    const dateInput = document.getElementById('accounting-date-filter');
    const dateParam = dateInput && dateInput.value ? `?date=${encodeURIComponent(dateInput.value)}` : '';
    const res = await apiFetch('/api/admin/stats' + dateParam);
    const data = await res.json();
    if (data.success) {
      state.stats = data.stats || {};
      renderStatsView();
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("Error fetching stats:", err);
  }
}

function renderStatsView() {
  const stats = state.stats;
  document.getElementById('stat-today-revenue').textContent = formatPrice(stats.today_revenue || 0);
  document.getElementById('stat-today-orders').textContent = (stats.today_orders || 0) + (state.lang === 'en' ? " orders" : " ta");
  document.getElementById('stat-avg-order').textContent = formatPrice(stats.avg_order || 0);
  document.getElementById('stat-pending-orders').textContent = (stats.pending_orders || 0) + (state.lang === 'en' ? " orders" : " ta");

  // Payment Breakdown
  document.getElementById('stat-cash-sum').textContent = formatPrice(stats.cash_revenue || 0);
  document.getElementById('stat-card-sum').textContent = formatPrice(stats.card_revenue || 0);

  // Top Dishes
  const topList = document.getElementById('stat-top-dishes-list');
  if (topList) {
    if ((stats.top_dishes || []).length === 0) {
      topList.innerHTML = `<li style="padding: 10px; color: var(--text-muted);">${t('no_sales_yet')}</li>`;
    } else {
      topList.innerHTML = stats.top_dishes.map((item, idx) => {
        const rankColor = idx === 0 ? '#F59E0B' : idx === 1 ? '#94A3B8' : idx === 2 ? '#B45309' : '#64748B';
        const rankBg = idx === 0 ? 'rgba(245, 158, 11, 0.15)' : idx === 1 ? 'rgba(148, 163, 184, 0.15)' : idx === 2 ? 'rgba(180, 83, 9, 0.15)' : 'rgba(100, 116, 139, 0.1)';
        return `
          <li style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--border-subtle); font-size: 13.5px;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span style="display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 6px; font-size: 11px; font-weight: 800; background: ${rankBg}; color: ${rankColor};">#${idx + 1}</span>
              <span style="font-weight: 600;">${escapeHtml(item.name)}</span>
            </div>
            <span style="font-weight: 700; color: #10B981;">${Number(item.qty || 0)} ${escapeHtml(t('sold_qty_suffix'))}</span>
          </li>
        `;
      }).join('');
    }
  }
}

// ==========================================================================
// DAILY Z-REPORT THERMAL SLIP (HISOBOT)
// ==========================================================================

let currentZReportStats = null;

function generateZReportHtml(stats) {
  const s = stats || {};
  const restName = escapeHtml(s.restaurant_name || (state.tenant && state.tenant.name) || 'City Milliy Taomlar');
  const dateStr = escapeHtml(s.date_str || new Date().toLocaleDateString('ru-RU'));
  const timeStr = escapeHtml(s.time_str || new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }));
  const totalActive = Number(s.today_orders || 0);
  const cancelledCount = Number(s.cancelled_orders || 0);
  const cashSum = Number(s.cash_revenue || 0);
  const cardSum = Number(s.card_revenue || 0);
  const cashCnt = Number(s.cash_orders_count || 0);
  const cardCnt = Number(s.card_orders_count || 0);
  const totalRev = Number(s.today_revenue || 0);
  const avgCheck = Number(s.avg_order || 0);
  const topDishes = Array.isArray(s.today_top_dishes) ? s.today_top_dishes : [];

  const topDishesHtml = topDishes.length > 0
    ? topDishes.map((d, idx) => `
        <div class="thermal-item-row customer-row">
          <span class="thermal-item-name">${idx + 1}. ${escapeHtml(d.name)}</span>
          <span class="thermal-item-qty">${Number(d.qty || 0)}x</span>
          <span class="thermal-item-sum">${formatCompactNumber(d.revenue || 0)}</span>
        </div>
      `).join('')
    : `<div style="text-align: center; padding: 6px 0; font-size: 10.5px;">Bugun sotuvlar qayd etilmagan</div>`;

  return `
    <div class="thermal-header-row" style="justify-content: center; text-align: center; flex-direction: column; gap: 2px;">
      <span class="thermal-slip-title">${restName}</span>
      <span style="font-size: 11px; font-weight: 900; letter-spacing: 0.6px;">Z-HISOBOT (KUNLIK)</span>
    </div>
    <div class="thermal-divider-double"></div>
    <div class="thermal-meta">
      <div class="z-report-kv-row"><span>Sana:</span><b>${dateStr}</b></div>
      <div class="z-report-kv-row"><span>Vaqt:</span><b>${timeStr}</b></div>
    </div>
    <div class="thermal-divider"></div>
    <div class="z-report-section-title">BUYURTMALAR</div>
    <div class="z-report-kv-row"><span>Jami buyurtmalar:</span><b>${totalActive} ta</b></div>
    <div class="z-report-kv-row"><span>Bekor qilinganlar:</span><b>${cancelledCount} ta</b></div>
    <div class="thermal-divider"></div>
    <div class="z-report-section-title">TO'LOV TURLARI</div>
    <div class="z-report-kv-row"><span>Naqd pul (${cashCnt} ta):</span><b>${formatCompactNumber(cashSum)} so'm</b></div>
    <div class="z-report-kv-row"><span>Karta orqali (${cardCnt} ta):</span><b>${formatCompactNumber(cardSum)} so'm</b></div>
    <div class="thermal-divider"></div>
    <div class="z-report-kv-row strong"><span>UMUMIY TUSHUM:</span><span>${formatCompactNumber(totalRev)} so'm</span></div>
    <div class="z-report-kv-row"><span>O'rtacha chek:</span><b>${formatCompactNumber(avgCheck)} so'm</b></div>
    <div class="thermal-divider"></div>
    <div class="z-report-section-title">ENG KO'P SOTILGAN TAOMLAR</div>
    <div class="thermal-col-head customer-cols">
      <span class="col-name">TAOM</span>
      <span class="col-qty">SONI</span>
      <span class="col-sum">SUMMA</span>
    </div>
    <div class="thermal-items-list">
      ${topDishesHtml}
    </div>
    <div class="thermal-divider-double"></div>
    <div class="thermal-footer-note">*** Z-HISOBOT YAKUNI ***</div>
  `;
}

async function openZReportModal() {
  await fetchStats();
  currentZReportStats = state.stats || {};
  const preview = document.getElementById('z-report-preview-content');
  const modal = document.getElementById('z-report-modal-overlay');
  if (!preview || !modal) return;

  const slipHtml = generateZReportHtml(currentZReportStats);
  preview.innerHTML = `<div class="thermal-paper-slip font-bosma">${slipHtml}</div>`;
  modal.classList.add('active');
}

function closeZReportModal() {
  const modal = document.getElementById('z-report-modal-overlay');
  if (modal) modal.classList.remove('active');
}

function printZReport() {
  const printArea = document.getElementById('thermal-receipt-print-area');
  if (!printArea) return;
  const slipHtml = generateZReportHtml(currentZReportStats || state.stats || {});
  printArea.innerHTML = `<div class="thermal-paper-slip font-bosma" style="box-shadow: none; margin: 0 auto; width: 100%;">${slipHtml}</div>`;
  setTimeout(() => {
    window.print();
  }, 150);
}

async function fetchSettings() {
  try {
    const res = await apiFetch('/api/admin/settings');
    const data = await res.json();
    if (data.success && data.settings) {
      state.settings = data.settings;
      const cardNum = document.getElementById('setting-card-number');
      const cardName = document.getElementById('setting-card-name');
      const workStart = document.getElementById('setting-work-start');
      const workEnd = document.getElementById('setting-work-end');
      const restName = document.getElementById('setting-restaurant-name');
      const adminTgId = document.getElementById('setting-admin-telegram-id');
      const adminUser = document.getElementById('setting-admin-username');
      const adminPass = document.getElementById('setting-admin-password');

      if (cardNum) cardNum.value = data.settings.card_number || '';
      if (cardName) cardName.value = data.settings.card_name || '';
      if (workStart) workStart.value = data.settings.work_time_start || '09:00';
      if (workEnd) workEnd.value = data.settings.work_time_end || '22:00';
      if (restName) restName.value = data.settings.restaurant_name || '';
      if (adminTgId) adminTgId.value = data.settings.admin_telegram_id || '';
      if (adminUser) adminUser.value = data.settings.admin_username || '';
      if (adminPass) adminPass.value = '';
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("Error fetching settings:", err);
  }
}

async function saveSettings(e) {
  e.preventDefault();
  const card_number = document.getElementById('setting-card-number') ? document.getElementById('setting-card-number').value.trim() : '';
  const card_name = document.getElementById('setting-card-name') ? document.getElementById('setting-card-name').value.trim() : '';
  const work_time_start = document.getElementById('setting-work-start') ? document.getElementById('setting-work-start').value : '09:00';
  const work_time_end = document.getElementById('setting-work-end') ? document.getElementById('setting-work-end').value : '22:00';
  const restaurant_name = document.getElementById('setting-restaurant-name') ? document.getElementById('setting-restaurant-name').value.trim() : '';
  const admin_telegram_id = document.getElementById('setting-admin-telegram-id') ? document.getElementById('setting-admin-telegram-id').value.trim() : '';
  const admin_username = document.getElementById('setting-admin-username') ? document.getElementById('setting-admin-username').value.trim() : '';
  const admin_password = document.getElementById('setting-admin-password') ? document.getElementById('setting-admin-password').value.trim() : '';

  try {
    const res = await apiFetch('/api/admin/settings/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        card_number,
        card_name,
        work_time_start,
        work_time_end,
        restaurant_name,
        admin_telegram_id,
        admin_username,
        admin_password
      })
    });
    const data = await res.json();
    if (data.success) {
      showToast(t('settings_saved'), "success");
      if (restaurant_name) {
        const brandEl = document.getElementById('sidebar-brand-name');
        if (brandEl) brandEl.innerText = restaurant_name;
        const userEl = document.getElementById('sidebar-user-name');
        if (userEl) userEl.innerText = restaurant_name;
      }
      if (document.getElementById('setting-admin-password')) {
        document.getElementById('setting-admin-password').value = '';
      }
    } else {
      showToast(data.error || "Xatolik yuz berdi", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server connection error", "error");
  }
}

// ==========================================================================
// BOT SETTINGS & START MESSAGE MANAGEMENT
// ==========================================================================

async function fetchBotSettings() {
  try {
    const res = await apiFetch('/api/admin/settings');
    const data = await res.json();
    if (data.success && data.settings) {
      state.settings = data.settings;
      const welcomeTextEl = document.getElementById('bot-welcome-text');
      const imgUrlEl = document.getElementById('bot-image-url');

      if (welcomeTextEl) welcomeTextEl.value = data.settings.welcome_message || '';
      if (imgUrlEl) imgUrlEl.value = data.settings.welcome_image || '';

      updateBotPreview();
    }
    fetchBotCommands();
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("Error fetching bot settings:", err);
  }
}

function updateBotPreview() {
  const textInput = document.getElementById('bot-welcome-text');
  const urlInput = document.getElementById('bot-image-url');
  const previewImg = document.getElementById('preview-bot-image');
  const previewTxt = document.getElementById('preview-bot-text');

  if (!previewImg || !previewTxt) return;

  const currentCafeName = (state.tenant && state.tenant.name) || 'City Milliy Taomlar';

  // Update Preview Image (allow safe relative or http(s) URL only)
  const imgVal = urlInput ? urlInput.value.trim() : '';
  if (imgVal && ((imgVal.startsWith('/') && !imgVal.startsWith('//')) || /^https?:\/\//i.test(imgVal))) {
    previewImg.src = imgVal;
  } else {
    previewImg.src = '/static/cafe_logo.png?v=20261205d';
  }

  // Update Preview Text
  const rawText = textInput ? textInput.value.trim() : '';
  if (rawText) {
    let replaced = rawText
      .replace(/\{ism\}/gi, 'Shohrux')
      .replace(/\{name\}/gi, 'Shohrux')
      .replace(/\{oshxona\}/gi, currentCafeName)
      .replace(/\{cafe\}/gi, currentCafeName);
    previewTxt.innerText = replaced;
  } else {
    previewTxt.innerHTML = `<b>${escapeHtml(currentCafeName)} botiga xush kelibsiz, Shohrux!</b>\n\n<b>Tez va Sifatli Yetkazib Berish</b> — Eng mazali milliy va parhez taomlarni tez fursatda yetkazib beramiz!\n\nQuyidagi tugma orqali menyuni ochib buyurtma berishingiz mumkin:`;
  }
}

function insertBotTag(tag) {
  const textarea = document.getElementById('bot-welcome-text');
  if (!textarea) return;

  const start = textarea.selectionStart || 0;
  const end = textarea.selectionEnd || 0;
  const text = textarea.value;

  textarea.value = text.substring(0, start) + tag + text.substring(end);
  textarea.focus();
  textarea.selectionStart = textarea.selectionEnd = start + tag.length;

  updateBotPreview();
}

async function handleBotImageUpload(input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];

  const statusEl = document.getElementById('bot-upload-status');
  if (statusEl) statusEl.textContent = "Yuklanmoqda...";

  const formData = new FormData();
  formData.append('image', file);

  try {
    const res = await apiFetch('/api/admin/upload_image', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    if (data.success && data.image_url) {
      const urlInput = document.getElementById('bot-image-url');
      if (urlInput) urlInput.value = data.image_url;
      if (statusEl) statusEl.innerHTML = '<span style="color:#066B32; display:inline-flex; align-items:center; gap:4px; font-weight:600;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Yuklandi</span>';
      updateBotPreview();
      showToast("Rasm muvaffaqiyatli yuklandi!", "success");
    } else {
      if (statusEl) statusEl.innerHTML = '<span style="color:#EF4444; display:inline-flex; align-items:center; gap:4px; font-weight:600;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg> Xatolik</span>';
      showToast(data.error || "Rasm yuklashda xatolik", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    if (statusEl) statusEl.innerHTML = '<span style="color:#EF4444; display:inline-flex; align-items:center; gap:4px; font-weight:600;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg> Xatolik</span>';
    showToast("Server bilan aloqa uzildi", "error");
  }
}

async function saveBotSettings(e) {
  if (e && e.preventDefault) e.preventDefault();

  const welcome_message = document.getElementById('bot-welcome-text') ? document.getElementById('bot-welcome-text').value.trim() : '';
  const welcome_image = document.getElementById('bot-image-url') ? document.getElementById('bot-image-url').value.trim() : '';

  try {
    const res = await apiFetch('/api/admin/settings/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ welcome_message, welcome_image })
    });
    const data = await res.json();
    if (data.success) {
      showToast("Bot /start xabari va rasmi muvaffaqiyatli saqlandi!", "success");
    } else {
      showToast(data.error || "Saqlashda xatolik", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server bilan aloqa uzildi", "error");
  }
}

// ==========================================================================
// CUSTOM BOT COMMANDS (/komandalar) MANAGEMENT
// ==========================================================================

let cachedBotCommands = [];

async function fetchBotCommands() {
  const tbody = document.getElementById('bot-commands-table-body');
  if (!tbody) return;

  try {
    const res = await apiFetch('/api/admin/commands');
    const data = await res.json();
    if (data.success) {
      cachedBotCommands = data.commands || [];
      renderBotCommands(cachedBotCommands);
    } else {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 20px;">Yuklashda xatolik: ${escapeHtml(data.error || 'Noma\'lum')}</td></tr>`;
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("fetchBotCommands error:", err);
    tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 20px;">Serverga ulanishda xatolik</td></tr>`;
  }
}

function renderBotCommands(commands) {
  const tbody = document.getElementById('bot-commands-table-body');
  if (!tbody) return;

  if (!commands || commands.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 32px 16px; color: var(--text-muted);">
          <div style="font-size: 28px; margin-bottom: 8px;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 4px;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg></div>
          <div style="font-size: 14px; font-weight: 600; color: var(--text-main);">Hozircha maxsus buyruqlar yo'q</div>
          <div style="font-size: 12px; margin-top: 4px;">"Yangi Buyruq Qo'shish" tugmasi orqali istalgan /komandani qo'shishingiz mumkin.</div>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = commands.map(cmd => {
    const previewTxt = (cmd.reply_text || '').length > 60
      ? (cmd.reply_text.substring(0, 60) + '...')
      : (cmd.reply_text || '—');

    const safeCmdImg = safeUrl(cmd.reply_image);
    const safeCmdId = Number(cmd.id);
    const imageHtml = safeCmdImg
      ? `<a href="${safeCmdImg}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 4px; color: var(--gold-primary); text-decoration: none; font-size: 12px;">
           <img src="${safeCmdImg}" style="width: 24px; height: 24px; border-radius: 4px; object-fit: cover;" onerror="this.style.display='none'">
           <span>Ko'rish</span>
         </a>`
      : `<span style="color: var(--text-muted); font-size: 12px;">Yo'q</span>`;

    return `
      <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
        <td style="padding: 12px 14px;">
          <span style="display: inline-block; background: rgba(6, 107, 50, 0.14); color: var(--gold-primary); border: 1px solid rgba(6, 107, 50, 0.3); padding: 3px 8px; border-radius: 6px; font-weight: 700; font-size: 13px; font-family: monospace;">
            /${escapeHtml(cmd.command)}
          </span>
        </td>
        <td style="padding: 12px 14px; color: var(--text-main); font-size: 13px;">
          ${escapeHtml(cmd.description || '—')}
        </td>
        <td style="padding: 12px 14px; color: var(--text-muted); font-size: 12px; max-width: 240px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
          ${escapeHtml(previewTxt)}
        </td>
        <td style="padding: 12px 14px;">
          ${imageHtml}
        </td>
        <td style="padding: 12px 14px; text-align: right; white-space: nowrap;">
          <button type="button" class="btn-secondary" onclick="openCommandModal(${safeCmdId})" style="padding: 5px 10px; font-size: 12px; margin-right: 6px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            <span>Tahrirlash</span>
          </button>
          <button type="button" class="btn-secondary" onclick="deleteCommand(${safeCmdId})" style="padding: 5px 10px; font-size: 12px; color: #ef4444; border-color: rgba(239, 68, 68, 0.35);">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            <span>O'chirish</span>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function openCommandModal(cmdId = null) {
  const modal = document.getElementById('command-modal-overlay');
  const title = document.getElementById('command-modal-title');
  const idInput = document.getElementById('cmd-edit-id');
  const nameInput = document.getElementById('cmd-name-input');
  const descInput = document.getElementById('cmd-desc-input');
  const textInput = document.getElementById('cmd-reply-text');
  const imgInput = document.getElementById('cmd-image-url');
  const statusEl = document.getElementById('cmd-upload-status');

  if (statusEl) statusEl.textContent = '';

  if (cmdId) {
    const cmd = cachedBotCommands.find(c => c.id === cmdId);
    if (cmd) {
      if (title) title.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 6px;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg><span>/${escapeHtml(cmd.command)} Buyrug'ini Tahrirlash</span>`;
      if (idInput) idInput.value = cmd.id;
      if (nameInput) nameInput.value = cmd.command;
      if (descInput) descInput.value = cmd.description || '';
      if (textInput) textInput.value = cmd.reply_text || '';
      if (imgInput) imgInput.value = cmd.reply_image || '';
    }
  } else {
    if (title) title.innerHTML = '<span>Yangi Bot Buyrug\'i Qo\'shish</span>';
    if (idInput) idInput.value = '';
    if (nameInput) nameInput.value = '';
    if (descInput) descInput.value = '';
    if (textInput) textInput.value = '';
    if (imgInput) imgInput.value = '';
  }

  if (modal) modal.classList.add('active');
}

function closeCommandModal() {
  const modal = document.getElementById('command-modal-overlay');
  if (modal) modal.classList.remove('active');
}

function insertCommandTag(tag) {
  const textarea = document.getElementById('cmd-reply-text');
  if (!textarea) return;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const text = textarea.value;
  textarea.value = text.substring(0, start) + tag + text.substring(end);
  textarea.focus();
  textarea.selectionStart = textarea.selectionEnd = start + tag.length;
}

async function handleCommandImageUpload(input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const statusEl = document.getElementById('cmd-upload-status');
  if (statusEl) statusEl.textContent = "Yuklanmoqda...";

  const formData = new FormData();
  formData.append('image', file);

  try {
    const res = await apiFetch('/api/admin/upload_image', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    if (data.success && data.image_url) {
      const urlInput = document.getElementById('cmd-image-url');
      if (urlInput) urlInput.value = data.image_url;
      if (statusEl) statusEl.innerHTML = '<span style="color:#066B32; display:inline-flex; align-items:center; gap:4px; font-weight:600;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Yuklandi</span>';
      showToast("Rasm muvaffaqiyatli yuklandi!", "success");
    } else {
      if (statusEl) statusEl.innerHTML = '<span style="color:#EF4444; display:inline-flex; align-items:center; gap:4px; font-weight:600;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg> Xato</span>';
      showToast(data.error || "Rasm yuklashda xatolik", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    if (statusEl) statusEl.innerHTML = '<span style="color:#EF4444; display:inline-flex; align-items:center; gap:4px; font-weight:600;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg> Xato</span>';
    showToast("Server bilan aloqa uzildi", "error");
  }
}

async function saveCommand() {
  const editId = document.getElementById('cmd-edit-id') ? document.getElementById('cmd-edit-id').value : '';
  const rawCmd = document.getElementById('cmd-name-input') ? document.getElementById('cmd-name-input').value.trim() : '';
  const description = document.getElementById('cmd-desc-input') ? document.getElementById('cmd-desc-input').value.trim() : '';
  const reply_text = document.getElementById('cmd-reply-text') ? document.getElementById('cmd-reply-text').value.trim() : '';
  const reply_image = document.getElementById('cmd-image-url') ? document.getElementById('cmd-image-url').value.trim() : '';

  if (!rawCmd) {
    showToast("Buyruq nomini kiriting!", "error");
    return;
  }
  if (!reply_text) {
    showToast("Javob xabari matnini kiriting!", "error");
    return;
  }

  const payload = {
    command: rawCmd,
    description,
    reply_text,
    reply_image
  };

  try {
    const url = editId ? `/api/admin/commands/${editId}/update` : '/api/admin/commands/create';
    const res = await apiFetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) {
      showToast(editId ? "Buyruq muvaffaqiyatli yangilandi!" : "Yangi buyruq muvaffaqiyatli qo'shildi!", "success");
      closeCommandModal();
      fetchBotCommands();
    } else {
      showToast(data.error || "Saqlashda xatolik yuz berdi", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("saveCommand error:", err);
    showToast("Server bilan aloqa uzildi", "error");
  }
}

async function deleteCommand(id, cmdName) {
  const found = (cachedBotCommands || []).find(c => c.id === id);
  const label = cmdName || (found ? found.command : String(id));
  const ok = await showConfirmModal(`Haqiqatan ham /${label} buyrug'ini o'chirmoqchimisiz?`);
  if (!ok) {
    return;
  }

  try {
    const res = await apiFetch(`/api/admin/commands/${id}/delete`, {
      method: 'POST'
    });
    const data = await res.json();
    if (data.success) {
      showToast(`/${label} buyrug'i o'chirildi!`, "success");
      fetchBotCommands();
    } else {
      showToast(data.error || "O'chirishda xatolik", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("deleteCommand error:", err);
    showToast("Server bilan aloqa uzildi", "error");
  }
}

// ==========================================================================
// POS / TELEFON BUYURTMA (KASSA) & THERMAL RECEIPT PRINTING
// ==========================================================================

function initPosView() {
  const needsFetch = !state.categories || state.categories.length === 0 || !state.menuItems || state.menuItems.length === 0 || !state.builderIngredients || state.builderIngredients.length === 0;
  if (needsFetch) {
    fetchMenuAndCategories().then(() => {
      renderPosCategories();
      renderPosMenuGrid();
      renderPosBuilderGrid();
      updateBuilderSummaryUI();
      updatePosCartUI();
      switchPosMode(state.posMode || 'ready');
    });
  } else {
    renderPosCategories();
    renderPosMenuGrid();
    renderPosBuilderGrid();
    updateBuilderSummaryUI();
    updatePosCartUI();
    switchPosMode(state.posMode || 'ready');
  }
}

function switchPosMode(mode) {
  state.posMode = mode === 'builder' ? 'builder' : 'ready';
  const btnReady = document.getElementById('pos-mode-btn-ready');
  const btnBuilder = document.getElementById('pos-mode-btn-builder');
  const readyPanel = document.getElementById('pos-ready-panel');
  const builderPanel = document.getElementById('pos-builder-panel');

  if (btnReady) btnReady.classList.toggle('active', state.posMode === 'ready');
  if (btnBuilder) btnBuilder.classList.toggle('active', state.posMode === 'builder');
  if (readyPanel) readyPanel.style.display = state.posMode === 'ready' ? 'block' : 'none';
  if (builderPanel) builderPanel.style.display = state.posMode === 'builder' ? 'block' : 'none';

  if (state.posMode === 'builder') {
    if (!state.builderIngredients || state.builderIngredients.length === 0) {
      fetchBuilderIngredients().then(() => {
        renderPosBuilderGrid();
        updateBuilderSummaryUI();
      });
    } else {
      renderPosBuilderGrid();
      updateBuilderSummaryUI();
    }
  }
}

function setBuilderPresetName(name) {
  const input = document.getElementById('builder-dish-name');
  if (input) {
    input.value = name;
    updateBuilderSummaryUI();
  }
}

function handleBuilderSearch(val) {
  state.builderSearch = (val || '').toLowerCase().trim();
  renderPosBuilderGrid();
}

function builderAddIngredient(ingId, delta = 1) {
  const ing = (state.builderIngredients || []).find(i => i.id === ingId);
  if (!ing) return;
  if (ing.is_available === false) {
    showToast("Bu masalliq hozirda tugagan!", "warning");
    return;
  }
  const cur = Number(state.builderDraft[ingId] || 0);
  const next = Math.max(0, cur + delta);
  if (next <= 0) {
    delete state.builderDraft[ingId];
  } else {
    state.builderDraft[ingId] = next;
  }
  renderPosBuilderGrid();
  updateBuilderSummaryUI();
}

function builderSetIngredientQty(ingId, rawVal) {
  const parsed = parseInt(String(rawVal ?? '').replace(/[^\d]/g, ''), 10);
  if (!parsed || parsed <= 0) {
    delete state.builderDraft[ingId];
  } else {
    state.builderDraft[ingId] = parsed;
  }
  updateBuilderSummaryUI();
}

function builderBlurIngredientQty(ingId, inputEl) {
  const qty = Number(state.builderDraft[ingId] || 0);
  if (qty <= 0) {
    renderPosBuilderGrid();
  } else if (inputEl) {
    inputEl.value = qty;
  }
}

function clearPosBuilder() {
  state.builderDraft = {};
  const nameEl = document.getElementById('builder-dish-name');
  if (nameEl) nameEl.value = '';
  renderPosBuilderGrid();
  updateBuilderSummaryUI();
}

function renderPosBuilderGrid() {
  const container = document.getElementById('pos-builder-grid');
  if (!container) return;

  let items = state.builderIngredients || [];
  if (state.builderSearch) {
    items = items.filter(i => (i.name || '').toLowerCase().includes(state.builderSearch) || (i.unit || '').toLowerCase().includes(state.builderSearch));
  }

  if (items.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
        <p>Masalliqlar topilmadi. Avval <b>Menyu → Tayyorlash</b> bo'limidan masalliqlarni qo'shing.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(ing => {
    const qty = Number(state.builderDraft[ing.id] || 0);
    const isAvail = ing.is_available !== false;
    const safeName = escapeHtml(ing.name);
    const safeUnit = escapeHtml(ing.unit || 'dona');
    const safeIngId = Number(ing.id);
    const cardClass = `pos-dish-card${qty > 0 ? ' in-cart' : ''}${!isAvail ? ' unavailable' : ''}`;
    const cardClick = isAvail ? `builderAddIngredient(${safeIngId}, 1)` : `showToast('Bu masalliq tugagan!', 'warning')`;
    const mediaHtml = renderDishMediaHtml(ing.image_url, ing.name, {
      imgClass: 'pos-dish-img',
      placeholderClass: 'pos-dish-placeholder',
      isUnavailable: !isAvail
    });

    return `
      <div class="${cardClass}" id="builder-card-${safeIngId}" onclick="${cardClick}">
        ${mediaHtml}
        ${!isAvail ? `<span class="pos-dish-soldout-tag">Tugagan</span>` : ''}
        <div class="pos-dish-body">
          <div>
            <div class="pos-dish-title" title="${safeName}">${safeName}</div>
            <div class="pos-dish-price">${escapeHtml(formatPrice(ing.price))} <span style="font-size: 11px; font-weight: 600; opacity: 0.78;">/ ${safeUnit}</span></div>
          </div>
          <div class="pos-dish-footer">
            ${!isAvail ? `
              <div class="pos-dish-qty-bar unavailable">Tugagan</div>
            ` : qty > 0 ? `
              <div class="pos-dish-qty-bar active builder-stepper-bar" onclick="event.stopPropagation()">
                <button type="button" class="pos-qty-dec-btn" onclick="event.stopPropagation(); builderAddIngredient(${safeIngId}, -1)" title="Kamaytirish">−</button>
                <div class="builder-qty-input-wrap">
                  <input type="number" min="0" inputmode="numeric" class="builder-qty-input" value="${qty}" onfocus="this.select()" oninput="builderSetIngredientQty(${safeIngId}, this.value)" onblur="builderBlurIngredientQty(${safeIngId}, this)">
                  <span class="builder-qty-unit">${safeUnit}</span>
                </div>
                <button type="button" class="pos-qty-dec-btn" onclick="event.stopPropagation(); builderAddIngredient(${safeIngId}, 1)" title="Qo'shish">+</button>
              </div>
            ` : `
              <div class="pos-dish-qty-bar empty">
                <span class="pos-qty-zero">0 ${safeUnit}</span>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function updateBuilderSummaryUI() {
  const chipsEl = document.getElementById('builder-selected-chips');
  const totalEl = document.getElementById('builder-total-price');
  const addBtn = document.getElementById('builder-add-cart-btn');

  const selected = [];
  let totalPrice = 0;

  (state.builderIngredients || []).forEach(ing => {
    const qty = Number(state.builderDraft[ing.id] || 0);
    if (qty > 0) {
      const sub = (ing.price || 0) * qty;
      totalPrice += sub;
      selected.push({ ing, qty, sub });
    }
  });

  if (totalEl) totalEl.textContent = formatPrice(totalPrice);
  if (addBtn) addBtn.disabled = (selected.length === 0);

  if (chipsEl) {
    if (selected.length === 0) {
      chipsEl.innerHTML = `<span class="pos-builder-empty-hint">Pastdan kerakli masalliqlarni tanlang (masalan: 5 qoshiq Guruch, 2 dona Kotlet, 3 dona Tuxum...)</span>`;
    } else {
      chipsEl.innerHTML = selected.map(({ ing, qty, sub }) => `
        <span class="builder-selected-chip">
          <b>${escapeHtml(ing.name)}:</b> ${qty} ${escapeHtml(ing.unit || 'dona')} <small>(${sub.toLocaleString()})</small>
          <button type="button" class="builder-chip-del" onclick="builderAddIngredient(${Number(ing.id)}, -${qty})" title="Olib tashlash">×</button>
        </span>
      `).join('');
    }
  }
}

function addBuiltDishToPosCart() {
  const selected = [];
  let totalPrice = 0;

  (state.builderIngredients || []).forEach(ing => {
    const qty = Number(state.builderDraft[ing.id] || 0);
    if (qty > 0) {
      totalPrice += (ing.price || 0) * qty;
      selected.push(`${qty} ${ing.unit || 'dona'} ${ing.name}`);
    }
  });

  if (selected.length === 0) {
    showToast("Kamida bitta masalliq tanlang!", "warning");
    return;
  }

  const rawName = (document.getElementById('builder-dish-name')?.value || '').trim();
  const baseTitle = rawName || "Yig'ma taom";
  const fullName = `${baseTitle} (${selected.join(', ')})`;
  const customKey = `custom_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  state.posCart[customKey] = {
    dish: {
      id: 0,
      name: fullName,
      name_ru: fullName,
      name_en: fullName,
      price: totalPrice
    },
    qty: 1,
    isCustom: true
  };

  updatePosCartUI();
  clearPosBuilder();
  showToast(`${baseTitle} savatga qo'shildi!`, "success");
}

function renderPosCategories() {
  const container = document.getElementById('pos-category-pills');
  if (!container) return;
  const activeAll = state.posSelectedCat === null ? 'active' : '';
  let html = `<button type="button" class="tab-btn ${activeAll}" onclick="filterPosByCategory(null, this)">${escapeHtml(t('all') || 'Barchasi')}</button>`;
  html += (state.categories || []).map(c => {
    const active = state.posSelectedCat === c.id ? 'active' : '';
    return `<button type="button" class="tab-btn ${active}" onclick="filterPosByCategory(${Number(c.id)}, this)">${escapeHtml(getCategoryName(c))}</button>`;
  }).join('');
  container.innerHTML = html;
}

function filterPosByCategory(catId, btn) {
  state.posSelectedCat = catId;
  const pills = document.getElementById('pos-category-pills');
  if (pills) {
    pills.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
  }
  renderPosMenuGrid();
}

function handlePosSearch(val) {
  state.posSearch = (val || '').toLowerCase().trim();
  renderPosMenuGrid();
}

function formatCompactNumber(amount) {
  const n = Number(amount || 0);
  if (!Number.isFinite(n)) return '0';
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function parsePortionFromName(rawName) {
  const name = String(rawName || '').trim();
  if (!name) return { base: '', portion: '', shortLabel: '', kind: 'none' };

  // 1. Parenthetical portion/size at end: (0.5 porsiya), (1 porsiya), (1.5 porsiya), (0.7), (katta), (Full), etc.
  const parenMatch = name.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (parenMatch) {
    const base = parenMatch[1].trim();
    const inner = parenMatch[2].trim();

    const numPor = inner.match(/^(\d+(?:[.,]\d+)?)\s*(?:porsiya|порции|порция|portions?|p|п)?$/i);
    if (numPor && base) {
      const num = numPor[1].replace(',', '.');
      return { base, portion: inner, shortLabel: num, kind: 'portion', numVal: parseFloat(num) };
    }

    const volParen = inner.match(/^(\d+(?:[.,]\d+)?)\s*(l|л|ml|мл|litr|литр)$/i);
    if (volParen && base) {
      const num = volParen[1].replace(',', '.');
      const unitRaw = volParen[2];
      const isMl = unitRaw.toLowerCase().startsWith('m') || unitRaw.toLowerCase().startsWith('м');
      const unit = isMl ? (unitRaw.toLowerCase().startsWith('м') ? 'мл' : 'ml') : (unitRaw.toLowerCase() === 'л' ? 'л' : 'L');
      const label = `${num}${unit}`;
      return { base, portion: label, shortLabel: label, kind: 'volume', numVal: parseFloat(num) };
    }

    const sizeWord = inner.match(/^(katta|kichik|oddiy|standart|o['ʻ`’]?rta|stakan|стакан|glass|full|large|small|medium|regular|mini|большой|большая|маленький|маленькая|средний|обычный|полная)$/i);
    if (sizeWord && base) {
      const cap = inner.charAt(0).toUpperCase() + inner.slice(1).toLowerCase();
      return { base, portion: cap, shortLabel: cap, kind: 'size' };
    }
  }

  // 2. Trailing volume: 0.5L, 1L, 1.5L, 0.5л, 1л, 1.5л, 500ml
  const volTrail = name.match(/^(.*?)\s+(\d+(?:[.,]\d+)?)\s*(l|л|ml|мл)\s*$/i);
  if (volTrail && volTrail[1].trim()) {
    const base = volTrail[1].trim();
    const num = volTrail[2].replace(',', '.');
    const unitRaw = volTrail[3];
    const isMl = unitRaw.toLowerCase().startsWith('m') || unitRaw.toLowerCase().startsWith('м');
    const unit = isMl ? (unitRaw.toLowerCase().startsWith('м') ? 'мл' : 'ml') : (unitRaw.toLowerCase() === 'л' ? 'л' : 'L');
    const label = `${num}${unit}`;
    return { base, portion: label, shortLabel: label, kind: 'volume', numVal: parseFloat(num) };
  }

  // 3. Trailing container/size word: stakan, kichik, katta, glass, mini, стакан
  const wordTrail = name.match(/^(.*?)\s+(stakan|стакан|glass|kichik|katta|mini|большой|маленький)\s*$/i);
  if (wordTrail && wordTrail[1].trim()) {
    const base = wordTrail[1].trim();
    const w = wordTrail[2].trim();
    const cap = w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    return { base, portion: cap, shortLabel: cap, kind: 'size' };
  }

  // 4. Leading size word (e.g. "Мини кулча", "Mini Kulcha")
  const leadWord = name.match(/^(мини|mini)\s+(.+)$/i);
  if (leadWord && leadWord[2].trim()) {
    const base = leadWord[2].trim();
    const w = leadWord[1].trim();
    const cap = w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    return { base: base.charAt(0).toUpperCase() + base.slice(1), portion: cap, shortLabel: cap, kind: 'size' };
  }

  return { base: name, portion: '', shortLabel: '', kind: 'none' };
}

function getPortionRegularLabel(lang) {
  if (lang === 'ru') return 'Обычный';
  if (lang === 'en') return 'Regular';
  return 'Oddiy';
}

function formatParsedPortionLabel(parsed, lang) {
  if (parsed.kind === 'portion') {
    const num = parsed.shortLabel;
    if (lang === 'ru') return `${num} порц.`;
    if (lang === 'en') return `${num} por.`;
    return `${num} porsiya`;
  }
  return parsed.portion || getPortionRegularLabel(lang);
}

function groupDishesByPortion(dishes) {
  const list = Array.isArray(dishes) ? dishes : [];
  const lang = state.lang || 'uz';

  const parsedCanon = list.map(d => ({
    dish: d,
    canon: parsePortionFromName(d.name || '')
  }));

  const explicitBasesByCat = new Map();
  parsedCanon.forEach(({ dish, canon }) => {
    if (canon.kind !== 'none') {
      const catKey = String(dish.category_id || 0);
      if (!explicitBasesByCat.has(catKey)) explicitBasesByCat.set(catKey, new Set());
      explicitBasesByCat.get(catKey).add(canon.base.toLowerCase());
    }
  });

  const groupsMap = new Map();
  const orderedKeys = [];

  parsedCanon.forEach(({ dish, canon }) => {
    const catKey = String(dish.category_id || 0);
    const explicitBases = explicitBasesByCat.get(catKey);
    let baseKey = canon.base.toLowerCase();

    if (canon.kind === 'none' && explicitBases) {
      const withoutNon = baseKey.replace(/\s+non$/i, '').trim();
      if (withoutNon !== baseKey && explicitBases.has(withoutNon)) {
        baseKey = withoutNon;
      }
    }

    const groupKey = `${catKey}::${baseKey}`;
    if (!groupsMap.has(groupKey)) {
      groupsMap.set(groupKey, []);
      orderedKeys.push(groupKey);
    }
    groupsMap.get(groupKey).push({ dish, canon });
  });

  return orderedKeys.map(groupKey => {
    const entries = groupsMap.get(groupKey);
    if (entries.length === 1) {
      const only = entries[0].dish;
      return {
        groupKey,
        isGrouped: false,
        category_id: only.category_id,
        baseName: getDishName(only),
        description: getDishDesc(only),
        image_url: only.image_url,
        minPrice: Number(only.price || 0),
        hasAvailable: only.is_available !== false,
        variants: [{
          id: only.id,
          label: '',
          shortLabel: '',
          price: Number(only.price || 0),
          is_available: only.is_available !== false,
          originalDish: only
        }]
      };
    }

    const variants = entries.map(({ dish, canon }) => {
      const locName = getDishName(dish);
      const locParsed = parsePortionFromName(locName);
      let label, shortLabel;
      if (locParsed.kind !== 'none') {
        label = formatParsedPortionLabel(locParsed, lang);
        shortLabel = locParsed.shortLabel;
      } else if (canon.kind !== 'none') {
        label = formatParsedPortionLabel(canon, lang);
        shortLabel = canon.shortLabel;
      } else {
        label = getPortionRegularLabel(lang);
        shortLabel = getPortionRegularLabel(lang);
      }
      return {
        id: dish.id,
        label,
        shortLabel,
        price: Number(dish.price || 0),
        is_available: dish.is_available !== false,
        originalDish: dish,
        _locBase: locParsed.base
      };
    }).sort((a, b) => a.price - b.price || a.id - b.id);

    const hasDecimalShort = variants.some(v => /^\d+\.\d+$/.test(v.shortLabel));
    if (hasDecimalShort) {
      variants.forEach(v => {
        if (/^\d+$/.test(v.shortLabel)) {
          v.shortLabel = `${v.shortLabel}.0`;
        }
      });
    }

    const withLocSuffix = variants.find(v => {
      const lp = parsePortionFromName(getDishName(v.originalDish));
      return lp.kind !== 'none' && lp.base;
    });
    const baseName = withLocSuffix
      ? withLocSuffix._locBase
      : (variants[0]._locBase || entries[0].canon.base);

    variants.forEach(v => delete v._locBase);

    const primaryDish = variants.find(v => v.is_available)?.originalDish || variants[0].originalDish;
    const minPrice = Math.min(...variants.map(v => v.price));
    const hasAvailable = variants.some(v => v.is_available);

    return {
      groupKey,
      isGrouped: true,
      category_id: primaryDish.category_id,
      baseName,
      description: getDishDesc(primaryDish),
      image_url: primaryDish.image_url,
      minPrice,
      hasAvailable,
      variants
    };
  });
}

function renderPosMenuGrid() {
  const container = document.getElementById('pos-menu-grid');
  if (!container) return;

  let items = state.menuItems || [];
  if (state.posSelectedCat) {
    items = items.filter(i => i.category_id === state.posSelectedCat);
  }

  let groups = groupDishesByPortion(items);

  if (state.posSearch) {
    const tokens = state.posSearch.split(/\s+/).filter(Boolean);
    groups = groups.filter(group => {
      const cat = (state.categories || []).find(c => c.id === group.category_id);
      const catName = cat ? getCategoryName(cat) : '';
      const variantText = group.variants.map(v => {
        const d = v.originalDish;
        return `${getDishName(d) || ''} ${d.name || ''} ${v.label || ''} ${v.shortLabel || ''}`;
      }).join(' ');
      const haystack = `${group.baseName || ''} ${group.description || ''} ${catName} ${variantText}`.toLowerCase();
      return tokens.every(tok => haystack.includes(tok));
    });
  }

  if (groups.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
        <p>Hech qanday taom topilmadi.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = groups.map(group => {
    const cat = (state.categories || []).find(c => c.id === group.category_id);
    const catLabel = escapeHtml(cat ? getCategoryName(cat) : '');

    // Single-variant standalone dish (keeps existing 1-tap full-card UX)
    if (!group.isGrouped) {
      const dish = group.variants[0].originalDish;
      const rawName = getDishName(dish);
      const dName = escapeHtml(rawName);
      const inCart = state.posCart[dish.id];
      const qty = inCart ? inCart.qty : 0;
      const isAvail = dish.is_available !== false;
      const safeDishId = Number(dish.id);
      const cardClass = `pos-dish-card${qty > 0 ? ' in-cart' : ''}${!isAvail ? ' unavailable' : ''}`;
      const cardClick = isAvail ? `posAddToCart(${safeDishId})` : `showToast('Bu taom hozirda tugagan!', 'warning')`;
      const mediaHtml = renderDishMediaHtml(dish.image_url, rawName, {
        imgClass: 'pos-dish-img',
        placeholderClass: 'pos-dish-placeholder',
        isUnavailable: !isAvail
      });

      return `
        <div class="${cardClass}" id="pos-card-${safeDishId}" onclick="${cardClick}">
          ${mediaHtml}
          ${!isAvail ? `<span class="pos-dish-soldout-tag">Tugagan</span>` : ''}
          <div class="pos-dish-body">
            <div>
              <div class="pos-dish-title" title="${dName}" style="${!isAvail ? 'color: var(--text-muted);' : ''}">${dName}</div>
              <div class="pos-dish-price">${escapeHtml(formatPrice(dish.price))}</div>
            </div>
            <div class="pos-dish-footer">
              ${!isAvail ? `
                <div class="pos-dish-qty-bar unavailable">Tugagan</div>
              ` : qty > 0 ? `
                <div class="pos-dish-qty-bar active">
                  <button type="button" class="pos-qty-dec-btn" onclick="event.stopPropagation(); posRemoveFromCart(${safeDishId})" title="Kamaytirish">−</button>
                  <span class="pos-qty-count">${qty} ta</span>
                  <span class="pos-qty-spacer"></span>
                </div>
              ` : `
                <div class="pos-dish-qty-bar empty">
                  <span class="pos-qty-zero">0 ta</span>
                </div>
              `}
            </div>
          </div>
        </div>
      `;
    }

    // Multi-portion grouped POS card (Variant 2: 1-click quick add buttons per portion)
    const safeTitle = escapeHtml(group.baseName);
    const totalGroupQty = group.variants.reduce((sum, v) => {
      const entry = state.posCart[v.id];
      return sum + (entry ? entry.qty : 0);
    }, 0);
    const allUnavailable = !group.hasAvailable;
    const cardClass = `pos-dish-card pos-grouped-card${totalGroupQty > 0 ? ' in-cart' : ''}${allUnavailable ? ' unavailable' : ''}`;
    const groupMediaHtml = renderDishMediaHtml(group.image_url, group.baseName, {
      imgClass: 'pos-dish-img',
      placeholderClass: 'pos-dish-placeholder',
      isUnavailable: allUnavailable
    });

    const variantBtnsHtml = group.variants.map(v => {
      const safeVarId = Number(v.id);
      const entry = state.posCart[safeVarId];
      const vQty = entry ? entry.qty : 0;
      const vAvail = v.is_available !== false;
      const vShort = escapeHtml(v.shortLabel || v.label);
      const vPriceStr = formatCompactNumber(v.price);
      const vTitle = escapeHtml(`${group.baseName} (${v.label}) — ${formatPrice(v.price)}`);
      const btnCls = `pos-variant-btn${vQty > 0 ? ' in-cart' : ''}${!vAvail ? ' is-disabled' : ''}`;

      return `
        <button
          type="button"
          class="${btnCls}"
          id="pos-var-btn-${safeVarId}"
          ${!vAvail ? 'disabled' : `onclick="posAddToCart(${safeVarId})"`}
          title="${vAvail ? vTitle : `${vTitle} (Tugagan)`}"
        >
          <span class="pos-variant-btn-text">
            <span class="pos-variant-label">${vShort}</span>
            <span class="pos-variant-sep">•</span>
            <span class="pos-variant-price">${vPriceStr}</span>
          </span>
          ${vQty > 0 ? `<span class="pos-variant-qty-badge" aria-label="${vQty} ta">${vQty}</span>` : ''}
        </button>
      `;
    }).join('');

    return `
      <div class="${cardClass}" data-group-key="${escapeHtml(group.groupKey)}">
        <div class="pos-dish-img-box">
          ${groupMediaHtml}
          ${catLabel ? `<span class="pos-dish-cat-pill">${catLabel}</span>` : ''}
          ${allUnavailable ? `<span class="pos-dish-soldout-tag">Tugagan</span>` : (totalGroupQty > 0 ? `<span class="pos-group-total-badge">${totalGroupQty} ta</span>` : '')}
        </div>
        <div class="pos-dish-body">
          <div class="pos-grouped-header">
            <div class="pos-dish-title pos-grouped-title" title="${safeTitle}" style="${allUnavailable ? 'color: var(--text-muted);' : ''}">${safeTitle}</div>
            <div class="pos-grouped-meta">${catLabel ? `${catLabel} • ` : ''}${group.variants.length} xil</div>
          </div>
          <div class="pos-variant-btn-list">
            ${variantBtnsHtml}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function posAddToCart(dishKey) {
  const key = String(dishKey);
  if (state.posCart[key]) {
    if (!state.posCart[key].isCustom && state.posCart[key].dish && state.posCart[key].dish.is_available === false) {
      showToast("Bu taom hozirda tugagan!", "warning");
      return;
    }
    state.posCart[key].qty += 1;
    renderPosMenuGrid();
    updatePosCartUI();
    return;
  }
  const dish = (state.menuItems || []).find(d => String(d.id) === key);
  if (!dish) return;
  if (dish.is_available === false) {
    showToast("Bu taom hozirda tugagan!", "warning");
    return;
  }
  state.posCart[key] = { dish, qty: 1, isCustom: false };
  renderPosMenuGrid();
  updatePosCartUI();
}

function posRemoveFromCart(dishKey) {
  const key = String(dishKey);
  if (state.posCart[key]) {
    state.posCart[key].qty -= 1;
    if (state.posCart[key].qty <= 0) {
      delete state.posCart[key];
    }
  }
  renderPosMenuGrid();
  updatePosCartUI();
}

function posDeleteItem(dishKey) {
  const key = String(dishKey);
  delete state.posCart[key];
  renderPosMenuGrid();
  updatePosCartUI();
}

async function clearPosCart() {
  if (Object.keys(state.posCart).length === 0) return;
  const ok = await showConfirmModal("Savatni tozalashni xohlaysizmi?");
  if (!ok) return;
  state.posCart = {};
  renderPosMenuGrid();
  updatePosCartUI();
}

function getPosItemPrice(entry) {
  if (!entry) return 0;
  if (entry.customPrice !== undefined && entry.customPrice !== null && !isNaN(entry.customPrice)) {
    return Math.max(0, Number(entry.customPrice));
  }
  return Number(entry.dish?.price || 0);
}

function updatePosCartUI() {
  const itemsContainer = document.getElementById('pos-cart-items');
  const badgeEl = document.getElementById('pos-cart-badge');
  const qtyEl = document.getElementById('pos-summary-qty');
  const totalEl = document.getElementById('pos-summary-total');
  const checkoutBtn = document.getElementById('pos-checkout-btn');

  const cartEntries = Object.values(state.posCart);
  let totalQty = 0;
  let totalPrice = 0;

  cartEntries.forEach(item => {
    totalQty += item.qty;
    totalPrice += getPosItemPrice(item) * item.qty;
  });

  if (badgeEl) badgeEl.textContent = totalQty;
  if (qtyEl) qtyEl.textContent = `${totalQty} ta`;
  if (totalEl) totalEl.textContent = formatPrice(totalPrice);
  if (checkoutBtn) checkoutBtn.disabled = (totalQty === 0);

  if (!itemsContainer) return;

  if (cartEntries.length === 0) {
    itemsContainer.innerHTML = `
      <div class="pos-cart-empty">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="opacity: 0.35;"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
        <p>Savat bo'sh.<br>Menyudan taomlarni qo'shing.</p>
      </div>
    `;
    return;
  }

  itemsContainer.innerHTML = Object.entries(state.posCart).map(([entryKey, entry]) => {
    const d = entry.dish;
    const unitPrice = getPosItemPrice(entry);
    const origPrice = Number(d.price || 0);
    const isEdited = unitPrice !== origPrice;
    const subtotal = unitPrice * entry.qty;
    const dName = escapeHtml(entry.isCustom ? d.name : getDishName(d));
    const safeKey = escapeHtml(entryKey);

    return `
      <div class="pos-cart-item${entry.isCustom ? ' custom-built' : ''}">
        <div class="pos-cart-item-header">
          <span class="pos-cart-item-name">${entry.isCustom ? '<span class="pos-custom-badge">Yig\'ma</span> ' : ''}${dName}</span>
          <button type="button" class="pos-cart-item-del" onclick="posDeleteItem('${safeKey}')" title="O'chirish">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div class="pos-cart-item-bottom">
          <div class="pos-stepper" style="width: 95px; height: 28px;">
            <button type="button" class="pos-stepper-btn" onclick="posRemoveFromCart('${safeKey}')" style="width: 26px; height: 24px; font-size: 14px;">−</button>
            <span class="pos-stepper-val" style="font-size: 13px;">${entry.qty}</span>
            <button type="button" class="pos-stepper-btn" onclick="posAddToCart('${safeKey}')" style="width: 26px; height: 24px; font-size: 14px;">+</button>
          </div>
          <div style="text-align: right;">
            <div class="pos-cart-item-subtotal">${escapeHtml(formatPrice(subtotal))}</div>
            <div class="pos-cart-item-price">${isEdited ? `<s style="opacity: 0.6; margin-right: 4px;">${origPrice.toLocaleString()}</s>` : ''}${escapeHtml(formatPrice(unitPrice))} / dona</div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function updatePosCheckoutSummary() {
  const entries = Object.values(state.posCart);
  let totalQty = 0;
  let totalPrice = 0;
  entries.forEach(e => {
    totalQty += e.qty;
    totalPrice += getPosItemPrice(e) * e.qty;
  });

  const sumItems = document.getElementById('pos-modal-summary-items');
  const sumTotal = document.getElementById('pos-modal-summary-total');
  if (sumItems) sumItems.textContent = `${totalQty} ta`;
  if (sumTotal) sumTotal.textContent = formatPrice(totalPrice);
}

function renderPosCheckoutPriceEditor() {
  const container = document.getElementById('pos-checkout-price-list');
  if (!container) return;
  const entries = Object.entries(state.posCart);

  container.innerHTML = entries.map(([entryKey, entry], idx) => {
    const d = entry.dish;
    const dName = escapeHtml(entry.isCustom ? d.name : getDishName(d));
    const safeKey = escapeHtml(entryKey);
    const origPrice = Number(d.price || 0);
    const unitPrice = getPosItemPrice(entry);
    const subtotal = unitPrice * entry.qty;
    const isEdited = unitPrice !== origPrice;

    return `
      <div class="pos-price-edit-row${isEdited ? ' edited' : ''}" id="pos-price-row-${safeKey}">
        <div class="pos-price-edit-info">
          <div class="pos-price-edit-name">${idx + 1}. ${dName} <span class="pos-price-edit-qty">×${entry.qty}</span></div>
          <div class="pos-price-edit-meta">
            <span id="pos-edit-orig-${safeKey}" class="pos-price-orig-badge" style="display: ${isEdited ? 'inline-flex' : 'none'};">
              Asl: <s>${origPrice.toLocaleString()}</s>
            </span>
            <span id="pos-edit-sub-${safeKey}" class="pos-price-edit-sub">= ${escapeHtml(formatPrice(subtotal))}</span>
          </div>
        </div>
        <div class="pos-price-edit-controls">
          <input
            type="number"
            min="0"
            step="500"
            inputmode="numeric"
            class="pos-price-edit-input"
            id="pos-price-input-${safeKey}"
            value="${unitPrice}"
            onfocus="this.select()"
            oninput="updatePosItemPrice('${safeKey}', this.value)"
            onblur="finalizePosItemPrice('${safeKey}', this)"
            onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur();}"
          >
          <span class="pos-price-edit-unit">so'm</span>
          <button
            type="button"
            class="pos-price-reset-btn"
            id="pos-price-reset-${safeKey}"
            style="visibility: ${isEdited ? 'visible' : 'hidden'};"
            onclick="resetPosItemPrice('${safeKey}')"
            title="Asl narxga qaytarish (${origPrice.toLocaleString()} so'm)"
          >↺</button>
        </div>
      </div>
    `;
  }).join('');
}

function updatePosItemPrice(dishKey, rawVal) {
  const key = String(dishKey);
  const entry = state.posCart[key];
  if (!entry) return;
  const cleaned = String(rawVal ?? '').replace(/[^\d]/g, '');
  const parsed = cleaned === '' ? 0 : Math.max(0, parseInt(cleaned, 10));
  entry.customPrice = parsed;

  const origPrice = Number(entry.dish.price || 0);
  const isEdited = parsed !== origPrice;
  const rowEl = document.getElementById(`pos-price-row-${key}`);
  const origEl = document.getElementById(`pos-edit-orig-${key}`);
  const subEl = document.getElementById(`pos-edit-sub-${key}`);
  const resetBtn = document.getElementById(`pos-price-reset-${key}`);

  if (rowEl) rowEl.classList.toggle('edited', isEdited);
  if (origEl) origEl.style.display = isEdited ? 'inline-flex' : 'none';
  if (subEl) subEl.textContent = `= ${formatPrice(parsed * entry.qty)}`;
  if (resetBtn) resetBtn.style.visibility = isEdited ? 'visible' : 'hidden';

  updatePosCheckoutSummary();
  updatePosCartUI();
}

function finalizePosItemPrice(dishKey, inputEl) {
  const key = String(dishKey);
  const entry = state.posCart[key];
  if (!entry || !inputEl) return;
  if (String(inputEl.value).trim() === '') {
    const origPrice = Number(entry.dish.price || 0);
    delete entry.customPrice;
    inputEl.value = origPrice;
    updatePosItemPrice(key, origPrice);
  }
}

function resetPosItemPrice(dishKey) {
  const key = String(dishKey);
  const entry = state.posCart[key];
  if (!entry) return;
  const origPrice = Number(entry.dish.price || 0);
  delete entry.customPrice;
  const inputEl = document.getElementById(`pos-price-input-${key}`);
  if (inputEl) inputEl.value = origPrice;
  updatePosItemPrice(key, origPrice);
}

function openPosCheckoutModal() {
  const entries = Object.values(state.posCart);
  if (entries.length === 0) {
    showToast("Savat bo'sh!", "error");
    return;
  }

  renderPosCheckoutPriceEditor();
  updatePosCheckoutSummary();

  const modal = document.getElementById('pos-checkout-modal');
  if (modal) modal.classList.add('active');
  setTimeout(() => {
    const phoneInput = document.getElementById('pos-cust-phone');
    if (phoneInput) phoneInput.focus();
  }, 100);
}

let _posPhoneSearchTimer = null;
let _posCustomerMatches = [];

function hidePosCustomerDropdown() {
  const dd = document.getElementById('pos-customer-suggestions');
  if (dd) {
    dd.style.display = 'none';
    dd.innerHTML = '';
  }
}

function handlePosPhoneSearch(rawVal) {
  const digits = String(rawVal || '').replace(/\D/g, '');
  if (_posPhoneSearchTimer) {
    clearTimeout(_posPhoneSearchTimer);
    _posPhoneSearchTimer = null;
  }
  if (digits.length < 3) {
    _posCustomerMatches = [];
    hidePosCustomerDropdown();
    return;
  }
  _posPhoneSearchTimer = setTimeout(async () => {
    try {
      const res = await apiFetch(`/api/admin/customers/search?q=${encodeURIComponent(rawVal)}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.customers) && data.customers.length > 0) {
        _posCustomerMatches = data.customers;
        renderPosCustomerDropdown(data.customers);
      } else {
        _posCustomerMatches = [];
        hidePosCustomerDropdown();
      }
    } catch (err) {
      if (err && err.isUnauthorized) return;
      hidePosCustomerDropdown();
    }
  }, 180);
}

function renderPosCustomerDropdown(customers) {
  const dd = document.getElementById('pos-customer-suggestions');
  if (!dd) return;
  if (!customers || customers.length === 0) {
    hidePosCustomerDropdown();
    return;
  }

  dd.innerHTML = customers.map((c, idx) => {
    const safeName = escapeHtml(c.customer_name || 'Doimiy mijoz');
    const safePhone = escapeHtml(c.phone || '');
    const safeAddr = escapeHtml(c.address || '');
    const ordersCount = Number(c.orders_count || 0);
    return `
      <button type="button" class="pos-customer-option" onmousedown="event.preventDefault(); selectPosCustomer(${idx})">
        <div class="pos-cust-opt-top">
          <span class="pos-cust-opt-name">${safeName}</span>
          <span class="pos-cust-opt-count">${ordersCount} ta zakas</span>
        </div>
        <div class="pos-cust-opt-phone">${safePhone}</div>
        ${safeAddr ? `<div class="pos-cust-opt-addr">${safeAddr}</div>` : ''}
      </button>
    `;
  }).join('');
  dd.style.display = 'flex';
}

function selectPosCustomer(idx) {
  const customer = _posCustomerMatches[idx];
  if (!customer) return;
  const phoneEl = document.getElementById('pos-cust-phone');
  const nameEl = document.getElementById('pos-cust-name');
  const addrEl = document.getElementById('pos-cust-address');

  if (phoneEl && customer.phone) phoneEl.value = customer.phone;
  if (nameEl && customer.customer_name) nameEl.value = customer.customer_name;
  if (addrEl && customer.address) addrEl.value = customer.address;

  hidePosCustomerDropdown();
  showToast("Doimiy mijoz ma'lumotlari to'ldirildi", "success");
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.pos-phone-autocomplete-wrap')) {
    hidePosCustomerDropdown();
  }
});

function closePosCheckoutModal() {
  hidePosCustomerDropdown();
  const modal = document.getElementById('pos-checkout-modal');
  if (modal) modal.classList.remove('active');
}

function setPosOrderType(type) {
  state.posOrderType = type;
  const btnDel = document.getElementById('pos-type-delivery');
  const btnPick = document.getElementById('pos-type-pickup');
  const addrGroup = document.getElementById('pos-address-group');
  if (btnDel) btnDel.classList.toggle('active', type === 'Yetkazib berish');
  if (btnPick) btnPick.classList.toggle('active', type !== 'Yetkazib berish');
  if (addrGroup) addrGroup.style.display = (type === 'Yetkazib berish') ? 'block' : 'none';
}

function setPosPaymentMethod(method) {
  state.posPaymentMethod = method;
  const btnCash = document.getElementById('pos-pay-cash');
  const btnCard = document.getElementById('pos-pay-card');
  if (btnCash) btnCash.classList.toggle('active', method === 'Naqd');
  if (btnCard) btnCard.classList.toggle('active', method === 'Karta');
}

async function submitPosOrder(e) {
  e.preventDefault();
  const phone = (document.getElementById('pos-cust-phone')?.value || '').trim();
  const customer_name = (document.getElementById('pos-cust-name')?.value || '').trim();
  const address = (document.getElementById('pos-cust-address')?.value || '').trim();
  const comment = (document.getElementById('pos-order-comment')?.value || '').trim();

  if (!phone) {
    showToast("Mijoz telefon raqamini kiriting!", "error");
    return;
  }

  const itemsPayload = Object.values(state.posCart).map(item => ({
    id: item.isCustom ? 0 : item.dish.id,
    name: item.dish.name,
    price: getPosItemPrice(item),
    qty: item.qty,
    is_custom: Boolean(item.isCustom)
  }));

  const btn = document.getElementById('pos-submit-order-btn');
  const origBtnText = btn ? btn.innerHTML : '';
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<svg class="spin-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg><span>Saqlanmoqda...</span>`;
  }

  try {
    const res = await apiFetch('/api/admin/pos/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone,
        customer_name,
        order_type: state.posOrderType,
        address: state.posOrderType === 'Yetkazib berish' ? address : 'Olib ketish / Zalda',
        payment_method: state.posPaymentMethod,
        comment,
        items: itemsPayload
      })
    });

    let data;
    try {
      data = await res.json();
    } catch (parseErr) {
      console.error("POS order non-JSON response:", res.status, parseErr);
      showToast(`Server xatosi (${res.status})! Iltimos qaytadan urinib ko'ring.`, "error");
      return;
    }

    if (res.ok && data.success && data.order) {
      showToast("Buyurtma muvaffaqiyatli saqlandi!", "success");
      closePosCheckoutModal();

      // Clear pos inputs
      if (document.getElementById('pos-cust-phone')) document.getElementById('pos-cust-phone').value = '';
      if (document.getElementById('pos-cust-name')) document.getElementById('pos-cust-name').value = '';
      if (document.getElementById('pos-cust-address')) document.getElementById('pos-cust-address').value = '';
      if (document.getElementById('pos-order-comment')) document.getElementById('pos-order-comment').value = '';
      state.posCart = {};
      renderPosMenuGrid();
      updatePosCartUI();

      // Open receipt modal directly for printing
      openPrintReceiptModal(data.order);
      // Refresh background orders
      fetchOrders(false);
    } else {
      showToast(data.error || `Xatolik yuz berdi (${res.status})`, "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("POS order submit error:", err);
    showToast("Server bilan aloqa xatosi!", "error");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = origBtnText;
    }
  }
}

function getReceiptDensityClass(itemsCount) {
  if (itemsCount >= 18) return 'thermal-ultra-compact';
  if (itemsCount >= 10) return 'thermal-compact';
  return '';
}

function getSafeReceiptFont() {
  return 'bosma';
}

function openPrintReceiptModal(order) {
  state.currentReceiptOrder = order;
  const modal = document.getElementById('print-receipt-modal-overlay');
  const preview = document.getElementById('receipt-preview-content');
  if (!modal || !preview) return;

  const curFont = getSafeReceiptFont();
  state.receiptFont = curFont;

  const densityClass = getReceiptDensityClass((order.items || []).length);
  const kitchenHtml = generateKitchenTicketHtml(order);
  const customerHtml = generateCustomerReceiptHtml(order);

  preview.innerHTML = `
    <div style="display: flex; flex-direction: column; align-items: center; gap: 16px;">
      <div>
        <div style="display: flex; align-items: center; justify-content: center; gap: 6px; color: #86EFAC; font-size: 12px; font-weight: 700; margin-bottom: 6px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>
          <span>OSHXONA CHEKI (1-NUSXA)</span>
        </div>
        <div class="thermal-paper-slip font-${curFont} ${densityClass}">
          ${kitchenHtml}
        </div>
      </div>
      <div>
        <div style="display: flex; align-items: center; justify-content: center; gap: 6px; color: #10B981; font-size: 12px; font-weight: 700; margin-bottom: 6px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="12" y2="15"/></svg>
          <span>MIJOZ CHEKI (2-NUSXA)</span>
        </div>
        <div class="thermal-paper-slip font-${curFont} ${densityClass}">
          ${customerHtml}
        </div>
      </div>
    </div>
  `;

  const bosmaBtn = document.getElementById('rf-btn-bosma');
  if (bosmaBtn) bosmaBtn.classList.add('active');

  modal.classList.add('active');
}

function setReceiptFontStyle() {
  state.receiptFont = 'bosma';
  const bosmaBtn = document.getElementById('rf-btn-bosma');
  if (bosmaBtn) bosmaBtn.classList.add('active');
  document.querySelectorAll('.thermal-paper-slip').forEach(slip => {
    slip.classList.remove('font-hand', 'font-mono');
    slip.classList.add('font-bosma');
  });
}

function closePrintReceiptModal() {
  const modal = document.getElementById('print-receipt-modal-overlay');
  if (modal) modal.classList.remove('active');
}

function generateKitchenTicketHtml(order) {
  const items = order.items || [];
  let totalDishes = 0;
  items.forEach(it => { totalDishes += (Number(it.quantity) || 1); });

  return `
    <div class="thermal-header-row">
      <span class="thermal-slip-title">OSHXONA CHEKI</span>
      <span class="thermal-order-num">#${escapeHtml(order.daily_id || order.id)}</span>
    </div>
    <div class="thermal-divider-double"></div>
    <div class="thermal-meta">
      <div><b>${escapeHtml(order.date_str)} ${escapeHtml(order.time_str)}</b> | ${escapeHtml(order.order_type || 'Yetkazib berish')}</div>
      <div><b>Mijoz:</b> ${escapeHtml(order.customer_name || 'Mijoz')} (${escapeHtml(order.phone || '—')})</div>
      ${order.address ? `<div class="thermal-addr"><b>Manzil:</b> ${escapeHtml(order.address)}</div>` : ''}
    </div>
    <div class="thermal-divider"></div>
    <div class="thermal-col-head">
      <span>TAOM NOMI</span>
      <span>SONI</span>
    </div>
    <div class="thermal-items-list">
      ${items.map((it, idx) => `
        <div class="thermal-item-row kitchen-row">
          <span class="thermal-item-name">${idx + 1}. ${escapeHtml(it.name)}</span>
          <span class="thermal-qty-badge">x${escapeHtml(it.quantity)}</span>
        </div>
      `).join('')}
    </div>
    <div class="thermal-divider"></div>
    <div class="thermal-total-row">
      <span>JAMI TAOMLAR:</span>
      <span>${totalDishes} ta</span>
    </div>
    ${order.comment ? `
      <div class="thermal-comment-box">IZOH: ${escapeHtml(order.comment)}</div>
    ` : ''}
    <div class="thermal-footer-note">*** TAYYORLASH UCHUN ***</div>
  `;
}

function generateCustomerReceiptHtml(order) {
  const items = order.items || [];
  let totalDishes = 0;
  items.forEach(it => { totalDishes += (Number(it.quantity) || 1); });

  return `
    <div class="thermal-header-row">
      <span class="thermal-slip-title">${escapeHtml(order.restaurant_name || 'CITY MILLIY TAOMLAR')}</span>
      <span class="thermal-order-num">#${escapeHtml(order.daily_id || order.id)}</span>
    </div>
    ${order.restaurant_phone ? `<div class="thermal-slip-sub">Tel: ${escapeHtml(order.restaurant_phone)}</div>` : ''}
    <div class="thermal-divider-double"></div>
    <div class="thermal-meta">
      <div><b>${escapeHtml(order.date_str)} ${escapeHtml(order.time_str)}</b> | ${escapeHtml(order.order_type || 'Yetkazib berish')} | <b>${escapeHtml(order.payment_method || 'Naqd')}</b></div>
      <div><b>Mijoz:</b> ${escapeHtml(order.customer_name || 'Mijoz')} (${escapeHtml(order.phone || '—')})</div>
      ${order.address ? `<div class="thermal-addr"><b>Manzil:</b> ${escapeHtml(order.address)}</div>` : ''}
    </div>
    <div class="thermal-divider"></div>
    <div class="thermal-col-head customer-cols">
      <span class="col-name">TAOM</span>
      <span class="col-qty">SONI</span>
      <span class="col-sum">SUMMA</span>
    </div>
    <div class="thermal-items-list">
      ${items.map((it, idx) => {
        const sub = (Number(it.price) || 0) * (Number(it.quantity) || 1);
        return `
          <div class="thermal-item-row customer-row">
            <span class="thermal-item-name">${idx + 1}. ${escapeHtml(it.name)}</span>
            <span class="thermal-item-qty">${escapeHtml(it.quantity)}x</span>
            <span class="thermal-item-sum">${sub.toLocaleString()}</span>
          </div>
        `;
      }).join('')}
    </div>
    <div class="thermal-divider"></div>
    <div class="thermal-grand-total">
      <span>JAMI (${totalDishes} ta):</span>
      <span>${Number(order.total_amount || 0).toLocaleString()} so'm</span>
    </div>
    <div class="thermal-footer-note">Xaridingiz uchun rahmat! Yoqimli ishtaha!</div>
  `;
}

function printThermalReceipt(which = 'both') {
  if (!state.currentReceiptOrder) {
    showToast("Chek ma'lumotlari topilmadi", "error");
    return;
  }
  const order = state.currentReceiptOrder;
  const printArea = document.getElementById('thermal-receipt-print-area');
  if (!printArea) return;

  const curFont = getSafeReceiptFont();
  const densityClass = getReceiptDensityClass((order.items || []).length);
  const kitchenHtml = generateKitchenTicketHtml(order);
  const customerHtml = generateCustomerReceiptHtml(order);

  let printContent = '';
  if (which === 'both') {
    printContent = `
      <div class="thermal-paper-slip font-${curFont} ${densityClass}" style="box-shadow: none; margin: 0 auto 4px; width: 100%;">${kitchenHtml}</div>
      <div class="thermal-cut-mark">- - - - - - - - - - - - - - - - - -</div>
      <div class="receipt-page-break"></div>
      <div class="thermal-paper-slip font-${curFont} ${densityClass}" style="box-shadow: none; margin: 0 auto; width: 100%;">${customerHtml}</div>
    `;
  } else if (which === 'kitchen') {
    printContent = `<div class="thermal-paper-slip font-${curFont} ${densityClass}" style="box-shadow: none; margin: 0 auto; width: 100%;">${kitchenHtml}</div>`;
  } else if (which === 'customer') {
    printContent = `<div class="thermal-paper-slip font-${curFont} ${densityClass}" style="box-shadow: none; margin: 0 auto; width: 100%;">${customerHtml}</div>`;
  }

  printArea.innerHTML = printContent;

  setTimeout(() => {
    window.print();
  }, 150);
}

async function printOrderReceipt(orderId) {
  try {
    showToast("Chek tayyorlanmoqda...", "info");
    const res = await apiFetch(`/api/admin/orders/${orderId}/receipt`);
    const data = await res.json();
    if (data.success && data.order) {
      openPrintReceiptModal(data.order);
    } else {
      showToast(data.error || "Chekni yuklab bo'lmadi", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    console.error("Print order error:", err);
    showToast("Server xatosi!", "error");
  }
}

function printSelectedOrderReceipt() {
  if (!state.selectedOrder) return;
  printOrderReceipt(state.selectedOrder.id);
}

// ==========================================================================
// SHARE ORDER TO TELEGRAM (TAXI / COURIER)
// ==========================================================================

function shareOrderToTelegram(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;

  const restName = (state.tenant && state.tenant.name) || 'City Milliy Taomlar';
  const orderNum = order.daily_id || order.id;

  // Dishes list
  const itemsText = (order.items && order.items.length > 0)
    ? order.items.map(i => {
        const matched = state.menuItems.find(m => m.id === i.menu_item_id || m.name === i.name);
        const dishName = matched ? getDishName(matched) : i.name;
        return `  • ${dishName} — ${i.quantity} dona (${formatPrice(i.price * i.quantity)})`;
      }).join('\n')
    : '  • Taomlar ko\'rsatilmagan';

  // Payment text
  let paymentText = '';
  if (order.payment_method === 'Karta') {
    paymentText = "Karta (Oldindan to'langan)";
  } else if (order.payment_method === 'Qarz') {
    paymentText = "Nasiya / Qarz";
  } else {
    paymentText = `Naqd (${formatPrice(order.total_amount)} mijozdan olinadi)`;
  }

  // Location / coordinates
  let locationLine = '';
  let mapUrl = '';
  if (order.latitude && order.longitude && Number(order.latitude) !== 0 && Number(order.longitude) !== 0) {
    mapUrl = `https://maps.google.com/?q=${order.latitude},${order.longitude}`;
    locationLine = `\nLokatsiya (Xarita):\n${mapUrl}`;
  }

  const promoLine = order.promocode ? `\nPromokod: ${order.promocode}` : '';
  const customerPhone = order.user_phone || 'Kiritilmagan';
  const addressVal = order.address ? order.address : 'Ko\'rsatilmagan';
  const timeVal = `${order.created_time || ''} (${order.created_date || 'Bugun'})`;

  const shareText = 
`BUYURTMA #${orderNum} (${restName})
------------------
Mijoz: ${customerPhone}
Manzil: ${addressVal}${locationLine}
To'lov: ${paymentText}${promoLine}

Buyurtma tarkibi:
${itemsText}

Jami summa: ${formatPrice(order.total_amount)}
Vaqt: ${timeVal}
------------------
Taksi / Kuryer uchun yetkazib berish ma'lumoti`;

  // Copy to clipboard
  if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareText).catch(() => {});
  }

  // Open Telegram share dialog
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(mapUrl || '')}&text=${encodeURIComponent(shareText)}`;
  window.open(telegramUrl, '_blank');
  showToast("Telegram ulashish oynasi ochildi!", "success");
}

function shareSelectedOrderToTelegram() {
  if (!state.selectedOrder) return;
  shareOrderToTelegram(state.selectedOrder.id);
}

// ==========================================================================
// COURIER DISPATCH MODAL ("Kuryerga") + TELEGRAM BOT & FALLBACK SHARE
// ==========================================================================

let courierModalState = {
  orderId: null,
  couriers: [],
  defaultGroupChatId: '',
  selectedTarget: 'manual' // 'courier:<id>' | 'env_group' | 'manual'
};

function parseOrderAddressDetails(order) {
  const raw = String((order && order.address) || '').trim();
  let customerName = '';
  let cleanAddress = raw;

  if (raw.includes('|')) {
    const parts = raw.split('|').map(p => p.trim()).filter(Boolean);
    const addrPieces = [];
    parts.forEach(part => {
      const low = part.toLowerCase();
      if (low.startsWith('mijoz:')) {
        const val = part.slice(part.indexOf(':') + 1).trim();
        if (val && val.toLowerCase() !== 'mijoz') customerName = val;
      } else if (part.startsWith('[') && part.endsWith(']')) {
        // order type tag
      } else if (low.startsWith('izoh:')) {
        // comment tag
      } else {
        addrPieces.push(part);
      }
    });
    cleanAddress = addrPieces.join(', ') || raw;
  }

  return {
    customerName: customerName || 'Mijoz',
    cleanAddress: cleanAddress || "Ko'rsatilmagan"
  };
}

function buildYandexMapLink(order, cleanAddress) {
  const lat = Number(order.latitude);
  const lon = Number(order.longitude);
  if (order.latitude && order.longitude && Number.isFinite(lat) && Number.isFinite(lon) && (lat !== 0 || lon !== 0)) {
    return `https://yandex.uz/maps/?pt=${encodeURIComponent(lon)},${encodeURIComponent(lat)}&z=16&l=map`;
  }
  if (cleanAddress && cleanAddress !== "Ko'rsatilmagan" && !cleanAddress.toLowerCase().includes('olib ketish')) {
    return `https://yandex.uz/maps/?text=${encodeURIComponent(cleanAddress)}`;
  }
  return '';
}

function buildCourierTelegramMessage(order) {
  const restName = (state.tenant && state.tenant.name) || 'City Milliy Taomlar';
  const orderNum = order.daily_id || order.id;
  const { customerName, cleanAddress } = parseOrderAddressDetails(order);
  const phone = order.user_phone || 'Kiritilmagan';
  const yandexUrl = buildYandexMapLink(order, cleanAddress);

  const itemsText = (order.items && order.items.length > 0)
    ? order.items.map(i => {
        const matched = state.menuItems.find(m => m.id === i.menu_item_id || m.name === i.name);
        const dishName = matched ? getDishName(matched) : i.name;
        return `- ${dishName} x${i.quantity} (${formatPrice(i.price * i.quantity)})`;
      }).join('\n')
    : "- Taomlar ko'rsatilmagan";

  const paymentText = order.payment_method === 'Karta'
    ? "Karta (To'langan)"
    : `Naqd (${formatPrice(order.total_amount)} olinadi)`;

  const mapLine = yandexUrl ? `\nYandex xarita: ${yandexUrl}` : '';

  return (
`YETKAZIB BERISH #${orderNum} (${restName})
------------------------
Mijoz: ${customerName}
Telefon: ${phone}
Manzil: ${cleanAddress}${mapLine}

Taomlar:
${itemsText}

Jami summa: ${formatPrice(order.total_amount)}
To'lov turi: ${paymentText}`
  );
}

async function fetchCouriersList() {
  try {
    const res = await apiFetch('/api/admin/couriers');
    const data = await res.json();
    if (data.success) {
      courierModalState.couriers = data.couriers || [];
      courierModalState.defaultGroupChatId = data.default_group_chat_id || '';
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    courierModalState.couriers = [];
  }
}

async function openCourierModal(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;

  courierModalState.orderId = orderId;
  const titleEl = document.getElementById('courier-modal-title');
  const previewEl = document.getElementById('courier-message-preview');
  const inlineBox = document.getElementById('courier-add-inline');

  if (titleEl) titleEl.textContent = `Kuryerga yuborish — #${order.daily_id || order.id}`;
  if (previewEl) previewEl.value = buildCourierTelegramMessage(order);
  if (inlineBox) inlineBox.style.display = 'none';

  await fetchCouriersList();

  if (courierModalState.couriers.length > 0) {
    courierModalState.selectedTarget = `courier:${courierModalState.couriers[0].id}`;
  } else if (courierModalState.defaultGroupChatId) {
    courierModalState.selectedTarget = 'env_group';
  } else {
    courierModalState.selectedTarget = 'manual';
  }

  renderCourierOptions();
  const modal = document.getElementById('courier-dispatch-modal');
  if (modal) modal.classList.add('active');
}

function closeCourierModal() {
  const modal = document.getElementById('courier-dispatch-modal');
  if (modal) modal.classList.remove('active');
  courierModalState.orderId = null;
}

function selectCourierOption(targetKey) {
  courierModalState.selectedTarget = targetKey;
  renderCourierOptions();
}

function renderCourierOptions() {
  const listEl = document.getElementById('courier-select-list');
  if (!listEl) return;

  const options = [];
  courierModalState.couriers.forEach(c => {
    const key = `courier:${c.id}`;
    const subParts = [];
    if (c.phone) subParts.push(c.phone);
    subParts.push(c.telegram_chat_id ? `Telegram ID: ${c.telegram_chat_id}` : "Chat ID yo'q (nusxalash / ulashish)");
    options.push({
      key,
      name: c.name,
      sub: subParts.join(' • '),
      deletableId: c.id
    });
  });

  if (courierModalState.defaultGroupChatId) {
    options.push({
      key: 'env_group',
      name: 'Kuryerlar Telegram guruhi',
      sub: `Chat ID: ${courierModalState.defaultGroupChatId}`,
      deletableId: null
    });
  }

  options.push({
    key: 'manual',
    name: "Telegram orqali ulashish (nusxalash)",
    sub: "Xabar nusxalanadi va Telegram ulashish oynasi ochiladi",
    deletableId: null
  });

  listEl.innerHTML = options.map(opt => {
    const isSel = courierModalState.selectedTarget === opt.key;
    const safeKey = escapeHtml(opt.key);
    return `
      <div class="courier-option-card${isSel ? ' selected' : ''}" onclick="selectCourierOption('${safeKey}')">
        <div class="courier-option-left">
          <span class="courier-radio-dot"></span>
          <div>
            <div class="courier-option-name">${escapeHtml(opt.name)}</div>
            <div class="courier-option-sub">${escapeHtml(opt.sub)}</div>
          </div>
        </div>
        ${opt.deletableId ? `
          <button type="button" class="btn-card-secondary" style="padding: 4px 8px; color: #DC2626;" onclick="event.stopPropagation(); deleteCourierInline(${Number(opt.deletableId)})" title="O'chirish">×</button>
        ` : ''}
      </div>
    `;
  }).join('');
}

function toggleInlineAddCourier() {
  const box = document.getElementById('courier-add-inline');
  if (!box) return;
  const willShow = box.style.display === 'none';
  box.style.display = willShow ? 'flex' : 'none';
  if (willShow) {
    const nameEl = document.getElementById('new-courier-name');
    if (nameEl) nameEl.focus();
  }
}

async function saveNewCourierInline() {
  const name = (document.getElementById('new-courier-name')?.value || '').trim();
  const telegram_chat_id = (document.getElementById('new-courier-chat-id')?.value || '').trim();
  const phone = (document.getElementById('new-courier-phone')?.value || '').trim();

  if (!name) {
    showToast("Kuryer yoki guruh nomini kiriting!", "error");
    return;
  }

  try {
    const res = await apiFetch('/api/admin/couriers/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, telegram_chat_id })
    });
    const data = await res.json();
    if (data.success && data.courier) {
      showToast("Kuryer saqlandi!", "success");
      if (document.getElementById('new-courier-name')) document.getElementById('new-courier-name').value = '';
      if (document.getElementById('new-courier-chat-id')) document.getElementById('new-courier-chat-id').value = '';
      if (document.getElementById('new-courier-phone')) document.getElementById('new-courier-phone').value = '';
      toggleInlineAddCourier();
      await fetchCouriersList();
      courierModalState.selectedTarget = `courier:${data.courier.id}`;
      renderCourierOptions();
    } else {
      showToast(data.error || "Saqlashda xatolik", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server bilan aloqa xatosi", "error");
  }
}

async function deleteCourierInline(courierId) {
  const ok = await showConfirmModal("Ushbu kuryerni ro'yxatdan o'chirishni tasdiqlaysizmi?");
  if (!ok) return;
  try {
    const res = await apiFetch(`/api/admin/couriers/${courierId}/delete`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      await fetchCouriersList();
      if (courierModalState.selectedTarget === `courier:${courierId}`) {
        courierModalState.selectedTarget = courierModalState.couriers.length > 0
          ? `courier:${courierModalState.couriers[0].id}`
          : (courierModalState.defaultGroupChatId ? 'env_group' : 'manual');
      }
      renderCourierOptions();
      showToast("Kuryer o'chirildi", "success");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("O'chirishda xatolik", "error");
  }
}

async function confirmSendToCourier() {
  const orderId = courierModalState.orderId;
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;

  const message = (document.getElementById('courier-message-preview')?.value || '').trim() || buildCourierTelegramMessage(order);
  const btn = document.getElementById('btn-confirm-send-courier');
  if (btn) btn.disabled = true;

  const payload = { message };
  if (courierModalState.selectedTarget.startsWith('courier:')) {
    payload.courier_id = parseInt(courierModalState.selectedTarget.split(':')[1], 10);
  } else if (courierModalState.selectedTarget === 'env_group') {
    payload.use_default_group = true;
  }

  try {
    const res = await apiFetch(`/api/admin/orders/${orderId}/send_courier`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) {
      if (data.sent_via_bot) {
        showToast("Xabar Telegram bot orqali kuryerga yuborildi! Status: Yetkazilmoqda", "success");
      } else {
        if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(message).catch(() => {});
        }
        const { cleanAddress } = parseOrderAddressDetails(order);
        const yandexUrl = buildYandexMapLink(order, cleanAddress);
        const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(yandexUrl || '')}&text=${encodeURIComponent(message)}`;
        window.open(tgUrl, '_blank', 'noopener,noreferrer');
        showToast("Xabar nusxalandi va Telegram ulashish ochildi! Status: Yetkazilmoqda", "success");
      }
      closeCourierModal();
      fetchOrders(false);
    } else {
      showToast(data.error || "Yuborishda xatolik", "error");
    }
  } catch (err) {
    if (err && err.isUnauthorized) return;
    showToast("Server bilan aloqa xatosi", "error");
  } finally {
    if (btn) btn.disabled = false;
  }
}

// ==========================================================================
// CUSTOM GREEN DROPDOWN ENHANCEMENT (Replaces native OS blue <select>)
// ==========================================================================

let _customSelectGlobalBound = false;

function closeAllCustomSelects(exceptWrapper = null) {
  document.querySelectorAll('.custom-select-wrapper.open').forEach(w => {
    if (w !== exceptWrapper) {
      w.classList.remove('open', 'open-up');
      const trig = w.querySelector('.custom-select-trigger');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    }
  });
}

function refreshCustomSelect(selectEl) {
  if (!selectEl) return;
  let wrapper = selectEl.closest('.custom-select-wrapper');
  if (!wrapper) {
    enhanceCustomSelect(selectEl);
    wrapper = selectEl.closest('.custom-select-wrapper');
  }
  if (!wrapper) return;

  const labelEl = wrapper.querySelector('.custom-select-label');
  const menuEl = wrapper.querySelector('.custom-select-menu');
  if (!labelEl || !menuEl) return;

  const opts = Array.from(selectEl.options);
  const selectedOpt = opts.find(o => o.value === selectEl.value) || opts[0];
  labelEl.textContent = selectedOpt ? selectedOpt.textContent : 'Tanlang...';

  menuEl.innerHTML = '';
  opts.forEach(opt => {
    const isSel = opt.value === selectEl.value;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'custom-select-option' + (isSel ? ' selected' : '');
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', isSel ? 'true' : 'false');
    btn.dataset.value = opt.value;
    btn.innerHTML = `
      <span>${escapeHtml(opt.textContent)}</span>
      <svg class="custom-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
    `;
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      selectEl.value = opt.value;
      selectEl.dispatchEvent(new Event('change', { bubbles: true }));
      refreshCustomSelect(selectEl);
      closeAllCustomSelects();
    });
    menuEl.appendChild(btn);
  });
}

function enhanceCustomSelect(selectEl) {
  if (!selectEl || selectEl.dataset.customEnhanced === '1') return;
  selectEl.dataset.customEnhanced = '1';

  const wrapper = document.createElement('div');
  wrapper.className = 'custom-select-wrapper';
  selectEl.parentNode.insertBefore(wrapper, selectEl);
  wrapper.appendChild(selectEl);
  selectEl.style.display = 'none';

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'custom-select-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.innerHTML = `
    <span class="custom-select-label"></span>
    <svg class="custom-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
  `;

  const menu = document.createElement('div');
  menu.className = 'custom-select-menu';
  menu.setAttribute('role', 'listbox');

  wrapper.appendChild(trigger);
  wrapper.appendChild(menu);

  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const willOpen = !wrapper.classList.contains('open');
    closeAllCustomSelects(wrapper);
    if (willOpen) {
      refreshCustomSelect(selectEl);
      // Decide open direction so menu is never clipped inside modal
      const rect = trigger.getBoundingClientRect();
      const modalContainer = wrapper.closest('.modal-container');
      const bottomLimit = modalContainer ? modalContainer.getBoundingClientRect().bottom : window.innerHeight;
      const topLimit = modalContainer ? modalContainer.getBoundingClientRect().top : 0;
      const spaceBelow = bottomLimit - rect.bottom;
      const spaceAbove = rect.top - topLimit;
      wrapper.classList.toggle('open-up', spaceBelow < 165 && spaceAbove > spaceBelow);
      wrapper.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    } else {
      wrapper.classList.remove('open', 'open-up');
      trigger.setAttribute('aria-expanded', 'false');
    }
  });

  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllCustomSelects();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const opts = Array.from(selectEl.options);
      if (!opts.length) return;
      const idx = Math.max(0, opts.findIndex(o => o.value === selectEl.value));
      const next = e.key === 'ArrowDown' ? (idx + 1) % opts.length : (idx - 1 + opts.length) % opts.length;
      selectEl.value = opts[next].value;
      selectEl.dispatchEvent(new Event('change', { bubbles: true }));
      refreshCustomSelect(selectEl);
    }
  });

  selectEl.addEventListener('change', () => refreshCustomSelect(selectEl));
  refreshCustomSelect(selectEl);
}

function enhanceCustomSelects() {
  document.querySelectorAll('select.form-select').forEach(enhanceCustomSelect);
  if (!_customSelectGlobalBound) {
    _customSelectGlobalBound = true;
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.custom-select-wrapper')) {
        closeAllCustomSelects();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllCustomSelects();
    });
  }
}
