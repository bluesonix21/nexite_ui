/**
 * @fileoverview Header Modern component template
 * HTML generation functions for modern, clean header with announcement bar and gradient CTAs
 */

import { HeaderModernProps } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants,
  animationStyles,
  mobileMenuStyles,
  buttonStyles,
  badgeStyles,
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
        ${logo.text ? `<span class="ml-2 text-xl font-bold">${logo.text}</span>` : ''}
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
        ${logo.text ? `<span class="ml-2 text-xl font-bold ${style.logo}">${logo.text}</span>` : ''}
      `;
      break;
    
    case 'text':
    default:
      logoContent = `<span class="text-xl font-bold ${style.logo}">${logo.text || 'Logo'}</span>`;
      break;
  }

  return `
    <a href="${logo.url || '/'}" class="flex items-center">
      ${logoContent}
    </a>
  `;
}

/**
 * Generate navigation items HTML
 */
function generateNavigation(navigation: any[], style: any): string {
  if (!navigation || navigation.length === 0) return '';

  return navigation.map(item => {
    const hasDropdown = item.dropdown && item.dropdown.length > 0;
    const itemClass = item.active ? style.navItemActive : style.navItem;
    
    if (hasDropdown) {
      return `
        <div class="relative group">
          <button class="${itemClass} flex items-center">
            ${item.label}
            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          <div class="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <div class="py-2">
              ${item.dropdown.map((dropItem: any) => `
                <a href="${dropItem.url}" class="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors">
                  ${dropItem.label}
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }
    
    return `
      <a href="${item.url}" class="${itemClass}">
        ${item.label}
        ${item.badge ? `
          <span class="ml-2 px-2 py-0.5 text-xs rounded-full ${badgeStyles[item.badge.variant || 'new']}">
            ${item.badge.text}
          </span>
        ` : ''}
      </a>
    `;
  }).join('');
}

/**
 * Generate announcement bar HTML
 */
function generateAnnouncementBar(announcement: any, style: any): string {
  if (!announcement) return '';

  return `
    <div class="${style.announcement}">
      <div class="max-w-7xl mx-auto px-4 py-2">
        <div class="flex items-center justify-center text-sm font-medium">
          ${announcement.icon ? `
            <span class="mr-2">${announcement.icon}</span>
          ` : ''}
          ${announcement.badge ? `
            <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold mr-2 ${style.announcementBadge}">
              ${announcement.badge}
            </span>
          ` : ''}
          <span>${announcement.text}</span>
          ${announcement.link ? `
            <a href="${announcement.link.url}" class="ml-1 underline hover:no-underline">
              ${announcement.link.text}
            </a>
          ` : ''}
          ${announcement.dismissible ? `
            <button class="ml-4 text-white/80 hover:text-white transition-colors">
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
 * Generate auth links HTML
 */
function generateAuthLinks(auth: any, style: any, cta: any): string {
  if (!auth && !cta) return '';

  return `
    <div class="flex items-center space-x-4">
      ${auth?.login ? `
        <a href="${auth.login.url}" class="${style.authLink}">
          ${auth.login.text}
        </a>
      ` : ''}
      ${auth?.signup ? `
        <a href="${auth.signup.url}" class="px-6 py-2.5 rounded-lg font-medium transition-all duration-200 ${
          auth.signup.variant === 'gradient' ? style.ctaButton : 
          auth.signup.variant === 'outline' ? 'border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white' :
          'bg-purple-600 text-white hover:bg-purple-700'
        }">
          ${auth.signup.text}
        </a>
      ` : ''}
      ${cta ? `
        <a href="${cta.url}" class="px-6 py-2.5 rounded-lg font-medium transition-all duration-200 ${
          cta.variant === 'gradient' || !cta.variant ? style.ctaButton : 
          buttonStyles[cta.variant]
        }">
          ${cta.icon ? `
            <span class="mr-2">${cta.icon}</span>
          ` : ''}
          ${cta.text}
        </a>
      ` : ''}
    </div>
  `;
}

/**
 * Generate mobile menu HTML
 */
function generateMobileMenu(props: any, style: any, mobileStyle: string): string {
  const menuStyles = mobileMenuStyles[mobileStyle || 'slide'];
  const { navigation, auth, cta } = props;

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
      <div class="${menuStyles.content || ''}">
        <!-- Mobile Menu Header -->
        <div class="flex items-center justify-between mb-8">
          <span class="text-lg font-semibold">Menu</span>
          <button id="close-mobile-menu" class="p-2 rounded-lg hover:bg-gray-100">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        
        <!-- Mobile Navigation -->
        <nav class="space-y-4">
          ${navigation?.map((item: any) => `
            <a href="${item.url}" class="block py-2 text-gray-700 hover:text-purple-600 transition-colors font-medium">
              ${item.label}
            </a>
            ${item.dropdown ? `
              <div class="ml-4 space-y-2">
                ${item.dropdown.map((dropItem: any) => `
                  <a href="${dropItem.url}" class="block py-1 text-sm text-gray-600 hover:text-purple-600">
                    ${dropItem.label}
                  </a>
                `).join('')}
              </div>
            ` : ''}
          `).join('') || ''}
        </nav>
        
        <!-- Mobile Auth -->
        <div class="mt-8 pt-8 border-t border-gray-200 space-y-3">
          ${auth?.login ? `
            <a href="${auth.login.url}" class="block text-center py-2 text-gray-700 hover:text-purple-600 font-medium">
              ${auth.login.text}
            </a>
          ` : ''}
          ${auth?.signup ? `
            <a href="${auth.signup.url}" class="block text-center py-3 px-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium">
              ${auth.signup.text}
            </a>
          ` : ''}
          ${cta ? `
            <a href="${cta.url}" class="block text-center py-3 px-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium">
              ${cta.text}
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
export function headerModernTemplate(props: HeaderModernProps): string {
  const {
    logo = { text: 'TaskHarbor', icon: '📊', type: 'combined' },
    announcement,
    navigation = [],
    cta,
    auth,
    variant = 'default',
    style = 'clean',
    theme = 'light',
    sticky = false,
    transparentOnTop = false,
    hideOnScroll = false,
    showBorder = true,
    showShadow = false,
    mobileMenuStyle = 'slide',
    containerWidth = '7xl',
    padding = { x: 'normal', y: 'normal' },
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
    themeConfig.background,
    sticky ? 'sticky top-0 z-50' : '',
    showShadow ? 'shadow-sm' : '',
    showBorder ? styleConfig.header : '',
    transparentOnTop ? 'js-transparent-header' : ''
  ].filter(Boolean).join(' ');

  // Generate wrapper classes
  const wrapperClasses = [
    containerWidths[containerWidth],
    spacingStyles.x[padding?.x || 'normal'],
    spacingStyles.y[padding?.y || 'normal'],
    layoutConfig.wrapper
  ].join(' ');

  return `
    <!-- Header Modern Component -->
    <header class="${containerClasses}" ${analytics?.trackClicks ? 'data-track-clicks="true"' : ''}>
      ${generateAnnouncementBar(announcement, styleConfig)}
      
      <!-- Main Navigation -->
      <nav class="${wrapperClasses}">
        <!-- Logo -->
        <div class="${layoutConfig.logo}">
          ${generateLogo(logo, styleConfig)}
        </div>
        
        <!-- Desktop Navigation -->
        <div class="${layoutConfig.navigation}">
          ${generateNavigation(navigation, styleConfig)}
        </div>
        
        <!-- Actions -->
        <div class="${layoutConfig.actions}">
          <div class="hidden md:flex items-center space-x-4">
            ${generateAuthLinks(auth, styleConfig, cta)}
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
        
        ${hideOnScroll ? `
          // Hide on scroll
          let lastScrollY = window.scrollY;
          const header = document.querySelector('header');
          
          window.addEventListener('scroll', function() {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
              header.classList.add('-translate-y-full');
            } else {
              header.classList.remove('-translate-y-full');
            }
            
            lastScrollY = currentScrollY;
          });
        ` : ''}
        
        ${transparentOnTop ? `
          // Transparent on top
          const header = document.querySelector('.js-transparent-header');
          
          function updateHeaderTransparency() {
            if (window.scrollY === 0) {
              header.classList.add('bg-transparent');
              header.classList.remove('bg-white', 'shadow-sm');
            } else {
              header.classList.remove('bg-transparent');
              header.classList.add('bg-white', 'shadow-sm');
            }
          }
          
          updateHeaderTransparency();
          window.addEventListener('scroll', updateHeaderTransparency);
        ` : ''}
        
        ${analytics?.trackClicks ? `
          // Track clicks
          document.querySelectorAll('[data-track-clicks="true"] a').forEach(link => {
            link.addEventListener('click', function() {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                  event_category: 'header_modern',
                  event_label: this.textContent.trim()
                });
              }
            });
          });
        ` : ''}
      });
    </script>
  `;
}