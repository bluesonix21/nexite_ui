/**
 * @fileoverview Data Table template generator
 * Creates interactive data tables with sorting, filtering, and pagination
 */

import { DataTableProps, TableColumn, TableRow } from './types';
import { 
  layoutVariants, 
  styleVariants,
  statusColors,
  actionButtonStyles
} from './variants';

/**
 * Generates table header
 */
function generateTableHeader(columns: TableColumn[], props: DataTableProps): string {
  const style = styleVariants[props.style || 'modern'];
  const layout = layoutVariants[props.layout || 'default'];
  
  return `
    <thead class="${layout.header} ${style.header}">
      <tr>
        ${props.showRowNumbers ? `
          <th class="${layout.headerCell} ${style.headerCell} w-12">#</th>
        ` : ''}
        ${props.selectable ? `
          <th class="${layout.headerCell} ${style.headerCell} w-12">
            <input type="checkbox" class="rounded" data-select-all>
          </th>
        ` : ''}
        ${columns.filter(col => col.visible !== false).map(column => `
          <th class="${layout.headerCell} ${style.headerCell} ${column.className || ''}"
            ${column.sortable && props.sortable !== false ? `
              data-sortable="${column.key}"
              data-sort-order="none"
              role="button"
            ` : ''}>
            <div class="flex items-center">
              <span>${column.label}</span>
              ${column.sortable && props.sortable !== false ? `
                <span class="${style.headerSortIcon}" data-sort-icon="${column.key}">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/>
                  </svg>
                </span>
              ` : ''}
              ${column.tooltip ? `
                <button class="ml-1 text-gray-400 hover:text-gray-600" data-tooltip="${column.tooltip}">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </button>
              ` : ''}
            </div>
          </th>
        `).join('')}
      </tr>
    </thead>
  `;
}

/**
 * Formats cell value based on column type
 */
function formatCellValue(value: any, column: TableColumn): string {
  if (value === null || value === undefined) return '-';
  
  switch (column.type) {
    case 'status':
      const statusClass = statusColors[value.toLowerCase()] || statusColors.info;
      return `<span class="px-2 py-1 text-xs font-semibold rounded-full ${statusClass}">${value}</span>`;
      
    case 'boolean':
      return value ? 
        '<svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>' :
        '<svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>';
      
    case 'image':
      return `<img src="${value}" alt="" class="w-10 h-10 rounded-full object-cover">`;
      
    case 'date':
      return new Date(value).toLocaleDateString();
      
    case 'number':
      return typeof value === 'number' ? value.toLocaleString() : value;
      
    case 'actions':
      return generateActionButtons(value);
      
    default:
      return String(value);
  }
}

/**
 * Generates action buttons
 */
function generateActionButtons(actions: any): string {
  if (!actions) return '';
  
  const buttons = [];
  
  if (actions.view) {
    buttons.push(`
      <button class="${actionButtonStyles.view}" data-action="view" title="View">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
        </svg>
      </button>
    `);
  }
  
  if (actions.edit) {
    buttons.push(`
      <button class="${actionButtonStyles.edit}" data-action="edit" title="Edit">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
        </svg>
      </button>
    `);
  }
  
  if (actions.delete) {
    buttons.push(`
      <button class="${actionButtonStyles.delete}" data-action="delete" title="Delete">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
        </svg>
      </button>
    `);
  }
  
  return `<div class="flex items-center gap-2">${buttons.join('')}</div>`;
}

/**
 * Generates table row
 */
function generateTableRow(row: TableRow, columns: TableColumn[], props: DataTableProps, index: number): string {
  const style = styleVariants[props.style || 'modern'];
  const layout = layoutVariants[props.layout || 'default'];
  
  const isSelected = row._state?.selected;
  const isDisabled = row._state?.disabled;
  const isHighlighted = row._state?.highlight;
  
  return `
    <tr class="${layout.row} ${style.row} ${isSelected ? 'bg-blue-50 dark:bg-blue-900/20' : ''} 
      ${isDisabled ? 'opacity-50 pointer-events-none' : ''} 
      ${isHighlighted ? 'ring-2 ring-blue-500' : ''}"
      data-row-id="${row.id}"
      ${props.clickableRows ? 'cursor-pointer' : ''}>
      
      ${props.showRowNumbers ? `
        <td class="${layout.cell} ${style.cell} font-medium">${index + 1}</td>
      ` : ''}
      
      ${props.selectable ? `
        <td class="${layout.cell} ${style.cell}">
          <input type="checkbox" class="rounded" 
            data-row-select="${row.id}"
            ${isSelected ? 'checked' : ''}
            ${isDisabled ? 'disabled' : ''}>
        </td>
      ` : ''}
      
      ${columns.filter(col => col.visible !== false).map(column => {
        const value = column.key === '_actions' ? row._actions : row[column.key];
        const formattedValue = formatCellValue(value, column);
        const alignment = column.align === 'center' ? 'text-center' : 
                         column.align === 'right' ? 'text-right' : 'text-left';
        
        return `
          <td class="${layout.cell} ${style.cell} ${alignment} ${column.className || ''}">
            ${formattedValue}
          </td>
        `;
      }).join('')}
    </tr>
    
    ${props.expandable && row._state?.expanded ? `
      <tr class="${style.expandedRow}">
        <td colspan="${columns.length + (props.showRowNumbers ? 1 : 0) + (props.selectable ? 1 : 0)}"
          class="px-6 py-4 bg-gray-50 dark:bg-gray-800">
          ${props.expandedRowTemplate || 'Expanded content here...'}
        </td>
      </tr>
    ` : ''}
  `;
}

/**
 * Generates toolbar
 */
function generateToolbar(props: DataTableProps): string {
  if (!props.showToolbar) return '';
  
  const style = styleVariants[props.style || 'modern'];
  
  return `
    <div class="${style.toolbar}">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div class="flex items-center gap-4">
          ${props.title ? `
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">${props.title}</h3>
          ` : ''}
          
          ${props.bulkActions && props.bulkActions.length > 0 ? `
            <div class="flex items-center gap-2" data-bulk-actions style="display: none;">
              <span class="text-sm text-gray-600 dark:text-gray-400">
                <span data-selected-count>0</span> selected
              </span>
              ${props.bulkActions.map(action => `
                <button class="px-3 py-1 text-sm font-medium rounded-lg
                  ${action.variant === 'danger' ? 'bg-red-600 text-white hover:bg-red-700' :
                    action.variant === 'secondary' ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' :
                    'bg-blue-600 text-white hover:bg-blue-700'} transition-colors"
                  data-bulk-action="${action.action}">
                  ${action.icon || ''} ${action.label}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
        
        <div class="flex items-center gap-4">
          ${props.searchable ? `
            <div class="relative">
              <input type="text" 
                class="pl-10 pr-4 py-2 ${style.searchInput} w-64"
                placeholder="${props.searchPlaceholder || 'Search...'}"
                data-table-search>
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" 
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>
          ` : ''}
          
          ${props.exportable ? `
            <div class="relative">
              <button class="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm font-medium
                hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                data-export-toggle>
                Export
                <svg class="inline-block w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              <div class="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg 
                border border-gray-200 dark:border-gray-700 hidden" data-export-menu>
                ${props.exportFormats?.map(format => `
                  <button class="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                    data-export-format="${format}">
                    Export as ${format.toUpperCase()}
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
          
          ${props.columnVisibilityControl ? `
            <button class="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              data-column-toggle title="Toggle columns">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>
              </svg>
            </button>
          ` : ''}
          
          ${props.densityControl ? `
            <button class="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              data-density-toggle title="Table density">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

/**
 * Generates pagination
 */
function generatePagination(props: DataTableProps): string {
  if (!props.pagination) return '';
  
  const style = styleVariants[props.style || 'modern'];
  const config = typeof props.pagination === 'object' ? props.pagination : {
    currentPage: 1,
    pageSize: 10,
    totalItems: props.data.length
  };
  
  const totalPages = Math.ceil(config.totalItems / config.pageSize);
  
  return `
    <div class="${style.pagination}">
      <div class="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div class="flex items-center gap-4">
          ${config.showPageInfo !== false ? `
            <span class="text-sm text-gray-600 dark:text-gray-400">
              Showing ${(config.currentPage - 1) * config.pageSize + 1} to 
              ${Math.min(config.currentPage * config.pageSize, config.totalItems)} of 
              ${config.totalItems} entries
            </span>
          ` : ''}
          
          ${config.showPageSize !== false ? `
            <select class="text-sm border-gray-300 dark:border-gray-600 rounded-lg
              bg-white dark:bg-gray-700" data-page-size>
              ${(config.pageSizeOptions || [10, 25, 50, 100]).map(size => `
                <option value="${size}" ${size === config.pageSize ? 'selected' : ''}>
                  ${size} per page
                </option>
              `).join('')}
            </select>
          ` : ''}
        </div>
        
        <div class="flex items-center gap-2">
          <button class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg
            hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            data-page="first" ${config.currentPage === 1 ? 'disabled' : ''}>
            First
          </button>
          <button class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg
            hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            data-page="prev" ${config.currentPage === 1 ? 'disabled' : ''}>
            Previous
          </button>
          
          ${Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const page = config.currentPage - 2 + i;
            if (page < 1 || page > totalPages) return '';
            return `
              <button class="px-3 py-1 text-sm rounded-lg
                ${page === config.currentPage ? 
                  'bg-blue-600 text-white' : 
                  'border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'}"
                data-page="${page}">
                ${page}
              </button>
            `;
          }).join('')}
          
          <button class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg
            hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            data-page="next" ${config.currentPage === totalPages ? 'disabled' : ''}>
            Next
          </button>
          <button class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg
            hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            data-page="last" ${config.currentPage === totalPages ? 'disabled' : ''}>
            Last
          </button>
        </div>
      </div>
    </div>
  `;
}

/**
 * Main template generator
 */
export function dataTableTemplate(props: DataTableProps): string {
  const layout = props.layout || 'default';
  const style = props.style || 'modern';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  
  const visibleColumns = props.columns.filter(col => col.visible !== false);
  
  return `
    <div id="${props.tableId || 'data-table'}" 
      class="${styleConfig.container} ${props.containerClassName || ''}"
      data-table-container>
      
      ${generateToolbar(props)}
      
      ${props.loading ? `
        <div class="flex items-center justify-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ` : props.data.length === 0 ? `
        <div class="text-center py-12 text-gray-500 dark:text-gray-400">
          ${props.emptyMessage || 'No data available'}
        </div>
      ` : `
        <div class="${layoutConfig.container}">
          <table class="${layoutConfig.table} ${props.tableClassName || ''}">
            ${generateTableHeader(visibleColumns, props)}
            
            <tbody class="${layoutConfig.body} ${styleConfig.body}">
              ${props.data.map((row, index) => 
                generateTableRow(row, visibleColumns, props, index)
              ).join('')}
            </tbody>
          </table>
        </div>
        
        ${generatePagination(props)}
      `}
    </div>
    
    <script>
      (function() {
        const container = document.querySelector('[data-table-container]');
        let currentSort = ${JSON.stringify(props.defaultSort || { key: null, order: 'none' })};
        
        // Sorting
        ${props.sortable !== false ? `
          container.querySelectorAll('[data-sortable]').forEach(header => {
            header.addEventListener('click', () => {
              const key = header.dataset.sortable;
              const currentOrder = header.dataset.sortOrder;
              const newOrder = currentOrder === 'asc' ? 'desc' : 
                              currentOrder === 'desc' ? 'none' : 'asc';
              
              // Reset other headers
              container.querySelectorAll('[data-sortable]').forEach(h => {
                h.dataset.sortOrder = 'none';
              });
              
              header.dataset.sortOrder = newOrder;
              currentSort = { key, order: newOrder };
              
              ${props.onSort ? `
                if (window.${props.onSort}) {
                  window.${props.onSort}(key, newOrder);
                }
              ` : ''}
            });
          });
        ` : ''}
        
        // Row selection
        ${props.selectable ? `
          const selectAll = container.querySelector('[data-select-all]');
          const rowSelects = container.querySelectorAll('[data-row-select]');
          const bulkActions = container.querySelector('[data-bulk-actions]');
          const selectedCount = container.querySelector('[data-selected-count]');
          
          selectAll?.addEventListener('change', (e) => {
            rowSelects.forEach(checkbox => {
              checkbox.checked = e.target.checked;
            });
            updateBulkActions();
          });
          
          rowSelects.forEach(checkbox => {
            checkbox.addEventListener('change', updateBulkActions);
          });
          
          function updateBulkActions() {
            const selected = Array.from(rowSelects).filter(cb => cb.checked);
            if (bulkActions) {
              bulkActions.style.display = selected.length > 0 ? 'flex' : 'none';
              if (selectedCount) {
                selectedCount.textContent = selected.length;
              }
            }
            
            ${props.onRowSelect ? `
              if (window.${props.onRowSelect}) {
                const selectedIds = selected.map(cb => cb.dataset.rowSelect);
                window.${props.onRowSelect}(selectedIds);
              }
            ` : ''}
          }
        ` : ''}
        
        // Search
        ${props.searchable ? `
          const searchInput = container.querySelector('[data-table-search]');
          searchInput?.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            
            ${props.onSearch ? `
              if (window.${props.onSearch}) {
                window.${props.onSearch}(query);
              }
            ` : ''}
          });
        ` : ''}
        
        // Row click
        ${props.clickableRows ? `
          container.querySelectorAll('[data-row-id]').forEach(row => {
            row.addEventListener('click', (e) => {
              if (e.target.type === 'checkbox' || e.target.closest('button')) return;
              
              const rowId = row.dataset.rowId;
              ${props.onRowClick ? `
                if (window.${props.onRowClick}) {
                  window.${props.onRowClick}(rowId);
                }
              ` : ''}
            });
          });
        ` : ''}
        
        // Export
        ${props.exportable ? `
          const exportToggle = container.querySelector('[data-export-toggle]');
          const exportMenu = container.querySelector('[data-export-menu]');
          
          exportToggle?.addEventListener('click', () => {
            exportMenu?.classList.toggle('hidden');
          });
          
          container.querySelectorAll('[data-export-format]').forEach(button => {
            button.addEventListener('click', () => {
              const format = button.dataset.exportFormat;
              exportMenu?.classList.add('hidden');
              
              ${props.onExport ? `
                if (window.${props.onExport}) {
                  window.${props.onExport}(format);
                }
              ` : ''}
            });
          });
        ` : ''}
        
        // Pagination
        ${props.pagination ? `
          container.querySelectorAll('[data-page]').forEach(button => {
            button.addEventListener('click', () => {
              const action = button.dataset.page;
              let newPage = ${typeof props.pagination === 'object' ? props.pagination.currentPage : 1};
              
              if (action === 'first') newPage = 1;
              else if (action === 'last') newPage = ${Math.ceil((typeof props.pagination === 'object' ? props.pagination.totalItems : props.data.length) / (typeof props.pagination === 'object' ? props.pagination.pageSize : 10))};
              else if (action === 'prev') newPage--;
              else if (action === 'next') newPage++;
              else newPage = parseInt(action);
              
              ${props.onPageChange ? `
                if (window.${props.onPageChange}) {
                  window.${props.onPageChange}(newPage);
                }
              ` : ''}
            });
          });
        ` : ''}
      })();
    </script>
  `;
}