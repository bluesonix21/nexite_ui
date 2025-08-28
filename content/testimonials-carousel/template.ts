/**
 * @fileoverview Testimonials Carousel template generator
 * Creates customer testimonials slider
 */

import { TestimonialsCarouselProps, Testimonial } from './types';
import { 
  layoutVariants, 
  styleVariants,
  navigationStyles,
  animationConfigs,
  spacingClasses,
  paddingPresets,
  maxWidthClasses,
  cardShadowClasses
} from './variants';

/**
 * Generates rating stars
 */
function generateRating(rating: number, style: string, ratingStyle?: string): string {
  if (!rating) return '';
  
  const maxRating = 5;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  
  const starIcon = ratingStyle === 'hearts' ? '♥' : 
                   ratingStyle === 'circles' ? '●' : 
                   ratingStyle === 'numbers' ? rating.toString() : '★';
  
  if (ratingStyle === 'numbers') {
    return `<span class="${style} font-bold">${rating}/5</span>`;
  }
  
  const stars = [];
  for (let i = 0; i < maxRating; i++) {
    if (i < fullStars) {
      stars.push(`<span class="${style}">${starIcon}</span>`);
    } else if (i === fullStars && hasHalfStar) {
      stars.push(`<span class="${style} opacity-50">${starIcon}</span>`);
    } else {
      stars.push(`<span class="text-gray-300 dark:text-gray-600">${starIcon}</span>`);
    }
  }
  
  return `<div class="flex gap-1">${stars.join('')}</div>`;
}

/**
 * Generates author section
 */
function generateAuthor(testimonial: Testimonial, props: TestimonialsCarouselProps, style: any): string {
  return `
    <div class="${style.author} flex items-center gap-4">
      ${props.showAvatars !== false && testimonial.avatar ? `
        <img src="${testimonial.avatar}" alt="${testimonial.author}" 
          class="${style.avatar} ${props.avatarStyle === 'square' ? '' : props.avatarStyle === 'rounded' ? 'rounded-lg' : 'rounded-full'} object-cover">
      ` : ''}
      
      <div class="${props.layout === 'single' || props.layout === 'quotes' ? 'text-center' : ''}">
        <div class="${style.author}">${testimonial.author}</div>
        
        ${testimonial.role || testimonial.company ? `
          <div class="${style.role}">
            ${testimonial.role ? testimonial.role : ''}
            ${testimonial.role && testimonial.company ? ' at ' : ''}
            ${testimonial.company ? testimonial.company : ''}
          </div>
        ` : ''}
        
        ${props.showDates && testimonial.date ? `
          <div class="text-xs text-gray-400 dark:text-gray-500 mt-1">
            ${props.dateFormat === 'relative' ? 'Posted ' + testimonial.date : testimonial.date}
          </div>
        ` : ''}
      </div>
      
      ${props.showVerifiedBadge && testimonial.verified ? `
        <div class="ml-auto">
          <span class="text-green-500 text-sm flex items-center gap-1">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            Verified
          </span>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates single testimonial card
 */
function generateTestimonialCard(testimonial: Testimonial, props: TestimonialsCarouselProps, index: number): string {
  const layout = props.layout || 'single';
  const style = props.style || 'modern';
  const quoteStyle = props.quoteStyle || 'default';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const shadowClass = cardShadowClasses[props.cardShadow || 'md'];
  
  const content = props.maxContentLength && testimonial.content.length > props.maxContentLength
    ? testimonial.content.substring(0, props.maxContentLength) + '...'
    : testimonial.content;
  
  return `
    <div class="${layoutConfig.item} ${styleConfig.card} ${shadowClass} ${testimonial.className || ''}"
      data-testimonial="${testimonial.id}"
      data-index="${index}">
      
      ${testimonial.badge ? `
        <div class="mb-4">
          <span class="${styleConfig.badge}" ${testimonial.badge.color ? `style="background-color: ${testimonial.badge.color}"` : ''}>
            ${testimonial.badge.text}
          </span>
        </div>
      ` : ''}
      
      ${props.showRatings && testimonial.rating ? `
        <div class="mb-4">
          ${generateRating(testimonial.rating, styleConfig.rating, props.ratingStyle)}
        </div>
      ` : ''}
      
      ${props.showQuoteMarks !== false && layout === 'quotes' ? `
        <div class="${styleConfig.quoteMark} -mt-8 -ml-4">"</div>
      ` : ''}
      
      <div class="${layoutConfig.content} ${styleConfig.content} 
        ${quoteStyle === 'large' ? 'text-xl lg:text-2xl' : 
          quoteStyle === 'italic' ? 'italic' : 
          quoteStyle === 'decorative' ? 'font-serif italic text-lg' : ''}">
        ${props.showQuoteMarks && layout !== 'quotes' ? `
          <span class="${styleConfig.quote} text-2xl mr-2">"</span>
        ` : ''}
        ${content}
        ${props.showQuoteMarks && layout !== 'quotes' ? `
          <span class="${styleConfig.quote} text-2xl ml-2">"</span>
        ` : ''}
        
        ${props.showReadMore && props.maxContentLength && testimonial.content.length > props.maxContentLength ? `
          <button class="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm ml-2"
            data-read-more="${testimonial.id}">
            Read more
          </button>
        ` : ''}
      </div>
      
      ${layout === 'bubbles' ? `<div class="${styleConfig.tail}"></div>` : ''}
      
      ${generateAuthor(testimonial, props, styleConfig)}
      
      ${props.showSource && testimonial.source ? `
        <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <a href="${testimonial.source.url || '#'}" 
            class="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2 hover:text-gray-700 dark:hover:text-gray-300"
            ${testimonial.source.url ? 'target="_blank" rel="noopener noreferrer"' : ''}>
            ${testimonial.source.icon || ''}
            Posted on ${testimonial.source.name}
          </a>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates navigation controls
 */
function generateNavigation(props: TestimonialsCarouselProps): string {
  const navigation = props.navigation || 'both';
  const navConfig = navigationStyles[navigation];
  
  if (navigation === 'none') return '';
  
  let html = '';
  
  // Arrows
  if (navConfig.showArrows) {
    html += `
      <button class="${navConfig.arrowClass} ${navConfig.prevArrow}" 
        data-carousel-prev aria-label="Previous testimonial">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
      </button>
      <button class="${navConfig.arrowClass} ${navConfig.nextArrow}" 
        data-carousel-next aria-label="Next testimonial">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </button>
    `;
  }
  
  // Dots
  if (navConfig.showDots) {
    html += `
      <div class="${navConfig.dotsContainer}" data-carousel-dots>
        ${props.testimonials.map((_, index) => `
          <button class="${navConfig.dot} ${index === 0 ? navConfig.activeDot : ''}" 
            data-dot="${index}" aria-label="Go to testimonial ${index + 1}"></button>
        `).join('')}
      </div>
    `;
  }
  
  // Thumbnails
  if (navConfig.showThumbnails) {
    html += `
      <div class="${navConfig.thumbnailContainer}" data-carousel-thumbnails>
        ${props.testimonials.map((testimonial, index) => `
          <img src="${testimonial.avatar || 'https://via.placeholder.com/48'}" 
            alt="${testimonial.author}"
            class="${navConfig.thumbnail} ${index === 0 ? navConfig.activeThumbnail : ''}"
            data-thumbnail="${index}">
        `).join('')}
      </div>
    `;
  }
  
  // Numbers
  if (navConfig.showNumbers) {
    html += `
      <div class="${navConfig.numberContainer}" data-carousel-numbers>
        <span data-current>1</span> / <span data-total>${props.testimonials.length}</span>
      </div>
    `;
  }
  
  return html;
}

/**
 * Generates statistics section
 */
function generateStats(props: TestimonialsCarouselProps): string {
  if (!props.stats) return '';
  
  return `
    <div class="grid grid-cols-3 gap-6 text-center mb-12">
      ${props.stats.totalReviews ? `
        <div>
          <div class="text-3xl font-bold text-gray-900 dark:text-white">
            ${props.stats.totalReviews.toLocaleString()}+
          </div>
          <div class="text-sm text-gray-500 dark:text-gray-400">Reviews</div>
        </div>
      ` : ''}
      
      ${props.stats.averageRating ? `
        <div>
          <div class="text-3xl font-bold text-gray-900 dark:text-white">
            ${props.stats.averageRating}
          </div>
          <div class="text-sm text-gray-500 dark:text-gray-400">Average Rating</div>
        </div>
      ` : ''}
      
      ${props.stats.satisfactionRate ? `
        <div>
          <div class="text-3xl font-bold text-gray-900 dark:text-white">
            ${props.stats.satisfactionRate}
          </div>
          <div class="text-sm text-gray-500 dark:text-gray-400">Satisfaction</div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates JavaScript for carousel functionality
 */
function generateScript(props: TestimonialsCarouselProps): string {
  const autoplay = props.autoplay;
  const interval = props.autoplayInterval || 5000;
  const loop = props.loop !== false;
  const animation = props.animation || 'slide';
  
  return `
    <script>
      (function() {
        const carousel = document.querySelector('[data-testimonials-carousel]');
        const track = carousel.querySelector('[data-carousel-track]');
        const items = carousel.querySelectorAll('[data-testimonial]');
        const prevBtn = carousel.querySelector('[data-carousel-prev]');
        const nextBtn = carousel.querySelector('[data-carousel-next]');
        const dots = carousel.querySelectorAll('[data-dot]');
        const thumbnails = carousel.querySelectorAll('[data-thumbnail]');
        
        let currentIndex = 0;
        let autoplayTimer = null;
        const totalItems = items.length;
        
        function updateCarousel() {
          // Update transform
          ${animation === 'slide' ? `
            const offset = -currentIndex * 100;
            track.style.transform = \`translateX(\${offset}%)\`;
          ` : animation === 'fade' ? `
            items.forEach((item, index) => {
              item.style.opacity = index === currentIndex ? '1' : '0';
              item.style.position = index === currentIndex ? 'relative' : 'absolute';
            });
          ` : animation === 'scale' ? `
            items.forEach((item, index) => {
              if (index === currentIndex) {
                item.style.transform = 'scale(1)';
                item.style.opacity = '1';
              } else {
                item.style.transform = 'scale(0.8)';
                item.style.opacity = '0';
              }
            });
          ` : ''}
          
          // Update dots
          dots.forEach((dot, index) => {
            if (index === currentIndex) {
              dot.classList.add('${navigationStyles.dots.activeDot}');
            } else {
              dot.classList.remove('${navigationStyles.dots.activeDot}');
            }
          });
          
          // Update thumbnails
          thumbnails.forEach((thumb, index) => {
            if (index === currentIndex) {
              thumb.classList.add('${navigationStyles.thumbnails.activeThumbnail}');
            } else {
              thumb.classList.remove('${navigationStyles.thumbnails.activeThumbnail}');
            }
          });
          
          // Update numbers
          const currentNum = carousel.querySelector('[data-current]');
          if (currentNum) {
            currentNum.textContent = currentIndex + 1;
          }
          
          ${props.onTestimonialChange ? `
            if (window.${props.onTestimonialChange}) {
              window.${props.onTestimonialChange}(currentIndex, items[currentIndex].dataset.testimonial);
            }
          ` : ''}
        }
        
        function goToNext() {
          currentIndex = ${loop} ? (currentIndex + 1) % totalItems : Math.min(currentIndex + 1, totalItems - 1);
          updateCarousel();
          resetAutoplay();
        }
        
        function goToPrev() {
          currentIndex = ${loop} ? (currentIndex - 1 + totalItems) % totalItems : Math.max(currentIndex - 1, 0);
          updateCarousel();
          resetAutoplay();
        }
        
        function goToIndex(index) {
          currentIndex = index;
          updateCarousel();
          resetAutoplay();
        }
        
        function startAutoplay() {
          ${autoplay ? `
            autoplayTimer = setInterval(goToNext, ${interval});
          ` : ''}
        }
        
        function stopAutoplay() {
          if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
          }
        }
        
        function resetAutoplay() {
          stopAutoplay();
          startAutoplay();
        }
        
        // Event listeners
        prevBtn?.addEventListener('click', goToPrev);
        nextBtn?.addEventListener('click', goToNext);
        
        dots.forEach((dot, index) => {
          dot.addEventListener('click', () => goToIndex(index));
        });
        
        thumbnails.forEach((thumb, index) => {
          thumb.addEventListener('click', () => goToIndex(index));
        });
        
        ${props.pauseOnHover ? `
          carousel.addEventListener('mouseenter', stopAutoplay);
          carousel.addEventListener('mouseleave', startAutoplay);
        ` : ''}
        
        ${props.enableSwipe ? `
          let touchStartX = 0;
          let touchEndX = 0;
          
          carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
          });
          
          carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
          });
          
          function handleSwipe() {
            const threshold = 50;
            if (touchEndX < touchStartX - threshold) goToNext();
            if (touchEndX > touchStartX + threshold) goToPrev();
          }
        ` : ''}
        
        ${props.enableKeyboard ? `
          document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') goToPrev();
            if (e.key === 'ArrowRight') goToNext();
          });
        ` : ''}
        
        // Initialize
        updateCarousel();
        startAutoplay();
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function testimonialsCarouselTemplate(props: TestimonialsCarouselProps): string {
  const layout = props.layout || 'single';
  const style = props.style || 'modern';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'xl';
  const spacing = props.spacing || 'normal';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  const spacingClass = spacingClasses[spacing];
  
  const backgroundStyles = props.background ? {
    'color': `background-color: ${props.background.value}`,
    'gradient': `background: ${props.background.value}`,
    'pattern': `background-image: url('${props.background.value}')`,
    'image': `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`
  }[props.background.type] : '';
  
  // Filter and possibly randomize testimonials
  let displayTestimonials = [...props.testimonials];
  
  if (props.minRating) {
    displayTestimonials = displayTestimonials.filter(t => (t.rating || 0) >= props.minRating!);
  }
  
  if (props.highlightFeatured) {
    displayTestimonials.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }
  
  if (props.randomize) {
    displayTestimonials.sort(() => Math.random() - 0.5);
  }
  
  return `
    <section id="${props.sectionId || 'testimonials'}" 
      class="${paddingClass} ${styleConfig.container} ${props.containerClassName || ''}"
      style="${backgroundStyles}"
      data-testimonials-carousel>
      
      <div class="${maxWidthClass} mx-auto">
        ${props.title || props.subtitle || props.description ? `
          <div class="text-center mb-12">
            ${props.subtitle ? `
              <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                ${props.subtitle}
              </p>
            ` : ''}
            ${props.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                ${props.title}
              </h2>
            ` : ''}
            ${props.description ? `
              <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                ${props.description}
              </p>
            ` : ''}
          </div>
        ` : ''}
        
        ${generateStats(props)}
        
        <div class="${layoutConfig.container} relative">
          <div class="${layoutConfig.wrapper}">
            <div class="${layoutConfig.track} ${spacingClass}" data-carousel-track>
              ${displayTestimonials.map((testimonial, index) => 
                generateTestimonialCard(testimonial, props, index)
              ).join('')}
            </div>
          </div>
          
          ${generateNavigation(props)}
        </div>
        
        ${props.cta ? `
          <div class="text-center mt-12">
            <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">
              ${props.cta.text}
            </p>
            <a href="${props.cta.buttonUrl}" 
              class="inline-block px-8 py-3 font-semibold rounded-lg transition-colors
                ${props.cta.buttonVariant === 'secondary' ? 
                  'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200' :
                  props.cta.buttonVariant === 'outline' ? 
                  'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20' :
                  'bg-blue-600 text-white hover:bg-blue-700'}">
              ${props.cta.buttonText}
            </a>
          </div>
        ` : ''}
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      ${props.parallax ? `
        [data-testimonials-carousel] {
          position: relative;
        }
        
        [data-testimonials-carousel]::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%);
          animation: parallax-float 20s ease-in-out infinite;
        }
        
        @keyframes parallax-float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(120deg); }
          66% { transform: translate(-20px, 20px) rotate(240deg); }
        }
      ` : ''}
    </style>
  `;
}