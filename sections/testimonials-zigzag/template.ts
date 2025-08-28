/**
 * @fileoverview Zigzag Testimonials component HTML template generator
 */

import { ZigzagTestimonialsProps, ZigzagTestimonial } from './types';
import { layoutVariants, cardStyleVariants, sizeVariants, themeVariants, backgroundPatterns, animations } from './variants';

/**
 * Generate star rating HTML
 */
function generateStarRating(rating: number): string {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  
  for (let i = 0; i < fullStars; i++) {
    stars.push(`
      <svg class="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
      </svg>
    `);
  }
  
  if (hasHalfStar) {
    stars.push(`
      <svg class="w-5 h-5 text-yellow-400" viewBox="0 0 20 20">
        <defs>
          <linearGradient id="half">
            <stop offset="50%" stop-color="currentColor"/>
            <stop offset="50%" stop-color="transparent"/>
          </linearGradient>
        </defs>
        <path fill="url(#half)" stroke="currentColor" stroke-width="1" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
      </svg>
    `);
  }
  
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(`
      <svg class="w-5 h-5 text-gray-300" viewBox="0 0 20 20">
        <path stroke="currentColor" stroke-width="1" fill="none" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
      </svg>
    `);
  }
  
  return stars.join('');
}

/**
 * Get social icon SVG
 */
function getSocialIcon(platform: string): string {
  const icons: Record<string, string> = {
    twitter: '<path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>',
    linkedin: '<path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>'
  };
  
  return icons[platform] || icons.twitter;
}

/**
 * Generate testimonial card HTML
 */
function generateTestimonialCard(
  testimonial: ZigzagTestimonial, 
  index: number,
  cardStyle: string,
  showOptions: any,
  animation: any
): string {
  const {
    name,
    role,
    company,
    quote,
    avatar,
    rating,
    companyLogo,
    verified,
    socialLink,
    socialPlatform,
    date,
    featured,
    tags,
    accentColor
  } = testimonial;
  
  const animationClass = animation?.enabled ? `animate-${animation.type}-in` : '';
  const animationDelay = animation?.stagger ? `style="animation-delay: ${index * animation.stagger}ms"` : '';
  
  return `
    <div class="${cardStyle} ${animationClass} ${featured ? 'ring-2 ring-primary' : ''}" 
         ${animationDelay}
         ${accentColor ? `style="--accent-color: ${accentColor}"` : ''}
         data-testimonial-index="${index}">
      
      ${featured ? '<div class="absolute -top-3 -right-3 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">Featured</div>' : ''}
      
      <!-- Quote -->
      <div class="relative">
        ${showOptions.showQuoteMarks ? `
          <svg class="absolute -top-2 -left-2 w-8 h-8 text-primary/20" fill="currentColor" viewBox="0 0 32 32">
            <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z"/>
          </svg>
        ` : ''}
        
        <blockquote class="relative text-foreground">
          <p class="${showOptions.showQuoteMarks ? 'pl-6' : ''}">${quote}</p>
        </blockquote>
      </div>
      
      <!-- Rating -->
      ${showOptions.showRatings && rating ? `
        <div class="flex items-center gap-1 mt-4">
          ${generateStarRating(rating)}
          <span class="text-sm text-muted-foreground ml-2">${rating.toFixed(1)}</span>
        </div>
      ` : ''}
      
      <!-- Tags -->
      ${tags && tags.length > 0 ? `
        <div class="flex flex-wrap gap-2 mt-4">
          ${tags.map(tag => `
            <span class="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
              ${tag}
            </span>
          `).join('')}
        </div>
      ` : ''}
      
      <!-- Author Info -->
      <div class="mt-6 flex items-start justify-between">
        <div class="flex items-center gap-3">
          ${showOptions.showAvatars ? `
            <div class="relative">
              ${avatar ? `
                <img src="${avatar}" 
                     alt="${name}" 
                     class="w-12 h-12 rounded-full object-cover ring-2 ring-background"
                     loading="lazy" />
              ` : `
                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                  ${name.charAt(0).toUpperCase()}
                </div>
              `}
              ${verified ? `
                <div class="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-0.5">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                </div>
              ` : ''}
            </div>
          ` : ''}
          
          <div>
            <div class="font-semibold text-foreground">${name}</div>
            ${role || company ? `
              <div class="text-sm text-muted-foreground">
                ${role ? role : ''}${role && company ? ' at ' : ''}${company ? company : ''}
              </div>
            ` : ''}
            ${showOptions.showDates && date ? `
              <div class="text-xs text-muted-foreground mt-1">${date}</div>
            ` : ''}
          </div>
        </div>
        
        <!-- Company Logo or Social Link -->
        <div class="flex items-center gap-2">
          ${showOptions.showCompanyLogos && companyLogo ? `
            <img src="${companyLogo}" 
                 alt="${company}" 
                 class="h-6 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
                 loading="lazy" />
          ` : ''}
          
          ${showOptions.showSocialLinks && socialLink ? `
            <a href="${socialLink}" 
               target="_blank" 
               rel="noopener noreferrer"
               class="text-muted-foreground hover:text-primary transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                ${getSocialIcon(socialPlatform || 'twitter')}
              </svg>
            </a>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

/**
 * Generate background pattern SVG
 */
function generateBackgroundPattern(type: string, color: string = '#000000', opacity: number = 0.1): string {
  if (type === 'none') return '';
  
  const pattern = backgroundPatterns[type];
  if (!pattern) return '';
  
  return `
    <svg class="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${pattern}
      </defs>
      <rect width="100%" height="100%" fill="url(#${type})" style="color: ${color}; opacity: ${opacity}" />
    </svg>
  `;
}

/**
 * Generate HTML template for Zigzag Testimonials component
 */
export const zigzagTestimonialsTemplate = (props: ZigzagTestimonialsProps): string => {
  const {
    title,
    subtitle,
    tagline,
    testimonials,
    variant = 'zigzag',
    cardStyle = 'modern',
    size = 'md',
    theme = 'light',
    columns = 2,
    gap = 'md',
    showAvatars = true,
    showRatings = true,
    showCompanyLogos = false,
    showSocialLinks = false,
    showDates = false,
    showQuoteMarks = true,
    animation = { enabled: true, type: 'fade', stagger: 100 },
    background = { type: 'none' },
    maxItems,
    carousel = false,
    autoPlay = false,
    autoPlayInterval = 5000,
    showDots = true,
    showArrows = true,
    containerClassName = '',
    cardClassName = '',
    sectionId = 'testimonials',
    className = ''
  } = props;
  
  // Get variant styles
  const layoutStyle = layoutVariants[variant] || layoutVariants.zigzag;
  const cardStyleConfig = cardStyleVariants[cardStyle] || cardStyleVariants.modern;
  const sizeStyle = sizeVariants[size] || sizeVariants.md;
  const themeStyle = themeVariants[theme] || themeVariants.light;
  
  // Filter testimonials if maxItems is set
  const displayTestimonials = maxItems ? testimonials.slice(0, maxItems) : testimonials;
  
  // Build card classes
  const cardClasses = [
    cardStyleConfig.base,
    cardStyleConfig.hover,
    cardStyleConfig.shadow,
    cardStyleConfig.border,
    cardStyleConfig.background,
    sizeStyle.card,
    cardClassName
  ].filter(Boolean).join(' ');
  
  // Build container classes
  const containerClasses = [
    layoutStyle.container,
    sizeStyle.container,
    themeStyle.container,
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Show options object
  const showOptions = {
    showAvatars,
    showRatings,
    showCompanyLogos,
    showSocialLinks,
    showDates,
    showQuoteMarks
  };
  
  // Generate testimonial cards
  const testimonialCards = displayTestimonials.map((testimonial, index) => 
    generateTestimonialCard(testimonial, index, cardClasses, showOptions, animation)
  ).join('');
  
  return `
    <!-- Zigzag Testimonials Section -->
    <section id="${sectionId}" 
             class="${containerClasses}"
             data-nexite-component="testimonials-zigzag"
             data-nexite-variant="${variant}"
             data-nexite-version="1.0.0"
             role="region"
             aria-label="Customer Testimonials">
      
      <!-- Background Pattern -->
      ${background.type !== 'none' ? `
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          ${generateBackgroundPattern(background.type, background.color, background.opacity)}
        </div>
      ` : ''}
      
      <!-- Header -->
      ${title || subtitle || tagline ? `
        <div class="text-center mb-12 lg:mb-16 relative z-10">
          ${tagline ? `
            <p class="text-sm font-medium text-primary uppercase tracking-wide mb-2">
              ${tagline}
            </p>
          ` : ''}
          
          ${title ? `
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold ${themeStyle.text} mb-4">
              ${title}
            </h2>
          ` : ''}
          
          ${subtitle ? `
            <p class="text-lg sm:text-xl ${themeStyle.muted} max-w-3xl mx-auto">
              ${subtitle}
            </p>
          ` : ''}
        </div>
      ` : ''}
      
      <!-- Testimonials Grid/Container -->
      ${carousel ? `
        <!-- Carousel Mode -->
        <div class="relative max-w-7xl mx-auto">
          <div class="overflow-hidden">
            <div class="flex transition-transform duration-500" data-carousel-container>
              ${testimonialCards}
            </div>
          </div>
          
          ${showArrows ? `
            <!-- Navigation Arrows -->
            <button class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 bg-background rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow" data-carousel-prev>
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
              </svg>
            </button>
            <button class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 bg-background rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow" data-carousel-next>
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          ` : ''}
          
          ${showDots ? `
            <!-- Navigation Dots -->
            <div class="flex justify-center gap-2 mt-8" data-carousel-dots>
              ${displayTestimonials.map((_, index) => `
                <button class="w-2 h-2 rounded-full bg-muted-foreground/30 hover:bg-muted-foreground/50 transition-colors ${index === 0 ? 'bg-primary' : ''}" 
                        data-carousel-dot="${index}"></button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      ` : `
        <!-- Grid/List Mode -->
        <div class="${layoutStyle.grid} ${layoutStyle.pattern} ${sizeStyle.gap}">
          ${testimonialCards}
        </div>
      `}
    </section>
    
    <!-- Styles and Animations -->
    <style>
      ${animations}
      
      /* Custom accent color support */
      [data-testimonial-index] {
        --accent-color: hsl(var(--primary));
      }
      
      /* Responsive adjustments */
      @media (max-width: 640px) {
        .zigzag-pattern > *:nth-child(even) {
          transform: translateX(0) !important;
          margin-right: 0 !important;
        }
      }
      
      /* Carousel styles */
      [data-carousel-container] {
        scroll-snap-type: x mandatory;
      }
      
      [data-carousel-container] > * {
        scroll-snap-align: start;
        flex-shrink: 0;
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        .glassmorphism {
          background: hsl(var(--card)) !important;
          border: 2px solid hsl(var(--border)) !important;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        .animate-float,
        .animate-fade-in,
        .animate-slide-in,
        .animate-scale-in {
          animation: none !important;
        }
      }
    </style>
    
    ${carousel && autoPlay ? `
      <!-- Auto-play Script -->
      <script>
        (function() {
          const container = document.querySelector('[data-carousel-container]');
          const dots = document.querySelectorAll('[data-carousel-dot]');
          let currentIndex = 0;
          
          function nextSlide() {
            currentIndex = (currentIndex + 1) % ${displayTestimonials.length};
            updateCarousel();
          }
          
          function updateCarousel() {
            container.style.transform = \`translateX(-\${currentIndex * 100}%)\`;
            dots.forEach((dot, index) => {
              dot.classList.toggle('bg-primary', index === currentIndex);
              dot.classList.toggle('bg-muted-foreground/30', index !== currentIndex);
            });
          }
          
          ${autoPlay ? `setInterval(nextSlide, ${autoPlayInterval});` : ''}
          
          document.querySelector('[data-carousel-prev]')?.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + ${displayTestimonials.length}) % ${displayTestimonials.length};
            updateCarousel();
          });
          
          document.querySelector('[data-carousel-next]')?.addEventListener('click', nextSlide);
          
          dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
              currentIndex = index;
              updateCarousel();
            });
          });
        })();
      </script>
    ` : ''}
  `.trim();
};