const iconPaths = {
  spark: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1V10Z"/>',
  chart: '<path d="M4 19V5"/><path d="M4 19h17"/><path d="m7 15 4-5 3 2 6-7"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  support: '<path d="M4 14v-3a8 8 0 0 1 16 0v3"/><path d="M4 14h3v6H6a2 2 0 0 1-2-2v-4Zm16 0h-3v6h1a2 2 0 0 0 2-2v-4Z"/><path d="M17 20c-1 1-2.5 1-5 1"/>',
  chat: '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8.3 8.3 0 0 1-3.2-.6L4 20l1.6-4.6a7.4 7.4 0 0 1-1.1-3.9A7.5 7.5 0 0 1 12 4h.5a7.5 7.5 0 0 1 7.5 7.5Z"/>',
  arrow: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7h.01"/>',
  bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/><path d="M12 8H7.5a2.5 2.5 0 1 1 2.3-3.5L12 8Zm0 0h4.5a2.5 2.5 0 1 0-2.3-3.5L12 8Z"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zm4 0h3m-3 3v4m-4 0h3m4-4v4"/>',
  ticket: '<path d="M4 5h16v4a3 3 0 0 0 0 6v4H4v-4a3 3 0 0 0 0-6V5Z"/><path d="M13 8v2m0 4v2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  bolt: '<path d="m13 2-3 9h7L9 22l3-9H5l8-11Z"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8m-8 4h6"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  edit: '<path d="m15 5 4 4"/><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-3 3 3 3m-6 0 3 3"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="m3 3 18 18"/><path d="M10.6 5.1A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a15 15 0 0 1-3 3.8M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.2 0 2.3-.2 3.3-.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 22a10 10 0 1 1 10-10c0 1.7-1.3 3-3 3h-1.7c-1.2 0-1.7 1.5-.8 2.4.7.7.8 1.9.2 2.7A6 6 0 0 1 12 22Z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  login: '<path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>',
  logout: '<path d="m14 17 5-5-5-5"/><path d="M19 12H9"/><path d="M12 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  wallet: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18"/><path d="M16 15h2"/>',
  cart: '<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M3 4h2l2.5 11h11l2-8H6"/>',
  star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m12 12 8-4.5M12 12v9m0-9L4 7.5M8 5.2l8 4.5"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
};

const icon = (name, className = '') => `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Object.prototype.hasOwnProperty.call(iconPaths, name) ? iconPaths[name] : iconPaths.spark}</svg>`;
const money = (value) => `${Number(value).toLocaleString('th-TH')}฿`;
const discordInviteUrl = 'https://discord.gg/p9X89ZgSgy';
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[character]));

let cartStorageError = false;

function readCartFromStorage() {
  try {
    const storedCart = localStorage.getItem('nexa-cart');
    if (!storedCart) return [];
    const parsedCart = JSON.parse(storedCart);
    if (!Array.isArray(parsedCart) || parsedCart.some((item) => (
      !item
      || typeof item.id !== 'string'
      || !item.id.trim()
      || !Number.isSafeInteger(Number(item.quantity))
      || Number(item.quantity) < 1
    ))) {
      throw new TypeError('Saved cart data has an invalid structure.');
    }
    return parsedCart;
  } catch (error) {
    cartStorageError = true;
    console.error('Could not restore the saved cart; starting with an empty cart.', error);
    return [];
  }
}

let categories = [
  { id: 'creator', title: 'Creator Essentials', subtitle: 'เครื่องมือสำหรับครีเอเตอร์', art: 'CREATOR PACK', icon: 'spark', color: '' },
  { id: 'design', title: 'Design Resources', subtitle: 'สินทรัพย์ดิจิทัลสำหรับงานออกแบบ', art: 'DESIGN COLLECTION', icon: 'palette', color: 'violet' },
  { id: 'learning', title: 'Learning Library', subtitle: 'ความรู้และเทมเพลตพร้อมใช้', art: 'LEARN & GROW', icon: 'book', color: 'amber' },
];

let products = [];
let memberCounts = null;
let productSoldCounts = null;
let storeOverview = null;
let storeOverviewRefreshTimer = null;
let storeOverviewRefreshInFlight = false;
let storeOverviewRefreshError = '';

const STORE_OVERVIEW_REFRESH_INTERVAL = 5 * 60 * 1000;

let currentFilter = 'all';
let currentStoreSort = 'default';
let productDetailId = '';
let productDetailQuantity = 1;
let cart = readCartFromStorage();
let checkoutRequestId = localStorage.getItem('nexa-checkout-request');
let activeTopupMethod = 'truemoney';
let promptPayAmount = 100;
let supabaseClient = null;
let currentUser = null;
let currentUserRole = 'customer';
let walletBalance = 0;
let accountMenuOpen = false;
let isStoreLoading = false;
let authInitialized = false;
let adminData = null;
let adminDataLoading = false;
let adminDataError = '';
let adminDataRequestId = 0;
let activeAdminSection = 'products';
let adminCategoryOrderSaving = false;
let adminWalletRecipientSearchTimer = null;
let adminWalletRecipientSearchRequestId = 0;
let overlayReturnFocus = null;
let purchaseCredentials = [];
let purchaseCredentialsLoading = false;
let purchaseCredentialsLoaded = false;
let purchaseCredentialsError = '';
let purchaseCredentialsRequestId = 0;
let customerOrders = [];
let customerOrdersLoading = false;
let customerOrdersLoaded = false;
let customerOrdersError = '';
let customerOrdersRequestId = 0;
let customerOrdersSearchTerm = '';
let customerOrderCredentials = [];
let customerOrderCredentialsError = '';
let walletHistory = [];
let walletHistoryLoading = false;
let walletHistoryLoaded = false;
let walletHistoryError = '';
let walletHistoryRequestId = 0;
let walletHistorySearchTerm = '';

const app = document.querySelector('#app');
const overlayRoot = document.querySelector('#overlay-root');

function route() {
  return (window.location.hash.replace(/^#\/?/, '').split(/[/?]/)[0] || 'home').toLowerCase();
}

function navLink(path, label, iconName, extraClass = '') {
  const active = route() === path ? ' aria-current="page"' : '';
  const className = extraClass ? `nav-link ${extraClass}` : 'nav-link';
  return `<a class="${className}" href="#/${path}"${active}>${icon(iconName)}<span>${label}</span></a>`;
}

function cartQuantity() {
  return cart.reduce((total, item) => total + (Number(item.quantity) || 0), 0);
}

function accountDisplayName() {
  return currentUser?.user_metadata?.display_name || currentUser?.email?.split('@')[0] || 'สมาชิก';
}

function accountRoleLabel() {
  return currentUserRole === 'admin' ? 'แอดมิน' : 'สมาชิก';
}

function accountAvatar() {
  return escapeHtml(Array.from(accountDisplayName())[0] || 'ส');
}

function accountDropdown() {
  const displayName = escapeHtml(accountDisplayName());
  const avatar = accountAvatar();
  return `<div class="account-menu">
    <button class="account-menu-trigger" type="button" data-action="account-menu" aria-label="เมนูบัญชี" aria-expanded="${accountMenuOpen}" aria-haspopup="menu" aria-controls="account-dropdown">
      <span class="account-avatar">${avatar}</span>${icon('chevron', 'account-chevron')}
    </button>
    ${accountMenuOpen ? `<div class="account-dropdown" id="account-dropdown" role="menu">
      <div class="account-profile"><span class="account-avatar">${avatar}</span><span><strong>${displayName}</strong><small>${accountRoleLabel()}</small></span></div>
      <section class="account-wallet-card" aria-label="ยอดเงินในกระเป๋า">
        <div class="account-wallet-title">${icon('wallet')}<span>ยอดเงินคงเหลือ</span></div>
        <div class="account-wallet-details"><strong>${money(walletBalance)}</strong><a class="account-wallet-topup" href="#/topup">${icon('plus')}เติมเงิน</a></div>
      </section>
      <div class="account-shortcuts">
        <a class="account-shortcut" href="#/orders" role="menuitem">${icon('book')}<span>คำสั่งซื้อ</span></a>
        <a class="account-shortcut" href="#/wallet-history" role="menuitem">${icon('wallet')}<span>ประวัติเติมเงิน</span></a>
        <a class="account-shortcut" href="#/profile" role="menuitem">${icon('users')}<span>โปรไฟล์</span></a>
      </div>
      <button class="account-logout" type="button" data-action="signout">${icon('logout')}ออกจากระบบ</button>
    </div>` : ''}
  </div>`;
}

function header() {
  const accountActions = currentUser
    ? `<div class="account-balance">
         <div class="account-balance-copy"><span>ยอดเงินคงเหลือ</span><strong>${money(walletBalance)}</strong></div>
         <button class="account-topup" type="button" data-action="topup" aria-label="เติมเงิน" title="เติมเงิน">${icon('plus')}</button>
       </div>
       ${accountDropdown()}`
    : `<a class="button button-quiet" href="#/signup">สมัครสมาชิก</a>
       <a class="button button-primary" href="#/signin">${icon('login')}เข้าสู่ระบบ</a>`;
  return `
    <header class="site-header shell">
      <div class="header-card">
        <div class="header-top">
          <a class="brand" href="#/home" aria-label="Bunny Store หน้าแรก">
            <span class="brand-mark"><img src="./assets/bunny.png" alt=""></span><span>BUNNY STORE</span>
          </a>
          <div class="header-actions">
            ${currentUserRole === 'admin' ? navLink('admin', 'แอดมิน', 'shield', 'header-admin-link') : ''}
            <button class="icon-button cart-button ${currentUser ? 'account-cart-button' : ''}" type="button" data-action="cart" aria-label="เปิดตะกร้าสินค้า">${icon('bag')}${cartQuantity() ? `<span class="cart-count">${cartQuantity()}</span>` : ''}</button>
            <a class="icon-button" href="#/contact" aria-label="ติดต่อเรา">${icon('chat')}</a>
            ${accountActions}
            <button class="icon-button mobile-menu" type="button" data-action="menu" aria-label="เปิดเมนู">${icon('menu')}</button>
          </div>
        </div>
        <nav class="main-nav" aria-label="เมนูหลัก">
          ${navLink('home', 'หน้าแรก', 'home')}
          ${navLink('store', 'สินค้าทั้งหมด', 'grid')}
          ${currentUserRole === 'admin' ? navLink('admin', 'แอดมิน', 'shield', 'main-nav-admin-link') : ''}
          ${!currentUser ? `<div class="mobile-auth-links"><a class="button" href="#/signup">สมัครสมาชิก</a><a class="button button-primary" href="#/signin">เข้าสู่ระบบ</a></div>` : ''}
        </nav>
      </div>
    </header>`;
}

function breadcrumb(label) {
  return `<nav class="breadcrumb" aria-label="เส้นทางหน้าปัจจุบัน"><a href="#/home" aria-label="หน้าแรก">${icon('home')}</a>${icon('chevron')}<span>${label}</span></nav>`;
}

function pageHeading(title, description, eyebrow = '') {
  return `<div class="page-heading"><div>${eyebrow ? `<div class="eyebrow">${eyebrow}</div>` : ''}<h1>${title}</h1><p>${description}</p></div></div>`;
}

function stats() {
  const accountCount = memberCounts ? Number(memberCounts.account_count) : '—';
  const productCount = storeOverview?.productCount ?? products.length;
  const inventoryCount = storeOverview?.inventoryCount
    ?? products.reduce((total, product) => total + Math.max(0, Number(product.stock) || 0), 0);
  const totalSold = productSoldCounts === null
    ? '—'
    : [...productSoldCounts.values()].reduce((total, count) => total + (Number(count) || 0), 0);
  const entries = [
    ['users', 'ผู้ใช้งาน', accountCount, 'คน'],
    ['bag', 'สินค้า', productCount, 'รายการ'],
    ['layers', 'คลังสินค้า', inventoryCount, 'ชิ้น'],
    ['check', 'ขายแล้ว', totalSold, 'ชิ้น'],
  ];
  return `<section class="section" aria-labelledby="stats-title"><div class="section-heading"><h2 id="stats-title">ภาพรวมร้านค้า</h2><span class="section-rule"></span></div><div class="stats-grid">${entries.map(([i, label, value, unit]) => `<article class="stat-card"><span class="stat-icon">${icon(i)}</span><div class="stat-copy"><span class="stat-label">${label}</span></div><strong class="stat-value">${typeof value === 'number' ? value.toLocaleString('th-TH') : escapeHtml(value)}<small>${unit}</small></strong></article>`).join('')}</div></section>`;
}

function renderHomeStatsOnly() {
  const currentStats = document.querySelector('.home-page [aria-labelledby="stats-title"]');
  if (currentStats) currentStats.outerHTML = stats();
}

function categoryCard(category) {
  const count = products.filter((product) => product.category === category.id).length;
  const categoryId = escapeHtml(category.id);
  const color = ['violet', 'amber'].includes(category.color) ? category.color : '';
  return `<a class="category-card" href="#/store?category=${categoryId}" data-category-link="${categoryId}">
    <div class="category-art ${color ? `category-art--${color}` : ''} ${category.banner_url ? 'category-art--image' : ''}">
      ${category.banner_url ? `<img class="category-banner-image" src="${escapeHtml(category.banner_url)}" alt="" loading="lazy"><span class="category-banner-shade"></span>` : ''}
      <div class="category-art-copy"><strong>${escapeHtml(category.art)}</strong><span>DIGITAL COLLECTION</span></div>
    </div>
    <div class="category-info"><div><h3>${escapeHtml(category.title)}</h3><p>${escapeHtml(category.subtitle)}</p></div><span class="category-count">${count} รายการ ${icon('arrow')}</span></div>
  </a>`;
}

function productCard(product) {
  const stock = availableStock(product);
  const canPurchase = product.status === 'active' && stock > 0;
  return `<article class="product-card">
    <button class="product-cover ${product.cover ? `cover-${escapeHtml(product.cover)}` : ''} ${product.image_url ? 'has-image' : ''}" type="button" data-action="product" data-id="${escapeHtml(product.id)}" aria-label="ดูรายละเอียด ${escapeHtml(product.title)}">
      ${product.image_url ? `<img class="product-cover-image" src="${escapeHtml(product.image_url)}" alt="" loading="lazy">` : ''}
      <span class="product-badge">${escapeHtml(product.tag || 'สินค้า')}</span>
      ${product.status === 'draft' ? '<span class="product-unavailable-badge">ไม่พร้อมขาย</span>' : ''}
      <span class="product-image-price">${money(product.price)}</span>
    </button>
    <div class="product-body">
      <h3>${escapeHtml(product.title)}</h3>
      <div class="product-bottom">
        <span class="product-stock">คลัง ${stock} ชิ้น</span>
        ${!canPurchase
          ? `<span class="product-out-of-stock">${product.status === 'draft' ? 'รอพร้อมขาย' : product.status === 'archived' ? 'เก็บถาวร' : 'สินค้าหมด'}</span>`
          : `<button class="product-add" type="button" data-action="add" data-id="${escapeHtml(product.id)}" aria-label="เพิ่ม ${escapeHtml(product.title)} ลงตะกร้า" title="เพิ่มลงตะกร้า">${icon('plus')}</button>`}
      </div>
    </div>
  </article>`;
}

function productGrid(list, emptyMessage = 'ยังไม่มีสินค้าในร้าน') {
  return list.length ? list.map(productCard).join('') : `<div class="empty-state">${emptyMessage}</div>`;
}

function availableStock(product) {
  const stock = Number(product.stock);
  return Number.isSafeInteger(stock) ? Math.max(0, stock) : 0;
}

function productStatusLabel(status) {
  return ({ active: 'พร้อมขาย', draft: 'ไม่พร้อมขาย', archived: 'เก็บไว้ถาวร' })[status] || status;
}

function productIsPurchasable(product) {
  return product.status === 'active' && availableStock(product) > 0;
}

function homeView() {
  return `<main class="shell home-page">
    <section class="hero">
      <div class="hero-copy">
        <h1>ยินดีต้อนรับสู่ร้าน<br><span>BUNNY STORE</span></h1>
        <p>สัมผัสประสบการณ์การเลือกซื้อสินค้าเกมออนไลน์ที่ครบครันกับ BUNNY STORE พบกับโค้ดเกมหลากหลายประเภท สินค้าดิจิทัลที่ตอบโจทย์ทุกไลฟ์สไตล์ของเกมเมอร์ พร้อมระบบการสั่งซื้อที่สะดวกและรวดเร็ว</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#/store">ดูสินค้าทั้งหมด ${icon('arrowRight')}</a>
          <a class="button button-quiet" href="#/topup">${icon('wallet')}เติมเงิน</a>
        </div>
      </div>
    </section>
    ${stats()}
    <section class="section"><div class="section-heading">${icon('grid')}<h2>หมวดหมู่แนะนำ</h2><span class="section-rule"></span><a class="section-link" href="#/store">ดูทั้งหมด ${icon('arrowRight')}</a></div><div class="category-grid">${categories.map(categoryCard).join('')}</div></section>
  </main>`;
}

function storeView() {
  const currentQuery = new URLSearchParams(window.location.hash.split('?')[1] || '').get('category');
  if (currentQuery && categories.some((category) => category.id === currentQuery)) currentFilter = currentQuery;
  const currentCategory = categories.find((item) => item.id === currentFilter);
  const displayed = currentFilter === 'all' ? products : products.filter((item) => item.category === currentFilter);
  const isCategoryView = currentFilter !== 'all';
  const sortedProducts = sortStoreProducts(displayed);
  const heading = currentCategory ? currentCategory.title : 'หมวดหมู่สินค้า';
  const description = currentCategory
    ? currentCategory.subtitle
    : 'ค้นหาสินค้าที่ต้องการ หรือเลือกชมสินค้าตามหมวดหมู่';
  return `<main class="shell page store-page">
    ${breadcrumb(currentCategory ? currentCategory.title : 'หมวดหมู่สินค้า')}
    <div class="store-heading">
      <div><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(description || 'เลือกชมสินค้าจาก BUNNY STORE')}</p></div>
      <label class="search-box store-search">${icon('search')}<input id="store-search" type="search" placeholder="ค้นหาใน ${escapeHtml(heading)}..." autocomplete="off"></label>
    </div>
    ${isCategoryView ? `<section class="store-results" aria-labelledby="store-products-title">
        <div class="store-toolbar">
          <div class="store-toolbar-title">${icon('bag')}<h2 id="store-products-title">เลือกชมสินค้า</h2><span class="section-count"><span id="result-count">${displayed.length}</span> รายการ</span></div>
          <span class="section-rule"></span>
          <label class="store-sort">${icon('chart')}<span>เรียงตาม</span><select id="store-sort" aria-label="เรียงสินค้า"><option value="default" ${currentStoreSort === 'default' ? 'selected' : ''}>ค่าเริ่มต้น</option><option value="price-asc" ${currentStoreSort === 'price-asc' ? 'selected' : ''}>ราคา: ต่ำไปสูง</option><option value="price-desc" ${currentStoreSort === 'price-desc' ? 'selected' : ''}>ราคา: สูงไปต่ำ</option><option value="name" ${currentStoreSort === 'name' ? 'selected' : ''}>ชื่อสินค้า</option></select></label>
        </div>
        <div class="product-grid" id="product-grid">${isStoreLoading && !displayed.length ? productGrid([], 'กำลังโหลดสินค้า…') : productGrid(sortedProducts)}</div>
      </section>` : `<section class="store-categories" aria-labelledby="store-categories-title">
        <div class="store-toolbar">
          <div class="store-toolbar-title">${icon('grid')}<h2 id="store-categories-title">เลือกหมวดหมู่</h2><span class="section-count"><span id="category-result-count">${categories.length}</span> หมวดหมู่</span></div>
          <span class="section-rule"></span>
          <span class="section-count">${products.length} สินค้าในร้าน</span>
        </div>
        <div class="store-category-grid" id="store-category-grid">${categories.length ? categories.map(storeCategoryCard).join('') : '<div class="empty-state">ยังไม่มีหมวดหมู่สินค้า</div>'}</div>
      </section>`}
  </main>`;
}

function storeCategoryCard(category) {
  const productCount = products.filter((product) => product.category === category.id).length;
  const color = ['violet', 'amber'].includes(category.color) ? category.color : '';
  const categoryId = escapeHtml(category.id);
  return `<a class="store-category-card" href="#/store?category=${categoryId}" data-category-link="${categoryId}">
    <div class="category-art ${color ? `category-art--${color}` : ''} ${category.banner_url ? 'category-art--image' : ''}">
      ${category.banner_url ? `<img class="category-banner-image" src="${escapeHtml(category.banner_url)}" alt="" loading="lazy"><span class="category-banner-shade"></span>` : ''}
      <div class="category-art-copy"><strong>${escapeHtml(category.art || category.title)}</strong><span>DIGITAL PRODUCT CATEGORY</span></div>
    </div>
    <div class="category-info"><div><h3>${escapeHtml(category.title)}</h3><p>${escapeHtml(category.subtitle || '')}</p></div><span class="category-count">${productCount} สินค้า ${icon('arrow')}</span></div>
  </a>`;
}

function sortStoreProducts(list) {
  const sorted = [...list];
  if (currentStoreSort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  else if (currentStoreSort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  else if (currentStoreSort === 'name') sorted.sort((a, b) => a.title.localeCompare(b.title, 'th'));
  return sorted;
}

function productDetailView() {
  const productId = window.location.hash.replace(/^#\/product\//, '').split(/[/?]/)[0];
  const product = products.find((item) => item.id === productId);
  if (!product) {
    return isStoreLoading
      ? `<main class="shell page">${breadcrumb('รายละเอียดสินค้า')}<div class="empty-state">กำลังโหลดสินค้า…</div></main>`
      : notFoundView();
  }

  const stock = availableStock(product);
  const isOutOfStock = stock === 0;
  const canPurchase = productIsPurchasable(product);
  const category = categories.find((item) => item.id === product.category);
  if (productDetailId !== product.id) {
    productDetailId = product.id;
    productDetailQuantity = 1;
  }
  productDetailQuantity = Math.min(productDetailQuantity, Math.max(stock, 1));
  const description = escapeHtml(product.description || 'รายละเอียดสินค้านี้ยังไม่มีข้อมูล').replace(/\r?\n/g, '<br>');
  const categoryTitle = category?.title || 'Digital Goods';
  const detailStatusLabel = product.status === 'active' ? 'พร้อมจำหน่าย' : productStatusLabel(product.status);
  const soldCount = product.soldCount === null ? '—' : Number(product.soldCount).toLocaleString('th-TH');
  const categoryHref = category ? `#/store?category=${encodeURIComponent(category.id)}` : '#/store';
  const coverClass = product.cover ? `cover-${escapeHtml(product.cover)}` : '';
  const oldPrice = Number(product.oldPrice) > Number(product.price)
    ? `<span class="price-old">${money(product.oldPrice)}</span>`
    : '';

  return `<main class="shell page product-detail-page">
    <div class="product-detail-nav">
      <a class="product-detail-back" href="#/store">${icon('arrowRight')}<span>ย้อนกลับ</span></a>
      <nav class="product-detail-breadcrumb" aria-label="เส้นทางหน้าปัจจุบัน">
        <a href="#/home" aria-label="หน้าแรก">${icon('home')}</a>${icon('chevron')}
        <a href="${categoryHref}">${escapeHtml(categoryTitle)}</a>${icon('chevron')}
        <span>${escapeHtml(product.title)}</span>
      </nav>
    </div>
    <section class="product-detail-summary" aria-labelledby="product-detail-title">
      <div class="product-detail-cover ${coverClass} ${product.image_url ? 'has-image' : ''}">
        ${product.image_url ? `<img class="product-cover-image" src="${escapeHtml(product.image_url)}" alt="${escapeHtml(product.title)}">` : `<span class="cover-icon">${icon(product.icon || 'bag')}</span>`}
        <span class="product-badge">${escapeHtml(product.tag || categoryTitle)}</span>
      </div>
      <div class="product-detail-heading">
        <div class="product-detail-meta"><span class="product-detail-status product-detail-status--${escapeHtml(product.status)}">${detailStatusLabel}</span><span>${icon('bag')}ขายแล้ว ${soldCount} ชิ้น</span><span>${icon('package')}คงเหลือ ${stock} ชิ้น</span></div>
        <h1 id="product-detail-title">${escapeHtml(product.title)}</h1>
      </div>
      <div class="product-detail-price">${oldPrice}<strong>${money(product.price)}</strong><small>ราคาต่อชิ้น</small></div>
    </section>
    <section class="product-detail-card" aria-label="รายละเอียดและสั่งซื้อสินค้า">
      <div class="product-detail-description">
        <h2>${icon('book')}รายละเอียดสินค้า</h2>
        <p>${description}</p>
      </div>
      <div class="product-detail-order">
        <div class="product-detail-order-heading"><strong>จำนวน</strong></div>
        <div class="product-detail-order-controls">
          <div class="product-detail-quantity" role="group" aria-label="เลือกจำนวนสินค้า">
            <button type="button" data-action="product-detail-quantity" data-id="${escapeHtml(product.id)}" data-delta="-1" aria-label="ลดจำนวน" ${productDetailQuantity <= 1 || !canPurchase ? 'disabled' : ''}>${icon('minus')}</button>
            <span aria-live="polite">${productDetailQuantity}<small>/${stock}</small></span>
            <button type="button" data-action="product-detail-quantity" data-id="${escapeHtml(product.id)}" data-delta="1" aria-label="เพิ่มจำนวน" ${productDetailQuantity >= stock || !canPurchase ? 'disabled' : ''}>${icon('plus')}</button>
          </div>
          <label class="product-detail-coupon">
            <span>${icon('ticket')}โค้ดส่วนลด</span>
            <input type="text" placeholder="ระบบส่วนลดกำลังเตรียมให้บริการ" disabled>
          </label>
        </div>
      </div>
      <div class="product-detail-total">
        <div><span>ยอดรวม</span><small>${productDetailQuantity} ชิ้น × ${money(product.price)}</small></div>
        <strong>${money(product.price * productDetailQuantity)}</strong>
      </div>
      <button class="button button-primary product-detail-buy" type="button" data-action="product-detail-add" data-id="${escapeHtml(product.id)}" ${!canPurchase ? 'disabled' : ''}>
        ${product.status === 'draft' ? 'ยังไม่พร้อมขาย' : isOutOfStock ? 'สินค้าหมด' : `เพิ่มลงตะกร้า ${icon('arrowRight')}`}
      </button>
    </section>
  </main>`;
}

function statusView() {
  return `<main class="shell page">${breadcrumb('สถานะระบบ')}${pageHeading('สถานะระบบ', 'ตรวจสอบปัญหาหรือสอบถามทีมงานได้โดยตรง', 'SERVICE STATUS')}
    <div class="notice-card"><span class="notice-icon">${icon('info')}</span><div><h2>ยังไม่มีข้อมูลสถานะแบบเรียลไทม์</h2><p>ระบบติดตามสถานะอัตโนมัติยังไม่ได้เชื่อมต่อ หากพบปัญหาในการใช้งาน กรุณาแจ้งทีมงานผ่าน Discord</p><a class="button button-primary status-contact-link" href="${discordInviteUrl}" target="_blank" rel="noopener noreferrer">ติดต่อทีมงาน</a></div></div>
  </main>`;
}

function groupbuyView() {
  return `<main class="shell page">${breadcrumb('ชุดรวมสุดคุ้ม')}${pageHeading('ชุดรวมสุดคุ้ม', 'ข้อเสนอพิเศษจาก BUNNY STORE', 'COMMUNITY PICKS')}
    <div class="notice-card"><span class="notice-icon">${icon('info')}</span><div><h2>ฟีเจอร์นี้ยังไม่เปิดให้บริการ</h2><p>เราจะแสดงชุดรวมสินค้าเมื่อมีข้อมูลและระบบเข้าร่วมจริงพร้อมใช้งาน</p></div></div>
  </main>`;
}

function contactView() {
  return `<main class="shell page">${breadcrumb('ติดต่อแอดมิน')}${pageHeading('ติดต่อแอดมิน', 'สอบถามสินค้า แจ้งปัญหาการใช้งาน หรือติดตามข่าวสารจากร้าน', 'WE’RE HERE TO HELP')}
    <div class="contact-layout">
      <section class="contact-brand-card">
        <div class="contact-brand-heading"><span class="contact-brand-mark"><img src="./assets/bunny.png" alt=""></span><span class="contact-brand-copy"><strong>BUNNY STORE</strong><small>เลือกช่องทางที่สะดวกเพื่อติดต่อเรา</small></span></div>
        <div class="contact-order-card">
          <div class="contact-order-heading"><span class="contact-order-icon">${icon('book')}</span><strong>ติดต่อเรื่องคำสั่งซื้อ</strong></div>
          <p>เตรียมเลขคำสั่งซื้อและรายละเอียดปัญหา เพื่อให้แอดมินค้นหารายการได้ง่ายขึ้น</p>
          <a class="button button-quiet contact-order-button" href="#/orders">ดูคำสั่งซื้อของคุณ ${icon('arrow')}</a>
        </div>
      </section>
      <section class="contact-channels" aria-labelledby="contact-channels-title">
        <div class="contact-channels-heading"><h2 id="contact-channels-title">ช่องทางติดต่อ</h2><span>1 ช่องทาง</span></div>
        <div class="contact-channel-list">
          <a class="contact-channel" href="${discordInviteUrl}" target="_blank" rel="noopener noreferrer">
            <span class="contact-channel-icon contact-channel-icon--discord">${icon('users')}</span>
            <span class="contact-channel-copy"><strong>Discord</strong><small>พูดคุย สอบถามสินค้า และแจ้งปัญหากับร้าน</small></span>
            <span class="contact-channel-action">เปิด Discord ${icon('arrow')}</span>
          </a>
          <div class="contact-channel contact-channel--soon" aria-label="YouTube กำลังเตรียมช่องทาง">
            <span class="contact-channel-icon contact-channel-icon--youtube">${icon('play')}</span>
            <span class="contact-channel-copy"><strong>YouTube</strong><small>ติดตามวิดีโอและข่าวสารจากร้าน</small></span>
            <span class="contact-channel-soon">เร็ว ๆ นี้</span>
          </div>
        </div>
        <small class="contact-channel-note">ลิงก์ Discord จะเปิดในแท็บใหม่ ส่วนช่อง YouTube กำลังเตรียมอยู่</small>
      </section>
    </div>
  </main>`;
}

function topupView() {
  const methods = {
    truemoney: { label: 'TrueMoney Gift', icon: 'gift', title: 'TrueMoney Gift', description: 'เติมเงินด้วยลิงก์ซองของขวัญ', badge: 'ยังไม่เปิดใช้' },
    promptpay: { label: 'พร้อมเพย์อัตโนมัติ', icon: 'qr', title: 'พร้อมเพย์อัตโนมัติ', description: 'สแกน QR และระบบจะตรวจสอบอัตโนมัติ', badge: 'ยังไม่เปิดใช้' },
    coupon: { label: 'คูปองเติมเงิน', icon: 'ticket', title: 'คูปองเติมเงิน', description: 'ใช้รหัสคูปองเพื่อเพิ่มยอดเข้ากระเป๋า', badge: 'ยังไม่เปิดใช้' },
  };
  const selectedMethod = methods[activeTopupMethod];
  const methodContent = {
    truemoney: `<div class="topup-method-body"><label class="topup-field">ลิงก์ซองของขวัญ<input type="url" disabled placeholder="https://gift.truemoney.com/campaign/?v=..."></label><small class="topup-field-hint">ตัวอย่าง: https://gift.truemoney.com/campaign/?v=XXXXXXXXXXXXXXXX</small><p class="topup-demo-note">หน้าตัวอย่างเท่านั้น — ยังไม่เชื่อมระบบรับชำระเงินจริง</p><button class="button topup-action-button" type="button" disabled>${icon('check')}ยืนยันเติมเงิน</button></div>`,
    promptpay: `<div class="topup-method-body"><p>เลือกยอดเงินสำหรับตัวอย่างหน้าชำระด้วย QR พร้อมเพย์</p><label class="topup-field">จำนวนเงินที่ต้องการเติม (บาท)<input type="number" value="${promptPayAmount}" min="20" max="100000" readonly aria-label="จำนวนเงินตัวอย่าง"></label><div class="topup-amount-presets">${[50, 100, 200, 300, 500, 1000].map((amount) => `<button class="${promptPayAmount === amount ? 'is-active' : ''}" type="button" data-action="topup-promptpay-amount" data-amount="${amount}">${amount.toLocaleString('th-TH')}</button>`).join('')}</div><button class="button topup-action-button" type="button" disabled>${icon('qr')}สร้าง QR พร้อมเพย์</button><small class="topup-field-hint topup-promptpay-limits">ขั้นต่ำ 20 บาท · สูงสุด 100,000 บาท · ยังไม่รองรับการชำระอัตโนมัติ</small><p class="topup-demo-note">หน้าตัวอย่างเท่านั้น — ยังไม่สร้าง QR หรือรับชำระเงินจริง</p></div>`,
    coupon: `<div class="topup-method-body"><label class="topup-field">รหัสคูปอง<input type="text" disabled placeholder="ระบบคูปองยังไม่พร้อมให้บริการ"></label><p class="topup-demo-note">หน้าตัวอย่างเท่านั้น — ยังไม่สามารถใช้หรือแลกคูปองได้</p><button class="button topup-action-button" type="button" disabled>${icon('check')}ยืนยันเติมเงิน</button></div>`,
  }[activeTopupMethod];
  return `<main class="shell page topup-page">${breadcrumb('เติมเครดิต')}
    <div class="page-heading topup-page-heading"><div><div class="eyebrow">WALLET TOP-UP</div><h1>เติมเครดิต</h1><p>เลือกช่องทางที่ต้องการดูรายละเอียดการเติมเครดิต</p></div><div class="topup-balance"><span>${icon('wallet')}ยอดเงินคงเหลือ</span><strong>${money(walletBalance)}</strong></div></div>
    <div class="topup-method-nav" role="group" aria-label="เลือกช่องทางเติมเครดิต">${Object.entries(methods).map(([method, details]) => `<button class="${activeTopupMethod === method ? 'is-active' : ''}" type="button" aria-pressed="${activeTopupMethod === method}" data-action="topup-method" data-method="${method}">${icon(details.icon)}${details.label}</button>`).join('')}</div>
    <section class="panel topup-method-panel" aria-labelledby="topup-method-title">
      <header class="topup-method-header"><span class="topup-method-icon topup-method-icon--${activeTopupMethod}">${icon(selectedMethod.icon)}</span><span class="topup-method-copy"><strong id="topup-method-title">${selectedMethod.title}</strong><small>${selectedMethod.description}</small></span><span class="topup-fee">${selectedMethod.badge}</span></header>
      ${methodContent}
    </section>
    <nav class="topup-quick-links" aria-label="ลิงก์ที่เกี่ยวข้อง"><a href="#/wallet-history">${icon('clock')}ประวัติเติมเงิน ${icon('arrow')}</a><a href="#/contact">${icon('chat')}ติดต่อแอดมิน ${icon('arrow')}</a></nav>
  </main>`;
}

function customerOrdersView() {
  const content = customerOrdersLoading
    ? `<div class="notice-card"><span class="notice-icon">${icon('clock')}</span><div><h2>กำลังโหลดคำสั่งซื้อ</h2><p>กำลังดึงรายการคำสั่งซื้อของคุณ</p></div></div>`
    : customerOrdersError
      ? `<div class="notice-card admin-load-error"><span class="notice-icon">${icon('info')}</span><div><h2>โหลดคำสั่งซื้อไม่สำเร็จ</h2><p>${escapeHtml(customerOrdersError)}</p><button class="button button-small" type="button" data-action="customer-orders-refresh">ลองอีกครั้ง</button></div></div>`
      : customerOrders.length
        ? `<div class="customer-history-list">${customerOrders.map((order) => {
          const items = order.order_items || [];
          const searchText = `${order.id} ${formatAdminDate(order.created_at)} ${adminOrderStatus(order.status)} ${items.map((item) => item.product_title).join(' ')}`;
          return `<article class="customer-history-card" data-search="${escapeHtml(searchText.toLocaleLowerCase('th'))}">
            <div class="customer-history-heading"><div><span class="eyebrow">ORDER #${escapeHtml(order.id.slice(0, 8))}</span><small>${formatAdminDate(order.created_at)}</small></div><span class="admin-status admin-status--${escapeHtml(order.status)}">${adminOrderStatus(order.status)}</span></div>
            <div class="customer-order-items">${items.length ? items.map((item) => {
              const credentials = customerOrderCredentials.filter((entry) => entry.order_item_id === item.id);
              return `<div class="customer-order-item">
                <div class="customer-order-item-summary"><span>${escapeHtml(item.product_title)} ×${Number(item.quantity)}</span><small>${money(item.unit_price)}</small></div>
                ${credentials.length ? `<div class="customer-order-credentials">${credentials.map((credential) => `<div class="customer-order-credential-fields">
                  <div class="customer-order-credential-field"><span>ชื่อไอดี</span><strong>${escapeHtml(credential.id_name)}</strong></div>
                  <div class="customer-order-credential-field"><span>รหัสไอดี</span><span class="purchase-secret"><input type="password" value="${escapeHtml(credential.id_password)}" readonly autocomplete="off" aria-label="รหัสไอดี"><button type="button" data-action="toggle-purchase-secret" data-field-label="รหัสไอดี" aria-label="แสดงรหัสไอดี">แสดง</button></span></div>
                  <div class="customer-order-credential-field"><span>ชื่อเมล</span><strong>${escapeHtml(credential.email_name)}</strong></div>
                  <div class="customer-order-credential-field"><span>รหัสเมล</span><span class="purchase-secret"><input type="password" value="${escapeHtml(credential.email_password)}" readonly autocomplete="off" aria-label="รหัสเมล"><button type="button" data-action="toggle-purchase-secret" data-field-label="รหัสเมล" aria-label="แสดงรหัสเมล">แสดง</button></span></div>
                </div>`).join('')}</div>` : ''}
              </div>`;
            }).join('') : '<span>ไม่มีรายละเอียดสินค้า</span>'}</div>
            <div class="customer-history-total"><span>ยอดรวม</span><strong>${money(order.total)}</strong></div>
          </article>`;
        }).join('')}</div><div class="customer-orders-no-results empty-state" hidden>ไม่พบคำสั่งซื้อที่ตรงกับคำค้นหา</div>`
        : `<div class="customer-orders-empty"><span class="customer-orders-empty-icon">${icon('package')}</span><h2>ยังไม่มีประวัติการสั่งซื้อ</h2><p>สินค้าที่คุณสั่งซื้อจะแสดงในหน้านี้</p><a class="button button-quiet" href="#/home">เลือกชมสินค้า ${icon('arrow')}</a></div>`;
  const credentialsNotice = customerOrderCredentialsError
    ? `<div class="notice-card admin-load-error"><span class="notice-icon">${icon('info')}</span><div><h2>โหลดข้อมูลบัญชีสินค้าไม่สำเร็จ</h2><p>${escapeHtml(customerOrderCredentialsError)}</p><button class="button button-small" type="button" data-action="customer-orders-refresh">ลองอีกครั้ง</button></div></div>`
    : '';
  return `<main class="shell page customer-orders-page">${breadcrumb('คำสั่งซื้อ')}
    <div class="page-heading customer-orders-page-heading"><div><div class="eyebrow">ORDER HISTORY</div><h1>คำสั่งซื้อของคุณ</h1><p>ดูรายละเอียดสินค้า ข้อมูลที่ได้รับ และติดตามคำสั่งซื้อ</p></div><a class="button button-quiet" href="#/home">เลือกซื้อสินค้า ${icon('arrow')}</a></div>
    <section aria-labelledby="customer-orders-title">
      <div class="section-heading customer-orders-toolbar"><span class="customer-orders-section-icon">${icon('book')}</span><h2 id="customer-orders-title">ประวัติการสั่งซื้อ</h2><span id="customer-orders-count" class="section-count">${customerOrdersLoading ? 'กำลังโหลดรายการ...' : `ทั้งหมด ${customerOrders.length} รายการ`}</span><label class="search-box customer-orders-search">${icon('search')}<input id="customer-orders-search" type="search" value="${escapeHtml(customerOrdersSearchTerm)}" placeholder="ค้นหาชื่อสินค้า / เลขคำสั่งซื้อ" aria-label="ค้นหาคำสั่งซื้อ"></label></div>
      <div class="customer-orders-content">${credentialsNotice}${content}</div>
    </section>
  </main>`;
}

function walletHistoryView() {
  if (walletHistoryLoaded && !walletHistoryLoading && !walletHistoryError && !walletHistory.length) {
    walletHistorySearchTerm = '';
  }
  const transactionNames = { topup: 'เติมเครดิต', purchase: 'ซื้อสินค้า', refund: 'คืนเครดิต', adjustment: 'ได้รับเครดิตจากแอดมิน' };
  const postedCredits = walletHistory.filter((transaction) => transaction.status === 'posted' && Number(transaction.amount) > 0);
  const totalCredits = postedCredits.reduce((total, transaction) => total + Number(transaction.amount), 0);
  const latestCredit = postedCredits[0];
  const isHistoryLimited = walletHistory.length === 100;
  const walletHistoryCountLabel = isHistoryLimited ? '100 รายการล่าสุด' : `${walletHistory.length} รายการ`;
  const content = walletHistoryLoading
    ? `<div class="notice-card"><span class="notice-icon">${icon('clock')}</span><div><h2>กำลังโหลดประวัติกระเป๋าเงิน</h2><p>กำลังดึงรายการล่าสุด</p></div></div>`
    : walletHistoryError
      ? `<div class="notice-card admin-load-error"><span class="notice-icon">${icon('info')}</span><div><h2>โหลดประวัติกระเป๋าเงินไม่สำเร็จ</h2><p>${escapeHtml(walletHistoryError)}</p><button class="button button-small" type="button" data-action="wallet-history-refresh">ลองอีกครั้ง</button></div></div>`
      : walletHistory.length
        ? `<div class="customer-history-list wallet-history-list">${walletHistory.map((transaction) => {
          const amount = Number(transaction.amount);
          const signedAmount = `${amount < 0 ? '-' : '+'}${money(Math.abs(amount))}`;
          const transactionName = transactionNames[transaction.type] || escapeHtml(transaction.type);
          const searchText = `${transactionName} ${transaction.provider || ''} ${transaction.provider_reference || ''} ${transaction.note || ''} ${transaction.status} ${formatAdminDate(transaction.created_at)} ${amount} ${transaction.id}`;
          return `<article class="customer-history-card customer-wallet-history-card" data-search="${escapeHtml(searchText.toLocaleLowerCase('th'))}">
            <div class="customer-history-heading"><div><strong>${transactionName}</strong><small>${formatAdminDate(transaction.created_at)}</small></div><span class="admin-status admin-status--${escapeHtml(transaction.status)}">${escapeHtml(transaction.status)}</span></div>
            <div class="customer-wallet-history-details"><span>${escapeHtml(transaction.note || '—')}</span><strong class="${amount < 0 ? 'is-negative' : 'is-positive'}">${signedAmount}</strong></div>
          </article>`;
        }).join('')}</div><div class="wallet-history-no-results empty-state" hidden>ไม่พบรายการที่ตรงกับคำค้นหา</div>`
        : `<div class="wallet-history-empty"><span class="wallet-history-empty-icon">${icon('wallet')}</span><h2>ยังไม่มีรายการเติมเงิน</h2><p>เมื่อเติมเงินสำเร็จ รายการจะแสดงที่นี่</p><a class="button button-quiet" href="#/topup">${icon('plus')}เติมเงินครั้งแรก ${icon('arrow')}</a></div>`;
  return `<main class="shell page wallet-history-page">${breadcrumb('ประวัติเติมเงิน')}
    <div class="page-heading wallet-history-page-heading"><div><div class="eyebrow">WALLET HISTORY</div><h1>ประวัติกระเป๋าเงิน</h1><p>ตรวจสอบยอดเงิน เครดิตที่ได้รับ และรายการใช้จ่ายของคุณ</p></div><a class="button button-quiet" href="#/topup">${icon('plus')}เติมเงิน</a></div>
    <section class="wallet-history-summary" aria-label="สรุปกระเป๋าเงิน">
      <div class="wallet-history-stat"><span class="wallet-history-stat-icon wallet-history-stat-icon--balance">${icon('wallet')}</span><span class="wallet-history-stat-copy"><small>ยอดเงินคงเหลือ</small><strong>${money(walletBalance)}</strong></span></div>
      <div class="wallet-history-stat"><span class="wallet-history-stat-icon wallet-history-stat-icon--total">${icon('arrowRight')}</span><span class="wallet-history-stat-copy"><small>${isHistoryLimited ? 'เครดิตเข้ารวม · 100 ล่าสุด' : 'เครดิตเข้ารวม'}</small><strong>${money(totalCredits)}</strong></span></div>
      <div class="wallet-history-stat"><span class="wallet-history-stat-icon wallet-history-stat-icon--latest">${icon('clock')}</span><span class="wallet-history-stat-copy"><small>เครดิตเข้าล่าสุด</small><strong>${latestCredit ? formatAdminDate(latestCredit.created_at) : '—'}</strong></span></div>
    </section>
    <section class="wallet-history-section" aria-labelledby="wallet-history-title">
      <div class="section-heading wallet-history-toolbar"><span class="customer-orders-section-icon">${icon('book')}</span><h2 id="wallet-history-title">รายการกระเป๋าเงิน</h2><span id="wallet-history-count" class="section-count">${walletHistoryLoading ? 'กำลังโหลดรายการ...' : walletHistoryCountLabel}</span><label class="search-box wallet-history-search">${icon('search')}<input id="wallet-history-search" type="search" value="${escapeHtml(walletHistorySearchTerm)}" placeholder="ค้นหาช่องทาง / เลขอ้างอิง / ยอดเงิน" aria-label="ค้นหารายการกระเป๋าเงิน"></label></div>
      <div class="wallet-history-content">${content}</div>
    </section>
  </main>`;
}

function profileView() {
  const username = currentUser?.email?.split('@')[0] || accountDisplayName();
  const joinedAt = currentUser?.created_at
    ? new Date(currentUser.created_at).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })
    : '—';
  return `<main class="shell page">${breadcrumb('โปรไฟล์')}${pageHeading('บัญชีของฉัน', 'ข้อมูลส่วนตัว กระเป๋าเงิน และความปลอดภัยในที่เดียว', 'MY ACCOUNT')}
    <div class="account-page-layout">
      <aside class="account-sidebar">
        <section class="panel account-identity-card">
          <div class="account-identity-heading">
            <span class="customer-profile-avatar">${accountAvatar()}</span>
            <div class="account-identity-copy"><strong>${escapeHtml(accountDisplayName())}</strong><span class="account-role-pill">${accountRoleLabel()}</span></div>
            <button class="account-edit-name" type="button" data-action="profile-name-edit" aria-label="เปลี่ยนชื่อที่แสดง">${icon('edit')}</button>
          </div>
          <div class="account-identity-detail"><span>ชื่อผู้ใช้</span><strong>${escapeHtml(username)}</strong></div>
          <div class="account-identity-detail"><span>วันที่สมัคร</span><strong>${escapeHtml(joinedAt)}</strong></div>
        </section>
        <nav class="account-profile-links" aria-label="ลิงก์บัญชี">
          <a href="#/orders"><span class="account-profile-link-icon account-profile-link-icon--orders">${icon('book')}</span><strong>ประวัติคำสั่งซื้อ</strong>${icon('arrow', 'account-profile-link-arrow')}</a>
          <a href="#/wallet-history"><span class="account-profile-link-icon account-profile-link-icon--wallet">${icon('clock')}</span><strong>ประวัติเติมเงิน</strong>${icon('arrow', 'account-profile-link-arrow')}</a>
        </nav>
      </aside>
      <div class="account-settings">
        <section class="account-wallet-panel" aria-label="ยอดเงินคงเหลือ">
          <div class="account-wallet-panel-heading">${icon('wallet')}<span>ยอดเงินคงเหลือ</span></div>
          <strong class="account-wallet-amount">${money(walletBalance)}</strong>
          <small>พร้อมใช้เลือกซื้อสินค้าในร้าน</small>
          <a class="button button-quiet account-wallet-topup" href="#/topup">${icon('plus')}เติมเงิน</a>
        </section>
        <section class="panel account-password-card">
          <div class="account-password-heading">
            <span class="account-password-heading-icon">${icon('lock')}</span>
            <span><h2>เปลี่ยนรหัสผ่าน</h2><small>กำหนดรหัสผ่านใหม่สำหรับเข้าสู่บัญชีของคุณ</small></span>
          </div>
          <form class="account-password-form" data-form="profile-password">
            <div class="field account-password-field-current"><label for="profile-current-password">รหัสผ่านปัจจุบัน</label><span class="account-password-control"><span>${icon('lock')}</span><input id="profile-current-password" name="current_password" type="password" autocomplete="current-password" placeholder="กรอกรหัสผ่านปัจจุบัน" required><button type="button" data-action="profile-password-toggle" data-target="profile-current-password" data-field-label="รหัสผ่านปัจจุบัน" aria-label="แสดงรหัสผ่านปัจจุบัน">${icon('eye')}</button></span></div>
            <div class="field"><label for="profile-new-password">รหัสผ่านใหม่</label><span class="account-password-control"><span>${icon('key')}</span><input id="profile-new-password" name="new_password" type="password" autocomplete="new-password" minlength="8" maxlength="24" placeholder="8–24 ตัวอักษร" required><button type="button" data-action="profile-password-toggle" data-target="profile-new-password" data-field-label="รหัสผ่านใหม่" aria-label="แสดงรหัสผ่านใหม่">${icon('eye')}</button></span><small class="field-hint">ใช้รหัสผ่านยาว 8–24 ตัวอักษร</small></div>
            <div class="field"><label for="profile-confirm-password">ยืนยันรหัสผ่านใหม่</label><span class="account-password-control"><span>${icon('key')}</span><input id="profile-confirm-password" name="confirm_password" type="password" autocomplete="new-password" minlength="8" maxlength="24" placeholder="ยืนยันรหัสผ่านใหม่" required><button type="button" data-action="profile-password-toggle" data-target="profile-confirm-password" data-field-label="ยืนยันรหัสผ่านใหม่" aria-label="แสดงยืนยันรหัสผ่านใหม่">${icon('eye')}</button></span><small class="field-hint">กรอกรหัสผ่านใหม่อีกครั้งเพื่อยืนยัน</small></div>
            <div class="account-password-actions"><span>ตรวจสอบข้อมูลก่อนบันทึก</span><button class="button button-quiet" type="submit">${icon('check')}บันทึกรหัสผ่านใหม่</button></div>
          </form>
        </section>
      </div>
    </div>
  </main>`;
}

function openProfileNameDialog() {
  if (!currentUser) {
    showToast('กรุณาเข้าสู่ระบบก่อนเปลี่ยนชื่อ', 'error');
    return;
  }
  overlayReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  overlayRoot.innerHTML = `<div class="overlay-backdrop" data-action="backdrop-close"><section class="dialog-card admin-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-name-title">
    <button class="icon-button dialog-close" type="button" data-action="close-overlay" aria-label="ปิด">${icon('close')}</button>
    <div class="admin-dialog-content"><div class="eyebrow">PROFILE DETAILS</div><h2 id="profile-name-title">เปลี่ยนชื่อที่แสดง</h2>
      <form class="admin-form" data-form="profile-name">
        <div class="field"><label for="profile-display-name">ชื่อที่แสดง</label><input id="profile-display-name" name="display_name" type="text" value="${escapeHtml(accountDisplayName())}" maxlength="80" autocomplete="name" required></div>
        <div class="admin-form-actions"><button class="button" type="button" data-action="close-overlay">ยกเลิก</button><button class="button button-primary" type="submit">${icon('check')}บันทึกชื่อ</button></div>
      </form>
    </div>
  </section></div>`;
  overlayRoot.querySelector('#profile-display-name')?.focus();
}

function purchaseCredentialsView() {
  const credentials = purchaseCredentials.map((entry) => `<article class="purchase-credential-card">
    <div class="purchase-credential-heading"><div><div class="eyebrow">${escapeHtml(entry.product_title)}</div><h2>คำสั่งซื้อ #${escapeHtml(entry.order_id.slice(0, 8))}</h2></div><span class="admin-status admin-status--paid">ชำระแล้ว</span></div>
    <div class="purchase-credential-fields">${[
      ['ชื่อไอดี', entry.id_name, false],
      ['รหัสไอดี', entry.id_password, true],
      ['ชื่อเมล', entry.email_name, false],
      ['รหัสเมล', entry.email_password, true],
    ].map(([label, value, isSecret]) => `<div class="purchase-credential-field"><span>${label}</span>${isSecret
      ? `<span class="purchase-secret"><input type="password" value="${escapeHtml(value)}" readonly autocomplete="off" aria-label="${label}"><button type="button" data-action="toggle-purchase-secret" data-field-label="${label}" aria-label="แสดง${label}">แสดง</button></span>`
      : `<span class="purchase-credential-value">${escapeHtml(value)}</span>`}</div>`).join('')}</div>
    <small>${formatAdminDate(entry.created_at)}</small>
  </article>`).join('');
  const content = purchaseCredentialsLoading
    ? `<div class="notice-card"><span class="notice-icon">${icon('clock')}</span><div><h2>กำลังโหลดข้อมูลที่ซื้อ</h2><p>กำลังตรวจสอบคำสั่งซื้อที่ชำระแล้ว</p></div></div>`
    : purchaseCredentialsError
      ? `<div class="notice-card admin-load-error"><span class="notice-icon">${icon('info')}</span><div><h2>โหลดข้อมูลที่ซื้อไม่สำเร็จ</h2><p>${escapeHtml(purchaseCredentialsError)}</p><button class="button button-small" type="button" data-action="purchase-credentials-refresh">ลองอีกครั้ง</button></div></div>`
      : credentials || '<div class="empty-state">ยังไม่มีข้อมูลบัญชีจากคำสั่งซื้อที่ชำระแล้ว</div>';
  return `<main class="shell page">${breadcrumb('ข้อมูลสินค้าที่ซื้อ')}${pageHeading('ข้อมูลสินค้าที่ซื้อ', 'ข้อมูลบัญชีจะแสดงที่นี่หลังชำระค่าสินค้าด้วยเครดิตสำเร็จ', 'MY PURCHASES')}<section class="purchase-credentials-list">${content}</section></main>`;
}

function authView(signup) {
  const title = signup ? 'สร้างบัญชีใหม่' : 'ยินดีต้อนรับกลับ';
  return `<main class="shell page auth-wrap ${signup ? 'auth-signup' : 'auth-signin'}">${breadcrumb(signup ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ')}<section class="auth-card"><div class="eyebrow">BUNNY ACCOUNT</div><h1>${title}</h1><p>${signup ? 'สมัครสมาชิกเพื่อบันทึกสินค้าและจัดการรายการสั่งซื้อ' : 'เข้าสู่ระบบเพื่อดูบัญชีและสินค้าของคุณ'}</p>
    <form class="form-stack" data-form="auth">
      ${signup ? '<div class="field"><label for="auth-name">ชื่อที่ใช้แสดง</label><input id="auth-name" name="name" autocomplete="name" placeholder="ชื่อของคุณ" required></div>' : ''}
      <div class="field"><label for="auth-email">อีเมล</label><input id="auth-email" name="email" type="email" autocomplete="email" placeholder="@gmail.com" required>${signup ? '<small class="field-hint">สมัครได้ด้วยอีเมล @gmail.com เท่านั้น และอีเมลเดิมสมัครซ้ำไม่ได้</small>' : ''}</div>
      <div class="field"><label for="auth-password">รหัสผ่าน</label><input id="auth-password" name="password" type="password" autocomplete="${signup ? 'new-password' : 'current-password'}" placeholder="อย่างน้อย 8 ตัวอักษร" minlength="8" required></div>
      ${signup ? '<label class="info-item"><input type="checkbox" required><span>ยอมรับข้อกำหนดและ<a href="#/privacy">นโยบายความเป็นส่วนตัว</a></span></label>' : ''}
      <button class="button button-primary" type="submit">${signup ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ'}${icon('arrowRight')}</button>
    </form>
    ${signup ? '' : '<div class="auth-resend" data-auth-resend hidden><p>อีเมลนี้ยังไม่ได้ยืนยัน กดส่งลิงก์ยืนยันใหม่ แล้วตรวจกล่องจดหมายหรือ Spam</p><button class="button button-quiet" type="button" data-action="resend-confirmation">ส่งลิงก์ยืนยันอีกครั้ง</button></div>'}
    <div class="auth-foot">${signup ? 'มีบัญชีอยู่แล้ว?' : 'ยังไม่มีบัญชี?'} <a href="#/${signup ? 'signin' : 'signup'}">${signup ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'}</a></div>
    <div class="demo-note">${hasSupabaseConfig() ? 'บัญชีจัดการผ่าน Supabase Auth ระบบอาจขอให้ยืนยันอีเมลก่อนเข้าสู่ระบบ' : 'ตั้งค่า Project URL และ Publishable key ใน supabase-config.js เพื่อเปิดใช้งานบัญชี'}</div>
  </section></main>`;
}

function notFoundView() {
  return `<main class="shell page">${breadcrumb('ไม่พบหน้า')}${pageHeading('ไม่พบหน้านี้', 'ลิงก์ที่คุณเปิดอาจไม่ถูกต้อง หรือหน้านี้ยังไม่มีในต้นแบบ', '404')}<a class="button button-primary" href="#/home">กลับไปหน้าแรก ${icon('arrowRight')}</a></main>`;
}

function privacyView() {
  return `<main class="shell page">${breadcrumb('ความเป็นส่วนตัว')}${pageHeading('ความเป็นส่วนตัว', 'ข้อมูลและรายละเอียดด้านล่างเป็นตัวอย่างสำหรับต้นแบบหน้าร้าน', 'PRIVACY')}
    <section class="panel"><h2>การใช้งานเว็บไซต์</h2><p>บัญชีผู้ใช้ ข้อมูลสินค้า และข้อมูลบัญชีสินค้าจัดเก็บใน Supabase การซื้อสินค้าหักเครดิตจากกระเป๋าเงิน ส่วนการเติมเครดิตยังตรวจสอบผ่านทีมงาน</p><ul class="privacy-info-list"><li class="privacy-info-item">${icon('check')}<span>การตั้งค่าธีมและตะกร้าจะถูกเก็บไว้ในเบราว์เซอร์เครื่องนี้เท่านั้น</span></li><li class="privacy-info-item">${icon('check')}<span>ข้อมูลบัญชีสินค้าจะแสดงเฉพาะเจ้าของคำสั่งซื้อที่ชำระแล้ว</span></li><li class="privacy-info-item">${icon('check')}<span>ข้อมูลบัญชีสินค้าอยู่ภายใต้ Row Level Security และไม่เปิดให้อ่านผ่านรายการสินค้าสาธารณะ</span></li></ul></section>
  </main>`;
}

function adminTabs() {
  const tabs = [
    ['categories', 'หมวดหมู่', 'layers'],
    ['products', 'สินค้า', 'bag'],
    ['orders', 'คำสั่งซื้อ', 'check'],
    ['wallet', 'กระเป๋าเงิน', 'wallet'],
    ['admin', 'ADMIN', 'shield', true],
  ];
  return `<nav class="admin-tabs" aria-label="เมนูจัดการร้านค้า">${tabs.map(([section, label, iconName, disabled]) =>
    `<button class="admin-tab ${activeAdminSection === section ? 'is-active' : ''}" type="button" data-action="admin-section" data-section="${section}" aria-current="${activeAdminSection === section ? 'page' : 'false'}" ${disabled ? 'disabled title="ยังไม่มีเนื้อหาในส่วนนี้"' : ''}>${icon(iconName)}<span>${label}</span></button>`
  ).join('')}</nav>`;
}

function adminView() {
  const data = adminData;
  const allProducts = data ? data.products : [];
  const allCategories = data ? data.categories : [];
  const allOrders = data ? data.orders : [];
  const transactions = data ? data.transactions : [];

  return `<main class="shell page admin-page">${breadcrumb('แอดมิน')}
    ${adminTabs()}
    ${adminDataError ? `<div class="notice-card admin-load-error"><span class="notice-icon">${icon('info')}</span><div><h2>โหลดข้อมูลแอดมินไม่สำเร็จ</h2><p>${escapeHtml(adminDataError)}</p><button class="button button-small" type="button" data-action="admin-refresh">ลองโหลดอีกครั้ง</button></div></div>` : ''}
    ${adminDataLoading && !data ? `<div class="notice-card"><span class="notice-icon">${icon('clock')}</span><div><h2>กำลังโหลดข้อมูล</h2><p>กำลังดึงข้อมูลสินค้ากับรายการล่าสุดจาก Supabase</p></div></div>` : ''}
    ${!data && !adminDataLoading && !adminDataError ? `<div class="notice-card"><span class="notice-icon">${icon('shield')}</span><div><h2>ข้อมูลแอดมินยังไม่พร้อม</h2><p>ตรวจสอบการเชื่อมต่อและสิทธิ์ผู้ดูแลระบบ แล้วลองใหม่อีกครั้ง</p><button class="button button-small" type="button" data-action="admin-refresh">โหลดข้อมูล</button></div></div>` : ''}
    ${data ? `
      ${activeAdminSection === 'categories' ? `<section class="admin-section" aria-labelledby="admin-categories-title">
        <div class="section-heading"><h2 id="admin-categories-title">จัดการหมวดหมู่</h2><span class="section-rule"></span><button class="button button-small button-primary" type="button" data-action="admin-category-add">${icon('plus')}เพิ่มหมวดหมู่</button></div>
        ${allCategories.length ? `<p class="admin-category-help">เรียงจากบนลงล่างตามหน้าร้าน ใช้ปุ่มเลื่อนเพื่อจัดลำดับ</p><div class="admin-category-list">${allCategories.map((category, index) => adminCategoryRow(category, allProducts, index, allCategories.length)).join('')}</div>` : '<div class="empty-state">ยังไม่มีหมวดหมู่ เพิ่มหมวดหมู่เพื่อเริ่มจัดสินค้า</div>'}
      </section>` : ''}
      ${activeAdminSection === 'products' ? `<section class="admin-section" aria-labelledby="admin-products-title">
        <div class="section-heading"><h2 id="admin-products-title">จัดการสินค้า</h2><span class="section-rule"></span><span class="section-count">${allProducts.length} รายการ</span><button class="button button-small button-primary" type="button" data-action="admin-product-add">${icon('plus')}เพิ่มสินค้า</button></div>
        ${adminProductTable(allProducts, allCategories)}
      </section>` : ''}
      ${activeAdminSection === 'orders' ? `<section class="admin-section" aria-labelledby="admin-orders-title">
        <div class="section-heading"><h2 id="admin-orders-title">คำสั่งซื้อล่าสุด</h2><span class="section-rule"></span><span class="section-count">แสดงสูงสุด 50 รายการ</span></div>
        ${adminOrdersTable(allOrders, data.profiles)}
      </section>` : ''}
      ${activeAdminSection === 'wallet' ? `<section class="admin-section" aria-labelledby="admin-wallet-title">
        <div class="section-heading"><h2 id="admin-wallet-title">รายการกระเป๋าเงิน</h2><span class="section-rule"></span><span class="section-count">แสดงสูงสุด 50 รายการ · ใช้ซื้อสินค้าได้ · ถอนเงินไม่ได้</span><button class="button button-small button-primary" type="button" data-action="admin-wallet-grant">${icon('plus')}ให้เครดิต</button></div>
        ${adminWalletTable(transactions, data.profiles)}
      </section>` : ''}
    ` : ''}
  </main>`;
}

function adminCategoryRow(category, allProducts, index, total) {
  const productCount = allProducts.filter((product) => product.category_id === category.id).length;
  const categoryId = escapeHtml(category.id);
  const title = escapeHtml(category.title);
  const saving = adminCategoryOrderSaving ? 'disabled' : '';
  return `<article class="admin-category-row">
    <span class="admin-category-rank" aria-label="ลำดับที่ ${index + 1}">${String(index + 1).padStart(2, '0')}</span>
    <div class="admin-category-copy"><strong>${title}</strong><small>${escapeHtml(category.subtitle || 'ไม่มีคำอธิบาย')}</small></div>
    <div class="admin-category-meta"><span>${productCount} สินค้า</span><span class="admin-status ${category.is_active ? 'admin-status--active' : 'admin-status--archived'}">${category.is_active ? 'แสดงบนหน้าร้าน' : 'ซ่อนอยู่'}</span></div>
    <div class="admin-category-controls">
      <div class="admin-category-order-actions">
        <button class="button button-small" type="button" data-action="admin-category-move" data-direction="-1" data-id="${categoryId}" aria-label="เลื่อนหมวดหมู่ ${title} ขึ้น" ${index === 0 || adminCategoryOrderSaving ? 'disabled' : ''}>เลื่อนขึ้น</button>
        <button class="button button-small" type="button" data-action="admin-category-move" data-direction="1" data-id="${categoryId}" aria-label="เลื่อนหมวดหมู่ ${title} ลง" ${index === total - 1 || adminCategoryOrderSaving ? 'disabled' : ''}>เลื่อนลง</button>
      </div>
      <div class="admin-row-actions"><button class="button button-small" type="button" data-action="admin-category-edit" data-id="${categoryId}" ${saving}>แก้ไข</button><button class="button button-small button-danger" type="button" data-action="admin-category-delete" data-id="${categoryId}" ${saving}>ลบ</button></div>
    </div>
  </article>`;
}

function adminProductTable(allProducts, allCategories) {
  if (!allProducts.length) return '<div class="empty-state">ยังไม่มีสินค้า กด “เพิ่มสินค้า” เพื่อเริ่มต้น</div>';
  const categoryNames = new Map(allCategories.map((category) => [category.id, category.title]));
  return `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>สินค้า</th><th>หมวดหมู่</th><th>ราคา</th><th>สต็อก</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>${allProducts.map((product) => `<tr>
    <td><div class="admin-product-cell">${product.image_url ? `<img src="${escapeHtml(product.image_url)}" alt="" loading="lazy">` : ''}<span><strong>${escapeHtml(product.title)}</strong><small>${escapeHtml(product.tag || '')}</small></span></div></td>
    <td>${escapeHtml(categoryNames.get(product.category_id) || product.category_id)}</td>
    <td>${money(product.price)}${product.old_price ? `<small>ราคาเดิม ${money(product.old_price)}</small>` : ''}</td>
    <td>${Number(product.stock)}</td>
    <td><span class="admin-status admin-status--${escapeHtml(product.status)}">${adminProductStatus(product.status)}</span></td>
    <td><div class="admin-row-actions"><button class="button button-small button-primary" type="button" data-action="admin-product-add-options" data-id="${escapeHtml(product.id)}" aria-label="เลือกวิธีเพิ่มให้ ${escapeHtml(product.title)}">${icon('plus')}เพิ่ม</button><button class="button button-small" type="button" data-action="admin-product-edit" data-id="${escapeHtml(product.id)}">แก้ไข</button><button class="button button-small button-danger" type="button" data-action="admin-product-delete" data-id="${escapeHtml(product.id)}">ลบ</button></div></td>
  </tr>`).join('')}</tbody></table></div>`;
}

function adminProductStatus(status) {
  return productStatusLabel(status);
}

function openAdminProductAddOptions(productId) {
  const product = adminData?.products.find((item) => item.id === productId);
  if (!product) return;
  const credentialsEnabled = product.credentials_enabled === true;
  const canAddQuantity = !credentialsEnabled;
  const canAddCredential = credentialsEnabled || Number(product.stock) === 0;
  overlayRoot.innerHTML = `<div class="overlay-backdrop" data-action="backdrop-close"><section class="dialog-card admin-dialog admin-add-options-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-add-options-title">
    <button class="icon-button dialog-close" type="button" data-action="close-overlay" aria-label="ปิด">${icon('close')}</button>
    <div class="admin-dialog-content"><div class="eyebrow">INVENTORY MANAGEMENT</div><h2 id="admin-add-options-title">เลือกวิธีเพิ่มสินค้า</h2>
      <p class="admin-credential-add-copy"><strong>${escapeHtml(product.title)}</strong><span>เลือกว่าจะเพิ่มจำนวนสต็อก หรือเพิ่มบัญชีสำหรับจัดส่งให้ผู้ซื้อ</span></p>
      <div class="admin-add-options">
        <button class="admin-add-option" type="button" data-action="admin-product-add-mode" data-mode="quantity" data-id="${escapeHtml(product.id)}" ${canAddQuantity ? '' : 'disabled'}>
          <span class="admin-add-option-icon">${icon('layers')}</span><span class="admin-add-option-copy"><strong>เพิ่มจำนวนสินค้า</strong><small>${canAddQuantity ? 'เพิ่มสต็อกตามจำนวนที่ระบุ โดยไม่ใช้ข้อมูลบัญชี' : 'สินค้านี้ต้องมีบัญชีต่อชิ้น กรุณาเลือกเพิ่มบัญชี'}</small></span>${icon('arrowRight', 'admin-add-option-arrow')}
        </button>
        <button class="admin-add-option" type="button" data-action="admin-product-add-mode" data-mode="credential" data-id="${escapeHtml(product.id)}" ${canAddCredential ? '' : 'disabled'}>
          <span class="admin-add-option-icon admin-add-option-icon--credential">${icon('shield')}</span><span class="admin-add-option-copy"><strong>เพิ่มข้อมูลบัญชี</strong><small>${canAddCredential ? 'กรอกชื่อไอดี รหัสไอดี ชื่อเมล และรหัสเมล เพิ่ม 1 ชิ้น' : 'สินค้ามีสต็อกเดิม กรุณาเปิดข้อมูลบัญชีและจัดชุดข้อมูลให้ครบก่อน'}</small></span>${icon('arrowRight', 'admin-add-option-arrow')}
        </button>
      </div>
    </div>
  </section></div>`;
  overlayRoot.querySelector('[data-action="admin-product-add-mode"]:not(:disabled)')?.focus();
}

function openAdminProductStockForm(productId) {
  const product = adminData?.products.find((item) => item.id === productId);
  if (!product || product.credentials_enabled) return;
  overlayRoot.innerHTML = `<div class="overlay-backdrop" data-action="backdrop-close"><section class="dialog-card admin-dialog admin-stock-add-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-stock-add-title">
    <button class="icon-button dialog-close" type="button" data-action="close-overlay" aria-label="ปิด">${icon('close')}</button>
    <div class="admin-dialog-content"><div class="eyebrow">INVENTORY MANAGEMENT</div><h2 id="admin-stock-add-title">เพิ่มจำนวนสินค้า</h2>
      <p class="admin-credential-add-copy"><strong>${escapeHtml(product.title)}</strong><span>ระบุจำนวนชิ้นที่ต้องการเพิ่ม ระบบจะบวกเข้ากับสต็อกปัจจุบัน</span></p>
      <form class="admin-form" data-form="admin-product-stock-add" data-product-id="${escapeHtml(product.id)}">
        <div class="field"><label for="admin-add-stock-quantity">จำนวนที่เพิ่ม</label><input id="admin-add-stock-quantity" name="quantity" type="number" min="1" step="1" value="1" required></div>
        <div class="admin-form-actions"><button class="button" type="button" data-action="close-overlay">ยกเลิก</button><button class="button button-primary" type="submit">${icon('plus')}เพิ่มจำนวน</button></div>
      </form>
    </div>
  </section></div>`;
  overlayRoot.querySelector('#admin-add-stock-quantity')?.focus();
}

function openAdminCredentialAddForm(productId) {
  const product = adminData?.products.find((item) => item.id === productId);
  if (!product) return;
  if (!product.credentials_enabled && Number(product.stock) > 0) {
    showToast('สินค้านี้มีสต็อกเดิมอยู่ กรุณาแก้ไขสินค้าและเปิดใช้ข้อมูลบัญชีก่อน', 'info');
    return;
  }
  overlayRoot.innerHTML = `<div class="overlay-backdrop" data-action="backdrop-close"><section class="dialog-card admin-dialog admin-credential-add-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-credential-add-title">
    <button class="icon-button dialog-close" type="button" data-action="close-overlay" aria-label="ปิด">${icon('close')}</button>
    <div class="admin-dialog-content"><div class="eyebrow">INVENTORY MANAGEMENT</div><h2 id="admin-credential-add-title">เพิ่มบัญชีสินค้า</h2>
      <p class="admin-credential-add-copy"><strong>${escapeHtml(product.title)}</strong><span>กรอกข้อมูลหนึ่งชุดเพื่อเพิ่มสต็อกอีก 1 ชิ้น ระบบจะส่งข้อมูลนี้ให้ผู้ซื้อหลังชำระด้วยเครดิต</span></p>
      <form class="admin-form" data-form="admin-product-credential-add" data-product-id="${escapeHtml(product.id)}">
        <div class="admin-form-grid">
          <div class="field"><label for="admin-add-credential-id-name">ชื่อไอดี</label><input id="admin-add-credential-id-name" name="id_name" maxlength="500" autocomplete="off" required></div>
          <div class="field"><label for="admin-add-credential-id-password">รหัสไอดี</label><input id="admin-add-credential-id-password" name="id_password" type="password" maxlength="500" autocomplete="new-password" required></div>
          <div class="field"><label for="admin-add-credential-email-name">ชื่อเมล</label><input id="admin-add-credential-email-name" name="email_name" maxlength="500" autocomplete="off" required></div>
          <div class="field"><label for="admin-add-credential-email-password">รหัสเมล</label><input id="admin-add-credential-email-password" name="email_password" type="password" maxlength="500" autocomplete="new-password" required></div>
        </div>
        <div class="admin-form-actions"><button class="button" type="button" data-action="close-overlay">ยกเลิก</button><button class="button button-primary" type="submit">${icon('plus')}เพิ่ม 1 ชิ้น</button></div>
      </form>
    </div>
  </section></div>`;
  overlayRoot.querySelector('#admin-add-credential-id-name')?.focus();
}

function adminOrderStatus(status) {
  return ({ pending: 'รอดำเนินการ', paid: 'ชำระแล้ว', cancelled: 'ยกเลิก', refunded: 'คืนเงิน' })[status] || status;
}

function adminOrdersTable(orders, profiles) {
  if (!orders.length) return '<div class="empty-state">ยังไม่มีคำสั่งซื้อ</div>';
  const profileNames = new Map(profiles.map((profile) => [profile.id, profile.display_name]));
  return `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>คำสั่งซื้อ</th><th>ผู้ซื้อ</th><th>สินค้า</th><th>ยอดรวม</th><th>สถานะ</th><th>วันที่</th></tr></thead><tbody>${orders.map((order) => {
    const items = order.order_items || [];
    const productNames = items.map((item) => `${item.product_title} ×${item.quantity}`).join(', ');
    return `<tr><td><strong>#${escapeHtml(order.id.slice(0, 8))}</strong></td><td>${escapeHtml(profileNames.get(order.user_id) || 'สมาชิก')}</td><td>${escapeHtml(productNames || 'ไม่มีรายละเอียดสินค้า')}</td><td>${money(order.total)}</td><td><span class="admin-status admin-status--${escapeHtml(order.status)}">${adminOrderStatus(order.status)}</span></td><td>${formatAdminDate(order.created_at)}</td></tr>`;
  }).join('')}</tbody></table></div>`;
}

function adminWalletTable(transactions, profiles) {
  if (!transactions.length) return '<div class="empty-state">ยังไม่มีรายการกระเป๋าเงิน</div>';
  const profileNames = new Map(profiles.map((profile) => [profile.id, profile.display_name]));
  const typeNames = { topup: 'เติมเงิน', purchase: 'ซื้อสินค้า', refund: 'คืนเงิน', adjustment: 'ให้เครดิตโดยแอดมิน' };
  return `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>สมาชิก</th><th>ประเภท</th><th>ยอดเงิน</th><th>สถานะ</th><th>หมายเหตุ</th><th>วันที่</th></tr></thead><tbody>${transactions.map((transaction) => `<tr>
    <td>${escapeHtml(profileNames.get(transaction.user_id) || 'สมาชิก')}</td><td>${typeNames[transaction.type] || escapeHtml(transaction.type)}</td><td>${money(transaction.amount)}</td>
    <td><span class="admin-status admin-status--${escapeHtml(transaction.status)}">${escapeHtml(transaction.status)}</span></td><td>${escapeHtml(transaction.note || '—')}</td><td>${formatAdminDate(transaction.created_at)}</td>
  </tr>`).join('')}</tbody></table></div>`;
}

function openAdminWalletGrantForm() {
  if (currentUserRole !== 'admin') return;
  dismissAdminWalletRecipientSuggestions();
  overlayRoot.innerHTML = `<div class="overlay-backdrop" data-action="backdrop-close"><section class="dialog-card admin-dialog admin-wallet-grant-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-wallet-grant-title">
    <button class="icon-button dialog-close" type="button" data-action="close-overlay" aria-label="ปิด">${icon('close')}</button>
    <div class="admin-dialog-content"><div class="eyebrow">WALLET CREDIT</div><h2 id="admin-wallet-grant-title">ให้เครดิตสมาชิก</h2>
      <p class="admin-credential-add-copy"><span>ค้นหาสมาชิกด้วยชื่อหรืออีเมล แล้วเลือกบัญชีเพื่อให้เครดิต เครดิตใช้ซื้อสินค้าในร้านได้ แต่ถอนไปเป็นเงินสดไม่ได้</span></p>
      <form class="admin-form" data-form="admin-wallet-grant">
        <div class="field admin-wallet-recipient-field"><label for="admin-wallet-grant-email">ค้นหาสมาชิก (ชื่อหรืออีเมล)</label><div class="admin-wallet-recipient-input-wrap"><input id="admin-wallet-grant-email" name="email" type="text" maxlength="320" autocomplete="off" placeholder="พิมพ์ชื่อหรืออีเมล" aria-autocomplete="list" aria-controls="admin-wallet-recipient-options" required><div class="admin-wallet-recipient-suggestions" id="admin-wallet-recipient-options" role="listbox" aria-label="รายชื่อสมาชิก" hidden></div></div><small class="field-hint">พิมพ์อย่างน้อย 2 ตัวอักษร แล้วเลือกบัญชีจากรายการ</small></div>
        <div class="field"><label for="admin-wallet-grant-amount">จำนวนเครดิต (บาท)</label><input id="admin-wallet-grant-amount" name="amount" type="number" min="0.01" max="9999999999.99" step="0.01" inputmode="decimal" required></div>
        <div class="admin-form-actions"><button class="button" type="button" data-action="close-overlay">ยกเลิก</button><button class="button button-primary" type="submit">${icon('plus')}ให้เครดิต</button></div>
      </form>
    </div>
  </section></div>`;
  overlayRoot.querySelector('#admin-wallet-grant-email')?.focus();
}

function dismissAdminWalletRecipientSuggestions() {
  if (adminWalletRecipientSearchTimer !== null) {
    window.clearTimeout(adminWalletRecipientSearchTimer);
    adminWalletRecipientSearchTimer = null;
  }
  adminWalletRecipientSearchRequestId += 1;
  const suggestions = overlayRoot.querySelector('#admin-wallet-recipient-options');
  if (suggestions) {
    suggestions.hidden = true;
    suggestions.innerHTML = '';
  }
}

function scheduleAdminWalletRecipientSearch(input) {
  if (adminWalletRecipientSearchTimer !== null) {
    window.clearTimeout(adminWalletRecipientSearchTimer);
    adminWalletRecipientSearchTimer = null;
  }
  const requestId = ++adminWalletRecipientSearchRequestId;
  const query = input.value.trim();
  const suggestions = overlayRoot.querySelector('#admin-wallet-recipient-options');
  if (!suggestions) return;
  if (query.length < 2) {
    suggestions.hidden = true;
    suggestions.innerHTML = '';
    return;
  }
  suggestions.hidden = false;
  suggestions.innerHTML = '<div class="admin-wallet-recipient-message" role="status">กำลังค้นหารายชื่อ…</div>';
  adminWalletRecipientSearchTimer = window.setTimeout(() => {
    adminWalletRecipientSearchTimer = null;
    searchAdminWalletRecipients(query, requestId);
  }, 250);
}

async function searchAdminWalletRecipients(query, requestId) {
  if (requestId !== adminWalletRecipientSearchRequestId) return;
  const input = overlayRoot.querySelector('#admin-wallet-grant-email');
  const suggestions = overlayRoot.querySelector('#admin-wallet-recipient-options');
  if (!input || !suggestions || input.value.trim() !== query) return;
  try {
    if (!supabaseClient) throw new Error('ยังไม่ได้เชื่อมต่อฐานข้อมูล');
    const { data, error } = await supabaseClient.rpc('admin_search_wallet_recipients', {
      p_query: query,
    });
    if (error) throw error;
    if (requestId !== adminWalletRecipientSearchRequestId
      || overlayRoot.querySelector('#admin-wallet-grant-email')?.value.trim() !== query) return;
    if (!Array.isArray(data)) throw new Error('รูปแบบผลการค้นหาบัญชีไม่ถูกต้อง');
    suggestions.innerHTML = data.length
      ? data.map((recipient) => {
        if (!recipient.email) throw new Error('ข้อมูลอีเมลบัญชีไม่ถูกต้อง');
        const name = recipient.display_name || 'สมาชิก';
        const email = String(recipient.email);
        return `<button class="admin-wallet-recipient-option" type="button" role="option" aria-selected="false" data-action="admin-wallet-recipient-select" data-email="${escapeHtml(email)}"><span class="admin-wallet-recipient-copy"><strong>${escapeHtml(name)}</strong><small>${escapeHtml(email)}</small></span>${icon('check')}</button>`;
      }).join('')
      : '<div class="admin-wallet-recipient-message" role="status">ไม่พบรายชื่อที่ตรงกับคำค้น</div>';
    suggestions.hidden = false;
  } catch (error) {
    if (requestId !== adminWalletRecipientSearchRequestId) return;
    suggestions.innerHTML = `<div class="admin-wallet-recipient-message admin-wallet-recipient-message--error" role="status">ค้นหารายชื่อไม่สำเร็จ: ${escapeHtml(authErrorMessage(error))}</div>`;
    suggestions.hidden = false;
  }
}

function formatAdminDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' });
}

function openAdminProductForm(product = null) {
  if (!adminData || !adminData.categories.length) {
    showToast('เพิ่มหมวดหมู่ก่อนจึงจะเพิ่มสินค้าได้', 'error');
    return;
  }
  const credentialsEnabled = product?.credentials_enabled === true;
  const credentials = product?.credentials || [];
  const credentialRows = credentials.length ? credentials : (credentialsEnabled ? [{}] : []);
  const categoryOptions = adminData.categories
    .map((category) => `<option value="${escapeHtml(category.id)}" ${product?.category_id === category.id ? 'selected' : ''}>${escapeHtml(category.title)}</option>`)
    .join('');
  overlayRoot.innerHTML = `<div class="overlay-backdrop" data-action="backdrop-close"><section class="dialog-card admin-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-product-form-title">
    <button class="icon-button dialog-close" type="button" data-action="close-overlay" aria-label="ปิด">${icon('close')}</button>
    <div class="admin-dialog-content"><div class="eyebrow">PRODUCT MANAGEMENT</div><h2 id="admin-product-form-title">${product ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่'}</h2>
      <form class="admin-form" data-form="admin-product" data-product-id="${product ? escapeHtml(product.id) : ''}">
        <div class="field"><label for="admin-product-title">ชื่อสินค้า</label><input id="admin-product-title" name="title" maxlength="160" value="${escapeHtml(product?.title || '')}" required></div>
        <div class="admin-form-grid">
          <div class="field"><label for="admin-product-category">หมวดหมู่</label><select id="admin-product-category" name="category_id" required>${categoryOptions}</select></div>
          <div class="field"><label for="admin-product-status">สถานะ</label><select id="admin-product-status" name="status"><option value="draft" ${product?.status === 'draft' || !product ? 'selected' : ''}>ไม่พร้อมขาย</option><option value="active" ${product?.status === 'active' ? 'selected' : ''}>พร้อมขาย</option><option value="archived" ${product?.status === 'archived' ? 'selected' : ''}>เก็บไว้ถาวร</option></select></div>
        </div>
        <label class="admin-toggle"><input type="checkbox" name="credentials_enabled" data-action="toggle-product-credentials" ${credentialsEnabled ? 'checked' : ''}><span class="admin-toggle-track" aria-hidden="true"></span><span>เปิดใช้ข้อมูลบัญชีสำหรับสินค้านี้</span></label>
        <section class="admin-credentials" data-product-credentials aria-label="ข้อมูลบัญชีสำหรับจัดส่ง" ${credentialsEnabled ? '' : 'hidden'}>
          <div class="admin-credentials-heading"><strong>ข้อมูลบัญชีต่อชิ้น</strong><small>แต่ละชุดจะถูกส่งให้ผู้ซื้อหนึ่งครั้งหลังชำระด้วยเครดิต</small></div>
          <div class="admin-credential-list">${credentialRows.map((credential) => adminCredentialRow(credential)).join('')}</div>
          <button class="button button-small" type="button" data-action="admin-credential-add">${icon('plus')}เพิ่มชุดบัญชี</button>
        </section>
        <div class="field"><label for="admin-product-description">รายละเอียด</label><textarea id="admin-product-description" name="description" maxlength="2000">${escapeHtml(product?.description || '')}</textarea></div>
        <div class="admin-form-grid admin-form-grid--three">
          <div class="field"><label for="admin-product-price">ราคา (บาท)</label><input id="admin-product-price" name="price" type="number" min="0" step="0.01" value="${product ? escapeHtml(product.price) : ''}" required></div>
          <div class="field"><label for="admin-product-old-price">ราคาเดิม (ไม่บังคับ)</label><input id="admin-product-old-price" name="old_price" type="number" min="0" step="0.01" value="${product?.old_price == null ? '' : escapeHtml(product.old_price)}"></div>
          <div class="field"><label for="admin-product-stock">สต็อก</label><input id="admin-product-stock" name="stock" type="number" min="0" step="1" value="${product ? escapeHtml(product.stock) : '0'}" required></div>
        </div>
        <div class="field"><label for="admin-product-tag">ป้ายสินค้า</label><input id="admin-product-tag" name="tag" maxlength="80" value="${escapeHtml(product?.tag || 'สินค้าใหม่')}"></div>
        <div class="admin-form-grid">
          <div class="field"><label for="admin-product-cover">สีปก</label><select id="admin-product-cover" name="cover">${[['', 'ฟ้า'], ['violet', 'ม่วง'], ['amber', 'ทอง'], ['rose', 'ชมพู'], ['green', 'เขียว']].map(([value, label]) => `<option value="${value}" ${product?.cover === value ? 'selected' : ''}>${label}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label for="admin-product-image">รูปสินค้า (JPEG, PNG หรือ WebP ไม่เกิน 5 MB)</label><div class="admin-file-picker"><input class="admin-file-input" id="admin-product-image" name="image" type="file" accept="image/jpeg,image/png,image/webp"><label class="admin-file-button" for="admin-product-image">เลือกไฟล์</label><span class="admin-file-name" aria-live="polite">ยังไม่ได้เลือกไฟล์</span></div>${product?.image_url ? `<img class="admin-image-preview" src="${escapeHtml(product.image_url)}" alt="รูปสินค้าปัจจุบัน"><label class="admin-checkbox"><input type="checkbox" name="remove_image">นำรูปปัจจุบันออก</label>` : ''}</div>
        <div class="admin-form-actions"><button class="button" type="button" data-action="close-overlay">ยกเลิก</button><button class="button button-primary" type="submit">${product ? 'บันทึกการแก้ไข' : 'เพิ่มสินค้า'}</button></div>
      </form>
    </div>
  </section></div>`;
}

function openAdminCategoryForm(category = null) {
  overlayRoot.innerHTML = `<div class="overlay-backdrop" data-action="backdrop-close"><section class="dialog-card admin-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-category-form-title">
    <button class="icon-button dialog-close" type="button" data-action="close-overlay" aria-label="ปิด">${icon('close')}</button>
    <div class="admin-dialog-content"><div class="eyebrow">CATEGORY MANAGEMENT</div><h2 id="admin-category-form-title">${category ? 'แก้ไขหมวดหมู่' : 'เพิ่มหมวดหมู่ใหม่'}</h2>
      <form class="admin-form" data-form="admin-category" data-category-id="${category ? escapeHtml(category.id) : ''}">
        <div class="admin-form-grid">
          <div class="field"><label for="admin-category-id">รหัสหมวดหมู่</label><input id="admin-category-id" name="id" maxlength="50" pattern="[a-zA-Z0-9_-]+" value="${escapeHtml(category?.id || '')}" ${category ? 'disabled' : 'required'}></div>
          <div class="field"><label for="admin-category-title">ชื่อหมวดหมู่</label><input id="admin-category-title" name="title" maxlength="120" value="${escapeHtml(category?.title || '')}" required></div>
        </div>
        <div class="field"><label for="admin-category-subtitle">คำอธิบาย</label><input id="admin-category-subtitle" name="subtitle" maxlength="240" value="${escapeHtml(category?.subtitle || '')}"></div>
        <div class="field"><label for="admin-category-art">ข้อความบนภาพ</label><input id="admin-category-art" name="art" maxlength="80" value="${escapeHtml(category?.art || '')}"></div>
        <div class="field"><label for="admin-category-color">โทนสี</label><select id="admin-category-color" name="color"><option value="" ${!category?.color ? 'selected' : ''}>ฟ้า</option><option value="violet" ${category?.color === 'violet' ? 'selected' : ''}>ม่วง</option><option value="amber" ${category?.color === 'amber' ? 'selected' : ''}>ทอง</option></select></div>
        <div class="field"><label for="admin-category-banner">แบนเนอร์หมวดหมู่</label><div class="admin-file-picker"><input class="admin-file-input" id="admin-category-banner" name="banner" type="file" accept="image/jpeg,image/png,image/webp"><label class="admin-file-button" for="admin-category-banner">เลือกไฟล์</label><span class="admin-file-name" aria-live="polite">ยังไม่ได้เลือกไฟล์</span></div><small class="field-hint">แนะนำ 1200 × 300 พิกเซล (อัตราส่วน 4:1) · JPEG, PNG หรือ WebP · ไม่เกิน 5 MB</small>${category?.banner_url ? `<img class="admin-image-preview admin-banner-preview" src="${escapeHtml(category.banner_url)}" alt="แบนเนอร์หมวดหมู่ปัจจุบัน"><label class="admin-checkbox"><input type="checkbox" name="remove_banner">นำแบนเนอร์ปัจจุบันออก</label>` : ''}</div>
        <label class="admin-checkbox"><input type="checkbox" name="is_active" ${category?.is_active !== false ? 'checked' : ''}>แสดงหมวดหมู่บนหน้าร้าน</label>
        <div class="admin-form-actions"><button class="button" type="button" data-action="close-overlay">ยกเลิก</button><button class="button button-primary" type="submit">${category ? 'บันทึกการแก้ไข' : 'เพิ่มหมวดหมู่'}</button></div>
      </form>
    </div>
  </section></div>`;
}

async function refreshAdminDatasets() {
  const [storeResult] = await Promise.allSettled([loadStoreData(), loadAdminData()]);
  if (storeResult.status === 'rejected') {
    isStoreLoading = false;
    showToast(`โหลดสินค้าหน้าร้านไม่สำเร็จ: ${authErrorMessage(storeResult.reason)}`, 'error');
  }
}

function storageObjectPath(imageUrl) {
  if (!imageUrl) return null;
  try {
    const url = new URL(imageUrl);
    const marker = '/storage/v1/object/public/product-images/';
    const markerIndex = url.pathname.indexOf(marker);
    return markerIndex < 0 ? null : decodeURIComponent(url.pathname.slice(markerIndex + marker.length));
  } catch {
    return null;
  }
}

function adminCredentialRow(credential = {}) {
  const rowId = window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const fields = [
    ['id_name', 'ชื่อไอดี', 'text'],
    ['id_password', 'รหัสไอดี', 'password'],
    ['email_name', 'ชื่อเมล', 'text'],
    ['email_password', 'รหัสเมล', 'password'],
  ];
  return `<div class="admin-credential-row">${fields.map(([name, label, type]) => `<div class="field"><label for="credential-${rowId}-${name}">${label}</label><input id="credential-${rowId}-${name}" name="credential_${name}" type="${type}" maxlength="500" autocomplete="${type === 'password' ? 'new-password' : 'off'}" value="${escapeHtml(credential[name] || '')}" required></div>`).join('')}<button class="button button-small button-danger" type="button" data-action="admin-credential-remove">นำชุดนี้ออก</button></div>`;
}

async function addAdminProductCredential(form) {
  if (!supabaseClient || currentUserRole !== 'admin') return;
  const product = adminData?.products.find((item) => item.id === form.dataset.productId);
  if (!product) {
    showToast('ไม่พบสินค้าที่ต้องการเพิ่มสต็อก กรุณาโหลดข้อมูลใหม่', 'error');
    return;
  }
  const values = new FormData(form);
  const credential = {
    id_name: String(values.get('id_name') || '').trim(),
    id_password: String(values.get('id_password') || ''),
    email_name: String(values.get('email_name') || '').trim(),
    email_password: String(values.get('email_password') || ''),
  };
  if (Object.values(credential).some((value) => !value.trim() || value.length > 500)) {
    showToast('กรอกข้อมูลบัญชีให้ครบทั้ง 4 ช่อง และไม่เกิน 500 ตัวอักษร', 'error');
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const { error } = await supabaseClient.rpc('admin_add_product_credential', {
      p_product_id: product.id,
      p_id_name: credential.id_name,
      p_id_password: credential.id_password,
      p_email_name: credential.email_name,
      p_email_password: credential.email_password,
    });
    if (error) throw error;
    closeOverlay();
    showToast(`เพิ่มบัญชีให้ “${product.title}” แล้ว · สต็อกเพิ่ม 1 ชิ้น`);
    await refreshAdminDatasets();
  } catch (error) {
    showToast(`เพิ่มบัญชีสินค้าไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  } finally {
    button.disabled = false;
  }
}

async function addAdminProductStock(form) {
  if (!supabaseClient || currentUserRole !== 'admin') return;
  const product = adminData?.products.find((item) => item.id === form.dataset.productId);
  const quantity = Number(new FormData(form).get('quantity'));
  if (!product) {
    showToast('ไม่พบสินค้าที่ต้องการเพิ่มสต็อก กรุณาโหลดข้อมูลใหม่', 'error');
    return;
  }
  if (product.credentials_enabled) {
    showToast('สินค้านี้จัดการสต็อกด้วยข้อมูลบัญชี กรุณาเลือกเพิ่มข้อมูลบัญชี', 'error');
    return;
  }
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    showToast('ระบุจำนวนสินค้าเป็นเลขจำนวนเต็มตั้งแต่ 1 ขึ้นไป', 'error');
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const { data, error } = await supabaseClient.rpc('admin_add_product_stock', {
      p_product_id: product.id,
      p_quantity: quantity,
    });
    if (error) throw error;
    closeOverlay();
    showToast(`เพิ่มสต็อก “${product.title}” แล้ว · คงเหลือ ${Number(data)} ชิ้น`);
    await refreshAdminDatasets();
  } catch (error) {
    showToast(`เพิ่มจำนวนสินค้าไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  } finally {
    button.disabled = false;
  }
}

async function grantAdminWalletCredit(form) {
  if (!supabaseClient || currentUserRole !== 'admin') return;
  const values = new FormData(form);
  const email = String(values.get('email') || '').trim();
  const amount = Number(values.get('amount'));
  if (!email || email.length > 320) {
    showToast('กรอกอีเมลบัญชีผู้รับให้ถูกต้อง', 'error');
    return;
  }
  if (!Number.isFinite(amount) || amount <= 0 || amount > 9999999999.99
    || Math.round(amount * 100) / 100 !== amount) {
    showToast('กรอกจำนวนเครดิตมากกว่า 0 และไม่เกิน 2 ตำแหน่งทศนิยม', 'error');
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const { data, error } = await supabaseClient.rpc('admin_grant_wallet_credit', {
      p_email: email,
      p_amount: amount,
    });
    if (error) throw error;
    const grant = Array.isArray(data) ? data[0] : null;
    if (!grant?.user_id) throw new Error('ไม่สามารถยืนยันรายการให้เครดิตได้ กรุณาตรวจสอบรายการกระเป๋าเงิน');
    closeOverlay();
    showToast(`ให้เครดิต ${money(amount)} ไปยัง ${email} แล้ว`);
    const refreshTasks = [loadAdminData()];
    if (grant.user_id === currentUser?.id) {
      walletHistoryRequestId += 1;
      walletHistory = [];
      walletHistoryLoading = false;
      walletHistoryLoaded = false;
      walletHistoryError = '';
      refreshTasks.push(loadWalletBalance());
    }
    await Promise.all(refreshTasks);
  } catch (error) {
    showToast(`ให้เครดิตไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  } finally {
    button.disabled = false;
  }
}

async function saveAdminProduct(form) {
  if (!supabaseClient || currentUserRole !== 'admin') return;
  const values = new FormData(form);
  const credentialsEnabled = values.has('credentials_enabled');
  const credentials = credentialsEnabled
    ? [...form.querySelectorAll('.admin-credential-row')].map((row) => ({
      id_name: row.querySelector('[name="credential_id_name"]').value.trim(),
      id_password: row.querySelector('[name="credential_id_password"]').value,
      email_name: row.querySelector('[name="credential_email_name"]').value.trim(),
      email_password: row.querySelector('[name="credential_email_password"]').value,
    }))
    : [];
  const price = Number(values.get('price'));
  const oldPriceRaw = String(values.get('old_price') || '').trim();
  const oldPrice = oldPriceRaw ? Number(oldPriceRaw) : null;
  const stock = Number(values.get('stock'));
  const imageFile = form.querySelector('input[name="image"]').files[0];
  if (!Number.isFinite(price) || price < 0 || !Number.isInteger(stock) || stock < 0
    || (oldPrice !== null && (!Number.isFinite(oldPrice) || oldPrice < price))) {
    showToast('ตรวจสอบราคา ราคาเดิม และสต็อกอีกครั้ง', 'error');
    return;
  }
  if (credentialsEnabled && (credentials.some((credential) => Object.values(credential).some((value) => !value.trim()))
    || stock !== credentials.length)) {
    showToast('ข้อมูลบัญชีต้องครบทั้ง 4 ช่อง และสต็อกต้องตรงกับจำนวนชุดบัญชี', 'error');
    return;
  }
  if (imageFile && (!['image/jpeg', 'image/png', 'image/webp'].includes(imageFile.type)
    || imageFile.size <= 0 || imageFile.size > 5 * 1024 * 1024)) {
    showToast('รูปต้องเป็น JPEG, PNG หรือ WebP และมีขนาดไม่เกิน 5 MB', 'error');
    return;
  }

  const productId = form.dataset.productId;
  const existingProduct = productId ? adminData?.products.find((item) => item.id === productId) : null;
  let imageUrl = values.has('remove_image') ? null : existingProduct?.image_url || null;
  let uploadedImagePath = null;

  const payload = {
    category_id: String(values.get('category_id')),
    title: String(values.get('title') || '').trim(),
    description: String(values.get('description') || '').trim(),
    price,
    old_price: oldPrice,
    stock,
    tag: String(values.get('tag') || '').trim() || 'สินค้าใหม่',
    icon: existingProduct?.icon || 'spark',
    cover: String(values.get('cover') || ''),
    status: String(values.get('status') || 'draft'),
    image_url: imageUrl,
    credentials_enabled: credentialsEnabled || existingProduct?.credentials_enabled === true,
  };
  if (!payload.title) {
    showToast('กรุณากรอกชื่อสินค้า', 'error');
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  let productSaved = false;
  try {
    if (imageFile) {
      const fileExtensions = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
      const fileId = window.crypto?.randomUUID
        ? window.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      uploadedImagePath = `${currentUser.id}/${fileId}.${fileExtensions[imageFile.type]}`;
      const { error: uploadError } = await supabaseClient.storage
        .from('product-images')
        .upload(uploadedImagePath, imageFile, { contentType: imageFile.type, upsert: false });
      if (uploadError) throw uploadError;
      imageUrl = supabaseClient.storage.from('product-images').getPublicUrl(uploadedImagePath).data.publicUrl;
      payload.image_url = imageUrl;
    }

    const result = productId
      ? await supabaseClient.from('products').update(payload).eq('id', productId)
      : await supabaseClient.from('products').insert(payload).select('id').single();
    if (result.error) throw result.error;
    productSaved = true;
    const savedProductId = productId || result.data.id;
    const { error: credentialError } = await supabaseClient.rpc('admin_set_product_credentials', {
      p_product_id: savedProductId,
      p_enabled: credentialsEnabled,
      p_credentials: credentials,
    });
    if (credentialError) throw credentialError;
    overlayRoot.innerHTML = '';
    showToast(productId ? 'บันทึกการแก้ไขสินค้าแล้ว' : 'เพิ่มสินค้าแล้ว');
    const previousImagePath = storageObjectPath(existingProduct?.image_url);
    if (previousImagePath && existingProduct.image_url !== imageUrl) {
      try {
        const { error: removeError } = await supabaseClient.storage.from('product-images').remove([previousImagePath]);
        if (removeError) showToast(`บันทึกสินค้าแล้ว แต่ลบรูปเก่าไม่สำเร็จ: ${authErrorMessage(removeError)}`, 'error');
      } catch (removeError) {
        showToast(`บันทึกสินค้าแล้ว แต่ลบรูปเก่าไม่สำเร็จ: ${authErrorMessage(removeError)}`, 'error');
      }
    }
    await refreshAdminDatasets();
  } catch (error) {
    if (!productSaved && uploadedImagePath) {
      try {
        const { error: cleanupError } = await supabaseClient.storage.from('product-images').remove([uploadedImagePath]);
        if (cleanupError) throw cleanupError;
      } catch (cleanupError) {
        showToast(`บันทึกสินค้าไม่สำเร็จ: ${authErrorMessage(error)} และลบรูปที่อัปโหลดไม่สำเร็จ: ${authErrorMessage(cleanupError)}`, 'error');
        return;
      }
    }
    showToast(productSaved
      ? `บันทึกสินค้าแล้ว แต่บันทึกข้อมูลบัญชีไม่สำเร็จ: ${authErrorMessage(error)}`
      : `บันทึกสินค้าไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  } finally {
    button.disabled = false;
  }
}

async function saveAdminCategory(form) {
  if (!supabaseClient || currentUserRole !== 'admin') return;
  const values = new FormData(form);
  const categoryId = form.dataset.categoryId;
  const bannerFile = form.querySelector('input[name="banner"]').files[0];
  const existingCategory = categoryId ? adminData?.categories.find((item) => item.id === categoryId) : null;
  const payload = {
    title: String(values.get('title') || '').trim(),
    subtitle: String(values.get('subtitle') || '').trim(),
    art: String(values.get('art') || '').trim(),
    color: String(values.get('color') || ''),
    sort_order: categoryId
      ? Number(existingCategory?.sort_order)
      : Math.max(0, ...(adminData?.categories || []).map((item) => Number(item.sort_order)).filter(Number.isFinite)) + 1,
    is_active: values.has('is_active'),
  };
  if (!categoryId) payload.icon = 'spark';
  if (!payload.title || !Number.isInteger(payload.sort_order)) {
    showToast('กรุณาตรวจสอบชื่อหมวดหมู่และลำดับการแสดง', 'error');
    return;
  }
  if (!categoryId) {
    payload.id = String(values.get('id') || '').trim();
    if (!/^[a-zA-Z0-9_-]{1,50}$/.test(payload.id)) {
      showToast('รหัสหมวดหมู่ใช้ได้เฉพาะตัวอักษร ตัวเลข ขีดกลาง และขีดล่าง', 'error');
      return;
    }
  }

  if (bannerFile && (!['image/jpeg', 'image/png', 'image/webp'].includes(bannerFile.type)
    || bannerFile.size <= 0 || bannerFile.size > 5 * 1024 * 1024)) {
    showToast('แบนเนอร์ต้องเป็น JPEG, PNG หรือ WebP และมีขนาดไม่เกิน 5 MB', 'error');
    return;
  }

  const targetCategoryId = categoryId || payload.id;
  let bannerUrl = values.has('remove_banner') ? null : existingCategory?.banner_url || null;
  let uploadedBannerPath = null;
  payload.banner_url = bannerUrl;

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  let categorySaved = false;
  try {
    if (bannerFile) {
      const fileExtensions = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
      const fileId = window.crypto?.randomUUID
        ? window.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      uploadedBannerPath = `categories/${targetCategoryId}/${fileId}.${fileExtensions[bannerFile.type]}`;
      const { error: uploadError } = await supabaseClient.storage
        .from('product-images')
        .upload(uploadedBannerPath, bannerFile, { contentType: bannerFile.type, upsert: false });
      if (uploadError) throw uploadError;
      bannerUrl = supabaseClient.storage.from('product-images').getPublicUrl(uploadedBannerPath).data.publicUrl;
      payload.banner_url = bannerUrl;
    }

    const result = categoryId
      ? await supabaseClient.from('categories').update(payload).eq('id', categoryId)
      : await supabaseClient.from('categories').insert(payload);
    if (result.error) throw result.error;
    categorySaved = true;
    overlayRoot.innerHTML = '';
    showToast(categoryId ? 'บันทึกหมวดหมู่แล้ว' : 'เพิ่มหมวดหมู่แล้ว');
    const previousBannerPath = storageObjectPath(existingCategory?.banner_url);
    if (previousBannerPath && existingCategory.banner_url !== bannerUrl) {
      try {
        const { error: removeError } = await supabaseClient.storage.from('product-images').remove([previousBannerPath]);
        if (removeError) showToast(`บันทึกหมวดหมู่แล้ว แต่ลบแบนเนอร์เก่าไม่สำเร็จ: ${authErrorMessage(removeError)}`, 'error');
      } catch (removeError) {
        showToast(`บันทึกหมวดหมู่แล้ว แต่ลบแบนเนอร์เก่าไม่สำเร็จ: ${authErrorMessage(removeError)}`, 'error');
      }
    }
    await refreshAdminDatasets();
  } catch (error) {
    if (categorySaved) {
      showToast(`บันทึกหมวดหมู่แล้ว แต่โหลดข้อมูลใหม่ไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
      return;
    } else if (uploadedBannerPath) {
      try {
        const { error: cleanupError } = await supabaseClient.storage.from('product-images').remove([uploadedBannerPath]);
        if (cleanupError) throw cleanupError;
      } catch (cleanupError) {
        showToast(`บันทึกหมวดหมู่ไม่สำเร็จ: ${authErrorMessage(error)} และลบแบนเนอร์ที่อัปโหลดไม่สำเร็จ: ${authErrorMessage(cleanupError)}`, 'error');
        return;
      }
    }
    showToast(`บันทึกหมวดหมู่ไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  } finally {
    button.disabled = false;
  }
}

async function moveAdminCategory(categoryId, direction) {
  if (!supabaseClient || currentUserRole !== 'admin' || !adminData || adminCategoryOrderSaving
    || ![-1, 1].includes(direction)) return;
  const orderedCategories = [...adminData.categories];
  const currentIndex = orderedCategories.findIndex((category) => category.id === categoryId);
  const nextIndex = currentIndex + direction;
  if (currentIndex < 0 || nextIndex < 0 || nextIndex >= orderedCategories.length) return;
  [orderedCategories[currentIndex], orderedCategories[nextIndex]] = [orderedCategories[nextIndex], orderedCategories[currentIndex]];

  adminCategoryOrderSaving = true;
  render();
  try {
    for (let index = 0; index < orderedCategories.length; index += 1) {
      const { data, error } = await supabaseClient.from('categories')
        .update({ sort_order: index + 1 })
        .eq('id', orderedCategories[index].id)
        .select('id');
      if (error) throw error;
      if (!data?.length) throw new Error('ไม่พบหมวดหมู่ที่ต้องการจัดเรียง กรุณาโหลดข้อมูลใหม่');
    }
    showToast('บันทึกลำดับหมวดหมู่แล้ว');
    await refreshAdminDatasets();
  } catch (error) {
    await refreshAdminDatasets();
    showToast(`จัดเรียงหมวดหมู่ไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  } finally {
    adminCategoryOrderSaving = false;
    render();
  }
}

async function deleteAdminProduct(productId) {
  const product = adminData?.products.find((item) => item.id === productId);
  if (!product) return;
  try {
    const { error } = await supabaseClient.from('products').delete().eq('id', productId);
    if (error) throw error;
    const imagePath = storageObjectPath(product.image_url);
    if (imagePath) {
      try {
        const { error: removeError } = await supabaseClient.storage.from('product-images').remove([imagePath]);
        if (removeError) showToast(`ลบสินค้าแล้ว แต่ลบรูปไม่สำเร็จ: ${authErrorMessage(removeError)}`, 'error');
      } catch (removeError) {
        showToast(`ลบสินค้าแล้ว แต่ลบรูปไม่สำเร็จ: ${authErrorMessage(removeError)}`, 'error');
      }
    }
    showToast('ลบสินค้าแล้ว');
    await refreshAdminDatasets();
  } catch (error) {
    showToast(`ลบสินค้าไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  }
}

async function deleteAdminCategory(categoryId) {
  const category = adminData?.categories.find((item) => item.id === categoryId);
  if (!category) return;
  let bannerCleanupError = null;
  try {
    const { error } = await supabaseClient.from('categories').delete().eq('id', categoryId);
    if (error) throw error;
    const bannerPath = storageObjectPath(category.banner_url);
    if (bannerPath) {
      try {
        const { error: removeError } = await supabaseClient.storage.from('product-images').remove([bannerPath]);
        if (removeError) bannerCleanupError = removeError;
      } catch (removeError) {
        bannerCleanupError = removeError;
      }
    }
    showToast(bannerCleanupError
      ? `ลบหมวดหมู่แล้ว แต่ลบแบนเนอร์ไม่สำเร็จ: ${authErrorMessage(bannerCleanupError)}`
      : 'ลบหมวดหมู่แล้ว', bannerCleanupError ? 'error' : 'success');
    await refreshAdminDatasets();
  } catch (error) {
    showToast(`ลบหมวดหมู่ไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  }
}

function openAdminDeleteConfirmation(type, id) {
  const isProduct = type === 'product';
  const record = isProduct
    ? adminData?.products.find((item) => item.id === id)
    : adminData?.categories.find((item) => item.id === id);
  if (!record) return;

  const kind = isProduct ? 'สินค้า' : 'หมวดหมู่';
  overlayReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  overlayRoot.innerHTML = `<div class="overlay-backdrop" data-action="backdrop-close"><section class="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="delete-confirm-title" aria-describedby="delete-confirm-description">
    <div class="confirm-dialog-icon">${icon('close')}</div>
    <div class="eyebrow">ยืนยันการลบ</div>
    <h2 id="delete-confirm-title">ลบ${kind}นี้หรือไม่?</h2>
    <p id="delete-confirm-description">โปรดยืนยันก่อนลบรายการนี้ออกจากร้าน</p>
    <div class="confirm-item-preview"><span class="confirm-item-icon">${icon(isProduct ? 'bag' : 'layers')}</span><span><small>${kind}ที่เลือก</small><strong>${escapeHtml(record.title)}</strong></span></div>
    <div class="confirm-warning"><span aria-hidden="true">!</span><p>การลบรายการนี้ไม่สามารถย้อนกลับได้</p></div>
    <div class="confirm-actions"><button class="button" type="button" data-action="close-overlay">ยกเลิก</button><button class="button button-danger-confirm" type="button" data-action="admin-delete-confirm" data-record-type="${type}" data-id="${escapeHtml(id)}">ยืนยันการลบ</button></div>
  </section></div>`;
  overlayRoot.querySelector('[data-action="close-overlay"]')?.focus();
}

function closeOverlay() {
  dismissAdminWalletRecipientSuggestions();
  overlayRoot.innerHTML = '';
  const returnFocus = overlayReturnFocus;
  overlayReturnFocus = null;
  if (returnFocus?.isConnected) returnFocus.focus();
}

function footer() {
  return `<footer class="site-footer"><div class="shell footer-inner"><span>© 2026 Bunny Store · Digital goods for creators</span><div class="footer-links"><a href="#/contact">ติดต่อเรา</a><a href="#/status">สถานะระบบ</a><a href="#/privacy">ความเป็นส่วนตัว</a></div></div></footer>`;
}

function render() {
  if (!window.location.hash) history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/home`);
  const adminAccessPending = route() === 'admin' && !authInitialized;
  if (adminAccessPending) {
    app.innerHTML = `${header()}<main class="shell page">${breadcrumb('แอดมิน')}<div class="notice-card"><span class="notice-icon">${icon('shield')}</span><div><h2>กำลังตรวจสอบสิทธิ์</h2><p>กรุณารอสักครู่</p></div></div></main>${footer()}`;
    overlayRoot.innerHTML = '';
    return;
  }
  const requiresLogin = authInitialized && ['topup', 'purchases', 'orders', 'wallet-history', 'profile'].includes(route()) && !currentUser;
  const requiresAdmin = authInitialized && route() === 'admin' && (!currentUser || currentUserRole !== 'admin');
  if (requiresLogin) history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/signin`);
  else if (requiresAdmin) history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/home`);
  if (route() === 'admin' && !requiresAdmin && !adminData && !adminDataLoading && !adminDataError) {
    loadAdminData();
  }
  const views = {
    home: homeView,
    store: storeView,
    product: productDetailView,
    status: statusView,
    groupbuy: groupbuyView,
    contact: contactView,
    topup: topupView,
    signin: () => authView(false),
    signup: () => authView(true),
    privacy: privacyView,
    admin: adminView,
    purchases: purchaseCredentialsView,
    orders: customerOrdersView,
    'wallet-history': walletHistoryView,
    profile: profileView,
  };
  const content = (views[route()] || notFoundView)();
  app.innerHTML = `${header()}${content}${footer()}`;
  overlayRoot.innerHTML = '';
  bindSearch();
  if (route() === 'purchases' && currentUser && !purchaseCredentialsLoaded && !purchaseCredentialsLoading) {
    loadPurchaseCredentials();
  }
  if (route() === 'orders' && currentUser && !customerOrdersLoaded && !customerOrdersLoading) {
    loadCustomerOrders();
  }
  if (route() === 'wallet-history' && currentUser && !walletHistoryLoaded && !walletHistoryLoading) {
    loadWalletHistory();
  }
  if (requiresLogin) showToast('กรุณาเข้าสู่ระบบก่อนใช้งาน', 'info', 'top');
  if (requiresAdmin) showToast('หน้านี้สำหรับผู้ดูแลระบบเท่านั้น', 'error', 'top');
}

function bindSearch() {
  const walletHistorySearch = document.querySelector('#wallet-history-search');
  if (walletHistorySearch) {
    const updateWalletHistoryResults = () => {
      const query = walletHistorySearch.value.trim().toLocaleLowerCase('th');
      const cards = [...document.querySelectorAll('.customer-wallet-history-card')];
      let visibleCount = 0;
      cards.forEach((card) => {
        const matches = !query || (card.dataset.search || '').includes(query);
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });
      const noResults = document.querySelector('.wallet-history-no-results');
      if (noResults) noResults.hidden = !query || visibleCount > 0 || !cards.length;
      const count = document.querySelector('#wallet-history-count');
      if (count) {
        count.textContent = query && cards.length
          ? `แสดง ${visibleCount} จาก ${cards.length} รายการ`
          : cards.length === 100 ? '100 รายการล่าสุด' : `${cards.length} รายการ`;
      }
    };
    walletHistorySearch.addEventListener('input', () => {
      walletHistorySearchTerm = walletHistorySearch.value;
      updateWalletHistoryResults();
    });
    updateWalletHistoryResults();
  }
  const customerOrdersSearch = document.querySelector('#customer-orders-search');
  if (customerOrdersSearch) {
    const updateCustomerOrderResults = () => {
      const query = customerOrdersSearch.value.trim().toLocaleLowerCase('th');
      const cards = [...document.querySelectorAll('.customer-history-card')];
      let visibleCount = 0;
      cards.forEach((card) => {
        const matches = !query || (card.dataset.search || '').includes(query);
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });
      const noResults = document.querySelector('.customer-orders-no-results');
      if (noResults) noResults.hidden = visibleCount > 0;
      const count = document.querySelector('#customer-orders-count');
      if (count) count.textContent = query ? `แสดง ${visibleCount} จาก ${cards.length} รายการ` : `ทั้งหมด ${cards.length} รายการ`;
    };
    customerOrdersSearch.addEventListener('input', () => {
      customerOrdersSearchTerm = customerOrdersSearch.value;
      updateCustomerOrderResults();
    });
    updateCustomerOrderResults();
  }
  const input = document.querySelector('#store-search');
  const sort = document.querySelector('#store-sort');
  if (sort) {
    sort.addEventListener('change', () => {
      currentStoreSort = sort.value;
      updateStoreResults(input?.value || '');
    });
  }
  if (!input) return;
  input.addEventListener('input', () => updateStoreResults(input.value));
}

function updateStoreResults(searchTerm) {
  const categoryGrid = document.querySelector('#store-category-grid');
  if (categoryGrid) {
    const query = searchTerm.trim().toLocaleLowerCase('th');
    const matches = categories.filter((category) => `${category.title} ${category.subtitle} ${category.art}`.toLocaleLowerCase('th').includes(query));
    categoryGrid.innerHTML = matches.length
      ? matches.map(storeCategoryCard).join('')
      : '<div class="empty-state">ไม่พบหมวดหมู่ที่ตรงกับคำค้นหา</div>';
    const count = document.querySelector('#category-result-count');
    if (count) count.textContent = String(matches.length);
    return;
  }
  const grid = document.querySelector('#product-grid');
  const resultCount = document.querySelector('#result-count');
  if (!grid || !resultCount) return;
  const query = searchTerm.trim().toLocaleLowerCase('th');
  const selected = currentFilter === 'all' ? products : products.filter((product) => product.category === currentFilter);
  const matches = selected.filter((product) => `${product.title} ${product.description} ${product.category}`.toLocaleLowerCase('th').includes(query));
  const sorted = sortStoreProducts(matches);
  grid.innerHTML = productGrid(sorted, query ? 'ไม่พบสินค้าที่ตรงกับคำค้นหา ลองค้นหาด้วยคำอื่นได้เลย' : 'ยังไม่มีสินค้าในร้าน');
  resultCount.textContent = String(matches.length);
}

function hasSupabaseConfig() {
  const config = window.BUNNY_SUPABASE_CONFIG;
  return Boolean(
    config
    && typeof config.url === 'string'
    && config.url.startsWith('https://')
    && !config.url.includes('YOUR_PROJECT')
    && typeof config.publishableKey === 'string'
    && config.publishableKey.trim()
    && !config.publishableKey.includes('YOUR_PUBLISHABLE_KEY'),
  );
}

async function loadStoreData() {
  isStoreLoading = true;
  render();
  const [categoryResult, productResult, memberCountResult, productSalesResult] = await Promise.all([
    supabaseClient.from('categories')
      .select('id, title, subtitle, art, banner_url, icon, color, sort_order')
      .eq('is_active', true)
      .order('sort_order'),
    supabaseClient.from('products')
      .select('id, category_id, title, description, price, old_price, stock, tag, icon, cover, image_url, status')
      .in('status', ['active', 'draft'])
      .order('created_at', { ascending: false }),
    supabaseClient.rpc('get_public_member_counts'),
    supabaseClient.rpc('get_public_product_sales'),
  ]);
  if (categoryResult.error) throw categoryResult.error;
  if (productResult.error) throw productResult.error;
  if (memberCountResult.error) {
    memberCounts = null;
    showToast(`โหลดจำนวนสมาชิกไม่สำเร็จ: ${authErrorMessage(memberCountResult.error)}`, 'error');
  } else {
    memberCounts = memberCountResult.data?.[0] || { account_count: 0, customer_count: 0 };
  }
  if (productSalesResult.error) {
    productSoldCounts = null;
    showToast(`โหลดจำนวนสินค้าที่ขายแล้วไม่สำเร็จ: ${authErrorMessage(productSalesResult.error)}`, 'error');
  } else {
    productSoldCounts = new Map((productSalesResult.data || []).map((item) => [
      item.product_id,
      Number(item.sold_count),
    ]));
  }

  categories = categoryResult.data;
  products = productResult.data.map((product) => ({
    ...product,
    category: product.category_id,
    price: Number(product.price),
    oldPrice: product.old_price === null ? 0 : Number(product.old_price),
    stock: Number(product.stock),
    soldCount: productSoldCounts === null ? null : productSoldCounts.get(product.id) || 0,
  }));
  storeOverview = {
    productCount: products.length,
    inventoryCount: products.reduce((total, product) => total + Math.max(0, product.stock), 0),
  };
  isStoreLoading = false;
}

async function refreshStoreOverview() {
  if (!supabaseClient || storeOverviewRefreshInFlight) return;
  storeOverviewRefreshInFlight = true;
  try {
    const [memberCountResult, productResult, productSalesResult] = await Promise.all([
      supabaseClient.rpc('get_public_member_counts'),
      supabaseClient.from('products')
        .select('id, stock')
        .in('status', ['active', 'draft']),
      supabaseClient.rpc('get_public_product_sales'),
    ]);
    if (memberCountResult.error) throw memberCountResult.error;
    if (productResult.error) throw productResult.error;
    if (productSalesResult.error) throw productSalesResult.error;
    const counts = memberCountResult.data?.[0];
    if (!counts || !Array.isArray(productResult.data) || !Array.isArray(productSalesResult.data)) {
      throw new Error('ข้อมูลภาพรวมร้านค้าที่ได้รับไม่ถูกต้อง');
    }

    memberCounts = counts;
    productSoldCounts = new Map(productSalesResult.data.map((item) => [
      item.product_id,
      Number(item.sold_count),
    ]));
    storeOverview = {
      productCount: productResult.data.length,
      inventoryCount: productResult.data.reduce((total, product) => total + Math.max(0, Number(product.stock) || 0), 0),
    };
    products = products.map((product) => ({
      ...product,
      soldCount: productSoldCounts.get(product.id) || 0,
    }));
    storeOverviewRefreshError = '';
    renderHomeStatsOnly();
  } catch (error) {
    const message = authErrorMessage(error);
    if (message !== storeOverviewRefreshError) {
      showToast(`อัปเดตภาพรวมร้านค้าไม่สำเร็จ: ${message}`, 'error');
    }
    storeOverviewRefreshError = message;
  } finally {
    storeOverviewRefreshInFlight = false;
  }
}

function startStoreOverviewRefresh() {
  if (storeOverviewRefreshTimer !== null) return;
  storeOverviewRefreshTimer = window.setInterval(() => {
    if (document.visibilityState === 'visible') refreshStoreOverview();
  }, STORE_OVERVIEW_REFRESH_INTERVAL);
}

async function loadAdminData() {
  if (!supabaseClient || !currentUser || currentUserRole !== 'admin' || adminDataLoading) return;
  const requestedUserId = currentUser.id;
  const requestId = ++adminDataRequestId;
  adminDataLoading = true;
  adminDataError = '';
  render();

  try {
    const [categoryResult, productResult, credentialResult, orderResult, walletResult] = await Promise.all([
      supabaseClient.from('categories')
        .select('id, title, subtitle, art, banner_url, icon, color, is_active, sort_order')
        .order('sort_order')
        .order('title'),
      supabaseClient.from('products')
        .select('id, category_id, title, description, price, old_price, stock, tag, icon, cover, image_url, status, credentials_enabled, created_at')
        .order('created_at', { ascending: false }),
      supabaseClient.from('product_credentials')
        .select('id, product_id, id_name, id_password, email_name, email_password')
        .is('order_item_id', null)
        .order('created_at'),
      supabaseClient.from('orders')
        .select('id, user_id, status, total, created_at, order_items(product_title, quantity, unit_price)')
        .order('created_at', { ascending: false })
        .limit(50),
      supabaseClient.from('wallet_transactions')
        .select('id, user_id, type, status, amount, note, created_at')
        .order('created_at', { ascending: false })
        .limit(50),
    ]);
    if (categoryResult.error) throw categoryResult.error;
    if (productResult.error) throw productResult.error;
    if (credentialResult.error) throw credentialResult.error;
    if (orderResult.error) throw orderResult.error;
    if (walletResult.error) throw walletResult.error;

    const userIds = [...new Set([
      ...orderResult.data.map((order) => order.user_id),
      ...walletResult.data.map((transaction) => transaction.user_id),
    ])];
    let profileData = [];
    if (userIds.length) {
      const profileResult = await supabaseClient.from('profiles')
        .select('id, display_name')
        .in('id', userIds);
      if (profileResult.error) throw profileResult.error;
      profileData = profileResult.data;
    }

    if (requestId !== adminDataRequestId || currentUser?.id !== requestedUserId || currentUserRole !== 'admin') return;
    adminData = {
      categories: categoryResult.data,
      products: productResult.data.map((product) => ({
        ...product,
        credentials: credentialResult.data
          .filter((credential) => credential.product_id === product.id)
          .map(({ id_name, id_password, email_name, email_password }) => ({
            id_name,
            id_password,
            email_name,
            email_password,
          })),
      })),
      orders: orderResult.data,
      transactions: walletResult.data,
      profiles: profileData,
    };
  } catch (error) {
    if (requestId === adminDataRequestId) {
      adminDataError = authErrorMessage(error);
      showToast(`โหลดข้อมูลแอดมินไม่สำเร็จ: ${adminDataError}`, 'error');
    }
  } finally {
    if (requestId === adminDataRequestId) {
      adminDataLoading = false;
      render();
    }
  }
}

async function loadWalletBalance() {
  const requestedUserId = currentUser?.id;
  if (!supabaseClient || !requestedUserId) {
    walletBalance = 0;
    return;
  }

  const { data, error } = await supabaseClient
    .from('wallet_balances')
    .select('balance')
    .eq('user_id', requestedUserId)
    .maybeSingle();
  if (currentUser?.id !== requestedUserId) return;
  if (error) {
    walletBalance = 0;
    showToast(`โหลดเครดิตคงเหลือไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
    return;
  }
  walletBalance = Number(data?.balance || 0);
}

async function loadCustomerOrders() {
  if (!supabaseClient || !currentUser || customerOrdersLoading) return;
  const requestedUserId = currentUser.id;
  const requestId = ++customerOrdersRequestId;
  customerOrdersLoading = true;
  customerOrdersError = '';
  customerOrderCredentialsError = '';
  render();
  try {
    const [ordersResult, credentialsResult] = await Promise.all([
      supabaseClient.from('orders')
        .select('id, status, total, created_at, order_items(id, product_title, quantity, unit_price)')
        .eq('user_id', requestedUserId)
        .order('created_at', { ascending: false })
        .limit(100),
      supabaseClient.rpc('get_my_order_item_credentials'),
    ]);
    if (ordersResult.error) throw ordersResult.error;
    if (requestId === customerOrdersRequestId && currentUser?.id === requestedUserId) {
      customerOrders = ordersResult.data;
      if (credentialsResult.error) {
        customerOrderCredentials = [];
        customerOrderCredentialsError = credentialsResult.error.code === 'PGRST202'
          ? 'ยังไม่พบฟังก์ชันฐานข้อมูลสำหรับแสดงข้อมูลบัญชี กรุณารันไฟล์ supabase/product-credentials-checkout.sql ใน Supabase SQL Editor แล้วลองอีกครั้ง'
          : authErrorMessage(credentialsResult.error);
      } else {
        customerOrderCredentials = credentialsResult.data || [];
      }
    }
  } catch (error) {
    if (requestId === customerOrdersRequestId) {
      customerOrdersError = authErrorMessage(error);
    }
  } finally {
    if (requestId === customerOrdersRequestId) {
      customerOrdersLoading = false;
      customerOrdersLoaded = true;
      render();
    }
  }
}

async function loadWalletHistory() {
  if (!supabaseClient || !currentUser || walletHistoryLoading) return;
  const requestedUserId = currentUser.id;
  const requestId = ++walletHistoryRequestId;
  walletHistoryLoading = true;
  walletHistoryError = '';
  render();
  try {
    const { data, error } = await supabaseClient.from('wallet_transactions')
      .select('id, type, status, amount, provider, provider_reference, note, created_at')
      .eq('user_id', requestedUserId)
      .order('created_at', { ascending: false })
      .limit(100);
    if (error) throw error;
    if (requestId === walletHistoryRequestId && currentUser?.id === requestedUserId) {
      walletHistory = data;
    }
  } catch (error) {
    if (requestId === walletHistoryRequestId) {
      walletHistoryError = authErrorMessage(error);
    }
  } finally {
    if (requestId === walletHistoryRequestId) {
      walletHistoryLoading = false;
      walletHistoryLoaded = true;
      render();
    }
  }
}

async function loadPurchaseCredentials() {
  if (!supabaseClient || !currentUser || purchaseCredentialsLoading) return;
  const requestedUserId = currentUser.id;
  const requestId = ++purchaseCredentialsRequestId;
  purchaseCredentialsLoading = true;
  purchaseCredentialsError = '';
  render();
  try {
    const { data, error } = await supabaseClient.rpc('get_my_purchase_credentials');
    if (error) throw error;
    if (requestId === purchaseCredentialsRequestId && currentUser?.id === requestedUserId) {
      purchaseCredentials = data || [];
    }
  } catch (error) {
    if (requestId === purchaseCredentialsRequestId && currentUser?.id === requestedUserId) {
      purchaseCredentialsError = authErrorMessage(error);
      showToast(`โหลดข้อมูลที่ซื้อไม่สำเร็จ: ${purchaseCredentialsError}`, 'error');
    }
  } finally {
    if (requestId === purchaseCredentialsRequestId) {
      purchaseCredentialsLoaded = true;
      purchaseCredentialsLoading = false;
      render();
    }
  }
}

async function loadAccountRole() {
  const requestedUserId = currentUser?.id;
  currentUserRole = 'customer';
  if (!supabaseClient || !requestedUserId) return;

  const { data, error } = await supabaseClient
    .from('profiles')
    .select('role')
    .eq('id', requestedUserId)
    .maybeSingle();
  if (currentUser?.id !== requestedUserId) return;
  if (error) {
    showToast(`โหลดสิทธิ์บัญชีไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
    return;
  }
  currentUserRole = data?.role === 'admin' ? 'admin' : 'customer';
}

async function initializeSupabase() {
  if (!hasSupabaseConfig()) {
    authInitialized = true;
    render();
    return;
  }

  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    authInitialized = true;
    render();
    showToast('โหลด Supabase SDK ไม่สำเร็จ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต', 'error');
    return;
  }

  const config = window.BUNNY_SUPABASE_CONFIG;
  try {
    supabaseClient = window.supabase.createClient(config.url, config.publishableKey);
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;

    currentUser = data.session ? data.session.user : null;
    walletBalance = 0;
    supabaseClient.auth.onAuthStateChange((_event, session) => {
      const previousUserId = currentUser ? currentUser.id : null;
      currentUser = session ? session.user : null;
      const nextUserId = currentUser ? currentUser.id : null;
      if (previousUserId !== nextUserId) {
        adminDataRequestId += 1;
        purchaseCredentialsRequestId += 1;
        customerOrdersRequestId += 1;
        walletHistoryRequestId += 1;
        walletBalance = 0;
        currentUserRole = 'customer';
        adminData = null;
        adminDataLoading = false;
        adminDataError = '';
        accountMenuOpen = false;
        purchaseCredentials = [];
        purchaseCredentialsLoaded = false;
        purchaseCredentialsLoading = false;
        purchaseCredentialsError = '';
        customerOrders = [];
        customerOrdersSearchTerm = '';
        customerOrderCredentials = [];
        customerOrderCredentialsError = '';
        customerOrdersLoaded = false;
        customerOrdersLoading = false;
        customerOrdersError = '';
        walletHistory = [];
        walletHistorySearchTerm = '';
        walletHistoryLoaded = false;
        walletHistoryLoading = false;
        walletHistoryError = '';
        render();
      }
    });

    await Promise.all([loadStoreData(), loadWalletBalance(), loadAccountRole()]);
    authInitialized = true;
    render();
    startStoreOverviewRefresh();
  } catch (error) {
    isStoreLoading = false;
    authInitialized = true;
    render();
    showToast(`เชื่อมต่อ Supabase ไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  }
}

function showToast(message, type = 'success', placement = 'bottom') {
  const rootNode = document.querySelector('#toast-root');
  const toast = document.createElement('div');
  toast.className = `toast ${type}${placement === 'top' ? ' toast-top' : ''}`;
  if (placement === 'top') {
    const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0;
    toast.style.setProperty('--toast-top', `${Math.max(16, headerBottom + 10)}px`);
    const iconNode = document.createElement('span');
    iconNode.className = 'toast-icon';
    iconNode.innerHTML = icon('info');

    const messageNode = document.createElement('span');
    messageNode.textContent = message;

    const closeButton = document.createElement('button');
    closeButton.className = 'toast-close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'ปิดการแจ้งเตือน');
    closeButton.innerHTML = icon('close');
    closeButton.addEventListener('click', () => {
      window.clearTimeout(timer);
      toast.remove();
    });

    toast.append(iconNode, messageNode, closeButton);
  } else {
    toast.textContent = message;
  }
  rootNode.append(toast);
  const timer = window.setTimeout(() => toast.remove(), 3000);
}

function persistCart() {
  localStorage.setItem('nexa-cart', JSON.stringify(cart));
}

function resetCheckoutRequest() {
  checkoutRequestId = null;
  localStorage.removeItem('nexa-checkout-request');
}

function newCheckoutRequestId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (character) => {
    const random = Math.floor(Math.random() * 16);
    return (character === 'x' ? random : (random & 0x3) | 0x8).toString(16);
  });
}

function validateCartAddition(id, quantity) {
  const product = products.find((item) => item.id === id);
  if (!product) return { error: 'ไม่พบสินค้าที่ต้องการเพิ่มลงตะกร้า' };
  const stock = availableStock(product);
  if (!productIsPurchasable(product)) {
    return {
      error: `สินค้า “${product.title}”${product.status === 'draft' ? ' ยังไม่พร้อมขาย' : ' หมดแล้ว'}`,
    };
  }
  const requestedQuantity = Number(quantity);
  if (!Number.isSafeInteger(requestedQuantity) || requestedQuantity < 1) {
    return { error: 'จำนวนสินค้าที่เลือกไม่ถูกต้อง' };
  }
  const existing = cart.find((item) => item.id === id);
  const currentQuantity = Number.isSafeInteger(Number(existing?.quantity))
    ? Math.max(0, Number(existing.quantity))
    : 0;
  if (currentQuantity + requestedQuantity > stock) {
    return { error: `สินค้า “${product.title}” มีในสต็อก ${stock} ชิ้น` };
  }
  return { product, existing, currentQuantity, requestedQuantity };
}

function addToCart(id, quantity = 1, openCartAfterAdd = false) {
  const validation = validateCartAddition(id, quantity);
  if (validation.error) {
    showToast(validation.error, 'error');
    return;
  }
  const { product, existing, currentQuantity, requestedQuantity } = validation;
  if (existing) existing.quantity = currentQuantity + requestedQuantity;
  else cart.push({ id, quantity: requestedQuantity });
  resetCheckoutRequest();
  persistCart();
  if (openCartAfterAdd) {
    renderHeaderOnly();
    openCart();
    return;
  }
  render();
  showToast(`เพิ่ม “${product.title}” ${requestedQuantity} ชิ้นลงตะกร้าแล้ว`);
}

function openCartAddConfirmation(id, quantity) {
  const validation = validateCartAddition(id, quantity);
  if (validation.error) {
    showToast(validation.error, 'error');
    return;
  }
  const { product, requestedQuantity } = validation;

  const category = categories.find((item) => item.id === product.category);
  const productImage = product.image_url
    ? `<img src="${escapeHtml(product.image_url)}" alt="">`
    : icon(product.icon || 'bag');
  overlayReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  overlayRoot.innerHTML = `<div class="overlay-backdrop cart-overlay" data-action="backdrop-close">
    <section class="cart-add-confirm-panel" role="dialog" aria-modal="true" aria-labelledby="cart-add-confirm-title" aria-describedby="cart-add-confirm-description">
      <div class="cart-add-confirm-head">
        <div><h2 id="cart-add-confirm-title">ยืนยันการสั่งซื้อ</h2><small id="cart-add-confirm-description">ตรวจสอบสินค้าและยอดเงินก่อนยืนยัน</small></div>
        <button class="icon-button" type="button" data-action="close-overlay" aria-label="ปิดหน้าต่าง">${icon('close')}</button>
      </div>
      <div class="cart-add-confirm-content">
        <div class="cart-add-confirm-product"><span class="cart-add-confirm-thumb">${productImage}</span><div><strong>${escapeHtml(product.title)}</strong><small>${escapeHtml(category?.title || 'สินค้า')}</small></div></div>
        <div class="cart-add-confirm-row"><span>จำนวน</span><strong>${requestedQuantity} ชิ้น</strong></div>
        <div class="cart-add-confirm-row"><span>ราคาต่อชิ้น</span><strong>${money(product.price)}</strong></div>
        <div class="cart-add-confirm-total"><span>ยอดรวม</span><strong>${money(product.price * requestedQuantity)}</strong></div>
      </div>
      <div class="cart-add-confirm-actions">
        <button class="button" type="button" data-action="close-overlay">กลับไปแก้ไข</button>
        <button class="button button-primary" type="button" data-action="cart-add-confirm" data-id="${escapeHtml(id)}" data-quantity="${requestedQuantity}">ยืนยันซื้อสินค้า ${icon('arrowRight')}</button>
      </div>
    </section>
  </div>`;
  overlayRoot.querySelector('[data-action="cart-add-confirm"]')?.focus();
}

function changeCartQuantity(id, delta) {
  if (delta !== -1 && delta !== 1) return;
  const entry = cart.find((item) => item.id === id);
  const product = products.find((item) => item.id === id);
  if (!entry || !product) return;

  const currentQuantity = Number(entry.quantity);
  if (!Number.isSafeInteger(currentQuantity) || currentQuantity < 1) {
    showToast('จำนวนสินค้าในตะกร้าไม่ถูกต้อง', 'error');
    return;
  }
  if (delta < 0 && currentQuantity <= 1) return;
  if (delta > 0 && !productIsPurchasable(product)) {
    showToast(`สินค้า “${product.title}” ยังไม่พร้อมขาย`, 'error');
    return;
  }
  if (delta > 0 && currentQuantity >= availableStock(product)) {
    showToast(`สินค้า “${product.title}” มีในสต็อก ${availableStock(product)} ชิ้น`, 'error');
    return;
  }

  entry.quantity = currentQuantity + delta;
  resetCheckoutRequest();
  persistCart();
  openCart();
  renderHeaderOnly();
}

function openProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  window.location.hash = `#/product/${encodeURIComponent(product.id)}`;
}

function openCart() {
  const items = cart.map((entry) => ({ ...entry, product: products.find((product) => product.id === entry.id) }));
  const hasUnavailableItems = items.some((entry) => {
    const quantity = Number(entry.quantity);
    return !entry.product
      || !productIsPurchasable(entry.product)
      || !Number.isSafeInteger(quantity)
      || quantity < 1
      || quantity > availableStock(entry.product);
  });
  const total = items.reduce((sum, entry) => {
    const quantity = Number(entry.quantity);
    return entry.product
      && productIsPurchasable(entry.product)
      && Number.isSafeInteger(quantity)
      && quantity > 0
      && quantity <= availableStock(entry.product)
      ? sum + entry.product.price * quantity
      : sum;
  }, 0);
  overlayRoot.innerHTML = `<div class="overlay-backdrop cart-overlay" data-action="backdrop-close">
    <section class="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div class="cart-head">
        <div class="cart-head-copy"><span class="eyebrow">YOUR CART</span><h2 id="cart-title">ตะกร้าสินค้า <span class="section-count">(${cartQuantity()})</span></h2><small>ตรวจสอบรายการก่อนชำระเงิน</small></div>
        <button class="icon-button" type="button" data-action="close-overlay" aria-label="ปิดตะกร้า">${icon('close')}</button>
      </div>
      <div class="cart-items">${items.length ? items.map((entry) => {
    const quantity = Number(entry.quantity) || 0;
    const productTitle = escapeHtml(entry.product?.title || 'สินค้าไม่พบในร้าน');
    const stock = entry.product ? availableStock(entry.product) : 0;
    const canPurchase = entry.product && productIsPurchasable(entry.product);
    const unavailableMessage = !entry.product
      ? 'สินค้าอาจถูกเก็บถาวรหรือไม่มีอยู่แล้ว'
      : entry.product.status === 'draft'
        ? 'ไม่พร้อมขาย · รอเปิดขาย'
        : stock === 0
          ? 'สินค้าหมด'
          : quantity > stock
            ? 'จำนวนเกินสต็อก'
            : 'ไม่พร้อมจำหน่าย';
    const hasValidQuantity = Number.isSafeInteger(Number(entry.quantity)) && quantity > 0 && quantity <= stock;
    return `<div class="cart-line ${canPurchase && hasValidQuantity ? '' : 'cart-line--unavailable'}">
          <span class="recent-thumb">${icon(entry.product?.icon || 'bag')}</span>
          <div class="cart-line-copy"><strong>${productTitle}</strong>${entry.product ? `<small>${money(entry.product.price)} / ชิ้น</small>` : ''}${canPurchase && hasValidQuantity ? '' : `<small class="cart-line-unavailable-note">${unavailableMessage}</small>`}</div>
          <div class="cart-line-actions">
            <strong class="cart-line-total">${entry.product && canPurchase && hasValidQuantity ? money(entry.product.price * quantity) : '—'}</strong>
            <div class="cart-quantity-control" role="group" aria-label="จำนวน ${productTitle}">
              <button class="cart-quantity-button" type="button" data-action="cart-quantity" data-id="${escapeHtml(entry.id)}" data-delta="-1" aria-label="ลดจำนวน ${productTitle}" ${quantity <= 1 || !entry.product ? 'disabled' : ''}>${icon('minus')}</button>
              <span class="cart-quantity-value" aria-live="polite">${quantity}</span>
              <button class="cart-quantity-button" type="button" data-action="cart-quantity" data-id="${escapeHtml(entry.id)}" data-delta="1" aria-label="เพิ่มจำนวน ${productTitle}" ${!canPurchase || !hasValidQuantity || quantity >= stock ? 'disabled' : ''}>${icon('plus')}</button>
            </div>
            <button class="cart-remove" type="button" data-action="remove" data-id="${escapeHtml(entry.id)}" aria-label="นำ ${productTitle} ออกจากตะกร้า" title="นำออก">${icon('close')}</button>
          </div>
        </div>`;
  }).join('') : `<div class="cart-empty"><span class="cart-empty-icon">${icon('bag')}</span><strong>ยังไม่มีสินค้าในตะกร้า</strong><small>เลือกสินค้าที่ต้องการ แล้วกลับมาเพิ่มจำนวนได้ที่นี่</small></div>`}</div>
      <div class="cart-footer">
        <div class="cart-total"><div><span>ยอดรวม</span><small>${cartQuantity()} ชิ้นในตะกร้า</small></div><strong>${money(total)}</strong></div>
        ${hasUnavailableItems ? '<p class="cart-unavailable-note">มีสินค้าที่ไม่พร้อมขายหรือสต็อกไม่พอ กรุณานำออกจากตะกร้าก่อนชำระเงิน</p>' : ''}
        <button class="button button-primary" type="button" data-action="checkout" ${items.length && !hasUnavailableItems ? '' : 'disabled'}>${icon('bag')}ชำระด้วยเครดิต</button>
        <div class="demo-note">ระบบจะหักเครดิตเมื่อยืนยันคำสั่งซื้อสำเร็จ หากมีข้อมูลบัญชี จะเปิดดูได้ใน “ข้อมูลสินค้าที่ซื้อ”</div>
      </div>
    </section>
  </div>`;
}

async function checkoutWithWallet() {
  if (!currentUser) {
    window.location.hash = '#/signin';
    showToast('เข้าสู่ระบบก่อนชำระค่าสินค้าด้วยเครดิต', 'info', 'top');
    return;
  }
  const hasUnavailableItems = cart.some((item) => {
    const product = products.find((entry) => entry.id === item.id);
    const quantity = Number(item.quantity);
    return !product
      || !productIsPurchasable(product)
      || !Number.isSafeInteger(quantity)
      || quantity < 1
      || quantity > availableStock(product);
  });
  if (hasUnavailableItems) {
    showToast('มีสินค้าที่ไม่พร้อมขายหรือสต็อกไม่พอ กรุณาตรวจสอบตะกร้า', 'error');
    openCart();
    return;
  }
  const items = cart.map((item) => ({
    product_id: item.id,
    quantity: Number(item.quantity),
  }));
  if (!items.length || items.some((item) => !Number.isSafeInteger(item.quantity) || item.quantity < 1)) {
    showToast('ตะกร้าสินค้าว่างหรือมีจำนวนสินค้าไม่ถูกต้อง', 'error');
    return;
  }

  const button = overlayRoot.querySelector('[data-action="checkout"]');
  if (button) button.disabled = true;
  try {
    if (!checkoutRequestId || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(checkoutRequestId)) {
      checkoutRequestId = newCheckoutRequestId();
      localStorage.setItem('nexa-checkout-request', checkoutRequestId);
    }
    const { error } = await supabaseClient.rpc('checkout_with_wallet', {
      p_items: items,
      p_request_id: checkoutRequestId,
    });
    if (error) throw error;
  } catch (error) {
    showToast(`ชำระเงินไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
    if (button) button.disabled = false;
    return;
  }

  cart = [];
  resetCheckoutRequest();
  persistCart();
  purchaseCredentials = [];
  purchaseCredentialsRequestId += 1;
  purchaseCredentialsLoaded = false;
  purchaseCredentialsLoading = false;
  purchaseCredentialsError = '';
  customerOrders = [];
  customerOrderCredentials = [];
  customerOrderCredentialsError = '';
  customerOrdersLoading = false;
  customerOrdersLoaded = false;
  customerOrdersError = '';
  customerOrdersRequestId += 1;
  walletHistory = [];
  walletHistoryLoading = false;
  walletHistoryLoaded = false;
  walletHistoryError = '';
  walletHistoryRequestId += 1;
  overlayRoot.innerHTML = '';
  window.location.hash = '#/orders';
  render();
  showToast('ชำระเงินสำเร็จ ดูรายการได้ในคำสั่งซื้อ และดูข้อมูลบัญชีได้ในข้อมูลสินค้าที่ซื้อ');

  await Promise.all([refreshAdminDatasets(), loadWalletBalance()]);
  render();
}

document.addEventListener('click', (event) => {
  const clickedElement = event.target instanceof Element ? event.target : null;
  if (!clickedElement) return;
  const internalLink = clickedElement.closest('a[href^="#/"]');
  if (internalLink && internalLink.hash === window.location.hash) {
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'instant' }), 0);
  }
  if (!clickedElement.closest('.admin-wallet-recipient-field')) {
    dismissAdminWalletRecipientSuggestions();
  }
  const shouldCloseAccountMenu = accountMenuOpen && !clickedElement.closest('.account-menu');
  if (shouldCloseAccountMenu) {
    accountMenuOpen = false;
    document.querySelector('.account-dropdown')?.remove();
    document.querySelector('[data-action="account-menu"]')?.setAttribute('aria-expanded', 'false');
  }
  const actionElement = clickedElement.closest('[data-action], [data-filter], [data-category-link]');
  if (!actionElement) return;
  if (actionElement.matches('[data-category-link]')) {
    currentFilter = actionElement.dataset.categoryLink;
    return;
  }
  const { action, id } = actionElement.dataset;
  if (action === 'menu') {
    document.querySelector('.main-nav')?.classList.toggle('is-open');
  } else if (action === 'cart') {
    accountMenuOpen = false;
    openCart();
  } else if (action === 'account-menu') {
    accountMenuOpen = !accountMenuOpen;
    render();
  } else if (action === 'signout') {
    signOut();
  } else if (action === 'profile-name-edit') {
    openProfileNameDialog();
  } else if (action === 'resend-confirmation') {
    resendConfirmation();
  } else if (action === 'admin-section') {
    const section = actionElement.dataset.section;
    if (['categories', 'products', 'orders', 'wallet'].includes(section)) {
      activeAdminSection = section;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  } else if (action === 'admin-refresh') {
    adminDataError = '';
    loadAdminData();
  } else if (action === 'admin-wallet-grant') {
    openAdminWalletGrantForm();
  } else if (action === 'admin-wallet-recipient-select') {
    const emailInput = overlayRoot.querySelector('#admin-wallet-grant-email');
    if (emailInput) {
      emailInput.value = actionElement.dataset.email || '';
      dismissAdminWalletRecipientSuggestions();
      emailInput.focus();
    }
  } else if (action === 'admin-product-add') {
    openAdminProductForm();
  } else if (action === 'admin-product-add-options') {
    openAdminProductAddOptions(id);
  } else if (action === 'admin-product-add-mode') {
    if (actionElement.dataset.mode === 'quantity') openAdminProductStockForm(id);
    else if (actionElement.dataset.mode === 'credential') openAdminCredentialAddForm(id);
  } else if (action === 'admin-product-edit') {
    openAdminProductForm(adminData.products.find((product) => product.id === id));
  } else if (action === 'admin-product-delete') {
    openAdminDeleteConfirmation('product', id);
  } else if (action === 'admin-credential-add') {
    actionElement.closest('form')?.querySelector('.admin-credential-list')?.insertAdjacentHTML('beforeend', adminCredentialRow());
  } else if (action === 'admin-credential-remove') {
    actionElement.closest('.admin-credential-row')?.remove();
  } else if (action === 'admin-category-add') {
    openAdminCategoryForm();
  } else if (action === 'admin-category-move') {
    moveAdminCategory(id, Number(actionElement.dataset.direction));
  } else if (action === 'admin-category-edit') {
    openAdminCategoryForm(adminData.categories.find((category) => category.id === id));
  } else if (action === 'admin-category-delete') {
    openAdminDeleteConfirmation('category', id);
  } else if (action === 'admin-delete-confirm') {
    const recordType = actionElement.dataset.recordType;
    closeOverlay();
    if (recordType === 'product') deleteAdminProduct(id);
    else if (recordType === 'category') deleteAdminCategory(id);
  } else if (action === 'product') {
    openProduct(id);
  } else if (action === 'product-detail-quantity') {
    const product = products.find((item) => item.id === id);
    const delta = Number(actionElement.dataset.delta);
    if (!product || ![-1, 1].includes(delta)) return;
    const nextQuantity = productDetailQuantity + delta;
    if (nextQuantity < 1 || nextQuantity > availableStock(product)) return;
    productDetailQuantity = nextQuantity;
    render();
  } else if (action === 'product-detail-add') {
    openCartAddConfirmation(id, productDetailQuantity);
  } else if (action === 'add') {
    addToCart(id);
  } else if (action === 'toggle-purchase-secret') {
    const secret = actionElement.closest('.purchase-secret');
    const input = secret?.querySelector('input');
    if (input) {
      input.type = input.type === 'password' ? 'text' : 'password';
      actionElement.textContent = input.type === 'password' ? 'แสดง' : 'ซ่อน';
      actionElement.setAttribute('aria-label', `${input.type === 'password' ? 'แสดง' : 'ซ่อน'}${actionElement.dataset.fieldLabel}`);
    }
  } else if (action === 'profile-password-toggle') {
    const input = document.getElementById(actionElement.dataset.target);
    if (input instanceof HTMLInputElement) {
      input.type = input.type === 'password' ? 'text' : 'password';
      const isHidden = input.type === 'password';
      actionElement.innerHTML = icon(isHidden ? 'eye' : 'eyeOff');
      actionElement.setAttribute('aria-label', `${isHidden ? 'แสดง' : 'ซ่อน'}${actionElement.dataset.fieldLabel}`);
    }
  } else if (action === 'purchase-credentials-refresh') {
    purchaseCredentialsLoaded = false;
    loadPurchaseCredentials();
  } else if (action === 'customer-orders-refresh') {
    customerOrdersLoaded = false;
    loadCustomerOrders();
  } else if (action === 'wallet-history-refresh') {
    walletHistoryLoaded = false;
    loadWalletHistory();
  } else if (action === 'close-overlay' || (action === 'backdrop-close' && event.target === actionElement)) {
    closeOverlay();
  } else if (action === 'cart-quantity') {
    changeCartQuantity(id, Number(actionElement.dataset.delta));
  } else if (action === 'remove') {
    cart = cart.filter((item) => item.id !== id);
    resetCheckoutRequest();
    persistCart();
    openCart();
    renderHeaderOnly();
  } else if (action === 'checkout') {
    checkoutWithWallet();
  } else if (action === 'cart-add-confirm') {
    addToCart(id, Number(actionElement.dataset.quantity), true);
  } else if (action === 'topup-method') {
    const method = actionElement.dataset.method;
    if (['truemoney', 'promptpay', 'coupon'].includes(method)) {
      activeTopupMethod = method;
      render();
    }
  } else if (action === 'topup-promptpay-amount') {
    const amount = Number(actionElement.dataset.amount);
    if ([50, 100, 200, 300, 500, 1000].includes(amount)) {
      promptPayAmount = amount;
      render();
    }
  } else if (action === 'topup') {
    accountMenuOpen = false;
    if (!currentUser) {
      showToast('กรุณาเข้าสู่ระบบก่อนใช้งาน', 'info', 'top');
    } else if (route() === 'topup') {
      render();
    } else {
      window.location.hash = '#/topup';
    }
  } else if (actionElement.matches('[data-filter]')) {
    currentFilter = actionElement.dataset.filter;
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/store${currentFilter === 'all' ? '' : `?category=${currentFilter}`}`);
    render();
  }
});

document.addEventListener('keydown', (event) => {
  const searchInput = event.target instanceof HTMLInputElement
    && event.target.matches('#admin-wallet-grant-email') ? event.target : null;
  if (searchInput) {
    const suggestions = overlayRoot.querySelector('#admin-wallet-recipient-options');
    const options = suggestions ? [...suggestions.querySelectorAll('[data-action="admin-wallet-recipient-select"]')] : [];
    if (event.key === 'ArrowDown' && options.length) {
      event.preventDefault();
      options[0].focus();
      return;
    }
    if (event.key === 'Enter' && suggestions && !suggestions.hidden && options.length) {
      event.preventDefault();
      options[0].click();
      return;
    }
    if (event.key === 'Escape' && suggestions && !suggestions.hidden) {
      event.preventDefault();
      dismissAdminWalletRecipientSuggestions();
      return;
    }
  }
  const recipientOption = event.target instanceof Element
    ? event.target.closest('[data-action="admin-wallet-recipient-select"]') : null;
  if (recipientOption && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
    const options = [...overlayRoot.querySelectorAll('[data-action="admin-wallet-recipient-select"]')];
    const index = options.indexOf(recipientOption);
    const nextIndex = event.key === 'ArrowDown'
      ? Math.min(index + 1, options.length - 1)
      : Math.max(index - 1, -1);
    event.preventDefault();
    if (nextIndex === -1) overlayRoot.querySelector('#admin-wallet-grant-email')?.focus();
    else options[nextIndex].focus();
    return;
  }
  const alertDialog = overlayRoot.querySelector('[role="alertdialog"]');
  if (event.key === 'Tab' && alertDialog) {
    const focusable = [...alertDialog.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), [tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
    return;
  }
  if (event.key !== 'Escape') return;
  if (alertDialog) {
    closeOverlay();
  } else if (accountMenuOpen) {
    accountMenuOpen = false;
    render();
    document.querySelector('[data-action="account-menu"]')?.focus();
  } else if (overlayRoot.firstElementChild) {
    closeOverlay();
  }
});

function renderHeaderOnly() {
  const headerRoot = document.querySelector('.header-actions');
  if (headerRoot) {
    const button = headerRoot.querySelector('[data-action="cart"]');
    if (button) button.innerHTML = `${icon('bag')}${cartQuantity() ? `<span class="cart-count">${cartQuantity()}</span>` : ''}`;
  }
}

function authErrorMessage(error) {
  if (/failed to fetch/i.test(error.message || '')) {
    return 'เชื่อมต่อ Supabase ไม่สำเร็จ ตรวจสอบอินเทอร์เน็ตและ Project URL แล้วลองอีกครั้ง';
  }
  const message = error.message || 'เกิดข้อผิดพลาด กรุณาลองอีกครั้ง';
  const detail = [error.code, error.details, error.hint].filter(Boolean).join(' · ');
  return detail ? `${message} (${detail})` : message;
}

async function updateProfileDisplayName(form) {
  if (!supabaseClient || !currentUser) {
    showToast('กรุณาเข้าสู่ระบบก่อนเปลี่ยนชื่อ', 'error');
    return;
  }
  const displayName = String(new FormData(form).get('display_name') || '').trim();
  if (!displayName || displayName.length > 80) {
    showToast('กรุณากรอกชื่อที่แสดงไม่เกิน 80 ตัวอักษร', 'error');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;
  try {
    const { data, error } = await supabaseClient.auth.updateUser({
      data: { display_name: displayName },
    });
    if (error) throw error;
    if (!data.user) throw new Error('ไม่พบข้อมูลบัญชีหลังบันทึกชื่อ');
    currentUser = data.user;

    const profileResult = await supabaseClient.from('profiles')
      .update({ display_name: displayName })
      .eq('id', currentUser.id)
      .select('id');
    if (profileResult.error) {
      render();
      showToast(`เปลี่ยนชื่อบัญชีแล้ว แต่ซิงก์ชื่อในระบบร้านไม่สำเร็จ: ${authErrorMessage(profileResult.error)}`, 'error');
      return;
    }
    if (!profileResult.data?.length) {
      render();
      showToast('เปลี่ยนชื่อบัญชีแล้ว แต่ไม่พบโปรไฟล์ในระบบร้าน กรุณาติดต่อแอดมิน', 'error');
      return;
    }

    render();
    showToast('เปลี่ยนชื่อเรียบร้อยแล้ว');
  } catch (error) {
    showToast(`เปลี่ยนชื่อไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}

async function changeAccountPassword(form) {
  if (!supabaseClient || !currentUser?.email) {
    showToast('ไม่พบข้อมูลบัญชี กรุณาเข้าสู่ระบบใหม่แล้วลองอีกครั้ง', 'error');
    return;
  }
  const formData = new FormData(form);
  const currentPassword = String(formData.get('current_password') || '');
  const newPassword = String(formData.get('new_password') || '');
  const confirmPassword = String(formData.get('confirm_password') || '');
  if (newPassword.length < 8 || newPassword.length > 24) {
    showToast('รหัสผ่านใหม่ต้องมีความยาว 8–24 ตัวอักษร', 'error');
    return;
  }
  if (newPassword !== confirmPassword) {
    showToast('รหัสผ่านใหม่และการยืนยันไม่ตรงกัน', 'error');
    return;
  }
  if (newPassword === currentPassword) {
    showToast('รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านปัจจุบัน', 'error');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;
  try {
    const { error: verifyError } = await supabaseClient.auth.signInWithPassword({
      email: currentUser.email,
      password: currentPassword,
    });
    if (verifyError) {
      if (verifyError.code === 'invalid_credentials') throw new Error('รหัสผ่านปัจจุบันไม่ถูกต้อง');
      throw verifyError;
    }

    const { data, error } = await supabaseClient.auth.updateUser({ password: newPassword });
    if (error) throw error;
    if (!data.user) throw new Error('ไม่พบข้อมูลบัญชีหลังเปลี่ยนรหัสผ่าน');
    currentUser = data.user;
    form.reset();
    render();
    showToast('เปลี่ยนรหัสผ่านเรียบร้อยแล้ว');
  } catch (error) {
    showToast(`เปลี่ยนรหัสผ่านไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}

async function handleAuthForm(form) {
  const formData = new FormData(form);
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');
  const signup = route() === 'signup';
  if (signup && !/^[^\s@]+@gmail\.com$/i.test(email)) {
    showToast('สมัครสมาชิกได้เฉพาะอีเมลที่ลงท้ายด้วย @gmail.com', 'error');
    return;
  }
  if (!supabaseClient) {
    showToast('ตั้งค่า Supabase ใน supabase-config.js ก่อนใช้งานระบบบัญชี', 'error');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;

  try {
    if (signup) {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: String(formData.get('name') || '').trim() },
        },
      });
      if (error) throw error;

      if (data.session) {
        currentUser = data.user;
        await Promise.all([loadWalletBalance(), loadAccountRole()]);
        accountMenuOpen = false;
        render();
        window.location.hash = '#/home';
        showToast('สมัครสมาชิกสำเร็จ');
      } else {
        window.location.hash = '#/signin';
        showToast('สมัครสำเร็จ กรุณาตรวจอีเมลเพื่อยืนยันบัญชีก่อนเข้าสู่ระบบ', 'info', 'top');
      }
      return;
    }

    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) throw error;
    currentUser = data.user;
    await Promise.all([loadWalletBalance(), loadAccountRole()]);
    accountMenuOpen = false;
    render();
    window.location.hash = '#/home';
    showToast('เข้าสู่ระบบสำเร็จ');
  } catch (error) {
    if (!signup && (error.code === 'email_not_confirmed' || /email not confirmed/i.test(error.message))) {
      const resendPanel = form.parentElement.querySelector('[data-auth-resend]');
      if (resendPanel) resendPanel.hidden = false;
      showToast('อีเมลยังไม่ได้ยืนยัน กรุณายืนยันจากอีเมลที่ส่งไป หรือขอลิงก์ใหม่ด้านล่าง', 'error');
      return;
    }
    const message = signup && /already (registered|exists)/i.test(error.message)
      ? 'อีเมลนี้มีบัญชีแล้ว กรุณาเข้าสู่ระบบ'
      : authErrorMessage(error);
    showToast(message, 'error');
  } finally {
    submitButton.disabled = false;
  }
}

async function resendConfirmation() {
  const email = document.querySelector('#auth-email')?.value.trim();
  if (!email) {
    showToast('กรอกอีเมลที่ใช้สมัครก่อนขอลิงก์ยืนยัน', 'error');
    return;
  }
  if (!supabaseClient) {
    showToast('ตั้งค่า Supabase ใน supabase-config.js ก่อนใช้งานระบบบัญชี', 'error');
    return;
  }

  const button = document.querySelector('[data-action="resend-confirmation"]');
  if (button) button.disabled = true;
  try {
    const { error } = await supabaseClient.auth.resend({ type: 'signup', email });
    if (error) throw error;
    showToast('ส่งลิงก์ยืนยันแล้ว กรุณาตรวจกล่องจดหมายและ Spam', 'info', 'top');
  } catch (error) {
    showToast(`ส่งลิงก์ยืนยันไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  } finally {
    if (button) button.disabled = false;
  }
}

async function signOut() {
  if (!supabaseClient) return;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    currentUser = null;
    currentUserRole = 'customer';
    walletBalance = 0;
    adminData = null;
    adminDataError = '';
    customerOrdersRequestId += 1;
    customerOrders = [];
    customerOrdersSearchTerm = '';
    customerOrderCredentials = [];
    customerOrderCredentialsError = '';
    customerOrdersLoaded = false;
    customerOrdersLoading = false;
    customerOrdersError = '';
    walletHistoryRequestId += 1;
    walletHistory = [];
    walletHistorySearchTerm = '';
    walletHistoryLoaded = false;
    walletHistoryLoading = false;
    walletHistoryError = '';
    accountMenuOpen = false;
    window.location.hash = '#/home';
    render();
    showToast('ออกจากระบบแล้ว');
  } catch (error) {
    showToast(`ออกจากระบบไม่สำเร็จ: ${authErrorMessage(error)}`, 'error');
  }
}

document.addEventListener('input', (event) => {
  const input = event.target;
  if (input instanceof HTMLInputElement && input.matches('#admin-wallet-grant-email')) {
    scheduleAdminWalletRecipientSearch(input);
  }
});

document.addEventListener('change', (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;
  if (input.matches('[data-action="toggle-product-credentials"]')) {
    const section = input.closest('form')?.querySelector('[data-product-credentials]');
    if (section) {
      section.hidden = !input.checked;
      section.querySelectorAll('input').forEach((field) => { field.disabled = !input.checked; });
    }
  }
  if (input.type !== 'file') return;
  const fileName = input.closest('.admin-file-picker')?.querySelector('.admin-file-name');
  if (fileName) fileName.textContent = input.files[0]?.name || 'ยังไม่ได้เลือกไฟล์';
});

document.addEventListener('submit', async (event) => {
  const form = event.target.closest('[data-form]');
  if (!form) return;
  event.preventDefault();
  if (form.dataset.form === 'auth') await handleAuthForm(form);
  else if (form.dataset.form === 'profile-name') await updateProfileDisplayName(form);
  else if (form.dataset.form === 'profile-password') await changeAccountPassword(form);
  else if (form.dataset.form === 'admin-product') await saveAdminProduct(form);
  else if (form.dataset.form === 'admin-wallet-grant') await grantAdminWalletCredit(form);
  else if (form.dataset.form === 'admin-product-credential-add') await addAdminProductCredential(form);
  else if (form.dataset.form === 'admin-product-stock-add') await addAdminProductStock(form);
  else if (form.dataset.form === 'admin-category') await saveAdminCategory(form);
});

window.addEventListener('hashchange', () => {
  currentFilter = 'all';
  accountMenuOpen = false;
  render();
  window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'instant' }), 0);
});

if (cartStorageError) {
  showToast('กู้คืนตะกร้าที่บันทึกไว้ไม่สำเร็จ ตะกร้านี้จะเริ่มใหม่', 'error');
}

initializeSupabase();
