/**
 * @fileoverview Header Transparent component template
 * Template generation for transparent and glassmorphism header
 */

import { HeaderTransparentProps } from './types';
import {
  layoutVariants,
  styleVariants,
  themeVariants,
  blurIntensities,
  typographyStyles,
  ctaStyles,
  hoverEffects,
  paddingStyles,
  containerWidths,
  mobileMenuStyles,
  scrollStyles,
  animationStyles,
  effectStyles,
  overlayStyles,
  backgroundPatterns,
  searchStyles,
  socialStyles,
  logoAdaptiveStyles
} from './variants';

/**
 * Generates HTML template for Header Transparent component
 */
export function headerTransparentTemplate(props: HeaderTransparentProps): string {
  const {
    logo = {},
    navigation = [],
    cta,
    secondaryCTA,
    glass = {},
    scroll = {},
    variant = 'default',
    style = 'glass',
    theme = 'light',
    fixed = true,
    sticky = false,
    fullWidth = false,
    containerWidth = '7xl',
    padding = 'normal',
    typography = {},
    background = {},
    effects = {},
    overlay = {},
    actions = {},
    social = {},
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
  const mobileStyles = mobileMenuStyles[mobileMenu.style || 'overlay'];

  // Glass configuration
  const glassClasses = glass.enabled !== false ? [
    styles.background,
    glass.blur && blurIntensities[glass.blur],
    glass.border !== false && styles.border,
    glass.opacity && `bg-opacity-${Math.round(glass.opacity * 100)}`
  ].filter(Boolean).join(' ') : 'bg-transparent';

  // Container classes
  const containerClasses = [
    fixed ? 'fixed top-0 left-0 right-0 z-50' : sticky ? 'sticky top-0 z-50' : 'relative',
    glassClasses,
    scroll?.changeOnScroll && 'transition-all duration-300',
    animations.enabled && animations.entrance && animationStyles[animations.entrance],
    effects?.parallax && effectStyles.parallax,
    variant === 'fullscreen' && 'min-h-screen'
  ].filter(Boolean).join(' ');

  // Inner container classes
  const innerContainerClasses = [
    fullWidth ? 'w-full' : containerWidths[containerWidth],
    'px-4 sm:px-6 lg:px-8',
    paddingStyles[padding]
  ].join(' ');

  // Generate sections
  const overlayHTML = overlay?.enabled ? renderOverlay(overlay, overlayStyles) : '';
  const backgroundHTML = background?.type ? renderBackground(background, backgroundPatterns) : '';
  
  // Main header content
  const logoHTML = renderLogo(logo, styles, logoAdaptiveStyles, typography, theme);
  const navigationHTML = renderNavigation(navigation, styles, themeStyles, hoverEffects);
  const actionsHTML = renderActions(actions, searchStyles, socialStyles, themeStyles);
  const ctaHTML = renderCTA(cta, secondaryCTA, ctaStyles, effects);
  const socialHTML = social?.enabled ? renderSocialLinks(social, socialStyles) : '';
  
  // Mobile menu
  const mobileMenuButton = renderMobileMenuButton(themeStyles);
  const mobileMenuHTML = renderMobileMenu(navigation, mobileStyles, cta, glass);

  // Scroll configuration
  const scrollConfig = scroll?.changeOnScroll ? `
    data-scroll-change="true"
    data-scroll-threshold="${scroll.threshold || 100}"
    data-scroll-background="${scroll.backgroundOnScroll || 'bg-white'}"
    data-scroll-blur="${scroll.blurOnScroll || false}"
    data-scroll-hide="${scroll.hideOnScrollDown || false}"
    data-scroll-shrink="${scroll.shrinkOnScroll || false}"
  ` : '';

  return `
    ${overlayHTML}
    <header 
      id="${id || 'header-transparent'}" 
      class="${containerClasses} ${className}"
      ${scrollConfig}
    >
      ${backgroundHTML}
      <div class="${innerContainerClasses}">
        <div class="${layout.container}">
          ${logoHTML}
          <nav class="${layout.navigation}">
            ${navigationHTML}
          </nav>
          <div class="${layout.actions}">
            ${socialHTML}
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
 * Renders overlay element
 */
function renderOverlay(overlay: any, overlayStyles: any): string {
  const overlayClass = overlay.gradient ? overlayStyles.gradient : overlayStyles.solid;
  
  return `
    <div class="absolute inset-0 ${overlayClass} pointer-events-none" 
         style="opacity: ${overlay.opacity || 0.3}; ${overlay.color ? `background-color: ${overlay.color}` : ''}">
    </div>
  `;
}

/**
 * Renders background pattern
 */
function renderBackground(background: any, backgroundPatterns: any): string {
  if (background.type === 'gradient' && background.gradient) {
    return `
      <div class="absolute inset-0 bg-gradient-to-r pointer-events-none"
           style="background: linear-gradient(135deg, ${background.gradient.from} 0%, ${background.gradient.to} 100%); opacity: ${background.gradient.opacity || 0.1}">
      </div>
    `;
  }
  
  if (background.type === 'pattern' && background.pattern) {
    return `
      <div class="absolute inset-0 ${backgroundPatterns[background.pattern] || ''} pointer-events-none opacity-10"></div>
    `;
  }
  
  if (background.type === 'mesh' && background.mesh) {
    return `
      <div class="absolute inset-0 bg-mesh-gradient pointer-events-none opacity-20"></div>
    `;
  }
  
  return '';
}

/**
 * Renders logo element
 */
function renderLogo(
  logo: HeaderTransparentProps['logo'],
  styles: any,
  logoAdaptiveStyles: any,
  typography: HeaderTransparentProps['typography'],
  theme: HeaderTransparentProps['theme']
): string {
  const { text, subtitle, icon, image, url = '/', colorMode = 'light', hideOnScroll } = logo || {};
  
  const logoClasses = [
    styles.logo,
    logoAdaptiveStyles[colorMode],
    typography?.font && typographyStyles.font[typography.font],
    typography?.weight && typographyStyles.weight[typography.weight],
    typography?.letterSpacing && typographyStyles.letterSpacing[typography.letterSpacing],
    hideOnScroll && 'transition-opacity duration-300'
  ].filter(Boolean).join(' ');

  if (image) {
    const imageSrc = colorMode === 'auto' && image.light && image.dark
      ? `<picture>
          <source media="(prefers-color-scheme: dark)" srcset="${image.dark}">
          <source media="(prefers-color-scheme: light)" srcset="${image.light}">
          <img src="${image.src}" alt="${image.alt}" width="${image.width || 120}" height="${image.height || 40}" class="h-10 w-auto">
        </picture>`
      : `<img src="${image.src}" alt="${image.alt}" width="${image.width || 120}" height="${image.height || 40}" class="h-10 w-auto">`;

    return `
      <a href="${url}" class="flex items-center">
        ${imageSrc}
      </a>
    `;
  }

  return `
    <a href="${url}" class="${logoClasses}" ${hideOnScroll ? 'data-hide-on-scroll="true"' : ''}>
      ${icon ? `<span class="mr-2">${icon}</span>` : ''}
      <div>
        ${text || 'Transparent'}
        ${subtitle ? `<div class="text-xs opacity-70">${subtitle}</div>` : ''}
      </div>
    </a>
  `;
}

/**
 * Renders navigation items
 */
function renderNavigation(
  navigation: HeaderTransparentProps['navigation'],
  styles: any,
  themeStyles: any,
  hoverEffects: any
): string {
  return (navigation || []).map(item => {
    const { label, url = '#', icon, active, glow, submenu, hoverEffect = 'glow' } = item;
    
    const itemClasses = [
      active ? styles.navItemActive : styles.navItem,
      glow && 'drop-shadow-[0_0_10px_currentColor]',
      hoverEffects[hoverEffect],
      submenu && 'relative group'
    ].filter(Boolean).join(' ');

    if (submenu && submenu.length > 0) {
      return `
        <div class="relative group">
          <button class="${itemClasses}">
            ${icon ? `<span class="mr-1">${icon}</span>` : ''}
            ${label}
            <svg class="w-3 h-3 ml-1 inline opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div class="absolute top-full left-0 mt-2 w-56 bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
            ${submenu.map(subItem => `
              <a href="${subItem.url}" class="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 transition-all first:rounded-t-lg last:rounded-b-lg">
                <div class="flex items-center space-x-2">
                  ${subItem.icon ? `<span>${subItem.icon}</span>` : ''}
                  <div>
                    <span class="block">${subItem.label}</span>
                    ${subItem.description ? `<span class="text-xs opacity-60">${subItem.description}</span>` : ''}
                  </div>
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }

    return `
      <a href="${url}" class="${itemClasses}">
        ${icon ? `<span class="mr-1">${icon}</span>` : ''}
        ${label}
      </a>
    `;
  }).join('');
}

/**
 * Renders action buttons
 */
function renderActions(actions: any, searchStyles: any, socialStyles: any, themeStyles: any): string {
  const items = [];

  // Search
  if (actions?.search?.enabled) {
    const searchClass = searchStyles[actions.search.glass ? 'glass' : 'clear'];
    items.push(`
      <div class="relative">
        <input 
          type="text" 
          placeholder="${actions.search.placeholder || 'Search...'}"
          class="${searchClass} w-48"
        />
        <button class="absolute right-3 top-1/2 -translate-y-1/2 ${themeStyles.textMuted}">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </button>
      </div>
    `);
  }

  // Theme toggle
  if (actions?.theme?.enabled) {
    items.push(`
      <button class="${themeStyles.text} hover:opacity-80 transition-opacity" data-theme-toggle>
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
        </svg>
      </button>
    `);
  }

  return items.join('');
}

/**
 * Renders CTA buttons
 */
function renderCTA(
  cta?: HeaderTransparentProps['cta'],
  secondaryCTA?: HeaderTransparentProps['secondaryCTA'],
  ctaStyles?: any,
  effects?: any
): string {
  const items = [];

  if (secondaryCTA) {
    const secondaryClasses = secondaryCTA.style === 'outline' 
      ? 'border border-current px-4 py-2 hover:bg-white/10 transition-all duration-300'
      : 'hover:opacity-80 transition-opacity';
    items.push(`
      <a href="${secondaryCTA.url}" class="${secondaryClasses}">
        ${secondaryCTA.text}
      </a>
    `);
  }

  if (cta) {
    const ctaClasses = [
      ctaStyles[cta.style || 'glass'],
      cta.blur && 'backdrop-blur-lg',
      cta.glow && 'shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]',
      effects?.magneticButtons && effectStyles.magneticButtons
    ].filter(Boolean).join(' ');
    
    items.push(`
      <a href="${cta.url}" class="${ctaClasses} rounded-lg">
        ${cta.icon ? `<span class="mr-2">${cta.icon}</span>` : ''}
        ${cta.text}
      </a>
    `);
  }

  return items.join('');
}

/**
 * Renders social links
 */
function renderSocialLinks(social: any, socialStyles: any): string {
  if (!social.links || social.links.length === 0) return '';
  
  const position = social.position || 'right';
  const containerClass = position === 'center' ? 'mx-auto' : position === 'left' ? 'mr-auto' : '';
  
  return `
    <div class="flex items-center space-x-3 ${containerClass}">
      ${social.links.map((link: any) => `
        <a href="${link.url}" class="${socialStyles.glow}" target="_blank" rel="noopener noreferrer">
          ${link.icon || link.platform}
        </a>
      `).join('')}
    </div>
  `;
}

/**
 * Renders mobile menu button
 */
function renderMobileMenuButton(themeStyles: any): string {
  return `
    <button class="${themeStyles.text}" data-mobile-menu-toggle>
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </button>
  `;
}

/**
 * Renders mobile menu
 */
function renderMobileMenu(
  navigation: HeaderTransparentProps['navigation'],
  mobileStyles: any,
  cta?: HeaderTransparentProps['cta'],
  glass?: any
): string {
  return `
    <div class="${mobileStyles.container}" data-mobile-menu>
      <div class="${mobileStyles.content}">
        <button class="absolute top-6 right-6 text-white text-2xl" data-mobile-menu-close>
          ✕
        </button>
        
        ${(navigation || []).map(item => `
          <a href="${item.url || '#'}" class="${mobileStyles.navItem}">
            ${item.icon ? `<span class="mr-2">${item.icon}</span>` : ''}
            ${item.label}
          </a>
        `).join('')}
        
        ${cta ? `
          <a href="${cta.url}" class="inline-block bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-lg mt-8 hover:bg-white/30 transition-all">
            ${cta.text}
          </a>
        ` : ''}
      </div>
    </div>
  `;
}