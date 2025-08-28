/**
 * @fileoverview Header Elegant component template
 * Template generation for elegant and sophisticated header
 */

import { HeaderElegantProps } from './types';
import {
  layoutVariants,
  styleVariants,
  themeVariants,
  typographyStyles,
  logoStyles,
  ctaStyles,
  hoverEffects,
  borderStyles,
  paddingStyles,
  containerWidths,
  announcementStyles,
  mobileMenuStyles,
  searchStyles,
  actionStyles,
  megaMenuStyles,
  animationStyles,
  accentStyles
} from './variants';

/**
 * Generates HTML template for Header Elegant component
 */
export function headerElegantTemplate(props: HeaderElegantProps): string {
  const {
    logo = {},
    navigation = [],
    cta,
    secondaryCTA,
    announcement = {},
    variant = 'default',
    style = 'classic',
    theme = 'light',
    fixed = false,
    transparent = false,
    blurBackground = false,
    showBorder = true,
    borderStyle = 'solid',
    containerWidth = '7xl',
    padding = 'normal',
    typography = {},
    accents = {},
    actions = {},
    social = {},
    contact = {},
    mobileMenu = {},
    animations = {},
    id,
    className = ''
  } = props;

  // Get variant styles
  const layout = layoutVariants[variant];
  const styles = styleVariants[style];
  const themeStyles = themeVariants[theme];
  const typoStyles = typographyStyles;
  const mobileStyles = mobileMenuStyles[mobileMenu.style || 'elegant'];

  // Container classes
  const containerClasses = [
    fixed ? 'fixed top-0 left-0 right-0 z-50' : 'relative',
    transparent ? 'bg-transparent' : themeStyles.wrapper,
    blurBackground && 'backdrop-blur-xl',
    showBorder && borderStyles[borderStyle],
    animations.enabled && animations.entrance && animationStyles[animations.entrance]
  ].filter(Boolean).join(' ');

  // Inner container classes
  const innerContainerClasses = [
    containerWidth === 'full' ? 'w-full' : `max-w-${containerWidth} mx-auto`,
    'px-4 sm:px-6 lg:px-8',
    paddingStyles[padding]
  ].join(' ');

  // Generate sections
  const announcementBar = announcement.enabled ? renderAnnouncementBar(announcement, announcementStyles) : '';
  const socialBar = social.enabled && social.position === 'top' ? renderSocialBar(social, contact, styles) : '';
  
  // Main header content
  const logoHTML = renderLogo(logo, styles, logoStyles, typography);
  const navigationHTML = renderNavigation(navigation, styles, hoverEffects, megaMenuStyles);
  const actionsHTML = renderActions(actions, actionStyles, searchStyles);
  const ctaHTML = renderCTA(cta, secondaryCTA, ctaStyles);
  
  // Mobile menu
  const mobileMenuButton = renderMobileMenuButton(styles);
  const mobileMenuHTML = renderMobileMenu(navigation, mobileStyles, cta);

  // Build header based on variant
  let headerContent = '';
  
  if (variant === 'luxury') {
    headerContent = `
      ${social.enabled && social.position === 'top' ? `
        <div class="${layout.topBar}">
          ${renderSocialBar(social, contact, styles)}
        </div>
      ` : ''}
      <div class="${layout.mainBar} ${innerContainerClasses}">
        ${logoHTML}
        <nav class="${layout.navigation}">
          ${navigationHTML}
        </nav>
        <div class="${layout.actions}">
          ${actionsHTML}
          ${ctaHTML}
        </div>
        <div class="${layout.mobile}">
          ${mobileMenuButton}
        </div>
      </div>
    `;
  } else if (variant === 'fashion') {
    headerContent = `
      <div class="${innerContainerClasses} ${layout.container}">
        <nav class="${layout.navigation}">
          ${navigation.slice(0, Math.floor(navigation.length / 2)).map(item => renderNavItem(item, styles, hoverEffects, megaMenuStyles)).join('')}
        </nav>
        ${logoHTML}
        <nav class="${layout.navigation}">
          ${navigation.slice(Math.floor(navigation.length / 2)).map(item => renderNavItem(item, styles, hoverEffects, megaMenuStyles)).join('')}
        </nav>
        <div class="${layout.actions}">
          ${actionsHTML}
          ${ctaHTML}
        </div>
        <div class="${layout.mobile}">
          ${mobileMenuButton}
        </div>
      </div>
    `;
  } else if (variant === 'jewelry') {
    headerContent = `
      ${announcement.enabled ? `
        <div class="${layout.announcement} ${announcementStyles[announcement.style || 'elegant']}">
          ${announcement.text}
          ${announcement.link ? `
            <a href="${announcement.link.url}" class="underline ml-2">${announcement.link.text}</a>
          ` : ''}
        </div>
      ` : ''}
      <div class="${layout.mainBar} ${innerContainerClasses}">
        ${logoHTML}
        <nav class="${layout.navigation}">
          ${navigationHTML}
        </nav>
        <div class="${layout.actions}">
          ${actionsHTML}
          ${ctaHTML}
        </div>
        <div class="${layout.mobile}">
          ${mobileMenuButton}
        </div>
      </div>
    `;
  } else {
    // Default layout
    headerContent = `
      <div class="${innerContainerClasses} ${layout.container}">
        ${logoHTML}
        <nav class="${layout.navigation}">
          ${navigationHTML}
        </nav>
        <div class="${layout.actions}">
          ${actionsHTML}
          ${ctaHTML}
        </div>
        <div class="${layout.mobile}">
          ${mobileMenuButton}
        </div>
      </div>
    `;
  }

  return `
    ${announcementBar}
    ${socialBar}
    <header id="${id || 'header-elegant'}" class="${containerClasses} ${className}">
      ${headerContent}
      ${mobileMenuHTML}
    </header>
  `;
}

/**
 * Renders announcement bar
 */
function renderAnnouncementBar(announcement: any, announcementStyles: any): string {
  const style = announcementStyles[announcement.style || 'elegant'];
  
  return `
    <div class="${style}">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-center">
        <span>${announcement.text || 'Welcome to our store'}</span>
        ${announcement.link ? `
          <a href="${announcement.link.url}" class="ml-2 underline hover:no-underline">
            ${announcement.link.text}
          </a>
        ` : ''}
        ${announcement.dismissible ? `
          <button class="ml-4 text-current opacity-50 hover:opacity-100">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Renders social bar
 */
function renderSocialBar(social: any, contact: any, styles: any): string {
  return `
    <div class="py-2 text-xs ${styles.background}">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div class="flex items-center space-x-4">
          ${contact?.phone ? `
            <a href="tel:${contact.phone}" class="flex items-center space-x-1 ${styles.navItem}">
              <span>📞</span>
              <span>${contact.phone}</span>
            </a>
          ` : ''}
          ${contact?.email ? `
            <a href="mailto:${contact.email}" class="flex items-center space-x-1 ${styles.navItem}">
              <span>✉️</span>
              <span>${contact.email}</span>
            </a>
          ` : ''}
        </div>
        <div class="flex items-center space-x-3">
          ${(social.links || []).map((link: any) => `
            <a href="${link.url}" class="${styles.navItem}" target="_blank">
              ${link.icon || link.platform}
            </a>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders logo element
 */
function renderLogo(
  logo: HeaderElegantProps['logo'],
  styles: any,
  logoStyles: any,
  typography: HeaderElegantProps['typography']
): string {
  const { text, subtitle, icon, image, url = '/', style = 'serif', animation } = logo || {};
  
  const logoClasses = [
    styles.logo,
    logoStyles[style],
    typography?.font && typographyStyles.font[typography.font],
    typography?.letterSpacing && typographyStyles.letterSpacing[typography.letterSpacing],
    typography?.weight && typographyStyles.weight[typography.weight],
    typography?.transform && typographyStyles.transform[typography.transform],
    animation && animationStyles[animation]
  ].filter(Boolean).join(' ');

  if (image) {
    return `
      <a href="${url}" class="flex items-center">
        <img src="${image.src}" alt="${image.alt}" width="${image.width || 120}" height="${image.height || 40}" class="h-10 w-auto" />
      </a>
    `;
  }

  return `
    <a href="${url}" class="${logoClasses}">
      ${icon ? `<span class="mr-2">${icon}</span>` : ''}
      <div>
        ${text || 'Elegant'}
        ${subtitle ? `<div class="text-xs opacity-70 mt-1">${subtitle}</div>` : ''}
      </div>
    </a>
  `;
}

/**
 * Renders navigation items
 */
function renderNavigation(
  navigation: HeaderElegantProps['navigation'],
  styles: any,
  hoverEffects: any,
  megaMenuStyles: any
): string {
  return (navigation || []).map(item => renderNavItem(item, styles, hoverEffects, megaMenuStyles)).join('');
}

/**
 * Renders single navigation item
 */
function renderNavItem(
  item: any,
  styles: any,
  hoverEffects: any,
  megaMenuStyles: any
): string {
  const { label, url = '#', active, submenu, megaMenu, hoverEffect = 'underline' } = item;
  
  const itemClasses = [
    active ? styles.navItemActive : styles.navItem,
    hoverEffects[hoverEffect],
    (submenu || megaMenu) && 'relative group'
  ].filter(Boolean).join(' ');

  if (megaMenu) {
    return `
      <div class="relative group">
        <button class="${itemClasses}">
          ${label}
          <svg class="w-3 h-3 ml-1 inline opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </button>
        <div class="${megaMenuStyles.container}">
          <div class="${megaMenuStyles.content}">
            ${megaMenu.columns.map((column: any) => `
              <div class="${megaMenuStyles.column}">
                ${column.title ? `<h3 class="${megaMenuStyles.columnTitle}">${column.title}</h3>` : ''}
                ${column.items.map((subItem: any) => `
                  <a href="${subItem.url}" class="${megaMenuStyles.item}">
                    ${subItem.icon ? `<span class="mr-2">${subItem.icon}</span>` : ''}
                    <div>
                      <span>${subItem.label}</span>
                      ${subItem.isNew ? '<span class="ml-2 text-xs text-gold-500">NEW</span>' : ''}
                      ${subItem.description ? `<p class="text-xs opacity-70 mt-1">${subItem.description}</p>` : ''}
                    </div>
                  </a>
                `).join('')}
              </div>
            `).join('')}
            ${megaMenu.featured ? `
              <div class="${megaMenuStyles.featured}">
                <img src="${megaMenu.featured.image}" alt="${megaMenu.featured.title}" class="w-full h-40 object-cover rounded-lg mb-4" />
                <h4 class="text-lg font-medium mb-2">${megaMenu.featured.title}</h4>
                <p class="text-sm text-gray-600 mb-4">${megaMenu.featured.description}</p>
                <a href="${megaMenu.featured.url}" class="text-sm underline">
                  ${megaMenu.featured.buttonText || 'Learn More'}
                </a>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  if (submenu && submenu.length > 0) {
    return `
      <div class="relative group">
        <button class="${itemClasses}">
          ${label}
          <svg class="w-3 h-3 ml-1 inline opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </button>
        <div class="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
          ${submenu.map((subItem: any) => `
            <a href="${subItem.url}" class="block px-6 py-3 hover:bg-gray-50 transition-colors ${subItem.featured ? 'bg-gray-50' : ''}">
              <div class="flex items-center justify-between">
                <span>${subItem.label}</span>
                ${subItem.featured ? '<span class="text-xs text-gold-500">FEATURED</span>' : ''}
              </div>
              ${subItem.description ? `<p class="text-xs text-gray-500 mt-1">${subItem.description}</p>` : ''}
              ${subItem.image ? `<img src="${subItem.image}" alt="${subItem.label}" class="mt-2 w-full h-24 object-cover rounded" />` : ''}
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  return `
    <a href="${url}" class="${itemClasses}">
      ${label}
    </a>
  `;
}

/**
 * Renders action buttons
 */
function renderActions(actions: any, actionStyles: any, searchStyles: any): string {
  const items = [];

  // Search
  if (actions?.search?.enabled) {
    const searchStyle = searchStyles[actions.search.style || 'elegant'];
    items.push(`
      <div class="${searchStyle.container}">
        <input 
          type="text" 
          placeholder="${actions.search.placeholder || 'Search'}"
          class="${searchStyle.input} w-48"
        />
        <button class="${searchStyle.button}">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </button>
      </div>
    `);
  }

  // Account
  if (actions?.account?.enabled) {
    items.push(`
      <button class="${actionStyles.icon} relative group">
        ${actions.account.icon || '👤'}
        ${actions.account.dropdown ? `
          <div class="${actionStyles.dropdown} hidden group-hover:block">
            <a href="/account" class="block px-4 py-2 hover:bg-gray-50">My Account</a>
            <a href="/orders" class="block px-4 py-2 hover:bg-gray-50">Orders</a>
            <a href="/wishlist" class="block px-4 py-2 hover:bg-gray-50">Wishlist</a>
            <a href="/logout" class="block px-4 py-2 hover:bg-gray-50">Sign Out</a>
          </div>
        ` : ''}
      </button>
    `);
  }

  // Wishlist
  if (actions?.wishlist?.enabled) {
    items.push(`
      <button class="${actionStyles.icon} relative">
        ${actions.wishlist.icon || '❤️'}
        ${actions.wishlist.count ? `
          <span class="${actionStyles.badge}">${actions.wishlist.count}</span>
        ` : ''}
      </button>
    `);
  }

  // Cart
  if (actions?.cart?.enabled) {
    items.push(`
      <button class="${actionStyles.icon} relative">
        ${actions.cart.icon || '🛍️'}
        ${actions.cart.count ? `
          <span class="${actionStyles.badge}">${actions.cart.count}</span>
        ` : ''}
      </button>
    `);
  }

  // Language
  if (actions?.language?.enabled) {
    items.push(`
      <select class="bg-transparent text-sm ${actionStyles.icon} cursor-pointer">
        ${actions.language.options.map((lang: any) => `
          <option value="${lang.code}" ${lang.code === actions.language.current ? 'selected' : ''}>
            ${lang.flag || ''} ${lang.label}
          </option>
        `).join('')}
      </select>
    `);
  }

  // Currency
  if (actions?.currency?.enabled) {
    items.push(`
      <select class="bg-transparent text-sm ${actionStyles.icon} cursor-pointer">
        ${actions.currency.options.map((curr: any) => `
          <option value="${curr.code}" ${curr.code === actions.currency.current ? 'selected' : ''}>
            ${curr.symbol} ${curr.label}
          </option>
        `).join('')}
      </select>
    `);
  }

  return items.join('');
}

/**
 * Renders CTA buttons
 */
function renderCTA(
  cta?: HeaderElegantProps['cta'],
  secondaryCTA?: HeaderElegantProps['secondaryCTA'],
  ctaStyles?: any
): string {
  const items = [];

  if (secondaryCTA) {
    const secondaryClasses = secondaryCTA.style === 'outlined' 
      ? 'border border-current px-4 py-2 hover:bg-current hover:text-white transition-all duration-300'
      : 'hover:opacity-70 transition-opacity';
    items.push(`
      <a href="${secondaryCTA.url}" class="${secondaryClasses}">
        ${secondaryCTA.text}
      </a>
    `);
  }

  if (cta) {
    const ctaClasses = [
      ctaStyles[cta.style || 'elegant'],
      cta.animation && animationStyles[cta.animation]
    ].filter(Boolean).join(' ');
    
    items.push(`
      <a href="${cta.url}" class="${ctaClasses}">
        ${cta.icon ? `<span class="mr-2">${cta.icon}</span>` : ''}
        ${cta.text}
      </a>
    `);
  }

  return items.join('');
}

/**
 * Renders mobile menu button
 */
function renderMobileMenuButton(styles: any): string {
  return `
    <button class="${styles.accent}" data-mobile-menu-toggle>
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </button>
  `;
}

/**
 * Renders mobile menu
 */
function renderMobileMenu(
  navigation: HeaderElegantProps['navigation'],
  mobileStyles: any,
  cta?: HeaderElegantProps['cta']
): string {
  return `
    <div class="${mobileStyles.container}" data-mobile-menu>
      <div class="${mobileStyles.content}">
        <button class="absolute top-6 right-6 text-gray-400" data-mobile-menu-close>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        
        ${(navigation || []).map(item => `
          <a href="${item.url || '#'}" class="${mobileStyles.navItem}">
            ${item.label}
          </a>
        `).join('')}
        
        ${cta ? `
          <a href="${cta.url}" class="inline-block bg-gray-900 text-white px-6 py-3 mt-8">
            ${cta.text}
          </a>
        ` : ''}
      </div>
    </div>
  `;
}