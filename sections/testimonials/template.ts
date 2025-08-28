/**
 * @fileoverview Testimonials component HTML template generator
 * Professional-grade template with comprehensive testimonial features
 */

import { TestimonialsProps, Testimonial } from './types';
import { layoutVariants, styleVariants, themeVariants, columnVariants, spacingVariants, ratingDisplayVariants } from './variants';

/**
 * Generate star rating HTML
 */
function generateStarRating(rating: number, className: string = ''): string {
  const stars = [];
  const maxRating = 5;
  
  for (let i = 1; i <= maxRating; i++) {
    const isFilled = i <= rating;
    const isHalfFilled = i - 0.5 === rating;
    
    stars.push(`
      <svg class="w-4 h-4 ${isFilled ? 'text-yellow-400' : isHalfFilled ? 'text-yellow-400' : 'text-gray-300'}" 
           fill="currentColor" viewBox="0 0 20 20">
        ${isFilled || isHalfFilled ? `
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        ` : `
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        `}
      </svg>
    `);
  }
  
  return `<div class="${className} flex items-center space-x-1">${stars.join('')}</div>`;
}

/**
 * Generate rating display based on type
 */
function generateRatingDisplay(
  rating: number, 
  displayType: TestimonialsProps['ratingDisplay'] = 'stars',
  className: string = ''
): string {
  if (!rating || displayType === 'none') return '';
  
  const baseClasses = ratingDisplayVariants[displayType];
  const combinedClasses = [baseClasses, className].filter(Boolean).join(' ');
  
  switch (displayType) {
    case 'stars':
      return generateStarRating(rating, combinedClasses);
      
    case 'numbers':
      return `<div class="${combinedClasses}">${rating}/5</div>`;
      
    case 'both':
      return `
        <div class="${combinedClasses}">
          ${generateStarRating(rating)}
          <span class="text-sm font-medium text-muted-foreground">${rating}/5</span>
        </div>
      `;
      
    default:
      return generateStarRating(rating, combinedClasses);
  }
}

/**
 * Generate source/platform badge
 */
function generateSourceBadge(source: Testimonial['source'], styleConfig: any): string {
  if (!source) return '';
  
  const platformIcons: Record<string, string> = {
    google: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>`,
    
    trustpilot: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>`,
    
    linkedin: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>`,
    
    twitter: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
    </svg>`
  };
  
  const icon = platformIcons[source.platform] || '';
  const verifiedBadge = source.verified ? `
    <svg class="w-3 h-3 text-blue-500 ml-1" fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
    </svg>
  ` : '';
  
  return `
    <div class="${styleConfig.source} inline-flex items-center">
      ${icon}
      <span class="ml-1 capitalize">${source.platform}</span>
      ${verifiedBadge}
    </div>
  `;
}

/**
 * Generate company logo
 */
function generateCompanyLogo(logo: Testimonial['companyLogo']): string {
  if (!logo) return '';
  
  return `
    <div class="mt-4">
      <img src="${logo.src}" 
           alt="${logo.alt}" 
           class="h-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-300"
           ${logo.width ? `width="${logo.width}"` : ''}
           ${logo.height ? `height="${logo.height}"` : ''}
           loading="lazy" />
    </div>
  `;
}

/**
 * Generate video testimonial
 */
function generateVideoTestimonial(video: Testimonial['video']): string {
  if (!video) return '';
  
  return `
    <div class="relative mb-4 group cursor-pointer">
      <img src="${video.thumbnail || '/api/placeholder/400/200'}" 
           alt="Video testimonial" 
           class="w-full h-48 object-cover rounded-lg" />
      <div class="absolute inset-0 bg-black/30 rounded-lg flex items-center justify-center group-hover:bg-black/40 transition-colors">
        <div class="bg-white/90 rounded-full p-3 group-hover:scale-110 transition-transform">
          <svg class="w-6 h-6 text-gray-800" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
          </svg>
        </div>
      </div>
      ${video.duration ? `
        <div class="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          ${video.duration}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate individual testimonial HTML
 */
function generateTestimonialHTML(
  testimonial: Testimonial,
  index: number,
  variantConfig: any,
  styleConfig: any,
  themeConfig: any,
  props: TestimonialsProps
): string {
  const {
    content,
    author,
    rating,
    date,
    featured = false,
    video,
    companyLogo,
    source,
    type = 'text',
    className = ''
  } = testimonial;
  
  const { 
    ratingDisplay = 'stars', 
    showPhotos = true, 
    showLogos = true, 
    showDates = true, 
    showSources = true,
    animated = true 
  } = props;
  
  // Testimonial classes
  const testimonialClasses = [
    variantConfig.testimonial,
    styleConfig.testimonial,
    themeConfig.testimonial,
    themeConfig.border,
    featured ? 'ring-2 ring-primary/20 bg-primary/5' : '',
    className
  ].filter(Boolean).join(' ');
  
  // Content classes
  const contentClasses = [
    variantConfig.content,
    styleConfig.content,
    themeConfig.content
  ].filter(Boolean).join(' ');
  
  // Author classes
  const authorClasses = [
    variantConfig.author,
    styleConfig.author,
    themeConfig.author
  ].filter(Boolean).join(' ');
  
  // Rating classes
  const ratingClasses = [
    variantConfig.rating,
    styleConfig.rating,
    themeConfig.rating
  ].filter(Boolean).join(' ');
  
  const animationDelay = animated ? `style="animation-delay: ${index * 0.1}s"` : '';
  
  return `
    <div class="${testimonialClasses} ${animated ? 'animate-fade-in-up' : ''}" 
         ${animationDelay}
         data-testimonial-type="${type}"
         data-testimonial-featured="${featured}">
      
      <!-- Quote Icon -->
      ${styleConfig.quote && styleConfig.quote !== 'hidden' ? `
        <div class="${styleConfig.quote}">"</div>
      ` : ''}
      
      <!-- Video Content -->
      ${video ? generateVideoTestimonial(video) : ''}
      
      <!-- Rating -->
      ${rating && ratingDisplay !== 'none' ? generateRatingDisplay(rating, ratingDisplay, ratingClasses) : ''}
      
      <!-- Content -->
      <div class="${contentClasses}">
        "${content}"
      </div>
      
      <!-- Author Info -->
      <div class="${authorClasses}">
        ${showPhotos && author.image ? `
          <img src="${author.image}" 
               alt="${author.name}" 
               class="${variantConfig.image}"
               loading="lazy" />
        ` : ''}
        
        <div class="flex-1">
          <div class="font-medium text-foreground">${author.name}</div>
          ${author.role ? `<div class="text-sm text-muted-foreground">${author.role}</div>` : ''}
          ${author.company ? `<div class="text-sm text-muted-foreground">${author.company}</div>` : ''}
          ${author.location ? `<div class="text-xs text-muted-foreground">${author.location}</div>` : ''}
          
          <!-- Date -->
          ${showDates && date ? `
            <div class="text-xs text-muted-foreground mt-1">${date}</div>
          ` : ''}
        </div>
      </div>
      
      <!-- Source Badge -->
      ${showSources && source ? generateSourceBadge(source, styleConfig) : ''}
      
      <!-- Company Logo -->
      ${showLogos && companyLogo ? generateCompanyLogo(companyLogo) : ''}
    </div>
  `;
}

/**
 * Generate section header HTML
 */
function generateHeader(props: TestimonialsProps, headerClasses: string): string {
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
 * Generate slider navigation
 */
function generateSliderNavigation(variant: string, navigation: TestimonialsProps['navigation']): string {
  if (variant !== 'slider' && variant !== 'carousel') return '';
  if (!navigation?.arrows && !navigation?.dots) return '';
  
  let navHTML = '';
  
  // Navigation arrows
  if (navigation?.arrows) {
    navHTML += `
      <!-- Previous Button -->
      <button class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors z-10 testimonials-prev">
        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
      </button>
      
      <!-- Next Button -->
      <button class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors z-10 testimonials-next">
        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </button>
    `;
  }
  
  // Dots navigation
  if (navigation?.dots) {
    navHTML += `
      <div class="flex justify-center space-x-2 mt-6 testimonials-dots">
        <!-- Dots will be generated by JavaScript -->
      </div>
    `;
  }
  
  return navHTML;
}

/**
 * Generate testimonials grid with proper layout handling
 */
function generateTestimonialsGrid(
  testimonials: Testimonial[],
  props: TestimonialsProps,
  variantConfig: any,
  styleConfig: any,
  themeConfig: any
): string {
  const { 
    variant = 'grid', 
    columns = 3, 
    spacing = { testimonials: 'normal' }, 
    gridClassName = '' 
  } = props;
  
  // Grid classes
  let gridClasses = [
    variantConfig.grid,
    variant === 'grid' || variant === 'cards' || variant === 'wall' ? columnVariants[columns] : '',
    spacing.testimonials ? spacingVariants[spacing.testimonials].grid : spacingVariants.normal.grid,
    gridClassName
  ].filter(Boolean).join(' ');
  
  // Special handling for featured variant
  if (variant === 'featured' && testimonials.length > 0) {
    const [mainTestimonial, ...otherTestimonials] = testimonials;
    
    return `
      <!-- Featured Testimonial -->
      <div class="mb-12">
        ${generateTestimonialHTML(mainTestimonial, 0, {
          ...variantConfig,
          testimonial: 'bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-12 text-center border-2 border-primary/10'
        }, styleConfig, themeConfig, props)}
      </div>
      
      <!-- Other Testimonials -->
      ${otherTestimonials.length > 0 ? `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          ${otherTestimonials.map((testimonial, index) => 
            generateTestimonialHTML(testimonial, index + 1, variantConfig, styleConfig, themeConfig, props)
          ).join('')}
        </div>
      ` : ''}
    `;
  }
  
  // Special handling for single variant
  if (variant === 'single') {
    const testimonial = testimonials[0];
    if (!testimonial) return '';
    
    return generateTestimonialHTML(testimonial, 0, variantConfig, styleConfig, themeConfig, props);
  }
  
  // Regular grid layout
  return `
    <div class="${gridClasses}" data-testimonials-container>
      ${testimonials.map((testimonial, index) => 
        generateTestimonialHTML(testimonial, index, variantConfig, styleConfig, themeConfig, props)
      ).join('')}
    </div>
  `;
}

/**
 * Main template generator function
 */
export const testimonialsTemplate = (props: TestimonialsProps): string => {
  const {
    testimonials,
    variant = 'grid',
    style = 'modern',
    theme = 'light',
    spacing = { section: 'normal' },
    background,
    navigation,
    autoPlay,
    containerClassName = '',
    sectionId = 'testimonials',
    ariaLabel,
    ariaDescribedBy,
    className = ''
  } = props;
  
  if (!testimonials || testimonials.length === 0) {
    return '<!-- No testimonials provided -->';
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
      case 'image':
        return `background-image: url('${background.value}'); background-size: cover; background-position: center;`;
      case 'pattern':
        return `background-image: ${background.value}; opacity: ${background.opacity || 0.1};`;
      case 'solid':
        return `background-color: ${background.value}; opacity: ${background.opacity || 1};`;
      default:
        return '';
    }
  })() : '';
  
  // Auto-play configuration
  const autoPlayConfig = autoPlay?.enabled ? {
    delay: autoPlay.delay || 5000,
    pauseOnHover: autoPlay.pauseOnHover !== false,
    loop: autoPlay.loop !== false
  } : null;
  
  return `
    <!-- Testimonials Section -->
    <section id="${sectionId}"
             class="${sectionClasses}"
             data-nexite-component="testimonials"
             data-nexite-variant="${variant}"
             data-nexite-version="1.0.0"
             ${ariaLabel ? `aria-label="${ariaLabel}"` : ''}
             ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}
             ${autoPlayConfig ? `data-autoplay='${JSON.stringify(autoPlayConfig)}'` : ''}
             role="region">
      
      <!-- Background -->
      ${background ? `
        <div class="absolute inset-0 -z-10" style="${backgroundStyles}">
          ${background.overlay ? '<div class="absolute inset-0 bg-black/20"></div>' : ''}
        </div>
      ` : ''}
      
      <!-- Header -->
      ${generateHeader(props, headerClasses)}
      
      <!-- Testimonials Grid -->
      ${generateTestimonialsGrid(testimonials, props, variantConfig, styleConfig, themeConfig)}
      
      <!-- Navigation -->
      ${generateSliderNavigation(variant, navigation)}
    </section>
    
    <!-- Testimonials Animations & Functionality -->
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
      
      /* Hide scrollbar for slider */
      .scrollbar-hide {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
      .scrollbar-hide::-webkit-scrollbar {
        display: none;
      }
      
      /* Masonry layout for wall variant */
      .columns-1 { column-count: 1; }
      @media (min-width: 768px) {
        .md\\:columns-2 { column-count: 2; }
      }
      @media (min-width: 1024px) {
        .lg\\:columns-3 { column-count: 3; }
      }
      
      /* Hover effects */
      [data-nexite-component="testimonials"] .group:hover {
        transform: translateY(-2px);
      }
      
      /* Focus styles for accessibility */
      [data-nexite-component="testimonials"] button:focus {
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
        
        [data-nexite-component="testimonials"] .group:hover {
          transform: none !important;
        }
      }
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        [data-nexite-component="testimonials"] {
          border: 1px solid currentColor;
        }
      }
    </style>
    
    <!-- Testimonials JavaScript -->
    <script>
      document.addEventListener('DOMContentLoaded', function() {
        const testimonialsSection = document.getElementById('${sectionId}');
        if (!testimonialsSection) return;
        
        const variant = testimonialsSection.getAttribute('data-nexite-variant');
        
        // Initialize slider functionality
        if (variant === 'slider') {
          initializeSlider(testimonialsSection);
        }
        
        // Initialize carousel functionality
        if (variant === 'carousel') {
          initializeCarousel(testimonialsSection);
        }
        
        // Initialize auto-play
        const autoPlayData = testimonialsSection.getAttribute('data-autoplay');
        if (autoPlayData) {
          const config = JSON.parse(autoPlayData);
          initializeAutoPlay(testimonialsSection, config);
        }
      });
      
      function initializeSlider(section) {
        const container = section.querySelector('[data-testimonials-container]');
        const prevBtn = section.querySelector('.testimonials-prev');
        const nextBtn = section.querySelector('.testimonials-next');
        
        if (prevBtn) {
          prevBtn.addEventListener('click', () => {
            container.scrollBy({ left: -320, behavior: 'smooth' });
          });
        }
        
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            container.scrollBy({ left: 320, behavior: 'smooth' });
          });
        }
      }
      
      function initializeCarousel(section) {
        // Carousel logic would be implemented here
        console.log('Carousel initialized for:', section);
      }
      
      function initializeAutoPlay(section, config) {
        if (config.delay && config.delay > 0) {
          setInterval(() => {
            const nextBtn = section.querySelector('.testimonials-next');
            if (nextBtn && config.loop) {
              nextBtn.click();
            }
          }, config.delay);
        }
      }
    </script>
  `.trim();
};