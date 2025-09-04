/**
 * @fileoverview Statistics Dashboard component HTML template generator
 */

import { StatisticsDashboardProps, DashboardWidget, StatisticMetric, ChartData } from './types';
import { 
  metricCardStyles,
  chartContainerStyles,
  progressBarStyles,
  tableStyles,
  activityStyles,
  chartColorPalettes,
  formatters,
  trendIndicators,
  chartIcons
} from './variants';

/**
 * Format metric value based on format type
 */
function formatValue(value: any, format?: string, options?: any): string {
  if (format === 'currency') {
    return formatters.currency(Number(value), options?.currency || 'USD', options?.decimals || 2);
  }
  if (format === 'percentage') {
    return formatters.percentage(Number(value), options?.decimals || 1);
  }
  if (format === 'decimal') {
    return formatters.number(Number(value), options?.decimals || 2);
  }
  if (format === 'time') {
    return formatters.time(Number(value), options?.unit || 'ms');
  }
  if (format === 'custom' && options?.customFormat) {
    return options.customFormat(value);
  }
  if (format === 'number') {
    return formatters.compact(Number(value));
  }
  return String(value);
}

/**
 * Generate metric widget
 */
function generateMetricWidget(metric: StatisticMetric, style: any): string {
  const {
    label,
    value,
    previousValue,
    format,
    currency,
    decimals,
    unit,
    change,
    changeType,
    trend,
    target,
    progress,
    icon,
    color,
    description
  } = metric;
  
  const formattedValue = formatValue(value, format, { currency, decimals });
  const changeIndicator = changeType === 'increase' ? trendIndicators.up : 
                          changeType === 'decrease' ? trendIndicators.down : 
                          trendIndicators.neutral;
  
  return `
    <div class="${metricCardStyles[style as keyof typeof metricCardStyles || 'default']} ${color ? `bg-gradient-to-br ${color}` : ''} group hover:shadow-xl cursor-pointer">
      <div class="flex items-start justify-between mb-4">
        <div>
          ${icon ? `
            <div class="p-3 rounded-lg bg-primary/10 text-primary mb-3">
              ${icon}
            </div>
          ` : ''}
          <h3 class="text-sm font-medium text-gray-600 dark:text-gray-400">
            ${label}
          </h3>
        </div>
        ${changeType ? `
          <div class="flex items-center gap-1">
            ${changeIndicator}
            ${change ? `
              <span class="text-sm font-medium ${
                changeType === 'increase' ? 'text-green-500' : 
                changeType === 'decrease' ? 'text-red-500' : 
                'text-gray-500'
              }">
                ${change > 0 ? '+' : ''}${formatters.percentage(change / 100, 1)}
              </span>
            ` : ''}
          </div>
        ` : ''}
      </div>
      
      <div class="mb-3">
        <div class="text-3xl font-bold text-gray-900 dark:text-white">
          ${formattedValue}
          ${unit ? `<span class="text-lg font-normal text-gray-500">${unit}</span>` : ''}
        </div>
        ${previousValue ? `
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
            vs. ${formatValue(previousValue, format, { currency, decimals })} previous
          </p>
        ` : ''}
        ${description ? `
          <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">
            ${description}
          </p>
        ` : ''}
      </div>
      
      ${progress !== undefined ? `
        <div class="mt-4">
          <div class="flex justify-between text-sm mb-1">
            <span class="text-gray-600 dark:text-gray-400">Progress</span>
            <span class="font-medium">${progress}%</span>
          </div>
          <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
            <div class="h-full bg-primary rounded-full transition-all duration-500" style="width: ${progress}%"></div>
          </div>
          ${target ? `
            <p class="text-xs text-gray-500 mt-1">
              Target: ${formatValue(target, format, { currency, decimals })}
            </p>
          ` : ''}
        </div>
      ` : ''}
      
      ${trend && trend.length > 0 ? `
        <div class="mt-4 h-12">
          <svg class="w-full h-full" viewBox="0 0 100 40">
            <polyline
              points="${trend.map((v, i) => `${(i / (trend.length - 1)) * 100},${40 - (v / Math.max(...trend)) * 40}`).join(' ')}"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              class="text-primary opacity-50"
            />
          </svg>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate chart widget
 */
function generateChartWidget(chart: ChartData, style: any, theme: any): string {
  const {
    type,
    title,
    subtitle,
    labels,
    series,
    options,
    colors = chartColorPalettes.default,
    height = 300
  } = chart;
  
  const chartId = `chart-${Math.random().toString(36).substr(2, 9)}`;
  
  return `
    <div class="${chartContainerStyles[style as keyof typeof chartContainerStyles || 'default']}">
      ${title || subtitle ? `
        <div class="mb-4">
          ${title ? `<h3 class="text-lg font-semibold text-gray-900 dark:text-white">${title}</h3>` : ''}
          ${subtitle ? `<p class="text-sm text-gray-600 dark:text-gray-400">${subtitle}</p>` : ''}
        </div>
      ` : ''}
      
      <div id="${chartId}" style="height: ${typeof height === 'number' ? `${height}px` : height}" class="w-full">
        <!-- Chart will be rendered here -->
        <div class="flex items-center justify-center h-full">
          <div class="text-center">
            ${chartIcons[type as keyof typeof chartIcons] || chartIcons.line}
            <p class="text-sm text-gray-500 mt-2">Chart Loading...</p>
          </div>
        </div>
      </div>
      
      ${options?.showLegend !== false && series.length > 1 ? `
        <div class="flex flex-wrap gap-4 mt-4 justify-center">
          ${series.map((s, i) => `
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full" style="background-color: ${colors[i % colors.length]}"></div>
              <span class="text-sm text-gray-600 dark:text-gray-400">${s.name}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
    
    <script>
      // Placeholder for chart initialization
      // In real implementation, use Chart.js, ApexCharts, or D3.js
      console.log('Initialize ${type} chart:', {
        labels: ${JSON.stringify(labels)},
        series: ${JSON.stringify(series)},
        colors: ${JSON.stringify(colors)}
      });
    </script>
  `;
}

/**
 * Generate table widget
 */
function generateTableWidget(table: any, style: any, theme: any): string {
  const {
    columns,
    rows,
    pagination,
    striped,
    hoverable
  } = table;
  
  const tableClass = striped ? tableStyles.striped : hoverable ? tableStyles.hoverable : tableStyles.default;
  
  return `
    <div class="overflow-x-auto">
      <table class="${tableClass}">
        <thead>
          <tr class="bg-gray-50 dark:bg-gray-800">
            ${columns.map((col: any) => `
              <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider ${col.align ? `text-${col.align}` : ''}">
                ${col.label}
                ${col.sortable ? `
                  <button class="ml-1 hover:text-gray-700 dark:hover:text-gray-300">
                    <svg class="w-3 h-3 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 11l5-5m0 0l5 5m-5-5v12"/>
                    </svg>
                  </button>
                ` : ''}
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody class="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
          ${rows.slice(0, pagination?.pageSize || 10).map((row: any) => `
            <tr>
              ${columns.map((col: any) => `
                <td class="px-4 py-3 text-sm text-gray-900 dark:text-gray-100 ${col.align ? `text-${col.align}` : ''}">
                  ${col.format ? col.format(row[col.key]) : row[col.key]}
                </td>
              `).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
      
      ${pagination?.enabled ? `
        <div class="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div class="text-sm text-gray-700 dark:text-gray-300">
            Showing ${((pagination.currentPage - 1) * pagination.pageSize) + 1} to ${Math.min(pagination.currentPage * pagination.pageSize, rows.length)} of ${rows.length} results
          </div>
          <div class="flex gap-2">
            <button class="px-3 py-1 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-600">
              Previous
            </button>
            <button class="px-3 py-1 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-600">
              Next
            </button>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate list widget
 */
function generateListWidget(list: any, style: any, theme: any): string {
  const {
    items,
    style: listStyle = 'simple',
    dividers,
    maxItems,
    showMore
  } = list;
  
  const displayItems = maxItems ? items.slice(0, maxItems) : items;
  
  return `
    <div class="${dividers ? 'divide-y divide-gray-200 dark:divide-gray-700' : 'space-y-3'}">
      ${displayItems.map((item: any) => `
        <div class="flex items-center justify-between py-3 ${item.onClick ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 px-4 -mx-4 rounded' : ''}">
          <div class="flex items-center gap-3">
            ${item.avatar ? `
              <img src="${item.avatar}" alt="${item.title}" class="w-10 h-10 rounded-full" />
            ` : item.icon ? `
              <div class="p-2 rounded-lg bg-gray-100 dark:bg-gray-700">
                ${item.icon}
              </div>
            ` : ''}
            <div>
              <div class="font-medium text-gray-900 dark:text-white">
                ${item.title}
              </div>
              ${item.subtitle ? `
                <div class="text-sm text-gray-600 dark:text-gray-400">
                  ${item.subtitle}
                </div>
              ` : ''}
            </div>
          </div>
          <div class="text-right">
            ${item.value !== undefined ? `
              <div class="font-semibold text-gray-900 dark:text-white">
                ${item.value}
              </div>
            ` : ''}
            ${item.badge ? `
              <span class="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                ${item.badge}
              </span>
            ` : ''}
            ${item.timestamp ? `
              <div class="text-xs text-gray-500">
                ${item.timestamp}
              </div>
            ` : ''}
          </div>
        </div>
      `).join('')}
      
      ${showMore && items.length > displayItems.length ? `
        <button class="w-full py-2 text-sm text-primary hover:text-primary/80 font-medium">
          ${showMore.text} (${items.length - displayItems.length} more)
        </button>
      ` : ''}
    </div>
  `;
}

/**
 * Generate progress widget
 */
function generateProgressWidget(progress: any, style: any, theme: any): string {
  const {
    items,
    style: progressStyle = 'bar',
    animated,
    showLabels
  } = progress;
  
  if (progressStyle === 'circular') {
    return `
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-6">
        ${items.map((item: any) => {
          const percentage = (item.value / item.max) * 100;
          const circumference = 2 * Math.PI * 45;
          const strokeDashoffset = circumference - (percentage / 100) * circumference;
          
          return `
            <div class="text-center">
              <div class="relative inline-flex">
                <svg class="w-24 h-24 transform -rotate-90">
                  <circle cx="50" cy="50" r="45" stroke="currentColor" stroke-width="10" fill="none" class="text-gray-200 dark:text-gray-700"/>
                  <circle cx="50" cy="50" r="45" stroke="currentColor" stroke-width="10" fill="none" 
                          class="text-primary transition-all duration-500"
                          style="stroke-dasharray: ${circumference}; stroke-dashoffset: ${strokeDashoffset}"/>
                </svg>
                <div class="absolute inset-0 flex items-center justify-center">
                  <span class="text-2xl font-bold">${Math.round(percentage)}%</span>
                </div>
              </div>
              ${showLabels !== false ? `
                <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">${item.label}</p>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
  
  // Default bar style
  return `
    <div class="space-y-4">
      ${items.map((item: any) => {
        const percentage = (item.value / item.max) * 100;
        
        return `
          <div>
            ${showLabels !== false ? `
              <div class="flex justify-between mb-1">
                <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  ${item.icon ? item.icon : ''}
                  ${item.label}
                </span>
                ${item.showPercentage !== false ? `
                  <span class="text-sm text-gray-600 dark:text-gray-400">
                    ${Math.round(percentage)}%
                  </span>
                ` : `
                  <span class="text-sm text-gray-600 dark:text-gray-400">
                    ${item.value} / ${item.max}
                  </span>
                `}
              </div>
            ` : ''}
            <div class="${progressBarStyles.default} h-2">
              <div class="h-full rounded-full transition-all duration-500 ${animated ? 'animate-pulse' : ''}"
                   style="width: ${percentage}%; background-color: ${item.color || 'rgb(99, 102, 241)'}"></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

/**
 * Generate activity widget
 */
function generateActivityWidget(activity: any, style: any, theme: any): string {
  const {
    items,
    style: activityStyle = 'feed',
    showTimestamps,
    groupByDate
  } = activity;
  
  const activityClass = activityStyles[activityStyle as keyof typeof activityStyles || 'feed'];
  
  return `
    <div class="${activityClass}">
      ${items.map((item: any, index: number) => `
        <div class="flex gap-3 ${activityStyle === 'timeline' ? 'relative' : ''}">
          ${activityStyle === 'timeline' ? `
            <div class="absolute left-8 w-4 h-4 bg-white dark:bg-gray-800 border-2 border-primary rounded-full -translate-x-1/2"></div>
          ` : ''}
          ${item.user?.avatar ? `
            <img src="${item.user.avatar}" alt="${item.user.name}" class="w-8 h-8 rounded-full flex-shrink-0" />
          ` : item.icon ? `
            <div class="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
              ${item.icon}
            </div>
          ` : ''}
          <div class="flex-1 ${activityStyle === 'timeline' ? 'ml-8' : ''}">
            <p class="text-sm text-gray-900 dark:text-white">
              ${item.user?.name ? `<span class="font-medium">${item.user.name}</span>` : ''}
              ${item.action}
              ${item.target ? `<span class="font-medium">${item.target}</span>` : ''}
            </p>
            ${showTimestamps !== false ? `
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                ${new Date(item.timestamp).toLocaleString()}
              </p>
            ` : ''}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Generate single widget
 */
function generateWidget(widget: DashboardWidget, theme: any): string {
  const {
    id,
    type,
    title,
    subtitle,
    size = 'medium',
    loading,
    error,
    actions,
    style = {}
  } = widget;
  
  // Grid span classes based on size
  const sizeClasses = {
    small: 'col-span-12 sm:col-span-6 lg:col-span-3',
    medium: 'col-span-12 sm:col-span-6 lg:col-span-4',
    large: 'col-span-12 sm:col-span-12 lg:col-span-6',
    full: 'col-span-12'
  };
  const sizeClass = sizeClasses[size];
  
  // Widget content based on type
  let content = '';
  switch (type) {
    case 'metric':
      content = widget.metric ? generateMetricWidget(widget.metric, style.background) : '';
      break;
    case 'chart':
      content = widget.chart ? generateChartWidget(widget.chart, style.background, theme) : '';
      break;
    case 'table':
      content = widget.table ? generateTableWidget(widget.table, style.background, theme) : '';
      break;
    case 'list':
      content = widget.list ? generateListWidget(widget.list, style.background, theme) : '';
      break;
    case 'progress':
      content = widget.progress ? generateProgressWidget(widget.progress, style.background, theme) : '';
      break;
    case 'activity':
      content = widget.activity ? generateActivityWidget(widget.activity, style.background, theme) : '';
      break;
    case 'custom':
      content = widget.customContent || '';
      break;
  }
  
  // Don't wrap metric widgets in additional container
  if (type === 'metric') {
    return `<div class="${sizeClass}" data-widget-id="${id}">${content}</div>`;
  }
  
  return `
    <div class="${sizeClass}" data-widget-id="${id}">
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 h-full">
        ${title || subtitle || actions ? `
          <div class="flex items-start justify-between mb-4">
            <div>
              ${title ? `<h3 class="text-lg font-semibold text-gray-900 dark:text-white">${title}</h3>` : ''}
              ${subtitle ? `<p class="text-sm text-gray-600 dark:text-gray-400">${subtitle}</p>` : ''}
            </div>
            ${actions ? `
              <div class="flex gap-2">
                ${actions.map(action => `
                  <button class="p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                    ${action.icon || action.label}
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}
        
        ${loading ? `
          <div class="flex items-center justify-center h-48">
            <svg class="animate-spin h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        ` : error ? `
          <div class="text-center py-8">
            <p class="text-red-500">${error}</p>
          </div>
        ` : content}
      </div>
    </div>
  `;
}

/**
 * Generate filters section
 */
function generateFilters(filters: any, theme: any): string {
  if (!filters?.enabled) return '';
  
  const { dateRange, categories, comparison, custom } = filters;
  
  return `
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6">
      <div class="flex flex-wrap gap-4">
        ${dateRange?.enabled ? `
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Date Range:</label>
            <select class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month" selected>This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
              <option value="custom">Custom</option>
            </select>
          </div>
        ` : ''}
        
        ${categories?.enabled ? `
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Category:</label>
            <select class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">All Categories</option>
              ${categories.options.map((opt: any) => `
                <option value="${opt.value}">${opt.label}</option>
              `).join('')}
            </select>
          </div>
        ` : ''}
        
        ${comparison?.enabled ? `
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Compare:</label>
            <select class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              ${comparison.options.map((opt: any) => `
                <option value="${opt.value}">${opt.label}</option>
              `).join('')}
            </select>
          </div>
        ` : ''}
        
        ${custom?.map((filter: any) => `
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300">${filter.label}:</label>
            ${filter.type === 'select' ? `
              <select class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                ${filter.options?.map((opt: any) => `
                  <option value="${opt.value}">${opt.label}</option>
                `).join('')}
              </select>
            ` : filter.type === 'text' ? `
              <input type="text" placeholder="${filter.placeholder || ''}" class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
            ` : ''}
          </div>
        `).join('') || ''}
      </div>
    </div>
  `;
}

/**
 * Generate HTML template for Statistics Dashboard component
 */
export const statisticsDashboardTemplate = (props: StatisticsDashboardProps): string => {
  const {
    title,
    subtitle,
    description,
    widgets,
    layout = { type: 'grid', columns: 12, gap: 'lg' },
    theme = { colorScheme: 'light' },
    filters,
    showHeader = true,
    showFilters = true,
    showRefresh = true,
    showExport = true,
    showFullscreen = false,
    loading = false,
    error,
    emptyState,
    containerClassName = '',
    dashboardId = 'statistics-dashboard',
    className = ''
  } = props;
  
  // Gap classes
  const gapClasses = {
    none: 'gap-0',
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-10'
  };
  const gapClass = gapClasses[layout.gap || 'lg'];
  
  // Build container classes
  const containerClasses = [
    theme.colorScheme === 'dark' ? 'bg-gray-900' : 'bg-gray-50',
    'min-h-screen',
    'p-4 sm:p-6 lg:p-8',
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Check if dashboard is empty
  if (!loading && (!widgets || widgets.length === 0) && emptyState) {
    return `
      <div id="${dashboardId}" class="${containerClasses}">
        <div class="max-w-7xl mx-auto">
          <div class="text-center py-16">
            ${emptyState.icon ? `
              <div class="text-6xl mb-4">${emptyState.icon}</div>
            ` : ''}
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              ${emptyState.title || 'No data available'}
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6">
              ${emptyState.description || 'There is no data to display at the moment.'}
            </p>
            ${emptyState.action ? `
              <button class="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                ${emptyState.action.text}
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }
  
  return `
    <!-- Statistics Dashboard -->
    <div id="${dashboardId}"
         class="${containerClasses}"
         data-nexite-component="statistics-dashboard"
         data-nexite-layout="${layout.type}"
         data-nexite-version="1.0.0"
         role="region"
         aria-label="Statistics Dashboard">
      
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        ${showHeader && (title || subtitle || description || showRefresh || showExport) ? `
          <div class="mb-6">
            <div class="flex items-start justify-between">
              <div>
                ${title ? `
                  <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    ${title}
                  </h1>
                ` : ''}
                ${subtitle ? `
                  <p class="text-lg text-gray-700 dark:text-gray-300">
                    ${subtitle}
                  </p>
                ` : ''}
                ${description ? `
                  <p class="text-gray-600 dark:text-gray-400 mt-1">
                    ${description}
                  </p>
                ` : ''}
              </div>
              
              <div class="flex gap-2">
                ${showRefresh ? `
                  <button class="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                    </svg>
                  </button>
                ` : ''}
                ${showExport ? `
                  <button class="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                    </svg>
                  </button>
                ` : ''}
                ${showFullscreen ? `
                  <button class="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>
                    </svg>
                  </button>
                ` : ''}
              </div>
            </div>
          </div>
        ` : ''}
        
        <!-- Filters -->
        ${showFilters && filters ? generateFilters(filters, theme) : ''}
        
        <!-- Loading State -->
        ${loading ? `
          <div class="flex items-center justify-center h-64">
            <div class="text-center">
              <svg class="animate-spin h-12 w-12 text-primary mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p class="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
            </div>
          </div>
        ` : ''}
        
        <!-- Error State -->
        ${error ? `
          <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 text-center">
            <p class="text-red-600 dark:text-red-400">${error}</p>
          </div>
        ` : ''}
        
        <!-- Widgets Grid -->
        ${!loading && !error && widgets ? `
          <div class="${layout.type === 'grid' ? `grid grid-cols-${layout.columns}` : layout.type === 'flex' ? 'flex flex-wrap' : ''} ${gapClass}">
            ${widgets.map(widget => generateWidget(widget, theme)).join('')}
          </div>
        ` : ''}
      </div>
    </div>
    
    <!-- Styles -->
    <style>
      /* Responsive grid adjustments */
      @media (max-width: 640px) {
        .grid-cols-12 > * {
          grid-column: span 12;
        }
      }
      
      @media (min-width: 640px) and (max-width: 1024px) {
        .grid-cols-12 > .sm\\:col-span-6 {
          grid-column: span 6;
        }
      }
      
      /* Striped background pattern */
      .bg-stripes {
        background-image: linear-gradient(
          45deg,
          rgba(255, 255, 255, 0.15) 25%,
          transparent 25%,
          transparent 50%,
          rgba(255, 255, 255, 0.15) 50%,
          rgba(255, 255, 255, 0.15) 75%,
          transparent 75%,
          transparent
        );
        background-size: 1rem 1rem;
      }
      
      @keyframes slide {
        0% { background-position: 0 0; }
        100% { background-position: 1rem 1rem; }
      }
      
      .animate-slide {
        animation: slide 1s linear infinite;
      }
      
      /* Chart placeholder animation */
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        [data-nexite-component="statistics-dashboard"] {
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
        const dashboard = document.getElementById('${dashboardId}');
        
        // Refresh button
        const refreshBtn = dashboard.querySelector('[data-refresh]');
        if (refreshBtn) {
          refreshBtn.addEventListener('click', () => {
            console.log('Refresh dashboard');
            // Add rotation animation
            refreshBtn.querySelector('svg').classList.add('animate-spin');
            setTimeout(() => {
              refreshBtn.querySelector('svg').classList.remove('animate-spin');
            }, 1000);
          });
        }
        
        // Export button
        const exportBtn = dashboard.querySelector('[data-export]');
        if (exportBtn) {
          exportBtn.addEventListener('click', () => {
            console.log('Export dashboard');
          });
        }
        
        // Fullscreen button
        const fullscreenBtn = dashboard.querySelector('[data-fullscreen]');
        if (fullscreenBtn) {
          fullscreenBtn.addEventListener('click', () => {
            if (!document.fullscreenElement) {
              dashboard.requestFullscreen();
            } else {
              document.exitFullscreen();
            }
          });
        }
        
        // Filter handlers
        dashboard.querySelectorAll('select').forEach(select => {
          select.addEventListener('change', (e) => {
            console.log('Filter changed:', e.target.value);
          });
        });
        
        // Auto-refresh
        ${props.autoRefresh ? `
          setInterval(() => {
            console.log('Auto-refresh dashboard');
          }, ${props.autoRefresh});
        ` : ''}
        
        // Widget click handlers
        dashboard.querySelectorAll('[data-widget-id]').forEach(widget => {
          const metric = widget.querySelector('.group');
          if (metric) {
            metric.addEventListener('click', () => {
              console.log('Widget clicked:', widget.dataset.widgetId);
            });
          }
        });
      })();
    </script>
  `.trim();
};