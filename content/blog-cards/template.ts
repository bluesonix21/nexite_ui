/**
 * @fileoverview Blog/Article Cards component HTML template generator
 */

import { BlogCardsProps, BlogPost } from './types';
import { 
  cardVariantStyles,
  hoverEffectStyles,
  badgeStyles,
  formatIcons,
  statIcons,
  themeConfigs,
  skeletonStyles
} from './variants';
import { escapeHtml, sanitizeUrl, escapeAttr } from '../../utils/html-escape';

/**
 * Format date based on format type
 */
function formatDate(date: string | Date, format: string = 'relative'): string {
  const d = new Date(date);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - d.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  switch (format) {
    case 'relative':
      if (diffDays === 0) return 'Today';
      if (diffDays === 1) return 'Yesterday';
      if (diffDays < 7) return `${diffDays} days ago`;
      if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
      if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
      return `${Math.floor(diffDays / 365)} years ago`;
      
    case 'short':
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      
    case 'long':
      return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      
    default:
      return d.toLocaleDateString();
  }
}

/**
 * Generate author section
 */
function generateAuthor(author: any, display: string = 'both', theme: any): string {
  if (!author) return '';
  
  if (display === 'avatar') {
    return author.avatar ? `
      <img src="${sanitizeUrl(author.avatar)}" alt="${escapeAttr(author.name)}" class="w-8 h-8 rounded-full" />
    ` : `
      <div class="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
        ${escapeHtml(author.name ? author.name.charAt(0).toUpperCase() : 'A')}
      </div>
    `;
  }
  
  if (display === 'name') {
    return `<span class="text-sm ${theme.muted}">${escapeHtml(author.name)}</span>`;
  }
  
  // Both
  return `
    <div class="flex items-center gap-2">
      ${author.avatar ? `
        <img src="${sanitizeUrl(author.avatar)}" alt="${escapeAttr(author.name)}" class="w-6 h-6 rounded-full" />
      ` : `
        <div class="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">
          ${escapeHtml(author.name ? author.name.charAt(0).toUpperCase() : 'A')}
        </div>
      `}
      <span class="text-sm ${theme.muted}">${escapeHtml(author.name)}</span>
    </div>
  `;
}

/**
 * Generate stats section
 */
function generateStats(post: BlogPost, statsToShow: string[], theme: any): string {
  if (!statsToShow || statsToShow.length === 0) return '';
  
  return `
    <div class="flex items-center gap-3 text-sm ${theme.muted}">
      ${statsToShow.includes('views') && post.views ? `
        <span class="flex items-center gap-1">
          ${statIcons.views}
          ${post.views.toLocaleString()}
        </span>
      ` : ''}
      ${statsToShow.includes('likes') && post.likes ? `
        <span class="flex items-center gap-1">
          ${statIcons.likes}
          ${post.likes.toLocaleString()}
        </span>
      ` : ''}
      ${statsToShow.includes('comments') && post.comments ? `
        <span class="flex items-center gap-1">
          ${statIcons.comments}
          ${post.comments.toLocaleString()}
        </span>
      ` : ''}
      ${statsToShow.includes('shares') && post.shares ? `
        <span class="flex items-center gap-1">
          ${statIcons.shares}
          ${post.shares.toLocaleString()}
        </span>
      ` : ''}
    </div>
  `;
}

/**
 * Generate badges
 */
function generateBadges(post: BlogPost): string {
  const badges = [];
  
  if (post.featured) {
    badges.push(`<span class="${badgeStyles.featured}">Featured</span>`);
  }
  if (post.sponsored) {
    badges.push(`<span class="${badgeStyles.sponsored}">Sponsored</span>`);
  }
  if (post.status === 'draft') {
    badges.push(`<span class="px-2 py-1 text-xs font-bold bg-gray-500 text-white rounded">Draft</span>`);
  }
  
  // Check if post is new (less than 7 days old)
  const isNew = post.date && (new Date().getTime() - new Date(post.date).getTime()) < 7 * 24 * 60 * 60 * 1000;
  if (isNew) {
    badges.push(`<span class="${badgeStyles.new}">New</span>`);
  }
  
  return badges.length > 0 ? `
    <div class="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
      ${badges.join('')}
    </div>
  ` : '';
}

/**
 * Generate card image
 */
function generateCardImage(post: BlogPost, style: any, layout: any, lazyLoad: boolean = false): string {
  const image = sanitizeUrl(post.image || post.thumbnail || 'https://via.placeholder.com/600x400');
  const placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"%3E%3Crect fill="%23e2e8f0" width="600" height="400"/%3E%3C/svg%3E';
  
  if (style.imagePosition === 'none') return '';
  
  if (style.imagePosition === 'background') {
    return `
      <div class="absolute inset-0 z-0">
        <img ${lazyLoad ? `src="${placeholder}" data-src="${image}"` : `src="${image}"`} 
             alt="${escapeAttr(post.title)}" 
             class="w-full h-full object-cover" 
             ${!lazyLoad ? 'loading="lazy"' : ''} />
        ${style.gradientOverlay ? `
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        ` : ''}
      </div>
    `;
  }
  
  const aspectClasses: Record<'square' | 'video' | 'portrait' | 'landscape' | 'auto', string> = {
    square: 'aspect-square',
    video: 'aspect-video',
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]',
    auto: ''
  };
  const aspectRatio = (layout.aspectRatio as keyof typeof aspectClasses) || 'video';
  const aspectClass = aspectClasses[aspectRatio];
  
  const sizeClasses: Record<'sm' | 'md' | 'lg' | 'full' | 'cover', string> = {
    sm: 'h-32',
    md: 'h-48',
    lg: 'h-64',
    full: 'h-full',
    cover: 'h-80'
  };
  const imageSize = style.imageSize as keyof typeof sizeClasses;
  const sizeClass = (imageSize === 'full' || imageSize === 'cover') && sizeClasses[imageSize] ? sizeClasses[imageSize] : '';
  
  return `
    <div class="relative overflow-hidden ${aspectClass} ${sizeClass} ${style.imagePosition === 'left' || style.imagePosition === 'right' ? 'flex-shrink-0 w-1/3' : ''}">
      <img ${lazyLoad ? `src="${placeholder}" data-src="${image}"` : `src="${image}"`} 
           alt="${escapeAttr(post.title)}" 
           class="w-full h-full object-cover transition-transform duration-300 hover:scale-110" 
           ${!lazyLoad ? 'loading="lazy"' : ''} />
      ${post.format && post.format !== 'standard' ? `
        <div class="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full" aria-label="${escapeAttr(post.format)} format">
          ${formatIcons[post.format]}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate single blog card
 */
function generateBlogCard(post: BlogPost, props: BlogCardsProps, index: number, isFeatured: boolean = false): string {
  const {
    layout = { type: 'grid' },
    style = { variant: 'modern' },
    display = {},
    interaction = { clickable: true },
    animation = { enabled: true },
    theme = 'light'
  } = props;
  
  const themeConfig = themeConfigs[theme] || themeConfigs.light;
  const cardClass = cardVariantStyles[style.variant || 'modern'];
  const hoverClass = hoverEffectStyles[style.hoverEffect || 'lift'];
  
  // Radius classes
  const radiusClasses = {
    none: '',
    sm: 'rounded',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    full: 'rounded-3xl'
  };
  const radiusClass = radiusClasses[style.radius || 'lg'];
  
  // Shadow classes
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    colored: 'shadow-2xl shadow-primary/20'
  };
  const shadowClass = shadowClasses[style.shadow || 'md'];
  
  // Build card classes
  const cardClasses = [
    cardClass,
    hoverClass,
    radiusClass,
    shadowClass,
    themeConfig.card,
    interaction.clickable ? 'cursor-pointer' : '',
    animation?.enabled && animation.entryAnimation ? `animate-${animation.entryAnimation}-in` : '',
    isFeatured ? 'col-span-full lg:col-span-2 row-span-2' : '',
    layout.type === 'list' ? 'flex gap-6' : '',
    layout.type === 'timeline' && index % 2 === 1 ? 'lg:ml-auto' : ''
  ].filter(Boolean).join(' ');
  
  // Animation delay
  const animationDelay = animation?.enabled && animation.stagger ? `animation-delay: ${index * animation.stagger}ms` : '';
  
  return `
    <article class="${cardClasses} group relative" 
             style="${animationDelay}"
             data-post-id="${escapeAttr(post.id)}"
             ${interaction.clickable ? `onclick="window.open('${sanitizeUrl(post.url)}', '${interaction.openInNewTab ? '_blank' : '_self'}')"` : ''}
             role="article"
             tabindex="${interaction.clickable ? '0' : '-1'}">
      
      ${generateBadges(post)}
      
      ${style.imagePosition === 'background' ? generateCardImage(post, style, layout, interaction?.lazyLoad) : ''}
      
      ${style.imagePosition === 'left' ? `
        <div class="flex gap-6">
          ${generateCardImage(post, style, layout, interaction?.lazyLoad)}
          <div class="flex-1">
      ` : ''}
      
      ${style.imagePosition === 'top' ? generateCardImage(post, style, layout, interaction?.lazyLoad) : ''}
      
      <div class="${style.imagePosition === 'background' ? 'relative z-10' : ''} p-6">
        ${display.showCategories && post.categories?.length ? `
          <div class="flex flex-wrap gap-2 mb-3">
            ${post.categories.map(cat => `
              <span class="text-xs font-semibold uppercase tracking-wider ${themeConfig.accent}">
                ${escapeHtml(cat)}
              </span>
            `).join('')}
          </div>
        ` : ''}
        
        ${display.showTitle !== false ? `
          <h3 class="text-xl font-bold ${themeConfig.text} mb-2 line-clamp-${display.titleLines || 2} group-hover:text-primary transition-colors">
            ${escapeHtml(post.title)}
          </h3>
        ` : ''}
        
        ${display.showExcerpt && post.excerpt ? `
          <p class="${themeConfig.muted} mb-4 line-clamp-3">
            ${escapeHtml(post.excerpt.substring(0, display.excerptLength || 150))}${post.excerpt.length > (display.excerptLength || 150) ? '...' : ''}
          </p>
        ` : ''}
        
        ${display.showTags && post.tags?.length ? `
          <div class="flex flex-wrap gap-2 mb-4">
            ${post.tags.slice(0, display.maxTags || 3).map(tag => `
              <span class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded">
                #${escapeHtml(tag)}
              </span>
            `).join('')}
            ${post.tags.length > (display.maxTags || 3) ? `
              <span class="px-2 py-1 text-xs ${themeConfig.muted}">
                +${post.tags.length - (display.maxTags || 3)} more
              </span>
            ` : ''}
          </div>
        ` : ''}
        
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            ${display.showAuthor ? generateAuthor(post.author, display.authorDisplay, themeConfig) : ''}
            
            ${display.showDate ? `
              <span class="text-sm ${themeConfig.muted}">
                ${formatDate(post.date, display.dateFormat)}
              </span>
            ` : ''}
            
            ${display.showReadingTime && post.readingTime ? `
              <span class="text-sm ${themeConfig.muted}">
                ${escapeHtml(post.readingTime)}
              </span>
            ` : ''}
          </div>
          
          ${display.showStats && display.statsToShow ? generateStats(post, display.statsToShow, themeConfig) : ''}
        </div>
        
        ${interaction.shareable || interaction.bookmarkable ? `
          <div class="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            ${interaction.bookmarkable ? `
              <button class="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors" 
                      data-bookmark="true"
                      aria-label="Bookmark this post"
                      onclick="event.stopPropagation()">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
                </svg>
              </button>
            ` : ''}
            ${interaction.shareable ? `
              <button class="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors" 
                      data-share="true"
                      aria-label="Share this post"
                      onclick="event.stopPropagation()">
                ${statIcons.shares}
              </button>
            ` : ''}
          </div>
        ` : ''}
      </div>
      
      ${style.imagePosition === 'right' ? `
        ${generateCardImage(post, style, layout, interaction?.lazyLoad)}
      ` : ''}
      
      ${style.imagePosition === 'left' ? `
          </div>
        </div>
      ` : ''}
    </article>
  `;
}

/**
 * Generate loading skeleton
 */
function generateLoadingSkeleton(count: number = 6): string {
  return Array(count).fill(0).map(() => `
    <div class="${skeletonStyles.card} p-0">
      <div class="${skeletonStyles.image}"></div>
      <div class="p-6">
        <div class="${skeletonStyles.title}"></div>
        <div class="${skeletonStyles.text}"></div>
        <div class="${skeletonStyles.text} w-2/3"></div>
        <div class="flex items-center gap-3 mt-4">
          <div class="${skeletonStyles.avatar}"></div>
          <div class="${skeletonStyles.text} w-24"></div>
        </div>
      </div>
    </div>
  `).join('');
}

/**
 * Generate filters section
 */
function generateFilters(filters: any, theme: any): string {
  if (!filters?.enabled) return '';
  
  return `
    <div class="mb-8 ${filters.position === 'left' || filters.position === 'right' ? 'lg:sticky lg:top-4' : ''}">
      ${filters.search ? `
        <div class="mb-4">
          <input
            type="search"
            placeholder="${escapeAttr(filters.searchPlaceholder || 'Search posts...')}"
            data-search="true"
            aria-label="Search posts"
            class="w-full px-4 py-2 border ${theme.border} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      ` : ''}
      
      ${filters.categories ? `
        <div class="mb-4">
          <h4 class="font-semibold ${theme.text} mb-2">Categories</h4>
          <div class="flex flex-wrap gap-2">
            <button class="px-3 py-1 bg-primary text-white rounded-full text-sm" data-category="all" aria-pressed="true">All</button>
            <button class="px-3 py-1 ${theme.hover} rounded-full text-sm" data-category="technology" aria-pressed="false">Technology</button>
            <button class="px-3 py-1 ${theme.hover} rounded-full text-sm" data-category="design" aria-pressed="false">Design</button>
            <button class="px-3 py-1 ${theme.hover} rounded-full text-sm" data-category="business" aria-pressed="false">Business</button>
          </div>
        </div>
      ` : ''}
      
      ${filters.sortOptions ? `
        <div class="mb-4">
          <select class="px-4 py-2 border ${theme.border} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" data-sort="true" aria-label="Sort posts">
            <option value="date">Latest</option>
            <option value="views">Most Viewed</option>
            <option value="likes">Most Liked</option>
            <option value="comments">Most Discussed</option>
          </select>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate pagination
 */
function generatePagination(pagination: any, theme: any): string {
  if (!pagination?.enabled) return '';
  
  const alignmentClasses: Record<'left' | 'center' | 'right', string> = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end'
  };
  const alignment = (pagination.alignment as keyof typeof alignmentClasses) || 'center';
  const alignmentClass = alignmentClasses[alignment];
  
  if (pagination.type === 'loadmore') {
    return `
      <div class="flex ${alignmentClass} mt-12">
        <button class="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
          Load More Posts
        </button>
      </div>
    `;
  }
  
  if (pagination.type === 'simple') {
    return `
      <div class="flex items-center justify-between mt-12">
        <button class="px-4 py-2 ${theme.hover} rounded-lg transition-colors">
          ← Previous
        </button>
        ${pagination.showPageInfo ? `
          <span class="${theme.muted}">Page 1 of 10</span>
        ` : ''}
        <button class="px-4 py-2 ${theme.hover} rounded-lg transition-colors">
          Next →
        </button>
      </div>
    `;
  }
  
  // Numbers pagination
  return `
    <div class="flex ${alignmentClass} gap-2 mt-12">
      <button class="px-3 py-2 ${theme.hover} rounded-lg transition-colors">←</button>
      <button class="px-3 py-2 bg-primary text-white rounded-lg">1</button>
      <button class="px-3 py-2 ${theme.hover} rounded-lg transition-colors">2</button>
      <button class="px-3 py-2 ${theme.hover} rounded-lg transition-colors">3</button>
      <span class="px-3 py-2">...</span>
      <button class="px-3 py-2 ${theme.hover} rounded-lg transition-colors">10</button>
      <button class="px-3 py-2 ${theme.hover} rounded-lg transition-colors">→</button>
    </div>
  `;
}

/**
 * Generate HTML template for Blog/Article Cards component
 */
export const blogCardsTemplate = (props: BlogCardsProps): string => {
  const {
    posts,
    title,
    subtitle,
    description,
    layout = { type: 'grid' },
    interaction = { clickable: true },
    filters,
    pagination,
    animation = { enabled: true },
    theme = 'light',
    loading = false,
    emptyState,
    containerClassName = '',
    sectionId = 'blog-section',
    className = ''
  } = props;
  
  // Get theme configuration
  const themeConfig = themeConfigs[theme] || themeConfigs.light;
  
  // Layout grid classes
  const getGridClasses = () => {
    const { columns = { mobile: 1, tablet: 2, desktop: 3 } } = layout;
    return `grid-cols-${columns.mobile} sm:grid-cols-${columns.tablet} lg:grid-cols-${columns.desktop}`;
  };
  
  // Gap classes
  const gapClasses = {
    none: 'gap-0',
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-12'
  };
  const gapClass = gapClasses[layout.gap || 'lg'];
  
  // Build container classes
  const containerClasses = [
    themeConfig.container,
    'py-12 px-4 sm:px-6 lg:px-8',
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Check if posts is empty
  if (!loading && (!posts || posts.length === 0)) {
    return `
      <section id="${sectionId}" class="${containerClasses}">
        <div class="max-w-7xl mx-auto">
          ${emptyState ? `
            <div class="text-center py-16">
              ${emptyState.icon ? `
                <div class="text-6xl mb-4">${emptyState.icon}</div>
              ` : ''}
              <h3 class="text-2xl font-bold ${themeConfig.text} mb-2">
                ${escapeHtml(emptyState.title || 'No posts found')}
              </h3>
              <p class="${themeConfig.muted} mb-6">
                ${escapeHtml(emptyState.description || 'There are no posts to display at the moment.')}
              </p>
              ${emptyState.action ? `
                <a href="${sanitizeUrl(emptyState.action.url)}" class="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  ${escapeHtml(emptyState.action.text)}
                </a>
              ` : ''}
            </div>
          ` : `
            <p class="text-center ${themeConfig.muted}">No posts available.</p>
          `}
        </div>
      </section>
    `;
  }
  
  return `
    <!-- Blog/Article Cards Section -->
    <section id="${sectionId}"
             class="${containerClasses}"
             data-nexite-component="blog-cards"
             data-nexite-layout="${layout.type}"
             data-nexite-version="1.0.0"
             role="region"
             aria-label="Blog posts">
      
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        ${title || subtitle || description ? `
          <div class="text-center mb-12">
            ${title ? `
              <h2 class="text-3xl sm:text-4xl font-bold ${themeConfig.text} mb-4">
                ${escapeHtml(title)}
              </h2>
            ` : ''}
            
            ${subtitle ? `
              <p class="text-xl ${themeConfig.accent} mb-2">
                ${escapeHtml(subtitle)}
              </p>
            ` : ''}
            
            ${description ? `
              <p class="${themeConfig.muted} max-w-2xl mx-auto">
                ${escapeHtml(description)}
              </p>
            ` : ''}
          </div>
        ` : ''}
        
        <!-- Main Content -->
        <div class="${filters?.enabled && (filters.position === 'left' || filters.position === 'right') ? 'lg:flex lg:gap-8' : ''}">
          <!-- Left Filters -->
          ${filters?.enabled && filters.position === 'left' ? `
            <aside class="lg:w-64 mb-8 lg:mb-0">
              ${generateFilters(filters, themeConfig)}
            </aside>
          ` : ''}
          
          <!-- Posts Grid/List -->
          <div class="flex-1">
            <!-- Top Filters -->
            ${filters?.enabled && filters.position === 'top' ? generateFilters(filters, themeConfig) : ''}
            
            <!-- Loading State -->
            ${loading ? `
              <div class="grid ${getGridClasses()} ${gapClass}">
                ${generateLoadingSkeleton(layout.columns?.desktop || 3)}
              </div>
            ` : ''}
            
            <!-- Posts -->
            ${!loading && posts ? `
              ${layout.type === 'list' ? `
                <div class="space-y-${layout.gap === 'sm' ? '4' : layout.gap === 'lg' ? '8' : '6'}">
                  ${posts.map((post, index) => generateBlogCard(post, props, index)).join('')}
                </div>
              ` : layout.type === 'masonry' ? `
                <div class="columns-1 sm:columns-2 lg:columns-${layout.columns?.desktop || 3} ${gapClass}">
                  ${posts.map((post, index) => `
                    <div class="break-inside-avoid mb-${layout.gap === 'sm' ? '4' : layout.gap === 'lg' ? '8' : '6'}">
                      ${generateBlogCard(post, props, index)}
                    </div>
                  `).join('')}
                </div>
              ` : layout.type === 'timeline' ? `
                <div class="relative">
                  <div class="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700 -translate-x-1/2"></div>
                  <div class="space-y-12">
                    ${posts.map((post, index) => `
                      <div class="relative ${index % 2 === 0 ? 'lg:pr-1/2' : 'lg:pl-1/2 lg:ml-auto'}">
                        <div class="absolute left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2"></div>
                        <div class="${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}">
                          ${generateBlogCard(post, props, index)}
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : layout.type === 'magazine' && layout.featuredFirst && posts.length > 0 ? `
                <div class="grid ${getGridClasses()} ${gapClass}">
                  ${generateBlogCard(posts[0], props, 0, true)}
                  ${posts.slice(1).map((post, index) => generateBlogCard(post, props, index + 1)).join('')}
                </div>
              ` : `
                <div class="grid ${getGridClasses()} ${gapClass}">
                  ${posts.map((post, index) => generateBlogCard(post, props, index, layout.featuredFirst && index === 0)).join('')}
                </div>
              `}
            ` : ''}
            
            <!-- Pagination -->
            ${!loading && pagination ? generatePagination(pagination, themeConfig) : ''}
          </div>
          
          <!-- Right Filters -->
          ${filters?.enabled && filters.position === 'right' ? `
            <aside class="lg:w-64 mt-8 lg:mt-0">
              ${generateFilters(filters, themeConfig)}
            </aside>
          ` : ''}
        </div>
      </div>
    </section>
    
    <!-- Styles -->
    <style>
      /* Entry animations */
      @keyframes fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes slide-in {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      @keyframes scale-in {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
      }
      
      @keyframes flip-in {
        from { opacity: 0; transform: rotateX(-90deg); }
        to { opacity: 1; transform: rotateX(0); }
      }
      
      @keyframes zoom-in {
        from { opacity: 0; transform: scale(0.5); }
        to { opacity: 1; transform: scale(1); }
      }
      
      .animate-fade-in { animation: fade-in 0.5s ease-out; }
      .animate-slide-in { animation: slide-in 0.6s ease-out; }
      .animate-scale-in { animation: scale-in 0.5s ease-out; }
      .animate-flip-in { animation: flip-in 0.7s ease-out; }
      .animate-zoom-in { animation: zoom-in 0.5s ease-out; }
      
      /* Line clamp utilities */
      .line-clamp-1 {
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
      }
      
      .line-clamp-2 {
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      
      .line-clamp-3 {
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
      }
      
      /* Image animations */
      ${animation?.imageAnimation === 'parallax' ? `
        [data-nexite-component="blog-cards"] img {
          transform: translateY(0);
          transition: transform 0.5s ease-out;
        }
        
        [data-nexite-component="blog-cards"] article:hover img {
          transform: translateY(-10px);
        }
      ` : ''}
      
      /* Skeleton animation */
      @keyframes skeleton-pulse {
        0%, 100% { opacity: 0.5; }
        50% { opacity: 1; }
      }
      
      .animate-pulse {
        animation: skeleton-pulse 2s ease-in-out infinite;
      }
      
      /* Responsive adjustments */
      @media (max-width: 1024px) {
        .lg\\:pr-1\\/2 { padding-right: 0; }
        .lg\\:pl-1\\/2 { padding-left: 0; }
        .lg\\:ml-auto { margin-left: 0; }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        [data-nexite-component="blog-cards"] article {
          border: 2px solid currentColor;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        * {
          animation: none !important;
          transition: none !important;
        }
      }
    </style>
    
    <!-- Scripts -->
    <script>
      (function() {
        const section = document.getElementById('${sectionId}');
        
        // Infinite scroll
        ${pagination?.type === 'infinite' ? `
          let loading = false;
          const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting && !loading) {
                loading = true;
                console.log('Load more posts...');
                // Trigger load more
                setTimeout(() => { loading = false; }, 1000);
              }
            });
          }, { threshold: 0.1 });
          
          const lastCard = section.querySelector('article:last-child');
          if (lastCard) observer.observe(lastCard);
        ` : ''}
        
        // Share functionality
        ${interaction?.shareable ? `
          section.querySelectorAll('[data-share]').forEach(btn => {
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const postId = btn.closest('article').dataset.postId;
              console.log('Share post:', postId);
            });
            btn.addEventListener('keydown', (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                btn.click();
              }
            });
          });
        ` : ''}
        
        // Bookmark functionality
        ${interaction?.bookmarkable ? `
          section.querySelectorAll('[data-bookmark]').forEach(btn => {
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const postId = btn.closest('article').dataset.postId;
              console.log('Bookmark post:', postId);
              btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
            });
            btn.addEventListener('keydown', (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                btn.click();
              }
            });
          });
        ` : ''}
        
        // Filter functionality
        ${filters?.enabled ? `
          // Category filter
          section.querySelectorAll('[data-category]').forEach(btn => {
            btn.addEventListener('click', () => {
              const category = btn.dataset.category;
              console.log('Filter by category:', category);
              // Update aria-pressed states
              section.querySelectorAll('[data-category]').forEach(b => {
                b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
                if (b === btn) {
                  b.classList.add('bg-primary', 'text-white');
                  b.classList.remove('${theme.hover}'.split(' ')[0]);
                } else {
                  b.classList.remove('bg-primary', 'text-white');
                  b.classList.add('${theme.hover}'.split(' ')[0]);
                }
              });
            });
          });
          
          // Sort
          const sortSelect = section.querySelector('[data-sort]');
          if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
              console.log('Sort by:', e.target.value);
            });
          }
          
          // Search
          const searchInput = section.querySelector('[data-search]');
          if (searchInput) {
            let searchTimeout;
            searchInput.addEventListener('input', (e) => {
              clearTimeout(searchTimeout);
              searchTimeout = setTimeout(() => {
                console.log('Search:', e.target.value);
              }, 300);
            });
          }
        ` : ''}
        
        // Lazy loading images
        ${interaction?.lazyLoad ? `
          const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
              }
            });
          });
          
          section.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
          });
        ` : ''}
      })();
    </script>
  `.trim();
};