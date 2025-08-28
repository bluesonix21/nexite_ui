/**
 * @fileoverview Header Bold component template
 * Template generation for bold and impactful header
 */

import { HeaderBoldProps } from './types';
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
  promoStyles,
  badgeStyles,
  mobileMenuStyles,
  animationStyles,
  effectStyles,
  urgencyStyles,
  actionStyles
} from './variants';

/**
 * Generates HTML template for Header Bold component
 */
export function headerBoldTemplate(props: HeaderBoldProps): string {
  const {
    logo = {},
    navigation = [],
    cta,
    secondaryCTA,
    promo = {},
    variant = 'default',
    style = 'impact',
    theme = 'dark',
    fixed = false,
    sticky = false,
    fullWidth = false,
    showBorder = true,
    borderStyle = 'solid',
    containerWidth = '7xl',
    padding = 'normal',
    typography = {},
    colors = {},
    effects = {},
    actions = {},
    socialProof = {},
    urgency = {},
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
  const mobileStyles = mobileMenuStyles[mobileMenu.style || 'fullscreen'];

  // Container classes
  const containerClasses = [
    fixed ? 'fixed top-0 left-0 right-0 z-50' : sticky ? 'sticky top-0 z-50' : 'relative',
    styles.background || themeStyles.wrapper,
    showBorder && borderStyles[borderStyle],
    animations.enabled && animations.entrance && animationStyles[animations.entrance],
    effects?.shadow && effectStyles.shadow,
    effects?.glow && effectStyles.glow,
    effects?.pattern && effectStyles.pattern
  ].filter(Boolean).join(' ');

  // Inner container classes
  const innerContainerClasses = [
    fullWidth ? 'w-full' : containerWidths[containerWidth],
    'px-4 sm:px-6 lg:px-8',
    paddingStyles[padding]
  ].join(' ');

  // Generate sections
  const promoBanner = promo.enabled ? renderPromoBanner(promo, promoStyles) : '';
  const socialProofBar = socialProof.enabled ? renderSocialProof(socialProof, styles) : '';
  const urgencyBar = renderUrgencyBar(urgency, urgencyStyles);
  
  // Main header content
  const logoHTML = renderLogo(logo, styles, logoStyles, typography, animations);
  const navigationHTML = renderNavigation(navigation, styles, hoverEffects, badgeStyles);
  const actionsHTML = renderActions(actions, actionStyles, urgencyStyles);
  const ctaHTML = renderCTA(cta, secondaryCTA, ctaStyles, effectStyles);
  
  // Mobile menu
  const mobileMenuButton = renderMobileMenuButton(styles, actions.menu);
  const mobileMenuHTML = renderMobileMenu(navigation, mobileStyles, cta);

  return `
    ${promoBanner}
    ${urgencyBar}
    <header id="${id || 'header-bold'}" class="${containerClasses} ${className}">
      ${socialProofBar}
      <div class="${innerContainerClasses}">
        <div class="${layout.container}">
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
      </div>
      ${mobileMenuHTML}
    </header>
  `;
}

/**
 * Renders promo banner
 */
function renderPromoBanner(promo: any, promoStyles: any): string {
  const style = promoStyles[promo.style || 'gradient'];
  
  return `
    <div class="${style} ${promo.animated ? 'animate-pulse' : ''}">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-center space-x-4">
        <span class="font-black text-lg">
          ${promo.text || '🔥 LIMITED TIME OFFER'}
          ${promo.highlight ? `<span class="text-2xl mx-2">${promo.highlight}</span>` : ''}
        </span>
        ${promo.timer?.enabled ? `
          <div class="flex items-center space-x-2 font-black" data-countdown="${promo.timer.endDate}">
            <span class="bg-black/20 px-2 py-1">00</span>:
            <span class="bg-black/20 px-2 py-1">00</span>:
            <span class="bg-black/20 px-2 py-1">00</span>
            ${promo.timer.text ? `<span class="ml-2 text-sm">${promo.timer.text}</span>` : ''}
          </div>
        ` : ''}
        ${promo.cta ? `
          <a href="${promo.cta.url}" class="bg-white text-black px-4 py-2 font-black uppercase hover:bg-yellow-300 transition-colors">
            ${promo.cta.text} →
          </a>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Renders social proof bar
 */
function renderSocialProof(socialProof: any, styles: any): string {
  return `
    <div class="py-2 ${styles.background} border-b ${styles.border}">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-center space-x-2">
        ${socialProof.icon ? `<span class="text-2xl">${socialProof.icon}</span>` : ''}
        <span class="${styles.accent} font-black">
          ${socialProof.count ? socialProof.count.toLocaleString() : '10,000+'}
        </span>
        <span class="font-bold">
          ${socialProof.text || 'Happy Customers'}
        </span>
      </div>
    </div>
  `;
}

/**
 * Renders urgency bar
 */
function renderUrgencyBar(urgency: any, urgencyStyles: any): string {
  const items = [];
  
  if (urgency?.stock?.enabled) {
    items.push(`
      <div class="${urgencyStyles.stock}">
        🔥 Only ${urgency.stock.count || 5} left in stock!
      </div>
    `);
  }
  
  if (urgency?.viewers?.enabled) {
    items.push(`
      <div class="${urgencyStyles.viewers}">
        👀 ${urgency.viewers.count || 127} people viewing now
      </div>
    `);
  }
  
  if (urgency?.sale?.enabled) {
    items.push(`
      <div class="${urgencyStyles.sale}">
        ${urgency.sale.percentage || 50}% OFF ${urgency.sale.text || 'TODAY ONLY'}
      </div>
    `);
  }
  
  if (items.length === 0) return '';
  
  return `
    <div class="bg-black text-white py-2">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-center space-x-8">
        ${items.join('')}
      </div>
    </div>
  `;
}

/**
 * Renders logo element
 */
function renderLogo(
  logo: HeaderBoldProps['logo'],
  styles: any,
  logoStyles: any,
  typography: HeaderBoldProps['typography'],
  animations: HeaderBoldProps['animations']
): string {
  const { text, tagline, icon, image, url = '/', size = 'large', style = 'text', animation } = logo || {};
  
  const sizeClasses = {
    small: 'text-2xl',
    medium: 'text-3xl',
    large: 'text-4xl',
    huge: 'text-5xl'
  };
  
  const logoClasses = [
    styles.logo,
    sizeClasses[size],
    logoStyles[style],
    typography?.font && typoStyles.font[typography.font],
    typography?.transform && typoStyles.transform[typography.transform],
    typography?.weight && typoStyles.weight[typography.weight],
    animation && animationStyles[animation]
  ].filter(Boolean).join(' ');

  if (image) {
    return `
      <a href="${url}" class="flex items-center">
        <img src="${image.src}" alt="${image.alt}" width="${image.width || 150}" height="${image.height || 60}" class="h-16 w-auto" />
      </a>
    `;
  }

  return `
    <a href="${url}" class="${logoClasses}">
      ${icon ? `<span class="mr-2">${icon}</span>` : ''}
      <div>
        ${text || 'BOLD'}
        ${tagline ? `<div class="text-sm font-bold opacity-80">${tagline}</div>` : ''}
      </div>
    </a>
  `;
}

/**
 * Renders navigation items
 */
function renderNavigation(
  navigation: HeaderBoldProps['navigation'],
  styles: any,
  hoverEffects: any,
  badgeStyles: any
): string {
  return (navigation || []).map(item => {
    const { label, url = '#', icon, active, highlighted, badge, submenu, hoverEffect = 'punch' } = item;
    
    const itemClasses = [
      active ? styles.navItemActive : styles.navItem,
      highlighted && styles.accent,
      hoverEffects[hoverEffect],
      submenu && 'relative group'
    ].filter(Boolean).join(' ');

    if (submenu && submenu.length > 0) {
      return `
        <div class="relative group">
          <button class="${itemClasses}">
            ${icon ? `<span class="mr-2">${icon}</span>` : ''}
            ${label}
            ${badge ? `<span class="${badgeStyles[badge.style || 'hot']} ml-2">${badge.text}</span>` : ''}
            <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div class="absolute top-full left-0 mt-2 w-64 bg-black shadow-2xl border-2 border-yellow-400 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:scale-105">
            ${submenu.map(subItem => `
              <a href="${subItem.url}" class="block px-6 py-4 text-white font-bold hover:bg-yellow-400 hover:text-black transition-all ${subItem.featured ? 'bg-yellow-400/10' : ''}">
                <div class="flex items-center justify-between">
                  ${subItem.icon ? `<span class="mr-2 text-xl">${subItem.icon}</span>` : ''}
                  <span class="flex-1">${subItem.label}</span>
                  ${subItem.featured ? '<span class="text-yellow-400">★</span>' : ''}
                </div>
                ${subItem.description ? `<p class="text-xs opacity-70 mt-1">${subItem.description}</p>` : ''}
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }

    return `
      <a href="${url}" class="${itemClasses}">
        ${icon ? `<span class="mr-2">${icon}</span>` : ''}
        ${label}
        ${badge ? `<span class="${badgeStyles[badge.style || 'hot']} ml-2">${badge.text}</span>` : ''}
      </a>
    `;
  }).join('');
}

/**
 * Renders action buttons
 */
function renderActions(actions: any, actionStyles: any, urgencyStyles: any): string {
  const items = [];

  // Search
  if (actions?.search?.enabled) {
    const searchStyle = actionStyles.search[actions.search.style || 'bold'];
    items.push(`
      <div class="relative">
        <input 
          type="text" 
          placeholder="${actions.search.placeholder || 'SEARCH'}"
          class="${searchStyle} w-48"
        />
        <button class="absolute right-3 top-1/2 -translate-y-1/2 text-yellow-400">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </button>
      </div>
    `);
  }

  // Cart
  if (actions?.cart?.enabled) {
    const cartStyle = actionStyles.cart[actions.cart.style || 'bold'];
    items.push(`
      <button class="${cartStyle}">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
        </svg>
        ${actions.cart.count ? `
          <span class="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-black rounded-full w-6 h-6 flex items-center justify-center">
            ${actions.cart.count}
          </span>
        ` : ''}
      </button>
    `);
  }

  return items.join('');
}

/**
 * Renders CTA buttons
 */
function renderCTA(
  cta?: HeaderBoldProps['cta'],
  secondaryCTA?: HeaderBoldProps['secondaryCTA'],
  ctaStyles?: any,
  effectStyles?: any
): string {
  const items = [];

  if (secondaryCTA) {
    const secondaryClasses = secondaryCTA.style === 'outline' 
      ? 'border-2 border-current px-6 py-3 font-bold uppercase hover:bg-current hover:text-black transition-all duration-200'
      : 'font-bold uppercase hover:underline';
    items.push(`
      <a href="${secondaryCTA.url}" class="${secondaryClasses}">
        ${secondaryCTA.text}
      </a>
    `);
  }

  if (cta) {
    const sizeClasses = {
      normal: '',
      large: 'text-lg',
      huge: 'text-xl px-10 py-5'
    };
    
    const ctaClasses = [
      ctaStyles[cta.style || 'impact'],
      cta.size && sizeClasses[cta.size],
      cta.animation && animationStyles[cta.animation],
      effectStyles?.shadow && 'shadow-2xl'
    ].filter(Boolean).join(' ');
    
    items.push(`
      <a href="${cta.url}" class="${ctaClasses}">
        ${cta.icon ? `<span class="mr-2">${cta.icon}</span>` : ''}
        ${cta.text}
        ${cta.arrow ? ' →' : ''}
        ${cta.urgency ? `<span class="block text-xs font-medium mt-1">${cta.urgency}</span>` : ''}
      </a>
    `);
  }

  return items.join('');
}

/**
 * Renders mobile menu button
 */
function renderMobileMenuButton(styles: any, menu?: any): string {
  const menuStyle = menu?.style || 'hamburger';
  
  if (menuStyle === 'dots') {
    return `
      <button class="${styles.accent}" data-mobile-menu-toggle>
        <div class="space-y-1">
          <div class="w-2 h-2 bg-current rounded-full"></div>
          <div class="w-2 h-2 bg-current rounded-full"></div>
          <div class="w-2 h-2 bg-current rounded-full"></div>
        </div>
      </button>
    `;
  }
  
  if (menuStyle === 'bold') {
    return `
      <button class="${styles.accent}" data-mobile-menu-toggle>
        <div class="space-y-2">
          <div class="w-10 h-1 bg-current"></div>
          <div class="w-10 h-1 bg-current"></div>
          <div class="w-10 h-1 bg-current"></div>
        </div>
      </button>
    `;
  }
  
  // Default hamburger
  return `
    <button class="${styles.accent}" data-mobile-menu-toggle>
      <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </button>
  `;
}

/**
 * Renders mobile menu
 */
function renderMobileMenu(
  navigation: HeaderBoldProps['navigation'],
  mobileStyles: any,
  cta?: HeaderBoldProps['cta']
): string {
  return `
    <div class="${mobileStyles.container}" data-mobile-menu>
      <div class="${mobileStyles.content}">
        <button class="absolute top-6 right-6 text-white text-2xl" data-mobile-menu-close>
          ✕
        </button>
        
        ${(navigation || []).map(item => `
          <a href="${item.url || '#'}" class="${mobileStyles.navItem}">
            ${item.icon ? `<span class="mr-3">${item.icon}</span>` : ''}
            ${item.label}
            ${item.badge ? `<span class="ml-3 text-yellow-400">${item.badge.text}</span>` : ''}
          </a>
        `).join('')}
        
        ${cta ? `
          <a href="${cta.url}" class="inline-block bg-yellow-400 text-black px-8 py-4 font-black text-xl uppercase mt-8 transform hover:scale-110 transition-transform">
            ${cta.text}
          </a>
        ` : ''}
      </div>
    </div>
  `;
}