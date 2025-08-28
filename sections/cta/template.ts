/**
 * @fileoverview CTA component HTML template generator
 * Professional-grade template with comprehensive CTA features
 */

import { CTAProps, CTAButton } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants, 
  sizeVariants, 
  spacingVariants,
  buttonVariants,
  buttonSizes,
  badgeVariants,
  socialProofVariants
} from './variants';

/**
 * Generate Lucide icon SVG
 */
function generateIcon(iconName: string, className: string = 'w-5 h-5'): string {
  const icons: Record<string, string> = {
    // Arrow icons
    'arrow-right': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>`,
    'arrow-up-right': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17L17 7M17 7H7m10 0v10"/></svg>`,
    'arrow-down': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>`,
    
    // Action icons
    'play': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1M15 21v-4a6 6 0 00-6-6h-2a6 6 0 00-6 6v4a1 1 0 001 1h12a1 1 0 001-1z"/></svg>`,
    'download': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>`,
    'external-link': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`,
    'phone': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`,
    'mail': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    
    // Business icons
    'rocket': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2a3 3 0 11-6 0c0-.94.94-3 3-3h3m0-3V7a3 3 0 116 0c0 .94-.94 3-3 3H12m0 0v5"/></svg>`,
    'star': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
    'check': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`,
    'gift': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/></svg>`,
    
    // Social icons
    'users': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
    'heart': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`,
    'thumbs-up': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/></svg>`,
    
    // Time/urgency icons
    'clock': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    'calendar': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
    'zap': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
    
    // Close icon
    'x': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`
  };
  
  return icons[iconName] || '';
}

/**
 * Generate button HTML
 */
function generateButton(button: CTAButton, index: number = 0): string {
  const {
    text,
    href,
    onClick,
    variant = 'primary',
    size = 'md',
    icon,
    iconPosition = 'right',
    target = '_self',
    attributes = {},
    className = '',
    disabled = false,
    loading = false,
    analytics
  } = button;
  
  const buttonConfig = buttonVariants[variant];
  const sizeConfig = buttonSizes[size];
  
  const buttonClasses = [
    buttonConfig.base,
    buttonConfig.variant,
    sizeConfig,
    disabled || loading ? buttonConfig.disabled : '',
    className
  ].filter(Boolean).join(' ');
  
  const iconHTML = icon ? generateIcon(icon, 'w-5 h-5') : '';
  const loadingHTML = loading ? generateIcon('clock', 'w-5 h-5 animate-spin') : '';
  
  const buttonContent = `
    ${iconPosition === 'left' && iconHTML ? iconHTML : ''}
    ${loading ? loadingHTML : ''}
    <span ${loading ? 'class="opacity-0"' : ''}>${text}</span>
    ${iconPosition === 'right' && iconHTML && !loading ? iconHTML : ''}
  `;
  
  const attributesString = Object.entries(attributes)
    .map(([key, value]) => `${key}="${value}"`)
    .join(' ');
  
  const analyticsString = analytics ? 
    `data-analytics-event="${analytics.event || ''}" data-analytics-category="${analytics.category || ''}" data-analytics-label="${analytics.label || ''}" data-analytics-value="${analytics.value || ''}"` : '';
  
  if (href) {
    return `
      <a href="${href}" 
         target="${target}"
         class="${buttonClasses}"
         ${disabled ? 'tabindex="-1" aria-disabled="true"' : ''}
         ${analyticsString}
         ${attributesString}
         ${onClick ? `onclick="${onClick}"` : ''}>
        ${buttonContent}
      </a>
    `;
  }
  
  return `
    <button type="button"
            class="${buttonClasses}"
            ${disabled ? 'disabled' : ''}
            ${analyticsString}
            ${attributesString}
            ${onClick ? `onclick="${onClick}"` : ''}>
      ${buttonContent}
    </button>
  `;
}

/**
 * Generate badge HTML
 */
function generateBadge(badge: CTAProps['badge']): string {
  if (!badge) return '';
  
  const { text, variant = 'default', size = 'md', icon, position = 'top' } = badge;
  const badgeConfig = badgeVariants[variant];
  
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };
  
  const positionClasses = {
    top: 'mb-4',
    bottom: 'mt-4',
    inline: 'mb-2'
  };
  
  const iconHTML = icon ? generateIcon(icon, 'w-4 h-4') : '';
  
  return `
    <div class="${positionClasses[position]}">
      <span class="inline-flex items-center gap-2 rounded-full font-medium ${badgeConfig} ${sizeClasses[size]}">
        ${iconHTML}
        ${text}
      </span>
    </div>
  `;
}

/**
 * Generate social proof HTML
 */
function generateSocialProof(socialProof: CTAProps['socialProof']): string {
  if (!socialProof) return '';
  
  const { type, value, text, icon, logos, avatars, rating } = socialProof;
  const config = socialProofVariants[type];
  
  let content = '';
  
  switch (type) {
    case 'customers':
    case 'users':
    case 'downloads':
      content = `
        <div class="${config}">
          ${icon ? generateIcon(icon, 'w-5 h-5') : generateIcon('users', 'w-5 h-5')}
          <span class="font-semibold">${value}</span>
          <span>${text || 'happy customers'}</span>
        </div>
      `;
      break;
      
    case 'reviews':
      content = `
        <div class="${config}">
          ${generateIcon('star', 'w-5 h-5 text-yellow-400')}
          <span class="font-semibold">${value}</span>
          <span>${text || 'reviews'}</span>
        </div>
      `;
      break;
      
    case 'companies':
      content = `
        <div class="${config}">
          ${icon ? generateIcon(icon, 'w-5 h-5') : ''}
          <span>${text || `Trusted by ${value}+ companies`}</span>
        </div>
      `;
      break;
      
    case 'logos':
      if (logos && logos.length > 0) {
        content = `
          <div class="${socialProofVariants.logos}">
            ${logos.map(logo => `
              ${logo.href ? `<a href="${logo.href}" target="_blank" rel="noopener">` : ''}
                <img src="${logo.src}" alt="${logo.alt}" class="h-8 opacity-60 hover:opacity-100 transition-opacity" loading="lazy" />
              ${logo.href ? '</a>' : ''}
            `).join('')}
          </div>
        `;
      }
      break;
      
    case 'avatars':
      if (avatars && avatars.length > 0) {
        content = `
          <div class="${socialProofVariants.avatars}">
            ${avatars.slice(0, 5).map((avatar, index) => `
              <img src="${avatar}" alt="Customer ${index + 1}" class="w-8 h-8 rounded-full border-2 border-white object-cover" loading="lazy" />
            `).join('')}
            ${avatars.length > 5 ? `
              <div class="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
                +${avatars.length - 5}
              </div>
            ` : ''}
          </div>
          ${text ? `<p class="text-sm text-muted-foreground mt-2">${text}</p>` : ''}
        `;
      }
      break;
      
    case 'rating':
      if (rating) {
        const stars = Array.from({ length: rating.max }, (_, i) => {
          const filled = i < Math.floor(rating.value);
          return generateIcon('star', `w-4 h-4 ${filled ? 'text-yellow-400' : 'text-gray-300'}`);
        }).join('');
        
        content = `
          <div class="${config}">
            <div class="flex items-center space-x-1">${stars}</div>
            <span class="font-semibold">${rating.value}/${rating.max}</span>
            <span>(${rating.reviews} reviews)</span>
          </div>
        `;
      }
      break;
  }
  
  return content ? `<div class="mt-6">${content}</div>` : '';
}

/**
 * Generate urgency/scarcity HTML
 */
function generateUrgency(urgency: CTAProps['urgency']): string {
  if (!urgency) return '';
  
  const { type, value, text, expires } = urgency;
  let content = '';
  
  switch (type) {
    case 'countdown':
      content = `
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
          ${generateIcon('clock', 'w-4 h-4')}
          <span>${text || `Only ${value} left!`}</span>
        </div>
      `;
      break;
      
    case 'limited':
      content = `
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
          ${generateIcon('zap', 'w-4 h-4')}
          <span>${text || `Limited time: ${value}`}</span>
        </div>
      `;
      break;
      
    case 'deadline':
      content = `
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
          ${generateIcon('calendar', 'w-4 h-4')}
          <span>${text || `Deadline: ${value}`}</span>
        </div>
      `;
      break;
      
    case 'spots':
      content = `
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
          ${generateIcon('users', 'w-4 h-4')}
          <span>${text || `Only ${value} spots remaining`}</span>
        </div>
      `;
      break;
  }
  
  return content ? `<div class="mb-4">${content}</div>` : '';
}

/**
 * Generate section header HTML
 */
function generateHeader(props: CTAProps, headerClasses: string): string {
  const { title, subtitle, description, badge, urgency, titleClassName, subtitleClassName, descriptionClassName } = props;
  
  if (!title && !subtitle && !description) return '';
  
  return `
    <div class="${headerClasses}">
      ${generateBadge(badge)}
      ${generateUrgency(urgency)}
      
      ${title ? `
        <h2 class="font-bold leading-tight ${titleClassName || ''} animate-fade-in-up">
          ${title}
        </h2>
      ` : ''}
      
      ${subtitle ? `
        <p class="font-medium mt-4 ${subtitleClassName || ''} animate-fade-in-up" style="animation-delay: 0.1s">
          ${subtitle}
        </p>
      ` : ''}
      
      ${description ? `
        <p class="leading-relaxed mt-4 ${descriptionClassName || ''} animate-fade-in-up" style="animation-delay: 0.2s">
          ${description}
        </p>
      ` : ''}
    </div>
  `;
}

/**
 * Generate actions section HTML
 */
function generateActions(props: CTAProps, actionsClasses: string): string {
  const { primaryButton, secondaryButton, buttons = [] } = props;
  
  const allButtons = [
    ...(primaryButton ? [primaryButton] : []),
    ...(secondaryButton ? [secondaryButton] : []),
    ...buttons
  ];
  
  if (allButtons.length === 0) return '';
  
  return `
    <div class="${actionsClasses} animate-fade-in-up" style="animation-delay: 0.3s">
      ${allButtons.map((button, index) => generateButton(button, index)).join('')}
    </div>
  `;
}

/**
 * Generate background HTML
 */
function generateBackground(background: CTAProps['background']): string {
  if (!background || background.type === 'none') return '';
  
  const { type, value, opacity = 1, overlay, overlayColor = 'black', overlayOpacity = 0.5 } = background;
  
  let backgroundStyles = '';
  
  switch (type) {
    case 'solid':
      backgroundStyles = `background-color: ${value}; opacity: ${opacity};`;
      break;
    case 'gradient':
      backgroundStyles = `background: ${value}; opacity: ${opacity};`;
      break;
    case 'image':
      backgroundStyles = `background-image: url('${value}'); background-size: cover; background-position: center; background-repeat: no-repeat; opacity: ${opacity};`;
      break;
    case 'pattern':
      backgroundStyles = `background-image: ${value}; opacity: ${opacity};`;
      break;
    case 'video':
      return `
        <div class="absolute inset-0 -z-20">
          <video autoplay muted loop class="w-full h-full object-cover opacity-${Math.round(opacity * 100)}">
            <source src="${value}" type="video/mp4">
          </video>
          ${overlay ? `<div class="absolute inset-0 bg-${overlayColor} opacity-${Math.round(overlayOpacity * 100)}"></div>` : ''}
        </div>
      `;
  }
  
  return `
    <div class="absolute inset-0 -z-20" style="${backgroundStyles}">
      ${overlay ? `<div class="absolute inset-0" style="background-color: ${overlayColor}; opacity: ${overlayOpacity};"></div>` : ''}
    </div>
  `;
}

/**
 * Generate image HTML
 */
function generateImage(image: CTAProps['image']): string {
  if (!image) return '';
  
  const { src, alt, position = 'right', width, height } = image;
  
  if (position === 'background') {
    return `
      <div class="absolute inset-0 -z-10">
        <img src="${src}" alt="${alt}" class="w-full h-full object-cover opacity-20" loading="lazy" />
      </div>
    `;
  }
  
  const positionClasses = {
    left: 'order-first',
    right: 'order-last',
    top: 'order-first lg:order-first',
    bottom: 'order-last lg:order-last'
  };
  
  return `
    <div class="${positionClasses[position]} flex justify-center">
      <img src="${src}" 
           alt="${alt}" 
           class="rounded-lg shadow-lg max-w-full h-auto"
           ${width ? `width="${width}"` : ''}
           ${height ? `height="${height}"` : ''}
           loading="lazy" />
    </div>
  `;
}

/**
 * Main template generator function
 */
export const ctaTemplate = (props: CTAProps): string => {
  const {
    variant = 'banner',
    style = 'modern',
    theme = 'light',
    size = 'md',
    spacing = { section: 'normal' },
    background,
    image,
    socialProof,
    animated = true,
    containerClassName = '',
    contentClassName = '',
    headerClassName = '',
    buttonClassName = '',
    sectionId = 'cta',
    ariaLabel,
    ariaDescribedBy,
    className = ''
  } = props;
  
  // Get variant configurations
  const variantConfig = layoutVariants[variant] || layoutVariants.banner;
  const styleConfig = styleVariants[style] || styleVariants.modern;
  const themeConfig = themeVariants[theme] || themeVariants.light;
  const sizeConfig = sizeVariants[size] || sizeVariants.md;
  
  // Section classes
  const sectionClasses = [
    'relative',
    variantConfig.container,
    styleConfig.container,
    themeConfig.container,
    sizeConfig.container,
    spacing.section ? spacingVariants[spacing.section].section : spacingVariants.normal.section,
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Content classes
  const contentClasses = [
    variantConfig.content,
    styleConfig.content,
    themeConfig.content,
    sizeConfig.content,
    contentClassName
  ].filter(Boolean).join(' ');
  
  // Header classes
  const headerClasses = [
    variantConfig.header,
    styleConfig.title,
    themeConfig.title,
    sizeConfig.title,
    headerClassName
  ].filter(Boolean).join(' ');
  
  // Actions classes
  const actionsClasses = [
    variantConfig.actions,
    spacing.content ? spacingVariants[spacing.content].actions : spacingVariants.normal.actions,
    buttonClassName
  ].filter(Boolean).join(' ');
  
  return `
    <!-- CTA Section -->
    <section id="${sectionId}"
             class="${sectionClasses}"
             data-nexite-component="cta"
             data-nexite-variant="${variant}"
             data-nexite-version="1.0.0"
             ${ariaLabel ? `aria-label="${ariaLabel}"` : ''}
             ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}
             role="region">
      
      <!-- Background -->
      ${generateBackground(background)}
      
      <!-- Background Image -->
      ${image?.position === 'background' ? generateImage(image) : ''}
      
      <!-- Content -->
      <div class="${contentClasses}">
        ${variant === 'split' && image?.position !== 'background' ? `
          <!-- Split Layout with Image -->
          ${generateImage(image)}
          <div>
            ${generateHeader(props, headerClasses)}
            ${generateActions(props, actionsClasses)}
            ${generateSocialProof(socialProof)}
          </div>
        ` : `
          <!-- Standard Layout -->
          ${generateHeader(props, headerClasses)}
          ${generateActions(props, actionsClasses)}
          ${generateSocialProof(socialProof)}
          ${image && variant !== 'split' && image.position !== 'background' ? generateImage(image) : ''}
        `}
      </div>
      
      ${variant === 'overlay' ? `
        <!-- Close Button for Overlay -->
        <button class="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors" onclick="this.closest('section').style.display='none'">
          ${generateIcon('x', 'w-5 h-5')}
        </button>
      ` : ''}
    </section>
    
    <!-- CTA Animations & Functionality -->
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
      
      @keyframes scaleIn {
        from { 
          opacity: 0; 
          transform: scale(0.95); 
        }
        to { 
          opacity: 1; 
          transform: scale(1); 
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
      
      .animate-scale-in {
        animation: scaleIn 0.6s ease-out forwards;
        opacity: 0;
      }
      
      /* Hover effects */
      [data-nexite-component="cta"] .group:hover {
        transform: translateY(-2px);
      }
      
      /* Focus styles for accessibility */
      [data-nexite-component="cta"] button:focus,
      [data-nexite-component="cta"] a:focus {
        outline: 2px solid hsl(var(--ring));
        outline-offset: 2px;
      }
      
      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        .animate-fade-in,
        .animate-fade-in-up,
        .animate-scale-in {
          animation: none !important;
          opacity: 1 !important;
          transform: none !important;
        }
        
        [data-nexite-component="cta"] .group:hover {
          transform: none !important;
        }
      }
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        [data-nexite-component="cta"] {
          border: 1px solid currentColor;
        }
      }
      
      /* Sticky CTA positioning */
      [data-nexite-variant="sticky"] {
        position: fixed;
        bottom: 1rem;
        right: 1rem;
        z-index: 50;
        max-width: 24rem;
      }
      
      /* Overlay backdrop */
      [data-nexite-variant="overlay"] {
        backdrop-filter: blur(8px);
      }
    </style>
    
    <!-- CTA JavaScript -->
    <script>
      document.addEventListener('DOMContentLoaded', function() {
        const ctaSection = document.getElementById('${sectionId}');
        if (!ctaSection) return;
        
        // Analytics tracking
        const buttons = ctaSection.querySelectorAll('[data-analytics-event]');
        buttons.forEach(button => {
          button.addEventListener('click', function() {
            const event = this.getAttribute('data-analytics-event');
            const category = this.getAttribute('data-analytics-category');
            const label = this.getAttribute('data-analytics-label');
            const value = this.getAttribute('data-analytics-value');
            
            // Google Analytics 4
            if (typeof gtag !== 'undefined') {
              gtag('event', event, {
                event_category: category,
                event_label: label,
                value: value ? parseInt(value) : undefined
              });
            }
            
            // Custom analytics
            if (typeof window.analytics !== 'undefined') {
              window.analytics.track(event, {
                category: category,
                label: label,
                value: value ? parseInt(value) : undefined
              });
            }
          });
        });
        
        // Sticky CTA show/hide on scroll
        if (ctaSection.getAttribute('data-nexite-variant') === 'sticky') {
          let lastScrollY = window.scrollY;
          
          window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
              ctaSection.style.transform = 'translateY(0)';
              ctaSection.style.opacity = '1';
            } else {
              ctaSection.style.transform = 'translateY(100px)';
              ctaSection.style.opacity = '0';
            }
            
            lastScrollY = currentScrollY;
          });
        }
      });
    </script>
  `.trim();
};