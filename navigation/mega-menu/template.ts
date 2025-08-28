/**
 * @fileoverview Mega Menu Navigation component HTML template generator
 */

import { MegaMenuProps, MenuItem, MegaMenuContent } from './types';
import { 
  navigationVariantStyles,
  menuItemStyles,
  dropdownStyles,
  mobileMenuStyles,
  badgeStyles,
  themeConfigs,
  navigationIcons
} from './variants';

/**
 * Generate badge HTML
 */
function generateBadge(badge: any): string {
  if (!badge) return '';
  
  const badgeClass = badgeStyles[badge.style || 'default'];
  return `<span class="${badgeClass} ml-2">${badge.text}</span>`;
}

/**
 * Generate mega menu column
 */
function generateMegaMenuColumn(column: any, theme: any): string {
  return `
    <div class="flex-1 px-4">
      ${column.title ? `
        <h3 class="font-semibold ${theme.text} mb-3 flex items-center gap-2">
          ${column.icon || ''}
          ${column.title}
        </h3>
      ` : ''}
      <ul class="space-y-2">
        ${column.items.map((item: any) => `
          <li>
            <a href="${item.url}" class="group flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              ${item.icon || item.image ? `
                <div class="flex-shrink-0">
                  ${item.image ? `
                    <img src="${item.image}" alt="${item.label}" class="w-10 h-10 rounded-lg object-cover" />
                  ` : `
                    <span class="text-xl">${item.icon}</span>
                  `}
                </div>
              ` : ''}
              <div class="flex-1">
                <div class="flex items-center gap-2">
                  <span class="${theme.text} group-hover:text-primary transition-colors">
                    ${item.label}
                  </span>
                  ${item.badge ? `<span class="${badgeStyles.default} text-xs">${item.badge}</span>` : ''}
                  ${item.isNew ? `<span class="${badgeStyles.new} text-xs">NEW</span>` : ''}
                  ${item.isPopular ? `<span class="${badgeStyles.hot} text-xs">HOT</span>` : ''}
                </div>
                ${item.description ? `
                  <p class="text-sm ${theme.muted} mt-0.5">${item.description}</p>
                ` : ''}
                ${item.tags?.length ? `
                  <div class="flex flex-wrap gap-1 mt-1">
                    ${item.tags.map((tag: string) => `
                      <span class="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded">${tag}</span>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            </a>
          </li>
        `).join('')}
      </ul>
    </div>
  `;
}

/**
 * Generate mega menu content
 */
function generateMegaMenuContent(content: MegaMenuContent, theme: any): string {
  if (!content) return '';
  
  const width = content.width === 'full' ? 'w-full' : content.width === 'container' ? 'max-w-7xl' : 'w-auto';
  
  return `
    <div class="${width} ${dropdownStyles.default} p-6">
      ${content.type === 'custom' && content.customHtml ? content.customHtml : ''}
      
      ${content.type === 'columns' && content.columns ? `
        <div class="flex gap-6">
          ${content.columns.map(col => generateMegaMenuColumn(col, theme)).join('')}
        </div>
      ` : ''}
      
      ${content.type === 'grid' && content.columns ? `
        <div class="grid grid-cols-${content.columns.length} gap-6">
          ${content.columns.map(col => generateMegaMenuColumn(col, theme)).join('')}
        </div>
      ` : ''}
      
      ${content.type === 'featured' && content.featured ? `
        <div class="flex gap-8">
          <div class="flex-1">
            ${content.columns ? content.columns.map(col => generateMegaMenuColumn(col, theme)).join('') : ''}
          </div>
          <div class="w-80 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-6">
            ${content.featured.image ? `
              <img src="${content.featured.image}" alt="${content.featured.title}" class="w-full h-40 object-cover rounded-lg mb-4" />
            ` : ''}
            <h3 class="font-bold text-lg ${theme.text} mb-2">${content.featured.title || ''}</h3>
            <p class="text-sm ${theme.muted} mb-4">${content.featured.description || ''}</p>
            ${content.featured.cta ? `
              <a href="${content.featured.link}" class="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                ${content.featured.cta}
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </a>
            ` : ''}
          </div>
        </div>
      ` : ''}
      
      ${content.type === 'mixed' ? `
        <div class="space-y-6">
          ${content.columns ? `
            <div class="grid grid-cols-${Math.min(content.columns.length, 3)} gap-6">
              ${content.columns.map(col => generateMegaMenuColumn(col, theme)).join('')}
            </div>
          ` : ''}
          ${content.featured ? `
            <div class="border-t pt-6">
              <div class="flex items-center gap-4">
                ${content.featured.image ? `
                  <img src="${content.featured.image}" alt="" class="w-16 h-16 rounded-lg object-cover" />
                ` : ''}
                <div class="flex-1">
                  <h4 class="font-semibold ${theme.text}">${content.featured.title || ''}</h4>
                  <p class="text-sm ${theme.muted}">${content.featured.description || ''}</p>
                </div>
                ${content.featured.cta ? `
                  <a href="${content.featured.link}" class="text-primary hover:underline text-sm font-medium">
                    ${content.featured.cta} →
                  </a>
                ` : ''}
              </div>
            </div>
          ` : ''}
        </div>
      ` : ''}
      
      ${content.footer ? `
        <div class="border-t mt-6 pt-4 flex items-center justify-between">
          <span class="text-sm ${theme.muted}">${content.footer.text || ''}</span>
          ${content.footer.links ? `
            <div class="flex gap-4">
              ${content.footer.links.map(link => `
                <a href="${link.url}" class="text-sm ${theme.muted} hover:text-primary transition-colors">
                  ${link.label}
                </a>
              `).join('')}
            </div>
          ` : ''}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate menu item
 */
function generateMenuItem(item: MenuItem, style: any, theme: any, level: number = 0): string {
  const hasDropdown = item.items && item.items.length > 0;
  const hasMegaMenu = item.megaMenu;
  const itemClass = menuItemStyles[style.hoverEffect || 'default'];
  
  return `
    <li class="relative group ${item.disabled ? 'opacity-50 pointer-events-none' : ''}">
      <a href="${item.url || '#'}" 
         class="${itemClass} flex items-center gap-2 ${item.active ? 'text-primary' : ''}"
         ${hasDropdown || hasMegaMenu ? 'data-dropdown-trigger' : ''}>
        ${item.icon ? `<span>${item.icon}</span>` : ''}
        <span>${item.label}</span>
        ${generateBadge(item.badge)}
        ${hasDropdown || hasMegaMenu ? navigationIcons.chevronDown : ''}
      </a>
      
      ${hasDropdown && !hasMegaMenu ? `
        <ul class="absolute top-full left-0 mt-2 w-48 ${dropdownStyles.default} py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
          ${item.items.map(subItem => `
            <li>
              <a href="${subItem.url || '#'}" class="block px-4 py-2 text-sm ${theme.text} hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                ${subItem.icon ? `<span class="mr-2">${subItem.icon}</span>` : ''}
                ${subItem.label}
                ${generateBadge(subItem.badge)}
              </a>
            </li>
          `).join('')}
        </ul>
      ` : ''}
      
      ${hasMegaMenu ? `
        <div class="absolute top-full left-0 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
          ${generateMegaMenuContent(item.megaMenu, theme)}
        </div>
      ` : ''}
    </li>
  `;
}

/**
 * Generate search bar
 */
function generateSearchBar(search: any, theme: any): string {
  if (!search?.enabled) return '';
  
  const searchType = search.type || 'inline';
  
  if (searchType === 'inline') {
    return `
      <div class="relative">
        <input
          type="search"
          placeholder="${search.placeholder || 'Search...'}"
          class="pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <div class="absolute left-3 top-1/2 -translate-y-1/2 ${theme.muted}">
          ${navigationIcons.search}
        </div>
      </div>
    `;
  }
  
  return `
    <button class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" data-search-trigger>
      ${navigationIcons.search}
    </button>
  `;
}

/**
 * Generate user menu
 */
function generateUserMenu(userMenu: any, theme: any): string {
  if (!userMenu?.enabled) return '';
  
  const { user, items, showNotifications, notificationCount, loginUrl, signupUrl } = userMenu;
  
  if (!user) {
    return `
      <div class="flex items-center gap-2">
        ${loginUrl ? `
          <a href="${loginUrl}" class="px-4 py-2 text-sm ${theme.text} hover:text-primary transition-colors">
            Sign In
          </a>
        ` : ''}
        ${signupUrl ? `
          <a href="${signupUrl}" class="px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary/90 transition-colors">
            Sign Up
          </a>
        ` : ''}
      </div>
    `;
  }
  
  return `
    <div class="flex items-center gap-4">
      ${showNotifications ? `
        <button class="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          ${navigationIcons.notification}
          ${notificationCount ? `
            <span class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              ${notificationCount}
            </span>
          ` : ''}
        </button>
      ` : ''}
      
      <div class="relative group">
        <button class="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          ${user.avatar ? `
            <img src="${user.avatar}" alt="${user.name}" class="w-8 h-8 rounded-full" />
          ` : `
            <div class="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
              ${user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
          `}
          ${navigationIcons.chevronDown}
        </button>
        
        <div class="absolute top-full right-0 mt-2 w-64 ${dropdownStyles.default} p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
          <div class="flex items-center gap-3 pb-3 mb-3 border-b">
            ${user.avatar ? `
              <img src="${user.avatar}" alt="${user.name}" class="w-10 h-10 rounded-full" />
            ` : ''}
            <div>
              <div class="font-semibold ${theme.text}">${user.name || 'User'}</div>
              <div class="text-sm ${theme.muted}">${user.email || ''}</div>
            </div>
          </div>
          
          ${items?.length ? `
            <ul class="space-y-1">
              ${items.map(item => `
                <li>
                  <a href="${item.url || '#'}" class="flex items-center gap-2 px-3 py-2 text-sm ${theme.text} hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    ${item.icon || ''}
                    ${item.label}
                  </a>
                </li>
              `).join('')}
            </ul>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

/**
 * Generate mobile menu
 */
function generateMobileMenu(items: MenuItem[], props: MegaMenuProps, theme: any): string {
  const mobileType = props.layout?.mobileType || 'drawer';
  const mobileClass = mobileMenuStyles[mobileType];
  
  return `
    <div class="${mobileClass} ${mobileType === 'drawer' ? '-translate-x-full' : 'scale-0'}" data-mobile-menu>
      <div class="p-4">
        <div class="flex items-center justify-between mb-6">
          ${props.brand?.logo ? `
            <img src="${props.brand.logo}" alt="${props.brand.text}" class="h-8" />
          ` : props.brand?.text ? `
            <span class="font-bold text-xl">${props.brand.text}</span>
          ` : ''}
          <button class="p-2" data-mobile-close>
            ${navigationIcons.close}
          </button>
        </div>
        
        <nav>
          <ul class="space-y-2">
            ${items.map(item => `
              <li>
                <a href="${item.url || '#'}" class="flex items-center justify-between px-4 py-3 ${theme.text} hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  <span class="flex items-center gap-2">
                    ${item.icon || ''}
                    ${item.label}
                  </span>
                  ${item.items || item.megaMenu ? navigationIcons.chevronDown : ''}
                </a>
                ${item.items ? `
                  <ul class="ml-4 mt-2 space-y-1">
                    ${item.items.map(subItem => `
                      <li>
                        <a href="${subItem.url || '#'}" class="block px-4 py-2 text-sm ${theme.muted} hover:text-primary transition-colors">
                          ${subItem.label}
                        </a>
                      </li>
                    `).join('')}
                  </ul>
                ` : ''}
              </li>
            `).join('')}
          </ul>
        </nav>
        
        ${props.search?.enabled ? `
          <div class="mt-6 pt-6 border-t">
            <input
              type="search"
              placeholder="${props.search.placeholder || 'Search...'}"
              class="w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg"
            />
          </div>
        ` : ''}
      </div>
    </div>
    
    ${mobileType === 'drawer' && props.mobile?.overlay !== false ? `
      <div class="fixed inset-0 bg-black/50 opacity-0 invisible transition-opacity z-40" data-mobile-overlay></div>
    ` : ''}
  `;
}

/**
 * Generate HTML template for Mega Menu Navigation component
 */
export const megaMenuTemplate = (props: MegaMenuProps): string => {
  const {
    items,
    brand,
    layout = { type: 'horizontal' },
    style = { variant: 'solid' },
    search,
    userMenu,
    cta,
    mobile = { showHamburger: true },
    animation = { enabled: true },
    showLanguageSelector,
    languages,
    showThemeToggle,
    currentTheme = 'light',
    announcement,
    containerClassName = '',
    navigationId = 'main-navigation',
    className = ''
  } = props;
  
  // Get theme configuration
  const theme = themeConfigs[style.colorScheme || 'light'];
  
  // Get navigation variant style
  const variantClass = navigationVariantStyles[style.variant || 'solid'];
  
  // Height classes
  const heightClasses = {
    sm: 'h-14',
    md: 'h-16',
    lg: 'h-20',
    xl: 'h-24',
    auto: 'h-auto py-4'
  };
  const heightClass = heightClasses[style.height || 'md'];
  
  // Shadow classes
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl'
  };
  const shadowClass = shadowClasses[style.shadow || 'sm'];
  
  // Build container classes
  const containerClasses = [
    variantClass,
    heightClass,
    shadowClass,
    layout.sticky ? 'sticky top-0 z-40' : '',
    layout.transparent ? 'bg-transparent' : '',
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  return `
    <!-- Mega Menu Navigation -->
    <header id="${navigationId}"
            class="${containerClasses}"
            data-nexite-component="mega-menu"
            data-nexite-layout="${layout.type}"
            data-nexite-version="1.0.0"
            role="navigation"
            aria-label="Main navigation">
      
      ${announcement ? `
        <div class="bg-${announcement.style === 'error' ? 'red' : announcement.style === 'warning' ? 'yellow' : announcement.style === 'success' ? 'green' : 'blue'}-500 text-white text-sm py-2 px-4 text-center">
          ${announcement.link ? `
            <a href="${announcement.link}" class="hover:underline">
              ${announcement.text}
            </a>
          ` : announcement.text}
          ${announcement.dismissible ? `
            <button class="ml-4" data-dismiss-announcement>×</button>
          ` : ''}
        </div>
      ` : ''}
      
      <div class="${layout.fullWidth ? 'w-full' : 'max-w-7xl mx-auto'} px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-full">
          <!-- Mobile Menu Button -->
          ${mobile.showHamburger ? `
            <button class="lg:hidden p-2" data-mobile-trigger>
              ${navigationIcons.menu}
            </button>
          ` : ''}
          
          <!-- Brand/Logo -->
          ${brand ? `
            <a href="${brand.url || '/'}" class="flex items-center gap-2">
              ${brand.logo ? `
                <img src="${brand.logo}" alt="${brand.text}" class="h-${brand.height || 8}" />
              ` : ''}
              ${brand.text ? `
                <span class="font-bold text-xl ${theme.text}">${brand.text}</span>
              ` : ''}
            </a>
          ` : ''}
          
          <!-- Main Navigation -->
          <nav class="hidden lg:flex items-center ${layout.alignment === 'center' ? 'mx-auto' : ''} ${layout.alignment === 'right' ? 'ml-auto' : ''}">
            <ul class="flex items-center ${layout.type === 'vertical' ? 'flex-col' : ''} gap-1">
              ${items.map(item => generateMenuItem(item, style, theme, 0)).join('')}
            </ul>
          </nav>
          
          <!-- Right Section -->
          <div class="flex items-center gap-4">
            ${generateSearchBar(search, theme)}
            
            ${showLanguageSelector && languages ? `
              <div class="relative group">
                <button class="flex items-center gap-2 px-3 py-1.5 text-sm ${theme.text} hover:text-primary transition-colors">
                  ${languages.options.find(l => l.code === languages.current)?.flag || ''}
                  ${languages.current.toUpperCase()}
                  ${navigationIcons.chevronDown}
                </button>
                <div class="absolute top-full right-0 mt-2 ${dropdownStyles.default} py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  ${languages.options.map(lang => `
                    <button class="flex items-center gap-2 w-full px-4 py-2 text-sm ${theme.text} hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
                            data-language="${lang.code}">
                      ${lang.flag || ''}
                      ${lang.label}
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}
            
            ${showThemeToggle ? `
              <button class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" data-theme-toggle>
                ${currentTheme === 'dark' ? navigationIcons.sun : navigationIcons.moon}
              </button>
            ` : ''}
            
            ${generateUserMenu(userMenu, theme)}
            
            ${cta?.primary ? `
              <a href="${cta.primary.url}" class="hidden sm:inline-flex items-center gap-2 px-4 py-2 ${
                cta.primary.style === 'gradient' ? 'bg-gradient-to-r from-primary to-secondary text-white' :
                cta.primary.style === 'outline' ? 'border-2 border-primary text-primary hover:bg-primary hover:text-white' :
                'bg-primary text-white hover:bg-primary/90'
              } rounded-lg font-medium transition-all">
                ${cta.primary.icon || ''}
                ${cta.primary.text}
              </a>
            ` : ''}
          </div>
        </div>
      </div>
      
      <!-- Mobile Menu -->
      ${generateMobileMenu(items, props, theme)}
    </header>
    
    <!-- Styles -->
    <style>
      /* Menu animations */
      ${animation?.menuAnimation === 'fade' ? `
        [data-dropdown-trigger] + * {
          transition: opacity 0.2s, visibility 0.2s;
        }
      ` : ''}
      
      ${animation?.menuAnimation === 'slide' ? `
        [data-dropdown-trigger] + * {
          transition: opacity 0.3s, visibility 0.3s, transform 0.3s;
          transform: translateY(-10px);
        }
        .group:hover [data-dropdown-trigger] + * {
          transform: translateY(0);
        }
      ` : ''}
      
      ${animation?.menuAnimation === 'scale' ? `
        [data-dropdown-trigger] + * {
          transition: opacity 0.2s, visibility 0.2s, transform 0.2s;
          transform: scale(0.95);
        }
        .group:hover [data-dropdown-trigger] + * {
          transform: scale(1);
        }
      ` : ''}
      
      /* Active indicators */
      ${style.activeIndicator === 'underline' ? `
        nav a.active::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 2px;
          background: currentColor;
        }
      ` : ''}
      
      /* Mobile menu animations */
      [data-mobile-menu] {
        transition: transform 0.3s ease-in-out;
      }
      
      [data-mobile-menu].open {
        transform: translateX(0) !important;
      }
      
      [data-mobile-overlay] {
        transition: opacity 0.3s, visibility 0.3s;
      }
      
      [data-mobile-overlay].open {
        opacity: 1 !important;
        visibility: visible !important;
      }
      
      /* Responsive adjustments */
      @media (max-width: 1024px) {
        .group:hover [data-dropdown-trigger] + * {
          opacity: 0 !important;
          visibility: hidden !important;
        }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        header {
          border: 2px solid currentColor;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        * {
          animation: none !important;
          transition: none !important;
        }
      }
    </style>
    
    <!-- Scripts -->
    <script>
      (function() {
        const nav = document.getElementById('${navigationId}');
        const mobileMenu = nav.querySelector('[data-mobile-menu]');
        const mobileOverlay = nav.querySelector('[data-mobile-overlay]');
        const mobileTrigger = nav.querySelector('[data-mobile-trigger]');
        const mobileClose = nav.querySelector('[data-mobile-close]');
        
        // Mobile menu toggle
        if (mobileTrigger) {
          mobileTrigger.addEventListener('click', () => {
            mobileMenu?.classList.toggle('open');
            mobileOverlay?.classList.toggle('open');
          });
        }
        
        if (mobileClose) {
          mobileClose.addEventListener('click', () => {
            mobileMenu?.classList.remove('open');
            mobileOverlay?.classList.remove('open');
          });
        }
        
        if (mobileOverlay) {
          mobileOverlay.addEventListener('click', () => {
            mobileMenu?.classList.remove('open');
            mobileOverlay.classList.remove('open');
          });
        }
        
        // Dropdown keyboard navigation
        nav.querySelectorAll('[data-dropdown-trigger]').forEach(trigger => {
          trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              const dropdown = trigger.nextElementSibling;
              if (dropdown) {
                dropdown.classList.toggle('opacity-0');
                dropdown.classList.toggle('invisible');
              }
            }
          });
        });
        
        // Theme toggle
        const themeToggle = nav.querySelector('[data-theme-toggle]');
        if (themeToggle) {
          themeToggle.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
          });
        }
        
        // Language selector
        nav.querySelectorAll('[data-language]').forEach(lang => {
          lang.addEventListener('click', () => {
            console.log('Language changed to:', lang.dataset.language);
          });
        });
        
        // Sticky header scroll effect
        ${layout.sticky && animation?.scrollAnimation ? `
          let lastScroll = 0;
          window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
              nav.classList.add('shadow-lg');
              if (currentScroll > lastScroll) {
                nav.style.transform = 'translateY(-100%)';
              } else {
                nav.style.transform = 'translateY(0)';
              }
            } else {
              nav.classList.remove('shadow-lg');
            }
            
            lastScroll = currentScroll;
          });
        ` : ''}
      })();
    </script>
  `.trim();
};