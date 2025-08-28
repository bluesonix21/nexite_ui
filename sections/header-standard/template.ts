/**
 * @fileoverview Header component template
 * HTML generation functions for modern navigation headers with mega menus, responsive design, and rich features
 */

import { HeaderProps, NavigationItem, MegaMenuColumn, HeaderCTA, UserAccount } from './types';
import { headerVariants, animationStyles, mobileMenuStyles, buttonStyles, logoSizes, megaMenuStyles } from './variants';

/**
 * Generate header logo HTML
 */
function generateLogo(logo: any, style: any): string {
  if (!logo) return '';

  const sizeClass = logoSizes[logo.size || 'medium'];
  const logoClasses = `${sizeClass} ${logo.className || ''}`;

  let logoContent = '';

  switch (logo.type) {
    case 'image':
      logoContent = `
        <img 
          src="${logo.image?.src}" 
          alt="${logo.image?.alt || 'Logo'}"
          class="${logoClasses}"
          ${logo.image?.width ? `width="${logo.image.width}"` : ''}
          ${logo.image?.height ? `height="${logo.image.height}"` : ''}
        >
      `;
      break;
    
    case 'icon':
      logoContent = `
        <svg class="${logoClasses}" fill="currentColor" viewBox="0 0 24 24">
          ${logo.icon}
        </svg>
      `;
      break;
    
    case 'combined':
      logoContent = `
        <div class="flex items-center space-x-2">
          ${logo.image ? `
            <img 
              src="${logo.image.src}" 
              alt="${logo.image.alt}" 
              class="${sizeClass}"
            >
          ` : ''}
          ${logo.icon ? `
            <svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24">
              ${logo.icon}
            </svg>
          ` : ''}
          ${logo.text ? `<span class="${style.logo}">${logo.text}</span>` : ''}
        </div>
      `;
      break;
    
    case 'text':
    default:
      logoContent = `<span class="${style.logo}">${logo.text || 'Logo'}</span>`;
      break;
  }

  return `
    <div class="${style.logo}">
      ${logo.url ? `
        <a href="${logo.url}" class="flex items-center">
          ${logoContent}
        </a>
      ` : logoContent}
    </div>
  `;
}

/**
 * Generate navigation item HTML
 */
function generateNavigationItem(item: NavigationItem, style: any, index: number): string {
  if (item.type === 'divider') {
    return '<div class="w-px h-6 bg-border"></div>';
  }

  const hasChildren = item.children && item.children.length > 0;
  const isActive = item.active ? 'text-accent font-medium' : '';
  const isDisabled = item.disabled ? 'opacity-50 cursor-not-allowed' : '';
  const isHighlighted = item.highlight ? 'text-accent font-semibold' : '';

  const itemClasses = `
    ${style.item} 
    ${isActive} 
    ${isDisabled} 
    ${isHighlighted}
    ${item.className || ''}
  `.trim();

  const iconHtml = item.icon ? `
    <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
      ${item.icon}
    </svg>
  ` : '';

  const badgeHtml = item.badge ? `
    <span class="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-${item.badge.color}-100 text-${item.badge.color}-800">
      ${item.badge.text}
    </span>
  ` : '';

  const dropdownIcon = hasChildren ? `
    <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
    </svg>
  ` : '';

  if (hasChildren) {
    return `
      <div class="relative group">
        <button class="${itemClasses} flex items-center">
          ${iconHtml}
          ${item.label}
          ${badgeHtml}
          ${dropdownIcon}
        </button>
        <div class="absolute top-full left-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
          <div class="py-2">
            ${item.children.map(child => `
              <a href="${child.url || '#'}" class="block px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200">
                ${child.icon ? `
                  <svg class="w-4 h-4 mr-2 inline" fill="currentColor" viewBox="0 0 24 24">
                    ${child.icon}
                  </svg>
                ` : ''}
                ${child.label}
                ${child.badge ? `
                  <span class="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-${child.badge.color}-100 text-${child.badge.color}-800">
                    ${child.badge.text}
                  </span>
                ` : ''}
              </a>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  return `
    <a 
      href="${item.url || '#'}" 
      class="${itemClasses} flex items-center"
      ${item.target ? `target="${item.target}"` : ''}
      ${item.external ? 'rel="noopener noreferrer"' : ''}
    >
      ${iconHtml}
      ${item.label}
      ${badgeHtml}
    </a>
  `;
}

/**
 * Generate mega menu HTML
 */
function generateMegaMenu(columns: MegaMenuColumn[], navigationId: string): string {
  if (!columns || columns.length === 0) return '';

  return `
    <div id="mega-menu-${navigationId}" class="${megaMenuStyles.container} opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
      <div class="${megaMenuStyles.wrapper}">
        <div class="${megaMenuStyles.grid}">
          ${columns.map(column => `
            <div class="${megaMenuStyles.column}">
              ${column.title ? `
                <h3 class="${megaMenuStyles.title}">${column.title}</h3>
              ` : ''}
              <div class="space-y-2">
                ${column.items.map(item => `
                  <a href="${item.url || '#'}" class="${megaMenuStyles.item} flex items-start">
                    ${item.icon ? `
                      <svg class="w-4 h-4 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        ${item.icon}
                      </svg>
                    ` : ''}
                    <div>
                      <div class="font-medium text-foreground">${item.label}</div>
                      ${item.description ? `
                        <div class="text-xs text-muted-foreground mt-1">${item.description}</div>
                      ` : ''}
                    </div>
                  </a>
                `).join('')}
              </div>
              ${column.featured ? `
                <div class="${megaMenuStyles.featured}">
                  ${column.featured.image ? `
                    <img src="${column.featured.image}" alt="${column.featured.title}" class="w-full h-32 object-cover rounded">
                  ` : ''}
                  <h4 class="font-semibold text-foreground">${column.featured.title}</h4>
                  <p class="text-sm text-muted-foreground">${column.featured.description}</p>
                  ${column.featured.button ? `
                    <a href="${column.featured.url || '#'}" class="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors duration-200 text-sm font-medium">
                      ${column.featured.button.text}
                    </a>
                  ` : ''}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/**
 * Generate CTA button HTML
 */
function generateCTA(cta: HeaderCTA, style: any): string {
  const buttonClass = buttonStyles[cta.variant || 'primary'];
  const sizeClass = cta.size === 'small' ? 'px-3 py-1.5 text-sm' : 
                   cta.size === 'large' ? 'px-8 py-3 text-lg' : 'px-6 py-2';
  
  const iconHtml = cta.icon ? `
    <svg class="w-4 h-4 ${cta.iconPosition === 'right' ? 'ml-2' : 'mr-2'}" fill="currentColor" viewBox="0 0 24 24">
      ${cta.icon}
    </svg>
  ` : '';

  return `
    <${cta.url ? 'a' : 'button'} 
      ${cta.url ? `href="${cta.url}"` : ''}
      class="${buttonClass} ${sizeClass} ${cta.className || ''} inline-flex items-center rounded font-medium transition-colors duration-200 ${cta.disabled ? 'opacity-50 cursor-not-allowed' : ''}"
      ${cta.type ? `type="${cta.type}"` : ''}
      ${cta.disabled ? 'disabled' : ''}
    >
      ${cta.iconPosition !== 'right' ? iconHtml : ''}
      ${cta.loading ? `
        <svg class="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" class="opacity-25"></circle>
          <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" class="opacity-75"></path>
        </svg>
      ` : ''}
      ${cta.text}
      ${cta.iconPosition === 'right' ? iconHtml : ''}
    </${cta.url ? 'a' : 'button'}>
  `;
}

/**
 * Generate user account menu HTML
 */
function generateUserAccount(userAccount: UserAccount): string {
  if (!userAccount) return '';

  if (!userAccount.authenticated) {
    return `
      <div class="flex items-center space-x-4">
        ${userAccount.loginUrl ? `
          <a href="${userAccount.loginUrl}" class="text-foreground hover:text-accent transition-colors duration-200">
            Login
          </a>
        ` : ''}
        ${userAccount.registerUrl ? `
          <a href="${userAccount.registerUrl}" class="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90 transition-colors duration-200">
            Sign Up
          </a>
        ` : ''}
      </div>
    `;
  }

  return `
    <div class="relative group">
      <button class="flex items-center space-x-2 text-foreground hover:text-accent transition-colors duration-200">
        ${userAccount.avatar ? `
          <img src="${userAccount.avatar}" alt="${userAccount.name}" class="w-8 h-8 rounded-full">
        ` : `
          <div class="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
            ${userAccount.name?.charAt(0) || 'U'}
          </div>
        `}
        <span class="hidden md:block">${userAccount.name}</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
        </svg>
      </button>
      <div class="absolute top-full right-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div class="py-2">
          <div class="px-4 py-2 border-b border-border">
            <div class="text-sm font-medium text-foreground">${userAccount.name}</div>
            ${userAccount.email ? `
              <div class="text-xs text-muted-foreground">${userAccount.email}</div>
            ` : ''}
          </div>
          ${userAccount.menuItems?.map(item => `
            <a href="${item.url || '#'}" class="block px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200">
              ${item.icon ? `
                <svg class="w-4 h-4 mr-2 inline" fill="currentColor" viewBox="0 0 24 24">
                  ${item.icon}
                </svg>
              ` : ''}
              ${item.label}
            </a>
          `).join('') || ''}
          <div class="border-t border-border">
            <button onclick="${userAccount.onLogout ? 'userAccount.onLogout()' : ''}" class="block w-full text-left px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200">
              <svg class="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Generate search functionality HTML
 */
function generateSearch(search: any): string {
  if (!search?.enabled) return '';

  const searchClasses = {
    minimal: 'border-0 bg-transparent',
    pill: 'rounded-full bg-accent/10',
    bordered: 'border border-border',
    floating: 'shadow-lg border border-border'
  };

  return `
    <div class="relative">
      <div class="relative">
        <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input 
          type="search" 
          placeholder="${search.placeholder || 'Search...'}"
          class="pl-10 pr-4 py-2 w-64 text-sm bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${searchClasses[search.style || 'bordered']}"
        >
      </div>
      ${search.suggestions ? `
        <div class="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-lg z-50 hidden">
          ${search.suggestions.map((suggestion: any) => `
            <a href="${suggestion.url || '#'}" class="block px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200">
              ${suggestion.text}
              ${suggestion.category ? `
                <span class="text-xs text-muted-foreground ml-2">${suggestion.category}</span>
              ` : ''}
            </a>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate mobile menu HTML
 */
function generateMobileMenu(navigation: NavigationItem[], style: any, mobileMenu: string): string {
  const mobileStyles = mobileMenuStyles[mobileMenu || 'drawer'];

  return `
    <div id="mobile-menu" class="${mobileStyles.container} -translate-x-full">
      ${mobileMenu === 'drawer' ? `<div class="${mobileStyles.overlay}"></div>` : ''}
      <div class="${mobileStyles.content}">
        <div class="${mobileStyles.header}">
          <div class="text-lg font-semibold text-foreground">Menu</div>
          <button id="close-mobile-menu" class="p-2 text-foreground hover:text-accent transition-colors duration-200">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <nav class="${mobileStyles.navigation}">
          ${navigation.map(item => `
            <div>
              <a href="${item.url || '#'}" class="block text-foreground hover:text-accent transition-colors duration-200 py-2">
                ${item.icon ? `
                  <svg class="w-5 h-5 mr-3 inline" fill="currentColor" viewBox="0 0 24 24">
                    ${item.icon}
                  </svg>
                ` : ''}
                ${item.label}
              </a>
              ${item.children ? `
                <div class="ml-8 mt-2 space-y-2">
                  ${item.children.map(child => `
                    <a href="${child.url || '#'}" class="block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 py-1">
                      ${child.label}
                    </a>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </nav>
      </div>
    </div>
  `;
}

/**
 * Generate announcement bar HTML
 */
function generateAnnouncementBar(announcement: any): string {
  if (!announcement) return '';

  return `
    <div class="relative ${announcement.backgroundColor || 'bg-primary'} ${announcement.textColor || 'text-primary-foreground'} ${announcement.className || ''}">
      <div class="max-w-7xl mx-auto py-3 px-3 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between flex-wrap">
          <div class="w-0 flex-1 flex items-center">
            <span class="flex p-2 rounded-lg ${announcement.backgroundColor || 'bg-primary-600'}">
              <svg class="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
              </svg>
            </span>
            <p class="ml-3 text-sm font-medium truncate">
              ${announcement.url ? `
                <a href="${announcement.url}" class="hover:underline">
                  ${announcement.text}
                </a>
              ` : announcement.text}
            </p>
          </div>
          ${announcement.dismissible ? `
            <div class="order-3 mt-2 flex-shrink-0 w-full sm:order-2 sm:mt-0 sm:w-auto">
              <button type="button" class="-mr-1 flex p-2 rounded-md hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-white">
                <span class="sr-only">Dismiss</span>
                <svg class="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.3 5.71c-.39-.39-1.02-.39-1.41 0L12 10.59 7.11 5.7c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41L10.59 12 5.7 16.89c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0L12 13.41l4.89 4.88c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z"/>
                </svg>
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

/**
 * Main template function
 */
export function headerTemplate(props: HeaderProps): string {
  const {
    logo,
    navigation = [],
    megaMenu = {},
    cta = [],
    userAccount,
    search,
    shoppingCart,
    languageSelector,
    announcementBar,
    variant = 'standard',
    style = 'modern',
    theme = 'light',
    position = 'static',
    height = 'normal',
    shadow = false,
    border = true,
    blur = false,
    mobileMenu = 'drawer',
    mobileBreakpoint = 'md',
    animated = true,
    scrollBehavior,
    socialLinks = [],
    contactInfo,
    businessHours,
    breadcrumbs,
    notifications,
    maxWidth = 'full',
    centered = false,
    spacing = { horizontal: 'normal', vertical: 'normal' },
    colors,
    sectionId = 'header',
    containerClassName = '',
    navigationClassName = '',
    logoClassName = '',
    ctaClassName = '',
    zIndex = 50,
    gdpr,
    analytics,
    optimization
  } = props;

  // Get variant configurations
  const layoutConfig = headerVariants.layout[variant];
  const styleConfig = headerVariants.style[style];
  const themeConfig = headerVariants.theme[theme];
  const spacingConfig = headerVariants.spacing[spacing.horizontal || 'normal'];

  // Generate height class
  const heightClass = height === 'compact' ? 'h-12' : 
                     height === 'tall' ? 'h-24' : 
                     height === 'auto' ? 'h-auto' : 'h-16';

  // Generate position classes
  const positionClasses = `${position} ${position === 'fixed' || position === 'sticky' ? `z-${zIndex}` : ''}`;

  // Generate effect classes
  const effectClasses = [
    shadow ? 'shadow-sm' : '',
    border ? 'border-b border-border' : '',
    blur ? 'backdrop-blur-lg' : ''
  ].filter(Boolean).join(' ');

  // Generate animations
  const animationClass = animated ? animationStyles.fadeIn : '';

  // Generate max width class
  const maxWidthClass = maxWidth === 'full' ? 'w-full' : `max-w-${maxWidth} mx-auto`;

  // Generate custom colors
  const customColors = colors ? `
    style="
      ${colors.background ? `--header-bg: ${colors.background};` : ''}
      ${colors.text ? `--header-text: ${colors.text};` : ''}
      ${colors.accent ? `--header-accent: ${colors.accent};` : ''}
      ${colors.border ? `--header-border: ${colors.border};` : ''}
      ${colors.hover ? `--header-hover: ${colors.hover};` : ''}
    "
  ` : '';

  return `
    ${announcementBar ? generateAnnouncementBar(announcementBar) : ''}
    <header 
      id="${sectionId}" 
      class="${layoutConfig.container} ${themeConfig.container} ${styleConfig.container} ${positionClasses} ${heightClass} ${effectClasses} ${animationClass} ${containerClassName}"
      ${customColors}
      role="banner"
      ${props.ariaLabel ? `aria-label="${props.ariaLabel}"` : ''}
      ${props.ariaDescribedBy ? `aria-describedby="${props.ariaDescribedBy}"` : ''}
    >
      <div class="${layoutConfig.wrapper} ${maxWidthClass} ${spacingConfig.horizontal}">
        <div class="${layoutConfig.navigation} ${spacingConfig.vertical}">
          <!-- Logo -->
          ${generateLogo(logo, { ...styleConfig, ...layoutConfig })}
          
          <!-- Desktop Navigation -->
          <nav class="${layoutConfig.menu} ${navigationClassName}" role="navigation">
            ${navigation.map((item, index) => {
              if (megaMenu[item.id]) {
                return `
                  <div class="relative group">
                    ${generateNavigationItem(item, styleConfig, index)}
                    ${generateMegaMenu(megaMenu[item.id], item.id)}
                  </div>
                `;
              }
              return generateNavigationItem(item, styleConfig, index);
            }).join('')}
          </nav>
          
          <!-- Right Side Actions -->
          <div class="flex items-center space-x-4">
            ${search ? generateSearch(search) : ''}
            
            ${shoppingCart?.enabled ? `
              <button class="relative p-2 text-foreground hover:text-accent transition-colors duration-200">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H17M13 13v6a2 2 0 002 2h.01M11 13v6a2 2 0 01-2 2H7m4-6a2 2 0 002-2v-2"/>
                </svg>
                ${shoppingCart.itemCount ? `
                  <span class="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    ${shoppingCart.itemCount}
                  </span>
                ` : ''}
              </button>
            ` : ''}
            
            ${languageSelector?.enabled ? `
              <div class="relative group">
                <button class="flex items-center space-x-1 text-foreground hover:text-accent transition-colors duration-200">
                  <span class="text-sm">${languageSelector.currentLanguage}</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>
                <div class="absolute top-full right-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  ${languageSelector.languages?.map(lang => `
                    <button class="block w-full text-left px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200">
                      ${lang.flag ? `<span class="mr-2">${lang.flag}</span>` : ''}
                      ${lang.name}
                    </button>
                  `).join('') || ''}
                </div>
              </div>
            ` : ''}
            
            ${notifications?.enabled ? `
              <button class="relative p-2 text-foreground hover:text-accent transition-colors duration-200">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                </svg>
                ${notifications.count ? `
                  <span class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    ${notifications.count}
                  </span>
                ` : ''}
              </button>
            ` : ''}
            
            <!-- CTA Buttons -->
            <div class="hidden md:flex items-center space-x-3 ${ctaClassName}">
              ${cta.map(button => generateCTA(button, styleConfig)).join('')}
            </div>
            
            <!-- User Account -->
            ${generateUserAccount(userAccount)}
            
            <!-- Mobile Menu Button -->
            <button id="mobile-menu-button" class="${layoutConfig.mobile} p-2 text-foreground hover:text-accent transition-colors duration-200" aria-label="Open menu">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
        
        <!-- Breadcrumbs -->
        ${breadcrumbs?.enabled && breadcrumbs.items ? `
          <nav class="py-2 border-t border-border" aria-label="Breadcrumb">
            <ol class="flex items-center space-x-2 text-sm">
              ${breadcrumbs.items.map((item, index) => `
                <li class="flex items-center">
                  ${index > 0 ? `
                    <svg class="w-4 h-4 text-muted-foreground mx-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                    </svg>
                  ` : ''}
                  ${item.url ? `
                    <a href="${item.url}" class="text-muted-foreground hover:text-foreground transition-colors duration-200">
                      ${item.label}
                    </a>
                  ` : `
                    <span class="text-foreground font-medium">${item.label}</span>
                  `}
                </li>
              `).join('')}
            </ol>
          </nav>
        ` : ''}
      </div>
      
      <!-- Mobile Menu -->
      ${generateMobileMenu(navigation, styleConfig, mobileMenu)}
      
      <!-- Script for mobile menu toggle -->
      <script>
        document.addEventListener('DOMContentLoaded', function() {
          const menuButton = document.getElementById('mobile-menu-button');
          const mobileMenu = document.getElementById('mobile-menu');
          const closeButton = document.getElementById('close-mobile-menu');
          
          if (menuButton && mobileMenu) {
            menuButton.addEventListener('click', function() {
              mobileMenu.classList.remove('-translate-x-full');
            });
          }
          
          if (closeButton && mobileMenu) {
            closeButton.addEventListener('click', function() {
              mobileMenu.classList.add('-translate-x-full');
            });
          }
          
          ${scrollBehavior ? `
            let lastScrollY = window.scrollY;
            const header = document.getElementById('${sectionId}');
            
            window.addEventListener('scroll', function() {
              const currentScrollY = window.scrollY;
              
              ${scrollBehavior.hideOnScroll ? `
                if (currentScrollY > lastScrollY && currentScrollY > 100) {
                  header.classList.add('-translate-y-full');
                } else {
                  header.classList.remove('-translate-y-full');
                }
              ` : ''}
              
              ${scrollBehavior.shrinkOnScroll ? `
                if (currentScrollY > 100) {
                  header.classList.add('py-2');
                  header.classList.remove('py-4');
                } else {
                  header.classList.add('py-4');
                  header.classList.remove('py-2');
                }
              ` : ''}
              
              ${scrollBehavior.transparentOnTop ? `
                if (currentScrollY === 0) {
                  header.classList.add('bg-transparent');
                } else {
                  header.classList.remove('bg-transparent');
                }
              ` : ''}
              
              lastScrollY = currentScrollY;
            });
          ` : ''}
          
          ${analytics?.trackClicks ? `
            // Track navigation clicks
            document.querySelectorAll('nav a').forEach(link => {
              link.addEventListener('click', function() {
                if (typeof gtag !== 'undefined') {
                  gtag('event', 'click', {
                    event_category: 'navigation',
                    event_label: this.textContent.trim()
                  });
                }
              });
            });
          ` : ''}
        });
      </script>
    </header>
  `;
}