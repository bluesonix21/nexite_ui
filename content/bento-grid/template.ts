/**
 * @fileoverview Bento Grid Gallery template generator
 * Creates modern magazine-style grid layouts
 */

import { BentoGridProps, BentoItem } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  animationVariants,
  gapVariants,
  overlayStyles,
  itemAnimations
} from './variants';

/**
 * Generates grid item span classes based on configuration
 */
function getSpanClasses(item: BentoItem, variant: string): string {
  if (variant === 'magazine' && item.featured) {
    return 'col-span-2 row-span-2 lg:col-span-3 lg:row-span-2';
  }
  
  const cols = item.span?.cols || 1;
  const rows = item.span?.rows || 1;
  
  const colClasses = {
    1: 'col-span-1',
    2: 'col-span-1 lg:col-span-2',
    3: 'col-span-1 lg:col-span-2 xl:col-span-3',
    4: 'col-span-2 lg:col-span-3 xl:col-span-4'
  };
  
  const rowClasses = {
    1: 'row-span-1',
    2: 'row-span-1 lg:row-span-2',
    3: 'row-span-1 lg:row-span-2 xl:row-span-3'
  };
  
  return `${colClasses[cols]} ${rowClasses[rows]}`;
}

/**
 * Generates overlay HTML for grid items
 */
function generateOverlay(item: BentoItem, showOverlay: boolean): string {
  if (!showOverlay) return '';
  
  const overlayClass = overlayStyles[item.overlay || 'gradient'];
  
  return `
    <div class="${overlayClass} absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <div class="absolute bottom-0 left-0 right-0 p-4 lg:p-6">
        ${item.category ? `
          <span class="inline-block px-3 py-1 mb-2 text-xs font-semibold text-white bg-white/20 backdrop-blur-sm rounded-full">
            ${item.category}
          </span>
        ` : ''}
        
        <h3 class="text-lg lg:text-xl font-bold text-white mb-2 line-clamp-2">
          ${item.title}
        </h3>
        
        ${item.description ? `
          <p class="text-sm text-white/90 line-clamp-2 mb-3">
            ${item.description}
          </p>
        ` : ''}
        
        ${item.author ? `
          <div class="flex items-center gap-3">
            ${item.author.avatar ? `
              <img src="${item.author.avatar}" alt="${item.author.name}" 
                class="w-8 h-8 rounded-full object-cover ring-2 ring-white/30" />
            ` : ''}
            <div class="text-sm">
              <p class="font-medium text-white">${item.author.name}</p>
              ${item.author.role ? `
                <p class="text-white/70 text-xs">${item.author.role}</p>
              ` : ''}
            </div>
          </div>
        ` : ''}
        
        ${item.stats ? `
          <div class="flex items-center gap-4 mt-3 text-xs text-white/80">
            ${item.stats.views ? `
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                ${item.stats.views}
              </span>
            ` : ''}
            ${item.stats.likes ? `
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                ${item.stats.likes}
              </span>
            ` : ''}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generates individual grid item
 */
function generateGridItem(item: BentoItem, props: BentoGridProps, index: number): string {
  const spanClasses = getSpanClasses(item, props.variant || 'magazine');
  const animationClass = itemAnimations[props.animation || 'subtle'];
  const alignmentClasses = {
    'top-left': 'items-start justify-start text-left',
    'top-right': 'items-start justify-end text-right',
    'center': 'items-center justify-center text-center',
    'bottom-left': 'items-end justify-start text-left',
    'bottom-right': 'items-end justify-end text-right'
  };
  
  const bgColor = item.background?.type === 'gradient' 
    ? item.background.value
    : item.background?.type === 'color'
    ? item.background.value
    : 'bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900';
  
  const wrapperTag = item.href ? 'a' : 'div';
  const wrapperAttrs = item.href ? `href="${item.href}"` : '';
  
  return `
    <${wrapperTag} ${wrapperAttrs}
      class="group relative overflow-hidden rounded-xl lg:rounded-2xl ${spanClasses} ${animationClass} ${item.className || ''}"
      data-bento-item="${item.id}"
      ${props.lazyLoad ? 'data-lazy="true"' : ''}
    >
      <div class="relative w-full h-full min-h-[200px] lg:min-h-[250px] ${bgColor}">
        ${item.image ? `
          <img src="${item.image}" alt="${item.title}" 
            class="absolute inset-0 w-full h-full object-cover"
            ${props.lazyLoad ? 'loading="lazy"' : ''} />
        ` : item.video ? `
          <video class="absolute inset-0 w-full h-full object-cover" 
            autoplay muted loop playsinline>
            <source src="${item.video}" type="video/mp4" />
          </video>
        ` : item.icon ? `
          <div class="absolute inset-0 flex ${alignmentClasses[item.align || 'center']} p-8">
            <svg class="w-16 h-16 lg:w-24 lg:h-24 text-gray-600 dark:text-gray-400" 
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <!-- Icon SVG content would go here -->
            </svg>
          </div>
        ` : ''}
        
        ${!props.showOverlay && (item.title || item.description) ? `
          <div class="absolute inset-0 flex flex-col ${alignmentClasses[item.align || 'bottom-left']} p-4 lg:p-6 
            bg-gradient-to-t from-black/60 via-black/20 to-transparent">
            ${item.category ? `
              <span class="inline-block px-2 py-1 mb-2 text-xs font-semibold text-white/90 
                bg-white/20 backdrop-blur-sm rounded-full w-fit">
                ${item.category}
              </span>
            ` : ''}
            <h3 class="text-lg lg:text-xl font-bold text-white mb-1">
              ${item.title}
            </h3>
            ${item.description ? `
              <p class="text-sm text-white/90 line-clamp-2">
                ${item.description}
              </p>
            ` : ''}
          </div>
        ` : ''}
        
        ${generateOverlay(item, props.showOverlay || false)}
      </div>
    </${wrapperTag}>
  `;
}

/**
 * Generates filter buttons if enabled
 */
function generateFilters(props: BentoGridProps): string {
  if (!props.filters?.enabled) return '';
  
  return `
    <div class="flex flex-wrap items-center gap-2 mb-8">
      <button 
        class="px-4 py-2 text-sm font-medium rounded-full transition-colors
          ${!props.filters.activeCategory 
            ? 'bg-primary text-white' 
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}"
        data-filter="all">
        All
      </button>
      ${props.filters.categories.map(cat => `
        <button 
          class="px-4 py-2 text-sm font-medium rounded-full transition-colors
            ${props.filters?.activeCategory === cat 
              ? 'bg-primary text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}"
          data-filter="${cat}">
          ${cat}
        </button>
      `).join('')}
    </div>
  `;
}

/**
 * Main template generator
 */
export function bentoGridTemplate(props: BentoGridProps): string {
  const variant = props.variant || 'magazine';
  const style = props.style || 'modern';
  const animation = props.animation || 'subtle';
  const gap = props.gap || 'normal';
  const columns = props.columns || 4;
  const maxWidth = props.maxWidth || 'xl';
  const padding = props.padding || 'md';
  
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const animationConfig = animationVariants[animation];
  const gapClass = gapVariants[gap];
  
  const maxWidthClasses = {
    'md': 'max-w-3xl',
    'lg': 'max-w-5xl',
    'xl': 'max-w-7xl',
    '2xl': 'max-w-[1536px]',
    'full': 'max-w-full'
  };
  
  const paddingClasses = {
    'none': '',
    'sm': 'px-4 py-8',
    'md': 'px-6 py-12',
    'lg': 'px-8 py-16',
    'xl': 'px-12 py-20'
  };
  
  const gridColumns = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
    6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6'
  };
  
  return `
    <section id="${props.sectionId || 'bento-grid'}" 
      class="${layoutConfig.container} ${styleConfig.container} ${animationConfig.container} 
        ${paddingClasses[padding]} ${props.containerClassName || ''}">
      
      <div class="${maxWidthClasses[maxWidth]} mx-auto">
        ${props.title || props.description ? `
          <div class="mb-8 lg:mb-12 text-center">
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
        
        ${generateFilters(props)}
        
        <div class="grid ${gridColumns[columns]} ${gapClass} ${props.masonry ? 'auto-rows-auto' : 'auto-rows-fr'} 
          ${props.gridClassName || ''}">
          ${props.items.map((item, index) => generateGridItem(item, props, index)).join('')}
        </div>
        
        ${props.viewAll ? `
          <div class="mt-12 text-center">
            <a href="${props.viewAll.href}" 
              class="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium 
                bg-primary text-white rounded-full hover:bg-primary-dark transition-colors">
              ${props.viewAll.text}
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        ` : ''}
      </div>
    </section>
  `;
}