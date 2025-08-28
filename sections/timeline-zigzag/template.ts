/**
 * @fileoverview Timeline Zigzag template generator
 * Creates modern alternating timeline layouts
 */

import { TimelineZigzagProps, TimelineItem } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  connectorStyles,
  iconSizes,
  animationClasses
} from './variants';

/**
 * Generates icon HTML
 */
function generateIcon(item: TimelineItem, size: string, style: string): string {
  const sizeClass = iconSizes[size];
  const styleConfig = styleVariants[style];
  
  const iconBg = item.iconBg || styleConfig.iconBg;
  const iconColor = item.iconColor || styleConfig.iconColor;
  
  // Status-based styling
  const statusClasses = {
    'completed': 'bg-green-500 text-white',
    'active': 'bg-blue-500 text-white animate-pulse',
    'upcoming': 'bg-gray-300 text-gray-600',
    'milestone': 'bg-purple-500 text-white ring-4 ring-purple-200'
  };
  
  const bgClass = item.status ? statusClasses[item.status] : iconBg;
  
  // Default icons for common cases
  const defaultIcons = {
    'completed': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>',
    'active': '<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/>',
    'upcoming': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3"/>',
    'milestone': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>',
    'default': '<circle cx="12" cy="12" r="4" fill="currentColor"/>'
  };
  
  const iconContent = item.icon || defaultIcons[item.status || 'default'] || defaultIcons.default;
  
  return `
    <div class="${sizeClass} ${bgClass} rounded-full flex items-center justify-center shadow-lg 
      ${item.highlight ? 'ring-4 ring-offset-2 ring-offset-white dark:ring-offset-gray-900' : ''}">
      ${iconContent.startsWith('<') ? `
        <svg class="w-1/2 h-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          ${iconContent}
        </svg>
      ` : `
        <span class="text-sm font-bold">${iconContent}</span>
      `}
    </div>
  `;
}

/**
 * Generates date display
 */
function generateDate(item: TimelineItem, format: string): string {
  if (!item.date) return '';
  
  const formatClasses = {
    'full': 'text-sm text-gray-600 dark:text-gray-400',
    'short': 'text-xs font-semibold text-gray-500 dark:text-gray-500',
    'relative': 'text-sm italic text-gray-500 dark:text-gray-500',
    'custom': 'text-sm font-medium text-gray-700 dark:text-gray-300'
  };
  
  return `
    <div class="${formatClasses[format]} mb-2">
      ${item.date}
    </div>
  `;
}

/**
 * Generates timeline card
 */
function generateCard(item: TimelineItem, props: TimelineZigzagProps, index: number, side: 'left' | 'right'): string {
  const style = props.style || 'modern';
  const styleConfig = styleVariants[style];
  const cardStyle = props.cardStyle || {};
  
  const shadowClass = {
    'none': '',
    'sm': 'shadow-sm',
    'md': 'shadow-md',
    'lg': 'shadow-lg',
    'xl': 'shadow-xl'
  }[cardStyle.shadow || 'lg'];
  
  const roundedClass = {
    'none': '',
    'sm': 'rounded-sm',
    'md': 'rounded-md',
    'lg': 'rounded-lg',
    'xl': 'rounded-xl',
    '2xl': 'rounded-2xl'
  }[cardStyle.rounded || 'lg'];
  
  const paddingClass = {
    'sm': 'p-4',
    'md': 'p-6',
    'lg': 'p-8'
  }[cardStyle.padding || 'md'];
  
  const borderClass = cardStyle.border ? 'border border-gray-200 dark:border-gray-700' : '';
  
  return `
    <div class="${styleConfig.card} ${shadowClass} ${roundedClass} ${paddingClass} ${borderClass} 
      ${item.highlight ? 'ring-2 ring-blue-500' : ''} ${item.className || ''}">
      
      ${props.showImages && item.image ? `
        <img src="${item.image}" alt="${item.title}" 
          class="w-full h-48 object-cover rounded-lg mb-4" />
      ` : ''}
      
      ${props.showDates ? generateDate(item, props.dateFormat || 'full') : ''}
      
      <h3 class="text-xl font-bold mb-2 ${styleConfig.title}">
        ${item.title}
      </h3>
      
      ${item.description ? `
        <p class="text-gray-600 dark:text-gray-400 mb-3">
          ${item.description}
        </p>
      ` : ''}
      
      ${item.content ? `
        <div class="prose prose-sm dark:prose-invert mb-4">
          ${item.content}
        </div>
      ` : ''}
      
      ${item.tags && item.tags.length > 0 ? `
        <div class="flex flex-wrap gap-2 mb-4">
          ${item.tags.map(tag => `
            <span class="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 
              text-gray-700 dark:text-gray-300 rounded-full">
              ${tag}
            </span>
          `).join('')}
        </div>
      ` : ''}
      
      ${item.stats && item.stats.length > 0 ? `
        <div class="grid grid-cols-${Math.min(item.stats.length, 3)} gap-4 mb-4">
          ${item.stats.map(stat => `
            <div class="text-center">
              <div class="text-2xl font-bold ${styleConfig.statValue}">${stat.value}</div>
              <div class="text-xs text-gray-500 dark:text-gray-500">${stat.label}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${item.author ? `
        <div class="flex items-center gap-3 mb-4">
          ${item.author.avatar ? `
            <img src="${item.author.avatar}" alt="${item.author.name}" 
              class="w-10 h-10 rounded-full object-cover" />
          ` : ''}
          <div>
            <p class="font-medium text-gray-900 dark:text-white">${item.author.name}</p>
            ${item.author.role ? `
              <p class="text-sm text-gray-500 dark:text-gray-400">${item.author.role}</p>
            ` : ''}
          </div>
        </div>
      ` : ''}
      
      ${item.cta ? `
        <a href="${item.cta.href}" 
          class="inline-block px-4 py-2 text-sm font-medium rounded-lg transition-colors
            ${item.cta.variant === 'primary' 
              ? 'bg-blue-600 text-white hover:bg-blue-700' 
              : item.cta.variant === 'outline'
              ? 'border border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200'}">
          ${item.cta.text}
        </a>
      ` : item.href ? `
        <a href="${item.href}" 
          class="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">
          Learn more
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </a>
      ` : ''}
    </div>
  `;
}

/**
 * Generates zigzag timeline item
 */
function generateZigzagItem(item: TimelineItem, props: TimelineZigzagProps, index: number): string {
  const isEven = index % 2 === 0;
  const side = isEven ? 'left' : 'right';
  const variant = props.variant || 'zigzag';
  const animated = props.animated !== false;
  const animationType = props.animationType || 'fade';
  const animationClass = animated ? animationClasses[animationType] : '';
  const staggerDelay = props.staggerAnimation ? `animation-delay: ${index * 100}ms;` : '';
  
  if (variant === 'zigzag') {
    return `
      <div class="relative flex items-center justify-between ${animationClass}" 
        style="${staggerDelay}"
        data-timeline-item="${index}">
        
        ${isEven ? `
          <!-- Left side content -->
          <div class="w-5/12">
            ${generateCard(item, props, index, 'left')}
          </div>
          
          <!-- Center line and icon -->
          <div class="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
            ${generateIcon(item, props.iconSize || 'md', props.style || 'modern')}
          </div>
          
          <!-- Right side spacer -->
          <div class="w-5/12"></div>
        ` : `
          <!-- Left side spacer -->
          <div class="w-5/12"></div>
          
          <!-- Center line and icon -->
          <div class="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
            ${generateIcon(item, props.iconSize || 'md', props.style || 'modern')}
          </div>
          
          <!-- Right side content -->
          <div class="w-5/12">
            ${generateCard(item, props, index, 'right')}
          </div>
        `}
      </div>
    `;
  } else if (variant === 'centered' || variant === 'left' || variant === 'right') {
    const alignment = variant === 'left' ? 'pr-8' : variant === 'right' ? 'pl-8' : '';
    
    return `
      <div class="relative flex ${animationClass}" 
        style="${staggerDelay}"
        data-timeline-item="${index}">
        
        <!-- Icon -->
        <div class="absolute ${variant === 'centered' ? 'left-1/2 -translate-x-1/2' : variant === 'left' ? 'left-0' : 'right-0'} 
          flex flex-col items-center">
          ${generateIcon(item, props.iconSize || 'md', props.style || 'modern')}
        </div>
        
        <!-- Content -->
        <div class="${variant === 'centered' ? 'w-full px-12' : `w-full ${alignment}`}">
          ${generateCard(item, props, index, variant === 'left' ? 'right' : 'left')}
        </div>
      </div>
    `;
  } else {
    // Compact, extended, roadmap, milestone variants
    return `
      <div class="relative ${animationClass}" 
        style="${staggerDelay}"
        data-timeline-item="${index}">
        
        <div class="flex items-start gap-4">
          ${props.showIcons !== false ? `
            <div class="flex-shrink-0">
              ${generateIcon(item, props.iconSize || 'md', props.style || 'modern')}
            </div>
          ` : ''}
          
          <div class="flex-1">
            ${generateCard(item, props, index, 'left')}
          </div>
        </div>
      </div>
    `;
  }
}

/**
 * Generates connector line
 */
function generateConnector(props: TimelineZigzagProps): string {
  const connectorStyle = props.connectorStyle || 'solid';
  if (connectorStyle === 'none') return '';
  
  const variant = props.variant || 'zigzag';
  const connectorClass = connectorStyles[connectorStyle];
  
  const positionClass = variant === 'zigzag' || variant === 'centered' 
    ? 'left-1/2 -translate-x-1/2' 
    : variant === 'left' 
    ? 'left-6' 
    : 'right-6';
  
  return `
    <div class="absolute top-0 bottom-0 ${positionClass} w-0.5 ${connectorClass}"></div>
  `;
}

/**
 * Main template generator
 */
export function timelineZigzagTemplate(props: TimelineZigzagProps): string {
  const variant = props.variant || 'zigzag';
  const style = props.style || 'modern';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'xl';
  
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  
  const paddingClasses = {
    'none': '',
    'sm': 'py-8 px-4',
    'md': 'py-12 px-6',
    'lg': 'py-16 px-8',
    'xl': 'py-20 px-12'
  };
  
  const maxWidthClasses = {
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
    'image': `background-image: url('${props.background.value}'); background-size: cover; background-position: center`
  }[props.background.type] : '';
  
  // Filter items if needed
  let displayItems = props.items;
  if (props.filters?.enabled && props.filters.activeCategory) {
    displayItems = props.items.filter(item => 
      item.tags?.includes(props.filters!.activeCategory!)
    );
  }
  
  // Limit items for load more
  if (props.loadMore?.enabled) {
    const initialCount = props.loadMore.initialCount || 5;
    displayItems = displayItems.slice(0, initialCount);
  }
  
  return `
    <section id="${props.sectionId || 'timeline'}" 
      class="${paddingClasses[padding]} ${styleConfig.container} ${props.containerClassName || ''}"
      style="${backgroundStyles}">
      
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
        
        ${props.showProgress ? `
          <div class="mb-8">
            <div class="flex justify-between items-center mb-2">
              <span class="text-sm font-medium text-gray-700 dark:text-gray-300">Progress</span>
              <span class="text-sm font-medium text-gray-700 dark:text-gray-300">${props.progress || 0}%</span>
            </div>
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div class="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                style="width: ${props.progress || 0}%"></div>
            </div>
          </div>
        ` : ''}
        
        ${props.filters?.enabled ? `
          <div class="flex flex-wrap items-center justify-center gap-2 mb-8">
            <button 
              class="px-4 py-2 text-sm font-medium rounded-full transition-colors
                ${!props.filters.activeCategory 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}"
              data-filter="all">
              All
            </button>
            ${props.filters.categories.map(cat => `
              <button 
                class="px-4 py-2 text-sm font-medium rounded-full transition-colors
                  ${props.filters?.activeCategory === cat 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}"
                data-filter="${cat}">
                ${cat}
              </button>
            `).join('')}
          </div>
        ` : ''}
        
        <div class="${layoutConfig.container} relative">
          ${generateConnector(props)}
          
          <div class="${layoutConfig.items} space-y-12">
            ${displayItems.map((item, index) => generateZigzagItem(item, props, index)).join('')}
          </div>
        </div>
        
        ${props.loadMore?.enabled ? `
          <div class="mt-12 text-center">
            <button class="px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 
              rounded-lg font-medium transition-colors">
              ${props.loadMore.buttonText || 'Load More'}
            </button>
          </div>
        ` : ''}
      </div>
    </section>
    
    ${props.animated ? `
      <style>
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .timeline-fade {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .timeline-slide {
          animation: slideIn 0.6s ease-out forwards;
          opacity: 0;
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      </style>
    ` : ''}
  `;
}