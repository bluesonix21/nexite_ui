/**
 * @fileoverview Header Corporate component template
 * HTML generation functions for professional corporate header
 */

import { HeaderCorporateProps } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants,
  megaMenuStyles,
  topBarStyles,
  searchStyles,
  mobileMenuStyles,
  containerWidths,
  buttonStyles,
  breadcrumbStyles,
  accessibilityStyles
} from './variants';

/**
 * Generate top bar HTML
 */
function generateTopBar(topBar: any, style: any): string {
  if (!topBar?.show) return '';

  return `
    <div class="${topBarStyles.container} ${style.topBarBg || ''}">
      <div class="${topBarStyles.wrapper}">
        <div class="${topBarStyles.content}">
          <div class="${topBarStyles.left}">
            ${topBar.contact ? `
              <div class="${topBarStyles.contact}">
                ${topBar.contact.phone ? `
                  <a href="tel:${topBar.contact.phone}" class="flex items-center hover:text-gray-900">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                    ${topBar.contact.phone}
                  </a>
                ` : ''}
                ${topBar.contact.email ? `
                  <a href="mailto:${topBar.contact.email}" class="flex items-center hover:text-gray-900">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    ${topBar.contact.email}
                  </a>
                ` : ''}
                ${topBar.contact.hours ? `
                  <span class="text-gray-500">${topBar.contact.hours}</span>
                ` : ''}
              </div>
            ` : ''}
            
            ${topBar.stockTicker ? `
              <div class="${topBarStyles.stockTicker}">
                <span class="font-semibold">${topBar.stockTicker.symbol}</span>
                <span class="text-gray-500">${topBar.stockTicker.exchange}</span>
                ${topBar.stockTicker.price ? `
                  <span>${topBar.stockTicker.price}</span>
                ` : ''}
                ${topBar.stockTicker.change ? `
                  <span class="${topBar.stockTicker.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}">
                    ${topBar.stockTicker.change}
                  </span>
                ` : ''}
              </div>
            ` : ''}
          </div>
          
          <div class="${topBarStyles.right}">
            ${topBar.quickLinks?.map((link: any) => `
              <a href="${link.url}" class="hover:text-gray-900">
                ${link.icon ? `<span class="mr-1">${link.icon}</span>` : ''}
                ${link.label}
              </a>
            `).join('') || ''}
            
            ${topBar.languages ? `
              <div class="${topBarStyles.languages}">
                <select class="bg-transparent focus:outline-none cursor-pointer">
                  ${topBar.languages.options.map((lang: any) => `
                    <option value="${lang.code}" ${lang.code === topBar.languages.current ? 'selected' : ''}>
                      ${lang.flag || ''} ${lang.label}
                    </option>
                  `).join('')}
                </select>
              </div>
            ` : ''}
            
            ${topBar.locations ? `
              <div class="${topBarStyles.locations}">
                <select class="bg-transparent focus:outline-none cursor-pointer">
                  ${topBar.locations.options.map((loc: any) => `
                    <option value="${loc.code}" ${loc.code === topBar.locations.current ? 'selected' : ''}>
                      ${loc.icon || ''} ${loc.label}
                    </option>
                  `).join('')}
                </select>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Generate logo HTML
 */
function generateLogo(logo: any, style: any): string {
  if (!logo) return '';

  return `
    <a href="${logo.url || '/'}" class="flex items-center">
      ${logo.type === 'image' && logo.image ? `
        <img 
          src="${logo.image.src}" 
          alt="${logo.image.alt || 'Logo'}"
          class="h-10 lg:h-12"
          ${logo.image.width ? `width="${logo.image.width}"` : ''}
          ${logo.image.height ? `height="${logo.image.height}"` : ''}
        >
      ` : logo.type === 'combined' && logo.image ? `
        <img 
          src="${logo.image.src}" 
          alt="${logo.image.alt}"
          class="h-10 lg:h-12 mr-3"
        >
        <div>
          <div class="${style.logo} text-xl">${logo.text || 'Corporation'}</div>
          ${logo.tagline ? `
            <div class="text-xs text-gray-500">${logo.tagline}</div>
          ` : ''}
        </div>
      ` : `
        <div>
          <span class="${style.logo} text-xl lg:text-2xl">
            ${logo.text || 'Corporation'}
            ${logo.showTrademark ? '<sup class="text-xs">®</sup>' : ''}
          </span>
          ${logo.tagline ? `
            <div class="text-xs text-gray-500 mt-0.5">${logo.tagline}</div>
          ` : ''}
        </div>
      `}
    </a>
  `;
}

/**
 * Generate mega menu HTML
 */
function generateMegaMenu(item: any, style: any, megaMenuWidth: string): string {
  if (!item.sections && !item.dropdown) return '';
  
  const menuStyle = megaMenuStyles[megaMenuWidth || 'contained'];

  return `
    <div class="${menuStyle.container} opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
      ${megaMenuWidth === 'full' ? `
        <div class="${menuStyle.inner}">
      ` : ''}
      <div class="${menuStyle.wrapper}">
        ${item.sections ? `
          <div class="${menuStyle.grid}">
            ${item.sections.map((section: any) => `
              <div class="${menuStyle.section}">
                <h3 class="${menuStyle.sectionTitle}">
                  ${section.icon ? `<span class="mr-2">${section.icon}</span>` : ''}
                  ${section.title}
                </h3>
                ${section.items.map((subItem: any) => `
                  <a href="${subItem.url}" class="${menuStyle.item} ${subItem.external ? 'flex items-center' : ''}">
                    ${subItem.icon ? `
                      <span class="inline-block w-5 h-5 mr-2">${subItem.icon}</span>
                    ` : ''}
                    <div>
                      <div class="font-medium">${subItem.label}</div>
                      ${subItem.description ? `
                        <div class="text-xs text-gray-500 mt-0.5">${subItem.description}</div>
                      ` : ''}
                    </div>
                    ${subItem.isNew ? `
                      <span class="ml-2 px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded">NEW</span>
                    ` : ''}
                    ${subItem.external ? `
                      <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                      </svg>
                    ` : ''}
                  </a>
                `).join('')}
              </div>
            `).join('')}
            
            ${item.featured ? `
              <div class="${menuStyle.featured}">
                ${item.featured.image ? `
                  <img src="${item.featured.image}" alt="${item.featured.title}" class="w-full h-32 object-cover rounded-lg mb-4">
                ` : ''}
                <h4 class="font-semibold text-gray-900 mb-2">${item.featured.title}</h4>
                <p class="text-sm text-gray-600 mb-3">${item.featured.description}</p>
                ${item.featured.link ? `
                  <a href="${item.featured.link.url}" class="text-sm text-blue-600 hover:text-blue-700 font-medium">
                    ${item.featured.link.text} →
                  </a>
                ` : ''}
              </div>
            ` : ''}
          </div>
        ` : `
          <div class="py-2">
            ${item.dropdown.map((dropItem: any) => `
              <a href="${dropItem.url}" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600">
                ${dropItem.icon ? `<span class="mr-2">${dropItem.icon}</span>` : ''}
                ${dropItem.label}
                ${dropItem.description ? `
                  <span class="block text-xs text-gray-500 mt-0.5">${dropItem.description}</span>
                ` : ''}
              </a>
            `).join('')}
          </div>
        `}
      </div>
      ${megaMenuWidth === 'full' ? '</div>' : ''}
    </div>
  `;
}

/**
 * Generate navigation HTML
 */
function generateNavigation(navigation: any[], style: any, megaMenuWidth: string): string {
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
          ${generateMegaMenu(item, style, megaMenuWidth)}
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
 * Generate utility navigation HTML
 */
function generateUtility(utility: any, style: any): string {
  if (!utility) return '';

  return `
    <div class="flex items-center space-x-4">
      ${utility.search?.show ? `
        <button id="search-button" class="${style.searchButton} ${searchStyles.button}">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </button>
      ` : ''}
      
      ${utility.portal ? `
        <a href="${utility.portal.url}" class="flex items-center text-sm text-gray-600 hover:text-gray-900">
          ${utility.portal.icon ? `<span class="mr-1">${utility.portal.icon}</span>` : ''}
          ${utility.portal.label}
        </a>
      ` : ''}
      
      ${utility.contact ? `
        <a href="${utility.contact.url}" class="${buttonStyles[utility.contact.style || 'solid']}">
          ${utility.contact.label}
        </a>
      ` : ''}
      
      ${utility.social?.length ? `
        <div class="flex items-center space-x-2">
          ${utility.social.map((social: any) => `
            <a href="${social.url}" class="text-gray-400 hover:text-gray-600">
              <span class="text-lg">${social.icon}</span>
            </a>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate breadcrumbs HTML
 */
function generateBreadcrumbs(breadcrumbs: any[], showBreadcrumbs: boolean): string {
  if (!showBreadcrumbs || !breadcrumbs?.length) return '';

  return `
    <div class="${breadcrumbStyles.container}">
      <div class="${breadcrumbStyles.wrapper}">
        <nav class="${breadcrumbStyles.list}" aria-label="Breadcrumb">
          ${breadcrumbs.map((crumb: any, index: number) => {
            const isLast = index === breadcrumbs.length - 1;
            return `
              ${index > 0 ? `<span class="${breadcrumbStyles.separator}">/</span>` : ''}
              ${crumb.url && !isLast ? `
                <a href="${crumb.url}" class="${breadcrumbStyles.item}">${crumb.label}</a>
              ` : `
                <span class="${breadcrumbStyles.current}">${crumb.label}</span>
              `}
            `;
          }).join('')}
        </nav>
      </div>
    </div>
  `;
}

/**
 * Generate search modal HTML
 */
function generateSearchModal(search: any): string {
  if (!search?.show) return '';

  return `
    <div id="search-modal" class="${searchStyles.modal} hidden">
      <div class="${searchStyles.container}">
        <div class="relative">
          <input 
            type="search" 
            placeholder="${search.placeholder || 'Search...'}"
            class="${searchStyles.input}"
            autofocus
          >
          <button id="close-search" class="absolute right-4 top-4 p-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div class="${searchStyles.results}">
          <!-- Search results will appear here -->
        </div>
        ${search.advanced ? `
          <div class="${searchStyles.advanced}">
            Advanced Search →
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generate mobile menu HTML
 */
function generateMobileMenu(props: any, style: any): string {
  const { navigation, mobileMenuStyle = 'slide' } = props;
  const menuStyle = mobileMenuStyles[mobileMenuStyle];

  return `
    <!-- Mobile Menu Button -->
    <button id="mobile-menu-button" class="p-2 ${style.mobileButton}">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
      </svg>
    </button>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="${menuStyle.container} ${mobileMenuStyle === 'slide' ? 'translate-x-full' : 'hidden'}">
      ${mobileMenuStyle === 'slide' ? `<div class="${menuStyle.overlay}"></div>` : ''}
      
      <div class="${menuStyle.header}">
        <span class="text-lg font-semibold">Menu</span>
        <button id="close-mobile-menu" class="p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
      
      <div class="${menuStyle.content}">
        ${navigation?.map((item: any) => {
          if (mobileMenuStyle === 'accordion' && (item.sections || item.dropdown)) {
            return `
              <div class="${menuStyle.item}">
                <button class="${menuStyle.itemButton}">
                  ${item.label}
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>
                <div class="${menuStyle.submenu} hidden">
                  ${(item.sections?.[0]?.items || item.dropdown || []).map((subItem: any) => `
                    <a href="${subItem.url}" class="block py-1 text-gray-600">
                      ${subItem.label}
                    </a>
                  `).join('')}
                </div>
              </div>
            `;
          }
          
          return `
            <a href="${item.url || '#'}" class="${mobileMenuStyle === 'fullscreen' ? menuStyle.navItem : 'block py-2 text-gray-700'}">
              ${item.label}
            </a>
          `;
        }).join('') || ''}
      </div>
    </div>
  `;
}

/**
 * Main template function
 */
export function headerCorporateTemplate(props: HeaderCorporateProps): string {
  const {
    logo = { text: 'Corporation', type: 'text' },
    navigation = [],
    topBar,
    utility,
    variant = 'default',
    style = 'traditional',
    theme = 'light',
    sticky = false,
    showMegaMenu = true,
    megaMenuWidth = 'contained',
    showBreadcrumbs = false,
    breadcrumbs,
    investorRelations,
    careers,
    sustainability,
    pressRoom,
    containerWidth = '7xl',
    mobileMenuStyle = 'slide',
    accessibility,
    analytics
  } = props;

  // Get variant configurations
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const themeConfig = themeVariants[theme];

  // Add special links to navigation if provided
  const enhancedNavigation = [...navigation];
  if (investorRelations) {
    enhancedNavigation.push({
      label: investorRelations.label,
      url: investorRelations.url
    });
  }
  if (careers) {
    enhancedNavigation.push({
      label: careers.label,
      url: careers.url,
      isNew: !!careers.badge
    });
  }

  return `
    <!-- Header Corporate Component -->
    ${accessibility?.skipToContent ? `
      <a href="#main-content" class="${accessibilityStyles.skipLink}">
        Skip to main content
      </a>
    ` : ''}
    
    <header class="${layoutConfig.container} ${themeConfig.background} ${sticky ? 'sticky top-0 z-40' : ''}" ${analytics?.trackNavigation ? 'data-track="navigation"' : ''}>
      ${generateTopBar(topBar, themeConfig)}
      
      <!-- Main Navigation Bar -->
      <div class="${layoutConfig.mainBar}">
        <div class="${containerWidths[containerWidth]} px-4 py-4">
          <div class="${layoutConfig.wrapper}">
            <!-- Logo -->
            <div class="${layoutConfig.logo}">
              ${generateLogo(logo, styleConfig)}
            </div>
            
            <!-- Navigation -->
            <nav class="${layoutConfig.navigation}">
              ${generateNavigation(enhancedNavigation, styleConfig, showMegaMenu ? megaMenuWidth : '')}
            </nav>
            
            <!-- Utility -->
            <div class="${layoutConfig.utility}">
              ${generateUtility(utility, styleConfig)}
            </div>
            
            <!-- Mobile Menu -->
            <div class="${layoutConfig.mobile}">
              ${generateMobileMenu(props, styleConfig)}
            </div>
          </div>
        </div>
      </div>
      
      ${generateBreadcrumbs(breadcrumbs || [], showBreadcrumbs)}
    </header>
    
    ${generateSearchModal(utility?.search)}

    <script>
      // Mobile menu toggle
      document.addEventListener('DOMContentLoaded', function() {
        const menuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        const closeButton = document.getElementById('close-mobile-menu');
        const overlay = mobileMenu?.querySelector('.fixed.inset-0');
        
        if (menuButton && mobileMenu) {
          menuButton.addEventListener('click', function() {
            const style = '${mobileMenuStyle}';
            if (style === 'slide') {
              mobileMenu.classList.remove('translate-x-full');
            } else {
              mobileMenu.classList.toggle('hidden');
            }
          });
        }
        
        if (closeButton && mobileMenu) {
          closeButton.addEventListener('click', function() {
            const style = '${mobileMenuStyle}';
            if (style === 'slide') {
              mobileMenu.classList.add('translate-x-full');
            } else {
              mobileMenu.classList.add('hidden');
            }
          });
        }
        
        if (overlay) {
          overlay.addEventListener('click', function() {
            mobileMenu.classList.add('translate-x-full');
          });
        }
        
        // Accordion menu
        if ('${mobileMenuStyle}' === 'accordion') {
          document.querySelectorAll('#mobile-menu .${mobileMenuStyles.accordion.itemButton}').forEach(button => {
            button.addEventListener('click', function() {
              const submenu = this.nextElementSibling;
              submenu.classList.toggle('hidden');
              this.querySelector('svg').classList.toggle('rotate-180');
            });
          });
        }
        
        // Search modal
        const searchButton = document.getElementById('search-button');
        const searchModal = document.getElementById('search-modal');
        const closeSearch = document.getElementById('close-search');
        
        if (searchButton && searchModal) {
          searchButton.addEventListener('click', function() {
            searchModal.classList.remove('hidden');
            searchModal.querySelector('input').focus();
          });
        }
        
        if (closeSearch && searchModal) {
          closeSearch.addEventListener('click', function() {
            searchModal.classList.add('hidden');
          });
        }
        
        // Close search on escape key
        document.addEventListener('keydown', function(e) {
          if (e.key === 'Escape' && searchModal && !searchModal.classList.contains('hidden')) {
            searchModal.classList.add('hidden');
          }
        });
        
        ${sticky ? `
          // Sticky header shadow
          window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 0) {
              header.classList.add('shadow-md');
            } else {
              header.classList.remove('shadow-md');
            }
          });
        ` : ''}
        
        ${analytics?.trackNavigation ? `
          // Track navigation clicks
          document.querySelectorAll('[data-track="navigation"] a').forEach(link => {
            link.addEventListener('click', function() {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'navigation_click', {
                  event_category: 'header_corporate',
                  event_label: this.textContent.trim(),
                  destination_url: this.href
                });
              }
            });
          });
        ` : ''}
      });
    </script>
  `;
}