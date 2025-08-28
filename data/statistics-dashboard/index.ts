/**
 * @component Statistics Dashboard
 * @description Comprehensive data visualization dashboard with metrics, charts, and analytics
 * @category data
 * @usage dashboard, analytics, metrics, statistics, data-visualization, charts
 * @style default, minimal, card, glass, dark, flat
 * @responsive mobile-first design, responsive grid, adaptive layouts
 * @dependencies tailwindcss, charts, metrics, tables, progress
 * @keywords dashboard, statistics, analytics, metrics, charts, data, visualization, kpi
 * @difficulty advanced
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { statisticsDashboardTemplate } from './template';
import { StatisticsDashboardProps } from './types';
import { statisticsDashboardVariants } from './variants';

export const statisticsDashboardComponent: NexiteComponent<StatisticsDashboardProps> = {
  // Basic Information
  id: 'nx-data-statistics-dashboard',
  label: 'Statistics Dashboard',
  category: 'data',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <line x1="9" y1="3" x2="9" y2="21"/>
    <line x1="3" y1="9" x2="21" y2="9"/>
    <line x1="3" y1="15" x2="21" y2="15"/>
  </svg>`,
  description: 'Data visualization dashboard with charts and metrics',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive statistics dashboard component featuring multiple widget types (metrics, charts, tables, lists, progress bars, activity feeds), flexible grid layouts, real-time data updates, interactive charts (line, bar, pie, area, radar, gauge), customizable themes and color schemes, advanced filtering and date range selection, export functionality, responsive design, and auto-refresh capabilities. Perfect for analytics dashboards, admin panels, monitoring systems, and business intelligence applications.',
    
    keywords: [
      // Primary keywords
      'dashboard', 'statistics', 'analytics', 'metrics', 'data',
      'visualization', 'charts', 'graphs', 'kpi', 'reports',
      
      // Widget types
      'metric-cards', 'chart-widgets', 'tables', 'lists',
      'progress-bars', 'activity-feeds', 'gauges', 'indicators',
      
      // Chart types
      'line-chart', 'bar-chart', 'pie-chart', 'donut-chart',
      'area-chart', 'scatter-plot', 'radar-chart', 'heatmap',
      
      // Features
      'real-time', 'live-data', 'auto-refresh', 'filtering',
      'date-range', 'export', 'responsive', 'interactive',
      
      // Use cases
      'admin-panel', 'monitoring', 'reporting', 'business-intelligence',
      'performance', 'sales', 'marketing', 'operations',
      
      // Data types
      'revenue', 'users', 'traffic', 'conversion', 'engagement',
      'performance-metrics', 'system-health', 'uptime', 'errors'
    ],
    
    useCases: [
      'dashboard', 'analytics', 'monitoring', 'reporting',
      'admin-panel', 'business-intelligence', 'data-visualization',
      'metrics-display', 'performance-tracking', 'kpi-dashboard'
    ],
    
    styles: [
      'default', 'minimal', 'card', 'glass', 'dark',
      'flat', 'colorful', 'monochrome', 'neumorphic', 'modern'
    ],
    
    variants: [
      'analytics', 'sales', 'marketing', 'operations',
      'financial', 'e-commerce', 'saas', 'minimal', 'comprehensive'
    ],
    
    difficulty: 'advanced',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'I need a dashboard',
      'Create analytics dashboard',
      'Build statistics dashboard',
      'Make metrics dashboard',
      'Add data visualization',
      'Create admin dashboard',
      'Build monitoring dashboard',
      'Make KPI dashboard',
      'Add charts and metrics',
      'Create sales dashboard',
      'Build marketing dashboard',
      'Make operations dashboard',
      'Add real-time dashboard',
      'Create business intelligence dashboard'
    ],
    
    industries: [
      'technology', 'finance', 'e-commerce', 'saas',
      'marketing', 'healthcare', 'education', 'logistics',
      'manufacturing', 'retail', 'consulting', 'enterprise'
    ]
  },

  // Template & Rendering
  template: statisticsDashboardTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Dashboard',
    subtitle: 'Key metrics and insights',
    widgets: [
      {
        id: 'users',
        type: 'metric',
        size: 'small',
        metric: {
          id: 'users',
          label: 'Total Users',
          value: 1234,
          format: 'number',
          change: 12.5,
          changeType: 'increase',
          icon: '👥'
        }
      },
      {
        id: 'revenue',
        type: 'metric',
        size: 'small',
        metric: {
          id: 'revenue',
          label: 'Revenue',
          value: 54321,
          format: 'currency',
          currency: 'USD',
          change: 8.3,
          changeType: 'increase',
          icon: '💰'
        }
      },
      {
        id: 'conversion',
        type: 'metric',
        size: 'small',
        metric: {
          id: 'conversion',
          label: 'Conversion Rate',
          value: 0.0234,
          format: 'percentage',
          decimals: 2,
          change: -2.1,
          changeType: 'decrease',
          icon: '📈'
        }
      },
      {
        id: 'performance',
        type: 'metric',
        size: 'small',
        metric: {
          id: 'performance',
          label: 'Performance',
          value: 98.7,
          format: 'decimal',
          decimals: 1,
          unit: '%',
          icon: '⚡'
        }
      },
      {
        id: 'chart',
        type: 'chart',
        size: 'large',
        chart: {
          type: 'line',
          title: 'Trend Analysis',
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          series: [
            {
              name: 'Series 1',
              data: [30, 40, 35, 50, 49, 60]
            },
            {
              name: 'Series 2',
              data: [25, 35, 40, 45, 55, 65]
            }
          ],
          options: {
            showLegend: true,
            showGrid: true,
            animated: true
          }
        }
      },
      {
        id: 'distribution',
        type: 'chart',
        size: 'medium',
        chart: {
          type: 'pie',
          title: 'Distribution',
          labels: ['Category A', 'Category B', 'Category C'],
          series: [
            {
              name: 'Distribution',
              data: [45, 35, 20]
            }
          ],
          options: {
            showLegend: true,
            animated: true
          }
        }
      }
    ],
    layout: {
      type: 'grid',
      columns: 12,
      gap: 'lg',
      breakpoints: {
        mobile: 1,
        tablet: 6,
        desktop: 12
      }
    },
    theme: {
      colorScheme: 'light',
      primaryColor: '#6366f1',
      chartColors: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']
    },
    showHeader: true,
    showFilters: false,
    showRefresh: true,
    showExport: false
  },

  // Variants Configuration
  variants: statisticsDashboardVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    widgets: true,
    themes: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['widgets'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: '📊 Analytics Overview',
      subtitle: 'Real-time performance metrics and insights',
      description: 'Last updated: 5 minutes ago',
      widgets: [
        {
          id: 'total-revenue',
          type: 'metric',
          size: 'small',
          metric: {
            id: 'revenue',
            label: 'Total Revenue',
            value: 2456789,
            previousValue: 2123456,
            format: 'currency',
            currency: 'USD',
            change: 15.72,
            changeType: 'increase',
            progress: 82,
            target: 3000000,
            trend: [2000000, 2100000, 2200000, 2300000, 2400000, 2456789],
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>`,
            color: 'from-green-500 to-emerald-500',
            description: 'YTD revenue performance'
          }
        },
        {
          id: 'active-users',
          type: 'metric',
          size: 'small',
          metric: {
            id: 'users',
            label: 'Active Users',
            value: 45678,
            previousValue: 41234,
            format: 'number',
            change: 10.78,
            changeType: 'increase',
            trend: [38000, 39500, 41234, 43000, 44500, 45678],
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>`,
            color: 'from-blue-500 to-cyan-500'
          }
        },
        {
          id: 'conversion-rate',
          type: 'metric',
          size: 'small',
          metric: {
            id: 'conversion',
            label: 'Conversion Rate',
            value: 0.0432,
            previousValue: 0.0398,
            format: 'percentage',
            decimals: 2,
            change: 8.54,
            changeType: 'increase',
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
            </svg>`,
            color: 'from-purple-500 to-pink-500'
          }
        },
        {
          id: 'avg-session',
          type: 'metric',
          size: 'small',
          metric: {
            id: 'session',
            label: 'Avg Session Duration',
            value: 342,
            previousValue: 318,
            format: 'time',
            unit: 's',
            change: 7.55,
            changeType: 'increase',
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>`,
            color: 'from-orange-500 to-red-500'
          }
        },
        {
          id: 'traffic-overview',
          type: 'chart',
          size: 'large',
          chart: {
            type: 'area',
            title: '📈 Traffic Overview',
            subtitle: 'Daily visitors and page views',
            labels: Array.from({ length: 30 }, (_, i) => {
              const date = new Date();
              date.setDate(date.getDate() - (29 - i));
              return date.toLocaleDateString('en', { month: 'short', day: 'numeric' });
            }),
            series: [
              {
                name: 'Visitors',
                data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 3000) + 2000)
              },
              {
                name: 'Page Views',
                data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 10000) + 8000)
              }
            ],
            options: {
              showLegend: true,
              showGrid: true,
              showTooltip: true,
              smooth: true,
              animated: true
            },
            height: 400,
            colors: ['#6366f1', '#10b981']
          }
        },
        {
          id: 'traffic-sources',
          type: 'chart',
          size: 'medium',
          chart: {
            type: 'donut',
            title: '🔍 Traffic Sources',
            labels: ['Organic', 'Direct', 'Social', 'Referral', 'Paid'],
            series: [
              {
                name: 'Sources',
                data: [42, 28, 15, 10, 5]
              }
            ],
            options: {
              showLegend: true,
              showDataLabels: true,
              animated: true
            },
            height: 300,
            colors: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
          }
        },
        {
          id: 'top-pages',
          type: 'list',
          size: 'medium',
          title: '📄 Top Pages',
          subtitle: 'Most visited pages today',
          list: {
            items: [
              { id: '1', title: '/dashboard', subtitle: 'Admin Dashboard', value: '12,345 views', icon: '📊', badge: 'Trending' },
              { id: '2', title: '/products', subtitle: 'Product Catalog', value: '9,876 views', icon: '📦' },
              { id: '3', title: '/blog/article-1', subtitle: 'Latest Blog Post', value: '7,654 views', icon: '📝', badge: 'New' },
              { id: '4', title: '/pricing', subtitle: 'Pricing Page', value: '5,432 views', icon: '💰' },
              { id: '5', title: '/contact', subtitle: 'Contact Form', value: '3,210 views', icon: '📧' }
            ],
            style: 'detailed',
            dividers: true,
            maxItems: 5,
            showMore: {
              text: 'View all pages',
              onClick: () => console.log('View all')
            }
          }
        },
        {
          id: 'goal-progress',
          type: 'progress',
          size: 'medium',
          title: '🎯 Monthly Goals',
          progress: {
            items: [
              { label: 'Revenue Target', value: 2456789, max: 3000000, color: '#10b981', showPercentage: true },
              { label: 'New Users', value: 8500, max: 10000, color: '#6366f1', showPercentage: true },
              { label: 'Conversion Rate', value: 4.32, max: 5, color: '#f59e0b', showPercentage: true },
              { label: 'Support Tickets', value: 234, max: 500, color: '#ef4444', showPercentage: false }
            ],
            style: 'bar',
            animated: true,
            showLabels: true
          }
        },
        {
          id: 'recent-activity',
          type: 'activity',
          size: 'large',
          title: '⚡ Recent Activity',
          activity: {
            items: [
              {
                id: '1',
                user: { name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=1' },
                action: 'deployed new version to',
                target: 'production',
                timestamp: new Date(Date.now() - 15 * 60 * 1000),
                icon: '🚀',
                color: 'green'
              },
              {
                id: '2',
                user: { name: 'Mike Johnson', avatar: 'https://i.pravatar.cc/150?img=3' },
                action: 'updated dashboard for',
                target: 'Q4 metrics',
                timestamp: new Date(Date.now() - 45 * 60 * 1000),
                icon: '📊',
                color: 'blue'
              },
              {
                id: '3',
                user: { name: 'Emma Wilson', avatar: 'https://i.pravatar.cc/150?img=9' },
                action: 'resolved critical issue in',
                target: 'payment system',
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
                icon: '🔧',
                color: 'orange'
              },
              {
                id: '4',
                user: { name: 'System', avatar: '' },
                action: 'automated backup completed for',
                target: 'database',
                timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
                icon: '💾',
                color: 'gray'
              }
            ],
            style: 'timeline',
            showTimestamps: true
          }
        }
      ],
      layout: {
        type: 'grid',
        columns: 12,
        gap: 'lg',
        breakpoints: {
          mobile: 1,
          tablet: 6,
          desktop: 12
        }
      },
      theme: {
        colorScheme: 'light',
        primaryColor: '#6366f1',
        chartColors: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16']
      },
      filters: {
        enabled: true,
        dateRange: {
          enabled: true,
          defaultRange: 'month'
        },
        categories: {
          enabled: true,
          options: [
            { value: 'all', label: 'All Metrics' },
            { value: 'revenue', label: 'Revenue' },
            { value: 'traffic', label: 'Traffic' },
            { value: 'engagement', label: 'Engagement' }
          ]
        },
        comparison: {
          enabled: true,
          options: [
            { value: 'previous', label: 'vs Previous Period' },
            { value: 'year', label: 'vs Last Year' }
          ]
        }
      },
      showHeader: true,
      showFilters: true,
      showRefresh: true,
      showExport: true,
      showFullscreen: true,
      autoRefresh: 30000 // Refresh every 30 seconds
    },
    containerClasses: 'min-h-screen bg-gray-50',
    description: 'Comprehensive analytics dashboard with real-time metrics and visualizations'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['dashboard', 'statistics', 'analytics', 'metrics', 'charts', 'data', 'visualization']
};

export default statisticsDashboardComponent;

// Export types for external use
export type { 
  StatisticsDashboardProps, 
  DashboardWidget,
  StatisticMetric,
  ChartData,
  ChartSeries,
  TableData,
  ListData,
  ProgressData,
  ActivityData,
  DashboardLayout,
  DashboardTheme,
  DashboardFilters,
  WidgetStyle,
  WidgetAction
} from './types';
export { statisticsDashboardVariants } from './variants';
export { statisticsDashboardTemplate } from './template';