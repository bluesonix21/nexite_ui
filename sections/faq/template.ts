/**
 * @fileoverview FAQ component HTML template generator
 * Professional-grade template with search, categorization and accordion features
 */

import { FAQProps, FAQItem, FAQCategory } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants, 
  spacingVariants,
  gridLayouts,
  searchVariants,
  categoryVariants,
  accordionVariants
} from './variants';

/**
 * Generate Lucide icon SVG
 */
function generateIcon(iconName: string, className: string = 'w-5 h-5'): string {
  const icons: Record<string, string> = {
    // Navigation and UI icons
    'chevron-down': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>`,
    'chevron-up': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/></svg>`,
    'chevron-right': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`,
    'plus': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>`,
    'minus': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/></svg>`,
    
    // Search and filter icons
    'search': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`,
    'filter': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z"/></svg>`,
    'x': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    
    // Question and help icons
    'help-circle': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    'message-circle': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>`,
    'book-open': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
    
    // Category icons
    'folder': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>`,
    'tag': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>`,
    'grid': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>`,
    'list': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>`,
    
    // Contact and support icons
    'phone': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`,
    'mail': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    'message-square': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>`,
    
    // Action icons
    'external-link': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`,
    'share': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>`,
    'thumbs-up': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/></svg>`,
    'thumbs-down': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018c.163 0 .326.02.485.06L17 4m-7 10v5a2 2 0 002 2h.095c.5 0 .905-.405.905-.905 0-.714.211-1.412.608-2.006L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5"/></svg>`
  };
  
  return icons[iconName] || generateIcon('help-circle', className);
}

/**
 * Generate search input HTML
 */
function generateSearchInput(search: FAQProps['search'], style: string): string {
  if (!search?.enabled) return '';
  
  const config = searchVariants[style] || searchVariants.modern;
  const placeholder = search.placeholder || 'Search frequently asked questions...';
  
  return `
    <div class="${config.container}" data-faq-search>
      ${generateIcon('search', `${config.icon} w-5 h-5`)}
      <input type="text" 
             class="${config.input}"
             placeholder="${placeholder}"
             data-search-input
             ${search.minChars ? `data-min-chars="${search.minChars}"` : ''}
             ${search.debounceDelay ? `data-debounce="${search.debounceDelay}"` : ''}>
      
      <!-- Search Results Dropdown -->
      <div class="${config.results} hidden" data-search-results>
        <div class="p-4 text-center text-muted-foreground" data-no-results>
          No results found
        </div>
      </div>
      
      ${search.showStats ? `
        <div class="mt-2 text-sm text-muted-foreground text-center" data-search-stats>
          <span data-results-count>0</span> results found
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate category filter HTML
 */
function generateCategoryFilter(categories: FAQCategory[], filter: FAQProps['filter'], style: string): string {
  if (!categories || categories.length === 0 || !filter?.enableCategoryFilter) return '';
  
  const filterStyle = filter.style || 'buttons';
  const config = categoryVariants[filterStyle];
  
  switch (filterStyle) {
    case 'buttons':
      return `
        <div class="${config.container}" data-category-filter>
          <button class="${config.button} ${config.buttonActive}" data-category="all">
            All Questions
          </button>
          ${categories.map(category => `
            <button class="${config.button} ${config.buttonInactive}" data-category="${category.id}">
              ${category.icon ? generateIcon(category.icon, 'w-4 h-4 mr-2 inline') : ''}
              ${category.name}
              ${category.count ? `<span class="ml-2 text-xs opacity-75">(${category.count})</span>` : ''}
            </button>
          `).join('')}
        </div>
      `;
      
    case 'dropdown':
      return `
        <div class="${config.container}" data-category-filter>
          <button class="${config.trigger}" data-category-dropdown>
            <span>All Categories</span>
            ${generateIcon('chevron-down', 'w-4 h-4')}
          </button>
          <div class="${config.menu} hidden" data-category-menu>
            <div class="${config.item}" data-category="all">All Questions</div>
            ${categories.map(category => `
              <div class="${config.item}" data-category="${category.id}">
                ${category.icon ? generateIcon(category.icon, 'w-4 h-4 mr-2 inline') : ''}
                ${category.name}
                ${category.count ? `<span class="ml-auto text-xs opacity-75">${category.count}</span>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      `;
      
    case 'chips':
      return `
        <div class="${config.container}" data-category-filter>
          <button class="${config.chip} ${config.chipActive}" data-category="all">
            All
          </button>
          ${categories.map(category => `
            <button class="${config.chip} ${config.chipInactive}" data-category="${category.id}">
              ${category.icon ? generateIcon(category.icon, 'w-3 h-3 mr-1 inline') : ''}
              ${category.name}
            </button>
          `).join('')}
        </div>
      `;
      
    default:
      return generateCategoryFilter(categories, { ...filter, style: 'buttons' }, style);
  }
}

/**
 * Generate FAQ item HTML
 */
function generateFAQItem(
  faq: FAQItem,
  index: number,
  variant: string,
  variantConfig: any,
  styleConfig: any,
  themeConfig: any,
  props: FAQProps
): string {
  const { 
    animated = true, 
    showNumbers = false,
    showLastUpdated = false,
    showCategoryBadges = false,
    enableSharing = false,
    enableVoting = false,
    allowMultipleOpen = true
  } = props;
  
  const faqClasses = [
    variantConfig.faq,
    styleConfig.faq,
    themeConfig.faq,
    faq.featured ? themeConfig.featured : '',
    faq.className || ''
  ].filter(Boolean).join(' ');
  
  const questionClasses = [
    variantConfig.question,
    styleConfig.question,
    themeConfig.question
  ].filter(Boolean).join(' ');
  
  const answerClasses = [
    variantConfig.answer,
    styleConfig.answer,
    themeConfig.answer
  ].filter(Boolean).join(' ');
  
  const animationDelay = animated ? `style="animation-delay: ${index * 0.1}s"` : '';
  const isAccordion = variant === 'accordion';
  const defaultExpanded = faq.defaultExpanded || false;
  
  const expandIcon = isAccordion ? (
    defaultExpanded ? 
      generateIcon('chevron-up', 'w-5 h-5 transition-transform duration-200') :
      generateIcon('chevron-down', 'w-5 h-5 transition-transform duration-200')
  ) : '';
  
  return `
    <div class="${faqClasses} ${animated ? 'animate-fade-in-up' : ''}" 
         ${animationDelay}
         data-faq-item
         data-faq-id="${faq.id}"
         data-faq-category="${faq.category || 'general'}"
         data-faq-keywords="${(faq.keywords || []).join(',')}"
         data-faq-expanded="${defaultExpanded}">
      
      ${showNumbers ? `
        <div class="absolute top-4 left-4 w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">
          ${index + 1}
        </div>
      ` : ''}
      
      ${isAccordion ? `
        <!-- Accordion Question Button -->
        <button class="${questionClasses} hover:text-primary transition-colors"
                data-faq-trigger
                aria-expanded="${defaultExpanded}"
                aria-controls="faq-answer-${faq.id}">
          <div class="flex items-center space-x-3">
            ${faq.icon ? generateIcon(faq.icon, `${styleConfig.icon} w-5 h-5`) : ''}
            <span class="text-left flex-1">${faq.question}</span>
          </div>
          <div class="flex items-center space-x-2">
            ${showCategoryBadges && faq.category ? `
              <span class="${styleConfig.badge}">
                ${faq.category}
              </span>
            ` : ''}
            ${expandIcon}
          </div>
        </button>
        
        <!-- Accordion Answer -->
        <div class="${answerClasses} ${defaultExpanded ? 'block' : 'hidden'}"
             id="faq-answer-${faq.id}"
             data-faq-answer>
          <div class="prose prose-sm max-w-none">
            ${faq.answer}
          </div>
          
          ${showLastUpdated && faq.lastUpdated ? `
            <div class="text-xs text-muted-foreground mt-4">
              Last updated: ${faq.lastUpdated}
            </div>
          ` : ''}
          
          <!-- FAQ Actions -->
          <div class="flex items-center justify-between mt-6 pt-4 border-t border-border">
            <div class="flex items-center space-x-4">
              ${enableVoting ? `
                <div class="flex items-center space-x-2">
                  <span class="text-sm text-muted-foreground">Was this helpful?</span>
                  <button class="p-1 hover:bg-accent rounded transition-colors" data-vote="up" title="Yes">
                    ${generateIcon('thumbs-up', 'w-4 h-4')}
                  </button>
                  <button class="p-1 hover:bg-accent rounded transition-colors" data-vote="down" title="No">
                    ${generateIcon('thumbs-down', 'w-4 h-4')}
                  </button>
                </div>
              ` : ''}
              
              ${faq.helpUrl ? `
                <a href="${faq.helpUrl}" 
                   class="text-sm text-primary hover:text-primary/80 transition-colors"
                   target="_blank">
                  ${generateIcon('external-link', 'w-4 h-4 mr-1 inline')}
                  Learn more
                </a>
              ` : ''}
            </div>
            
            ${enableSharing ? `
              <button class="p-1 hover:bg-accent rounded transition-colors" 
                      data-share-faq="${faq.id}"
                      title="Share this FAQ">
                ${generateIcon('share', 'w-4 h-4')}
              </button>
            ` : ''}
          </div>
          
          ${faq.supportContact ? `
            <div class="mt-4 p-4 bg-accent/50 rounded-lg">
              <div class="text-sm text-muted-foreground mb-2">
                Need more help with this question?
              </div>
              <a href="${faq.supportContact.href || '#'}"
                 class="${styleConfig.button} text-sm px-4 py-2 rounded-lg"
                 ${faq.supportContact.onClick ? `onclick="${faq.supportContact.onClick}"` : ''}>
                ${faq.supportContact.text}
              </a>
            </div>
          ` : ''}
        </div>
      ` : `
        <!-- Static FAQ Display -->
        <div class="space-y-4">
          <h3 class="${questionClasses}">
            ${faq.icon ? generateIcon(faq.icon, `${styleConfig.icon} w-5 h-5 mr-3 inline`) : ''}
            ${faq.question}
            ${showCategoryBadges && faq.category ? `
              <span class="${styleConfig.badge} ml-3">
                ${faq.category}
              </span>
            ` : ''}
          </h3>
          <div class="${answerClasses} prose prose-sm max-w-none">
            ${faq.answer}
          </div>
          
          ${showLastUpdated && faq.lastUpdated ? `
            <div class="text-xs text-muted-foreground">
              Last updated: ${faq.lastUpdated}
            </div>
          ` : ''}
        </div>
      `}
    </div>
  `;
}

/**
 * Generate section header HTML
 */
function generateHeader(props: FAQProps, headerClasses: string): string {
  const { title, subtitle, description } = props;
  
  if (!title && !subtitle && !description) return '';
  
  return `
    <div class="${headerClasses}">
      ${title ? `
        <h2 class="text-3xl sm:text-4xl font-bold text-foreground mb-4 animate-fade-in-up">
          ${title}
        </h2>
      ` : ''}
      
      ${subtitle ? `
        <p class="text-xl text-muted-foreground mb-6 animate-fade-in-up" style="animation-delay: 0.1s">
          ${subtitle}
        </p>
      ` : ''}
      
      ${description ? `
        <p class="text-lg text-muted-foreground leading-relaxed animate-fade-in-up" style="animation-delay: 0.2s">
          ${description}
        </p>
      ` : ''}
    </div>
  `;
}

/**
 * Generate contact support section
 */
function generateContactSupport(contactSupport: FAQProps['contactSupport']): string {
  if (!contactSupport) return '';
  
  return `
    <div class="mt-16 text-center">
      <div class="max-w-2xl mx-auto bg-accent/20 rounded-2xl p-8">
        <h3 class="text-2xl font-bold text-foreground mb-4">
          ${contactSupport.title}
        </h3>
        <p class="text-muted-foreground mb-6">
          ${contactSupport.description}
        </p>
        
        ${contactSupport.methods ? `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${Math.min(contactSupport.methods.length, 4)} gap-4 mb-8">
            ${contactSupport.methods.map(method => `
              <div class="flex items-center justify-center space-x-2 p-4 bg-background rounded-lg">
                ${method.icon ? generateIcon(method.icon, 'w-5 h-5') : ''}
                <div>
                  <div class="font-medium text-foreground">${method.label}</div>
                  <div class="text-sm text-muted-foreground">${method.value}</div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
        
        <a href="${contactSupport.cta.href || '#'}" 
           class="inline-flex items-center px-6 py-3 text-base font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
           ${contactSupport.cta.onClick ? `onclick="${contactSupport.cta.onClick}"` : ''}>
          ${contactSupport.cta.text}
          ${generateIcon('arrow-right', 'w-5 h-5 ml-2')}
        </a>
      </div>
    </div>
  `;
}

/**
 * Generate FAQ statistics
 */
function generateStats(showStats: FAQProps['showStats'], faqs: FAQItem[]): string {
  if (!showStats) return '';
  
  const totalQuestions = faqs.length;
  const lastUpdated = Math.max(...faqs.map(faq => 
    faq.lastUpdated ? new Date(faq.lastUpdated).getTime() : 0
  ));
  
  return `
    <div class="mt-8 text-center">
      <div class="inline-flex items-center space-x-8 text-sm text-muted-foreground">
        ${showStats.totalQuestions ? `
          <div class="flex items-center space-x-2">
            ${generateIcon('help-circle', 'w-4 h-4')}
            <span>${totalQuestions} questions</span>
          </div>
        ` : ''}
        
        ${showStats.lastUpdated && lastUpdated > 0 ? `
          <div class="flex items-center space-x-2">
            ${generateIcon('calendar', 'w-4 h-4')}
            <span>Updated ${new Date(lastUpdated).toLocaleDateString()}</span>
          </div>
        ` : ''}
        
        ${showStats.averageReadTime ? `
          <div class="flex items-center space-x-2">
            ${generateIcon('clock', 'w-4 h-4')}
            <span>~2 min read</span>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Main template generator function
 */
export const faqTemplate = (props: FAQProps): string => {
  const {
    faqs,
    categories = [],
    variant = 'accordion',
    style = 'modern',
    theme = 'light',
    search,
    filter,
    spacing = { section: 'normal' },
    animated = true,
    contactSupport,
    helpCenter,
    showStats,
    containerClassName = '',
    sectionId = 'faq',
    ariaLabel,
    ariaDescribedBy,
    className = '',
    enableStructuredData = false
  } = props;
  
  if (!faqs || faqs.length === 0) {
    return '<!-- No FAQs provided -->';
  }
  
  // Get variant configurations
  const variantConfig = layoutVariants[variant] || layoutVariants.accordion;
  const styleConfig = styleVariants[style] || styleVariants.modern;
  const themeConfig = themeVariants[theme] || themeVariants.light;
  
  // Section classes
  const sectionClasses = [
    'relative',
    variantConfig.container,
    styleConfig.container,
    themeConfig.container,
    spacing.section ? spacingVariants[spacing.section].section : spacingVariants.normal.section,
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // FAQs container classes
  const faqsClasses = [
    variantConfig.faqs,
    variant === 'grid' || variant === 'cards' ? gridLayouts.lg : '',
    spacing.items ? spacingVariants[spacing.items].items : spacingVariants.normal.items
  ].filter(Boolean).join(' ');
  
  // Header classes
  const headerClasses = variantConfig.header;
  
  // Schema.org structured data
  const structuredData = enableStructuredData ? `
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        ${faqs.map(faq => `
          {
            "@type": "Question",
            "name": "${faq.question.replace(/"/g, '\\"')}",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "${faq.answer.replace(/"/g, '\\"').replace(/<[^>]*>/g, '')}"
            }
          }
        `).join(',')}
      ]
    }
    </script>
  ` : '';
  
  return `
    ${structuredData}
    
    <!-- FAQ Section -->
    <section id="${sectionId}"
             class="${sectionClasses}"
             data-nexite-component="faq"
             data-nexite-variant="${variant}"
             data-nexite-version="1.0.0"
             ${ariaLabel ? `aria-label="${ariaLabel}"` : ''}
             ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}
             role="region">
      
      ${variant === 'sidebar' ? `
        <!-- Sidebar Layout -->
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Sidebar -->
          <div class="lg:col-span-1">
            ${generateHeader(props, 'mb-8')}
            ${generateSearchInput(search, style)}
            ${generateCategoryFilter(categories, filter, style)}
            ${helpCenter ? `
              <div class="mt-8">
                <a href="${helpCenter.href}" 
                   class="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors">
                  ${helpCenter.icon ? generateIcon(helpCenter.icon, 'w-5 h-5') : generateIcon('book-open', 'w-5 h-5')}
                  <span>${helpCenter.text}</span>
                  ${generateIcon('external-link', 'w-4 h-4')}
                </a>
              </div>
            ` : ''}
          </div>
          
          <!-- Main Content -->
          <div class="lg:col-span-3">
            <div class="${faqsClasses}" data-faq-container>
              ${faqs.map((faq, index) => 
                generateFAQItem(faq, index, variant, variantConfig, styleConfig, themeConfig, props)
              ).join('')}
            </div>
          </div>
        </div>
      ` : `
        <!-- Standard Layout -->
        ${generateHeader(props, headerClasses)}
        ${generateSearchInput(search, style)}
        ${generateCategoryFilter(categories, filter, style)}
        
        <div class="${faqsClasses}" data-faq-container>
          ${faqs.map((faq, index) => 
            generateFAQItem(faq, index, variant, variantConfig, styleConfig, themeConfig, props)
          ).join('')}
        </div>
      `}
      
      <!-- Statistics -->
      ${generateStats(showStats, faqs)}
      
      <!-- Contact Support -->
      ${generateContactSupport(contactSupport)}
      
      ${helpCenter && variant !== 'sidebar' ? `
        <div class="mt-12 text-center">
          <a href="${helpCenter.href}" 
             class="inline-flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors">
            ${helpCenter.icon ? generateIcon(helpCenter.icon, 'w-5 h-5') : generateIcon('book-open', 'w-5 h-5')}
            <span>${helpCenter.text}</span>
            ${generateIcon('external-link', 'w-4 h-4')}
          </a>
        </div>
      ` : ''}
    </section>
    
    <!-- FAQ Animations & Functionality -->
    <style>
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes fadeInUp {
        from { 
          opacity: 0; 
          transform: translateY(20px); 
        }
        to { 
          opacity: 1; 
          transform: translateY(0); 
        }
      }
      
      .animate-fade-in {
        animation: fadeIn 0.6s ease-out forwards;
        opacity: 0;
      }
      
      .animate-fade-in-up {
        animation: fadeInUp 0.6s ease-out forwards;
        opacity: 0;
      }
      
      /* Hide scrollbar for tabs */
      .scrollbar-hide {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
      .scrollbar-hide::-webkit-scrollbar {
        display: none;
      }
      
      /* Hover effects */
      [data-nexite-component="faq"] [data-faq-item]:hover {
        transform: translateY(-2px);
      }
      
      /* Focus styles for accessibility */
      [data-nexite-component="faq"] button:focus {
        outline: 2px solid hsl(var(--ring));
        outline-offset: 2px;
      }
      
      /* Search highlighting */
      .search-highlight {
        background-color: yellow;
        font-weight: bold;
      }
      
      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        .animate-fade-in,
        .animate-fade-in-up {
          animation: none !important;
          opacity: 1 !important;
          transform: none !important;
        }
        
        [data-nexite-component="faq"] [data-faq-item]:hover {
          transform: none !important;
        }
      }
    </style>
    
    <!-- FAQ JavaScript -->
    <script>
      document.addEventListener('DOMContentLoaded', function() {
        const faqSection = document.getElementById('${sectionId}');
        if (!faqSection) return;
        
        const variant = faqSection.getAttribute('data-nexite-variant');
        const faqItems = faqSection.querySelectorAll('[data-faq-item]');
        const searchInput = faqSection.querySelector('[data-search-input]');
        const categoryButtons = faqSection.querySelectorAll('[data-category]');
        
        // Accordion functionality
        if (variant === 'accordion') {
          faqItems.forEach(item => {
            const trigger = item.querySelector('[data-faq-trigger]');
            const answer = item.querySelector('[data-faq-answer]');
            const icon = trigger?.querySelector('svg:last-child');
            
            if (trigger && answer) {
              trigger.addEventListener('click', function() {
                const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
                
                // Close other items if allowMultipleOpen is false
                if (!${props.allowMultipleOpen || true} && !isExpanded) {
                  faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                      const otherTrigger = otherItem.querySelector('[data-faq-trigger]');
                      const otherAnswer = otherItem.querySelector('[data-faq-answer]');
                      const otherIcon = otherTrigger?.querySelector('svg:last-child');
                      
                      if (otherTrigger && otherAnswer) {
                        otherTrigger.setAttribute('aria-expanded', 'false');
                        otherAnswer.classList.add('hidden');
                        otherItem.setAttribute('data-faq-expanded', 'false');
                        if (otherIcon) {
                          otherIcon.style.transform = 'rotate(0deg)';
                        }
                      }
                    }
                  });
                }
                
                // Toggle current item
                const newExpanded = !isExpanded;
                trigger.setAttribute('aria-expanded', newExpanded);
                answer.classList.toggle('hidden', !newExpanded);
                item.setAttribute('data-faq-expanded', newExpanded);
                
                if (icon) {
                  icon.style.transform = newExpanded ? 'rotate(180deg)' : 'rotate(0deg)';
                }
              });
            }
          });
        }
        
        // Search functionality
        if (searchInput) {
          let searchTimeout;
          searchInput.addEventListener('input', function(e) {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
              const query = e.target.value.toLowerCase().trim();
              const minChars = parseInt(searchInput.getAttribute('data-min-chars') || '0');
              
              if (query.length >= minChars) {
                performSearch(query);
              } else {
                resetSearch();
              }
            }, parseInt(searchInput.getAttribute('data-debounce') || '300'));
          });
        }
        
        function performSearch(query) {
          let visibleCount = 0;
          
          faqItems.forEach(item => {
            const question = item.querySelector('[data-faq-trigger]')?.textContent.toLowerCase() || '';
            const answer = item.querySelector('[data-faq-answer]')?.textContent.toLowerCase() || '';
            const keywords = item.getAttribute('data-faq-keywords')?.toLowerCase() || '';
            
            const matches = question.includes(query) || 
                           answer.includes(query) || 
                           keywords.includes(query);
            
            if (matches) {
              item.style.display = 'block';
              visibleCount++;
              
              // Highlight search terms (if enabled)
              ${search?.highlightResults ? `
                highlightSearchTerms(item, query);
              ` : ''}
            } else {
              item.style.display = 'none';
            }
          });
          
          updateSearchStats(visibleCount);
        }
        
        function resetSearch() {
          faqItems.forEach(item => {
            item.style.display = 'block';
            removeHighlights(item);
          });
          updateSearchStats(faqItems.length);
        }
        
        function updateSearchStats(count) {
          const statsElement = faqSection.querySelector('[data-search-stats] [data-results-count]');
          if (statsElement) {
            statsElement.textContent = count;
          }
        }
        
        function highlightSearchTerms(item, query) {
          // Simple highlighting implementation
          const textNodes = getTextNodes(item);
          textNodes.forEach(node => {
            const text = node.textContent;
            const highlightedText = text.replace(
              new RegExp(query, 'gi'),
              '<mark class="search-highlight">$&</mark>'
            );
            if (highlightedText !== text) {
              const wrapper = document.createElement('span');
              wrapper.innerHTML = highlightedText;
              node.parentNode?.replaceChild(wrapper, node);
            }
          });
        }
        
        function removeHighlights(item) {
          const highlights = item.querySelectorAll('.search-highlight');
          highlights.forEach(highlight => {
            const parent = highlight.parentNode;
            parent?.replaceChild(document.createTextNode(highlight.textContent), highlight);
            parent?.normalize();
          });
        }
        
        function getTextNodes(element) {
          const textNodes = [];
          const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT,
            null,
            false
          );
          
          let node;
          while (node = walker.nextNode()) {
            textNodes.push(node);
          }
          return textNodes;
        }
        
        // Category filtering
        categoryButtons.forEach(button => {
          button.addEventListener('click', function() {
            const selectedCategory = this.getAttribute('data-category');
            
            // Update button states
            categoryButtons.forEach(btn => {
              btn.classList.remove('${categoryVariants.buttons.buttonActive.split(' ').join("', '")}');
              btn.classList.add('${categoryVariants.buttons.buttonInactive.split(' ').join("', '")}');
            });
            
            this.classList.remove('${categoryVariants.buttons.buttonInactive.split(' ').join("', '")}');
            this.classList.add('${categoryVariants.buttons.buttonActive.split(' ').join("', '")}');
            
            // Filter FAQs
            faqItems.forEach(item => {
              const itemCategory = item.getAttribute('data-faq-category');
              if (selectedCategory === 'all' || itemCategory === selectedCategory) {
                item.style.display = 'block';
              } else {
                item.style.display = 'none';
              }
            });
          });
        });
        
        // Analytics tracking
        faqItems.forEach(item => {
          const trigger = item.querySelector('[data-faq-trigger]');
          if (trigger) {
            trigger.addEventListener('click', function() {
              const faqId = item.getAttribute('data-faq-id');
              
              // Google Analytics 4
              if (typeof gtag !== 'undefined') {
                gtag('event', 'faq_expand', {
                  faq_id: faqId,
                  faq_question: trigger.textContent.trim()
                });
              }
              
              // Custom analytics
              if (typeof window.analytics !== 'undefined') {
                window.analytics.track('FAQ Expanded', {
                  faqId: faqId,
                  question: trigger.textContent.trim()
                });
              }
            });
          }
        });
        
        // Voting functionality
        const voteButtons = faqSection.querySelectorAll('[data-vote]');
        voteButtons.forEach(button => {
          button.addEventListener('click', function() {
            const vote = this.getAttribute('data-vote');
            const faqItem = this.closest('[data-faq-item]');
            const faqId = faqItem?.getAttribute('data-faq-id');
            
            // Track vote
            if (typeof gtag !== 'undefined') {
              gtag('event', 'faq_vote', {
                faq_id: faqId,
                vote_type: vote
              });
            }
            
            // Update UI
            this.classList.add('text-primary');
            this.style.pointerEvents = 'none';
          });
        });
      });
    </script>
  `.trim();
};