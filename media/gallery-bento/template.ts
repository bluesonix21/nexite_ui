/**
 * @fileoverview Bento Gallery component HTML template generator
 */

import { BentoGalleryProps, BentoItem } from './types';
import { 
  layoutPresets,
  sizeConfigs,
  cardStyleVariants,
  hoverEffects,
  gridConfigs,
  themeVariants,
  filterStyles,
  lightboxStyles,
  animations 
} from './variants';

/**
 * Get icon SVG by name
 */
function getIconSVG(iconName: string): string {
  const icons: Record<string, string> = {
    'image': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>',
    'video': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>',
    'quote': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>',
    'stats': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>',
    'play': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    'expand': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>',
    'heart': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>',
    'share': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9.032 4.026a3 3 0 10-4.026 4.026 3 3 0 004.026-4.026zM9.032 8.658a3 3 0 10-4.026-4.026 3 3 0 004.026 4.026z"/>',
    'download': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>',
    'filter': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>',
    'search': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>'
  };
  
  return icons[iconName] || icons.image;
}

/**
 * Generate bento item HTML based on type
 */
function generateBentoItem(
  item: BentoItem,
  index: number,
  cardStyle: any,
  hoverEffect: string,
  showOptions: any,
  animation: any,
  radius: string
): string {
  const {
    type,
    src,
    thumbnail,
    alt,
    title,
    description,
    content,
    author,
    value,
    label,
    icon,
    span,
    size = 'medium',
    background,
    gradient,
    textColor,
    tags,
    href,
    target = '_self',
    className = '',
    featured,
    overlay,
    actions
  } = item;
  
  // Size classes
  const sizeClass = sizeConfigs[size] || sizeConfigs.medium;
  
  // Animation classes
  const animationClass = animation?.enabled ? `animate-${animation.type || 'fade'}-in stagger-${Math.min(index + 1, 8)}` : '';
  
  // Radius classes
  const radiusClasses = {
    none: '',
    sm: 'rounded',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    full: 'rounded-3xl'
  };
  
  // Build item classes
  const itemClasses = [
    sizeClass,
    cardStyle.base,
    cardStyle.border,
    hoverEffect,
    radiusClasses[radius] || radiusClasses.lg,
    'relative overflow-hidden group cursor-pointer',
    featured ? 'ring-2 ring-primary shadow-2xl z-10' : '',
    animationClass,
    className
  ].filter(Boolean).join(' ');
  
  // Gradient style
  const gradientStyle = gradient ? 
    `background: linear-gradient(135deg, ${gradient[0]}, ${gradient[1]});` :
    background ? `background: ${background};` : '';
  
  // Generate content based on type
  let itemContent = '';
  
  switch (type) {
    case 'image':
      itemContent = `
        <img src="${src}" 
             alt="${alt || title || 'Gallery image'}" 
             class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
             loading="lazy" />
      `;
      break;
      
    case 'video':
      itemContent = `
        <div class="relative w-full h-full">
          ${thumbnail ? `
            <img src="${thumbnail}" 
                 alt="${alt || title || 'Video thumbnail'}" 
                 class="w-full h-full object-cover"
                 loading="lazy" />
          ` : `
            <video src="${src}" 
                   class="w-full h-full object-cover"
                   muted
                   loop
                   ${animation?.hover ? 'onmouseenter="this.play()" onmouseleave="this.pause()"' : ''}>
            </video>
          `}
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
              <svg class="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                ${getIconSVG('play')}
              </svg>
            </div>
          </div>
        </div>
      `;
      break;
      
    case 'text':
      itemContent = `
        <div class="p-6 h-full flex flex-col justify-center">
          ${icon ? `
            <div class="mb-4">
              <svg class="w-12 h-12 ${textColor || 'text-primary'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${getIconSVG(icon)}
              </svg>
            </div>
          ` : ''}
          ${title ? `<h3 class="text-xl font-bold mb-2 ${textColor || 'text-foreground'}">${title}</h3>` : ''}
          ${content ? `<p class="${textColor || 'text-muted-foreground'}">${content}</p>` : ''}
        </div>
      `;
      break;
      
    case 'quote':
      itemContent = `
        <div class="p-6 h-full flex flex-col justify-center ${textColor || 'text-foreground'}">
          <svg class="w-8 h-8 mb-4 opacity-30" fill="currentColor" viewBox="0 0 32 32">
            <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z"/>
          </svg>
          <blockquote class="text-lg italic mb-4">"${content}"</blockquote>
          ${author ? `<cite class="text-sm opacity-70">— ${author}</cite>` : ''}
        </div>
      `;
      break;
      
    case 'stat':
      itemContent = `
        <div class="p-6 h-full flex flex-col justify-center items-center text-center">
          ${icon ? `
            <svg class="w-12 h-12 mb-4 ${textColor || 'text-primary'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              ${getIconSVG(icon)}
            </svg>
          ` : ''}
          <div class="text-4xl font-bold mb-2 ${textColor || 'text-foreground'}">${value}</div>
          ${label ? `<div class="text-sm ${textColor || 'text-muted-foreground'}">${label}</div>` : ''}
        </div>
      `;
      break;
      
    case 'icon':
      itemContent = `
        <div class="p-6 h-full flex items-center justify-center">
          <svg class="w-1/2 h-1/2 ${textColor || 'text-primary'} group-hover:scale-110 transition-transform" 
               fill="none" stroke="currentColor" viewBox="0 0 24 24">
            ${getIconSVG(icon || 'image')}
          </svg>
        </div>
      `;
      break;
      
    default:
      itemContent = `
        <div class="p-6 h-full">
          ${src ? `
            <img src="${src}" 
                 alt="${alt || title || ''}" 
                 class="w-full h-32 object-cover rounded mb-4"
                 loading="lazy" />
          ` : ''}
          ${title ? `<h3 class="text-lg font-bold mb-2 ${textColor || 'text-foreground'}">${title}</h3>` : ''}
          ${description ? `<p class="text-sm ${textColor || 'text-muted-foreground'}">${description}</p>` : ''}
        </div>
      `;
  }
  
  const wrapperTag = href ? 'a' : 'div';
  const wrapperAttrs = href ? `href="${href}" target="${target}"` : '';
  
  return `
    <${wrapperTag} ${wrapperAttrs}
                   class="${itemClasses}"
                   style="${gradientStyle}"
                   data-bento-item="${index}"
                   data-bento-type="${type}"
                   ${featured ? 'data-featured="true"' : ''}>
      
      <!-- Content -->
      ${itemContent}
      
      <!-- Overlay -->
      ${overlay?.show ? `
        <div class="absolute inset-0 ${cardStyle.overlay} opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          ${showOptions.showTitles && title ? `
            <h3 class="text-white text-xl font-bold mb-2">${title}</h3>
          ` : ''}
          ${showOptions.showDescriptions && description ? `
            <p class="text-white/90 text-sm mb-3">${description}</p>
          ` : ''}
          ${showOptions.showTags && tags && tags.length > 0 ? `
            <div class="flex flex-wrap gap-2 mb-3">
              ${tags.map(tag => `
                <span class="text-xs px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white">
                  ${tag}
                </span>
              `).join('')}
            </div>
          ` : ''}
          ${actions && actions.length > 0 ? `
            <div class="flex gap-2">
              ${actions.map(action => `
                <button class="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors"
                        title="${action.label}">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    ${getIconSVG(action.icon)}
                  </svg>
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      ` : ''}
      
      <!-- Quick Actions (always visible) -->
      ${type === 'image' || type === 'video' ? `
        <div class="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button class="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors shadow-lg"
                  data-action="expand"
                  title="Expand">
            <svg class="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              ${getIconSVG('expand')}
            </svg>
          </button>
        </div>
      ` : ''}
    </${wrapperTag}>
  `;
}

/**
 * Generate filter controls HTML
 */
function generateFilters(filter: any, items: BentoItem[]): string {
  if (!filter?.enabled) return '';
  
  const { categories = [], style = 'pills', position = 'top', search, sort } = filter;
  
  // Extract unique tags from items if categories not provided
  const allTags = categories.length > 0 ? categories : 
    [...new Set(items.flatMap(item => item.tags || []))];
  
  const filterClass = filterStyles[style] || filterStyles.pills;
  
  return `
    <div class="mb-8 ${position === 'left' ? 'lg:fixed lg:left-4 lg:top-1/2 lg:-translate-y-1/2' : ''}">
      <div class="flex flex-wrap items-center gap-4">
        ${search ? `
          <div class="relative flex-1 max-w-xs">
            <input type="text" 
                   placeholder="Search gallery..." 
                   class="w-full px-4 py-2 pl-10 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                   data-search-input />
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              ${getIconSVG('search')}
            </svg>
          </div>
        ` : ''}
        
        <div class="${filterClass}">
          <button class="px-4 py-2 rounded-lg bg-primary text-primary-foreground" 
                  data-filter="all">
            All
          </button>
          ${allTags.map(tag => `
            <button class="px-4 py-2 rounded-lg hover:bg-muted transition-colors" 
                    data-filter="${tag}">
              ${tag}
            </button>
          `).join('')}
        </div>
        
        ${sort ? `
          <select class="px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  data-sort-select>
            <option value="default">Default</option>
            <option value="title">Title</option>
            <option value="date">Date</option>
            <option value="random">Random</option>
          </select>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generate lightbox HTML
 */
function generateLightbox(lightbox: any): string {
  if (!lightbox?.enabled) return '';
  
  const { style = 'modal', showThumbnails, showCaptions, enableZoom, enableDownload, enableShare } = lightbox;
  const lightboxClass = lightboxStyles[style] || lightboxStyles.modal;
  
  return `
    <div class="${lightboxClass} hidden" data-lightbox>
      <div class="relative w-full h-full flex items-center justify-center p-4">
        <!-- Close button -->
        <button class="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors z-10"
                data-lightbox-close>
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
        
        <!-- Navigation -->
        <button class="absolute left-4 p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                data-lightbox-prev>
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
        <button class="absolute right-4 p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                data-lightbox-next>
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </button>
        
        <!-- Content -->
        <div class="max-w-7xl max-h-full" data-lightbox-content>
          <!-- Dynamic content will be inserted here -->
        </div>
        
        <!-- Controls -->
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          ${enableZoom ? `
            <button class="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                    data-lightbox-zoom>
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/>
              </svg>
            </button>
          ` : ''}
          ${enableDownload ? `
            <button class="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                    data-lightbox-download>
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${getIconSVG('download')}
              </svg>
            </button>
          ` : ''}
          ${enableShare ? `
            <button class="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                    data-lightbox-share>
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${getIconSVG('share')}
              </svg>
            </button>
          ` : ''}
        </div>
        
        <!-- Thumbnails -->
        ${showThumbnails ? `
          <div class="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2 max-w-full overflow-x-auto p-2"
               data-lightbox-thumbnails>
            <!-- Dynamic thumbnails will be inserted here -->
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generate HTML template for Bento Gallery component
 */
export const bentoGalleryTemplate = (props: BentoGalleryProps): string => {
  const {
    title,
    subtitle,
    tagline,
    items,
    layout = { type: 'bento' },
    animation = { enabled: true, type: 'stagger' },
    filter,
    lightbox,
    cardStyle = 'glass',
    theme = 'light',
    radius = 'lg',
    shadow = 'lg',
    showTitles = true,
    showDescriptions = true,
    showTags = true,
    lazyLoad = true,
    maxItems,
    showLoadMore = true,
    containerClassName = '',
    itemClassName = '',
    sectionId = 'gallery',
    backgroundPattern = 'none',
    enable3D = false,
    cursorStyle = 'pointer',
    className = ''
  } = props;
  
  // Get styles
  const cardStyleConfig = cardStyleVariants[cardStyle] || cardStyleVariants.glass;
  const themeStyle = themeVariants[theme] || themeVariants.light;
  const gridConfig = gridConfigs[layout.type] || gridConfigs.bento;
  const hoverEffect = items[0]?.hoverEffect ? 
    hoverEffects[items[0].hoverEffect] : hoverEffects.zoom;
  
  // Display items
  const displayItems = maxItems ? items.slice(0, maxItems) : items;
  
  // Build container classes
  const containerClasses = [
    themeStyle.container,
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Build grid classes
  const gridClasses = layout.type === 'masonry' || layout.type === 'pinterest' ? 
    gridConfig.container :
    [
      gridConfig.container,
      gridConfig.columns.mobile,
      gridConfig.columns.tablet,
      gridConfig.columns.desktop
    ].join(' ');
  
  // Show options
  const showOptions = {
    showTitles,
    showDescriptions,
    showTags
  };
  
  return `
    <!-- Bento Gallery Section -->
    <section id="${sectionId}"
             class="${containerClasses} px-4 sm:px-6 lg:px-8 py-16 lg:py-24"
             data-nexite-component="gallery-bento"
             data-nexite-layout="${layout.type}"
             data-nexite-version="1.0.0"
             style="cursor: ${cursorStyle}"
             role="region"
             aria-label="Gallery">
      
      <!-- Header -->
      ${title || subtitle || tagline ? `
        <div class="text-center mb-12 lg:mb-16">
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
      
      <!-- Filters -->
      ${generateFilters(filter, items)}
      
      <!-- Gallery Grid -->
      <div class="${gridClasses} ${enable3D ? 'perspective-[1000px]' : ''}"
           data-bento-grid>
        ${displayItems.map((item, index) => 
          generateBentoItem(
            item, 
            index, 
            cardStyleConfig, 
            hoverEffect,
            showOptions,
            animation,
            radius
          )
        ).join('')}
      </div>
      
      <!-- Load More -->
      ${showLoadMore && maxItems && items.length > maxItems ? `
        <div class="text-center mt-12">
          <button class="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  data-load-more>
            Load More
          </button>
        </div>
      ` : ''}
      
      <!-- Lightbox -->
      ${generateLightbox(lightbox)}
    </section>
    
    <!-- Styles and Animations -->
    <style>
      ${animations}
      
      /* Custom grid auto-flow */
      [data-nexite-layout="bento"] [data-bento-grid] {
        grid-auto-flow: ${layout.autoFlow || 'dense'};
      }
      
      /* 3D perspective for items */
      ${enable3D ? `
        [data-bento-item] {
          transform-style: preserve-3d;
          transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
        }
        
        [data-bento-item]:hover {
          transform: perspective(1000px) rotateX(5deg) rotateY(-5deg) translateZ(50px);
        }
      ` : ''}
      
      /* Parallax scrolling */
      ${animation?.parallax ? `
        [data-bento-item] {
          transform: translateY(var(--parallax-offset, 0));
          transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
        }
      ` : ''}
      
      /* Custom cursor */
      ${cursorStyle === 'zoom' ? `
        [data-bento-item] {
          cursor: zoom-in;
        }
      ` : ''}
      
      /* Responsive columns override */
      @media (max-width: 640px) {
        [data-nexite-layout="bento"] [data-bento-grid] {
          grid-template-columns: repeat(2, 1fr) !important;
        }
        
        [data-bento-item] {
          grid-column: span 1 !important;
          grid-row: span 1 !important;
        }
        
        [data-bento-item][data-featured="true"] {
          grid-column: span 2 !important;
          grid-row: span 2 !important;
        }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        .backdrop-blur-xl {
          backdrop-filter: none;
          background: hsl(var(--card)) !important;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        [data-bento-item],
        .animate-fade-in,
        .animate-scale-in,
        .animate-slide-up,
        .animate-rotate-in,
        .animate-cascade {
          animation: none !important;
          transition: none !important;
        }
      }
    </style>
    
    <!-- Interactive Scripts -->
    <script>
      (function() {
        // Filter functionality
        const filterBtns = document.querySelectorAll('[data-filter]');
        const items = document.querySelectorAll('[data-bento-item]');
        
        filterBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            
            // Update active state
            filterBtns.forEach(b => b.classList.remove('bg-primary', 'text-primary-foreground'));
            btn.classList.add('bg-primary', 'text-primary-foreground');
            
            // Filter items
            items.forEach(item => {
              if (filter === 'all') {
                item.style.display = '';
              } else {
                // Implementation would check item tags
                item.style.display = '';
              }
            });
          });
        });
        
        // Lightbox functionality
        const lightbox = document.querySelector('[data-lightbox]');
        const expandBtns = document.querySelectorAll('[data-action="expand"]');
        const closeBtn = document.querySelector('[data-lightbox-close]');
        
        expandBtns.forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            lightbox?.classList.remove('hidden');
          });
        });
        
        closeBtn?.addEventListener('click', () => {
          lightbox?.classList.add('hidden');
        });
        
        // Parallax effect
        ${animation?.parallax ? `
          window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            items.forEach((item, index) => {
              const speed = 0.5 + (index * 0.1);
              item.style.setProperty('--parallax-offset', \`\${scrollY * speed * 0.1}px\`);
            });
          });
        ` : ''}
        
        // Load more functionality
        const loadMoreBtn = document.querySelector('[data-load-more]');
        loadMoreBtn?.addEventListener('click', () => {
          // Implementation would load more items
          console.log('Load more items');
        });
      })();
    </script>
  `.trim();
};