/**
 * @fileoverview Modern FAQ Accordion component HTML template generator
 */

import { FAQAccordionProps, FAQItem, FAQCategory } from './types';
import { 
  accordionVariantStyles,
  iconStyles,
  hoverEffectStyles,
  searchStyles,
  filterStyles,
  backgroundPatterns,
  themeVariants,
  categoryIcons,
  interactionIcons
} from './variants';

/**
 * Generate search bar HTML
 */
function generateSearchBar(search: any, theme: any): string {
  if (!search?.enabled) return '';
  
  return `
    <div class="${searchStyles.container}">
      <div class="relative">
        <svg class="${searchStyles.icon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input type="text" 
               placeholder="${search.placeholder || 'Search FAQs...'}"
               class="${searchStyles.input}"
               data-search-input
               ${search.minChars ? `data-min-chars="${search.minChars}"` : ''} />
        <button class="${searchStyles.clear} hidden" data-clear-search>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
      ${search.showResultsCount ? `
        <p class="text-sm ${theme.muted} mt-2 hidden" data-results-count></p>
      ` : ''}
      ${search.showSuggestions ? `
        <div class="absolute z-10 w-full mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border ${theme.border} hidden" data-suggestions></div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate filter controls HTML
 */
function generateFilters(
  categories: FAQCategory[] | undefined,
  filter: any,
  theme: any
): string {
  if (!filter?.enabled || !categories || categories.length === 0) return '';
  
  const style = filter.style || 'pills';
  
  switch (style) {
    case 'tabs':
      return `
        <div class="${filterStyles.tabs}">
          ${filter.showAll ? `
            <button class="px-4 py-2 font-medium ${theme.text} border-b-2 border-primary"
                    data-filter="all">
              All ${filter.showCount ? `(${categories.reduce((sum, cat) => sum + (cat.count || 0), 0)})` : ''}
            </button>
          ` : ''}
          ${categories.map(cat => `
            <button class="px-4 py-2 font-medium ${theme.muted} hover:${theme.text} border-b-2 border-transparent hover:border-gray-300"
                    data-filter="${cat.id}">
              ${cat.icon || categoryIcons[cat.id] || ''} ${cat.name}
              ${filter.showCount && cat.count ? `(${cat.count})` : ''}
            </button>
          `).join('')}
        </div>
      `;
      
    case 'pills':
      return `
        <div class="${filterStyles.pills}">
          ${filter.showAll ? `
            <button class="px-4 py-2 rounded-full bg-primary text-primary-foreground"
                    data-filter="all">
              All
            </button>
          ` : ''}
          ${categories.map(cat => `
            <button class="px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 ${theme.text} hover:bg-gray-200 dark:hover:bg-gray-700"
                    data-filter="${cat.id}">
              ${cat.icon || categoryIcons[cat.id] || ''} ${cat.name}
              ${filter.showCount && cat.count ? `<span class="ml-1 text-xs">${cat.count}</span>` : ''}
            </button>
          `).join('')}
        </div>
      `;
      
    case 'dropdown':
      return `
        <div class="${filterStyles.dropdown}">
          <button class="px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border ${theme.border} ${theme.text} flex items-center gap-2"
                  data-dropdown-toggle>
            <span data-selected-filter>All Categories</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          <div class="absolute z-10 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border ${theme.border} hidden"
               data-dropdown-menu>
            ${filter.showAll ? `
              <button class="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700"
                      data-filter="all">
                All Categories
              </button>
            ` : ''}
            ${categories.map(cat => `
              <button class="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700"
                      data-filter="${cat.id}">
                ${cat.icon || categoryIcons[cat.id] || ''} ${cat.name}
              </button>
            `).join('')}
          </div>
        </div>
      `;
      
    default:
      return '';
  }
}

/**
 * Generate FAQ item HTML
 */
function generateFAQItem(
  item: FAQItem,
  index: number,
  accordionStyle: any,
  animation: any,
  interaction: any,
  theme: any,
  layout: any,
  showOptions: any
): string {
  const {
    question,
    answer,
    category,
    icon,
    featured,
    pinned,
    helpfulCount,
    views,
    author,
    videoUrl,
    imageUrl,
    codeSnippet,
    link,
    defaultOpen,
    gradient,
    animationDelay = index * 100
  } = item;
  
  // Get styles
  const variantClass = accordionVariantStyles[accordionStyle.variant || 'solid'];
  const hoverClass = hoverEffectStyles[accordionStyle.hoverEffect || 'lift'];
  
  // Radius classes
  const radiusClasses = {
    none: '',
    sm: 'rounded',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    full: 'rounded-3xl'
  };
  const radiusClass = radiusClasses[accordionStyle.radius || 'lg'];
  
  // Shadow classes
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    colored: 'shadow-2xl shadow-primary/20'
  };
  const shadowClass = shadowClasses[accordionStyle.shadow || 'md'];
  
  // Animation class
  const animationClass = animation?.enabled ? `animate-${animation.type}-in` : '';
  
  // Icon element
  const iconElement = iconStyles[accordionStyle.iconStyle || 'plus'];
  
  // Build accordion classes
  const accordionClasses = [
    variantClass,
    hoverClass,
    radiusClass,
    shadowClass,
    animationClass,
    'overflow-hidden',
    featured ? 'ring-2 ring-primary' : '',
    pinned ? 'order-first' : ''
  ].filter(Boolean).join(' ');
  
  // Gradient style
  const gradientStyle = gradient 
    ? `background: linear-gradient(135deg, ${gradient[0]}20, ${gradient[1]}20);`
    : '';
  
  return `
    <div class="${accordionClasses} faq-item"
         style="${gradientStyle} animation-delay: ${animationDelay}ms"
         data-faq-id="${item.id}"
         data-category="${category || ''}"
         ${featured ? 'data-featured="true"' : ''}
         ${pinned ? 'data-pinned="true"' : ''}>
      
      <!-- Question Header -->
      <button class="w-full px-6 py-4 flex items-center justify-between text-left transition-colors
                     ${defaultOpen ? theme.activeItem : ''}"
              data-accordion-trigger
              aria-expanded="${defaultOpen ? 'true' : 'false'}">
        <div class="flex items-start gap-3 flex-1">
          ${icon ? `
            <span class="text-2xl flex-shrink-0">${icon}</span>
          ` : ''}
          ${showOptions.showNumbers ? `
            <span class="text-sm font-bold ${theme.muted}">Q${index + 1}.</span>
          ` : ''}
          <div class="flex-1">
            <h3 class="text-lg font-semibold ${theme.text} pr-4">
              ${question}
              ${featured ? `
                <span class="ml-2 px-2 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full">
                  Featured
                </span>
              ` : ''}
            </h3>
            ${category ? `
              <span class="text-xs ${theme.muted} mt-1">
                ${categoryIcons[category] || ''} ${category}
              </span>
            ` : ''}
          </div>
        </div>
        
        <!-- Toggle Icon -->
        <span class="flex-shrink-0 ${theme.icon} ${animation?.iconRotation ? 'transition-transform duration-200' : ''}"
              data-accordion-icon>
          ${iconElement.closed}
        </span>
      </button>
      
      <!-- Answer Content -->
      <div class="overflow-hidden transition-all duration-300 ${defaultOpen ? 'max-h-[2000px]' : 'max-h-0'}"
           data-accordion-content>
        <div class="px-6 pb-6">
          <div class="${theme.muted}">
            ${answer}
            
            ${videoUrl ? `
              <div class="mt-4">
                <video controls class="w-full rounded-lg">
                  <source src="${videoUrl}" type="video/mp4">
                </video>
              </div>
            ` : ''}
            
            ${imageUrl ? `
              <div class="mt-4">
                <img src="${imageUrl}" alt="" class="w-full rounded-lg" />
              </div>
            ` : ''}
            
            ${codeSnippet ? `
              <div class="mt-4">
                <pre class="p-4 rounded-lg bg-gray-900 text-gray-100 overflow-x-auto">
                  <code class="language-${codeSnippet.language}">${codeSnippet.code}</code>
                </pre>
              </div>
            ` : ''}
            
            ${link ? `
              <div class="mt-4">
                <a href="${link.url}" class="text-primary hover:underline inline-flex items-center gap-1">
                  ${link.text}
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                </a>
              </div>
            ` : ''}
          </div>
          
          <!-- Footer Info -->
          <div class="mt-4 pt-4 border-t ${theme.border} flex items-center justify-between">
            <div class="flex items-center gap-4">
              ${showOptions.showAuthors && author ? `
                <div class="flex items-center gap-2">
                  ${author.avatar ? `
                    <img src="${author.avatar}" alt="${author.name}" class="w-6 h-6 rounded-full" />
                  ` : ''}
                  <span class="text-sm ${theme.muted}">
                    ${author.name}${author.role ? ` • ${author.role}` : ''}
                  </span>
                </div>
              ` : ''}
              
              ${showOptions.showStats && (views || helpfulCount !== undefined) ? `
                <div class="flex items-center gap-3 text-sm ${theme.muted}">
                  ${views ? `<span>${views} views</span>` : ''}
                  ${helpfulCount !== undefined ? `<span>${helpfulCount} helpful</span>` : ''}
                </div>
              ` : ''}
            </div>
            
            <!-- Interaction Buttons -->
            ${interaction?.enableVoting || interaction?.enableSharing || interaction?.enableCopy ? `
              <div class="flex items-center gap-2">
                ${interaction.enableVoting ? `
                  <button class="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                          data-vote="helpful"
                          title="Helpful">
                    ${interactionIcons.helpful}
                  </button>
                  <button class="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                          data-vote="not-helpful"
                          title="Not helpful">
                    ${interactionIcons.notHelpful}
                  </button>
                ` : ''}
                
                ${interaction.enableSharing ? `
                  <button class="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                          data-share
                          title="Share">
                    ${interactionIcons.share}
                  </button>
                ` : ''}
                
                ${interaction.enableCopy ? `
                  <button class="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                          data-copy
                          title="Copy link">
                    ${interactionIcons.copy}
                  </button>
                ` : ''}
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Generate layout container
 */
function generateLayoutContainer(
  items: FAQItem[],
  layout: any,
  accordionStyle: any,
  animation: any,
  interaction: any,
  theme: any,
  showOptions: any
): string {
  const layoutType = layout.type || 'accordion';
  
  switch (layoutType) {
    case 'grid':
      const cols = layout.columns || { mobile: 1, tablet: 2, desktop: 3 };
      return `
        <div class="grid gap-6 grid-cols-${cols.mobile} sm:grid-cols-${cols.tablet} lg:grid-cols-${cols.desktop}">
          ${items.map((item, index) => generateFAQItem(item, index, accordionStyle, animation, interaction, theme, layout, showOptions)).join('')}
        </div>
      `;
      
    case 'masonry':
      return `
        <div class="columns-1 sm:columns-2 lg:columns-3 gap-6">
          ${items.map((item, index) => `
            <div class="break-inside-avoid mb-6">
              ${generateFAQItem(item, index, accordionStyle, animation, interaction, theme, layout, showOptions)}
            </div>
          `).join('')}
        </div>
      `;
      
    case 'timeline':
      return `
        <div class="relative">
          <div class="absolute left-8 top-0 bottom-0 w-0.5 ${theme.border}"></div>
          <div class="space-y-8">
            ${items.map((item, index) => `
              <div class="relative pl-16">
                <div class="absolute left-6 w-4 h-4 rounded-full ${theme.activeItem} border-4 border-white dark:border-gray-900"></div>
                ${generateFAQItem(item, index, accordionStyle, animation, interaction, theme, layout, showOptions)}
              </div>
            `).join('')}
          </div>
        </div>
      `;
      
    case 'tabs':
      return `
        <div class="flex gap-8">
          <div class="w-1/3">
            <div class="sticky top-4 space-y-2">
              ${items.map((item, index) => `
                <button class="w-full text-left px-4 py-3 rounded-lg ${
                  index === 0 ? theme.activeItem : ''
                } hover:bg-gray-100 dark:hover:bg-gray-700"
                        data-tab-trigger="${item.id}">
                  <h3 class="font-medium ${theme.text}">${item.question}</h3>
                </button>
              `).join('')}
            </div>
          </div>
          <div class="w-2/3">
            ${items.map((item, index) => `
              <div class="${index === 0 ? '' : 'hidden'}" data-tab-content="${item.id}">
                ${generateFAQItem(item, index, accordionStyle, animation, interaction, theme, layout, showOptions)}
              </div>
            `).join('')}
          </div>
        </div>
      `;
      
    default: // accordion
      return `
        <div class="space-y-4">
          ${items.map((item, index) => generateFAQItem(item, index, accordionStyle, animation, interaction, theme, layout, showOptions)).join('')}
        </div>
      `;
  }
}

/**
 * Generate empty state HTML
 */
function generateEmptyState(emptyState: any, theme: any): string {
  if (!emptyState) return '';
  
  return `
    <div class="text-center py-12">
      ${emptyState.icon ? `
        <div class="text-6xl mb-4">${emptyState.icon}</div>
      ` : ''}
      <h3 class="text-xl font-semibold ${theme.text} mb-2">
        ${emptyState.title || 'No results found'}
      </h3>
      <p class="${theme.muted}">
        ${emptyState.description || 'Try adjusting your search or filters'}
      </p>
      ${emptyState.action ? `
        <a href="${emptyState.action.url}" class="inline-block mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90">
          ${emptyState.action.text}
        </a>
      ` : ''}
    </div>
  `;
}

/**
 * Generate HTML template for Modern FAQ Accordion component
 */
export const faqAccordionTemplate = (props: FAQAccordionProps): string => {
  const {
    title,
    subtitle,
    tagline,
    items,
    categories,
    layout = { type: 'accordion' },
    accordionStyle = { variant: 'solid' },
    search,
    filter,
    animation = { enabled: true, type: 'fade', stagger: 100 },
    interaction,
    theme = 'light',
    showNumbers = false,
    showTimestamps = false,
    showAuthors = false,
    showStats = false,
    emptyState,
    backgroundPattern = 'none',
    containerClassName = '',
    sectionId = 'faq',
    className = ''
  } = props;
  
  // Get theme styles
  const themeStyle = themeVariants[theme] || themeVariants.light;
  
  // Build container classes
  const containerClasses = [
    themeStyle.container,
    'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24',
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Show options
  const showOptions = {
    showNumbers,
    showTimestamps,
    showAuthors,
    showStats
  };
  
  return `
    <!-- Modern FAQ Accordion Section -->
    <section id="${sectionId}"
             class="${containerClasses}"
             data-nexite-component="faq-accordion"
             data-nexite-layout="${layout.type}"
             data-nexite-version="1.0.0"
             role="region"
             aria-label="Frequently Asked Questions">
      
      <!-- Background Pattern -->
      ${backgroundPattern !== 'none' ? `
        <div class="absolute inset-0 -z-10" style="${backgroundPatterns[backgroundPattern] || ''}"></div>
      ` : ''}
      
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
      
      <!-- Search Bar -->
      ${generateSearchBar(search, themeStyle)}
      
      <!-- Filters -->
      ${generateFilters(categories, filter, themeStyle)}
      
      <!-- FAQ Container -->
      <div data-faq-container>
        ${items.length > 0 
          ? generateLayoutContainer(items, layout, accordionStyle, animation, interaction, themeStyle, showOptions)
          : generateEmptyState(emptyState, themeStyle)
        }
      </div>
      
      <!-- Contact Support -->
      ${interaction?.contactSupport ? `
        <div class="text-center mt-12 pt-12 border-t ${themeStyle.border}">
          <p class="${themeStyle.muted} mb-4">Can't find what you're looking for?</p>
          <a href="${interaction.contactSupport.url}" 
             class="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90">
            ${interaction.contactSupport.text}
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      ` : ''}
    </section>
    
    <!-- Styles and Animations -->
    <style>
      @keyframes fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes slide-in {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      @keyframes scale-in {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
      }
      
      @keyframes rotate-in {
        from { opacity: 0; transform: rotate(-10deg); }
        to { opacity: 1; transform: rotate(0); }
      }
      
      @keyframes flip-in {
        from { opacity: 0; transform: rotateX(-90deg); }
        to { opacity: 1; transform: rotateX(0); }
      }
      
      @keyframes bounce-in {
        0% { opacity: 0; transform: scale(0.3); }
        50% { transform: scale(1.05); }
        70% { transform: scale(0.9); }
        100% { opacity: 1; transform: scale(1); }
      }
      
      .animate-fade-in { animation: fade-in 0.5s ease-out forwards; opacity: 0; }
      .animate-slide-in { animation: slide-in 0.5s ease-out forwards; opacity: 0; }
      .animate-scale-in { animation: scale-in 0.5s ease-out forwards; opacity: 0; }
      .animate-rotate-in { animation: rotate-in 0.5s ease-out forwards; opacity: 0; }
      .animate-flip-in { animation: flip-in 0.6s ease-out forwards; opacity: 0; }
      .animate-bounce-in { animation: bounce-in 0.8s ease-out forwards; opacity: 0; }
      
      /* Accordion transitions */
      [data-accordion-content] {
        transition: max-height 0.3s ease-out;
      }
      
      /* Icon rotation */
      [aria-expanded="true"] [data-accordion-icon] svg {
        ${animation?.iconRotation ? 'transform: rotate(45deg);' : ''}
      }
      
      /* Highlight search matches */
      .search-highlight {
        background-color: yellow;
        font-weight: bold;
      }
      
      /* Responsive adjustments */
      @media (max-width: 640px) {
        .columns-2,
        .columns-3 {
          column-count: 1;
        }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        .faq-item {
          border: 2px solid currentColor;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        .animate-fade-in,
        .animate-slide-in,
        .animate-scale-in,
        .animate-rotate-in,
        .animate-flip-in,
        .animate-bounce-in {
          animation: none !important;
        }
        
        [data-accordion-content] {
          transition: none;
        }
      }
    </style>
    
    <!-- Interactive Scripts -->
    <script>
      (function() {
        // Accordion functionality
        const accordions = document.querySelectorAll('[data-accordion-trigger]');
        const allowMultiple = ${layout?.allowMultiple || false};
        
        accordions.forEach(trigger => {
          trigger.addEventListener('click', () => {
            const item = trigger.closest('.faq-item');
            const content = item.querySelector('[data-accordion-content]');
            const isOpen = trigger.getAttribute('aria-expanded') === 'true';
            
            // Close other accordions if not allowing multiple
            if (!allowMultiple && !isOpen) {
              accordions.forEach(otherTrigger => {
                if (otherTrigger !== trigger) {
                  otherTrigger.setAttribute('aria-expanded', 'false');
                  const otherContent = otherTrigger.closest('.faq-item').querySelector('[data-accordion-content]');
                  otherContent.style.maxHeight = '0';
                }
              });
            }
            
            // Toggle current accordion
            trigger.setAttribute('aria-expanded', !isOpen);
            content.style.maxHeight = !isOpen ? content.scrollHeight + 'px' : '0';
            
            // Fire event
            if (!isOpen) {
              console.log('FAQ expanded:', item.dataset.faqId);
            } else {
              console.log('FAQ collapsed:', item.dataset.faqId);
            }
          });
        });
        
        // Search functionality
        ${search?.enabled ? `
          const searchInput = document.querySelector('[data-search-input]');
          const clearBtn = document.querySelector('[data-clear-search]');
          const faqItems = document.querySelectorAll('.faq-item');
          const resultsCount = document.querySelector('[data-results-count]');
          
          function performSearch(query) {
            let visibleCount = 0;
            const searchTerm = query.toLowerCase();
            
            faqItems.forEach(item => {
              const question = item.querySelector('h3').textContent.toLowerCase();
              const answer = item.querySelector('[data-accordion-content]').textContent.toLowerCase();
              const shouldShow = !searchTerm || 
                                question.includes(searchTerm) || 
                                ${search.searchInAnswers ? 'answer.includes(searchTerm)' : 'false'};
              
              item.style.display = shouldShow ? '' : 'none';
              if (shouldShow) visibleCount++;
            });
            
            // Update results count
            if (resultsCount) {
              if (searchTerm) {
                resultsCount.textContent = \`\${visibleCount} result\${visibleCount !== 1 ? 's' : ''} found\`;
                resultsCount.classList.remove('hidden');
              } else {
                resultsCount.classList.add('hidden');
              }
            }
            
            // Show/hide clear button
            if (clearBtn) {
              clearBtn.classList.toggle('hidden', !searchTerm);
            }
          }
          
          // Search input handler
          searchInput?.addEventListener('input', (e) => {
            const query = e.target.value;
            ${search.type === 'debounced' ? `
              clearTimeout(window.searchTimeout);
              window.searchTimeout = setTimeout(() => performSearch(query), ${search.debounceDelay || 300});
            ` : 'performSearch(query);'}
          });
          
          // Clear search
          clearBtn?.addEventListener('click', () => {
            searchInput.value = '';
            performSearch('');
          });
        ` : ''}
        
        // Filter functionality
        ${filter?.enabled ? `
          const filterBtns = document.querySelectorAll('[data-filter]');
          
          filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
              const filterValue = btn.dataset.filter;
              
              // Update active state
              filterBtns.forEach(b => b.classList.remove('border-primary', 'bg-primary', 'text-primary-foreground'));
              btn.classList.add('border-primary');
              
              // Filter items
              const faqItems = document.querySelectorAll('.faq-item');
              faqItems.forEach(item => {
                const category = item.dataset.category;
                const shouldShow = filterValue === 'all' || category === filterValue;
                item.style.display = shouldShow ? '' : 'none';
              });
              
              console.log('Filter applied:', filterValue);
            });
          });
        ` : ''}
        
        // Voting functionality
        ${interaction?.enableVoting ? `
          const voteButtons = document.querySelectorAll('[data-vote]');
          
          voteButtons.forEach(btn => {
            btn.addEventListener('click', () => {
              const voteType = btn.dataset.vote;
              const faqId = btn.closest('.faq-item').dataset.faqId;
              console.log('Vote:', faqId, voteType);
              
              // Visual feedback
              btn.classList.add('text-primary');
            });
          });
        ` : ''}
        
        // Copy functionality
        ${interaction?.enableCopy ? `
          const copyButtons = document.querySelectorAll('[data-copy]');
          
          copyButtons.forEach(btn => {
            btn.addEventListener('click', () => {
              const faqId = btn.closest('.faq-item').dataset.faqId;
              const url = window.location.href + '#faq-' + faqId;
              
              navigator.clipboard.writeText(url).then(() => {
                const originalHTML = btn.innerHTML;
                btn.innerHTML = '✓';
                setTimeout(() => {
                  btn.innerHTML = originalHTML;
                }, 2000);
              });
            });
          });
        ` : ''}
        
        // Tab layout functionality
        ${layout?.type === 'tabs' ? `
          const tabTriggers = document.querySelectorAll('[data-tab-trigger]');
          const tabContents = document.querySelectorAll('[data-tab-content]');
          
          tabTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
              const targetId = trigger.dataset.tabTrigger;
              
              // Update active states
              tabTriggers.forEach(t => t.classList.remove('${themeStyle.activeItem}'));
              trigger.classList.add('${themeStyle.activeItem}');
              
              // Show/hide content
              tabContents.forEach(content => {
                content.classList.toggle('hidden', content.dataset.tabContent !== targetId);
              });
            });
          });
        ` : ''}
      })();
    </script>
  `.trim();
};