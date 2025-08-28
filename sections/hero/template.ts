/**
 * @fileoverview Hero component HTML template generator
 * Professional-grade template inspired by V0.dev and Shadcn/ui
 */

import { HeroProps, HeroCTA } from './types';
import { layoutVariants, sizeVariants, styleVariants, themeVariants, ctaVariants } from './variants';

/**
 * Generate CTA button HTML
 */
function generateCTAButton(cta: HeroCTA, isPrimary = true): string {
  const {
    text,
    href = '#',
    variant = isPrimary ? 'default' : 'outline',
    size = 'lg',
    icon,
    iconPosition = 'left',
    className = '',
    target = '_self'
  } = cta;

  const baseClasses = ctaVariants.primary.base;
  const variantClasses = ctaVariants.primary.variants[variant as keyof typeof ctaVariants.primary.variants];
  const sizeClasses = ctaVariants.primary.sizes[size as keyof typeof ctaVariants.primary.sizes];
  
  const buttonClasses = [baseClasses, variantClasses, sizeClasses, className].filter(Boolean).join(' ');
  
  const iconSVG = icon ? `
    <svg class="w-4 h-4 ${iconPosition === 'right' ? 'ml-2' : 'mr-2'}" 
         xmlns="http://www.w3.org/2000/svg" 
         fill="none" 
         viewBox="0 0 24 24" 
         stroke="currentColor">
      ${getIconPath(icon)}
    </svg>
  ` : '';

  return `
    <a href="${href}" 
       target="${target}"
       class="${buttonClasses}"
       ${isPrimary ? 'data-primary-cta' : 'data-secondary-cta'}>
      ${iconPosition === 'left' ? iconSVG : ''}
      ${text}
      ${iconPosition === 'right' ? iconSVG : ''}
    </a>
  `;
}

/**
 * Get SVG icon path by name
 */
function getIconPath(iconName: string): string {
  const icons: Record<string, string> = {
    'arrow-right': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />',
    'play': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-9 0V6a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2z" />',
    'download': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />',
    'external': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />',
    'mail': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />',
    'phone': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />'
  };
  
  return icons[iconName] || icons['arrow-right'];
}

/**
 * Generate hero media HTML
 */
function generateHeroMedia(media: HeroProps['media'], mediaClasses: string): string {
  if (!media || media.type === 'none') return '';

  const { type, src, alt, width, height, className = '' } = media;
  const combinedClasses = [mediaClasses, className].filter(Boolean).join(' ');

  switch (type) {
    case 'image':
      return `
        <div class="${combinedClasses}">
          <img src="${src}" 
               alt="${alt || 'Hero image'}" 
               class="w-full h-auto rounded-xl shadow-2xl"
               ${width ? `width="${width}"` : ''}
               ${height ? `height="${height}"` : ''}
               loading="lazy" />
        </div>
      `;
      
    case 'video':
      const { autoplay = false, loop = true, muted = true, controls = false } = media.video || {};
      return `
        <div class="${combinedClasses}">
          <video class="w-full h-auto rounded-xl shadow-2xl"
                 ${autoplay ? 'autoplay' : ''}
                 ${loop ? 'loop' : ''}
                 ${muted ? 'muted' : ''}
                 ${controls ? 'controls' : ''}
                 playsinline>
            <source src="${src}" type="video/mp4">
            Your browser does not support the video tag.
          </video>
        </div>
      `;
      
    case 'illustration':
      return `
        <div class="${combinedClasses}">
          <div class="w-full aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl border-2 border-dashed border-border flex items-center justify-center">
            <div class="text-center text-muted-foreground">
              <svg class="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p class="text-sm">Illustration Placeholder</p>
            </div>
          </div>
        </div>
      `;
      
    default:
      return '';
  }
}

/**
 * Generate background styles
 */
function generateBackgroundStyles(background: HeroProps['background']): string {
  if (!background) return '';

  const { type, value, overlay, overlayColor = 'black', position = 'center', size = 'cover' } = background;
  
  let bgStyles = '';
  
  switch (type) {
    case 'gradient':
      bgStyles = `background: ${value || 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)'};`;
      break;
      
    case 'image':
      bgStyles = `
        background-image: url('${value}');
        background-position: ${position};
        background-size: ${size};
        background-repeat: no-repeat;
      `;
      break;
      
    case 'video':
      return `
        <video autoplay muted loop playsinline class="absolute inset-0 w-full h-full object-cover">
          <source src="${value}" type="video/mp4">
        </video>
        ${overlay ? `<div class="absolute inset-0 bg-${overlayColor} opacity-${Math.round((overlay || 0) * 100)}"></div>` : ''}
      `;
      
    default:
      bgStyles = `background: ${value || 'transparent'};`;
  }
  
  return `
    <div class="absolute inset-0 -z-10" style="${bgStyles}">
      ${overlay ? `<div class="absolute inset-0 bg-${overlayColor}" style="opacity: ${overlay}"></div>` : ''}
    </div>
  `;
}

/**
 * Generate scroll indicator
 */
function generateScrollIndicator(): string {
  return `
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <svg class="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  `;
}

/**
 * Generate HTML template for hero component
 */
export const heroTemplate = (props: HeroProps): string => {
  const {
    title,
    subtitle,
    tagline,
    primaryCTA,
    secondaryCTA,
    additionalCTAs = [],
    media,
    background,
    badge,
    variant = 'centered',
    size = 'md',
    style = 'modern',
    theme = 'light',
    textAlign = 'center',
    maxWidth = 'lg',
    containerClassName = '',
    contentClassName = '',
    titleClassName = '',
    subtitleClassName = '',
    ctaClassName = '',
    showScrollIndicator = false,
    sectionId = 'hero',
    animated = true,
    className = ''
  } = props;

  // Get variant styles
  const layoutStyle = layoutVariants[variant] || layoutVariants.centered;
  const sizeStyle = sizeVariants[size] || sizeVariants.md;
  const styleStyle = styleVariants[style] || styleVariants.modern;
  const themeStyle = themeVariants[theme] || themeVariants.light;

  // Combine classes
  const sectionClasses = [
    'relative overflow-hidden',
    layoutStyle.container,
    sizeStyle.container,
    styleStyle.container,
    themeStyle.container,
    containerClassName,
    className
  ].filter(Boolean).join(' ');

  const contentClasses = [
    layoutStyle.content,
    sizeStyle.spacing,
    contentClassName,
    animated ? 'animate-fade-in-up' : ''
  ].filter(Boolean).join(' ');

  const titleClasses = [
    layoutStyle.title,
    sizeStyle.title,
    styleStyle.title,
    themeStyle.title,
    titleClassName
  ].filter(Boolean).join(' ');

  const subtitleClasses = [
    layoutStyle.subtitle,
    sizeStyle.subtitle,
    styleStyle.subtitle,
    themeStyle.subtitle,
    subtitleClassName
  ].filter(Boolean).join(' ');

  const ctaContainerClasses = [
    layoutStyle.cta,
    sizeStyle.cta,
    styleStyle.cta,
    ctaClassName
  ].filter(Boolean).join(' ');

  const mediaClasses = layoutStyle.media;

  // Generate CTAs
  const ctaButtons = [];
  if (primaryCTA) ctaButtons.push(generateCTAButton(primaryCTA, true));
  if (secondaryCTA) ctaButtons.push(generateCTAButton(secondaryCTA, false));
  additionalCTAs.forEach(cta => ctaButtons.push(generateCTAButton(cta, false)));

  return `
    <!-- Hero Section -->
    <section id="${sectionId}" 
             class="${sectionClasses}"
             data-nexite-component="hero"
             data-nexite-variant="${variant}"
             data-nexite-version="1.0.0"
             role="banner"
             aria-labelledby="hero-title">
      
      <!-- Background -->
      ${background ? generateBackgroundStyles(background) : ''}
      
      <!-- Content Container -->
      <div class="${contentClasses}">
        
        <!-- Badge/Announcement -->
        ${badge ? `
          <div class="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${styleStyle.badge} mb-4 ${animated ? 'animate-fade-in' : ''}" 
               ${animated ? 'style="animation-delay: 0.1s"' : ''}>
            ${badge.icon ? `
              <svg class="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${getIconPath(badge.icon)}
              </svg>
            ` : ''}
            ${badge.href ? `<a href="${badge.href}" class="hover:underline">` : ''}
            ${badge.text}
            ${badge.href ? '</a>' : ''}
            ${badge.isNew ? '<span class="ml-1.5 bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded">NEW</span>' : ''}
          </div>
        ` : ''}
        
        <!-- Text Content -->
        <div class="${variant === 'split' ? 'space-y-6' : 'space-y-6'}">
          
          <!-- Tagline -->
          ${tagline ? `
            <p class="text-sm font-medium text-primary uppercase tracking-wide ${animated ? 'animate-fade-in' : ''}" 
               ${animated ? 'style="animation-delay: 0.2s"' : ''}>
              ${tagline}
            </p>
          ` : ''}
          
          <!-- Title -->
          <h1 id="hero-title" 
              class="${titleClasses} ${animated ? 'animate-fade-in-up' : ''}"
              ${animated ? 'style="animation-delay: 0.3s"' : ''}>
            ${title}
          </h1>
          
          <!-- Subtitle -->
          ${subtitle ? `
            <p class="${subtitleClasses} ${animated ? 'animate-fade-in-up' : ''}"
               ${animated ? 'style="animation-delay: 0.4s"' : ''}>
              ${subtitle}
            </p>
          ` : ''}
          
          <!-- Call-to-Actions -->
          ${ctaButtons.length > 0 ? `
            <div class="${ctaContainerClasses} ${animated ? 'animate-fade-in-up' : ''}"
                 ${animated ? 'style="animation-delay: 0.5s"' : ''}>
              ${ctaButtons.join('')}
            </div>
          ` : ''}
        </div>
        
        <!-- Media Content -->
        ${media && variant !== 'minimal' ? `
          <div class="${animated ? 'animate-fade-in' : ''}" 
               ${animated ? 'style="animation-delay: 0.6s"' : ''}>
            ${generateHeroMedia(media, mediaClasses)}
          </div>
        ` : ''}
      </div>
      
      <!-- Scroll Indicator -->
      ${showScrollIndicator ? generateScrollIndicator() : ''}
    </section>

    <!-- Hero Styles -->
    <style>
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes fadeInUp {
        from { 
          opacity: 0; 
          transform: translateY(10px); 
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
      
      /* Responsive typography */
      @media (max-width: 640px) {
        .text-balance {
          text-wrap: balance;
        }
      }
      
      /* Focus styles for accessibility */
      [data-primary-cta]:focus,
      [data-secondary-cta]:focus {
        outline: 2px solid hsl(var(--ring));
        outline-offset: 2px;
      }
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        .bg-gradient-to-r {
          background: hsl(var(--foreground)) !important;
          -webkit-background-clip: unset !important;
          background-clip: unset !important;
          color: hsl(var(--background)) !important;
        }
      }
      
      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        .animate-fade-in,
        .animate-fade-in-up,
        .animate-bounce {
          animation: none !important;
          opacity: 1 !important;
          transform: none !important;
        }
      }
    </style>
  `.trim();
};