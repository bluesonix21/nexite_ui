/**
 * @fileoverview Animated Counter template generator
 * Creates numerical animations with various styles
 */

import { AnimatedCounterProps, CounterItem } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  easingFunctions,
  triggerConfigs,
  numberSizes,
  iconSizes,
  gapClasses,
  progressHeights,
  gridColumns
} from './variants';

/**
 * Generates icon HTML
 */
function generateIcon(icon: string | undefined, color: string, size: string): string {
  if (!icon) return '';
  
  const iconMap: Record<string, string> = {
    'users': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>',
    'chart': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>',
    'dollar': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    'trophy': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>',
    'star': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>',
    'clock': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    'rocket': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z"/>',
    'heart': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>'
  };
  
  const iconContent = icon.startsWith('<') ? icon : (iconMap[icon] || iconMap['chart']);
  
  return `
    <svg class="${iconSizes[size]} ${color}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      ${iconContent}
    </svg>
  `;
}

/**
 * Generates progress bar
 */
function generateProgress(item: CounterItem, props: AnimatedCounterProps, style: any): string {
  if (!props.showProgress) return '';
  
  const position = props.progressPosition || 'bottom';
  const height = progressHeights[props.progressHeight || 'medium'];
  
  if (props.variant === 'circular') {
    return `
      <svg class="w-32 h-32" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" 
          stroke-width="10" 
          stroke="${style.progressBg}"
          fill="none"/>
        <circle cx="50" cy="50" r="45" 
          stroke-width="10" 
          stroke="${style.progress}"
          fill="none"
          stroke-dasharray="283"
          stroke-dashoffset="283"
          stroke-linecap="round"
          transform="rotate(-90 50 50)"
          data-progress-circle="${item.id}"/>
      </svg>
    `;
  }
  
  return `
    <div class="w-full ${height} ${style.progressBg} rounded-full overflow-hidden ${
      position === 'top' ? 'mb-4' : position === 'bottom' ? 'mt-4' : ''
    }">
      <div class="${height} ${style.progress} rounded-full transition-all duration-1000 ease-out"
        style="width: 0%"
        data-progress-bar="${item.id}">
      </div>
    </div>
  `;
}

/**
 * Generates single counter item
 */
function generateCounter(item: CounterItem, props: AnimatedCounterProps, index: number): string {
  const variant = props.variant || 'single';
  const style = props.style || 'modern';
  const iconPosition = props.iconPosition || 'top';
  const iconSize = props.iconSize || 'md';
  const numberSize = props.numberSize || 'lg';
  
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const numberSizeClass = numberSizes[numberSize];
  
  const iconHtml = item.icon ? generateIcon(item.icon, item.iconColor || styleConfig.icon, iconSize) : '';
  const progressHtml = generateProgress(item, props, styleConfig);
  
  const delay = props.stagger ? (props.staggerDelay || 100) * index : 0;
  
  return `
    <div class="${layoutConfig.item} ${item.className || ''}"
      data-counter="${item.id}"
      data-counter-index="${index}"
      data-counter-delay="${delay}">
      
      ${props.variant === 'circular' ? `
        <div class="relative inline-block">
          ${progressHtml}
          <div class="${layoutConfig.number}">
      ` : ''}
      
      ${iconPosition === 'top' && iconHtml ? `
        <div class="${layoutConfig.icon}">${iconHtml}</div>
      ` : ''}
      
      <div class="${iconPosition === 'left' ? 'flex items-center gap-3' : iconPosition === 'right' ? 'flex items-center gap-3 flex-row-reverse' : ''}">
        ${iconPosition === 'left' && iconHtml ? iconHtml : ''}
        
        <div>
          ${item.label && variant === 'stacked' ? `
            <div class="${layoutConfig.label} ${styleConfig.label}">${item.label}</div>
          ` : ''}
          
          <div class="${layoutConfig.number} ${numberSizeClass} ${styleConfig.number} ${item.valueColor || ''}"
            data-counter-value="${item.id}"
            data-start="${item.start || 0}"
            data-end="${item.end}"
            data-duration="${item.duration || props.duration || 2000}"
            data-decimals="${item.decimals || 0}"
            data-prefix="${item.prefix || ''}"
            data-suffix="${item.suffix || ''}"
            data-separator="${item.separator !== false ? 'true' : 'false'}"
            data-countdown="${item.countDown ? 'true' : 'false'}"
            ${item.formatter ? `data-formatter="${item.formatter}"` : ''}>
            ${item.prefix || ''}${item.start || 0}${item.suffix || ''}
          </div>
          
          ${item.label && variant !== 'stacked' ? `
            <div class="${layoutConfig.label} ${styleConfig.label}">${item.label}</div>
          ` : ''}
          
          ${item.description ? `
            <div class="${layoutConfig.description} ${styleConfig.description}">${item.description}</div>
          ` : ''}
        </div>
        
        ${iconPosition === 'right' && iconHtml ? iconHtml : ''}
      </div>
      
      ${iconPosition === 'bottom' && iconHtml ? `
        <div class="${layoutConfig.icon} mt-3">${iconHtml}</div>
      ` : ''}
      
      ${props.variant === 'circular' ? `
          </div>
        </div>
      ` : ''}
      
      ${props.variant !== 'circular' && progressHtml ? progressHtml : ''}
    </div>
  `;
}

/**
 * Generates JavaScript for counter animations
 */
function generateScript(props: AnimatedCounterProps): string {
  const trigger = props.trigger || 'viewport';
  const easing = props.easing || 'easeInOut';
  const easingFunction = easingFunctions[easing];
  const triggerConfig = triggerConfigs[trigger];
  
  return `
    <script>
      (function() {
        const counters = document.querySelectorAll('[data-counter-value]');
        const animated = new Set();
        
        // Easing function
        function easeValue(t, b, c, d) {
          // ${easing} easing
          ${easing === 'linear' ? 't /= d; return c * t + b;' :
            easing === 'easeIn' ? 't /= d; return c * t * t + b;' :
            easing === 'easeOut' ? 't /= d; return c * t * (2 - t) + b;' :
            easing === 'easeInOut' ? 't /= d; if (t < 0.5) return 2 * c * t * t + b; return c * (1 - Math.pow(-2 * t + 2, 2) / 2) + b;' :
            easing === 'bounce' ? 't /= d; const n1 = 7.5625; const d1 = 2.75; if (t < 1 / d1) return c * n1 * t * t + b; else if (t < 2 / d1) return c * (n1 * (t -= 1.5 / d1) * t + 0.75) + b; else if (t < 2.5 / d1) return c * (n1 * (t -= 2.25 / d1) * t + 0.9375) + b; else return c * (n1 * (t -= 2.625 / d1) * t + 0.984375) + b;' :
            't /= d; return c * t * t + b;'}
        }
        
        // Format number with separator
        function formatNumber(num, decimals, separator) {
          const parts = num.toFixed(decimals).split('.');
          if (separator) {
            parts[0] = parts[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',');
          }
          return parts.join('.');
        }
        
        // Animate counter
        function animateCounter(element) {
          if (animated.has(element)) return;
          animated.add(element);
          
          const start = parseFloat(element.dataset.start);
          const end = parseFloat(element.dataset.end);
          const duration = parseInt(element.dataset.duration);
          const decimals = parseInt(element.dataset.decimals);
          const prefix = element.dataset.prefix;
          const suffix = element.dataset.suffix;
          const separator = element.dataset.separator === 'true';
          const countdown = element.dataset.countdown === 'true';
          const formatter = element.dataset.formatter;
          
          const counterId = element.dataset.counterId;
          const progressBar = document.querySelector(\`[data-progress-bar="\\${counterId}"]\`);
          const progressCircle = document.querySelector(\`[data-progress-circle="\\${counterId}"]\`);
          
          let startTime = null;
          const startValue = countdown ? end : start;
          const endValue = countdown ? start : end;
          
          function updateCounter(timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const currentValue = easeValue(progress, startValue, endValue - startValue, 1);
            
            if (formatter && window[formatter]) {
              element.textContent = window[formatter](currentValue);
            } else {
              element.textContent = prefix + formatNumber(currentValue, decimals, separator) + suffix;
            }
            
            // Update progress indicators
            if (progressBar) {
              progressBar.style.width = (progress * 100) + '%';
            }
            if (progressCircle) {
              const circumference = 283;
              progressCircle.style.strokeDashoffset = circumference - (progress * circumference);
            }
            
            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              // Animation complete
              ${props.pulseOnComplete ? `
                element.classList.add('animate-pulse');
                setTimeout(() => element.classList.remove('animate-pulse'), 1000);
              ` : ''}
              
              ${props.onCounterComplete ? `
                if (window.${props.onCounterComplete}) {
                  window.${props.onCounterComplete}(counterId);
                }
              ` : ''}
              
              // Check if all counters are complete
              if (animated.size === counters.length) {
                ${props.onAllComplete ? `
                  if (window.${props.onAllComplete}) {
                    window.${props.onAllComplete}();
                  }
                ` : ''}
                
                ${props.loop ? `
                  setTimeout(() => {
                    animated.clear();
                    counters.forEach(counter => {
                      const start = parseFloat(counter.dataset.start);
                      const prefix = counter.dataset.prefix;
                      const suffix = counter.dataset.suffix;
                      counter.textContent = prefix + start + suffix;
                      
                      const counterId = counter.dataset.counterId;
                      const progressBar = document.querySelector(\`[data-progress-bar="\\${counterId}"]\`);
                      const progressCircle = document.querySelector(\`[data-progress-circle="\\${counterId}"]\`);
                      if (progressBar) progressBar.style.width = '0%';
                      if (progressCircle) progressCircle.style.strokeDashoffset = '283';
                    });
                    ${trigger === 'viewport' ? 'observeCounters();' : 'startAnimation();'}
                  }, ${props.loopDelay || 3000});
                ` : ''}
              }
            }
          }
          
          ${props.onCounterStart ? `
            if (window.${props.onCounterStart}) {
              window.${props.onCounterStart}(counterId);
            }
          ` : ''}
          
          const delay = parseInt(element.closest('[data-counter]').dataset.counterDelay) || 0;
          setTimeout(() => requestAnimationFrame(updateCounter), delay);
        }
        
        // Start animation based on trigger
        ${trigger === 'viewport' ? `
          function observeCounters() {
            const observer = new IntersectionObserver((entries) => {
              entries.forEach(entry => {
                if (entry.isIntersecting) {
                  const counter = entry.target.querySelector('[data-counter-value]');
                  if (counter && !animated.has(counter)) {
                    animateCounter(counter);
                  }
                }
              });
            }, {
              threshold: ${props.triggerThreshold || 0.5},
              rootMargin: '0px'
            });
            
            document.querySelectorAll('[data-counter]').forEach(el => {
              observer.observe(el);
            });
          }
          observeCounters();
        ` : trigger === 'immediate' || trigger === 'delay' ? `
          function startAnimation() {
            setTimeout(() => {
              counters.forEach(counter => animateCounter(counter));
            }, ${trigger === 'delay' ? (props.triggerDelay || 1000) : 0});
          }
          startAnimation();
        ` : trigger === 'hover' ? `
          document.querySelectorAll('[data-counter]').forEach(el => {
            el.addEventListener('mouseenter', () => {
              const counter = el.querySelector('[data-counter-value]');
              if (counter) animateCounter(counter);
            });
          });
        ` : trigger === 'click' ? `
          document.querySelectorAll('[data-counter]').forEach(el => {
            el.addEventListener('click', () => {
              const counter = el.querySelector('[data-counter-value]');
              if (counter) animateCounter(counter);
            });
          });
        ` : ''}
        
        ${props.soundEnabled ? `
          // Sound effects
          const audioContext = new (window.AudioContext || window.webkitAudioContext)();
          function playSound(type) {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = type === 'tick' ? 800 : type === 'beep' ? 1000 : type === 'coin' ? 1200 : 600;
            gainNode.gain.value = 0.1;
            
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.05);
          }
        ` : ''}
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function animatedCounterTemplate(props: AnimatedCounterProps): string {
  const variant = props.variant || 'single';
  const style = props.style || 'modern';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'xl';
  const gap = props.gap || 'normal';
  const columns = props.columns || 3;
  
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const gapClass = gapClasses[gap];
  
  const paddingClasses = {
    'none': '',
    'sm': 'py-8 px-4',
    'md': 'py-12 px-6',
    'lg': 'py-16 px-8',
    'xl': 'py-20 px-12'
  };
  
  const maxWidthClasses = {
    'sm': 'max-w-2xl',
    'md': 'max-w-3xl',
    'lg': 'max-w-5xl',
    'xl': 'max-w-7xl',
    '2xl': 'max-w-[1536px]',
    'full': 'max-w-full'
  };
  
  const backgroundStyles = props.background ? {
    'color': `background-color: ${props.background.value}`,
    'gradient': `background: ${props.background.value}`,
    'pattern': `background-image: url('${props.background.value}')`,
    'animated': `background: ${props.background.value}; animation: gradient-shift 10s ease infinite;`
  }[props.background.type] : '';
  
  const needsGrid = variant === 'grid' || variant === 'cards' || variant === 'circular' || variant === 'dashboard';
  
  return `
    <section id="${props.sectionId || 'animated-counter'}" 
      class="${paddingClasses[padding]} ${styleConfig.container} ${props.containerClassName || ''}"
      style="${backgroundStyles}"
      data-animated-counter>
      
      <div class="${maxWidthClasses[maxWidth]} mx-auto">
        ${props.title || props.subtitle || props.description ? `
          <div class="text-center mb-12 lg:mb-16">
            ${props.subtitle ? `
              <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                ${props.subtitle}
              </p>
            ` : ''}
            ${props.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 ${styleConfig.heading}">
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
        
        <div class="${layoutConfig.container} ${needsGrid ? gridColumns[columns] : ''} ${gapClass} ${props.gridClassName || ''}">
          ${props.counters.map((counter, index) => generateCounter(counter, props, index)).join('')}
        </div>
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      @keyframes gradient-shift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }
      
      .text-shadow-neon {
        text-shadow: 0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor;
      }
      
      .text-shadow-sm {
        text-shadow: 0 0 5px currentColor;
      }
      
      ${props.parallax ? `
        [data-counter] {
          transform: translateY(20px);
          opacity: 0;
          transition: transform 0.6s ease-out, opacity 0.6s ease-out;
        }
        
        [data-counter].in-view {
          transform: translateY(0);
          opacity: 1;
        }
      ` : ''}
      
      ${props.glow ? `
        [data-counter-value] {
          filter: drop-shadow(0 0 20px ${props.glowColor || 'rgba(59, 130, 246, 0.5)'});
        }
      ` : ''}
    </style>
  `;
}