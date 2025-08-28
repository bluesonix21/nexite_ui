/**
 * @fileoverview Interactive FAQ template generator
 * Creates accordion-style FAQ sections
 */

import { InteractiveFAQProps, FAQItem, FAQCategory } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  animationConfigs,
  expandIcons,
  gapClasses,
  paddingPresets,
  maxWidthClasses,
  badgeVariants
} from './variants';

/**
 * Generates expand/collapse icon
 */
function generateExpandIcon(type: string, position: string): string {
  const icons = expandIcons[type as keyof typeof expandIcons] || expandIcons.chevron;
  
  return `
    <span class="expand-icon transition-transform duration-200" data-icon-collapsed>
      ${icons.collapsed}
    </span>
    <span class="expand-icon transition-transform duration-200 hidden" data-icon-expanded>
      ${icons.expanded}
    </span>
  `;
}

/**
 * Generates badge HTML
 */
function generateBadge(badge: FAQItem['badge']): string {
  if (!badge) return '';
  
  const variant = badgeVariants[badge.variant || 'default'];
  
  return `
    <span class="ml-2 px-2 py-1 text-xs font-semibold rounded-full ${variant}">
      ${badge.text}
    </span>
  `;
}

/**
 * Generates related links
 */
function generateRelatedLinks(links: FAQItem['links']): string {
  if (!links || links.length === 0) return '';
  
  return `
    <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">Related links:</p>
      <div class="flex flex-wrap gap-2">
        ${links.map(link => `
          <a href="${link.url}" 
            class="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline"
            ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
            ${link.text}
            ${link.external ? `
              <svg class="inline-block w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            ` : ''}
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Generates voting buttons
 */
function generateVoting(item: FAQItem, enabled: boolean): string {
  if (!enabled) return '';
  
  return `
    <div class="flex items-center gap-2 mt-4">
      <span class="text-sm text-gray-500 dark:text-gray-400">Was this helpful?</span>
      <button class="p-1 text-gray-400 hover:text-green-600 transition-colors" 
        data-vote="up" data-item="${item.id}">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/>
        </svg>
      </button>
      <button class="p-1 text-gray-400 hover:text-red-600 transition-colors"
        data-vote="down" data-item="${item.id}">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5"/>
        </svg>
      </button>
      ${item.votes !== undefined ? `
        <span class="text-sm text-gray-500 dark:text-gray-400 ml-2">
          (${item.votes} votes)
        </span>
      ` : ''}
    </div>
  `;
}

/**
 * Generates single FAQ item
 */
function generateFAQItem(item: FAQItem, props: InteractiveFAQProps, index: number): string {
  const layout = props.layout || 'single';
  const style = props.style || 'modern';
  const animation = props.animation || 'slide';
  const iconPosition = props.iconPosition || 'right';
  const expandIcon = props.expandIcon || 'chevron';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const animationClass = animationConfigs[animation];
  
  return `
    <div class="${layoutConfig.item} ${styleConfig.item} ${item.className || ''}"
      data-faq-item="${item.id}"
      data-category="${item.category || ''}"
      ${item.featured ? 'data-featured="true"' : ''}>
      
      ${item.category && props.showCategories ? `
        <div class="${styleConfig.category} ${layoutConfig.category}">
          ${item.category}
        </div>
      ` : ''}
      
      <button class="${layoutConfig.question} ${styleConfig.question}"
        data-faq-question="${item.id}"
        aria-expanded="${item.defaultOpen ? 'true' : 'false'}"
        aria-controls="answer-${item.id}">
        
        <div class="flex items-start gap-3 flex-1">
          ${props.showNumbers ? `
            <span class="font-bold text-gray-400">
              ${String(index + 1).padStart(2, '0')}.
            </span>
          ` : ''}
          
          ${item.icon && iconPosition === 'left' ? `
            <span class="text-gray-500 dark:text-gray-400">
              ${item.icon}
            </span>
          ` : ''}
          
          <span class="${props.questionClassName || ''}">
            ${item.question}
            ${generateBadge(item.badge)}
          </span>
        </div>
        
        ${iconPosition !== 'none' ? `
          <div class="${styleConfig.icon} ${iconPosition === 'left' ? 'order-first mr-3' : 'ml-3'}">
            ${generateExpandIcon(expandIcon, iconPosition)}
          </div>
        ` : ''}
      </button>
      
      <div id="answer-${item.id}"
        class="${animationClass} overflow-hidden"
        data-faq-answer="${item.id}"
        ${item.defaultOpen ? '' : 'style="height: 0; opacity: 0;"'}>
        
        <div class="${layoutConfig.answer} ${styleConfig.answer} ${props.answerClassName || ''}">
          <div class="prose prose-sm max-w-none">
            ${item.answer}
          </div>
          
          ${props.showRelatedLinks ? generateRelatedLinks(item.links) : ''}
          
          ${generateVoting(item, props.votingEnabled || false)}
          
          ${props.copyEnabled || props.shareEnabled ? `
            <div class="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              ${props.copyEnabled ? `
                <button class="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 
                  flex items-center gap-1 transition-colors"
                  data-copy-answer="${item.id}">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                  </svg>
                  Copy
                </button>
              ` : ''}
              
              ${props.shareEnabled ? `
                <button class="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 
                  flex items-center gap-1 transition-colors"
                  data-share-faq="${item.id}">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9.032 4.026a3 3 0 10-4.056-4.056m4.056 4.056a3 3 0 00-4.056-4.056M6 12a3 3 0 110-6 3 3 0 010 6z"/>
                  </svg>
                  Share
                </button>
              ` : ''}
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

/**
 * Generates categories sidebar/tabs
 */
function generateCategories(categories: FAQCategory[], props: InteractiveFAQProps): string {
  if (!categories || categories.length === 0) return '';
  
  const style = styleVariants[props.style || 'modern'];
  
  if (props.layout === 'tabbed') {
    return `
      <div class="flex flex-wrap gap-2 mb-6 pb-4 border-b ${style.divider}">
        <button class="px-4 py-2 rounded-lg font-medium transition-colors
          ${!props.activeCategory ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}"
          data-category-filter="all">
          All ${props.showItemCount ? `(${props.items.length})` : ''}
        </button>
        ${categories.map(cat => `
          <button class="px-4 py-2 rounded-lg font-medium transition-colors
            ${props.activeCategory === cat.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}"
            data-category-filter="${cat.id}">
            ${cat.icon ? cat.icon : ''}
            ${cat.name}
            ${props.showItemCount && cat.count ? `(${cat.count})` : ''}
          </button>
        `).join('')}
      </div>
    `;
  }
  
  if (props.layout === 'sidebar') {
    return `
      <div class="lg:col-span-1">
        <div class="${props.stickyHeader ? 'sticky top-20' : ''}">
          <h3 class="font-semibold text-gray-900 dark:text-white mb-4">Categories</h3>
          <nav class="space-y-2">
            <a href="#" class="block px-3 py-2 rounded-lg transition-colors
              ${!props.activeCategory ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'}"
              data-category-filter="all">
              All FAQs ${props.showItemCount ? `(${props.items.length})` : ''}
            </a>
            ${categories.map(cat => `
              <a href="#" class="block px-3 py-2 rounded-lg transition-colors
                ${props.activeCategory === cat.id ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'}"
                data-category-filter="${cat.id}">
                <div class="flex items-center justify-between">
                  <span class="flex items-center gap-2">
                    ${cat.icon ? cat.icon : ''}
                    ${cat.name}
                  </span>
                  ${props.showItemCount && cat.count ? `
                    <span class="text-sm text-gray-500 dark:text-gray-400">${cat.count}</span>
                  ` : ''}
                </div>
                ${cat.description ? `
                  <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">${cat.description}</p>
                ` : ''}
              </a>
            `).join('')}
          </nav>
        </div>
      </div>
    `;
  }
  
  return '';
}

/**
 * Generates search bar
 */
function generateSearch(props: InteractiveFAQProps): string {
  if (!props.searchEnabled) return '';
  
  const style = styleVariants[props.style || 'modern'];
  
  return `
    <div class="mb-8">
      <div class="relative max-w-xl mx-auto">
        ${props.showSearchIcon !== false ? `
          <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" 
            fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        ` : ''}
        <input type="text" 
          class="w-full ${props.showSearchIcon !== false ? 'pl-10' : ''} pr-4 ${style.search}"
          placeholder="${props.searchPlaceholder || 'Search FAQs...'}"
          data-faq-search>
      </div>
    </div>
  `;
}

/**
 * Generates JavaScript for interactions
 */
function generateScript(props: InteractiveFAQProps): string {
  const expandBehavior = props.expandBehavior || 'single';
  const animation = props.animation || 'slide';
  
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-faq-container]');
        const items = container.querySelectorAll('[data-faq-item]');
        const questions = container.querySelectorAll('[data-faq-question]');
        const searchInput = container.querySelector('[data-faq-search]');
        const categoryFilters = container.querySelectorAll('[data-category-filter]');
        
        // Toggle FAQ item
        function toggleItem(question, forceState = null) {
          const itemId = question.dataset.faqQuestion;
          const answer = container.querySelector(\`[data-faq-answer="\${itemId}"]\`);
          const item = container.querySelector(\`[data-faq-item="\${itemId}"]\`);
          const isExpanded = forceState !== null ? !forceState : question.getAttribute('aria-expanded') === 'true';
          
          if (isExpanded) {
            // Collapse
            question.setAttribute('aria-expanded', 'false');
            ${animation === 'slide' ? `
              answer.style.height = answer.scrollHeight + 'px';
              answer.offsetHeight; // Force reflow
              answer.style.height = '0';
              answer.style.opacity = '0';
            ` : animation === 'fade' ? `
              answer.style.opacity = '0';
              setTimeout(() => answer.style.height = '0', 200);
            ` : `
              answer.style.height = '0';
              answer.style.opacity = '0';
            `}
            
            // Update icons
            const iconCollapsed = question.querySelector('[data-icon-collapsed]');
            const iconExpanded = question.querySelector('[data-icon-expanded]');
            if (iconCollapsed) iconCollapsed.classList.remove('hidden');
            if (iconExpanded) iconExpanded.classList.add('hidden');
            
            ${props.onItemCollapse ? `
              if (window.${props.onItemCollapse}) {
                window.${props.onItemCollapse}(itemId);
              }
            ` : ''}
          } else {
            // Expand
            ${expandBehavior === 'single' ? `
              // Close other items
              questions.forEach(q => {
                if (q !== question) toggleItem(q, true);
              });
            ` : ''}
            
            question.setAttribute('aria-expanded', 'true');
            answer.style.height = 'auto';
            const autoHeight = answer.scrollHeight;
            answer.style.height = '0';
            answer.offsetHeight; // Force reflow
            ${animation === 'slide' ? `
              answer.style.height = autoHeight + 'px';
              answer.style.opacity = '1';
              setTimeout(() => answer.style.height = 'auto', 300);
            ` : animation === 'fade' ? `
              answer.style.height = 'auto';
              setTimeout(() => answer.style.opacity = '1', 10);
            ` : `
              answer.style.height = 'auto';
              answer.style.opacity = '1';
            `}
            
            // Update icons
            const iconCollapsed = question.querySelector('[data-icon-collapsed]');
            const iconExpanded = question.querySelector('[data-icon-expanded]');
            if (iconCollapsed) iconCollapsed.classList.add('hidden');
            if (iconExpanded) iconExpanded.classList.remove('hidden');
            
            ${props.smoothScroll ? `
              // Smooth scroll to item
              setTimeout(() => {
                item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              }, 100);
            ` : ''}
            
            ${props.onItemExpand ? `
              if (window.${props.onItemExpand}) {
                window.${props.onItemExpand}(itemId);
              }
            ` : ''}
          }
        }
        
        // Add click handlers
        questions.forEach(question => {
          question.addEventListener('click', () => toggleItem(question));
        });
        
        // Search functionality
        ${props.searchEnabled ? `
          if (searchInput) {
            searchInput.addEventListener('input', (e) => {
              const query = e.target.value.toLowerCase();
              
              items.forEach(item => {
                const question = item.querySelector('[data-faq-question]').textContent.toLowerCase();
                const answer = item.querySelector('[data-faq-answer]').textContent.toLowerCase();
                
                if (question.includes(query) || answer.includes(query)) {
                  item.style.display = '';
                  // Highlight matching text
                  if (query) {
                    item.classList.add('ring-2', 'ring-blue-500/20');
                  } else {
                    item.classList.remove('ring-2', 'ring-blue-500/20');
                  }
                } else {
                  item.style.display = 'none';
                }
              });
              
              ${props.onSearch ? `
                if (window.${props.onSearch}) {
                  window.${props.onSearch}(query);
                }
              ` : ''}
            });
          }
        ` : ''}
        
        // Category filtering
        ${props.showCategories ? `
          categoryFilters.forEach(filter => {
            filter.addEventListener('click', (e) => {
              e.preventDefault();
              const category = filter.dataset.categoryFilter;
              
              // Update active state
              categoryFilters.forEach(f => {
                f.classList.remove('bg-blue-600', 'text-white', 'bg-blue-50', 'text-blue-600');
                f.classList.add('bg-gray-100', 'text-gray-700');
              });
              filter.classList.remove('bg-gray-100', 'text-gray-700');
              filter.classList.add('bg-blue-600', 'text-white');
              
              // Filter items
              items.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                  item.style.display = '';
                } else {
                  item.style.display = 'none';
                }
              });
            });
          });
        ` : ''}
        
        // Voting
        ${props.votingEnabled ? `
          container.querySelectorAll('[data-vote]').forEach(button => {
            button.addEventListener('click', () => {
              const vote = button.dataset.vote;
              const itemId = button.dataset.item;
              
              // Update UI
              button.classList.add(vote === 'up' ? 'text-green-600' : 'text-red-600');
              button.disabled = true;
              
              ${props.onVote ? `
                if (window.${props.onVote}) {
                  window.${props.onVote}(itemId, vote);
                }
              ` : ''}
            });
          });
        ` : ''}
        
        // Copy answer
        ${props.copyEnabled ? `
          container.querySelectorAll('[data-copy-answer]').forEach(button => {
            button.addEventListener('click', async () => {
              const itemId = button.dataset.copyAnswer;
              const answer = container.querySelector(\`[data-faq-answer="\${itemId}"]\`);
              const text = answer.querySelector('.prose').textContent;
              
              try {
                await navigator.clipboard.writeText(text);
                const originalText = button.innerHTML;
                button.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> Copied!';
                setTimeout(() => button.innerHTML = originalText, 2000);
              } catch (err) {
                console.error('Failed to copy:', err);
              }
            });
          });
        ` : ''}
        
        // Share
        ${props.shareEnabled ? `
          container.querySelectorAll('[data-share-faq]').forEach(button => {
            button.addEventListener('click', async () => {
              const itemId = button.dataset.shareFaq;
              const item = container.querySelector(\`[data-faq-item="\${itemId}"]\`);
              const question = item.querySelector('[data-faq-question]').textContent;
              const url = window.location.href + '#faq-' + itemId;
              
              if (navigator.share) {
                try {
                  await navigator.share({
                    title: 'FAQ',
                    text: question,
                    url: url
                  });
                } catch (err) {
                  console.log('Share cancelled:', err);
                }
              } else {
                // Fallback: copy link
                await navigator.clipboard.writeText(url);
                const originalText = button.innerHTML;
                button.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg> Link copied!';
                setTimeout(() => button.innerHTML = originalText, 2000);
              }
              
              ${props.onShare ? `
                if (window.${props.onShare}) {
                  window.${props.onShare}(itemId);
                }
              ` : ''}
            });
          });
        ` : ''}
        
        // Open item from URL hash
        const hash = window.location.hash;
        if (hash && hash.startsWith('#faq-')) {
          const itemId = hash.replace('#faq-', '');
          const question = container.querySelector(\`[data-faq-question="\${itemId}"]\`);
          if (question) {
            setTimeout(() => {
              toggleItem(question, false);
              question.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
          }
        }
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function interactiveFAQTemplate(props: InteractiveFAQProps): string {
  const layout = props.layout || 'single';
  const style = props.style || 'modern';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'xl';
  const gap = props.gap || 'normal';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  const gapClass = gapClasses[gap];
  
  const backgroundStyles = props.background ? {
    'color': `background-color: ${props.background.value}`,
    'gradient': `background: ${props.background.value}`,
    'pattern': `background-image: url('${props.background.value}')`,
    'image': `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`
  }[props.background.type] : '';
  
  // Filter items by category if needed
  let displayItems = props.items;
  if (props.activeCategory && props.showCategories) {
    displayItems = props.items.filter(item => item.category === props.activeCategory);
  }
  
  return `
    <section id="${props.sectionId || 'faq'}" 
      class="${paddingClass} ${styleConfig.container} ${props.containerClassName || ''}"
      style="${backgroundStyles}"
      data-faq-container>
      
      <div class="${maxWidthClass} mx-auto">
        ${props.title || props.subtitle || props.description ? `
          <div class="text-center mb-12">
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
            ${props.showLastUpdated && props.lastUpdated ? `
              <p class="text-sm text-gray-500 dark:text-gray-500 mt-2">
                Last updated: ${props.lastUpdated}
              </p>
            ` : ''}
          </div>
        ` : ''}
        
        ${generateSearch(props)}
        
        ${layout === 'tabbed' ? generateCategories(props.categories || [], props) : ''}
        
        <div class="${layoutConfig.container}">
          ${layout === 'sidebar' ? generateCategories(props.categories || [], props) : ''}
          
          <div class="${layout === 'sidebar' ? 'lg:col-span-3' : ''} ${gapClass}">
            ${displayItems.map((item, index) => generateFAQItem(item, props, index)).join('')}
          </div>
        </div>
        
        ${props.showCTA && props.cta ? `
          <div class="mt-16 text-center bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 lg:p-12">
            <h3 class="text-2xl font-bold mb-4 ${styleConfig.heading}">
              ${props.cta.title}
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
              ${props.cta.description}
            </p>
            <a href="${props.cta.buttonHref}" 
              class="inline-block px-6 py-3 font-semibold rounded-lg transition-colors
                ${props.cta.buttonVariant === 'primary' ? 'bg-blue-600 text-white hover:bg-blue-700' :
                  props.cta.buttonVariant === 'secondary' ? 'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200' :
                  'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20'}">
              ${props.cta.buttonText}
            </a>
          </div>
        ` : ''}
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      ${props.highlightOnHover ? `
        [data-faq-item]:hover {
          background-color: rgba(59, 130, 246, 0.05);
        }
      ` : ''}
      
      .prose a {
        color: #3b82f6;
        text-decoration: underline;
      }
      
      .prose a:hover {
        color: #2563eb;
      }
      
      ${props.responsive?.mobile ? `
        @media (max-width: 640px) {
          ${props.responsive.mobile.hideSearch ? '[data-faq-search] { display: none; }' : ''}
        }
      ` : ''}
    </style>
  `;
}