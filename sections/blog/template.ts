/**
 * @fileoverview Blog component template
 * HTML generation functions for blog posts, articles, and content listing sections
 */

import { BlogProps, BlogPost, Author, BlogCategory, BlogTag } from './types';
import { blogVariants, gridConfigurations, imageAspectRatios, avatarSizes, sidebarStyles } from './variants';

/**
 * Generate individual blog post HTML
 */
function generateBlogPost(
  post: BlogPost, 
  style: any, 
  variant: string,
  showAuthor: boolean, 
  showDate: boolean, 
  showReadingTime: boolean, 
  showExcerpt: boolean,
  showViews: boolean,
  showLikes: boolean,
  showComments: boolean,
  lazyLoad: boolean
): string {
  const imageHtml = post.featuredImage ? `
    <div class="relative overflow-hidden ${variant === 'list' ? 'lg:w-64 flex-shrink-0' : ''}">
      <img 
        src="${post.featuredImage.src}" 
        alt="${post.featuredImage.alt}"
        class="${style.image}"
        ${lazyLoad ? 'loading="lazy"' : ''}
        ${post.featuredImage.width ? `width="${post.featuredImage.width}"` : ''}
        ${post.featuredImage.height ? `height="${post.featuredImage.height}"` : ''}
      >
      ${post.premium ? `
        <div class="absolute top-2 right-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded">
          PREMIUM
        </div>
      ` : ''}
      ${post.sponsored ? `
        <div class="absolute top-2 left-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">
          SPONSORED
        </div>
      ` : ''}
    </div>
  ` : '';

  const categoryHtml = post.category ? `
    <div class="${style.category}">
      ${post.category.icon ? `
        <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 24 24">
          ${getCategoryIcon(post.category.icon)}
        </svg>
      ` : ''}
      ${post.category.name}
    </div>
  ` : '';

  const authorHtml = showAuthor ? `
    <div class="${style.author}">
      ${post.author.avatar ? `
        <img src="${post.author.avatar}" alt="${post.author.name}" class="w-8 h-8 rounded-full object-cover">
      ` : `
        <div class="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
          <span class="text-xs font-semibold text-muted-foreground">${post.author.name.charAt(0)}</span>
        </div>
      `}
      <div>
        <div class="font-medium text-foreground">${post.author.name}</div>
        ${post.author.title ? `<div class="text-xs text-muted-foreground">${post.author.title}</div>` : ''}
      </div>
      ${post.author.verified ? `
        <svg class="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      ` : ''}
    </div>
  ` : '';

  const metaItems = [];
  
  if (showDate) {
    metaItems.push(`<time datetime="${post.publishedAt}">${formatDate(post.publishedAt)}</time>`);
  }
  
  if (showReadingTime && post.readingTime) {
    metaItems.push(`<span>${post.readingTime} min read</span>`);
  }
  
  if (showViews && post.views) {
    metaItems.push(`<span>${formatNumber(post.views)} views</span>`);
  }
  
  if (showLikes && post.likes) {
    metaItems.push(`<span>${formatNumber(post.likes)} likes</span>`);
  }
  
  if (showComments && post.comments) {
    metaItems.push(`<span>${formatNumber(post.comments)} comments</span>`);
  }

  const metaHtml = metaItems.length > 0 ? `
    <div class="${style.meta}">
      ${metaItems.join('<span class="mx-1">•</span>')}
    </div>
  ` : '';

  const tagsHtml = post.tags && post.tags.length > 0 ? `
    <div class="flex flex-wrap gap-2 mt-3">
      ${post.tags.map(tag => `
        <span class="${style.tags}">#${tag.name}</span>
      `).join('')}
    </div>
  ` : '';

  const excerptHtml = showExcerpt && post.excerpt ? `
    <p class="${style.excerpt}">${post.excerpt}</p>
  ` : '';

  const socialProofHtml = (post.likes || post.comments || post.shares) ? `
    <div class="flex items-center gap-4 text-sm text-muted-foreground mt-4">
      ${post.likes ? `
        <div class="flex items-center gap-1">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          ${formatNumber(post.likes)}
        </div>
      ` : ''}
      ${post.comments ? `
        <div class="flex items-center gap-1">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          ${formatNumber(post.comments)}
        </div>
      ` : ''}
      ${post.shares ? `
        <div class="flex items-center gap-1">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
          </svg>
          ${formatNumber(post.shares)}
        </div>
      ` : ''}
    </div>
  ` : '';

  return `
    <article class="${style.post} ${post.className || ''}" data-post-id="${post.id}">
      <a href="${post.url}" class="block">
        ${imageHtml}
        <div class="${variant === 'list' ? 'flex-1' : 'p-6'}">
          ${categoryHtml}
          <h3 class="${style.title} mt-2 mb-3">${post.title}</h3>
          ${post.subtitle ? `<p class="text-muted-foreground mb-3">${post.subtitle}</p>` : ''}
          ${excerptHtml}
          ${metaHtml}
          ${authorHtml}
          ${tagsHtml}
          ${socialProofHtml}
        </div>
      </a>
    </article>
  `;
}

/**
 * Generate featured post HTML
 */
function generateFeaturedPost(post: BlogPost, style: any): string {
  return `
    <article class="lg:col-span-8 relative overflow-hidden rounded-2xl bg-card border border-border">
      <a href="${post.url}" class="block group">
        ${post.featuredImage ? `
          <div class="relative h-96 lg:h-[500px]">
            <img 
              src="${post.featuredImage.src}" 
              alt="${post.featuredImage.alt}"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-8 text-white">
              ${post.category ? `
                <div class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/20 backdrop-blur-sm text-white mb-4">
                  ${post.category.name}
                </div>
              ` : ''}
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 leading-tight">${post.title}</h2>
              ${post.excerpt ? `<p class="text-lg text-white/90 mb-4 line-clamp-2">${post.excerpt}</p>` : ''}
              <div class="flex items-center gap-4 text-sm text-white/80">
                <div class="flex items-center gap-2">
                  ${post.author.avatar ? `
                    <img src="${post.author.avatar}" alt="${post.author.name}" class="w-8 h-8 rounded-full">
                  ` : ''}
                  <span class="font-medium">${post.author.name}</span>
                </div>
                <time datetime="${post.publishedAt}">${formatDate(post.publishedAt)}</time>
                ${post.readingTime ? `<span>${post.readingTime} min read</span>` : ''}
              </div>
            </div>
          </div>
        ` : `
          <div class="p-8">
            ${post.category ? `
              <div class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary mb-4">
                ${post.category.name}
              </div>
            ` : ''}
            <h2 class="text-3xl lg:text-4xl font-bold mb-4 text-foreground leading-tight">${post.title}</h2>
            ${post.excerpt ? `<p class="text-lg text-muted-foreground mb-6">${post.excerpt}</p>` : ''}
            <div class="flex items-center gap-4 text-sm text-muted-foreground">
              <div class="flex items-center gap-2">
                ${post.author.avatar ? `
                  <img src="${post.author.avatar}" alt="${post.author.name}" class="w-8 h-8 rounded-full">
                ` : ''}
                <span class="font-medium">${post.author.name}</span>
              </div>
              <time datetime="${post.publishedAt}">${formatDate(post.publishedAt)}</time>
              ${post.readingTime ? `<span>${post.readingTime} min read</span>` : ''}
            </div>
          </div>
        `}
      </a>
    </article>
  `;
}

/**
 * Generate sidebar content HTML
 */
function generateSidebar(
  categories: BlogCategory[] = [],
  tags: BlogTag[] = [],
  posts: BlogPost[] = [],
  sidebarConfig: any
): string {
  const widgets = [];

  // Categories widget
  if (sidebarConfig.showCategories && categories.length > 0) {
    widgets.push(`
      <div class="${sidebarStyles.widget}">
        <h3 class="${sidebarStyles.title}">Categories</h3>
        <div class="${sidebarStyles.list}">
          ${categories.map(category => `
            <div class="${sidebarStyles.item}">
              <a href="/category/${category.slug}" class="text-foreground hover:text-primary transition-colors">
                ${category.name}
              </a>
              ${category.count ? `<span class="text-muted-foreground text-sm">${category.count}</span>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `);
  }

  // Popular tags widget
  if (sidebarConfig.showTags && tags.length > 0) {
    widgets.push(`
      <div class="${sidebarStyles.widget}">
        <h3 class="${sidebarStyles.title}">Popular Tags</h3>
        <div class="flex flex-wrap gap-2">
          ${tags.slice(0, 15).map(tag => `
            <a href="/tag/${tag.slug}" class="inline-flex items-center px-3 py-1 rounded-full text-xs bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
              #${tag.name}
            </a>
          `).join('')}
        </div>
      </div>
    `);
  }

  // Recent posts widget
  if (sidebarConfig.showRecentPosts && posts.length > 0) {
    const recentPosts = posts.slice(0, 5);
    widgets.push(`
      <div class="${sidebarStyles.widget}">
        <h3 class="${sidebarStyles.title}">Recent Posts</h3>
        <div class="space-y-4">
          ${recentPosts.map(post => `
            <article class="group">
              <a href="${post.url}" class="block">
                <div class="flex gap-3">
                  ${post.featuredImage ? `
                    <img src="${post.featuredImage.src}" alt="${post.featuredImage.alt}" class="w-16 h-16 object-cover rounded-lg">
                  ` : ''}
                  <div class="flex-1 min-w-0">
                    <h4 class="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">
                      ${post.title}
                    </h4>
                    <time class="text-xs text-muted-foreground" datetime="${post.publishedAt}">
                      ${formatDate(post.publishedAt)}
                    </time>
                  </div>
                </div>
              </a>
            </article>
          `).join('')}
        </div>
      </div>
    `);
  }

  // Newsletter widget
  if (sidebarConfig.showNewsletter) {
    widgets.push(`
      <div class="${sidebarStyles.widget}">
        <h3 class="${sidebarStyles.title}">Subscribe to Newsletter</h3>
        <p class="text-sm text-muted-foreground mb-4">Get the latest posts delivered right to your inbox.</p>
        <form class="space-y-3">
          <input 
            type="email" 
            placeholder="Enter your email" 
            class="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
          <button type="submit" class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Subscribe
          </button>
        </form>
      </div>
    `);
  }

  // Search widget
  if (sidebarConfig.showSearch) {
    widgets.push(`
      <div class="${sidebarStyles.widget}">
        <h3 class="${sidebarStyles.title}">Search</h3>
        <div class="relative">
          <input 
            type="text" 
            placeholder="Search posts..." 
            class="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
          <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>
      </div>
    `);
  }

  return widgets.join('');
}

/**
 * Generate section header HTML
 */
function generateHeader(title?: string, subtitle?: string, description?: string, centered: boolean = true): string {
  if (!title && !subtitle && !description) return '';

  const alignmentClass = centered ? 'text-center' : 'text-left';

  return `
    <div class="space-y-4 ${alignmentClass} mb-12">
      ${subtitle ? `<div class="text-sm font-semibold text-primary uppercase tracking-wider">${subtitle}</div>` : ''}
      ${title ? `<h2 class="text-3xl md:text-4xl font-bold text-foreground">${title}</h2>` : ''}
      ${description ? `<p class="text-lg text-muted-foreground max-w-3xl ${centered ? 'mx-auto' : ''}">${description}</p>` : ''}
    </div>
  `;
}

/**
 * Generate pagination HTML
 */
function generatePagination(currentPage: number, totalPages: number): string {
  if (totalPages <= 1) return '';

  const pages = [];
  const showEllipsis = totalPages > 7;

  // Previous button
  pages.push(`
    <button 
      class="px-4 py-2 text-sm font-medium rounded-lg border border-border hover:bg-muted transition-colors ${currentPage <= 1 ? 'cursor-not-allowed opacity-50' : ''}"
      ${currentPage <= 1 ? 'disabled' : ''}
    >
      Previous
    </button>
  `);

  // Page numbers
  if (showEllipsis) {
    // Show first page
    pages.push(`
      <button class="px-4 py-2 text-sm font-medium rounded-lg ${currentPage === 1 ? 'bg-primary text-primary-foreground' : 'border border-border hover:bg-muted'} transition-colors">
        1
      </button>
    `);

    if (currentPage > 3) {
      pages.push('<span class="px-2 text-muted-foreground">...</span>');
    }

    // Show current page and surrounding pages
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(`
        <button class="px-4 py-2 text-sm font-medium rounded-lg ${currentPage === i ? 'bg-primary text-primary-foreground' : 'border border-border hover:bg-muted'} transition-colors">
          ${i}
        </button>
      `);
    }

    if (currentPage < totalPages - 2) {
      pages.push('<span class="px-2 text-muted-foreground">...</span>');
    }

    // Show last page
    if (totalPages > 1) {
      pages.push(`
        <button class="px-4 py-2 text-sm font-medium rounded-lg ${currentPage === totalPages ? 'bg-primary text-primary-foreground' : 'border border-border hover:bg-muted'} transition-colors">
          ${totalPages}
        </button>
      `);
    }
  } else {
    // Show all pages
    for (let i = 1; i <= totalPages; i++) {
      pages.push(`
        <button class="px-4 py-2 text-sm font-medium rounded-lg ${currentPage === i ? 'bg-primary text-primary-foreground' : 'border border-border hover:bg-muted'} transition-colors">
          ${i}
        </button>
      `);
    }
  }

  // Next button
  pages.push(`
    <button 
      class="px-4 py-2 text-sm font-medium rounded-lg border border-border hover:bg-muted transition-colors ${currentPage >= totalPages ? 'cursor-not-allowed opacity-50' : ''}"
      ${currentPage >= totalPages ? 'disabled' : ''}
    >
      Next
    </button>
  `);

  return `
    <nav class="flex items-center justify-center gap-2 mt-12" aria-label="Pagination">
      ${pages.join('')}
    </nav>
  `;
}

/**
 * Generate loading skeleton HTML
 */
function generateLoadingSkeleton(variant: string, count: number): string {
  const skeletonItems = Array.from({ length: count }, (_, i) => `
    <div class="bg-card rounded-xl border border-border overflow-hidden">
      <div class="animate-pulse bg-gray-200 w-full h-48"></div>
      <div class="p-6 space-y-3">
        <div class="animate-pulse bg-gray-200 h-4 w-1/4 rounded"></div>
        <div class="animate-pulse bg-gray-200 h-6 w-3/4 rounded"></div>
        <div class="animate-pulse bg-gray-200 h-4 w-full rounded"></div>
        <div class="animate-pulse bg-gray-200 h-4 w-2/3 rounded"></div>
        <div class="flex items-center gap-3 mt-4">
          <div class="animate-pulse bg-gray-200 w-8 h-8 rounded-full"></div>
          <div class="animate-pulse bg-gray-200 h-4 w-24 rounded"></div>
        </div>
      </div>
    </div>
  `).join('');

  const gridClass = variant === 'list' ? 'space-y-8' : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';

  return `
    <div class="${gridClass}">
      ${skeletonItems}
    </div>
  `;
}

/**
 * Format date for display
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
}

/**
 * Format number with abbreviations
 */
function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

/**
 * Get category icon SVG
 */
function getCategoryIcon(iconName: string): string {
  const icons: Record<string, string> = {
    'tech': '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    'business': '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',
    'design': '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    'default': '<circle cx="12" cy="12" r="10"/>'
  };
  
  return icons[iconName] || icons['default'];
}

/**
 * Main template function
 */
export function blogTemplate(props: BlogProps): string {
  const {
    title,
    subtitle,
    description,
    posts = [],
    featuredPosts = [],
    categories = [],
    tags = [],
    variant = 'grid',
    style = 'modern',
    theme = 'light',
    postsPerRow = 3,
    showFeatured = true,
    showCategories = true,
    showTags = true,
    showAuthor = true,
    showDate = true,
    showReadingTime = true,
    showExcerpt = true,
    showViews = false,
    showLikes = false,
    showComments = false,
    showSidebar = false,
    sidebarPosition = 'right',
    sidebar = {},
    loading = false,
    centered = true,
    maxWidth = 'xl',
    spacing = { section: 'normal', posts: 'normal' },
    sectionId = 'blog',
    containerClassName = '',
    postClassName = '',
    sidebarClassName = '',
    ariaLabel,
    ariaDescribedBy,
    lazyLoad = true
  } = props;

  // Get variant configurations
  const layoutConfig = blogVariants.layout[variant];
  const styleConfig = blogVariants.style[style];
  const themeConfig = blogVariants.theme[theme];
  const spacingConfig = blogVariants.spacing[spacing.section || 'normal'];

  // Generate max width class
  const maxWidthClass = maxWidth === 'full' ? 'max-w-full' : `max-w-${maxWidth}`;

  // Generate grid class for columns
  const gridClass = gridConfigurations[postsPerRow] || gridConfigurations[3];

  // Loading state
  if (loading) {
    return `
      <section id="${sectionId}" class="${layoutConfig.container} ${themeConfig.container} ${containerClassName}" 
               ${ariaLabel ? `aria-label="${ariaLabel}"` : ''} 
               ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}>
        <div class="${layoutConfig.layout.replace('max-w-7xl', maxWidthClass)}">
          ${generateHeader(title, subtitle, description, centered)}
          ${generateLoadingSkeleton(variant, postsPerRow * 2)}
        </div>
      </section>
    `;
  }

  // Generate featured posts HTML
  const featuredHtml = showFeatured && featuredPosts.length > 0 ? `
    <div class="mb-16">
      <h3 class="text-2xl font-bold text-foreground mb-8">Featured Posts</h3>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        ${featuredPosts.slice(0, 1).map(post => generateFeaturedPost(post, styleConfig)).join('')}
        <div class="lg:col-span-4 space-y-6">
          ${featuredPosts.slice(1, 3).map(post => generateBlogPost(
            post, styleConfig, 'cards', showAuthor, showDate, showReadingTime, showExcerpt, 
            showViews, showLikes, showComments, lazyLoad
          )).join('')}
        </div>
      </div>
    </div>
  ` : '';

  // Generate main posts HTML
  const postsHtml = posts.length > 0 ? `
    <div class="${layoutConfig.grid.replace('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3', `${variant === 'list' ? 'space-y-8' : `grid ${gridClass}`}`)} ${spacingConfig.posts}">
      ${posts.map(post => generateBlogPost(
        post, styleConfig, variant, showAuthor, showDate, showReadingTime, showExcerpt, 
        showViews, showLikes, showComments, lazyLoad
      )).join('')}
    </div>
  ` : `
    <div class="text-center py-12">
      <h3 class="text-xl font-semibold text-foreground mb-2">No posts found</h3>
      <p class="text-muted-foreground">Check back later for new content.</p>
    </div>
  `;

  // Generate sidebar HTML
  const sidebarHtml = showSidebar ? `
    <aside class="${layoutConfig.sidebar} ${sidebarClassName}">
      ${generateSidebar(categories, tags, posts, sidebar)}
    </aside>
  ` : '';

  // Generate pagination HTML
  const paginationHtml = posts.length > 0 ? generatePagination(1, 5) : '';

  // Layout with or without sidebar
  const mainContent = showSidebar ? `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      ${sidebarPosition === 'left' ? sidebarHtml : ''}
      <main class="${showSidebar ? 'lg:col-span-8' : 'lg:col-span-12'}">
        ${featuredHtml}
        ${postsHtml}
        ${paginationHtml}
      </main>
      ${sidebarPosition === 'right' ? sidebarHtml : ''}
    </div>
  ` : `
    <main>
      ${featuredHtml}
      ${postsHtml}
      ${paginationHtml}
    </main>
  `;

  return `
    <section id="${sectionId}" class="${layoutConfig.container} ${themeConfig.container} ${containerClassName}" 
             ${ariaLabel ? `aria-label="${ariaLabel}"` : ''} 
             ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}>
      <div class="${layoutConfig.layout.replace('max-w-7xl', maxWidthClass)}">
        ${generateHeader(title, subtitle, description, centered)}
        ${mainContent}
      </div>
    </section>
  `;
}