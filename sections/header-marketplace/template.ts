/**
 * @fileoverview Header Marketplace component template
 * Template generation for marketplace and platform header
 */

import { HeaderMarketplaceProps } from './types';
import {
  layoutVariants,
  styleVariants,
  categoryMenuStyles,
  searchStyles,
  userMenuStyles,
  cartStyles,
  notificationStyles,
  mobileMenuStyles,
  promotionStyles,
  trustBadgeStyles,
  sellerToolsStyles,
  quickLinksStyles,
  featuredDealsStyles,
  selectorStyles
} from './variants';

/**
 * Generates HTML template for Header Marketplace component
 */
export function headerMarketplaceTemplate(props: HeaderMarketplaceProps): string {
  const {
    logo,
    categories = [],
    navigation = [],
    search = {},
    user = {},
    cart = {},
    stats = {},
    notifications = {},
    messages = {},
    wishlist = {},
    compare = {},
    sellerTools = {},
    location = {},
    currency = {},
    language = {},
    promotion = {},
    trustBadges = {},
    help = {},
    variant = 'ecommerce',
    style = 'modern',
    sticky = false,
    megaMenu = false,
    showTopBar = true,
    showCategoryBar = true,
    mobileMenu = 'slide',
    quickLinks = [],
    featuredDeals = {},
    id,
    className = ''
  } = props;

  // Get variant styles
  const layout = layoutVariants[variant];
  const styles = styleVariants[style];
  const mobileStyles = mobileMenuStyles[mobileMenu];

  // Container classes
  const containerClasses = [
    sticky ? 'sticky top-0 z-50' : 'relative',
    styles.background,
    className
  ].filter(Boolean).join(' ');

  // Sections
  const promotionSection = promotion?.enabled ? 
    renderPromotion(promotion, promotionStyles, style) : '';

  const topBarSection = showTopBar ? 
    renderTopBar({
      location,
      currency,
      language,
      quickLinks,
      sellerTools,
      help,
      layout,
      styles,
      selectorStyles,
      quickLinksStyles,
      sellerToolsStyles
    }) : '';

  const mainHeaderSection = renderMainHeader({
    logo,
    search,
    user,
    cart,
    notifications,
    messages,
    wishlist,
    compare,
    layout,
    styles,
    searchStyles,
    userMenuStyles,
    cartStyles,
    notificationStyles
  });

  const categoryBarSection = showCategoryBar && categories.length > 0 ? 
    renderCategoryBar({
      categories,
      navigation,
      featuredDeals,
      megaMenu,
      layout,
      styles,
      categoryMenuStyles,
      featuredDealsStyles
    }) : '';

  const megaMenuSection = megaMenu && categories.length > 0 ? 
    renderMegaMenu(categories, categoryMenuStyles, styles) : '';

  const trustBadgesSection = trustBadges?.enabled ? 
    renderTrustBadges(trustBadges, trustBadgeStyles) : '';

  const statsSection = stats?.enabled ? 
    renderStats(stats, styles) : '';

  const mobileMenuButton = renderMobileMenuButton(styles);
  const mobileMenuHTML = renderMobileMenu({
    mobileStyles,
    categories,
    navigation,
    user,
    sellerTools,
    help,
    styles
  });

  return `
    <header id="${id || 'header-marketplace'}" class="${containerClasses}">
      ${promotionSection}
      <div class="${layout.container}">
        ${topBarSection}
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${mainHeaderSection}
        </div>
        ${categoryBarSection}
        ${megaMenuSection}
      </div>
      ${trustBadgesSection}
      ${statsSection}
      <div class="lg:hidden flex items-center justify-between px-4 py-3 border-t ${styles.border}">
        ${renderMobileLogo(logo, styles)}
        <div class="flex items-center space-x-3">
          ${renderMobileSearch(styles)}
          ${renderMobileCart(cart, cartStyles, styles)}
          ${mobileMenuButton}
        </div>
      </div>
      ${mobileMenuHTML}
    </header>
  `;
}

/**
 * Renders promotion banner
 */
function renderPromotion(promotion: any, promotionStyles: any, style: string): string {
  const bgColor = promotion.color || (style === 'vibrant' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-blue-600');
  
  return `
    <div class="${promotionStyles.container} ${bgColor} text-white">
      <span class="${promotionStyles.text}">
        ${promotion.text || 'Special Offer!'}
        ${promotion.link ? `
          <a href="${promotion.link.url}" class="${promotionStyles.link}">
            ${promotion.link.text}
          </a>
        ` : ''}
      </span>
      ${promotion.dismissible ? `
        <button class="${promotionStyles.dismiss}" data-dismiss-promotion>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      ` : ''}
    </div>
  `;
}

/**
 * Renders top bar
 */
function renderTopBar(config: any): string {
  const { location, currency, language, quickLinks, sellerTools, help, layout, styles, selectorStyles, quickLinksStyles, sellerToolsStyles } = config;
  
  const leftItems = [];
  const rightItems = [];

  // Location selector
  if (location?.enabled) {
    leftItems.push(renderSelector('location', location, selectorStyles, styles));
  }

  // Currency selector
  if (currency?.enabled) {
    leftItems.push(renderSelector('currency', currency, selectorStyles, styles));
  }

  // Language selector
  if (language?.enabled) {
    leftItems.push(renderSelector('language', language, selectorStyles, styles));
  }

  // Quick links
  if (quickLinks.length > 0) {
    rightItems.push(renderQuickLinks(quickLinks, quickLinksStyles, styles));
  }

  // Seller tools
  if (sellerTools?.enabled) {
    rightItems.push(renderSellerTools(sellerTools, sellerToolsStyles, styles));
  }

  // Help
  if (help?.enabled) {
    rightItems.push(renderHelp(help, styles));
  }

  return `
    <div class="${layout.topBar}">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-6">
            ${leftItems.join('')}
          </div>
          <div class="flex items-center space-x-6">
            ${rightItems.join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders main header
 */
function renderMainHeader(config: any): string {
  const { logo, search, user, cart, notifications, messages, wishlist, compare, layout, styles, searchStyles, userMenuStyles, cartStyles, notificationStyles } = config;
  
  return `
    <div class="${layout.mainHeader}">
      <div class="${layout.wrapper}">
        ${renderLogo(logo, layout, styles)}
        ${search?.enabled ? renderSearch(search, searchStyles, styles) : ''}
        ${renderActions({
          user,
          cart,
          notifications,
          messages,
          wishlist,
          compare,
          layout,
          styles,
          userMenuStyles,
          cartStyles,
          notificationStyles
        })}
      </div>
    </div>
  `;
}

/**
 * Renders logo
 */
function renderLogo(logo: any, layout: any, styles: any): string {
  const logoContent = [];

  if (logo.icon) {
    logoContent.push(`<span class="text-2xl">${logo.icon}</span>`);
  }

  if (logo.image) {
    logoContent.push(`
      <img src="${logo.image.src}" alt="${logo.image.alt}" 
        width="${logo.image.width || 150}" 
        height="${logo.image.height || 40}" 
        class="h-10 w-auto"
      />
    `);
  }

  if (logo.text) {
    logoContent.push(`
      <span class="${layout.logo} font-bold text-xl ${styles.text}">
        ${logo.text}
      </span>
    `);
  }

  if (logo.badge) {
    logoContent.push(`
      <span class="px-2 py-0.5 text-xs font-bold rounded ${logo.badge.color || 'bg-blue-100 text-blue-800'}">
        ${logo.badge.text}
      </span>
    `);
  }

  return `
    <div class="${layout.logo}">
      <a href="${logo.url || '/'}" class="flex items-center space-x-2">
        ${logoContent.join('')}
      </a>
    </div>
  `;
}

/**
 * Renders search bar
 */
function renderSearch(search: any, searchStyles: any, styles: any): string {
  return `
    <div class="${searchStyles.container} ${searchStyles.layout?.search || 'flex-1 max-w-2xl mx-8'}">
      <div class="relative w-full">
        ${search.categoryFilter ? `
          <select class="${searchStyles.categorySelect} ${styles.text}">
            <option value="">All Categories</option>
            ${search.suggestions?.categories?.map((cat: string) => `
              <option value="${cat}">${cat}</option>
            `).join('') || ''}
          </select>
        ` : ''}
        <input 
          type="text" 
          placeholder="${search.placeholder || 'Search products...'}"
          class="${searchStyles.input} ${styles.searchBg}"
        />
        <button class="${searchStyles.button} ${styles.button}">
          <svg class="${searchStyles.icon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </button>
        ${search.suggestions ? renderSearchSuggestions(search.suggestions, searchStyles, styles) : ''}
      </div>
    </div>
  `;
}

/**
 * Renders search suggestions dropdown
 */
function renderSearchSuggestions(suggestions: any, searchStyles: any, styles: any): string {
  return `
    <div class="${searchStyles.dropdown} hidden" data-search-dropdown>
      <div class="${searchStyles.suggestions.container}">
        ${suggestions.trending && suggestions.trending.length > 0 ? `
          <div class="${searchStyles.suggestions.section}">
            <h4 class="${searchStyles.suggestions.title}">Trending</h4>
            <div class="${searchStyles.suggestions.list}">
              ${suggestions.trending.map((item: string) => `
                <div class="${searchStyles.suggestions.item}">
                  <span>${item}</span>
                  <svg class="w-4 h-4 ${styles.muted}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Renders actions section
 */
function renderActions(config: any): string {
  const { user, cart, notifications, messages, wishlist, compare, layout, styles, userMenuStyles, cartStyles, notificationStyles } = config;
  
  const actions = [];

  // Compare
  if (compare?.enabled) {
    actions.push(`
      <a href="${compare.url || '/compare'}" class="relative p-2 ${styles.hover} rounded-lg">
        <svg class="w-6 h-6 ${styles.text}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
        </svg>
        ${compare.count ? `
          <span class="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            ${compare.count}
          </span>
        ` : ''}
      </a>
    `);
  }

  // Wishlist
  if (wishlist?.enabled) {
    actions.push(`
      <a href="${wishlist.url || '/wishlist'}" class="relative p-2 ${styles.hover} rounded-lg">
        <svg class="w-6 h-6 ${styles.text}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
        ${wishlist.count ? `
          <span class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            ${wishlist.count}
          </span>
        ` : ''}
      </a>
    `);
  }

  // Messages
  if (messages?.enabled) {
    actions.push(`
      <a href="${messages.url || '/messages'}" class="relative p-2 ${styles.hover} rounded-lg">
        <svg class="w-6 h-6 ${styles.text}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
        </svg>
        ${messages.count ? `
          <span class="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            ${messages.count}
          </span>
        ` : ''}
      </a>
    `);
  }

  // Notifications
  if (notifications?.enabled) {
    actions.push(renderNotifications(notifications, notificationStyles, styles));
  }

  // Cart
  if (cart?.enabled) {
    actions.push(renderCart(cart, cartStyles, styles));
  }

  // User account
  actions.push(renderUserAccount(user, userMenuStyles, styles));

  return `
    <div class="${layout.actions}">
      ${actions.join('')}
    </div>
  `;
}

/**
 * Renders cart with dropdown
 */
function renderCart(cart: any, cartStyles: any, styles: any): string {
  return `
    <div class="relative group">
      <a href="${cart.url || '/cart'}" class="${cartStyles.button}">
        <svg class="${cartStyles.icon} ${styles.text}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
        </svg>
        ${cart.count ? `
          <span class="${cartStyles.badge}">${cart.count}</span>
        ` : ''}
      </a>
      ${cart.preview?.enabled && cart.preview.items ? `
        <div class="${cartStyles.dropdown} hidden group-hover:block">
          <div class="${cartStyles.header}">
            <span class="font-semibold ${styles.text}">Shopping Cart</span>
            <span class="${styles.muted}">${cart.count || 0} items</span>
          </div>
          <div class="${cartStyles.items}">
            ${cart.preview.items.map((item: any) => `
              <div class="${cartStyles.item}">
                ${item.image ? `
                  <img src="${item.image}" alt="${item.name}" class="${cartStyles.image}" />
                ` : ''}
                <div class="${cartStyles.details}">
                  <p class="${cartStyles.name} ${styles.text}">${item.name}</p>
                  <p class="${cartStyles.price}">${item.price}</p>
                  <p class="${cartStyles.quantity}">Qty: ${item.quantity}</p>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="${cartStyles.footer}">
            <div class="${cartStyles.total}">
              <span class="font-semibold ${styles.text}">Total:</span>
              <span class="font-bold ${styles.text}">${cart.total || '$0.00'}</span>
            </div>
            <a href="${cart.url || '/cart'}" class="${cartStyles.checkoutBtn}">
              View Cart & Checkout
            </a>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Renders notifications
 */
function renderNotifications(notifications: any, notificationStyles: any, styles: any): string {
  return `
    <div class="relative group">
      <button class="${notificationStyles.button}">
        <svg class="w-6 h-6 ${styles.text}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
        </svg>
        ${notifications.count ? `
          <span class="${notificationStyles.badge}">${notifications.count}</span>
        ` : ''}
      </button>
      ${notifications.items && notifications.items.length > 0 ? `
        <div class="${notificationStyles.dropdown} hidden group-hover:block">
          <div class="${notificationStyles.header}">
            <span class="font-semibold ${styles.text}">Notifications</span>
            <button class="text-sm ${styles.accent}">Mark all read</button>
          </div>
          <div class="${notificationStyles.list}">
            ${notifications.items.map((item: any) => `
              <div class="${notificationStyles.item} ${!item.read ? notificationStyles.unread : ''}">
                <div class="flex items-start space-x-3">
                  <span class="text-lg ${notificationStyles.icon[item.type || 'alert']}">
                    ${getNotificationIcon(item.type)}
                  </span>
                  <div class="flex-1">
                    <p class="${notificationStyles.title} ${styles.text}">${item.title}</p>
                    ${item.message ? `<p class="${notificationStyles.message}">${item.message}</p>` : ''}
                    ${item.time ? `<p class="${notificationStyles.time}">${item.time}</p>` : ''}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Renders user account
 */
function renderUserAccount(user: any, userMenuStyles: any, styles: any): string {
  if (!user.auth) {
    return `
      <div class="relative group">
        <button class="${userMenuStyles.trigger}">
          <div class="${userMenuStyles.avatar}"></div>
          <span class="${userMenuStyles.text} ${styles.text}">Account</span>
          <svg class="w-4 h-4 ${styles.muted}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </button>
        ${renderUserDropdown(user, userMenuStyles, styles)}
      </div>
    `;
  }

  return `
    <div class="flex items-center space-x-2">
      <a href="${user.auth.loginUrl || '/login'}" class="${styles.text} hover:${styles.accent}">
        ${user.auth.loginText || 'Sign In'}
      </a>
      <span class="${styles.muted}">|</span>
      <a href="${user.auth.signupUrl || '/signup'}" class="${styles.accent} font-medium">
        ${user.auth.signupText || 'Sign Up'}
      </a>
    </div>
  `;
}

/**
 * Renders user dropdown menu
 */
function renderUserDropdown(user: any, userMenuStyles: any, styles: any): string {
  const menu = user.menu || {};
  
  return `
    <div class="${userMenuStyles.dropdown} hidden group-hover:block">
      ${user.sellerDashboard?.enabled ? `
        <div class="${userMenuStyles.header}">
          <p class="text-sm font-medium ${styles.text}">Seller Dashboard</p>
          <div class="flex items-center space-x-4 mt-2">
            ${user.sellerDashboard.stats ? `
              <div class="text-xs">
                <span class="${styles.muted}">Sales:</span> 
                <span class="font-bold">${user.sellerDashboard.stats.sales || 0}</span>
              </div>
              <div class="text-xs">
                <span class="${styles.muted}">Revenue:</span> 
                <span class="font-bold">${user.sellerDashboard.stats.revenue || '$0'}</span>
              </div>
            ` : ''}
          </div>
        </div>
      ` : ''}
      <div class="${userMenuStyles.menu}">
        ${menu.profile !== false ? `
          <a href="/profile" class="${userMenuStyles.item}">
            <svg class="${userMenuStyles.icon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
            <span>My Profile</span>
          </a>
        ` : ''}
        ${menu.orders !== false ? `
          <a href="/orders" class="${userMenuStyles.item}">
            <svg class="${userMenuStyles.icon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
            </svg>
            <span>My Orders</span>
          </a>
        ` : ''}
        ${menu.wishlist !== false ? `
          <a href="/wishlist" class="${userMenuStyles.item}">
            <svg class="${userMenuStyles.icon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
            <span>Wishlist</span>
          </a>
        ` : ''}
        <div class="border-t ${styles.border} my-2"></div>
        <a href="/logout" class="${userMenuStyles.item}">
          <svg class="${userMenuStyles.icon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
          </svg>
          <span>Sign Out</span>
        </a>
      </div>
    </div>
  `;
}

/**
 * Renders category bar
 */
function renderCategoryBar(config: any): string {
  const { categories, navigation, featuredDeals, megaMenu, layout, styles, categoryMenuStyles, featuredDealsStyles } = config;
  
  return `
    <div class="${layout.categoryBar} ${styles.categoryBg}">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between">
          <div class="${categoryMenuStyles.container}">
            ${categories.map((cat: any) => `
              <div class="relative group">
                <a href="${cat.url}" class="${categoryMenuStyles.item} ${styles.hover}">
                  ${cat.icon ? `<span class="${categoryMenuStyles.icon}">${cat.icon}</span>` : ''}
                  <span class="${categoryMenuStyles.text}">${cat.name}</span>
                  ${cat.count ? `<span class="${styles.muted} text-xs">(${cat.count})</span>` : ''}
                  ${cat.badge ? `<span class="${categoryMenuStyles.badge} ${styles.badge}">${cat.badge}</span>` : ''}
                </a>
                ${cat.subcategories && !megaMenu ? renderCategoryDropdown(cat, categoryMenuStyles, styles) : ''}
              </div>
            `).join('')}
            ${navigation.map((item: any) => `
              <a href="${item.url}" class="${categoryMenuStyles.item} ${item.highlight ? styles.accent : ''} ${styles.hover}">
                ${item.icon ? `<span class="${categoryMenuStyles.icon}">${item.icon}</span>` : ''}
                <span class="${categoryMenuStyles.text}">${item.label}</span>
                ${item.badge ? `<span class="${categoryMenuStyles.badge} ${styles.badge}">${item.badge}</span>` : ''}
              </a>
            `).join('')}
          </div>
          ${featuredDeals?.enabled ? renderFeaturedDeals(featuredDeals, featuredDealsStyles) : ''}
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders category dropdown
 */
function renderCategoryDropdown(category: any, categoryMenuStyles: any, styles: any): string {
  return `
    <div class="${categoryMenuStyles.dropdown} hidden group-hover:block">
      ${category.subcategories.map((sub: any) => `
        <a href="${sub.url}" class="${categoryMenuStyles.megaMenu.link} ${styles.text}">
          ${sub.name}
          ${sub.count ? `<span class="${styles.muted} text-xs ml-auto">(${sub.count})</span>` : ''}
          ${sub.trending ? `<span class="ml-2 text-xs text-red-500">HOT</span>` : ''}
        </a>
      `).join('')}
    </div>
  `;
}

/**
 * Renders mega menu
 */
function renderMegaMenu(categories: any[], categoryMenuStyles: any, styles: any): string {
  return `
    <div class="${categoryMenuStyles.megaMenu.container} hidden" data-mega-menu>
      <div class="${categoryMenuStyles.megaMenu.grid}">
        ${categories.slice(0, 4).map((cat: any) => `
          <div class="${categoryMenuStyles.megaMenu.column}">
            <h3 class="${categoryMenuStyles.megaMenu.heading} ${styles.text}">
              ${cat.icon ? `<span class="mr-2">${cat.icon}</span>` : ''}
              ${cat.name}
            </h3>
            ${cat.subcategories ? cat.subcategories.map((sub: any) => `
              <a href="${sub.url}" class="${categoryMenuStyles.megaMenu.link} ${styles.text}">
                ${sub.name}
                ${sub.trending ? `<span class="ml-2 text-xs text-red-500">NEW</span>` : ''}
              </a>
            `).join('') : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Renders selector (location/currency/language)
 */
function renderSelector(type: string, data: any, selectorStyles: any, styles: any): string {
  const icons = {
    location: '📍',
    currency: '💱',
    language: '🌐'
  };

  return `
    <div class="${selectorStyles.container} group">
      <button class="${selectorStyles.trigger} ${styles.text}">
        <span>${icons[type]}</span>
        <span>${data.current || 'Select'}</span>
        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      ${data.options ? `
        <div class="${selectorStyles.dropdown} hidden group-hover:block">
          <div class="${selectorStyles.list}">
            ${data.options.map((option: any) => `
              <div class="${selectorStyles.item} ${option.code === data.current ? selectorStyles.active : ''}">
                ${option.flag || ''} ${option.name || option.label || option.code}
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Renders quick links
 */
function renderQuickLinks(quickLinks: any[], quickLinksStyles: any, styles: any): string {
  return `
    <div class="${quickLinksStyles.container}">
      ${quickLinks.map(link => `
        <a href="${link.url}" class="${quickLinksStyles.link} ${styles.text}">
          ${link.icon ? `<span class="${quickLinksStyles.icon}">${link.icon}</span>` : ''}
          <span class="${quickLinksStyles.text}">${link.label}</span>
        </a>
      `).join('')}
    </div>
  `;
}

/**
 * Renders seller tools
 */
function renderSellerTools(sellerTools: any, sellerToolsStyles: any, styles: any): string {
  return `
    <div class="${sellerToolsStyles.container}">
      ${sellerTools.listItem ? `
        <a href="${sellerTools.listItem.url}" class="${sellerToolsStyles.button} ${sellerToolsStyles.primary}">
          ${sellerTools.listItem.text || 'Sell on Platform'}
        </a>
      ` : ''}
      ${sellerTools.dashboard ? `
        <a href="${sellerTools.dashboard.url}" class="${sellerToolsStyles.button} ${sellerToolsStyles.secondary}">
          ${sellerTools.dashboard.text || 'Seller Dashboard'}
        </a>
      ` : ''}
    </div>
  `;
}

/**
 * Renders help menu
 */
function renderHelp(help: any, styles: any): string {
  return `
    <div class="relative group">
      <button class="flex items-center space-x-1 text-sm ${styles.text} hover:${styles.accent}">
        <span>Help</span>
        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      ${help.items ? `
        <div class="absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border ${styles.border} hidden group-hover:block">
          <div class="py-2">
            ${help.items.map((item: any) => `
              <a href="${item.url}" class="block px-4 py-2 text-sm ${styles.text} hover:bg-gray-50">
                ${item.icon ? `<span class="mr-2">${item.icon}</span>` : ''}
                ${item.label}
              </a>
            `).join('')}
            ${help.contact ? `
              <div class="border-t ${styles.border} mt-2 pt-2 px-4 pb-2">
                ${help.contact.phone ? `<p class="text-xs ${styles.muted}">Call: ${help.contact.phone}</p>` : ''}
                ${help.contact.email ? `<p class="text-xs ${styles.muted}">Email: ${help.contact.email}</p>` : ''}
                ${help.contact.chat ? `<button class="text-xs ${styles.accent} font-medium mt-1">Live Chat</button>` : ''}
              </div>
            ` : ''}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Renders featured deals
 */
function renderFeaturedDeals(featuredDeals: any, featuredDealsStyles: any): string {
  return `
    <div class="${featuredDealsStyles.container}">
      ${featuredDeals.items?.map((deal: any) => `
        <a href="${deal.url}" class="${featuredDealsStyles.deal}">
          <span class="${featuredDealsStyles.discount}">${deal.discount}</span>
          <span class="${featuredDealsStyles.title}">${deal.title}</span>
          ${deal.endTime ? `<span class="${featuredDealsStyles.timer}">⏰ ${deal.endTime}</span>` : ''}
        </a>
      `).join('') || ''}
    </div>
  `;
}

/**
 * Renders trust badges
 */
function renderTrustBadges(trustBadges: any, trustBadgeStyles: any): string {
  return `
    <div class="${trustBadgeStyles.container} justify-center py-2 border-t">
      ${trustBadges.items?.map((badge: any) => `
        <div class="${trustBadgeStyles.badge}" title="${badge.tooltip || ''}">
          ${badge.icon ? `<span class="${trustBadgeStyles.icon}">${badge.icon}</span>` : ''}
          <span class="${trustBadgeStyles.text}">${badge.name}</span>
        </div>
      `).join('') || ''}
    </div>
  `;
}

/**
 * Renders platform stats
 */
function renderStats(stats: any, styles: any): string {
  return `
    <div class="bg-gray-50 py-2 border-t ${styles.border}">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-center space-x-8">
          ${stats.items?.map((stat: any) => `
            <div class="flex items-center space-x-2">
              ${stat.icon ? `<span class="text-2xl">${stat.icon}</span>` : ''}
              <div>
                <span class="font-bold ${styles.text}">${stat.value}</span>
                <span class="text-sm ${styles.muted} ml-1">${stat.label}</span>
                ${stat.trend ? `
                  <span class="ml-2 text-xs ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}">
                    ${stat.trend === 'up' ? '↑' : '↓'}
                  </span>
                ` : ''}
              </div>
            </div>
          `).join('') || ''}
        </div>
      </div>
    </div>
  `;
}

/**
 * Gets notification icon
 */
function getNotificationIcon(type?: string): string {
  const icons = {
    order: '🛍️',
    message: '💬',
    alert: '⚠️',
    promotion: '🎉'
  };
  return icons[type || 'alert'] || '🔔';
}

/**
 * Renders mobile logo
 */
function renderMobileLogo(logo: any, styles: any): string {
  if (logo.image) {
    return `<img src="${logo.image.src}" alt="${logo.image.alt}" class="h-8 w-auto" />`;
  }
  return `<span class="font-bold text-lg ${styles.text}">${logo.text || 'Marketplace'}</span>`;
}

/**
 * Renders mobile search
 */
function renderMobileSearch(styles: any): string {
  return `
    <button class="${styles.text}">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
      </svg>
    </button>
  `;
}

/**
 * Renders mobile cart
 */
function renderMobileCart(cart: any, cartStyles: any, styles: any): string {
  if (!cart?.enabled) return '';
  
  return `
    <a href="${cart.url || '/cart'}" class="relative">
      <svg class="w-6 h-6 ${styles.text}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
      </svg>
      ${cart.count ? `
        <span class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
          ${cart.count}
        </span>
      ` : ''}
    </a>
  `;
}

/**
 * Renders mobile menu button
 */
function renderMobileMenuButton(styles: any): string {
  return `
    <button class="${styles.text}" data-mobile-menu-toggle>
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </button>
  `;
}

/**
 * Renders mobile menu
 */
function renderMobileMenu(config: any): string {
  const { mobileStyles, categories, navigation, user, sellerTools, help, styles } = config;
  
  return `
    <div class="${mobileStyles.container}" data-mobile-menu>
      <div class="${mobileStyles.overlay}"></div>
      <div class="${mobileStyles.content}">
        <div class="p-4 border-b ${styles.border}">
          <button class="absolute top-4 right-4 ${styles.text}" data-mobile-menu-close>
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
          <h3 class="font-bold text-lg ${styles.text}">Menu</h3>
        </div>
        
        <div class="p-4">
          ${user?.auth ? `
            <div class="mb-4 pb-4 border-b ${styles.border}">
              <a href="${user.auth.loginUrl || '/login'}" class="block py-2 ${styles.accent} font-medium">
                ${user.auth.loginText || 'Sign In'}
              </a>
              <a href="${user.auth.signupUrl || '/signup'}" class="block py-2 ${styles.text}">
                ${user.auth.signupText || 'Create Account'}
              </a>
            </div>
          ` : ''}
          
          <div class="space-y-2">
            <h4 class="font-semibold ${styles.text} mb-2">Categories</h4>
            ${categories.map((cat: any) => `
              <a href="${cat.url}" class="block py-2 ${styles.text}">
                ${cat.icon ? `<span class="mr-2">${cat.icon}</span>` : ''}
                ${cat.name}
                ${cat.count ? `<span class="${styles.muted} text-sm ml-2">(${cat.count})</span>` : ''}
              </a>
            `).join('')}
          </div>
          
          ${navigation.length > 0 ? `
            <div class="mt-6 pt-6 border-t ${styles.border} space-y-2">
              ${navigation.map((item: any) => `
                <a href="${item.url}" class="block py-2 ${styles.text}">
                  ${item.label}
                  ${item.badge ? `<span class="ml-2 px-2 py-0.5 ${styles.badge} text-xs rounded-full">${item.badge}</span>` : ''}
                </a>
              `).join('')}
            </div>
          ` : ''}
          
          ${sellerTools?.enabled ? `
            <div class="mt-6 pt-6 border-t ${styles.border}">
              ${sellerTools.listItem ? `
                <a href="${sellerTools.listItem.url}" class="block py-2 ${styles.accent} font-medium">
                  ${sellerTools.listItem.text || 'Start Selling'}
                </a>
              ` : ''}
            </div>
          ` : ''}
          
          ${help?.enabled ? `
            <div class="mt-6 pt-6 border-t ${styles.border}">
              <h4 class="font-semibold ${styles.text} mb-2">Help & Support</h4>
              ${help.items?.map((item: any) => `
                <a href="${item.url}" class="block py-2 ${styles.text} text-sm">
                  ${item.label}
                </a>
              `).join('') || ''}
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}