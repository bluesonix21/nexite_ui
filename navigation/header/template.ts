/**
 * @fileoverview Header component template functions
 * Professional header templates with responsive navigation and mega menu support
 */

import { HeaderProps, NavItem, NavSection, LogoConfig, HeaderCTA, SocialLink } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants, 
  spacingVariants,
  logoVariants,
  mobileMenuVariants,
  navItemStates,
  ctaVariants
} from './variants';

/**
 * Generates Lucide icon SVG
 */
function generateIcon(iconName: string, className: string = 'w-5 h-5'): string {
  const icons: Record<string, string> = {
    'menu': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    'x': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    'chevron-down': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>`,
    'search': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`,
    'user': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`,
    'shopping-bag': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 7a2 2 0 01-2 2H8a2 2 0 01-2-2L5 9z"/></svg>`,
    'globe': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>`,
    'external-link': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`,
    'bell': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>`,
    'star': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>`,
    'heart': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`,
    'home': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`,
    'settings': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`
  };
  
  return icons[iconName] || icons['star'];
}

/**
 * Generates social media icon SVG
 */
function generateSocialIcon(platform: string, className: string = 'w-5 h-5'): string {
  const icons: Record<string, string> = {
    'facebook': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    'twitter': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>`,
    'instagram': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-2.508 0-4.54-2.032-4.54-4.54s2.032-4.54 4.54-4.54 4.54 2.032 4.54 4.54-2.032 4.54-4.54 4.54zm7.519 0c-2.508 0-4.54-2.032-4.54-4.54s2.032-4.54 4.54-4.54 4.54 2.032 4.54 4.54-2.032 4.54-4.54 4.54z"/></svg>`,
    'linkedin': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    'youtube': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    'github': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
    'discord': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/></svg>`,
    'tiktok': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>`
  };
  
  return icons[platform] || icons['star'];
}

/**
 * Generates logo HTML based on configuration
 */
function generateLogo(logo: LogoConfig, variant: string, style: string): string {
  if (!logo) return '';
  
  const logoClasses = logoVariants[logo.className as keyof typeof logoVariants] || logoVariants.md;
  const styleConfig = styleVariants[style as keyof typeof styleVariants];
  
  let logoContent = '';
  
  switch (logo.type) {
    case 'text':
      logoContent = `<span class="${styleConfig.logo} ${logo.className || ''}">${logo.text || 'Brand'}</span>`;
      break;
    case 'image':
      logoContent = `<img src="${logo.src}" alt="${logo.alt || 'Logo'}" class="${logoClasses} ${logo.className || ''}" ${logo.width ? `width="${logo.width}"` : ''} ${logo.height ? `height="${logo.height}"` : ''}>`;
      break;
    case 'svg':
      logoContent = logo.svg || '';
      break;
    default:
      logoContent = `<span class="${styleConfig.logo}">Brand</span>`;
  }
  
  return logo.href ? 
    `<a href="${logo.href}" class="flex items-center">${logoContent}</a>` : 
    `<div class="flex items-center">${logoContent}</div>`;
}

/**
 * Generates navigation item HTML
 */
function generateNavItem(item: NavItem, style: string, activeItem?: string): string {
  const styleConfig = styleVariants[style as keyof typeof styleVariants];
  const isActive = activeItem === item.id;
  const hasChildren = item.children && item.children.length > 0;
  
  let itemClasses = styleConfig.navItem;
  if (isActive) itemClasses += ' ' + navItemStates.active;
  if (item.disabled) itemClasses += ' ' + navItemStates.disabled;
  if (item.featured) itemClasses = navItemStates.featured;
  
  let itemContent = `
    <span class="flex items-center space-x-2">
      ${item.icon ? generateIcon(item.icon, 'w-4 h-4') : ''}
      <span>${item.label}</span>
      ${item.badge ? `<span class="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">${item.badge}</span>` : ''}
      ${hasChildren ? generateIcon('chevron-down', 'w-4 h-4 ml-1') : ''}
      ${item.external ? generateIcon('external-link', 'w-3 h-3 ml-1') : ''}
    </span>
  `;
  
  if (item.href) {
    return `
      <a href="${item.href}" 
         class="${itemClasses}"
         ${item.target ? `target="${item.target}"` : ''}
         ${item.onClick ? `onclick="${item.onClick}"` : ''}>
        ${itemContent}
      </a>
    `;
  } else {
    return `
      <button class="${itemClasses}" ${item.onClick ? `onclick="${item.onClick}"` : ''}>
        ${itemContent}
      </button>
    `;
  }
}

/**
 * Generates main navigation HTML
 */
function generateNavigation(nav: NavItem[], style: string, activeItem?: string): string {
  if (!nav || nav.length === 0) return '';
  
  return nav.map(item => generateNavItem(item, style, activeItem)).join('');
}

/**
 * Generates mega menu section HTML
 */
function generateMegaMenuSection(section: NavSection, style: string): string {
  const styleConfig = styleVariants[style as keyof typeof styleVariants];
  
  return `
    <div class="p-6 ${section.featured ? 'bg-accent/5' : ''}">
      <div class="flex items-center space-x-3 mb-4">
        ${section.icon ? generateIcon(section.icon, 'w-5 h-5 text-primary') : ''}
        <h3 class="font-semibold text-foreground">${section.title}</h3>
      </div>
      ${section.description ? `<p class="text-sm text-muted-foreground mb-4">${section.description}</p>` : ''}
      <div class="space-y-2">
        ${section.items.map(item => `
          <a href="${item.href || '#'}" class="block p-2 rounded hover:bg-accent/50 transition-colors group">
            <div class="flex items-center space-x-3">
              ${item.icon ? generateIcon(item.icon, 'w-4 h-4 text-muted-foreground group-hover:text-primary') : ''}
              <div>
                <div class="font-medium text-foreground group-hover:text-primary">${item.label}</div>
                ${item.description ? `<div class="text-sm text-muted-foreground">${item.description}</div>` : ''}
              </div>
            </div>
          </a>
        `).join('')}
      </div>
      ${section.image ? `<img src="${section.image}" alt="${section.title}" class="w-full h-32 object-cover rounded mt-4">` : ''}
    </div>
  `;
}

/**
 * Generates CTA buttons HTML
 */
function generateCTAButtons(cta: HeaderCTA[], style: string): string {
  if (!cta || cta.length === 0) return '';
  
  return cta.map(button => {
    const buttonVariant = ctaVariants[button.variant as keyof typeof ctaVariants] || ctaVariants.primary;
    const sizeClasses = button.size === 'sm' ? 'px-3 py-1.5 text-sm' : 
                       button.size === 'lg' ? 'px-6 py-3 text-lg' : 'px-4 py-2';
    
    let buttonContent = `
      <span class="flex items-center space-x-2">
        ${button.icon && button.iconPosition === 'left' ? generateIcon(button.icon, 'w-4 h-4') : ''}
        <span>${button.text}</span>
        ${button.icon && button.iconPosition === 'right' ? generateIcon(button.icon, 'w-4 h-4') : ''}
        ${button.external ? generateIcon('external-link', 'w-3 h-3 ml-1') : ''}
      </span>
    `;
    
    if (button.href) {
      return `
        <a href="${button.href}" 
           class="${buttonVariant} ${sizeClasses} rounded-lg font-medium transition-all duration-200 ${button.className || ''}"
           ${button.onClick ? `onclick="${button.onClick}"` : ''}>
          ${buttonContent}
        </a>
      `;
    } else {
      return `
        <button class="${buttonVariant} ${sizeClasses} rounded-lg font-medium transition-all duration-200 ${button.className || ''}"
                ${button.onClick ? `onclick="${button.onClick}"` : ''}>
          ${buttonContent}
        </button>
      `;
    }
  }).join('');
}

/**
 * Generates social links HTML
 */
function generateSocialLinks(social: SocialLink[]): string {
  if (!social || social.length === 0) return '';
  
  return `
    <div class="flex items-center space-x-4">
      ${social.map(link => `
        <a href="${link.href}" 
           class="text-muted-foreground hover:text-foreground transition-colors"
           title="${link.label || link.platform}"
           target="_blank"
           rel="noopener noreferrer">
          ${generateSocialIcon(link.platform, 'w-5 h-5')}
          ${link.showLabel ? `<span class="ml-2 text-sm">${link.label || link.platform}</span>` : ''}
        </a>
      `).join('')}
    </div>
  `;
}

/**
 * Generates search input HTML
 */
function generateSearchInput(search: HeaderProps['search']): string {
  if (!search?.enabled) return '';
  
  return `
    <div class="relative">
      <form action="${search.action || '/search'}" method="get" class="relative">
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          ${generateIcon('search', 'w-4 h-4 text-muted-foreground')}
        </div>
        <input type="search" 
               name="${search.name || 'q'}"
               placeholder="${search.placeholder || 'Search...'}"
               class="block w-full pl-10 pr-3 py-2 border border-input bg-background rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
      </form>
      ${search.suggestions ? `
        <div class="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-lg shadow-lg z-50 hidden">
          ${search.popularSearches ? `
            <div class="p-4">
              <h4 class="text-sm font-medium text-foreground mb-2">Popular searches</h4>
              <div class="flex flex-wrap gap-2">
                ${search.popularSearches.map(term => `
                  <button class="text-xs bg-accent text-accent-foreground px-2 py-1 rounded hover:bg-accent/80 transition-colors">
                    ${term}
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates mobile menu HTML
 */
function generateMobileMenu(props: HeaderProps): string {
  const { mobile, nav, cta, social, logo } = props;
  if (!mobile?.enabled) return '';
  
  const menuVariant = mobileMenuVariants[mobile.style as keyof typeof mobileMenuVariants] || mobileMenuVariants.overlay;
  
  return `
    <!-- Mobile menu overlay -->
    <div class="${menuVariant.container} hidden" id="mobile-menu">
      ${mobile.style !== 'push' ? `<div class="${menuVariant.backdrop}" onclick="closeMobileMenu()"></div>` : ''}
      
      <div class="${menuVariant.menu}">
        <!-- Mobile menu header -->
        <div class="flex items-center justify-between p-4 border-b border-border">
          ${mobile.showLogo && logo ? generateLogo(logo, props.variant || 'standard', props.style || 'modern') : ''}
          <button onclick="closeMobileMenu()" class="p-2 text-muted-foreground hover:text-foreground transition-colors">
            ${generateIcon('x', 'w-6 h-6')}
          </button>
        </div>
        
        <!-- Mobile navigation -->
        ${nav ? `
          <nav class="flex-1 overflow-y-auto p-4">
            <div class="space-y-1">
              ${nav.map(item => `
                <div>
                  ${generateNavItem(item, props.style || 'modern', props.activeItem)}
                  ${item.children ? `
                    <div class="ml-4 mt-2 space-y-1 border-l border-border pl-4">
                      ${item.children.map(child => generateNavItem(child, props.style || 'modern', props.activeItem)).join('')}
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </nav>
        ` : ''}
        
        <!-- Mobile menu footer -->
        <div class="p-4 border-t border-border space-y-4">
          ${mobile.showCTA && cta ? generateCTAButtons(cta, props.style || 'modern') : ''}
          ${mobile.showSocial && social ? generateSocialLinks(social) : ''}
        </div>
      </div>
    </div>
    
    <script>
      function openMobileMenu() {
        document.getElementById('mobile-menu').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }
      
      function closeMobileMenu() {
        document.getElementById('mobile-menu').classList.add('hidden');
        document.body.style.overflow = 'auto';
      }
    </script>
  `;
}

/**
 * Generates announcement bar HTML
 */
function generateAnnouncementBar(announcement: HeaderProps['announcement']): string {
  if (!announcement) return '';
  
  const variantClasses = {
    info: 'bg-blue-50 text-blue-900 border-blue-200',
    warning: 'bg-yellow-50 text-yellow-900 border-yellow-200',
    success: 'bg-green-50 text-green-900 border-green-200',
    error: 'bg-red-50 text-red-900 border-red-200'
  };
  
  const classes = variantClasses[announcement.variant || 'info'];
  
  return `
    <div class="w-full ${classes} border-b px-4 py-2" id="announcement-bar">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <div class="flex-1 text-center">
          ${announcement.href ? 
            `<a href="${announcement.href}" class="hover:underline font-medium">${announcement.text}</a>` :
            `<span class="font-medium">${announcement.text}</span>`
          }
        </div>
        ${announcement.dismissible ? `
          <button onclick="document.getElementById('announcement-bar').style.display='none'" 
                  class="ml-4 text-current hover:opacity-70 transition-opacity">
            ${generateIcon('x', 'w-4 h-4')}
          </button>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Main header template function
 */
export function headerTemplate(props: HeaderProps): string {
  const {
    logo,
    nav = [],
    sections = [],
    cta = [],
    social = [],
    search,
    variant = 'standard',
    style = 'modern',
    theme = 'light',
    fixed = false,
    transparent = false,
    showSeparator = true,
    maxWidth = 'xl',
    centered = false,
    height = 'md',
    animated = true,
    enableHover = true,
    activeItem,
    breadcrumbs = false,
    announcement,
    language,
    account,
    cart,
    spacing,
    responsive,
    analytics,
    containerClassName = '',
    logoClassName = '',
    navClassName = '',
    ctaClassName = '',
    mobileClassName = '',
    seo,
    sectionId = 'header'
  } = props;

  // Get variant configurations
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const themeConfig = themeVariants[theme];
  const spacingConfig = spacing ? spacingVariants[spacing.x || 'normal'] : spacingVariants.normal;

  // Build container classes
  let containerClasses = `${layoutConfig.container} ${themeConfig.container} ${styleConfig.container}`;
  if (fixed) containerClasses += ' fixed top-0 left-0 right-0 z-50';
  if (transparent) containerClasses += ' bg-transparent';
  if (animated) containerClasses += ' transition-all duration-300';
  
  return `
    ${announcement ? generateAnnouncementBar(announcement) : ''}
    
    <header class="${containerClasses} ${containerClassName}" 
            ${sectionId ? `id="${sectionId}"` : ''}
            ${seo?.ariaLabel ? `aria-label="${seo.ariaLabel}"` : ''}
            ${seo?.landmarkRole ? 'role="banner"' : ''}>
      
      ${seo?.skipLinks ? `
        <a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded z-50">
          Skip to main content
        </a>
      ` : ''}
      
      <div class="${layoutConfig.inner} ${spacingConfig.x} ${spacingConfig.y} flex items-center justify-between h-${height}">
        
        <!-- Logo -->
        <div class="${layoutConfig.logo} ${logoClassName}">
          ${generateLogo(logo!, variant, style)}
        </div>
        
        <!-- Desktop Navigation -->
        <nav class="${layoutConfig.nav} ${navClassName}" 
             ${seo?.ariaLabel ? `aria-label="Main navigation"` : ''}>
          ${generateNavigation(nav, style, activeItem)}
        </nav>
        
        <!-- Desktop Right Section -->
        <div class="hidden md:flex items-center space-x-6">
          <!-- Search -->
          ${search ? generateSearchInput(search) : ''}
          
          <!-- Language Selector -->
          ${language?.enabled ? `
            <div class="relative">
              <button class="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
                ${generateIcon('globe', 'w-4 h-4')}
                <span class="text-sm">${language.current}</span>
                ${generateIcon('chevron-down', 'w-3 h-3')}
              </button>
            </div>
          ` : ''}
          
          <!-- Account Menu -->
          ${account?.enabled ? `
            <div class="relative">
              <button class="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
                ${account.user?.avatar ? 
                  `<img src="${account.user.avatar}" alt="${account.user.name}" class="w-6 h-6 rounded-full">` :
                  generateIcon('user', 'w-4 h-4')
                }
                ${account.user?.name ? `<span class="text-sm">${account.user.name}</span>` : ''}
                ${generateIcon('chevron-down', 'w-3 h-3')}
              </button>
            </div>
          ` : ''}
          
          <!-- Shopping Cart -->
          ${cart?.enabled ? `
            <div class="relative">
              <button class="text-muted-foreground hover:text-foreground transition-colors">
                ${generateIcon('shopping-bag', 'w-5 h-5')}
                ${cart.itemCount ? `<span class="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">${cart.itemCount}</span>` : ''}
              </button>
            </div>
          ` : ''}
          
          <!-- Social Links -->
          ${social.length > 0 ? generateSocialLinks(social) : ''}
          
          <!-- CTA Buttons -->
          <div class="${layoutConfig.cta} ${ctaClassName}">
            ${generateCTAButtons(cta, style)}
          </div>
        </div>
        
        <!-- Mobile Menu Button -->
        <div class="${layoutConfig.mobile} ${mobileClassName}">
          <button onclick="openMobileMenu()" 
                  class="p-2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Open menu">
            ${generateIcon('menu', 'w-6 h-6')}
          </button>
        </div>
        
      </div>
      
      <!-- Mega Menu Sections -->
      ${sections.length > 0 ? `
        <div class="hidden lg:block absolute top-full left-0 right-0 bg-background border-t border-border shadow-xl z-40">
          <div class="max-w-7xl mx-auto grid grid-cols-${Math.min(sections.length, 4)} gap-0">
            ${sections.map(section => generateMegaMenuSection(section, style)).join('')}
          </div>
        </div>
      ` : ''}
      
    </header>
    
    <!-- Mobile Menu -->
    ${generateMobileMenu(props)}
    
    ${analytics?.trackNavClick ? `
      <script>
        document.querySelectorAll('nav a').forEach(link => {
          link.addEventListener('click', () => {
            gtag?.('event', 'navigation_click', {
              'nav_item': link.textContent?.trim()
            });
          });
        });
      </script>
    ` : ''}
  `;
}