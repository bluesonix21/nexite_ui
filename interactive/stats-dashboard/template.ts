/**
 * @fileoverview Stats Dashboard template generator
 * Creates interactive statistics and metrics dashboard
 */

import { StatsDashboardProps, Statistic } from './types';
import { 
  layoutVariants, 
  styleVariants,
  valueDisplayVariants,
  colorThemes,
  trendIcons,
  spacingClasses,
  paddingPresets,
  maxWidthClasses,
  cardShadowClasses
} from './variants';

/**
 * Formats a value based on its type
 */
function formatValue(value: number | string, stat: Statistic): string {
  if (typeof value === 'string') return value;
  
  const decimals = stat.decimals || 0;
  
  switch (stat.format) {
    case 'currency':
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: stat.currency || 'USD',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }).format(value);
      
    case 'percentage':
      return `${value.toFixed(decimals)}%`;
      
    case 'duration':
      if (value < 60) return `${value}s`;
      if (value < 3600) return `${Math.floor(value / 60)}m ${value % 60}s`;
      return `${Math.floor(value / 3600)}h ${Math.floor((value % 3600) / 60)}m`;
      
    case 'bytes':
      const units = ['B', 'KB', 'MB', 'GB', 'TB'];
      let size = value;
      let unitIndex = 0;
      while (size >= 1024 && unitIndex < units.length - 1) {
        size /= 1024;
        unitIndex++;
      }
      return `${size.toFixed(decimals)} ${units[unitIndex]}`;
      
    case 'number':
    default:
      return value.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
  }
}

/**
 * Generates trend indicator
 */
function generateTrend(stat: Statistic, style: any): string {
  if (!stat.trend || !stat.change) return '';
  
  const trendClass = stat.trend === 'up' ? style.changePositive : 
                     stat.trend === 'down' ? style.changeNegative : 
                     style.changeNeutral;
  
  const changePrefix = stat.trend === 'up' ? '+' : stat.trend === 'down' ? '-' : '';
  const changeValue = Math.abs(stat.change);
  
  return `
    <div class="flex items-center gap-1 ${trendClass} ${style.change}">
      ${trendIcons[stat.trend]}
      <span>
        ${changePrefix}${changeValue.toFixed(1)}%
        ${stat.changePeriod ? ` ${stat.changePeriod}` : ''}
      </span>
    </div>
  `;
}

/**
 * Generates progress bar
 */
function generateProgress(stat: Statistic, style: any): string {
  if (typeof stat.progress !== 'number') return '';
  
  const progress = Math.min(100, Math.max(0, stat.progress));
  const colorTheme = colorThemes[stat.color || 'blue'];
  
  return `
    <div class="mt-3">
      <div class="flex justify-between text-sm mb-1">
        <span class="${style.label}">Progress</span>
        <span class="${style.value}">${progress.toFixed(0)}%</span>
      </div>
      <div class="${style.progress} w-full h-2 rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r ${colorTheme.gradient} transition-all duration-700 ease-out"
          style="width: ${progress}%"></div>
      </div>
      ${stat.target ? `
        <div class="text-xs ${style.label} mt-1">
          Target: ${formatValue(stat.target, stat)}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates mini chart (sparkline)
 */
function generateChart(stat: Statistic, style: any): string {
  if (!stat.chartData || stat.chartData.length === 0) return '';
  
  const chartType = stat.chartType || 'line';
  const maxValue = Math.max(...stat.chartData);
  const minValue = Math.min(...stat.chartData);
  const range = maxValue - minValue || 1;
  
  const points = stat.chartData.map((value, index) => {
    const x = (index / (stat.chartData!.length - 1)) * 100;
    const y = 100 - ((value - minValue) / range) * 100;
    return `${x},${y}`;
  }).join(' ');
  
  const colorTheme = colorThemes[stat.color || 'blue'];
  
  return `
    <div class="mt-4 h-16 relative">
      <svg class="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        ${chartType === 'area' ? `
          <defs>
            <linearGradient id="gradient-${stat.id}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:currentColor;stop-opacity:0.3"/>
              <stop offset="100%" style="stop-color:currentColor;stop-opacity:0"/>
            </linearGradient>
          </defs>
          <path d="M0,100 L${points} L100,100 Z" 
            fill="url(#gradient-${stat.id})" 
            class="${colorTheme.text}"/>
        ` : ''}
        
        ${chartType === 'line' || chartType === 'area' ? `
          <polyline points="${points}" 
            fill="none" 
            stroke="currentColor" 
            stroke-width="2" 
            class="${colorTheme.text}"/>
        ` : chartType === 'bar' ? `
          ${stat.chartData.map((value, index) => {
            const barWidth = 80 / stat.chartData!.length;
            const x = 10 + (index * barWidth);
            const height = ((value - minValue) / range) * 80;
            const y = 90 - height;
            return `<rect x="${x}" y="${y}" width="${barWidth * 0.8}" height="${height}" 
              class="${colorTheme.text}" fill="currentColor" opacity="0.7"/>`;
          }).join('')}
        ` : ''}
      </svg>
    </div>
  `;
}

/**
 * Generates gauge chart
 */
function generateGauge(stat: Statistic, style: any): string {
  if (typeof stat.progress !== 'number') return '';
  
  const progress = Math.min(100, Math.max(0, stat.progress));
  const angle = (progress / 100) * 180;
  const colorTheme = colorThemes[stat.color || 'blue'];
  
  return `
    <div class="relative w-24 h-12 mx-auto">
      <svg class="w-full h-full" viewBox="0 0 100 50">
        <!-- Background arc -->
        <path d="M 10 40 A 30 30 0 0 1 90 40" 
          stroke="currentColor" 
          stroke-width="8" 
          fill="none" 
          class="text-gray-200 dark:text-gray-700"/>
        
        <!-- Progress arc -->
        <path d="M 10 40 A 30 30 0 0 1 90 40" 
          stroke="currentColor" 
          stroke-width="8" 
          fill="none" 
          stroke-dasharray="${angle * 1.57} 157"
          class="${colorTheme.text}"/>
        
        <!-- Center text -->
        <text x="50" y="35" text-anchor="middle" class="text-xs font-bold ${style.value}">
          ${progress.toFixed(0)}%
        </text>
      </svg>
    </div>
  `;
}

/**
 * Generates stat card
 */
function generateStatCard(stat: Statistic, props: StatsDashboardProps, index: number): string {
  const layout = props.layout || 'cards';
  const style = props.style || 'modern';
  const valueDisplay = props.valueDisplay || 'simple';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const displayConfig = valueDisplayVariants[valueDisplay];
  
  const colorTheme = colorThemes[stat.color || 'blue'];
  const shadowClass = cardShadowClasses[props.cardShadow || 'md'];
  
  const isFeatured = stat.featured && layout === 'featured';
  const cardClass = isFeatured ? layoutConfig.featuredItem : layoutConfig.item;
  
  return `
    <div class="${cardClass} ${styleConfig.card} ${shadowClass} ${stat.className || ''} 
      ${props.enableAnimations ? 'transition-all duration-300 hover:scale-105' : ''}"
      data-stat="${stat.id}"
      data-category="${stat.category || ''}"
      data-index="${index}"
      ${stat.onClick ? 'role="button" tabindex="0"' : ''}>
      
      <div class="${layoutConfig.header}">
        <div class="flex items-center gap-3">
          ${props.showIcons && stat.icon ? `
            <div class="${styleConfig.icon} ${isFeatured ? 'text-white' : ''}">
              ${stat.icon}
            </div>
          ` : ''}
          
          <div class="flex-grow">
            <h3 class="${styleConfig.label} ${isFeatured ? 'text-white/90' : ''} 
              ${props.textAlign === 'center' ? 'text-center' : props.textAlign === 'right' ? 'text-right' : ''}">
              ${stat.label}
            </h3>
            
            ${stat.description ? `
              <p class="text-xs ${isFeatured ? 'text-white/70' : 'text-gray-500 dark:text-gray-400'} mt-1">
                ${stat.description}
              </p>
            ` : ''}
          </div>
          
          ${stat.category ? `
            <span class="text-xs px-2 py-1 rounded-full ${colorTheme.light} ${isFeatured ? 'text-white bg-white/20' : ''}">
              ${stat.category}
            </span>
          ` : ''}
        </div>
      </div>
      
      <div class="${displayConfig.wrapper}">
        <div class="${layoutConfig.value} ${styleConfig.value} ${isFeatured ? 'text-white' : ''} 
          ${props.textAlign === 'center' ? 'text-center' : props.textAlign === 'right' ? 'text-right' : ''}"
          ${stat.animated ? `data-counter="${stat.value}" data-duration="${stat.animationDuration || 1000}"` : ''}>
          ${stat.unitPosition === 'before' && stat.unit ? `<span class="text-base font-normal">${stat.unit}</span> ` : ''}
          <span class="stat-value">${formatValue(stat.value, stat)}</span>
          ${stat.unitPosition !== 'before' && stat.unit ? ` <span class="text-base font-normal">${stat.unit}</span>` : ''}
        </div>
        
        ${props.showChanges && (stat.trend || stat.change) ? `
          <div class="${layoutConfig.change} ${displayConfig.comparison} ${isFeatured ? 'text-white/90' : ''}">
            ${generateTrend(stat, { ...styleConfig, changePositive: isFeatured ? 'text-green-300' : styleConfig.changePositive, changeNegative: isFeatured ? 'text-red-300' : styleConfig.changeNegative })}
          </div>
        ` : ''}
        
        ${props.showProgress && stat.progress !== undefined ? `
          <div class="${displayConfig.progress}">
            ${valueDisplay === 'gauge' ? 
              generateGauge(stat, styleConfig) : 
              generateProgress(stat, { ...styleConfig, label: isFeatured ? 'text-white/70' : styleConfig.label, value: isFeatured ? 'text-white' : styleConfig.value })}
          </div>
        ` : ''}
        
        ${props.showCharts && stat.chartData ? `
          <div class="${layoutConfig.chart} ${displayConfig.chart} ${isFeatured ? 'text-white/80' : styleConfig.chart}">
            ${generateChart(stat, styleConfig)}
          </div>
        ` : ''}
        
        ${stat.target && !props.showProgress ? `
          <div class="text-xs ${isFeatured ? 'text-white/70' : styleConfig.label} mt-2">
            Target: ${formatValue(stat.target, stat)}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generates dashboard controls
 */
function generateControls(props: StatsDashboardProps): string {
  if (!props.filterable && !props.searchable && !props.showRefresh && !props.showPeriodSelector) {
    return '';
  }
  
  return `
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <div class="flex flex-wrap items-center gap-4">
        ${props.searchable ? `
          <div class="relative">
            <input type="text" 
              class="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 w-64"
              placeholder="${props.searchPlaceholder || 'Search stats...'}"
              data-stats-search>
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" 
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>
        ` : ''}
        
        ${props.filterable && props.filters ? `
          ${props.filters.map(filter => `
            <select class="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
              data-filter="${filter.key}">
              ${filter.options.map(option => `
                <option value="${option.value}" ${option.value === filter.defaultValue ? 'selected' : ''}>
                  ${option.label}
                </option>
              `).join('')}
            </select>
          `).join('')}
        ` : ''}
      </div>
      
      <div class="flex items-center gap-3">
        ${props.showPeriodSelector && props.periodOptions ? `
          <select class="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
            data-period-selector>
            ${props.periodOptions.map(period => `
              <option value="${period}" ${period === props.defaultPeriod ? 'selected' : ''}>
                ${period}
              </option>
            `).join('')}
          </select>
        ` : ''}
        
        ${props.showRefresh ? `
          <button class="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            data-refresh-stats title="Refresh">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
            </svg>
          </button>
        ` : ''}
        
        ${props.exportable ? `
          <div class="relative">
            <button class="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              data-export-toggle>
              Export
              <svg class="inline-block w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <div class="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 hidden" 
              data-export-menu>
              ${props.exportFormats?.map(format => `
                <button class="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                  data-export-format="${format}">
                  Export as ${format.toUpperCase()}
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generates JavaScript for interactions
 */
function generateScript(props: StatsDashboardProps): string {
  return `
    <script>
      (function() {
        const dashboard = document.querySelector('[data-stats-dashboard]');
        const stats = dashboard.querySelectorAll('[data-stat]');
        
        ${props.enableAnimations ? `
          // Animate counters
          function animateCounter(element, target, duration = 1000) {
            const start = 0;
            const increment = target / (duration / 16);
            let current = start;
            
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              element.textContent = Math.floor(current).toLocaleString();
            }, 16);
          }
          
          // Initialize counter animations
          const counters = dashboard.querySelectorAll('[data-counter]');
          counters.forEach(counter => {
            const target = parseFloat(counter.dataset.counter);
            const duration = parseInt(counter.dataset.duration) || 1000;
            const valueElement = counter.querySelector('.stat-value');
            
            if (valueElement && !isNaN(target)) {
              animateCounter(valueElement, target, duration);
            }
          });
        ` : ''}
        
        ${props.searchable ? `
          // Search functionality
          const searchInput = dashboard.querySelector('[data-stats-search]');
          searchInput?.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            
            stats.forEach(stat => {
              const label = stat.querySelector('h3')?.textContent.toLowerCase() || '';
              const category = stat.dataset.category?.toLowerCase() || '';
              
              if (label.includes(query) || category.includes(query)) {
                stat.style.display = '';
              } else {
                stat.style.display = 'none';
              }
            });
            
            ${props.onFilterChange ? `
              if (window.${props.onFilterChange}) {
                window.${props.onFilterChange}('search', query);
              }
            ` : ''}
          });
        ` : ''}
        
        ${props.filterable ? `
          // Filter functionality
          const filterSelects = dashboard.querySelectorAll('[data-filter]');
          filterSelects.forEach(select => {
            select.addEventListener('change', (e) => {
              const filterKey = select.dataset.filter;
              const filterValue = e.target.value;
              
              stats.forEach(stat => {
                if (filterValue === 'all' || stat.dataset.category === filterValue) {
                  stat.style.display = '';
                } else {
                  stat.style.display = 'none';
                }
              });
              
              ${props.onFilterChange ? `
                if (window.${props.onFilterChange}) {
                  window.${props.onFilterChange}(filterKey, filterValue);
                }
              ` : ''}
            });
          });
        ` : ''}
        
        ${props.showPeriodSelector ? `
          // Period selector
          const periodSelector = dashboard.querySelector('[data-period-selector]');
          periodSelector?.addEventListener('change', (e) => {
            const period = e.target.value;
            
            ${props.onPeriodChange ? `
              if (window.${props.onPeriodChange}) {
                window.${props.onPeriodChange}(period);
              }
            ` : ''}
          });
        ` : ''}
        
        ${props.showRefresh ? `
          // Refresh button
          const refreshBtn = dashboard.querySelector('[data-refresh-stats]');
          refreshBtn?.addEventListener('click', () => {
            refreshBtn.classList.add('animate-spin');
            
            setTimeout(() => {
              refreshBtn.classList.remove('animate-spin');
            }, 1000);
            
            ${props.onRefresh ? `
              if (window.${props.onRefresh}) {
                window.${props.onRefresh}();
              }
            ` : ''}
          });
        ` : ''}
        
        // Stat card clicks
        stats.forEach(stat => {
          const onClick = stat.dataset.onclick;
          if (onClick) {
            stat.addEventListener('click', () => {
              const statId = stat.dataset.stat;
              
              ${props.onStatClick ? `
                if (window.${props.onStatClick}) {
                  window.${props.onStatClick}(statId);
                }
              ` : ''}
            });
            
            stat.addEventListener('keydown', (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                stat.click();
              }
            });
          }
        });
        
        ${props.exportable ? `
          // Export functionality
          const exportToggle = dashboard.querySelector('[data-export-toggle]');
          const exportMenu = dashboard.querySelector('[data-export-menu]');
          
          exportToggle?.addEventListener('click', () => {
            exportMenu?.classList.toggle('hidden');
          });
          
          dashboard.querySelectorAll('[data-export-format]').forEach(button => {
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
        
        ${props.realtime && props.updateInterval ? `
          // Real-time updates
          setInterval(() => {
            ${props.onRefresh ? `
              if (window.${props.onRefresh}) {
                window.${props.onRefresh}();
              }
            ` : ''}
          }, ${props.updateInterval});
        ` : ''}
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function statsDashboardTemplate(props: StatsDashboardProps): string {
  const layout = props.layout || 'cards';
  const style = props.style || 'modern';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'xl';
  const spacing = props.spacing || 'normal';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  const spacingClass = spacingClasses[spacing];
  
  const backgroundStyles = props.background ? {
    'color': `background-color: ${props.background.value}`,
    'gradient': `background: ${props.background.value}`,
    'pattern': `background-image: url('${props.background.value}')`,
    'image': `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`
  }[props.background.type] : '';
  
  // Grid columns
  const columns = props.columns || { mobile: 1, tablet: 2, desktop: 3 };
  const gridCols = layout === 'rows' || layout === 'columns' ? '' : 
                   layout === 'masonry' ? '' :
                   layout === 'featured' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
                   `grid-cols-${columns.mobile} md:grid-cols-${columns.tablet} lg:grid-cols-${columns.desktop}`;
  
  return `
    <section id="${props.sectionId || 'stats'}" 
      class="${paddingClass} ${styleConfig.container} ${props.containerClassName || ''}"
      style="${backgroundStyles}"
      data-stats-dashboard>
      
      <div class="${maxWidthClass} mx-auto">
        ${props.title || props.subtitle || props.description ? `
          <div class="text-center mb-12">
            ${props.subtitle ? `
              <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                ${props.subtitle}
              </p>
            ` : ''}
            ${props.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                ${props.title}
              </h2>
            ` : ''}
            ${props.description ? `
              <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                ${props.description}
              </p>
            ` : ''}
          </div>
        ` : ''}
        
        ${generateControls(props)}
        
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
            ${props.showRefresh ? `
              <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                data-refresh-stats>
                Try Again
              </button>
            ` : ''}
          </div>
        ` : props.stats.length === 0 ? `
          <div class="text-center py-12 text-gray-500 dark:text-gray-400">
            ${props.emptyMessage || 'No statistics available'}
          </div>
        ` : `
          <div class="${layoutConfig.container} ${gridCols} ${spacingClass} ${props.gridClassName || ''}">
            ${props.stats.map((stat, index) => 
              generateStatCard(stat, props, index)
            ).join('')}
          </div>
        `}
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      @keyframes stat-fade-in {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      ${props.staggerAnimation ? `
        [data-stat] {
          animation: stat-fade-in 0.6s ease-out forwards;
        }
        
        ${props.stats.map((_, index) => `
          [data-stat][data-index="${index}"] {
            animation-delay: ${index * 100}ms;
          }
        `).join('')}
      ` : ''}
      
      ${props.enableAnimations ? `
        [data-stat] {
          transition: all 0.3s ease;
        }
        
        [data-stat]:hover {
          transform: translateY(-2px);
        }
      ` : ''}
    </style>
  `;
}