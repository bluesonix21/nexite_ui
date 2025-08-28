/**
 * @fileoverview Header Gradient component template
 * Template generation for gradient and color transition header
 */

import { HeaderGradientProps } from './types';
import {
  layoutVariants,
  gradientStyles,
  themeColors,
  typographyStyles,
  ctaStyles,
  hoverEffects,
  animationStyles,
  badgeStyles,
  paddingStyles,
  containerWidths,
  mobileMenuStyles,
  announcementStyles,
  searchStyles,
  effectStyles,
  meshGradients,
  auroraGradients,
  animationSpeeds
} from './variants';

/**
 * Generates HTML template for Header Gradient component
 */
export function headerGradientTemplate(props: HeaderGradientProps): string {
  const {
    logo = {},
    navigation = [],
    cta,
    secondaryCTA,
    gradient = {},
    colorScheme,
    variant = 'default',
    style = 'linear',
    theme = 'sunset',
    fixed = false,
    sticky = false,
    transparent = false,
    blurBackground = false,
    showBorder = false,
    containerWidth = '7xl',
    padding = 'normal',
    typography = {},
    effects = {},
    actions = {},
    announcement = {},
    mobileMenu = {},
    animations = {},
    id,
    className = ''
  } = props;

  // Get variant styles
  const layout = layoutVariants[variant];
  const gradientStyle = gradientStyles[style];
  const colors = themeColors[theme];
  const typoStyles = typographyStyles;
  const mobileStyles = mobileMenuStyles[mobileMenu.style || 'overlay'];

  // Build gradient classes
  const gradientClasses = buildGradientClasses(gradient, colors, style);
  
  // Container classes
  const containerClasses = [
    fixed ? 'fixed top-0 left-0 right-0 z-50' : sticky ? 'sticky top-0 z-50' : 'relative',
    transparent ? 'bg-transparent' : gradientClasses.background,
    blurBackground && 'backdrop-blur-md',
    showBorder && 'border-b border-white/20',
    animations.enabled && animations.entrance && animationStyles[animations.entrance],
    effects?.glow && effectStyles.glow,
    gradient?.background?.animated && animationStyles[animations.gradient || 'flow'] + ' ' + animationSpeeds[gradient.background.speed || 'medium']
  ].filter(Boolean).join(' ');

  // Inner container classes
  const innerContainerClasses = [
    containerWidth === 'full' ? 'w-full' : containerWidths[containerWidth],
    'px-4 sm:px-6 lg:px-8',
    paddingStyles[padding]
  ].join(' ');

  // Generate sections
  const announcementBar = announcement?.enabled ? renderAnnouncementBar(announcement, announcementStyles, colors) : '';
  const meshBackground = variant === 'mesh' || effects?.particles ? renderMeshBackground(meshGradients, style) : '';
  const auroraBackground = style === 'aurora' ? renderAuroraBackground(auroraGradients) : '';
  
  // Main header content
  const logoHTML = renderLogo(logo, colors, gradientStyle, typography, animations);
  const navigationHTML = renderNavigation(navigation, colors, hoverEffects, badgeStyles, gradientStyle);
  const actionsHTML = renderActions(actions, searchStyles, colors);
  const ctaHTML = renderCTA(cta, secondaryCTA, ctaStyles, colors, gradientStyle);
  
  // Mobile menu
  const mobileMenuButton = renderMobileMenuButton(colors);
  const mobileMenuHTML = renderMobileMenu(navigation, mobileStyles, cta, gradient);

  return `
    ${announcementBar}
    <header id="${id || 'header-gradient'}" class="${containerClasses} ${className}">
      ${meshBackground}
      ${auroraBackground}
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
      ${effects?.noise ? '<div class="absolute inset-0 opacity-10 noise-texture pointer-events-none"></div>' : ''}
    </header>
  `;
}

/**
 * Builds gradient classes based on configuration
 */
function buildGradientClasses(gradient: any, colors: any, style: string): any {
  const backgroundGradient = gradient?.background?.enabled !== false 
    ? `${gradientStyles[style].background} ${colors.primary.join(' ')}`
    : '';
    
  return {
    background: backgroundGradient,
    text: `${gradientStyles[style].text} ${colors.primary.join(' ')}`,
    border: gradient?.border?.enabled ? `${gradientStyles[style].border} ${colors.primary.join(' ')}` : '',
    button: `${gradientStyles[style].button} ${colors.ctaButton}`
  };
}

/**
 * Renders announcement bar
 */
function renderAnnouncementBar(announcement: any, announcementStyles: any, colors: any): string {
  const barClasses = [
    announcementStyles.default,
    announcement.gradient !== false && `${announcementStyles.gradient} ${colors.secondary ? colors.secondary.join(' ') : colors.primary.join(' ')}`
  ].filter(Boolean).join(' ');
  
  return `
    <div class="${barClasses}">
      <div class="max-w-7xl mx-auto px-4">
        <span>${announcement.text}</span>
        ${announcement.link ? `
          <a href="${announcement.link.url}" class="ml-2 underline hover:no-underline">
            ${announcement.link.text} →
          </a>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Renders mesh gradient background
 */
function renderMeshBackground(meshGradients: any, style: string): string {
  const mesh = meshGradients[style] || meshGradients.default;
  
  return `
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      ${mesh.colors.map((color: string, index: number) => `
        <div 
          class="absolute rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"
          style="
            background: ${color};
            width: ${30 + index * 10}%;
            height: ${30 + index * 10}%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation-delay: ${index * 2}s;
          "
        ></div>
      `).join('')}
    </div>
  `;
}

/**
 * Renders aurora gradient background
 */
function renderAuroraBackground(auroraGradients: any): string {
  return `
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="${auroraGradients.default} absolute inset-0"></div>
      <div class="aurora-overlay absolute inset-0"></div>
    </div>
  `;
}

/**
 * Renders logo element
 */
function renderLogo(
  logo: HeaderGradientProps['logo'],
  colors: any,
  gradientStyle: any,
  typography: HeaderGradientProps['typography'],
  animations: HeaderGradientProps['animations']
): string {
  const { text, subtitle, icon, image, url = '/', gradient = true, animation } = logo || {};
  
  const logoClasses = [
    gradient ? `${gradientStyle.text} ${colors.primary.join(' ')}` : colors.text,
    'text-2xl font-bold',
    typography?.font && typographyStyles.font[typography.font],
    typography?.weight && typographyStyles.weight[typography.weight],
    animation && animationStyles[animation]
  ].filter(Boolean).join(' ');

  if (image) {
    return `
      <a href="${url}" class="flex items-center">
        <img src="${image.src}" alt="${image.alt}" width="${image.width || 150}" height="${image.height || 50}" class="h-12 w-auto" />
      </a>
    `;
  }

  return `
    <a href="${url}" class="flex items-center space-x-2">
      ${icon ? `<span class="text-2xl">${icon}</span>` : ''}
      <div>
        <span class="${logoClasses}">${text || 'Gradient'}</span>
        ${subtitle ? `<div class="text-xs ${colors.text} opacity-70">${subtitle}</div>` : ''}
      </div>
    </a>
  `;
}

/**
 * Renders navigation items
 */
function renderNavigation(
  navigation: HeaderGradientProps['navigation'],
  colors: any,
  hoverEffects: any,
  badgeStyles: any,
  gradientStyle: any
): string {
  return (navigation || []).map(item => {
    const { label, url = '#', icon, active, gradient, badge, submenu, hoverEffect = 'gradient' } = item;
    
    const itemClasses = [
      active ? 'font-semibold' : '',
      gradient ? `${gradientStyle.text} ${colors.primary.join(' ')}` : colors.navItem,
      hoverEffects[hoverEffect],
      submenu && 'relative group'
    ].filter(Boolean).join(' ');

    if (submenu && submenu.length > 0) {
      return `
        <div class="relative group">
          <button class="${itemClasses}">
            ${icon ? `<span class="mr-1">${icon}</span>` : ''}
            ${label}
            ${badge ? renderBadge(badge, badgeStyles) : ''}
            <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div class="absolute top-full left-0 mt-2 w-64 bg-gray-900/95 backdrop-blur-lg rounded-lg shadow-xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
            ${submenu.map(subItem => `
              <a href="${subItem.url}" class="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 transition-all first:rounded-t-lg last:rounded-b-lg ${subItem.highlight ? 'bg-gradient-to-r ' + colors.accent.join(' ') + ' text-white' : ''}">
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
        ${badge ? renderBadge(badge, badgeStyles) : ''}
      </a>
    `;
  }).join('');
}

/**
 * Renders badge element
 */
function renderBadge(badge: any, badgeStyles: any): string {
  const badgeClasses = [
    badgeStyles.default,
    badge.gradient !== false && badgeStyles.gradient,
    badge.animated && badgeStyles.animated
  ].filter(Boolean).join(' ');
  
  return `<span class="${badgeClasses} ml-2">${badge.text}</span>`;
}

/**
 * Renders action buttons
 */
function renderActions(actions: any, searchStyles: any, colors: any): string {
  const items = [];

  // Search
  if (actions?.search?.enabled) {
    const searchClass = actions.search.gradient ? searchStyles.gradient : searchStyles.default;
    items.push(`
      <div class="relative">
        <input 
          type="text" 
          placeholder="${actions.search.placeholder || 'Search...'}"
          class="${searchClass} w-48"
        />
        <button class="absolute right-3 top-1/2 -translate-y-1/2 ${colors.text} opacity-60">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </button>
      </div>
    `);
  }

  // Theme toggle
  if (actions?.theme?.enabled) {
    const themeClasses = actions.theme.gradient 
      ? `${gradientStyles.linear.text} ${colors.primary.join(' ')}`
      : colors.navItem;
    items.push(`
      <button class="${themeClasses} hover:opacity-80 transition-opacity" data-theme-toggle>
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
        </svg>
      </button>
    `);
  }

  // Language selector
  if (actions?.language?.enabled) {
    items.push(`
      <select class="bg-transparent ${colors.navItem} text-sm cursor-pointer focus:outline-none">
        ${actions.language.options.map((lang: any) => `
          <option value="${lang.code}" ${lang.code === actions.language.current ? 'selected' : ''}>
            ${lang.label}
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
  cta?: HeaderGradientProps['cta'],
  secondaryCTA?: HeaderGradientProps['secondaryCTA'],
  ctaStyles?: any,
  colors?: any,
  gradientStyle?: any
): string {
  const items = [];

  if (secondaryCTA) {
    const secondaryClasses = secondaryCTA.style === 'outline' 
      ? 'border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-all duration-300'
      : 'text-white/90 hover:text-white transition-opacity';
    items.push(`
      <a href="${secondaryCTA.url}" class="${secondaryClasses}">
        ${secondaryCTA.text}
      </a>
    `);
  }

  if (cta) {
    const ctaGradient = cta.gradient 
      ? `from-${cta.gradient.from} ${cta.gradient.via ? `via-${cta.gradient.via}` : ''} to-${cta.gradient.to}`
      : colors.ctaButton;
      
    const ctaClasses = [
      ctaStyles[cta.style || 'gradient'],
      gradientStyle.button,
      ctaGradient,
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
function renderMobileMenuButton(colors: any): string {
  return `
    <button class="${colors.text}" data-mobile-menu-toggle>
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
  navigation: HeaderGradientProps['navigation'],
  mobileStyles: any,
  cta?: HeaderGradientProps['cta'],
  gradient?: any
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
            ${item.badge ? `<span class="ml-2 text-xs">${item.badge.text}</span>` : ''}
          </a>
        `).join('')}
        
        ${cta ? `
          <a href="${cta.url}" class="inline-block bg-gradient-to-r ${cta.gradient ? `from-${cta.gradient.from} to-${cta.gradient.to}` : 'from-purple-500 to-pink-600'} text-white px-6 py-3 rounded-lg mt-8">
            ${cta.text}
          </a>
        ` : ''}
      </div>
    </div>
  `;
}