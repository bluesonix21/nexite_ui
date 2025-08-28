/**
 * @fileoverview Command Palette template generator
 * Creates Spotlight-style search and command interfaces
 */

import { CommandPaletteProps, CommandItem, CommandGroup } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  backdropStyles,
  animationClasses,
  widthClasses,
  maxHeightClasses
} from './variants';

/**
 * Generates icon HTML
 */
function generateIcon(icon: string | undefined, color?: string): string {
  if (!icon) return '';
  
  const iconMap: Record<string, string> = {
    'search': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
    'command': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m-4 6l8 4-8 4"/>',
    'home': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>',
    'settings': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>',
    'user': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>',
    'document': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
    'folder': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/>',
    'star': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>',
    'clock': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    'arrow-right': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>'
  };
  
  const iconContent = icon.startsWith('<') ? icon : (iconMap[icon] || iconMap['command']);
  const colorClass = color || 'text-gray-400';
  
  return `
    <svg class="w-5 h-5 ${colorClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      ${iconContent}
    </svg>
  `;
}

/**
 * Generates shortcut badge
 */
function generateShortcut(shortcut: string | undefined): string {
  if (!shortcut) return '';
  
  const keys = shortcut.split('+').map(key => {
    const keyMap: Record<string, string> = {
      'cmd': '⌘',
      'ctrl': 'Ctrl',
      'alt': 'Alt',
      'shift': '⇧',
      'enter': '↵',
      'tab': '⇥',
      'esc': 'Esc'
    };
    return keyMap[key.toLowerCase()] || key.toUpperCase();
  });
  
  return `
    <div class="flex items-center gap-1">
      ${keys.map(key => `
        <kbd class="px-2 py-1 text-xs font-semibold text-gray-500 bg-gray-100 dark:bg-gray-800 
          dark:text-gray-400 rounded border border-gray-300 dark:border-gray-600">
          ${key}
        </kbd>
      `).join('')}
    </div>
  `;
}

/**
 * Generates command item
 */
function generateCommandItem(item: CommandItem, props: CommandPaletteProps, index: number): string {
  if (item.type === 'separator') {
    return '<div class="border-t border-gray-200 dark:border-gray-700 my-2"></div>';
  }
  
  if (item.type === 'category') {
    return `
      <div class="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
        ${item.label}
      </div>
    `;
  }
  
  const style = props.style || 'modern';
  const styleConfig = styleVariants[style];
  
  const badgeVariants = {
    'default': 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    'primary': 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
    'success': 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
    'warning': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
    'danger': 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
  };
  
  return `
    <button
      class="${styleConfig.item} ${item.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} 
        ${item.featured ? 'ring-2 ring-blue-500' : ''} ${item.className || ''}"
      data-command="${item.id}"
      data-index="${index}"
      ${item.disabled ? 'disabled' : ''}
      ${item.href ? `data-href="${item.href}"` : ''}
      ${item.action ? `data-action="${item.action}"` : ''}
      role="option"
      aria-selected="false">
      
      <div class="flex items-center justify-between w-full">
        <div class="flex items-center gap-3">
          ${item.icon ? `
            <div class="flex-shrink-0">
              ${generateIcon(item.icon, item.iconColor)}
            </div>
          ` : ''}
          
          <div class="text-left">
            <div class="font-medium ${styleConfig.itemTitle}">
              ${item.label}
              ${item.badge ? `
                <span class="ml-2 px-2 py-0.5 text-xs font-medium rounded-full 
                  ${badgeVariants[item.badgeVariant || 'default']}">
                  ${item.badge}
                </span>
              ` : ''}
            </div>
            ${item.description ? `
              <div class="text-sm ${styleConfig.itemDescription}">
                ${item.description}
              </div>
            ` : ''}
          </div>
        </div>
        
        ${props.showShortcuts && item.shortcut ? generateShortcut(item.shortcut) : ''}
      </div>
    </button>
  `;
}

/**
 * Generates command group
 */
function generateGroup(group: CommandGroup, props: CommandPaletteProps, startIndex: number): string {
  return `
    <div class="command-group" data-group="${group.id}">
      ${group.label ? `
        <div class="px-3 py-2 flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400">
          ${group.icon ? generateIcon(group.icon) : ''}
          <span>${group.label}</span>
        </div>
      ` : ''}
      <div class="command-group-items">
        ${group.items.map((item, index) => 
          generateCommandItem(item, props, startIndex + index)
        ).join('')}
      </div>
    </div>
  `;
}

/**
 * Generates search input
 */
function generateSearchInput(props: CommandPaletteProps): string {
  const style = props.style || 'modern';
  const styleConfig = styleVariants[style];
  
  return `
    <div class="relative">
      ${props.showSearchIcon !== false ? `
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          ${generateIcon('search')}
        </div>
      ` : ''}
      
      <input
        type="text"
        class="${styleConfig.input} ${props.showSearchIcon !== false ? 'pl-10' : 'pl-4'} 
          ${props.inputClassName || ''}"
        placeholder="${props.placeholder || 'Search commands...'}"
        autocomplete="off"
        spellcheck="false"
        role="combobox"
        aria-expanded="true"
        aria-controls="command-list"
        ${props.autoFocus ? 'autofocus' : ''}
        data-command-input />
    </div>
  `;
}

/**
 * Generates empty state
 */
function generateEmptyState(props: CommandPaletteProps): string {
  const emptyState = props.emptyState || {
    icon: 'search',
    title: 'No results found',
    description: 'Try adjusting your search'
  };
  
  return `
    <div class="py-14 px-6 text-center">
      ${emptyState.icon ? `
        <div class="mx-auto w-12 h-12 text-gray-400 mb-4">
          ${generateIcon(emptyState.icon)}
        </div>
      ` : ''}
      <h3 class="text-sm font-medium text-gray-900 dark:text-gray-100">
        ${emptyState.title}
      </h3>
      ${emptyState.description ? `
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
          ${emptyState.description}
        </p>
      ` : ''}
    </div>
  `;
}

/**
 * Generates footer
 */
function generateFooter(props: CommandPaletteProps): string {
  if (!props.showFooter) return '';
  
  const style = props.style || 'modern';
  const styleConfig = styleVariants[style];
  
  return `
    <div class="${styleConfig.footer}">
      <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
        <div class="flex items-center gap-4">
          ${props.footer?.left || `
            <span class="flex items-center gap-1">
              <kbd class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-600">↑↓</kbd>
              Navigate
            </span>
            <span class="flex items-center gap-1">
              <kbd class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-600">↵</kbd>
              Select
            </span>
            <span class="flex items-center gap-1">
              <kbd class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-600">Esc</kbd>
              Close
            </span>
          `}
        </div>
        <div>
          ${props.footer?.right || ''}
        </div>
      </div>
    </div>
  `;
}

/**
 * Generates JavaScript for interactivity
 */
function generateScript(props: CommandPaletteProps): string {
  const triggerKey = props.triggerKey || 'cmd+k,ctrl+k';
  const searchBehavior = props.searchBehavior || 'instant';
  const debounceDelay = props.debounceDelay || 300;
  
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-command-palette]');
        const input = container.querySelector('[data-command-input]');
        const list = container.querySelector('[data-command-list]');
        const items = Array.from(container.querySelectorAll('[data-command]'));
        let selectedIndex = -1;
        let searchTimeout;
        
        // Fuzzy search function
        function fuzzySearch(query, text) {
          ${props.fuzzySearch ? `
            const escapedChars = query.split('').map(char => {
              const specialChars = '.*+?^$()[]{}|\\\\';
              if (specialChars.includes(char)) {
                return '\\\\' + char;
              }
              return char;
            });
            const pattern = escapedChars.join('.*');
            const regex = new RegExp(pattern, 'i');
            return regex.test(text);
          ` : `
            return text.toLowerCase().includes(query.toLowerCase());
          `}
        }
        
        // Filter commands
        function filterCommands(query) {
          if (!query) {
            items.forEach(item => {
              item.style.display = '';
              item.closest('.command-group')?.style.display = '';
            });
            return;
          }
          
          let visibleCount = 0;
          const maxResults = ${props.maxResults || 10};
          
          items.forEach(item => {
            const label = item.querySelector('.font-medium')?.textContent || '';
            const description = item.querySelector('.text-sm')?.textContent || '';
            const keywords = item.dataset.keywords || '';
            const searchText = label + ' ' + description + ' ' + keywords;
            
            if (fuzzySearch(query, searchText) && visibleCount < maxResults) {
              item.style.display = '';
              visibleCount++;
            } else {
              item.style.display = 'none';
            }
          });
          
          // Hide empty groups
          container.querySelectorAll('.command-group').forEach(group => {
            const hasVisible = group.querySelectorAll('[data-command]:not([style*="none"])').length > 0;
            group.style.display = hasVisible ? '' : 'none';
          });
          
          // Show empty state if no results
          const hasResults = visibleCount > 0;
          const emptyState = container.querySelector('[data-empty-state]');
          if (emptyState) {
            emptyState.style.display = hasResults ? 'none' : '';
          }
        }
        
        // Handle search
        function handleSearch() {
          const query = input.value;
          
          ${searchBehavior === 'instant' ? `
            filterCommands(query);
          ` : searchBehavior === 'debounced' ? `
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => filterCommands(query), ${debounceDelay});
          ` : `
            // Search on submit only
          `}
          
          ${props.onSearch ? `window.${props.onSearch}?.(query);` : ''}
        }
        
        // Handle selection
        function selectItem(index) {
          const visibleItems = items.filter(item => item.style.display !== 'none');
          
          // Clear previous selection
          visibleItems.forEach(item => {
            item.classList.remove('bg-gray-100', 'dark:bg-gray-800');
            item.setAttribute('aria-selected', 'false');
          });
          
          // Set new selection
          if (index >= 0 && index < visibleItems.length) {
            selectedIndex = index;
            const item = visibleItems[index];
            item.classList.add('bg-gray-100', 'dark:bg-gray-800');
            item.setAttribute('aria-selected', 'true');
            item.scrollIntoView({ block: 'nearest' });
          }
        }
        
        // Execute command
        function executeCommand(item) {
          const href = item.dataset.href;
          const action = item.dataset.action;
          const commandId = item.dataset.command;
          
          if (href) {
            window.location.href = href;
          } else if (action) {
            window[action]?.();
          }
          
          ${props.onSelect ? `window.${props.onSelect}?.(commandId);` : ''}
          
          ${props.closeOnSelect ? `closeCommandPalette();` : ''}
        }
        
        // Close palette
        function closeCommandPalette() {
          ${props.variant === 'modal' ? `
            container.classList.add('hidden');
          ` : ''}
          input.value = '';
          filterCommands('');
          selectedIndex = -1;
          ${props.onClose ? `window.${props.onClose}?.();` : ''}
        }
        
        // Open palette
        function openCommandPalette() {
          ${props.variant === 'modal' ? `
            container.classList.remove('hidden');
          ` : ''}
          input.focus();
          ${props.onOpen ? `window.${props.onOpen}?.();` : ''}
        }
        
        // Event listeners
        input.addEventListener('input', handleSearch);
        
        ${searchBehavior === 'on-submit' ? `
          input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              filterCommands(input.value);
            }
          });
        ` : ''}
        
        // Keyboard navigation
        ${props.keyboardNav !== false ? `
          input.addEventListener('keydown', (e) => {
            const visibleItems = items.filter(item => item.style.display !== 'none');
            
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              selectItem((selectedIndex + 1) % visibleItems.length);
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              selectItem(selectedIndex <= 0 ? visibleItems.length - 1 : selectedIndex - 1);
            } else if (e.key === 'Enter' && selectedIndex >= 0) {
              e.preventDefault();
              executeCommand(visibleItems[selectedIndex]);
            } else if (e.key === 'Escape') {
              ${props.closeOnEscape ? `closeCommandPalette();` : ''}
            }
          });
        ` : ''}
        
        // Click handlers
        items.forEach(item => {
          item.addEventListener('click', () => executeCommand(item));
        });
        
        // Global keyboard shortcut
        ${props.variant === 'modal' ? `
          document.addEventListener('keydown', (e) => {
            const triggers = '${triggerKey}'.split(',');
            const key = (e.metaKey ? 'cmd+' : '') + 
                       (e.ctrlKey ? 'ctrl+' : '') + 
                       (e.altKey ? 'alt+' : '') + 
                       (e.shiftKey ? 'shift+' : '') + 
                       e.key.toLowerCase();
            
            if (triggers.includes(key)) {
              e.preventDefault();
              if (container.classList.contains('hidden')) {
                openCommandPalette();
              } else {
                closeCommandPalette();
              }
            }
          });
        ` : ''}
        
        // Outside click
        ${props.closeOnOutsideClick && props.variant === 'modal' ? `
          container.addEventListener('click', (e) => {
            if (e.target === container) {
              closeCommandPalette();
            }
          });
        ` : ''}
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function commandPaletteTemplate(props: CommandPaletteProps): string {
  const variant = props.variant || 'modal';
  const style = props.style || 'modern';
  const backdrop = props.backdrop || 'blur';
  const width = props.width || 'lg';
  const maxHeight = props.maxHeight || 'lg';
  const animated = props.animated !== false;
  const animationType = props.animationType || 'scale';
  
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const backdropClass = backdropStyles[backdrop];
  const widthClass = widthClasses[width];
  const maxHeightClass = maxHeightClasses[maxHeight];
  const animationClass = animated ? animationClasses[animationType] : '';
  
  // Prepare all items
  let allItems: CommandItem[] = [];
  
  if (props.showRecent && props.recentItems) {
    allItems.push({ id: 'recent-header', type: 'category', label: 'Recent' });
    allItems.push(...props.recentItems);
  }
  
  if (props.showSuggestions && props.suggestions) {
    allItems.push({ id: 'suggestions-header', type: 'category', label: 'Suggestions' });
    allItems.push(...props.suggestions);
  }
  
  if (props.groups) {
    props.groups.forEach(group => {
      allItems.push({ id: `${group.id}-header`, type: 'category', label: group.label });
      allItems.push(...group.items);
    });
  } else {
    allItems.push(...props.commands);
  }
  
  const isModal = variant === 'modal';
  
  return `
    <div class="${isModal ? `fixed inset-0 z-50 ${backdropClass} ${variant === 'modal' ? 'hidden' : ''}` : 'relative'} 
      ${layoutConfig.container} ${props.containerClassName || ''}"
      data-command-palette>
      
      <div class="${isModal ? `flex items-${props.position || 'center'} justify-center min-h-screen p-4` : ''}">
        <div class="${layoutConfig.modal} ${styleConfig.container} ${widthClass} ${animationClass} 
          ${props.className || ''}">
          
          <!-- Search Input -->
          <div class="${styleConfig.header}">
            ${generateSearchInput(props)}
            
            ${props.filters?.enabled ? `
              <div class="flex items-center gap-2 mt-3 px-3">
                ${props.filters.options.map(filter => `
                  <button class="px-3 py-1 text-sm rounded-full transition-colors
                    ${props.filters?.active === filter 
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}"
                    data-filter="${filter}">
                    ${filter}
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
          
          <!-- Results List -->
          <div class="${layoutConfig.list} ${maxHeightClass} ${props.listClassName || ''}"
            role="listbox"
            id="command-list"
            data-command-list>
            
            ${props.loading ? `
              <div class="py-14 px-6 text-center">
                <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-white"></div>
              </div>
            ` : props.error ? `
              <div class="py-14 px-6 text-center">
                <div class="text-red-500 mb-2">
                  ${generateIcon('alert-circle')}
                </div>
                <p class="text-sm text-red-600 dark:text-red-400">${props.error}</p>
              </div>
            ` : `
              ${allItems.map((item, index) => generateCommandItem(item, props, index)).join('')}
              
              <div data-empty-state style="display: none;">
                ${generateEmptyState(props)}
              </div>
            `}
          </div>
          
          <!-- Footer -->
          ${generateFooter(props)}
        </div>
      </div>
      
      ${props.showTriggerHint && variant === 'modal' ? `
        <div class="fixed bottom-4 right-4 z-40">
          <div class="px-3 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 
            text-sm rounded-lg shadow-lg flex items-center gap-2">
            Press ${generateShortcut(props.triggerKey || 'cmd+k')} to open
          </div>
        </div>
      ` : ''}
    </div>
    
    ${generateScript(props)}
  `;
}