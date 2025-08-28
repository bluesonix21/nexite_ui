/**
 * @fileoverview Infinite Marquee template generator
 * Creates auto-scrolling content strips
 */

import { InfiniteMarqueeProps, MarqueeItem } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  speedVariants,
  gapVariants,
  sizeVariants
} from './variants';

/**
 * Generates logo item HTML
 */
function generateLogoItem(item: MarqueeItem): string {
  const wrapper = item.href ? 'a' : 'div';
  const attrs = item.href ? `href="${item.href}" target="_blank" rel="noopener"` : '';
  
  return `
    <${wrapper} ${attrs} class="flex items-center justify-center px-8 py-4 grayscale hover:grayscale-0 transition-all duration-300 ${item.className || ''}">
      <img src="${item.image}" alt="${item.alt || 'Logo'}" 
        class="h-8 md:h-10 lg:h-12 w-auto object-contain" />
    </${wrapper}>
  `;
}

/**
 * Generates testimonial item HTML
 */
function generateTestimonialItem(item: MarqueeItem): string {
  const stars = item.rating ? Array(5).fill(0).map((_, i) => 
    i < item.rating! ? '★' : '☆'
  ).join('') : '';
  
  return `
    <div class="flex-shrink-0 w-80 md:w-96 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg ${item.className || ''}">
      ${stars ? `
        <div class="text-yellow-400 text-lg mb-3">${stars}</div>
      ` : ''}
      
      <p class="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
        "${item.content}"
      </p>
      
      ${item.author ? `
        <div class="flex items-center gap-3">
          ${item.author.avatar ? `
            <img src="${item.author.avatar}" alt="${item.author.name}" 
              class="w-10 h-10 rounded-full object-cover" />
          ` : `
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 
              flex items-center justify-center text-white font-bold">
              ${item.author.name.charAt(0)}
            </div>
          `}
          <div>
            <p class="font-semibold text-gray-900 dark:text-white">
              ${item.author.name}
            </p>
            ${item.author.role || item.author.company ? `
              <p class="text-sm text-gray-500 dark:text-gray-400">
                ${item.author.role}${item.author.company ? ` at ${item.author.company}` : ''}
              </p>
            ` : ''}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates text item HTML
 */
function generateTextItem(item: MarqueeItem): string {
  return `
    <span class="flex-shrink-0 px-8 text-lg md:text-xl font-semibold 
      text-gray-800 dark:text-gray-200 ${item.className || ''}">
      ${item.content}
    </span>
  `;
}

/**
 * Generates image item HTML
 */
function generateImageItem(item: MarqueeItem): string {
  const wrapper = item.href ? 'a' : 'div';
  const attrs = item.href ? `href="${item.href}"` : '';
  
  return `
    <${wrapper} ${attrs} class="flex-shrink-0 ${item.className || ''}">
      <img src="${item.image}" alt="${item.alt || ''}" 
        class="h-32 md:h-40 lg:h-48 w-auto object-cover rounded-lg" />
    </${wrapper}>
  `;
}

/**
 * Generates marquee item based on type
 */
function generateMarqueeItem(item: MarqueeItem, variant: string): string {
  switch (item.type) {
    case 'logo':
      return generateLogoItem(item);
    case 'testimonial':
      return generateTestimonialItem(item);
    case 'text':
      return generateTextItem(item);
    case 'image':
      return generateImageItem(item);
    case 'custom':
      return item.html || '';
    default:
      return generateTextItem(item);
  }
}

/**
 * Generates animation styles
 */
function generateAnimationStyles(props: InfiniteMarqueeProps): string {
  const speed = props.customSpeed || speedVariants[props.speed || 'normal'];
  const direction = props.direction || 'left';
  const duration = 100 / speed; // Adjust duration based on speed
  
  const keyframes = {
    left: 'translateX(-50%)',
    right: 'translateX(0)',
    up: 'translateY(-50%)',
    down: 'translateY(0)'
  };
  
  return `
    <style>
      @keyframes marquee-${direction} {
        0% { transform: translateX(0); }
        100% { transform: ${keyframes[direction]}; }
      }
      
      .marquee-track-${direction} {
        animation: marquee-${direction} ${duration}s linear infinite;
      }
      
      ${props.pauseOnHover ? `
        .marquee-container:hover .marquee-track-${direction} {
          animation-play-state: paused;
        }
      ` : ''}
    </style>
  `;
}

/**
 * Main template generator
 */
export function infiniteMarqueeTemplate(props: InfiniteMarqueeProps): string {
  const variant = props.variant || 'logos';
  const style = props.style || 'modern';
  const direction = props.direction || 'left';
  const gap = props.gap || 'normal';
  const size = props.size || 'md';
  const background = props.background || 'transparent';
  const padding = props.padding || 'md';
  const maxWidth = props.maxWidth || 'full';
  
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const gapClass = gapVariants[gap];
  const sizeClass = sizeVariants[size];
  
  const isHorizontal = direction === 'left' || direction === 'right';
  const flexDirection = isHorizontal ? 'flex-row' : 'flex-col';
  
  const backgroundClasses = {
    'transparent': '',
    'light': 'bg-gray-50 dark:bg-gray-900',
    'dark': 'bg-gray-900 dark:bg-black',
    'gradient': 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800',
    'pattern': 'bg-pattern'
  };
  
  const paddingClasses = {
    'none': '',
    'sm': 'py-8',
    'md': 'py-12',
    'lg': 'py-16',
    'xl': 'py-20'
  };
  
  const maxWidthClasses = {
    'md': 'max-w-3xl',
    'lg': 'max-w-5xl',
    'xl': 'max-w-7xl',
    '2xl': 'max-w-[1536px]',
    'full': 'max-w-full'
  };
  
  // Duplicate items for seamless loop
  const duplicatedItems = [...props.items, ...props.items];
  
  return `
    ${generateAnimationStyles(props)}
    
    <section id="${props.sectionId || 'infinite-marquee'}" 
      class="${layoutConfig.container} ${styleConfig.container} 
        ${backgroundClasses[background]} ${paddingClasses[padding]} 
        ${props.containerClassName || ''}">
      
      ${props.title || props.description ? `
        <div class="${maxWidthClasses[maxWidth]} mx-auto px-6 mb-8 text-center">
          ${props.title ? `
            <h2 class="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              ${props.title}
            </h2>
          ` : ''}
          ${props.description ? `
            <p class="text-lg text-gray-600 dark:text-gray-400">
              ${props.description}
            </p>
          ` : ''}
        </div>
      ` : ''}
      
      <div class="marquee-container relative overflow-hidden ${sizeClass}">
        ${props.gradient ? `
          <div class="absolute inset-y-0 left-0 w-32 bg-gradient-to-r 
            from-white dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>
          <div class="absolute inset-y-0 right-0 w-32 bg-gradient-to-l 
            from-white dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>
        ` : ''}
        
        <div class="flex ${flexDirection} ${gapClass} marquee-track-${direction} 
          ${props.trackClassName || ''}">
          ${duplicatedItems.map(item => `
            <div class="flex-shrink-0 ${props.itemClassName || ''}">
              ${generateMarqueeItem(item, variant)}
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}