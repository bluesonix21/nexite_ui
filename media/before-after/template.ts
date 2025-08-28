/**
 * @fileoverview Before/After Slider template generator
 * Creates interactive image comparison sliders
 */

import { BeforeAfterProps, BeforeAfterItem } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  handleStyles,
  aspectRatios,
  roundedClasses,
  shadowClasses
} from './variants';

/**
 * Generates handle HTML based on style
 */
function generateHandle(style: string, orientation: string): string {
  const isHorizontal = orientation === 'horizontal';
  const baseClasses = isHorizontal 
    ? 'absolute top-0 bottom-0 w-1 cursor-col-resize'
    : 'absolute left-0 right-0 h-1 cursor-row-resize';
  
  const handleConfig = handleStyles[style] || handleStyles.line;
  
  switch (style) {
    case 'circle':
      return `
        <div class="${baseClasses} flex items-center justify-center">
          <div class="${handleConfig.wrapper}">
            <div class="${handleConfig.inner}">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="${isHorizontal ? 'M8 9l4-4 4 4m0 6l-4 4-4-4' : 'M15 19l-4-4-4 4m0-6l4-4 4 4'}" />
              </svg>
            </div>
          </div>
        </div>
      `;
      
    case 'arrow':
      return `
        <div class="${baseClasses} ${handleConfig.wrapper}">
          <div class="${handleConfig.line}"></div>
          <div class="${handleConfig.arrows}">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8.707 7.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l2-2a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"/>
            </svg>
            <svg class="w-5 h-5 rotate-180" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8.707 7.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l2-2a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"/>
            </svg>
          </div>
        </div>
      `;
      
    case 'custom':
      return `
        <div class="${baseClasses} ${handleConfig.wrapper}">
          <div class="${handleConfig.custom}">
            <div class="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center">
              <span class="text-xs font-bold text-gray-700">DRAG</span>
            </div>
          </div>
        </div>
      `;
      
    default: // line
      return `
        <div class="${baseClasses} ${handleConfig.wrapper}">
          <div class="${handleConfig.line}"></div>
        </div>
      `;
  }
}

/**
 * Generates labels HTML
 */
function generateLabels(item: BeforeAfterItem, position: string, style: string): string {
  if (!item.beforeLabel && !item.afterLabel) return '';
  
  const positionClasses = {
    'top': 'top-4',
    'bottom': 'bottom-4',
    'overlay': 'top-1/2 -translate-y-1/2'
  };
  
  const styleConfig = styleVariants[style];
  
  return `
    ${item.beforeLabel ? `
      <div class="absolute left-4 ${positionClasses[position]} z-20">
        <span class="${styleConfig.labelBefore}">
          ${item.beforeLabel}
        </span>
      </div>
    ` : ''}
    
    ${item.afterLabel ? `
      <div class="absolute right-4 ${positionClasses[position]} z-20">
        <span class="${styleConfig.labelAfter}">
          ${item.afterLabel}
        </span>
      </div>
    ` : ''}
  `;
}

/**
 * Generates stats overlay
 */
function generateStats(item: BeforeAfterItem): string {
  if (!item.stats) return '';
  
  return `
    <div class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
      <div class="grid grid-cols-2 gap-4 text-white">
        ${item.stats.before ? `
          <div>
            <p class="text-xs uppercase tracking-wider mb-2 opacity-80">Before</p>
            ${item.stats.before.map(stat => `
              <div class="flex justify-between text-sm">
                <span class="opacity-80">${stat.label}:</span>
                <span class="font-semibold">${stat.value}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
        
        ${item.stats.after ? `
          <div>
            <p class="text-xs uppercase tracking-wider mb-2 opacity-80">After</p>
            ${item.stats.after.map(stat => `
              <div class="flex justify-between text-sm">
                <span class="opacity-80">${stat.label}:</span>
                <span class="font-semibold">${stat.value}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generates single comparison slider
 */
function generateSlider(item: BeforeAfterItem, props: BeforeAfterProps, index: number = 0): string {
  const variant = props.variant || 'standard';
  const style = props.style || 'modern';
  const orientation = props.orientation || 'horizontal';
  const handleStyle = props.handleStyle || 'line';
  const labelPosition = props.labelPosition || 'top';
  const initialPosition = item.initialPosition || 50;
  const aspectRatio = props.aspectRatio || '16:9';
  const rounded = props.rounded || 'lg';
  const shadow = props.shadow || 'lg';
  
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const aspectClass = aspectRatios[aspectRatio];
  const roundedClass = roundedClasses[rounded];
  const shadowClass = shadowClasses[shadow];
  
  const isHorizontal = orientation === 'horizontal';
  const clipPath = isHorizontal 
    ? `clip-path: inset(0 ${100 - initialPosition}% 0 0)`
    : `clip-path: inset(0 0 ${100 - initialPosition}% 0)`;
  
  return `
    <div class="${layoutConfig.container} ${styleConfig.container} ${roundedClass} ${shadowClass} 
      ${props.sliderClassName || ''}" 
      data-before-after="${index}"
      data-orientation="${orientation}"
      data-position="${initialPosition}">
      
      <div class="relative ${aspectClass} ${layoutConfig.wrapper} overflow-hidden ${roundedClass}">
        <!-- Before Image (Background) -->
        <div class="absolute inset-0 ${layoutConfig.before}">
          <img src="${item.beforeImage}" 
            alt="${item.alt || 'Before'}" 
            class="w-full h-full object-cover ${item.enableZoom ? 'hover:scale-110 transition-transform duration-700' : ''}" />
        </div>
        
        <!-- After Image (Foreground with clip) -->
        <div class="absolute inset-0 ${layoutConfig.after}" 
          style="${clipPath}">
          <img src="${item.afterImage}" 
            alt="${item.alt || 'After'}" 
            class="w-full h-full object-cover ${item.enableZoom ? 'hover:scale-110 transition-transform duration-700' : ''}" />
        </div>
        
        <!-- Handle -->
        <div class="slider-handle" style="${isHorizontal ? `left: ${initialPosition}%` : `top: ${initialPosition}%`}">
          ${generateHandle(handleStyle, orientation)}
        </div>
        
        <!-- Labels -->
        ${props.showLabels ? generateLabels(item, labelPosition, style) : ''}
        
        <!-- Stats Overlay -->
        ${generateStats(item)}
        
        <!-- Title/Description Overlay -->
        ${item.title || item.description ? `
          <div class="absolute top-4 left-4 right-4 z-20">
            ${item.title ? `
              <h3 class="text-xl font-bold text-white mb-2 drop-shadow-lg">
                ${item.title}
              </h3>
            ` : ''}
            ${item.description ? `
              <p class="text-sm text-white/90 drop-shadow-lg">
                ${item.description}
              </p>
            ` : ''}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generates gallery grid
 */
function generateGallery(props: BeforeAfterProps): string {
  if (!props.gallery?.enabled || !props.items || props.items.length === 0) return '';
  
  const columns = props.gallery.columns || 2;
  const gap = props.gallery.gap || 'normal';
  
  const columnClasses = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  };
  
  const gapClasses = {
    'tight': 'gap-4',
    'normal': 'gap-6',
    'relaxed': 'gap-8'
  };
  
  return `
    <div class="grid ${columnClasses[columns]} ${gapClasses[gap]} mt-8">
      ${props.items.map((item, index) => generateSlider(item, props, index + 1)).join('')}
    </div>
  `;
}

/**
 * Generates JavaScript for interactivity
 */
function generateScript(props: BeforeAfterProps): string {
  return `
    <script>
      (function() {
        const sliders = document.querySelectorAll('[data-before-after]');
        
        sliders.forEach((slider) => {
          const handle = slider.querySelector('.slider-handle');
          const afterImage = slider.querySelector('.${layoutVariants[props.variant || 'standard'].after}');
          const orientation = slider.dataset.orientation;
          const isHorizontal = orientation === 'horizontal';
          
          let isDragging = false;
          
          const updateSlider = (e) => {
            if (!isDragging) return;
            
            const rect = slider.querySelector('.relative').getBoundingClientRect();
            let percentage;
            
            if (isHorizontal) {
              const x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
              percentage = ((x - rect.left) / rect.width) * 100;
            } else {
              const y = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
              percentage = ((y - rect.top) / rect.height) * 100;
            }
            
            percentage = Math.max(0, Math.min(100, percentage));
            
            if (isHorizontal) {
              handle.style.left = percentage + '%';
              afterImage.style.clipPath = 'inset(0 ' + (100 - percentage) + '% 0 0)';
            } else {
              handle.style.top = percentage + '%';
              afterImage.style.clipPath = 'inset(0 0 ' + (100 - percentage) + '% 0)';
            }
            
            ${props.onSliderChange ? `window.${props.onSliderChange}?.(percentage);` : ''}
          };
          
          const startDrag = () => {
            isDragging = true;
            slider.style.userSelect = 'none';
          };
          
          const stopDrag = () => {
            isDragging = false;
            slider.style.userSelect = '';
            ${props.onSliderComplete ? `window.${props.onSliderComplete}?.();` : ''}
          };
          
          // Mouse events
          handle.addEventListener('mousedown', startDrag);
          document.addEventListener('mousemove', updateSlider);
          document.addEventListener('mouseup', stopDrag);
          
          // Touch events
          handle.addEventListener('touchstart', startDrag);
          document.addEventListener('touchmove', updateSlider);
          document.addEventListener('touchend', stopDrag);
          
          ${props.keyboard ? `
            // Keyboard navigation
            slider.addEventListener('keydown', (e) => {
              const step = 5;
              const currentPos = parseFloat(handle.style.left || handle.style.top || 50);
              
              if ((e.key === 'ArrowLeft' || e.key === 'ArrowUp') && currentPos > 0) {
                const newPos = Math.max(0, currentPos - step);
                if (isHorizontal) {
                  handle.style.left = newPos + '%';
                  afterImage.style.clipPath = 'inset(0 ' + (100 - newPos) + '% 0 0)';
                } else {
                  handle.style.top = newPos + '%';
                  afterImage.style.clipPath = 'inset(0 0 ' + (100 - newPos) + '% 0)';
                }
              } else if ((e.key === 'ArrowRight' || e.key === 'ArrowDown') && currentPos < 100) {
                const newPos = Math.min(100, currentPos + step);
                if (isHorizontal) {
                  handle.style.left = newPos + '%';
                  afterImage.style.clipPath = 'inset(0 ' + (100 - newPos) + '% 0 0)';
                } else {
                  handle.style.top = newPos + '%';
                  afterImage.style.clipPath = 'inset(0 0 ' + (100 - newPos) + '% 0)';
                }
              }
            });
          ` : ''}
          
          ${props.autoPlay?.enabled ? `
            // Auto-play
            let autoPlayInterval;
            let direction = 1;
            let currentPosition = ${props.item.initialPosition || 50};
            
            const autoPlay = () => {
              currentPosition += direction * 0.5;
              
              if (currentPosition >= 100 || currentPosition <= 0) {
                direction *= -1;
              }
              
              currentPosition = Math.max(0, Math.min(100, currentPosition));
              
              if (isHorizontal) {
                handle.style.left = currentPosition + '%';
                afterImage.style.clipPath = 'inset(0 ' + (100 - currentPosition) + '% 0 0)';
              } else {
                handle.style.top = currentPosition + '%';
                afterImage.style.clipPath = 'inset(0 0 ' + (100 - currentPosition) + '% 0)';
              }
            };
            
            autoPlayInterval = setInterval(autoPlay, ${props.autoPlay.duration || 50});
            
            ${props.autoPlay.pauseOnHover ? `
              slider.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
              slider.addEventListener('mouseleave', () => {
                autoPlayInterval = setInterval(autoPlay, ${props.autoPlay.duration || 50});
              });
            ` : ''}
          ` : ''}
        });
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function beforeAfterTemplate(props: BeforeAfterProps): string {
  const maxWidth = props.maxWidth || 'lg';
  const padding = props.padding || 'md';
  
  const maxWidthClasses = {
    'sm': 'max-w-xl',
    'md': 'max-w-2xl',
    'lg': 'max-w-4xl',
    'xl': 'max-w-6xl',
    '2xl': 'max-w-7xl',
    'full': 'max-w-full'
  };
  
  const paddingClasses = {
    'none': '',
    'sm': 'py-8 px-4',
    'md': 'py-12 px-6',
    'lg': 'py-16 px-8',
    'xl': 'py-20 px-12'
  };
  
  const backgroundStyles = props.background ? {
    'color': `background-color: ${props.background.value}`,
    'gradient': `background: ${props.background.value}`,
    'pattern': `background-image: url('${props.background.value}')`,
    'image': `background-image: url('${props.background.value}'); background-size: cover; background-position: center`
  }[props.background.type] : '';
  
  return `
    <section id="${props.sectionId || 'before-after'}" 
      class="${paddingClasses[padding]} ${props.containerClassName || ''}"
      style="${backgroundStyles}">
      
      <div class="${maxWidthClasses[maxWidth]} mx-auto">
        ${props.title || props.description ? `
          <div class="text-center mb-8 lg:mb-12">
            ${props.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4">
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
        
        ${generateSlider(props.item, props)}
        
        ${generateGallery(props)}
        
        ${props.cta ? `
          <div class="mt-8 text-center">
            <a href="${props.cta.href}" 
              class="inline-block px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 
                rounded-lg font-medium transition-colors">
              ${props.cta.text}
            </a>
          </div>
        ` : ''}
      </div>
    </section>
    
    ${generateScript(props)}
  `;
}