/**
 * @fileoverview Header SaaS component template
 * HTML generation functions for professional SaaS platform header with dropdowns and multiple CTAs
 */

import { HeaderSaasProps } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants,
  megaMenuStyles,
  mobileMenuStyles,
  buttonStyles,
  notificationStyles,
  statusStyles,
  animationStyles,
  spacingStyles,
  containerWidths
} from './variants';

/**
 * Generate logo HTML
 */
function generateLogo(logo: any, style: any): string {
  if (!logo) return '';

  let logoContent = '';
  
  switch (logo.type) {
    case 'image':
      logoContent = `
        <img 
          src="${logo.image?.src}" 
          alt="${logo.image?.alt || 'Logo'}"
          class="h-8"
          ${logo.image?.width ? `width="${logo.image.width}"` : ''}
          ${logo.image?.height ? `height="${logo.image.height}"` : ''}
        >
      `;
      break;
    
    case 'icon':
      logoContent = `
        <span class="text-2xl">${logo.icon}</span>
        ${logo.text ? `<span class="ml-2 text-xl font-bold ${style.logo}">${logo.text}</span>` : ''}
      `;
      break;
    
    case 'combined':
      logoContent = `
        ${logo.icon ? `<span class="text-2xl">${logo.icon}</span>` : ''}
        ${logo.image ? `
          <img 
            src="${logo.image.src}" 
            alt="${logo.image.alt}" 
            class="h-8"
          >
        ` : ''}
        <div class="ml-2">
          ${logo.text ? `<span class="text-xl font-bold ${style.logo}">${logo.text}</span>` : ''}
          ${logo.tagline ? `<span class="block text-xs text-gray-500">${logo.tagline}</span>` : ''}
        </div>
      `;
      break;
    
    case 'text':
    default:
      logoContent = `
        <div>
          <span class="text-xl font-bold ${style.logo}">${logo.text || 'Logo'}</span>
          ${logo.tagline ? `<span class="block text-xs text-gray-500">${logo.tagline}</span>` : ''}
        </div>
      `;
      break;
  }

  return `
    <a href="${logo.url || '/'}" class="flex items-center">
      ${logoContent}
    </a>
  `;
}

/**
 * Generate mega menu dropdown HTML
 */
function generateMegaMenu(item: any, style: any, megaStyle: string): string {
  const menuStyles = megaMenuStyles[megaStyle || 'dropdown'];
  
  if (!item.sections && !item.dropdown) return '';

  return `
    <div class="${menuStyles.container} ${style.dropdownContainer} opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
      <div class="${menuStyles.wrapper}">
        ${item.sections ? `
          <div class="${menuStyles.grid}">
            ${item.sections.map((section: any) => `
              <div class="${menuStyles.section}">
                ${section.title ? `
                  <h3 class="${menuStyles.sectionTitle}">${section.title}</h3>
                ` : ''}
                ${section.items.map((subItem: any) => `
                  <a href="${subItem.url || '#'}" class="${menuStyles.item} ${style.navDropdown}">
                    ${subItem.icon ? `
                      <span class="inline-block w-5 h-5 mr-2">${subItem.icon}</span>
                    ` : ''}
                    <div>
                      <div class="font-medium">${subItem.label}</div>
                      ${subItem.description ? `
                        <div class="text-xs text-gray-500 mt-0.5">${subItem.description}</div>
                      ` : ''}
                    </div>
                  </a>
                `).join('')}
              </div>
            `).join('')}
            ${item.featured ? `
              <div class="lg:col-span-1">
                <div class="${menuStyles.featured}">
                  ${item.featured.image ? `
                    <img src="${item.featured.image}" alt="${item.featured.title}" class="w-full h-32 object-cover rounded-lg mb-3">
                  ` : ''}
                  <h4 class="font-semibold text-gray-900 mb-1">${item.featured.title}</h4>
                  <p class="text-sm text-gray-600 mb-3">${item.featured.description}</p>
                  ${item.featured.cta ? `
                    <a href="${item.featured.url || '#'}" class="text-sm text-purple-600 hover:text-purple-700 font-medium">
                      ${item.featured.cta} →
                    </a>
                  ` : ''}
                </div>
              </div>
            ` : ''}
          </div>
        ` : `
          <div class="space-y-1">
            ${item.dropdown.map((dropItem: any) => `
              <a href="${dropItem.url || '#'}" class="block px-3 py-2 text-sm ${style.navDropdown} rounded hover:bg-gray-50">
                ${dropItem.icon ? `
                  <span class="inline-block w-4 h-4 mr-2">${dropItem.icon}</span>
                ` : ''}
                ${dropItem.label}
                ${dropItem.description ? `
                  <span class="block text-xs text-gray-500 mt-0.5">${dropItem.description}</span>
                ` : ''}
              </a>
            `).join('')}
          </div>
        `}
      </div>
    </div>
  `;
}

/**
 * Generate navigation items HTML
 */
function generateNavigation(navigation: any[], style: any, megaStyle: string): string {
  if (!navigation || navigation.length === 0) return '';

  return navigation.map(item => {
    const hasDropdown = item.sections || item.dropdown;
    const itemClass = item.active ? style.navItemActive : style.navItem;
    
    if (hasDropdown) {
      return `
        <div class="relative group">
          <button class="${itemClass} flex items-center">
            ${item.label}
            <svg class="w-4 h-4 ml-1 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          ${generateMegaMenu(item, style, megaStyle)}
        </div>
      `;
    }
    
    return `
      <a href="${item.url || '#'}" class="${itemClass}">
        ${item.label}
      </a>
    `;
  }).join('');
}

/**
 * Generate notification bar HTML
 */
function generateNotificationBar(notification: any): string {
  if (!notification) return '';

  const notifStyle = notificationStyles[notification.type || 'info'];
  
  return `
    <div class="border-b ${notifStyle}">
      <div class="max-w-7xl mx-auto px-4 py-2">
        <div class="flex items-center justify-center text-sm">
          ${notification.status ? `
            <span class="inline-block w-2 h-2 rounded-full mr-2 ${statusStyles[notification.status.type]}"></span>
            <span class="font-medium mr-2">${notification.status.text}</span>
          ` : ''}
          <span>${notification.text}</span>
          ${notification.link ? `
            <a href="${notification.link.url}" class="ml-2 underline hover:no-underline font-medium">
              ${notification.link.text}
            </a>
          ` : ''}
          ${notification.dismissible ? `
            <button class="ml-4 hover:opacity-70 transition-opacity">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

/**
 * Generate auth section HTML
 */
function generateAuthSection(auth: any, style: any): string {
  if (!auth) return '';

  return `
    <div class="flex items-center space-x-3">
      ${auth.login && auth.showLogin !== false ? `
        <a href="${auth.login.url}" class="${style.authLink}">
          ${auth.login.icon ? `<span class="mr-1">${auth.login.icon}</span>` : ''}
          ${auth.login.text}
        </a>
      ` : ''}
      ${auth.sales ? `
        <a href="${auth.sales.url}" class="px-4 py-2 text-sm font-medium transition-all duration-200 ${
          auth.sales.variant === 'outline' ? style.secondaryButton :
          'text-gray-600 hover:text-gray-900'
        } rounded-lg">
          ${auth.sales.icon ? `<span class="mr-1">${auth.sales.icon}</span>` : ''}
          ${auth.sales.text}
        </a>
      ` : ''}
      ${auth.trial ? `
        <a href="${auth.trial.url}" class="px-4 py-2 text-sm font-medium transition-all duration-200 ${
          auth.trial.variant === 'gradient' ? buttonStyles.gradient :
          auth.trial.variant === 'secondary' ? style.secondaryButton :
          style.primaryButton
        } rounded-lg">
          ${auth.trial.icon ? `<span class="mr-1">${auth.trial.icon}</span>` : ''}
          ${auth.trial.text}
        </a>
      ` : ''}
    </div>
  `;
}

/**
 * Generate search button HTML
 */
function generateSearch(search: any): string {
  if (!search) return '';

  return `
    <button class="flex items-center px-3 py-1.5 text-sm text-gray-500 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
      </svg>
      <span>${search.placeholder || 'Search...'}</span>
      ${search.hotkey ? `
        <kbd class="ml-2 px-1.5 py-0.5 text-xs bg-white border border-gray-300 rounded">
          ${search.hotkey}
        </kbd>
      ` : ''}
    </button>
  `;
}

/**
 * Generate mobile menu HTML
 */
function generateMobileMenu(props: any, style: any, mobileStyle: string): string {
  const menuStyles = mobileMenuStyles[mobileStyle || 'slide'];
  const { navigation, auth } = props;

  return `
    <!-- Mobile Menu Button -->
    <button 
      id="mobile-menu-button" 
      class="p-2 rounded-lg transition-colors ${style.mobileButton}"
      aria-label="Open menu"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
      </svg>
    </button>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="${menuStyles.container} translate-x-full">
      ${mobileStyle === 'slide' ? `<div class="${menuStyles.overlay}"></div>` : ''}
      <div class="${menuStyles.content}">
        <!-- Mobile Menu Header -->
        <div class="${menuStyles.header}">
          <span class="text-lg font-semibold">Menu</span>
          <button id="close-mobile-menu" class="p-2 rounded-lg hover:bg-gray-100">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        
        <!-- Mobile Navigation -->
        <nav class="px-6 py-4 space-y-6">
          ${navigation?.map((item: any) => `
            <div>
              <a href="${item.url || '#'}" class="block text-base font-medium text-gray-900 hover:text-purple-600">
                ${item.label}
              </a>
              ${item.dropdown || item.sections ? `
                <div class="mt-3 ml-4 space-y-2">
                  ${(item.dropdown || (item.sections && item.sections[0]?.items))?.map((subItem: any) => `
                    <a href="${subItem.url || '#'}" class="block text-sm text-gray-600 hover:text-purple-600">
                      ${subItem.label}
                    </a>
                  `).join('') || ''}
                </div>
              ` : ''}
            </div>
          `).join('') || ''}
        </nav>
        
        <!-- Mobile Actions -->
        <div class="px-6 py-4 border-t border-gray-100 space-y-3">
          ${auth?.login ? `
            <a href="${auth.login.url}" class="block text-center py-2 text-gray-700 font-medium">
              ${auth.login.text}
            </a>
          ` : ''}
          ${auth?.sales ? `
            <a href="${auth.sales.url}" class="block text-center py-2 px-4 border border-gray-300 text-gray-700 rounded-lg font-medium">
              ${auth.sales.text}
            </a>
          ` : ''}
          ${auth?.trial ? `
            <a href="${auth.trial.url}" class="block text-center py-2 px-4 bg-purple-600 text-white rounded-lg font-medium">
              ${auth.trial.text}
            </a>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

/**
 * Main template function
 */
export function headerSaasTemplate(props: HeaderSaasProps): string {
  const {
    logo = { text: 'Cake', type: 'text' },
    navigation = [],
    auth,
    primaryCTAs = [],
    secondaryCTAs = [],
    notification,
    variant = 'default',
    style = 'professional',
    theme = 'purple',
    sticky = false,
    blurBackground = false,
    showShadow = false,
    showBorder = true,
    megaMenuStyle = 'dropdown',
    mobileMenuStyle = 'slide',
    containerWidth = '7xl',
    padding = { x: 'normal', y: 'normal' },
    showSearch = false,
    search,
    colors,
    analytics
  } = props;

  // Get variant configurations
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const themeConfig = themeVariants[theme];
  
  // Generate container classes
  const containerClasses = [
    styleConfig.container,
    styleConfig.header,
    themeConfig.background,
    sticky ? 'sticky top-0 z-50' : '',
    blurBackground ? 'backdrop-blur-lg' : '',
    showShadow ? 'shadow-sm' : '',
    showBorder === false ? '' : themeConfig.border
  ].filter(Boolean).join(' ');

  // Generate wrapper classes
  const wrapperClasses = [
    containerWidths[containerWidth],
    spacingStyles.x[padding?.x || 'normal'],
    spacingStyles.y[padding?.y || 'normal'],
    layoutConfig.wrapper
  ].join(' ');

  return `
    <!-- Header SaaS Component -->
    <header class="${containerClasses}" ${analytics?.trackClicks ? 'data-track-clicks="true"' : ''}>
      ${generateNotificationBar(notification)}
      
      <!-- Main Navigation -->
      <nav class="${wrapperClasses}">
        <!-- Logo -->
        <div class="${layoutConfig.logo}">
          ${generateLogo(logo, styleConfig)}
        </div>
        
        <!-- Desktop Navigation -->
        <div class="${layoutConfig.navigation}">
          ${generateNavigation(navigation, styleConfig, megaMenuStyle)}
        </div>
        
        <!-- Actions -->
        <div class="flex items-center space-x-3">
          ${showSearch ? generateSearch(search) : ''}
          
          <div class="${layoutConfig.actions}">
            ${generateAuthSection(auth, styleConfig)}
          </div>
          
          <div class="${layoutConfig.mobile}">
            ${generateMobileMenu(props, styleConfig, mobileMenuStyle)}
          </div>
        </div>
      </nav>
    </header>

    <script>
      // Mobile menu toggle
      document.addEventListener('DOMContentLoaded', function() {
        const menuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        const closeButton = document.getElementById('close-mobile-menu');
        
        if (menuButton && mobileMenu) {
          menuButton.addEventListener('click', function() {
            mobileMenu.classList.remove('translate-x-full');
          });
        }
        
        if (closeButton && mobileMenu) {
          closeButton.addEventListener('click', function() {
            mobileMenu.classList.add('translate-x-full');
          });
        }
        
        // Close mobile menu when clicking overlay
        const overlay = mobileMenu?.querySelector('.fixed.inset-0');
        if (overlay) {
          overlay.addEventListener('click', function() {
            mobileMenu.classList.add('translate-x-full');
          });
        }
        
        ${analytics?.trackClicks ? `
          // Track clicks
          document.querySelectorAll('[data-track-clicks="true"] a').forEach(link => {
            link.addEventListener('click', function() {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                  event_category: 'header_saas',
                  event_label: this.textContent.trim()
                });
              }
            });
          });
        ` : ''}
        
        ${analytics?.trackDropdowns ? `
          // Track dropdown interactions
          document.querySelectorAll('.group').forEach(dropdown => {
            dropdown.addEventListener('mouseenter', function() {
              if (typeof gtag !== 'undefined') {
                const label = this.querySelector('button')?.textContent?.trim();
                gtag('event', 'dropdown_open', {
                  event_category: 'header_saas',
                  event_label: label
                });
              }
            });
          });
        ` : ''}
      });
    </script>
  `;
}