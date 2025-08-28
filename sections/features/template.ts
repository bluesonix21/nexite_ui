/**
 * @fileoverview Features component HTML template generator
 * Professional-grade template with comprehensive feature support
 */

import { FeaturesProps, Feature } from './types';
import { layoutVariants, styleVariants, themeVariants, columnVariants, spacingVariants, iconDisplayVariants } from './variants';

/**
 * Generate SVG icon based on icon name
 */
function generateIcon(iconName: string, className: string = ''): string {
  const icons: Record<string, string> = {
    // Popular Lucide icons for features
    'check': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>',
    'star': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>',
    'shield': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>',
    'zap': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>',
    'heart': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>',
    'globe': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>',
    'clock': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    'users': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a4 4 0 11-8 0 4 4 0 018 0z"/>',
    'settings': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>',
    'database': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/>',
    'rocket': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>',
    'lock': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>',
    'trending-up': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>',
    'cpu': '<rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>',
    'cloud': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"/>',
    'mobile': '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    'mail': '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>'
  };
  
  const iconPath = icons[iconName] || icons['check'];
  
  return `
    <svg class="${className}" 
         xmlns="http://www.w3.org/2000/svg" 
         fill="none" 
         viewBox="0 0 24 24" 
         stroke="currentColor">
      ${iconPath}
    </svg>
  `;
}

/**
 * Generate feature badge HTML
 */
function generateBadge(badge: Feature['badge'], styleConfig: any): string {
  if (!badge) return '';
  
  const badgeClasses = [
    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
    styleConfig.badge
  ].join(' ');
  
  return `
    <span class="${badgeClasses}">
      ${badge.text}
    </span>
  `;
}

/**
 * Generate feature link HTML
 */
function generateLink(link: Feature['link'], linkClasses: string): string {
  if (!link) return '';
  
  return `
    <a href="${link.href}" 
       target="${link.target || '_self'}"
       class="${linkClasses}">
      ${link.text}
      <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </a>
  `;
}

/**
 * Generate feature image HTML
 */
function generateImage(image: Feature['image']): string {
  if (!image) return '';
  
  return `
    <div class="mb-4 overflow-hidden rounded-lg">
      <img src="${image.src}" 
           alt="${image.alt}" 
           class="w-full h-32 object-cover"
           ${image.width ? `width="${image.width}"` : ''}
           ${image.height ? `height="${image.height}"` : ''}
           loading="lazy" />
    </div>
  `;
}

/**
 * Generate individual feature HTML
 */
function generateFeatureHTML(
  feature: Feature, 
  index: number,
  variantConfig: any,
  styleConfig: any,
  themeConfig: any,
  props: FeaturesProps
): string {
  const {
    title,
    description,
    icon,
    image,
    link,
    badge,
    priority = 'normal',
    className = ''
  } = feature;
  
  const { iconDisplay = 'default', showImages = true, showLinks = true, showBadges = true, animated = true } = props;
  
  // Feature classes
  const featureClasses = [
    variantConfig.feature,
    styleConfig.feature,
    themeConfig.feature,
    priority === 'featured' ? 'ring-2 ring-primary/20 bg-primary/5' : '',
    className
  ].filter(Boolean).join(' ');
  
  // Icon classes
  const iconClasses = [
    variantConfig.icon,
    styleConfig.icon,
    themeConfig.icon,
    iconDisplayVariants[iconDisplay]
  ].filter(Boolean).join(' ');
  
  // Title classes
  const titleClasses = [
    variantConfig.title,
    styleConfig.title,
    themeConfig.title
  ].filter(Boolean).join(' ');
  
  // Description classes
  const descriptionClasses = [
    variantConfig.description,
    styleConfig.description,
    themeConfig.description
  ].filter(Boolean).join(' ');
  
  // Link classes
  const linkClasses = [
    variantConfig.link,
    themeConfig.link
  ].filter(Boolean).join(' ');
  
  const animationDelay = animated ? `style="animation-delay: ${index * 0.1}s"` : '';
  
  return `
    <div class="${featureClasses} ${animated ? 'animate-fade-in-up' : ''}" 
         ${animationDelay}
         data-feature-priority="${priority}">
      
      <!-- Badge -->
      ${showBadges && badge ? generateBadge(badge, styleConfig) : ''}
      
      <!-- Image -->
      ${showImages && image ? generateImage(image) : ''}
      
      <!-- Icon -->
      ${icon && iconDisplay !== 'none' ? generateIcon(icon, iconClasses) : ''}
      
      <!-- Content -->
      <div class="${props.variant === 'icons-left' ? 'flex-1' : ''}">
        <!-- Title -->
        <h3 class="${titleClasses}">
          ${title}
        </h3>
        
        <!-- Description -->
        <p class="${descriptionClasses}">
          ${description}
        </p>
        
        <!-- Link -->
        ${showLinks && link ? generateLink(link, linkClasses) : ''}
      </div>
    </div>
  `;
}

/**
 * Generate section header HTML
 */
function generateHeader(props: FeaturesProps, headerClasses: string): string {
  const { title, subtitle, textAlign = 'center' } = props;
  
  if (!title && !subtitle) return '';
  
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };
  
  return `
    <div class="${headerClasses} ${alignClasses[textAlign]}">
      ${title ? `
        <h2 class="text-3xl sm:text-4xl font-bold text-foreground mb-4 animate-fade-in-up">
          ${title}
        </h2>
      ` : ''}
      
      ${subtitle ? `
        <p class="text-lg text-muted-foreground leading-relaxed animate-fade-in-up" 
           style="animation-delay: 0.1s">
          ${subtitle}
        </p>
      ` : ''}
    </div>
  `;
}

/**
 * Generate features grid with proper spacing and layout
 */
function generateFeaturesGrid(
  features: Feature[],
  props: FeaturesProps,
  variantConfig: any,
  styleConfig: any,
  themeConfig: any
): string {
  const { 
    variant = 'grid', 
    columns = 3, 
    spacing = { features: 'normal' }, 
    gridClassName = '' 
  } = props;
  
  // Grid classes
  let gridClasses = [
    variantConfig.grid,
    columnVariants[columns],
    spacing.features ? spacingVariants[spacing.features].grid : spacingVariants.normal.grid,
    gridClassName
  ].filter(Boolean).join(' ');
  
  // Special handling for bento layout
  if (variant === 'bento') {
    gridClasses = 'grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto auto-rows-fr';
  }
  
  // Special handling for highlight variant
  if (variant === 'highlight' && features.length > 0) {
    const [mainFeature, ...otherFeatures] = features;
    
    return `
      <!-- Main Featured Item -->
      <div class="mb-12">
        ${generateFeatureHTML(mainFeature, 0, {
          ...variantConfig,
          feature: 'text-center bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-12 border'
        }, styleConfig, themeConfig, props)}
      </div>
      
      <!-- Other Features -->
      ${otherFeatures.length > 0 ? `
        <div class="${gridClasses.replace('max-w-7xl mx-auto', 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto')}">
          ${otherFeatures.map((feature, index) => 
            generateFeatureHTML(feature, index + 1, variantConfig, styleConfig, themeConfig, props)
          ).join('')}
        </div>
      ` : ''}
    `;
  }
  
  // Regular grid layout
  return `
    <div class="${gridClasses}">
      ${features.map((feature, index) => 
        generateFeatureHTML(feature, index, variantConfig, styleConfig, themeConfig, props)
      ).join('')}
    </div>
  `;
}

/**
 * Main template generator function
 */
export const featuresTemplate = (props: FeaturesProps): string => {
  const {
    features,
    variant = 'grid',
    style = 'modern',
    theme = 'light',
    spacing = { section: 'normal' },
    background,
    containerClassName = '',
    sectionId = 'features',
    ariaLabel,
    ariaDescribedBy,
    className = ''
  } = props;
  
  if (!features || features.length === 0) {
    return '<!-- No features provided -->';
  }
  
  // Get variant configurations
  const variantConfig = layoutVariants[variant] || layoutVariants.grid;
  const styleConfig = styleVariants[style] || styleVariants.modern;
  const themeConfig = themeVariants[theme] || themeVariants.light;
  
  // Section classes
  const sectionClasses = [
    'relative',
    variantConfig.container,
    styleConfig.container,
    themeConfig.container,
    spacing.section ? spacingVariants[spacing.section].section : spacingVariants.normal.section,
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Header classes
  const headerClasses = variantConfig.header;
  
  // Background styles
  const backgroundStyles = background ? (() => {
    switch (background.type) {
      case 'gradient':
        return `background: ${background.value}; opacity: ${background.opacity || 1};`;
      case 'pattern':
        return `background-image: ${background.value}; opacity: ${background.opacity || 0.1};`;
      case 'solid':
        return `background-color: ${background.value}; opacity: ${background.opacity || 1};`;
      default:
        return '';
    }
  })() : '';
  
  return `
    <!-- Features Section -->
    <section id="${sectionId}"
             class="${sectionClasses}"
             data-nexite-component="features"
             data-nexite-variant="${variant}"
             data-nexite-version="1.0.0"
             ${ariaLabel ? `aria-label="${ariaLabel}"` : ''}
             ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}
             role="region">
      
      <!-- Background -->
      ${background ? `
        <div class="absolute inset-0 -z-10" style="${backgroundStyles}"></div>
      ` : ''}
      
      <!-- Header -->
      ${generateHeader(props, headerClasses)}
      
      <!-- Features Grid -->
      ${generateFeaturesGrid(features, props, variantConfig, styleConfig, themeConfig)}
    </section>
    
    <!-- Features Animations & Styles -->
    <style>
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes fadeInUp {
        from { 
          opacity: 0; 
          transform: translateY(20px); 
        }
        to { 
          opacity: 1; 
          transform: translateY(0); 
        }
      }
      
      .animate-fade-in {
        animation: fadeIn 0.6s ease-out forwards;
        opacity: 0;
      }
      
      .animate-fade-in-up {
        animation: fadeInUp 0.6s ease-out forwards;
        opacity: 0;
      }
      
      /* Hover effects */
      [data-nexite-component="features"] .group:hover {
        transform: translateY(-2px);
      }
      
      /* Focus styles for accessibility */
      [data-nexite-component="features"] a:focus {
        outline: 2px solid hsl(var(--ring));
        outline-offset: 2px;
      }
      
      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        .animate-fade-in,
        .animate-fade-in-up {
          animation: none !important;
          opacity: 1 !important;
          transform: none !important;
        }
        
        [data-nexite-component="features"] .group:hover {
          transform: none !important;
        }
      }
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        [data-nexite-component="features"] {
          border: 1px solid currentColor;
        }
      }
    </style>
  `.trim();
};