/**
 * @fileoverview Header Magazine component template
 * Template generation for magazine and blog header
 */

import { HeaderMagazineProps } from './types';
import {
  layoutVariants,
  styleVariants,
  typographyStyles,
  categoryColors,
  searchStyles,
  mobileMenuStyles,
  newsletterStyles,
  breakingNewsStyles,
  socialIconStyles,
  megaMenuStyles,
  containerWidths
} from './variants';

/**
 * Generates HTML template for Header Magazine component
 */
export function headerMagazineTemplate(props: HeaderMagazineProps): string {
  const {
    logo,
    categories = [],
    navigation = [],
    search = {},
    trending = {},
    latest = {},
    social = [],
    newsletter = {},
    weather = {},
    dateDisplay = {},
    breakingNews = {},
    edition = {},
    userAccount = {},
    language = {},
    variant = 'modern',
    style = 'light',
    sticky = false,
    showTopBar = true,
    showCategories = true,
    megaMenu = false,
    containerWidth = 'boxed',
    mobileMenu = 'slide',
    advertisement = {},
    featuredContent = {},
    id,
    className = ''
  } = props;

  // Get variant styles
  const layout = layoutVariants[variant];
  const styles = styleVariants[style];
  const typography = typographyStyles[variant];
  const mobileStyles = mobileMenuStyles[mobileMenu];

  // Container classes
  const containerClasses = [
    sticky ? 'sticky top-0 z-50' : 'relative',
    styles.background,
    className
  ].filter(Boolean).join(' ');

  // Inner container classes
  const innerContainerClasses = containerWidths[containerWidth];

  // Generate sections
  const topBarSection = showTopBar ? renderTopBar({
    social,
    weather,
    dateDisplay,
    edition,
    userAccount,
    language,
    styles,
    layout
  }) : '';

  const breakingNewsSection = breakingNews.enabled ? renderBreakingNews(
    breakingNews,
    breakingNewsStyles,
    styles
  ) : '';

  const mainHeaderSection = renderMainHeader({
    logo,
    search,
    newsletter,
    advertisement,
    variant,
    styles,
    typography,
    layout,
    searchStyles
  });

  const navigationSection = renderNavigation({
    navigation,
    categories,
    megaMenu,
    styles,
    typography,
    layout,
    megaMenuStyles
  });

  const categoriesSection = showCategories && categories.length > 0 ? 
    renderCategories(categories, styles, typography, layout) : '';

  const trendingSection = trending.enabled ? 
    renderTrending(trending, styles) : '';

  const featuredSection = featuredContent?.enabled ? 
    renderFeaturedContent(featuredContent, styles) : '';

  const mobileMenuButton = renderMobileMenuButton(styles);
  const mobileMenuHTML = renderMobileMenu({
    mobileStyles,
    navigation,
    categories,
    social,
    userAccount,
    styles
  });

  return `
    <header id="${id || 'header-magazine'}" class="${containerClasses}">
      ${breakingNewsSection}
      <div class="${innerContainerClasses}">
        ${topBarSection}
        ${mainHeaderSection}
        ${navigationSection}
        ${categoriesSection}
        ${trendingSection}
        ${featuredSection}
      </div>
      <div class="lg:hidden flex items-center justify-between px-4 py-3 ${styles.border} border-b">
        ${renderMobileLogo(logo, styles)}
        ${mobileMenuButton}
      </div>
      ${mobileMenuHTML}
    </header>
  `;
}

/**
 * Renders top bar section
 */
function renderTopBar(config: any): string {
  const { social, weather, dateDisplay, edition, userAccount, language, styles, layout } = config;
  
  const leftItems = [];
  const rightItems = [];

  // Date display
  if (dateDisplay?.enabled) {
    const date = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    leftItems.push(`<span class="${styles.muted} text-sm">${date}</span>`);
  }

  // Edition info
  if (edition?.enabled) {
    leftItems.push(`<span class="${styles.muted} text-sm">${edition.text || 'Digital Edition'}</span>`);
  }

  // Weather widget
  if (weather?.enabled) {
    leftItems.push(`
      <div class="flex items-center space-x-2 ${styles.muted} text-sm">
        <span>${weather.icon || '☀️'}</span>
        <span>${weather.temperature || '72°F'}</span>
        <span>${weather.location || 'New York'}</span>
      </div>
    `);
  }

  // Language selector
  if (language?.enabled) {
    rightItems.push(`
      <select class="bg-transparent ${styles.text} text-sm focus:outline-none">
        ${language.options.map(lang => `
          <option value="${lang.code}" ${lang.code === language.current ? 'selected' : ''}>
            ${lang.label}
          </option>
        `).join('')}
      </select>
    `);
  }

  // User account
  if (userAccount?.enabled) {
    rightItems.push(`
      <div class="flex items-center space-x-3 text-sm">
        <a href="${userAccount.profileUrl || '/login'}" class="${styles.text} hover:${styles.accent}">
          ${userAccount.loginText || 'Sign In'}
        </a>
        <span class="${styles.muted}">|</span>
        <a href="${userAccount.subscribeUrl || '/subscribe'}" class="${styles.accent} font-medium">
          ${userAccount.signupText || 'Subscribe'}
        </a>
      </div>
    `);
  }

  // Social links
  if (social && social.length > 0) {
    rightItems.push(renderSocialLinks(social, 'small'));
  }

  return `
    <div class="${layout.topBar}">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-4">
          ${leftItems.join('')}
        </div>
        <div class="flex items-center space-x-4">
          ${rightItems.join('')}
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders breaking news ticker
 */
function renderBreakingNews(breakingNews: any, breakingNewsStyles: any, styles: any): string {
  return `
    <div class="${breakingNewsStyles.container} ${styles.breakingBg || breakingNewsStyles.background} py-2">
      <div class="flex items-center">
        <span class="${breakingNewsStyles.label}">
          ${breakingNews.label || 'BREAKING'}
        </span>
        <div class="flex-1 overflow-hidden ml-3">
          <div class="${breakingNewsStyles.ticker}">
            ${breakingNews.items.map((item: any, index: number) => `
              <span class="${breakingNewsStyles.item}">
                ${item.time ? `<span class="font-bold mr-2">${item.time}</span>` : ''}
                ${item.url ? `<a href="${item.url}" class="hover:underline">${item.text}</a>` : item.text}
                ${index < breakingNews.items.length - 1 ? ' • ' : ''}
              </span>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders main header section
 */
function renderMainHeader(config: any): string {
  const { logo, search, newsletter, advertisement, variant, styles, typography, layout, searchStyles } = config;
  
  const headerContent = [];

  // Search (for some variants)
  if (search?.enabled && (variant === 'classic' || variant === 'editorial')) {
    headerContent.push(`
      <div class="${searchStyles[variant]}">
        ${renderSearch(search, styles)}
      </div>
    `);
  }

  // Advertisement (top position)
  if (advertisement?.enabled && advertisement.position === 'top') {
    headerContent.push(`
      <div class="text-center mb-4">
        <a href="${advertisement.url || '#'}" class="inline-block">
          ${advertisement.content || '<img src="/ad-banner.jpg" alt="Advertisement" class="mx-auto" />'}
        </a>
      </div>
    `);
  }

  // Logo
  headerContent.push(`
    <div class="${layout.logoStyle}">
      ${renderLogo(logo, typography, styles)}
    </div>
  `);

  // Newsletter (for some variants)
  if (newsletter?.enabled && variant === 'classic') {
    headerContent.push(`
      <div class="mt-4 text-center">
        ${renderNewsletter(newsletter, newsletterStyles, styles)}
      </div>
    `);
  }

  return `
    <div class="${layout.mainHeader}">
      ${headerContent.join('')}
    </div>
  `;
}

/**
 * Renders logo
 */
function renderLogo(logo: any, typography: any, styles: any): string {
  const logoContent = [];

  if (logo.image) {
    logoContent.push(`
      <img src="${logo.image.src}" alt="${logo.image.alt}" 
        width="${logo.image.width || 200}" 
        height="${logo.image.height || 60}" 
        class="h-12 w-auto mx-auto"
      />
    `);
  }

  if (logo.text) {
    logoContent.push(`
      <h1 class="${typography.logo} ${styles.text}">
        <a href="${logo.url || '/'}">${logo.text}</a>
      </h1>
    `);
  }

  if (logo.tagline) {
    logoContent.push(`
      <p class="${typography.tagline}">${logo.tagline}</p>
    `);
  }

  return logoContent.join('');
}

/**
 * Renders navigation section
 */
function renderNavigation(config: any): string {
  const { navigation, categories, megaMenu, styles, typography, layout, megaMenuStyles } = config;
  
  const navItems = [];

  // Main navigation
  navigation.forEach((item: any) => {
    if (megaMenu && categories.find((cat: any) => cat.name === item.label)) {
      navItems.push(renderMegaMenuItem(item, categories, megaMenuStyles, styles));
    } else {
      navItems.push(`
        <a href="${item.url}" class="${typography.nav} ${styles.text} hover:${styles.accent} transition-colors">
          ${item.label}
          ${item.badge ? `<span class="ml-1 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">${item.badge}</span>` : ''}
        </a>
      `);
    }
  });

  return `
    <nav class="${layout.navigation}">
      <div class="${layout.navStyle}">
        ${navItems.join('')}
      </div>
    </nav>
  `;
}

/**
 * Renders mega menu item
 */
function renderMegaMenuItem(item: any, categories: any[], megaMenuStyles: any, styles: any): string {
  const category = categories.find(cat => cat.name === item.label);
  
  return `
    <div class="relative group">
      <a href="${item.url}" class="${styles.text} hover:${styles.accent} transition-colors">
        ${item.label}
      </a>
      ${category?.subcategories ? `
        <div class="${megaMenuStyles.container}">
          <div class="${megaMenuStyles.content}">
            <div class="${megaMenuStyles.grid}">
              ${category.subcategories.map(sub => `
                <div class="${megaMenuStyles.column}">
                  <a href="${sub.url}" class="${megaMenuStyles.link}">
                    ${sub.name}
                    ${sub.count ? `<span class="${styles.muted} text-xs">(${sub.count})</span>` : ''}
                  </a>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Renders categories bar
 */
function renderCategories(categories: any[], styles: any, typography: any, layout: any): string {
  return `
    <div class="${layout.categoriesBar}">
      <div class="flex items-center justify-start space-x-6 overflow-x-auto">
        ${categories.map(cat => {
          const colorClass = categoryColors[cat.name.toLowerCase()] || categoryColors.default;
          return `
            <a href="${cat.url}" class="${typography.category} ${cat.featured ? colorClass : styles.text} 
              ${cat.featured ? 'px-3 py-1 rounded' : ''} hover:${styles.accent} transition-colors whitespace-nowrap">
              ${cat.icon ? `<span class="mr-1">${cat.icon}</span>` : ''}
              ${cat.name}
              ${cat.count ? `<span class="${styles.muted} text-xs ml-1">(${cat.count})</span>` : ''}
            </a>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

/**
 * Renders search bar
 */
function renderSearch(search: any, styles: any): string {
  return `
    <div class="relative">
      <input 
        type="text" 
        placeholder="${search.placeholder || 'Search...'}"
        class="w-full px-4 py-2 pl-10 ${styles.searchBg} border ${styles.border} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${styles.muted}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
      </svg>
      ${search.popular && search.popular.length > 0 ? `
        <div class="absolute top-full left-0 right-0 mt-2 p-4 bg-white rounded-lg shadow-lg border ${styles.border} hidden group-focus-within:block">
          <p class="text-xs ${styles.muted} uppercase tracking-wider mb-2">Popular Searches</p>
          <div class="flex flex-wrap gap-2">
            ${search.popular.map(term => `
              <a href="/search?q=${encodeURIComponent(term)}" class="px-3 py-1 ${styles.categoryBg} rounded-full text-sm ${styles.text} hover:${styles.accent}">
                ${term}
              </a>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Renders newsletter signup
 */
function renderNewsletter(newsletter: any, newsletterStyles: any, styles: any): string {
  return `
    <div class="max-w-md mx-auto">
      ${newsletter.title ? `<h3 class="font-bold ${styles.text} mb-2">${newsletter.title}</h3>` : ''}
      ${newsletter.description ? `<p class="${styles.muted} text-sm mb-3">${newsletter.description}</p>` : ''}
      <form class="${newsletterStyles.container}">
        <input 
          type="email" 
          placeholder="${newsletter.placeholder || 'Enter your email'}"
          class="${newsletterStyles.input} ${styles.border}"
        />
        <button type="submit" class="${newsletterStyles.button}">
          ${newsletter.buttonText || 'Subscribe'}
        </button>
      </form>
      ${newsletter.subscriberCount ? `
        <p class="${styles.muted} text-xs mt-2">
          Join ${newsletter.subscriberCount} subscribers
        </p>
      ` : ''}
    </div>
  `;
}

/**
 * Renders trending section
 */
function renderTrending(trending: any, styles: any): string {
  return `
    <div class="py-3 border-t ${styles.border}">
      <div class="flex items-center space-x-4">
        <span class="font-bold ${styles.accent} uppercase text-sm">
          ${trending.title || 'Trending'}
        </span>
        <div class="flex-1 flex items-center space-x-4 overflow-x-auto">
          ${trending.articles.slice(0, 5).map((article: any, index: number) => `
            <a href="${article.url}" class="flex items-center space-x-2 whitespace-nowrap ${styles.text} hover:${styles.accent}">
              <span class="font-bold ${styles.muted}">${index + 1}</span>
              <span class="text-sm">${article.title}</span>
            </a>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders featured content section
 */
function renderFeaturedContent(featured: any, styles: any): string {
  return `
    <div class="py-4 border-t ${styles.border}">
      <div class="flex items-center justify-between ${styles.categoryBg} p-4 rounded-lg">
        <div class="flex-1">
          <span class="text-xs uppercase tracking-wider ${styles.accent} font-bold">
            ${featured.type || 'Featured'}
          </span>
          <h3 class="text-lg font-bold ${styles.text} mt-1">
            ${featured.title || 'Featured Content'}
          </h3>
          ${featured.description ? `
            <p class="${styles.muted} text-sm mt-1">${featured.description}</p>
          ` : ''}
        </div>
        ${featured.media ? `
          <img src="${featured.media}" alt="${featured.title}" class="w-24 h-16 object-cover rounded ml-4" />
        ` : ''}
        <a href="${featured.url || '#'}" class="ml-4 px-4 py-2 ${styles.accent} border ${styles.border} rounded hover:${styles.hover}">
          View
        </a>
      </div>
    </div>
  `;
}

/**
 * Renders social links
 */
function renderSocialLinks(social: any[], size: 'small' | 'large' = 'small'): string {
  const sizeClass = size === 'small' ? 'w-4 h-4' : 'w-5 h-5';
  
  return `
    <div class="flex items-center space-x-3">
      ${social.map(link => {
        const iconColor = socialIconStyles[link.platform.toLowerCase()] || socialIconStyles.default;
        return `
          <a href="${link.url}" class="${iconColor} hover:opacity-80 transition-opacity" title="${link.platform}">
            ${link.icon || renderSocialIcon(link.platform, sizeClass)}
            ${link.followers ? `<span class="text-xs ml-1">${link.followers}</span>` : ''}
          </a>
        `;
      }).join('')}
    </div>
  `;
}

/**
 * Renders social media icon
 */
function renderSocialIcon(platform: string, sizeClass: string): string {
  const icons: Record<string, string> = {
    facebook: `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    twitter: `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>`,
    instagram: `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/></svg>`,
    youtube: `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    default: `<svg class="${sizeClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>`
  };
  
  return icons[platform.toLowerCase()] || icons.default;
}

/**
 * Renders mobile logo
 */
function renderMobileLogo(logo: any, styles: any): string {
  if (logo.image) {
    return `
      <img src="${logo.image.src}" alt="${logo.image.alt}" class="h-8 w-auto" />
    `;
  }
  
  return `
    <span class="text-xl font-bold ${styles.text}">${logo.text || 'Magazine'}</span>
  `;
}

/**
 * Renders mobile menu button
 */
function renderMobileMenuButton(styles: any): string {
  return `
    <button class="${styles.text}" data-mobile-menu-toggle>
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </button>
  `;
}

/**
 * Renders mobile menu
 */
function renderMobileMenu(config: any): string {
  const { mobileStyles, navigation, categories, social, userAccount, styles } = config;
  
  return `
    <div class="${mobileStyles.container}" data-mobile-menu>
      <div class="${mobileStyles.overlay}"></div>
      <div class="${mobileStyles.content}">
        <button class="absolute top-4 right-4 ${styles.text}" data-mobile-menu-close>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        
        ${userAccount?.enabled ? `
          <div class="mb-6 pb-6 border-b ${styles.border}">
            <a href="${userAccount.profileUrl || '/login'}" class="block py-2 ${styles.text} font-medium">
              ${userAccount.loginText || 'Sign In'}
            </a>
            <a href="${userAccount.subscribeUrl || '/subscribe'}" class="${styles.accent} font-medium">
              ${userAccount.signupText || 'Subscribe'}
            </a>
          </div>
        ` : ''}
        
        <nav class="space-y-3">
          ${navigation.map((item: any) => `
            <a href="${item.url}" class="block py-2 ${styles.text} hover:${styles.accent}">
              ${item.label}
              ${item.badge ? `<span class="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">${item.badge}</span>` : ''}
            </a>
          `).join('')}
        </nav>
        
        ${categories.length > 0 ? `
          <div class="mt-6 pt-6 border-t ${styles.border}">
            <h3 class="font-bold ${styles.text} mb-3">Categories</h3>
            <div class="space-y-2">
              ${categories.map((cat: any) => `
                <a href="${cat.url}" class="block py-1 ${styles.muted} hover:${styles.accent}">
                  ${cat.icon ? `<span class="mr-2">${cat.icon}</span>` : ''}
                  ${cat.name}
                  ${cat.count ? `<span class="ml-2">(${cat.count})</span>` : ''}
                </a>
              `).join('')}
            </div>
          </div>
        ` : ''}
        
        ${social.length > 0 ? `
          <div class="mt-6 pt-6 border-t ${styles.border}">
            <h3 class="font-bold ${styles.text} mb-3">Follow Us</h3>
            ${renderSocialLinks(social, 'large')}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}