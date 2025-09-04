/**
 * @fileoverview Blog Post Cards template generator
 * Creates blog post card layouts with different styles and configurations
 */

import { BlogPostCardsProps, BlogPost } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  sizeVariants,
  aspectRatioClasses,
  paddingPresets,
  maxWidthClasses,
  gridColumns,
  dateFormats
} from './variants';

/**
 * Generates author information HTML
 */
function generateAuthorInfo(post: BlogPost, showAuthor: boolean, styleConfig: any): string {
  if (!showAuthor || !post.author) return '';
  
  return `
    <div class="flex items-center gap-2">
      ${post.author.avatar ? `
        <img src="${post.author.avatar}" 
          alt="${post.author.name}" 
          class="w-6 h-6 rounded-full object-cover">
      ` : `
        <div class="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-xs font-semibold text-gray-600 dark:text-gray-400">
          ${post.author.name.charAt(0).toUpperCase()}
        </div>
      `}
      <span class="${styleConfig.author}">
        ${post.author.url ? `
          <a href="${post.author.url}" class="hover:underline">
            ${post.author.name}
          </a>
        ` : post.author.name}
      </span>
    </div>
  `;
}

/**
 * Generates post metadata HTML
 */
function generatePostMeta(post: BlogPost, props: BlogPostCardsProps, styleConfig: any): string {
  const metaItems = [];
  
  // Author
  if (props.showAuthor && post.author) {
    metaItems.push(generateAuthorInfo(post, true, styleConfig));
  }
  
  // Date
  if (props.showDate && post.publishedAt) {
    const dateFormat = props.dateFormat || 'relative';
    const formattedDate = dateFormats[dateFormat] ? 
      dateFormats[dateFormat](post.publishedAt) : 
      new Date(post.publishedAt).toLocaleDateString();
    
    metaItems.push(`
      <time datetime="${post.publishedAt}" class="${styleConfig.date}">
        ${formattedDate}
      </time>
    `);
  }
  
  // Reading time
  if (props.showReadingTime && post.readingTime) {
    metaItems.push(`
      <span class="${styleConfig.readingTime}">
        ${post.readingTime} min read
      </span>
    `);
  }
  
  if (metaItems.length === 0) return '';
  
  return `
    <div class="${layoutVariants[props.layout || 'grid'].meta}">
      ${metaItems.join(`
        <span class="text-gray-300 dark:text-gray-600">•</span>
      `)}
    </div>
  `;
}

/**
 * Generates category badge HTML
 */
function generateCategory(post: BlogPost, showCategory: boolean, styleConfig: any): string {
  if (!showCategory || !post.category) return '';
  
  const categoryStyle = post.category.color ? 
    `style="background-color: ${post.category.color}; color: white;"` : '';
  
  return `
    <span class="${styleConfig.category}" ${categoryStyle}>
      ${post.category.name}
    </span>
  `;
}

/**
 * Generates tags HTML
 */
function generateTags(post: BlogPost, showTags: boolean, styleConfig: any): string {
  if (!showTags || !post.tags?.length) return '';
  
  return `
    <div class="flex flex-wrap gap-2 mt-3">
      ${post.tags.map(tag => `
        <span class="${styleConfig.tags}">#${tag}</span>
      `).join('')}
    </div>
  `;
}

/**
 * Generates engagement stats HTML
 */
function generateEngagementStats(post: BlogPost, showEngagement: boolean, styleConfig: any, displayOptions: { showViews?: boolean; showComments?: boolean; showLikes?: boolean }): string {
  if (!showEngagement) return '';
  
  const stats = [];
  
  if (displayOptions.showViews && post.views) {
    stats.push(`
      <span class="flex items-center gap-1 ${styleConfig.meta}">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
        </svg>
        ${post.views.toLocaleString()}
      </span>
    `);
  }
  
  if (displayOptions.showComments && post.comments) {
    stats.push(`
      <span class="flex items-center gap-1 ${styleConfig.meta}">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
        </svg>
        ${post.comments}
      </span>
    `);
  }
  
  if (displayOptions.showLikes && post.likes) {
    stats.push(`
      <span class="flex items-center gap-1 ${styleConfig.meta}">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
        ${post.likes}
      </span>
    `);
  }
  
  if (stats.length === 0) return '';
  
  return `
    <div class="flex items-center gap-4 mt-3">
      ${stats.join('')}
    </div>
  `;
}

/**
 * Generates post image HTML
 */
function generatePostImage(post: BlogPost, props: BlogPostCardsProps, layoutConfig: any, sizeConfig: any): string {
  if (!props.showImages || !post.image) return '';
  
  const aspectRatio = props.imageAspectRatio || '16:9';
  const aspectClass = aspectRatioClasses[aspectRatio];
  
  return `
    <div class="${layoutConfig.imageContainer}">
      <img src="${post.image.src}" 
        alt="${post.image.alt}" 
        class="${layoutConfig.image} ${aspectClass} ${sizeConfig.image}"
        ${post.image.width ? `width="${post.image.width}"` : ''}
        ${post.image.height ? `height="${post.image.height}"` : ''}
        ${props.enableLazyLoading ? 'loading="lazy"' : ''}>
      
      ${post.featured ? `
        <div class="absolute top-4 left-4">
          <span class="inline-flex items-center px-3 py-1 text-xs font-semibold bg-yellow-500 text-white rounded-full">
            <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            Featured
          </span>
        </div>
      ` : ''}
      
      ${generateCategory(post, props.showCategory || false, styleVariants[props.style || 'modern'])}
    </div>
  `;
}

/**
 * Generates post excerpt HTML
 */
function generateExcerpt(post: BlogPost, props: BlogPostCardsProps, styleConfig: any): string {
  if (!props.showExcerpt || !post.excerpt) return '';
  
  let excerpt = post.excerpt;
  if (props.excerptLength && excerpt.split(' ').length > props.excerptLength) {
    excerpt = excerpt.split(' ').slice(0, props.excerptLength).join(' ') + '...';
  }
  
  return `
    <p class="${styleConfig.excerpt}">
      ${excerpt}
    </p>
  `;
}

/**
 * Generates read more link HTML
 */
function generateReadMore(post: BlogPost, props: BlogPostCardsProps, styleConfig: any): string {
  const readMoreText = props.readMoreText || 'Read More';
  const postUrl = post.url || post.slug ? `/${post.slug}` : '#';
  
  return `
    <a href="${postUrl}" 
      class="${styleConfig.readMore}"
      ${props.onPostClick ? `onclick="${props.onPostClick}('${post.id}')"` : ''}>
      ${readMoreText}
      <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </a>
  `;
}

/**
 * Generates single blog post card
 */
function generateBlogCard(post: BlogPost, props: BlogPostCardsProps, layoutConfig: any, styleConfig: any, sizeConfig: any): string {
  const postUrl = post.url || (post.slug ? `/${post.slug}` : '#');
  
  return `
    <article class="${layoutConfig.card} ${styleConfig.card} ${post.className || ''}"
      data-post-id="${post.id}">
      
      ${generatePostImage(post, props, layoutConfig, sizeConfig)}
      
      <div class="${layoutConfig.content} ${sizeConfig.padding}">
        ${generateCategory(post, props.showCategory || false, styleConfig)}
        
        <h3 class="${layoutConfig.title} ${sizeConfig.title} ${styleConfig.title}">
          <a href="${postUrl}" 
            ${props.onPostClick ? `onclick="${props.onPostClick}('${post.id}')"` : ''}>
            ${post.title}
          </a>
        </h3>
        
        ${generatePostMeta(post, props, styleConfig)}
        
        ${generateExcerpt(post, props, styleConfig)}
        
        ${generateTags(post, props.showTags || false, styleConfig)}
        
        ${generateEngagementStats(post, props.showEngagement || false, styleConfig, { showViews: props.showViews, showComments: props.showComments, showLikes: props.showLikes })}
        
        <div class="${layoutConfig.footer}">
          ${generateReadMore(post, props, styleConfig)}
        </div>
      </div>
    </article>
  `;
}

/**
 * Generates grid layout
 */
function generateGridLayout(props: BlogPostCardsProps, layoutConfig: any, styleConfig: any, sizeConfig: any): string {
  const posts = props.posts || [];
  const columns = props.columns || { mobile: 1, tablet: 2, desktop: 3 };
  
  const gridClasses = [
    gridColumns.mobile[columns.mobile || 1],
    gridColumns.tablet[columns.tablet || 2],
    gridColumns.desktop[columns.desktop || 3]
  ].join(' ');
  
  return `
    <div class="${layoutConfig.container}">
      <div class="${layoutConfig.grid} ${gridClasses} ${sizeConfig.gap}">
        ${posts.map(post => generateBlogCard(post, props, layoutConfig, styleConfig, sizeConfig)).join('')}
      </div>
    </div>
  `;
}

/**
 * Generates list layout
 */
function generateListLayout(props: BlogPostCardsProps, layoutConfig: any, styleConfig: any, sizeConfig: any): string {
  const posts = props.posts || [];
  
  return `
    <div class="${layoutConfig.container} ${sizeConfig.spacing}">
      ${posts.map(post => {
        const postUrl = post.url || (post.slug ? `/${post.slug}` : '#');
        
        return `
          <article class="${layoutConfig.item} ${styleConfig.card} ${post.className || ''}"
            data-post-id="${post.id}">
            
            <div class="${layoutConfig.content}">
              ${post.image && props.showImages ? `
                <div class="${layoutConfig.imageContainer}">
                  <img src="${post.image.src}" 
                    alt="${post.image.alt}" 
                    class="${layoutConfig.image} ${sizeConfig.image}"
                    ${props.enableLazyLoading ? 'loading="lazy"' : ''}>
                </div>
              ` : ''}
              
              <div class="${layoutConfig.textContent} ${sizeConfig.padding}">
                ${generateCategory(post, props.showCategory || false, styleConfig)}
                
                <h3 class="${layoutConfig.title} ${sizeConfig.title} ${styleConfig.title}">
                  <a href="${postUrl}" 
                    ${props.onPostClick ? `onclick="${props.onPostClick}('${post.id}')"` : ''}>
                    ${post.title}
                  </a>
                </h3>
                
                ${generatePostMeta(post, props, styleConfig)}
                
                ${generateExcerpt(post, props, styleConfig)}
                
                ${generateTags(post, props.showTags || false, styleConfig)}
                
                <div class="${layoutConfig.footer}">
                  ${generateReadMore(post, props, styleConfig)}
                </div>
              </div>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

/**
 * Generates featured layout
 */
function generateFeaturedLayout(props: BlogPostCardsProps, layoutConfig: any, styleConfig: any, sizeConfig: any): string {
  const posts = props.posts || [];
  const featuredPost = posts.find(post => post.featured) || posts[0];
  const regularPosts = posts.filter(post => post.id !== featuredPost?.id);
  
  if (!featuredPost) return generateGridLayout(props, layoutVariants.grid, styleConfig, sizeConfig);
  
  return `
    <div class="${layoutConfig.container}">
      <!-- Featured Post -->
      <article class="${layoutConfig.featuredPost}"
        data-post-id="${featuredPost.id}">
        
        <div class="${layoutConfig.featuredContent}">
          ${featuredPost.image && props.showImages ? `
            <div class="${layoutConfig.featuredImageContainer}">
              <img src="${featuredPost.image.src}" 
                alt="${featuredPost.image.alt}" 
                class="${layoutConfig.featuredImage}"
                ${props.enableLazyLoading ? 'loading="lazy"' : ''}>
            </div>
          ` : ''}
          
          <div class="${layoutConfig.featuredTextContent}">
            ${generateCategory(featuredPost, props.showCategory || false, styleConfig)}
            
            <h2 class="${layoutConfig.featuredTitle} ${styleConfig.title}">
              <a href="${featuredPost.url || `/${featuredPost.slug}` || '#'}" 
                ${props.onPostClick ? `onclick="${props.onPostClick}('${featuredPost.id}')"` : ''}>
                ${featuredPost.title}
              </a>
            </h2>
            
            ${generatePostMeta(featuredPost, props, styleConfig)}
            
            ${generateExcerpt(featuredPost, props, styleConfig)}
            
            ${generateReadMore(featuredPost, props, styleConfig)}
          </div>
        </div>
      </article>
      
      <!-- Regular Posts -->
      ${regularPosts.length > 0 ? `
        <div class="${layoutConfig.regularGrid} ${sizeConfig.gap}">
          ${regularPosts.map(post => generateBlogCard(post, props, { ...layoutConfig, card: layoutConfig.regularCard }, styleConfig, sizeConfig)).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates filters and search
 */
function generateFiltersAndSearch(props: BlogPostCardsProps): string {
  if (!props.enableFiltering && !props.enableSearch) return '';
  
  return `
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
      data-blog-filters>
      
      <div class="flex flex-wrap items-center gap-4">
        ${props.enableSearch ? `
          <div class="relative">
            <input type="text" 
              class="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 w-64"
              placeholder="${props.searchPlaceholder || 'Search posts...'}"
              data-post-search>
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" 
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>
        ` : ''}
        
        ${props.enableFiltering && props.filters ? `
          ${props.filters.map(filter => `
            <select class="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
              data-filter="${filter.key}">
              <option value="">${filter.label}</option>
              ${filter.options.map(option => `
                <option value="${option.value}" ${option.value === filter.defaultValue ? 'selected' : ''}>
                  ${option.label} ${option.count ? `(${option.count})` : ''}
                </option>
              `).join('')}
            </select>
          `).join('')}
        ` : ''}
      </div>
      
      ${props.enableSorting && props.sortOptions ? `
        <div class="flex items-center gap-3">
          <label class="text-sm text-gray-600 dark:text-gray-400">Sort by:</label>
          <select class="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
            data-sort>
            ${props.sortOptions.map(option => `
              <option value="${option.key}" ${option.key === props.defaultSort ? 'selected' : ''}>
                ${option.label}
              </option>
            `).join('')}
          </select>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates pagination
 */
function generatePagination(props: BlogPostCardsProps): string {
  if (!props.enablePagination && !props.showLoadMore) return '';
  
  return `
    <div class="flex justify-center mt-12" data-blog-pagination>
      ${props.showLoadMore ? `
        <button class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          data-load-more>
          ${props.loadMoreText || 'Load More Posts'}
        </button>
      ` : `
        <nav class="flex items-center space-x-2">
          <button class="px-3 py-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            data-prev-page disabled>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <span class="px-4 py-2 bg-blue-600 text-white rounded-lg">1</span>
          <button class="px-3 py-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            data-next-page>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </nav>
      `}
    </div>
  `;
}

/**
 * Generates JavaScript for interactions
 */
function generateScript(props: BlogPostCardsProps): string {
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-blog-posts]');
        if (!container) return;
        
        // Post search
        ${props.enableSearch ? `
          const searchInput = container.querySelector('[data-post-search]');
          searchInput?.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const posts = container.querySelectorAll('[data-post-id]');
            
            posts.forEach(post => {
              const title = post.querySelector('h2, h3')?.textContent.toLowerCase() || '';
              const excerpt = post.querySelector('p')?.textContent.toLowerCase() || '';
              
              if (title.includes(query) || excerpt.includes(query)) {
                post.style.display = '';
              } else {
                post.style.display = 'none';
              }
            });
            
            ${props.onSearchChange ? `
              if (window.${props.onSearchChange}) {
                window.${props.onSearchChange}(query);
              }
            ` : ''}
          });
        ` : ''}
        
        // Post filtering
        ${props.enableFiltering ? `
          const filterSelects = container.querySelectorAll('[data-filter]');
          filterSelects.forEach(select => {
            select.addEventListener('change', (e) => {
              const filterKey = select.dataset.filter;
              const filterValue = e.target.value;
              
              ${props.onFilterChange ? `
                if (window.${props.onFilterChange}) {
                  window.${props.onFilterChange}(filterKey, filterValue);
                }
              ` : ''}
            });
          });
        ` : ''}
        
        // Post sorting
        ${props.enableSorting ? `
          const sortSelect = container.querySelector('[data-sort]');
          sortSelect?.addEventListener('change', (e) => {
            const sortKey = e.target.value;
            
            ${props.onSortChange ? `
              if (window.${props.onSortChange}) {
                window.${props.onSortChange}(sortKey);
              }
            ` : ''}
          });
        ` : ''}
        
        // Load more functionality
        ${props.showLoadMore ? `
          const loadMoreBtn = container.querySelector('[data-load-more]');
          loadMoreBtn?.addEventListener('click', () => {
            ${props.onLoadMore ? `
              if (window.${props.onLoadMore}) {
                window.${props.onLoadMore}();
              }
            ` : ''}
          });
        ` : ''}
        
        // Post interactions
        container.querySelectorAll('[data-post-id]').forEach(post => {
          const postId = post.dataset.postId;
          
          // Post view tracking
          ${props.onPostView ? `
            if (window.${props.onPostView}) {
              const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                  if (entry.isIntersecting) {
                    window.${props.onPostView}(postId);
                    observer.unobserve(entry.target);
                  }
                });
              });
              observer.observe(post);
            }
          ` : ''}
          
          // Like button functionality
          const likeBtn = post.querySelector('[data-like-post]');
          likeBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            ${props.onPostLike ? `
              if (window.${props.onPostLike}) {
                window.${props.onPostLike}(postId);
              }
            ` : ''}
          });
        });
        
        // Author clicks
        container.querySelectorAll('[data-author]').forEach(author => {
          author.addEventListener('click', (e) => {
            const authorName = author.dataset.author;
            ${props.onAuthorClick ? `
              if (window.${props.onAuthorClick}) {
                window.${props.onAuthorClick}(authorName);
              }
            ` : ''}
          });
        });
        
        // Category clicks
        container.querySelectorAll('[data-category]').forEach(category => {
          category.addEventListener('click', (e) => {
            const categoryName = category.dataset.category;
            ${props.onCategoryClick ? `
              if (window.${props.onCategoryClick}) {
                window.${props.onCategoryClick}(categoryName);
              }
            ` : ''}
          });
        });
        
        // Tag clicks
        container.querySelectorAll('[data-tag]').forEach(tag => {
          tag.addEventListener('click', (e) => {
            const tagName = tag.dataset.tag;
            ${props.onTagClick ? `
              if (window.${props.onTagClick}) {
                window.${props.onTagClick}(tagName);
              }
            ` : ''}
          });
        });
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function blogPostCardsTemplate(props: BlogPostCardsProps): string {
  const layout = props.layout || 'grid';
  const style = props.style || 'modern';
  const size = props.size || 'md';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'xl';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  
  const backgroundStyles = props.background ? {
    'color': `background-color: ${props.background.value}`,
    'gradient': `background: ${props.background.value}`,
    'pattern': `background-image: url('${props.background.value}')`,
    'image': `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`
  }[props.background.type] : '';
  
  // Generate layout-specific content
  let layoutContent = '';
  switch (layout) {
    case 'list':
      layoutContent = generateListLayout(props, layoutConfig, styleConfig, sizeConfig);
      break;
    case 'featured':
      layoutContent = generateFeaturedLayout(props, layoutConfig, styleConfig, sizeConfig);
      break;
    case 'grid':
    default:
      layoutContent = generateGridLayout(props, layoutConfig, styleConfig, sizeConfig);
      break;
  }
  
  return `
    <section id="${props.sectionId || 'blog-posts'}" 
      class="${paddingClass} ${props.containerClassName || ''}"
      style="${backgroundStyles}"
      data-blog-posts>
      
      <div class="${maxWidthClass} mx-auto">
        ${props.loading ? `
          <div class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ` : props.error ? `
          <div class="text-center py-12">
            <div class="text-red-600 dark:text-red-400 mb-4">
              <svg class="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              ${props.error}
            </div>
          </div>
        ` : !props.posts?.length ? `
          <div class="text-center py-12 text-gray-500 dark:text-gray-400">
            ${props.emptyMessage || 'No blog posts available'}
          </div>
        ` : `
          ${props.title || props.subtitle || props.description ? `
            <div class="text-center mb-12">
              ${props.subtitle ? `
                <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                  ${props.subtitle}
                </p>
              ` : ''}
              ${props.title ? `
                <h2 class="${sizeConfig.title} font-bold mb-4 text-gray-900 dark:text-white">
                  ${props.title}
                </h2>
              ` : ''}
              ${props.description ? `
                <p class="${sizeConfig.container} text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                  ${props.description}
                </p>
              ` : ''}
            </div>
          ` : ''}
          
          ${generateFiltersAndSearch(props)}
          
          <div class="relative ${props.enableAnimations ? 'transition-all duration-300' : ''}">
            ${layoutContent}
          </div>
          
          ${generatePagination(props)}
        `}
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      ${props.enableAnimations ? `
        @keyframes blog-card-hover {
          0% { transform: translateY(0); }
          100% { transform: translateY(-5px); }
        }
        
        [data-post-id]:hover {
          animation: blog-card-hover 0.3s ease-in-out forwards;
        }
        
        ${props.staggerAnimations ? `
          [data-post-id] {
            animation-delay: calc(var(--post-index, 0) * 0.1s);
          }
        ` : ''}
      ` : ''}
      
      /* Text truncation utilities */
      .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      
      .line-clamp-3 {
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      
      /* Responsive image aspect ratios */
      .aspect-square { aspect-ratio: 1 / 1; }
      .aspect-4\/3 { aspect-ratio: 4 / 3; }
      .aspect-video { aspect-ratio: 16 / 9; }
      .aspect-3\/2 { aspect-ratio: 3 / 2; }
      
      /* Blog layout specific styles */
      ${layout === 'masonry' ? `
        @supports (columns: 1) {
          .masonry-container {
            columns: 1;
            column-gap: 1.5rem;
          }
          
          @media (min-width: 640px) {
            .masonry-container {
              columns: 2;
            }
          }
          
          @media (min-width: 1024px) {
            .masonry-container {
              columns: 3;
            }
          }
          
          .masonry-item {
            break-inside: avoid;
            margin-bottom: 1.5rem;
          }
        }
      ` : ''}
      
      /* Loading and error states */
      .blog-skeleton {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading 1.5s infinite;
      }
      
      @keyframes loading {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }
    </style>
  `;
}