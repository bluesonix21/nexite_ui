/**
 * @fileoverview Header Ecommerce component template
 * HTML generation functions for e-commerce platform header
 */

import { HeaderEcommerceProps } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants,
  categoryMenuStyles,
  searchBarStyles,
  cartDropdownStyles,
  accountDropdownStyles,
  promoBarStyles,
  badgeStyles,
  mobileMenuStyles
} from './variants';

/**
 * Generate promotional bar HTML
 */
function generatePromoBar(promo: any): string {
  if (!promo) return '';

  const promoStyle = promoBarStyles[promo.type || 'announcement'];
  
  return `
    <div class="${promoStyle} text-center py-2 px-4 text-sm">
      <div class="max-w-7xl mx-auto flex items-center justify-center space-x-2">
        ${promo.countdown ? `
          <div class="flex items-center space-x-1 font-medium">
            <span>⏰</span>
            <span id="countdown" data-end="${promo.countdown.endTime}">
              ${promo.countdown.text || 'Ends in:'} <span class="font-bold">00:00:00</span>
            </span>
          </div>
        ` : ''}
        <span>${promo.text}</span>
        ${promo.code ? `
          <code class="px-2 py-0.5 bg-white/20 rounded font-mono font-bold">${promo.code}</code>
        ` : ''}
        ${promo.link ? `
          <a href="${promo.link.url}" class="underline hover:no-underline font-medium">
            ${promo.link.text}
          </a>
        ` : ''}
        ${promo.dismissible ? `
          <button class="ml-4 hover:opacity-70">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
            </svg>
          </button>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generate top bar HTML
 */
function generateTopBar(props: any, style: any): string {
  const { topBar, currency, language, customerService, quickLinks } = props;
  
  if (!topBar && !currency && !language && !customerService && !quickLinks?.length) return '';

  return `
    <div class="bg-gray-50 border-b border-gray-200 text-xs">
      <div class="max-w-7xl mx-auto px-4 py-2">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            ${topBar?.left?.map((item: string) => `
              <span class="text-gray-600">${item}</span>
            `).join('') || ''}
            ${customerService ? `
              <div class="flex items-center space-x-2 text-gray-600">
                ${customerService.phone ? `
                  <a href="tel:${customerService.phone}" class="flex items-center hover:text-gray-900">
                    <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                    ${customerService.phone}
                  </a>
                ` : ''}
                ${customerService.chat ? `
                  <button class="flex items-center hover:text-gray-900">
                    <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                    </svg>
                    Live Chat
                  </button>
                ` : ''}
              </div>
            ` : ''}
          </div>
          
          ${topBar?.center ? `
            <div class="hidden lg:block text-gray-600">
              ${topBar.center}
            </div>
          ` : ''}
          
          <div class="flex items-center space-x-4">
            ${quickLinks?.map((link: any) => `
              <a href="${link.url}" class="text-gray-600 hover:text-gray-900 ${link.highlight ? 'font-medium text-red-600' : ''}">
                ${link.icon ? `<span class="mr-1">${link.icon}</span>` : ''}
                ${link.label}
                ${link.badge ? `<span class="ml-1 px-1 py-0.5 text-xs ${badgeStyles[link.badge] || 'bg-gray-500 text-white'} rounded">${link.badge}</span>` : ''}
              </a>
            `).join('') || ''}
            ${currency ? `
              <select class="bg-transparent text-gray-600 hover:text-gray-900 focus:outline-none cursor-pointer">
                ${currency.options.map((opt: any) => `
                  <option value="${opt.code}" ${opt.code === currency.current ? 'selected' : ''}>
                    ${opt.symbol} ${opt.code}
                  </option>
                `).join('')}
              </select>
            ` : ''}
            ${language ? `
              <select class="bg-transparent text-gray-600 hover:text-gray-900 focus:outline-none cursor-pointer">
                ${language.options.map((opt: any) => `
                  <option value="${opt.code}" ${opt.code === language.current ? 'selected' : ''}>
                    ${opt.flag || ''} ${opt.label}
                  </option>
                `).join('')}
              </select>
            ` : ''}
            ${topBar?.right?.map((item: string) => `
              <span class="text-gray-600">${item}</span>
            `).join('') || ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Generate logo HTML
 */
function generateLogo(logo: any): string {
  if (!logo) return '';

  return `
    <a href="${logo.url || '/'}" class="flex items-center">
      ${logo.type === 'image' && logo.image ? `
        <img 
          src="${logo.image.src}" 
          alt="${logo.image.alt || 'Logo'}"
          class="h-10"
          ${logo.image.width ? `width="${logo.image.width}"` : ''}
          ${logo.image.height ? `height="${logo.image.height}"` : ''}
        >
      ` : `
        <span class="text-2xl font-bold">${logo.text || 'Store'}</span>
      `}
      ${logo.badge ? `
        <span class="ml-2 px-2 py-0.5 text-xs font-bold ${badgeStyles[logo.badge.color || 'new'] || 'bg-red-500 text-white'} rounded">
          ${logo.badge.text}
        </span>
      ` : ''}
    </a>
  `;
}

/**
 * Generate search bar HTML
 */
function generateSearchBar(search: any, style: any): string {
  if (!search) return '';

  const searchStyle = searchBarStyles.default;
  
  return `
    <div class="relative flex-1 max-w-2xl mx-4 lg:mx-8">
      <form class="${searchStyle.container}">
        ${search.showCategories && search.categories ? `
          <select class="${searchStyle.categorySelect}">
            <option value="">All Categories</option>
            ${search.categories.map((cat: any) => `
              <option value="${cat.value}">${cat.label}</option>
            `).join('')}
          </select>
        ` : ''}
        <input 
          type="search" 
          placeholder="${search.placeholder || 'Search products...'}"
          class="${searchStyle.input} ${style.searchBg} ${style.searchBorder}"
        >
        <button type="submit" class="${searchStyle.button} ${style.searchButton}">
          ${search.buttonText || `
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          `}
        </button>
        ${search.voiceSearch ? `
          <button type="button" class="absolute right-16 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/>
            </svg>
          </button>
        ` : ''}
      </form>
      
      ${search.showSuggestions && (search.popularSearches?.length || search.recentSearches?.length) ? `
        <div class="${searchStyle.suggestions} hidden">
          ${search.recentSearches?.length ? `
            <div class="p-3 border-b">
              <h4 class="text-xs font-medium text-gray-500 uppercase mb-2">Recent Searches</h4>
              <div class="space-y-1">
                ${search.recentSearches.map((item: string) => `
                  <a href="#" class="block py-1 text-sm text-gray-700 hover:text-blue-600">
                    <svg class="w-4 h-4 inline mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    ${item}
                  </a>
                `).join('')}
              </div>
            </div>
          ` : ''}
          ${search.popularSearches?.length ? `
            <div class="p-3">
              <h4 class="text-xs font-medium text-gray-500 uppercase mb-2">Popular Searches</h4>
              <div class="flex flex-wrap gap-2">
                ${search.popularSearches.map((item: string) => `
                  <a href="#" class="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200">
                    ${item}
                  </a>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate cart button with dropdown
 */
function generateCart(cart: any, style: any): string {
  if (!cart) return '';

  return `
    <div class="relative group">
      <a href="${cart.url || '/cart'}" class="flex items-center space-x-1 ${style.cartIcon} relative">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
        ${cart.count ? `
          <span class="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-xs font-bold ${style.badge} rounded-full">
            ${cart.count}
          </span>
        ` : ''}
        <div class="hidden lg:block">
          <span class="text-xs text-gray-500">Cart</span>
          ${cart.total ? `
            <span class="block text-sm font-semibold">${cart.total}</span>
          ` : ''}
        </div>
      </a>
      
      ${cart.showPreview ? `
        <div class="${cartDropdownStyles.container} opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
          <div class="${cartDropdownStyles.header}">
            <h3 class="font-semibold">Shopping Cart</h3>
            ${cart.count ? `
              <span class="text-sm text-gray-500">${cart.count} items</span>
            ` : ''}
          </div>
          
          ${cart.previewItems?.length ? `
            <div class="${cartDropdownStyles.items}">
              ${cart.previewItems.map((item: any) => `
                <div class="${cartDropdownStyles.item}">
                  ${item.image ? `
                    <img src="${item.image}" alt="${item.name}" class="${cartDropdownStyles.image}">
                  ` : ''}
                  <div class="flex-1">
                    <h4 class="text-sm font-medium">${item.name}</h4>
                    <p class="text-sm text-gray-500">Qty: ${item.quantity}</p>
                  </div>
                  <span class="text-sm font-medium">${item.price}</span>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="p-8 text-center text-gray-500">
              ${cart.emptyMessage || 'Your cart is empty'}
            </div>
          `}
          
          ${cart.previewItems?.length ? `
            <div class="${cartDropdownStyles.footer}">
              <div class="${cartDropdownStyles.total}">
                <span>Total:</span>
                <span>${cart.total || '$0.00'}</span>
              </div>
              <div class="${cartDropdownStyles.buttons}">
                <a href="${cart.url || '/cart'}" class="px-4 py-2 text-center border border-gray-300 rounded hover:bg-gray-50">
                  ${cart.viewCartText || 'View Cart'}
                </a>
                <a href="/checkout" class="px-4 py-2 text-center bg-blue-600 text-white rounded hover:bg-blue-700">
                  ${cart.checkoutText || 'Checkout'}
                </a>
              </div>
            </div>
          ` : ''}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate account button with dropdown
 */
function generateAccount(account: any, style: any): string {
  if (!account) return '';

  return `
    <div class="relative group">
      <button class="flex items-center space-x-2 ${style.accountIcon}">
        ${account.avatar ? `
          <img src="${account.avatar}" alt="${account.userName}" class="w-8 h-8 rounded-full">
        ` : `
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>
        `}
        <div class="hidden lg:block text-left">
          <span class="text-xs text-gray-500">
            ${account.isLoggedIn ? 'Hello,' : 'Sign In'}
          </span>
          <span class="block text-sm font-semibold">
            ${account.isLoggedIn ? account.userName : 'Account'}
          </span>
        </div>
      </button>
      
      <div class="${accountDropdownStyles.container} opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
        ${account.isLoggedIn ? `
          <div class="${accountDropdownStyles.header}">
            <div class="flex items-center space-x-3">
              ${account.avatar ? `
                <img src="${account.avatar}" alt="${account.userName}" class="w-10 h-10 rounded-full">
              ` : ''}
              <div>
                <p class="font-semibold">${account.userName}</p>
                <p class="text-xs text-gray-500">Manage Account</p>
              </div>
            </div>
          </div>
          <div class="${accountDropdownStyles.menu}">
            ${account.menuItems?.map((item: any) => `
              <a href="${item.url}" class="${accountDropdownStyles.item}">
                ${item.icon ? `<span>${item.icon}</span>` : ''}
                <span>${item.label}</span>
                ${item.badge ? `
                  <span class="${accountDropdownStyles.badge}">${item.badge}</span>
                ` : ''}
              </a>
            `).join('') || ''}
            <div class="${accountDropdownStyles.divider}"></div>
            <a href="/logout" class="${accountDropdownStyles.item} text-red-600">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
              <span>Sign Out</span>
            </a>
          </div>
        ` : `
          <div class="${accountDropdownStyles.menu}">
            <a href="${account.loginUrl || '/login'}" class="block px-4 py-2 text-center bg-blue-600 text-white rounded hover:bg-blue-700">
              Sign In
            </a>
            <p class="text-center text-sm text-gray-500 mt-2">
              New customer?
              <a href="${account.registerUrl || '/register'}" class="text-blue-600 hover:underline">
                Start here
              </a>
            </p>
            <div class="${accountDropdownStyles.divider}"></div>
            <a href="/orders" class="${accountDropdownStyles.item}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
              <span>Track Orders</span>
            </a>
            <a href="/wishlist" class="${accountDropdownStyles.item}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
              <span>Wishlist</span>
            </a>
          </div>
        `}
      </div>
    </div>
  `;
}

/**
 * Generate categories navigation
 */
function generateCategories(categories: any[], style: any, showDepartments: boolean, departmentsText: string): string {
  if (!categories || categories.length === 0) return '';

  return `
    <nav class="bg-white border-b">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex items-center space-x-6">
          ${showDepartments ? `
            <button class="flex items-center space-x-2 py-3 px-4 bg-blue-600 text-white hover:bg-blue-700">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
              <span class="font-medium">${departmentsText || 'All Departments'}</span>
            </button>
          ` : ''}
          
          ${categories.map(cat => `
            <div class="relative group">
              <a href="${cat.url || '#'}" class="flex items-center py-3 ${style.categoryItem} ${cat.featured ? 'font-semibold' : ''} ${cat.sale ? 'text-red-600' : ''}">
                ${cat.icon ? `<span class="mr-1">${cat.icon}</span>` : ''}
                ${cat.label}
                ${cat.sale ? `<span class="ml-1 text-xs bg-red-500 text-white px-1 rounded">SALE</span>` : ''}
                ${cat.subcategories ? `
                  <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                  </svg>
                ` : ''}
              </a>
              
              ${cat.subcategories ? `
                <div class="${categoryMenuStyles.default.container} opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div class="${categoryMenuStyles.default.wrapper}">
                    <div class="${categoryMenuStyles.default.grid}">
                      ${cat.subcategories.map((sub: any) => `
                        <div class="${categoryMenuStyles.default.column}">
                          ${sub.title ? `
                            <h3 class="${categoryMenuStyles.default.title}">${sub.title}</h3>
                          ` : ''}
                          ${sub.items.map((item: any) => `
                            <a href="${item.url}" class="${categoryMenuStyles.default.item}">
                              ${item.label}
                              ${item.count ? `<span class="text-gray-400">(${item.count})</span>` : ''}
                              ${item.badge ? `<span class="ml-1 text-xs ${badgeStyles[item.badge] || 'bg-gray-500 text-white'} px-1 rounded">${item.badge}</span>` : ''}
                            </a>
                          `).join('')}
                        </div>
                      `).join('')}
                      
                      ${cat.featuredProducts?.length ? `
                        <div class="${categoryMenuStyles.default.featured}">
                          <h3 class="font-semibold mb-3">Featured Products</h3>
                          <div class="space-y-3">
                            ${cat.featuredProducts.map((product: any) => `
                              <a href="${product.url}" class="flex items-center space-x-3 hover:bg-white p-2 rounded">
                                <img src="${product.image}" alt="${product.title}" class="w-16 h-16 object-cover rounded">
                                <div>
                                  <p class="text-sm font-medium">${product.title}</p>
                                  <div class="flex items-center space-x-2">
                                    <span class="text-sm font-bold">${product.price}</span>
                                    ${product.originalPrice ? `
                                      <span class="text-xs text-gray-500 line-through">${product.originalPrice}</span>
                                    ` : ''}
                                  </div>
                                </div>
                              </a>
                            `).join('')}
                          </div>
                        </div>
                      ` : ''}
                    </div>
                  </div>
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    </nav>
  `;
}

/**
 * Generate mobile menu
 */
function generateMobileMenu(props: any, style: any): string {
  const menuStyle = mobileMenuStyles[props.mobile?.menuStyle || 'slide'];
  
  return `
    <!-- Mobile Menu Button -->
    <button id="mobile-menu-btn" class="lg:hidden p-2 ${style.text}">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
      </svg>
    </button>
    
    <!-- Mobile Menu -->
    <div id="mobile-menu" class="${menuStyle.container}">
      ${props.mobile?.menuStyle === 'slide' ? `
        <div class="${menuStyle.overlay}"></div>
      ` : ''}
      
      <div class="${menuStyle.header}">
        <span class="text-lg font-semibold">Menu</span>
        <button id="close-menu-btn" class="p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
      
      <div class="${menuStyle.content}">
        ${props.mobile?.showSearch !== false && props.search ? `
          <div class="p-4 border-b">
            <form class="relative">
              <input 
                type="search" 
                placeholder="${props.search.placeholder || 'Search...'}"
                class="w-full px-4 py-2 pr-10 border rounded-lg"
              >
              <button type="submit" class="absolute right-2 top-2 p-1">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </button>
            </form>
          </div>
        ` : ''}
        
        ${props.categories?.length && props.mobile?.showCategories !== false ? `
          <div class="p-4">
            <h3 class="font-semibold mb-3">Categories</h3>
            <div class="space-y-2">
              ${props.categories.map((cat: any) => `
                <a href="${cat.url || '#'}" class="block py-2 text-gray-700 hover:text-blue-600">
                  ${cat.icon ? `<span class="mr-2">${cat.icon}</span>` : ''}
                  ${cat.label}
                  ${cat.sale ? `<span class="ml-2 text-xs bg-red-500 text-white px-1 rounded">SALE</span>` : ''}
                </a>
              `).join('')}
            </div>
          </div>
        ` : ''}
        
        <div class="p-4 border-t">
          ${props.account ? `
            ${props.account.isLoggedIn ? `
              <div class="mb-4">
                <p class="text-sm text-gray-500">Hello,</p>
                <p class="font-semibold">${props.account.userName}</p>
              </div>
            ` : `
              <div class="space-y-2 mb-4">
                <a href="${props.account.loginUrl || '/login'}" class="block w-full py-2 text-center bg-blue-600 text-white rounded hover:bg-blue-700">
                  Sign In
                </a>
                <a href="${props.account.registerUrl || '/register'}" class="block w-full py-2 text-center border border-gray-300 rounded hover:bg-gray-50">
                  Create Account
                </a>
              </div>
            `}
          ` : ''}
          
          <div class="space-y-2">
            <a href="/orders" class="block py-2 text-gray-700 hover:text-blue-600">Orders</a>
            <a href="/wishlist" class="block py-2 text-gray-700 hover:text-blue-600">Wishlist</a>
            <a href="/help" class="block py-2 text-gray-700 hover:text-blue-600">Help & Support</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Main template function
 */
export function headerEcommerceTemplate(props: HeaderEcommerceProps): string {
  const {
    logo = { text: 'Store', type: 'text' },
    categories = [],
    search,
    cart,
    account,
    promo,
    quickLinks = [],
    topBar,
    variant = 'default',
    style = 'modern',
    theme = 'light',
    sticky = false,
    showDepartments = false,
    departmentsText,
    showOffers = false,
    offersLink,
    currency,
    language,
    customerService,
    social,
    mobile,
    analytics
  } = props;

  // Get variant configurations
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const themeConfig = themeVariants[theme];

  return `
    <!-- Header Ecommerce Component -->
    <header class="${themeConfig.background} ${sticky ? 'sticky top-0 z-50' : ''}" ${analytics?.trackSearch ? 'data-track="search"' : ''}>
      ${generatePromoBar(promo)}
      ${generateTopBar(props, styleConfig)}
      
      <!-- Main Header -->
      <div class="${layoutConfig.mainBar || ''} ${themeConfig.border}">
        <div class="max-w-7xl mx-auto px-4 py-3">
          <div class="${layoutConfig.wrapper}">
            <!-- Logo -->
            <div class="${layoutConfig.logo}">
              ${generateLogo(logo)}
            </div>
            
            <!-- Search Bar -->
            <div class="${layoutConfig.search}">
              ${generateSearchBar(search, styleConfig)}
            </div>
            
            <!-- Actions -->
            <div class="${layoutConfig.actions}">
              ${account?.showWishlist ? `
                <a href="/wishlist" class="relative ${styleConfig.accountIcon}">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                  ${account.wishlistCount ? `
                    <span class="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center text-xs ${styleConfig.badge} rounded-full">
                      ${account.wishlistCount}
                    </span>
                  ` : ''}
                </a>
              ` : ''}
              
              ${generateAccount(account, styleConfig)}
              ${generateCart(cart, styleConfig)}
              
              ${showOffers && offersLink ? `
                <a href="${offersLink.url}" class="hidden lg:flex items-center px-3 py-1.5 bg-red-500 text-white rounded hover:bg-red-600">
                  ${offersLink.text}
                  ${offersLink.badge ? `
                    <span class="ml-2 px-1.5 py-0.5 text-xs bg-white text-red-500 rounded">
                      ${offersLink.badge}
                    </span>
                  ` : ''}
                </a>
              ` : ''}
              
              ${generateMobileMenu(props, styleConfig)}
            </div>
          </div>
        </div>
      </div>
      
      <!-- Categories Navigation -->
      <div class="${layoutConfig.categories}">
        ${generateCategories(categories, styleConfig, showDepartments, departmentsText || '')}
      </div>
    </header>
    
    <script>
      // Mobile menu toggle
      document.addEventListener('DOMContentLoaded', function() {
        const menuBtn = document.getElementById('mobile-menu-btn');
        const closeBtn = document.getElementById('close-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const overlay = mobileMenu?.querySelector('.fixed.inset-0');
        
        if (menuBtn && mobileMenu) {
          menuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('translate-x-full', '-translate-x-full', 'translate-y-full');
          });
        }
        
        if (closeBtn && mobileMenu) {
          closeBtn.addEventListener('click', () => {
            const style = '${mobile?.menuStyle || 'slide'}';
            if (style === 'slide') {
              mobileMenu.classList.add('-translate-x-full');
            } else if (style === 'fullscreen') {
              mobileMenu.classList.add('translate-y-full');
            } else {
              mobileMenu.classList.add('translate-x-full');
            }
          });
        }
        
        if (overlay) {
          overlay.addEventListener('click', () => {
            mobileMenu.classList.add('-translate-x-full', 'translate-x-full');
          });
        }
        
        ${promo?.countdown ? `
          // Countdown timer
          const countdown = document.getElementById('countdown');
          if (countdown) {
            const endTime = new Date(countdown.dataset.end).getTime();
            
            setInterval(() => {
              const now = new Date().getTime();
              const distance = endTime - now;
              
              if (distance > 0) {
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                
                const timeStr = hours.toString().padStart(2, '0') + ':' + 
                               minutes.toString().padStart(2, '0') + ':' + 
                               seconds.toString().padStart(2, '0');
                
                const timeSpan = countdown.querySelector('.font-bold');
                if (timeSpan) timeSpan.textContent = timeStr;
              }
            }, 1000);
          }
        ` : ''}
        
        ${analytics?.trackSearch ? `
          // Track search
          const searchForm = document.querySelector('form');
          if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
              const input = searchForm.querySelector('input[type="search"]');
              if (typeof gtag !== 'undefined' && input) {
                gtag('event', 'search', {
                  search_term: input.value
                });
              }
            });
          }
        ` : ''}
      });
    </script>
  `;
}