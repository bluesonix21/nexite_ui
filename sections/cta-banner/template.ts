/**
 * @fileoverview CTA Banner template generator
 * Creates call-to-action banners with various layouts and features
 */

import { CTABannerProps, CTAButton, SocialProof, CTAMedia, UrgencyElement } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  sizeVariants,
  buttonStyles,
  socialProofStyles,
  animationPresets,
  borderRadiusClasses,
  shadowClasses,
  paddingPresets,
  maxWidthClasses,
  textAlignClasses,
  contentAlignClasses,
  urgencyStyles
} from './variants';

/**
 * Generates button HTML
 */
function generateButton(button: CTAButton, style: string, size: string, buttonType: 'primary' | 'secondary' | 'additional' = 'primary'): string {
  if (!button) return '';
  
  const sizeConfig = sizeVariants[size as keyof typeof sizeVariants];
  const buttonStyleConfig = buttonStyles[button.style || buttonType];
  const styleClasses = buttonStyleConfig[style as keyof typeof buttonStyleConfig] || buttonStyleConfig.modern;
  
  const iconHtml = button.icon ? `
    <span class="inline-flex items-center ${button.iconPosition === 'right' ? 'order-2 ml-2' : 'order-1 mr-2'}">
      ${button.icon}
    </span>
  ` : '';
  
  return `
    <button 
      ${button.id ? `id="${button.id}"` : ''}
      class="${styleClasses} ${sizeConfig.button} ${button.className || ''} 
        ${button.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${button.loading ? 'relative' : ''}
        inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200"
      ${button.disabled ? 'disabled' : ''}
      ${button.onClick ? `onclick="${button.onClick}('${button.id || 'button'}')"` : ''}
      ${button.url && !button.onClick ? `onclick="window.${button.newTab ? 'open' : 'location.href = '}('${button.url}'${button.newTab ? ', "_blank"' : ''})"` : ''}
      ${button.trackingId ? `data-tracking-id="${button.trackingId}"` : ''}
      ${button.variant ? `data-variant="${button.variant}"` : ''}>
      
      ${button.loading ? `
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="animate-spin rounded-full h-5 w-5 border-b-2 border-current"></div>
        </div>
        <span class="opacity-0">${button.loadingText || button.text}</span>
      ` : `
        ${button.iconPosition !== 'right' ? iconHtml : ''}
        <span>${button.text}</span>
        ${button.iconPosition === 'right' ? iconHtml : ''}
      `}
    </button>
  `;
}

/**
 * Generates social proof HTML
 */
function generateSocialProof(socialProof: SocialProof[]): string {
  if (!socialProof?.length) return '';
  
  return `
    <div class="social-proof flex flex-wrap items-center gap-6">
      ${socialProof.map(proof => {
        switch (proof.type) {
          case 'testimonial':
            return `
              <div class="${socialProofStyles.testimonial} max-w-md">
                ${proof.testimonial ? `
                  <p class="text-sm text-gray-600 dark:text-gray-400 mb-3 italic">
                    "${proof.testimonial}"
                  </p>
                ` : ''}
                ${proof.author ? `
                  <div class="flex items-center gap-3">
                    ${proof.authorAvatar ? `
                      <img src="${proof.authorAvatar}" alt="${proof.author}" 
                        class="w-8 h-8 rounded-full object-cover">
                    ` : ''}
                    <div>
                      <div class="font-medium text-sm">${proof.author}</div>
                      ${proof.authorTitle ? `
                        <div class="text-xs text-gray-500 dark:text-gray-400">${proof.authorTitle}</div>
                      ` : ''}
                    </div>
                  </div>
                ` : ''}
              </div>
            `;
            
          case 'rating':
            const rating = proof.rating || 5;
            const maxRating = proof.maxRating || 5;
            const stars = Array.from({ length: maxRating }, (_, i) => {
              const filled = i < Math.floor(rating);
              const half = i === Math.floor(rating) && rating % 1 !== 0;
              return `
                <svg class="w-5 h-5 ${filled ? 'text-yellow-400' : half ? 'text-yellow-400' : 'text-gray-300'}" 
                  fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              `;
            }).join('');
            
            return `
              <div class="${socialProofStyles.rating}">
                <div class="flex items-center gap-1">${stars}</div>
                ${proof.value ? `<span class="text-sm font-medium ml-2">${proof.value}</span>` : ''}
                ${proof.label ? `<span class="text-sm text-gray-500 dark:text-gray-400 ml-1">${proof.label}</span>` : ''}
              </div>
            `;
            
          case 'users':
            return `
              <div class="${socialProofStyles.users}">
                ${proof.icon ? `<span class="text-blue-600 dark:text-blue-400">${proof.icon}</span>` : ''}
                <span class="font-bold text-lg">${proof.value?.toLocaleString()}</span>
                <span class="text-gray-600 dark:text-gray-400">${proof.label}</span>
              </div>
            `;
            
          case 'companies':
            return `
              <div class="${socialProofStyles.companies}">
                ${proof.label ? `<span class="text-sm text-gray-500 dark:text-gray-400 mb-3 block">${proof.label}</span>` : ''}
                <div class="flex flex-wrap items-center gap-6">
                  ${proof.logos?.map(logo => `
                    <img src="${logo.src}" alt="${logo.alt}" 
                      class="h-8 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-200"
                      ${logo.url ? `onclick="window.open('${logo.url}', '_blank')" style="cursor: pointer;"` : ''}>
                  `).join('') || ''}
                </div>
              </div>
            `;
            
          case 'features':
            return `
              <div class="${socialProofStyles.features}">
                ${proof.features?.map(feature => `
                  <div class="flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>${feature}</span>
                  </div>
                `).join('') || ''}
              </div>
            `;
            
          case 'badges':
            return `
              <div class="${socialProofStyles.badges}">
                ${proof.badge ? `
                  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium 
                    ${proof.badge.color ? `bg-${proof.badge.color}-100 text-${proof.badge.color}-800 dark:bg-${proof.badge.color}-900/20 dark:text-${proof.badge.color}-400` : 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'}">
                    ${proof.badge.icon ? `<span>${proof.badge.icon}</span>` : ''}
                    <span>${proof.badge.text}</span>
                  </div>
                ` : ''}
              </div>
            `;
            
          default:
            return '';
        }
      }).join('')}
    </div>
  `;
}

/**
 * Generates media HTML
 */
function generateMedia(media: CTAMedia): string {
  if (!media) return '';
  
  const aspectRatioClass = media.aspectRatio ? {
    '1:1': 'aspect-square',
    '4:3': 'aspect-4/3', 
    '16:9': 'aspect-video',
    '3:2': 'aspect-3/2',
    'auto': ''
  }[media.aspectRatio] : '';
  
  const objectFitClass = media.objectFit ? `object-${media.objectFit}` : 'object-cover';
  
  switch (media.type) {
    case 'image':
      return `
        <div class="relative ${aspectRatioClass}">
          <img src="${media.src}" 
            alt="${media.alt || ''}"
            class="w-full h-full ${objectFitClass} rounded-lg"
            ${media.width ? `width="${media.width}"` : ''}
            ${media.height ? `height="${media.height}"` : ''}
            ${media.loading ? `loading="${media.loading}"` : ''}>
          ${media.overlay ? `
            <div class="absolute inset-0 ${media.overlay.type === 'gradient' ? `bg-gradient-to-r ${media.overlay.value}` : 
              media.overlay.type === 'color' ? `bg-${media.overlay.value}` : 
              `bg-[url('${media.overlay.value}')]`} ${media.overlay.opacity ? `opacity-${Math.round(media.overlay.opacity * 100)}` : 'opacity-50'}"></div>
          ` : ''}
        </div>
      `;
      
    case 'video':
      return `
        <div class="relative ${aspectRatioClass}">
          <video class="w-full h-full ${objectFitClass} rounded-lg"
            ${media.poster ? `poster="${media.poster}"` : ''}
            ${media.autoplay ? 'autoplay' : ''}
            ${media.loop ? 'loop' : ''}
            ${media.muted ? 'muted' : ''}
            ${media.controls ? 'controls' : ''}
            ${media.loading ? `preload="${media.loading === 'lazy' ? 'none' : 'metadata'}"` : ''}>
            <source src="${media.src}" type="video/mp4">
            Your browser does not support the video tag.
          </video>
          ${media.overlay ? `
            <div class="absolute inset-0 ${media.overlay.type === 'gradient' ? `bg-gradient-to-r ${media.overlay.value}` : 
              media.overlay.type === 'color' ? `bg-${media.overlay.value}` : 
              `bg-[url('${media.overlay.value}')]`} ${media.overlay.opacity ? `opacity-${Math.round(media.overlay.opacity * 100)}` : 'opacity-50'}"></div>
          ` : ''}
        </div>
      `;
      
    case 'animation':
      return `
        <div class="relative ${aspectRatioClass}">
          <div class="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
            <div class="text-center">
              <div class="animate-pulse text-4xl mb-2">🎬</div>
              <p class="text-sm text-gray-500 dark:text-gray-400">Animation Placeholder</p>
            </div>
          </div>
        </div>
      `;
      
    case 'illustration':
      return `
        <div class="relative ${aspectRatioClass}">
          <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
            <div class="text-center">
              <div class="text-6xl mb-4">🎨</div>
              <p class="text-sm text-gray-500 dark:text-gray-400">Illustration Placeholder</p>
            </div>
          </div>
        </div>
      `;
      
    default:
      return '';
  }
}

/**
 * Generates urgency element HTML
 */
function generateUrgency(urgency: UrgencyElement): string {
  if (!urgency) return '';
  
  const urgencyClass = urgencyStyles[urgency.type];
  
  switch (urgency.type) {
    case 'countdown':
      return `
        <div class="${urgencyClass}" data-countdown="${urgency.endDate}">
          <div class="flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <span class="font-semibold">Limited Time:</span>
            <span class="countdown-timer" data-format="${urgency.format || 'simple'}">
              Loading...
            </span>
          </div>
        </div>
      `;
      
    case 'limited-spots':
      return `
        <div class="${urgencyClass}">
          <span class="font-semibold">
            Only ${urgency.currentCount}/${urgency.maxCount} spots left!
          </span>
        </div>
      `;
      
    case 'limited-time':
      return `
        <div class="${urgencyClass}">
          <span class="font-semibold">${urgency.text || 'Limited Time Offer!'}</span>
        </div>
      `;
      
    case 'stock-counter':
      return `
        <div class="${urgencyClass}">
          <span class="font-semibold">
            ${urgency.currentCount} in stock
          </span>
        </div>
      `;
      
    case 'visitors':
      return `
        <div class="${urgencyClass}">
          <span class="font-semibold">
            ${urgency.currentCount} people viewing this right now
          </span>
        </div>
      `;
      
    default:
      return '';
  }
}

/**
 * Generates form HTML
 */
function generateForm(form: any): string {
  if (!form) return '';
  
  return `
    <form class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-200 dark:border-gray-700 max-w-md w-full"
      ${form.action ? `action="${form.action}"` : ''}
      ${form.method ? `method="${form.method}"` : 'method="POST"'}
      ${form.onSubmit ? `onsubmit="${form.onSubmit}(event)"` : ''}>
      
      <div class="space-y-4">
        ${form.fields?.map((field: any) => {
          switch (field.type) {
            case 'email':
            case 'text':
            case 'tel':
              return `
                <div>
                  ${field.label ? `<label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">${field.label}</label>` : ''}
                  <input type="${field.type}" 
                    name="${field.name}"
                    ${field.placeholder ? `placeholder="${field.placeholder}"` : ''}
                    ${field.required ? 'required' : ''}
                    ${field.validation?.pattern ? `pattern="${field.validation.pattern}"` : ''}
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white">
                </div>
              `;
              
            case 'select':
              return `
                <div>
                  ${field.label ? `<label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">${field.label}</label>` : ''}
                  <select name="${field.name}" 
                    ${field.required ? 'required' : ''}
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white">
                    ${field.placeholder ? `<option value="">${field.placeholder}</option>` : ''}
                    ${field.options?.map((option: any) => `
                      <option value="${option.value}">${option.label}</option>
                    `).join('') || ''}
                  </select>
                </div>
              `;
              
            case 'textarea':
              return `
                <div>
                  ${field.label ? `<label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">${field.label}</label>` : ''}
                  <textarea name="${field.name}"
                    rows="4"
                    ${field.placeholder ? `placeholder="${field.placeholder}"` : ''}
                    ${field.required ? 'required' : ''}
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"></textarea>
                </div>
              `;
              
            case 'checkbox':
              return `
                <div class="flex items-start gap-3">
                  <input type="checkbox" 
                    name="${field.name}"
                    ${field.required ? 'required' : ''}
                    class="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500">
                  ${field.label ? `<label class="text-sm text-gray-700 dark:text-gray-300">${field.label}</label>` : ''}
                </div>
              `;
              
            default:
              return '';
          }
        }).join('') || ''}
        
        <button type="submit" 
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
          ${form.submitText || 'Submit'}
        </button>
        
        ${form.gdprText ? `
          <p class="text-xs text-gray-500 dark:text-gray-400 text-center">
            ${form.gdprText}
            ${form.privacyUrl ? `<a href="${form.privacyUrl}" class="text-blue-600 hover:text-blue-700 underline">Privacy Policy</a>` : ''}
          </p>
        ` : ''}
      </div>
    </form>
  `;
}

/**
 * Generates JavaScript for interactions
 */
function generateScript(props: CTABannerProps): string {
  return `
    <script>
      (function() {
        const banner = document.querySelector('[data-cta-banner]');
        if (!banner) return;
        
        // Button tracking
        banner.querySelectorAll('button[data-tracking-id]').forEach(button => {
          button.addEventListener('click', (e) => {
            const trackingId = button.dataset.trackingId;
            ${props.tracking ? `
              if (window.gtag) {
                window.gtag('event', '${props.tracking.action || 'click'}', {
                  event_category: '${props.tracking.category || 'CTA'}',
                  event_label: '${props.tracking.label || 'Button Click'}',
                  value: ${props.tracking.value || 1}
                });
              }
            ` : ''}
            
            ${props.onButtonClick ? `
              if (window.${props.onButtonClick}) {
                window.${props.onButtonClick}(trackingId, button.textContent.trim());
              }
            ` : ''}
          });
        });
        
        // Countdown timer
        ${props.urgency?.type === 'countdown' ? `
          const countdownElement = banner.querySelector('[data-countdown]');
          if (countdownElement) {
            const endDate = new Date('${props.urgency.endDate}').getTime();
            const timerElement = countdownElement.querySelector('.countdown-timer');
            const format = timerElement.dataset.format || 'simple';
            
            function updateCountdown() {
              const now = new Date().getTime();
              const distance = endDate - now;
              
              if (distance < 0) {
                timerElement.textContent = 'Expired';
                ${props.urgency.onComplete ? `
                  if (window.${props.urgency.onComplete}) {
                    window.${props.urgency.onComplete}();
                  }
                ` : ''}
                return;
              }
              
              const days = Math.floor(distance / (1000 * 60 * 60 * 24));
              const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
              const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
              const seconds = Math.floor((distance % (1000 * 60)) / 1000);
              
              if (format === 'detailed') {
                timerElement.textContent = \`\${days}d \${hours}h \${minutes}m \${seconds}s\`;
              } else if (format === 'compact') {
                timerElement.textContent = \`\${days}:\${hours.toString().padStart(2, '0')}:\${minutes.toString().padStart(2, '0')}:\${seconds.toString().padStart(2, '0')}\`;
              } else {
                timerElement.textContent = \`\${hours}:\${minutes.toString().padStart(2, '0')}:\${seconds.toString().padStart(2, '0')}\`;
              }
            }
            
            updateCountdown();
            setInterval(updateCountdown, ${props.urgency.updateInterval || 1000});
          }
        ` : ''}
        
        // Dismissible banner
        ${props.dismissible?.enabled ? `
          const closeButton = banner.querySelector('[data-close-banner]');
          if (closeButton) {
            closeButton.addEventListener('click', () => {
              banner.style.display = 'none';
              
              ${props.dismissible.hideFor ? `
                const hideUntil = new Date();
                hideUntil.setHours(hideUntil.getHours() + ${props.dismissible.hideFor});
                localStorage.setItem('ctaBannerHidden', hideUntil.toISOString());
              ` : ''}
              
              ${props.onDismiss ? `
                if (window.${props.onDismiss}) {
                  window.${props.onDismiss}();
                }
              ` : ''}
            });
          }
          
          // Check if banner should be hidden
          ${props.dismissible.hideFor ? `
            const hiddenUntil = localStorage.getItem('ctaBannerHidden');
            if (hiddenUntil && new Date() < new Date(hiddenUntil)) {
              banner.style.display = 'none';
            }
          ` : ''}
        ` : ''}
        
        // Sticky positioning
        ${props.sticky?.enabled ? `
          function updateStickyPosition() {
            const rect = banner.getBoundingClientRect();
            const offset = ${props.sticky.offset || 0};
            
            if (window.scrollY > rect.top + offset) {
              banner.classList.add('fixed', '${props.sticky.position === 'bottom' ? 'bottom-0' : 'top-0'}', 'left-0', 'right-0', 'z-50');
              ${props.sticky.position === 'top' ? `banner.style.top = '\\${offset}px';` : `banner.style.bottom = '\\${offset}px';`}
            } else {
              banner.classList.remove('fixed', '${props.sticky.position === 'bottom' ? 'bottom-0' : 'top-0'}', 'left-0', 'right-0', 'z-50');
              banner.style.top = '';
              banner.style.bottom = '';
            }
          }
          
          window.addEventListener('scroll', updateStickyPosition);
          updateStickyPosition();
        ` : ''}
        
        // Exit intent
        ${props.exitIntent?.enabled ? `
          let exitIntentShown = false;
          const onlyOnce = ${props.exitIntent.onlyOnce || false};
          
          document.addEventListener('mouseleave', (e) => {
            if (exitIntentShown && onlyOnce) return;
            if (e.clientY <= ${props.exitIntent.sensitivity || 10}) {
              banner.classList.add('animate-bounce');
              exitIntentShown = true;
              
              setTimeout(() => {
                banner.classList.remove('animate-bounce');
              }, 1000);
            }
          });
        ` : ''}
        
        // Form submission
        const form = banner.querySelector('form');
        if (form) {
          form.addEventListener('submit', (e) => {
            ${props.form?.onSubmit ? `
              e.preventDefault();
              if (window.${props.form.onSubmit}) {
                window.${props.form.onSubmit}(new FormData(form));
              }
            ` : ''}
            
            ${props.onFormSubmit ? `
              if (window.${props.onFormSubmit}) {
                window.${props.onFormSubmit}(new FormData(form));
              }
            ` : ''}
          });
        }
        
        // Media interactions
        const video = banner.querySelector('video');
        if (video) {
          video.addEventListener('play', () => {
            ${props.onMediaPlay ? `
              if (window.${props.onMediaPlay}) {
                window.${props.onMediaPlay}('video', video.src);
              }
            ` : ''}
          });
        }
        
        // View tracking
        ${props.onView ? `
          const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                if (window.${props.onView}) {
                  window.${props.onView}('${props.sectionId || 'cta-banner'}');
                }
                observer.unobserve(entry.target);
              }
            });
          });
          observer.observe(banner);
        ` : ''}
        
        // A/B testing
        ${props.abTest ? `
          banner.dataset.variant = '${props.abTest.variant}';
          banner.dataset.testId = '${props.abTest.testId}';
        ` : ''}
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function ctaBannerTemplate(props: CTABannerProps): string {
  const layout = props.layout || 'horizontal';
  const style = props.style || 'modern';
  const size = props.size || 'md';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'xl';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  const textAlignClass = textAlignClasses[props.textAlign || 'center'];
  const contentAlignClass = contentAlignClasses[props.contentAlign || 'center'];
  
  const backgroundStyles = props.background ? {
    'color': `background-color: ${props.background.value}`,
    'gradient': `background: ${props.background.value}`,
    'image': `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`,
    'video': '',
    'pattern': `background-image: url('${props.background.value}'); background-repeat: repeat;`
  }[props.background.type] : '';
  
  const borderStyles = props.border?.enabled ? 
    `border-${props.border.width || 1} border-${props.border.style || 'solid'} border-${props.border.color || 'gray-200'} ${borderRadiusClasses[props.border.radius || 'lg']}` : '';
  
  const shadowClass = shadowClasses[props.shadow || 'none'];
  const animationClass = props.animations?.enabled ? animationPresets[props.animations.type || 'fade'] : '';
  
  // Button generation
  const primaryButtonHtml = props.primaryButton ? generateButton(props.primaryButton, style, size, 'primary') : '';
  const secondaryButtonHtml = props.secondaryButton ? generateButton(props.secondaryButton, style, size, 'secondary') : '';
  const additionalButtonsHtml = props.additionalButtons?.map(button => generateButton(button, style, size, 'additional')).join('') || '';
  
  return `
    <section id="${props.sectionId || 'cta-banner'}" 
      class="${paddingClass} ${props.containerClassName || ''} ${styleConfig.container} ${borderStyles} ${shadowClass} ${animationClass}"
      style="${backgroundStyles}"
      data-cta-banner
      ${props.accessibility?.role ? `role="${props.accessibility.role}"` : ''}
      ${props.accessibility?.ariaLabel ? `aria-label="${props.accessibility.ariaLabel}"` : ''}>
      
      ${props.background?.type === 'image' && props.background.overlay ? `
        <div class="absolute inset-0 ${props.background.overlay.type === 'gradient' ? `bg-gradient-to-r ${props.background.overlay.value}` : `bg-${props.background.overlay.value}`} ${props.background.overlay.opacity ? `opacity-${Math.round(props.background.overlay.opacity * 100)}` : 'opacity-50'}"></div>
      ` : ''}
      
      ${props.dismissible?.enabled && props.dismissible.showCloseButton ? `
        <button class="absolute ${props.dismissible.closeButtonPosition === 'top-left' ? 'top-4 left-4' : 'top-4 right-4'} 
          text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 z-10"
          data-close-banner>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      ` : ''}
      
      <div class="${maxWidthClass} mx-auto relative z-10">
        <div class="${layoutConfig.container} ${contentAlignClass}">
          
          ${layout === 'overlay' && props.media ? `
            <div class="${layoutConfig.media}">
              ${generateMedia(props.media)}
              ${layoutConfig.overlay ? `<div class="${layoutConfig.overlay}"></div>` : ''}
            </div>
          ` : ''}
          
          <div class="${layoutConfig.content} ${props.contentClassName || ''} ${textAlignClass}">
            ${props.urgency ? generateUrgency(props.urgency) : ''}
            
            ${props.subheading ? `
              <p class="${styleConfig.subheading} ${sizeConfig.subheading} ${props.headlineClassName || ''} mb-2">
                ${props.subheading}
              </p>
            ` : ''}
            
            ${props.headline ? `
              <h2 class="${styleConfig.headline} ${sizeConfig.headline} ${props.headlineClassName || ''} mb-4">
                ${props.headline}
              </h2>
            ` : ''}
            
            ${props.description ? `
              <p class="${styleConfig.description} ${sizeConfig.description} ${props.descriptionClassName || ''} mb-6">
                ${props.description}
              </p>
            ` : ''}
            
            ${props.form ? generateForm(props.form) : `
              <div class="${layoutConfig.buttons} ${props.buttonsClassName || ''} mb-6">
                ${primaryButtonHtml}
                ${secondaryButtonHtml}
                ${additionalButtonsHtml}
              </div>
            `}
            
            ${props.socialProof ? `
              <div class="${layoutConfig.socialProof}">
                ${generateSocialProof(props.socialProof)}
              </div>
            ` : ''}
          </div>
          
          ${layout !== 'overlay' && layout !== 'minimal' && props.media ? `
            <div class="${layoutConfig.media} ${props.mediaClassName || ''}">
              ${generateMedia(props.media)}
            </div>
          ` : ''}
        </div>
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      ${props.animations?.enabled ? `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes zoom-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes bounce-in {
          0% { opacity: 0; transform: scale(0.3); }
          50% { opacity: 1; transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
        
        .animate-fade-in { animation: fade-in ${props.animations.duration || 600}ms ease-out ${props.animations.delay || 0}ms both; }
        .animate-slide-up { animation: slide-up ${props.animations.duration || 600}ms ease-out ${props.animations.delay || 0}ms both; }
        .animate-zoom-in { animation: zoom-in ${props.animations.duration || 600}ms ease-out ${props.animations.delay || 0}ms both; }
        .animate-bounce-in { animation: bounce-in ${props.animations.duration || 600}ms ease-out ${props.animations.delay || 0}ms both; }
      ` : ''}
      
      /* Aspect ratio utilities */
      .aspect-square { aspect-ratio: 1 / 1; }
      .aspect-4\/3 { aspect-ratio: 4 / 3; }
      .aspect-video { aspect-ratio: 16 / 9; }
      .aspect-3\/2 { aspect-ratio: 3 / 2; }
      
      /* Backdrop blur support */
      .backdrop-blur {
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
      }
      
      .backdrop-blur-xl {
        backdrop-filter: blur(24px);
        -webkit-backdrop-filter: blur(24px);
      }
      
      /* Custom shadows for neumorphic style */
      .shadow-neumorphic {
        box-shadow: 20px 20px 60px #bebebe, -20px -20px 60px #ffffff;
      }
      
      .shadow-neumorphic-dark {
        box-shadow: 20px 20px 60px #1a1a1a, -20px -20px 60px #2a2a2a;
      }
      
      /* Gradient text support */
      .bg-gradient-to-r {
        background-image: linear-gradient(to right, var(--tw-gradient-stops));
      }
      
      /* Button hover effects */
      button {
        transform-origin: center;
        transition: all 0.2s ease-in-out;
      }
      
      button:hover {
        transform: translateY(-1px);
      }
      
      button:active {
        transform: translateY(0);
      }
      
      /* Responsive video */
      video {
        max-width: 100%;
        height: auto;
      }
      
      /* Loading states */
      .button-loading {
        pointer-events: none;
        opacity: 0.7;
      }
      
      /* Focus management */
      ${props.accessibility?.focusManagement ? `
        [data-cta-banner] button:focus,
        [data-cta-banner] input:focus,
        [data-cta-banner] select:focus,
        [data-cta-banner] textarea:focus {
          outline: 2px solid #3B82F6;
          outline-offset: 2px;
        }
      ` : ''}
    </style>
  `;
}