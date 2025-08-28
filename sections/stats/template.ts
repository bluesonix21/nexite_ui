/**
 * @fileoverview Stats component template
 * HTML generation functions for statistics, counters, progress bars, and achievements
 */

import { StatsProps, StatItem, Achievement, ChartData } from './types';
import { statsVariants, gridConfigurations, iconStyles, progressStyles, trendStyles } from './variants';

/**
 * Generate individual stat item HTML
 */
function generateStatItem(stat: StatItem, style: any, showIcons: boolean, showTrends: boolean, showProgress: boolean, animated: boolean): string {
  const iconHtml = stat.icon && showIcons ? `
    <div class="${style.icon}">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        ${getIconPath(stat.icon)}
      </svg>
    </div>
  ` : '';

  const trendHtml = stat.trend && showTrends ? `
    <div class="${style.trend} ${trendStyles[stat.trend.direction]} px-2 py-1 rounded-full">
      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        ${getTrendIcon(stat.trend.direction)}
      </svg>
      <span>${stat.trend.value || ''} ${stat.trend.description || ''}</span>
    </div>
  ` : '';

  const progressHtml = stat.progress !== undefined && showProgress ? `
    <div class="${style.progress} mt-3">
      <div class="bg-primary h-full rounded-full transition-all duration-1000 ease-out" style="width: ${stat.progress}%"></div>
    </div>
    <div class="text-xs text-muted-foreground mt-1">${stat.progress}% Complete</div>
  ` : '';

  const formattedValue = formatStatValue(stat);
  const animationClass = animated ? 'data-animate-counter' : '';

  return `
    <div class="${style.item} ${stat.className || ''}" ${stat.id ? `id="stat-${stat.id}"` : ''}>
      ${iconHtml}
      <div class="${style.value} ${animationClass}" data-value="${stat.value}">
        ${formattedValue}
      </div>
      <div class="${style.label}">${stat.label}</div>
      ${stat.description ? `<div class="${style.description}">${stat.description}</div>` : ''}
      ${trendHtml}
      ${progressHtml}
      ${stat.context?.period ? `<div class="text-xs text-muted-foreground mt-2">${stat.context.period}</div>` : ''}
    </div>
  `;
}

/**
 * Generate achievement item HTML
 */
function generateAchievementItem(achievement: Achievement): string {
  const imageHtml = achievement.image ? `
    <img src="${achievement.image}" alt="${achievement.title}" class="w-16 h-16 mx-auto mb-4 rounded-full object-cover">
  ` : achievement.icon ? `
    <div class="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
      <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        ${getIconPath(achievement.icon)}
      </svg>
    </div>
  ` : '';

  const dateHtml = achievement.date ? `
    <div class="text-xs text-muted-foreground">${achievement.date}</div>
  ` : '';

  const issuerHtml = achievement.issuer ? `
    <div class="text-xs text-muted-foreground">by ${achievement.issuer}</div>
  ` : '';

  const metricsHtml = achievement.metrics ? `
    <div class="mt-2 space-y-1">
      ${achievement.metrics.score ? `<div class="text-xs text-muted-foreground">Score: ${achievement.metrics.score}</div>` : ''}
      ${achievement.metrics.rank ? `<div class="text-xs text-muted-foreground">Rank: #${achievement.metrics.rank}</div>` : ''}
    </div>
  ` : '';

  return `
    <div class="text-center p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-all duration-300">
      ${imageHtml}
      <h3 class="text-lg font-semibold text-foreground mb-2">${achievement.title}</h3>
      ${achievement.description ? `<p class="text-sm text-muted-foreground mb-2">${achievement.description}</p>` : ''}
      ${dateHtml}
      ${issuerHtml}
      ${metricsHtml}
      ${achievement.verificationUrl ? `
        <a href="${achievement.verificationUrl}" class="inline-flex items-center text-sm text-primary hover:text-primary/80 mt-2" target="_blank" rel="noopener noreferrer">
          Verify
          <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
          </svg>
        </a>
      ` : ''}
    </div>
  `;
}

/**
 * Generate chart container HTML
 */
function generateChartContainer(chart: ChartData): string {
  return `
    <div class="bg-card rounded-xl border border-border p-6">
      <h3 class="text-lg font-semibold text-foreground mb-4">${chart.title}</h3>
      ${chart.description ? `<p class="text-sm text-muted-foreground mb-4">${chart.description}</p>` : ''}
      <div class="relative w-full h-64 md:h-80">
        <canvas id="chart-${chart.id}" class="w-full h-full"></canvas>
      </div>
      ${chart.source ? `<p class="text-xs text-muted-foreground mt-2">Source: ${chart.source}</p>` : ''}
    </div>
  `;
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
 * Generate loading skeleton HTML
 */
function generateLoadingSkeleton(count: number): string {
  const skeletonItems = Array.from({ length: count }, (_, i) => `
    <div class="text-center p-6 rounded-xl bg-card border border-border">
      <div class="animate-pulse bg-gray-200 w-12 h-12 rounded-full mx-auto mb-4"></div>
      <div class="animate-pulse bg-gray-200 h-12 w-24 rounded mx-auto mb-2"></div>
      <div class="animate-pulse bg-gray-200 h-6 w-32 rounded mx-auto mb-1"></div>
      <div class="animate-pulse bg-gray-200 h-4 w-40 rounded mx-auto"></div>
    </div>
  `).join('');

  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      ${skeletonItems}
    </div>
  `;
}

/**
 * Format stat value with prefix, suffix, and formatting options
 */
function formatStatValue(stat: StatItem): string {
  let value = stat.value.toString();
  
  // Apply formatting if specified
  if (stat.formatting) {
    if (typeof stat.value === 'number') {
      const options: Intl.NumberFormatOptions = {
        minimumFractionDigits: stat.formatting.decimals || 0,
        maximumFractionDigits: stat.formatting.decimals || 0
      };
      
      if (stat.formatting.currency) {
        options.style = 'currency';
        options.currency = stat.formatting.currency;
      }
      
      if (stat.formatting.abbreviate && stat.value >= 1000) {
        const suffixes = ['', 'K', 'M', 'B', 'T'];
        const tier = Math.log10(Math.abs(stat.value)) / 3 | 0;
        const suffix = suffixes[tier];
        const scale = Math.pow(10, tier * 3);
        const scaled = stat.value / scale;
        value = scaled.toFixed(stat.formatting.decimals || 1) + suffix;
      } else {
        value = new Intl.NumberFormat(stat.formatting.locale || 'en-US', options).format(stat.value);
      }
    }
  }
  
  return `${stat.prefix || ''}${value}${stat.suffix || ''}`;
}

/**
 * Get icon SVG path based on icon name
 */
function getIconPath(iconName: string): string {
  const icons: Record<string, string> = {
    'trending-up': '<polyline points="22,7 13.5,15.5 8.5,10.5 2,17"></polyline><polyline points="16,7 22,7 22,13"></polyline>',
    'trending-down': '<polyline points="22,17 13.5,8.5 8.5,13.5 2,7"></polyline><polyline points="16,17 22,17 22,11"></polyline>',
    'users': '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="m22 21-3-3m0 0-3-3m3 3 3-3m-3 3-3 3"></path>',
    'star': '<polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"></polygon>',
    'award': '<circle cx="12" cy="8" r="7"></circle><polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88"></polyline>',
    'target': '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>',
    'dollar-sign': '<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>',
    'clock': '<circle cx="12" cy="12" r="10"></circle><polyline points="12,6 12,12 16,14"></polyline>',
    'heart': '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>',
    'globe': '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
    'bar-chart': '<line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line>',
    'pie-chart': '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path>',
    'activity': '<polyline points="22,12 18,12 15,21 9,3 6,12 2,12"></polyline>',
    'zap': '<polygon points="13,2 3,14 12,14 11,22 21,10 12,10"></polygon>',
    'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>'
  };
  
  return icons[iconName] || icons['star'];
}

/**
 * Get trend icon based on direction
 */
function getTrendIcon(direction: 'up' | 'down' | 'stable'): string {
  const icons = {
    up: '<polyline points="22,7 13.5,15.5 8.5,10.5 2,17"></polyline><polyline points="16,7 22,7 22,13"></polyline>',
    down: '<polyline points="22,17 13.5,8.5 8.5,13.5 2,7"></polyline><polyline points="16,17 22,17 22,11"></polyline>',
    stable: '<line x1="3" y1="12" x2="21" y2="12"></line>'
  };
  
  return icons[direction];
}

/**
 * Main template function
 */
export function statsTemplate(props: StatsProps): string {
  const {
    title,
    subtitle,
    description,
    stats = [],
    achievements = [],
    charts = [],
    variant = 'grid',
    style = 'modern',
    theme = 'light',
    columnsPerRow = 4,
    showIcons = true,
    showTrends = true,
    showProgress = true,
    showAchievements = true,
    showCharts = true,
    animated = true,
    loading = false,
    centered = true,
    maxWidth = 'xl',
    spacing = { section: 'normal', items: 'normal' },
    sectionId = 'stats',
    containerClassName = '',
    itemClassName = '',
    ariaLabel,
    ariaDescribedBy
  } = props;

  // Get variant configurations
  const layoutConfig = statsVariants.layout[variant];
  const styleConfig = statsVariants.style[style];
  const themeConfig = statsVariants.theme[theme];
  const spacingConfig = statsVariants.spacing[spacing.section || 'normal'];

  // Generate max width class
  const maxWidthClass = maxWidth === 'full' ? 'max-w-full' : `max-w-${maxWidth}`;

  // Generate grid class for columns
  const gridClass = gridConfigurations[columnsPerRow] || gridConfigurations[4];

  // Loading state
  if (loading) {
    return `
      <section id="${sectionId}" class="${layoutConfig.container} ${themeConfig.container} ${containerClassName}" 
               ${ariaLabel ? `aria-label="${ariaLabel}"` : ''} 
               ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}>
        <div class="${layoutConfig.layout.replace('max-w-7xl', maxWidthClass)}">
          ${generateHeader(title, subtitle, description, centered)}
          ${generateLoadingSkeleton(columnsPerRow)}
        </div>
      </section>
    `;
  }

  // Generate stats HTML
  const statsHtml = stats.length > 0 ? `
    <div class="${layoutConfig.grid.replace('grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4', `grid ${gridClass}`)} ${spacingConfig.items}">
      ${stats.map(stat => generateStatItem(stat, styleConfig, showIcons, showTrends, showProgress, animated)).join('')}
    </div>
  ` : '';

  // Generate achievements HTML
  const achievementsHtml = achievements.length > 0 && showAchievements ? `
    <div class="mt-16">
      <h3 class="text-2xl font-bold text-foreground text-center mb-8">Achievements</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        ${achievements.map(achievement => generateAchievementItem(achievement)).join('')}
      </div>
    </div>
  ` : '';

  // Generate charts HTML
  const chartsHtml = charts.length > 0 && showCharts ? `
    <div class="mt-16">
      <h3 class="text-2xl font-bold text-foreground text-center mb-8">Analytics</h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        ${charts.map(chart => generateChartContainer(chart)).join('')}
      </div>
    </div>
  ` : '';

  // Animation script for counter animation
  const animationScript = animated ? `
    <script>
      document.addEventListener('DOMContentLoaded', function() {
        const counters = document.querySelectorAll('[data-animate-counter]');
        
        function animateCounter(element) {
          const target = parseInt(element.dataset.value) || 0;
          const duration = 2000; // 2 seconds
          const step = target / (duration / 16); // 60 FPS
          let current = 0;
          
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString();
          }, 16);
        }
        
        // Intersection Observer for triggering animations when in view
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => observer.observe(counter));
      });
    </script>
  ` : '';

  return `
    <section id="${sectionId}" class="${layoutConfig.container} ${themeConfig.container} ${containerClassName}" 
             ${ariaLabel ? `aria-label="${ariaLabel}"` : ''} 
             ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}>
      <div class="${layoutConfig.layout.replace('max-w-7xl', maxWidthClass)}">
        ${generateHeader(title, subtitle, description, centered)}
        ${statsHtml}
        ${achievementsHtml}
        ${chartsHtml}
      </div>
    </section>
    ${animationScript}
  `;
}