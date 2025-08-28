/**
 * @component Stats Dashboard
 * @description Interactive statistics and metrics dashboard
 * @category interactive
 * @usage statistics, metrics, dashboard, analytics, kpi, charts
 * @style modern, minimal, bordered, shadowed, gradient, glassmorphic, neon, flat
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for interactions
 * @keywords stats, dashboard, metrics, analytics, kpi, charts, statistics
 * @difficulty intermediate
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { statsDashboardTemplate } from './template';
import { StatsDashboardProps } from './types';
import { statsDashboardVariants } from './variants';

export const statsDashboardComponent: NexiteComponent<StatsDashboardProps> = {
  // Basic Information
  id: 'nx-interactive-stats-dashboard',
  label: 'Stats Dashboard',
  category: 'interactive',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 3v18h18"/>
    <path d="M18 17V9"/>
    <path d="M13 17V5"/>
    <path d="M8 17v-3"/>
  </svg>`,
  description: 'Interactive statistics and metrics dashboard',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive statistics dashboard component for displaying KPIs, metrics, and analytics data. Features multiple layouts including grid, cards, rows, and masonry. Includes interactive charts, progress bars, trend indicators, filtering, search, and real-time updates. Perfect for admin panels, analytics dashboards, and business intelligence displays.',
    keywords: [
      // Primary keywords
      'stats', 'dashboard', 'metrics', 'analytics', 'kpi', 'statistics',
      'charts', 'graphs', 'data-visualization', 'business-intelligence',
      
      // Feature keywords
      'stats-dashboard', 'metrics-dashboard', 'analytics-dashboard', 'kpi-dashboard',
      'statistics-board', 'data-dashboard', 'business-dashboard', 'admin-dashboard',
      'performance-metrics', 'key-metrics', 'dashboard-widgets', 'stat-cards',
      
      // Chart keywords
      'sparkline', 'mini-charts', 'progress-bars', 'gauges', 'trend-indicators',
      'comparison-charts', 'data-charts', 'metric-charts', 'stat-graphs',
      
      // Layout keywords
      'grid-dashboard', 'card-dashboard', 'masonry-dashboard', 'compact-dashboard',
      'detailed-dashboard', 'featured-metrics', 'row-layout', 'column-layout',
      
      // Data keywords
      'revenue-metrics', 'sales-stats', 'user-analytics', 'growth-metrics',
      'performance-kpi', 'conversion-rates', 'engagement-stats', 'traffic-analytics',
      
      // Interactive keywords
      'filterable-dashboard', 'searchable-metrics', 'real-time-dashboard',
      'interactive-stats', 'drill-down-analytics', 'exportable-data',
      
      // Use case keywords
      'admin-panel', 'analytics-panel', 'business-metrics', 'saas-dashboard',
      'e-commerce-analytics', 'marketing-dashboard', 'financial-dashboard'
    ],
    
    useCases: [
      'dashboard', 'analytics', 'metrics', 'kpi', 'statistics',
      'admin-panel', 'business-intelligence', 'data-visualization',
      'performance-monitoring', 'reporting-dashboard'
    ],
    
    styles: [
      'modern', 'minimal', 'bordered', 'shadowed', 'gradient',
      'glassmorphic', 'neon', 'flat'
    ],
    
    variants: [
      'grid', 'cards', 'rows', 'columns', 'masonry',
      'featured', 'compact', 'detailed'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [
      'nx-interactive-data-table'
    ],
    
    intents: [
      'Add stats dashboard',
      'Create analytics dashboard',
      'Add metrics panel',
      'Create KPI dashboard',
      'Add statistics board',
      'Create admin dashboard',
      'Add performance metrics',
      'Create business dashboard',
      'Add data visualization',
      'Create reporting dashboard',
      'Add metric cards',
      'Create analytics panel'
    ],
    
    industries: [
      'saas', 'analytics', 'business', 'finance', 'e-commerce',
      'marketing', 'healthcare', 'education', 'startup', 'enterprise'
    ]
  },

  // Template & Rendering
  template: statsDashboardTemplate,
  
  // Default Props
  defaultProps: {
    stats: [
      {
        id: 'revenue',
        label: 'Total Revenue',
        value: 124500,
        previousValue: 98200,
        unit: '$',
        unitPosition: 'before',
        format: 'currency',
        currency: 'USD',
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
        </svg>`,
        color: 'green',
        trend: 'up',
        change: 26.8,
        changePeriod: 'vs last month',
        featured: true,
        animated: true
      },
      {
        id: 'users',
        label: 'Active Users',
        value: 8420,
        previousValue: 7850,
        format: 'number',
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
        </svg>`,
        color: 'blue',
        trend: 'up',
        change: 7.3,
        changePeriod: 'vs last week',
        animated: true
      },
      {
        id: 'orders',
        label: 'Total Orders',
        value: 1250,
        previousValue: 1180,
        format: 'number',
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
        </svg>`,
        color: 'purple',
        trend: 'up',
        change: 5.9,
        changePeriod: 'vs last month',
        animated: true
      },
      {
        id: 'conversion',
        label: 'Conversion Rate',
        value: 3.24,
        previousValue: 2.89,
        format: 'percentage',
        decimals: 2,
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
        </svg>`,
        color: 'indigo',
        trend: 'up',
        change: 12.1,
        changePeriod: 'vs last month',
        animated: true
      }
    ],
    layout: 'cards',
    style: 'modern',
    valueDisplay: 'comparison',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 4
    },
    spacing: 'normal',
    showIcons: true,
    showTrends: true,
    showChanges: true,
    enableAnimations: true,
    padding: 'lg',
    maxWidth: 'xl',
    cardShadow: 'md'
  },

  // Variants Configuration
  variants: statsDashboardVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: false,
    animations: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: ['stats'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Business Analytics',
      subtitle: 'Dashboard Overview',
      description: 'Real-time insights into your business performance and key metrics.',
      stats: [
        {
          id: 'monthly-revenue',
          label: 'Monthly Revenue',
          value: 284750,
          previousValue: 245680,
          format: 'currency',
          currency: 'USD',
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
          </svg>`,
          color: 'green',
          trend: 'up',
          change: 15.9,
          changePeriod: 'vs last month',
          target: 300000,
          progress: 94.9,
          featured: true,
          animated: true,
          chartData: [45000, 52000, 48000, 61000, 58000, 67000, 74000, 82000],
          chartType: 'area',
          category: 'Revenue'
        },
        {
          id: 'new-customers',
          label: 'New Customers',
          value: 1847,
          previousValue: 1623,
          format: 'number',
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>`,
          color: 'blue',
          trend: 'up',
          change: 13.8,
          changePeriod: 'vs last month',
          target: 2000,
          progress: 92.4,
          animated: true,
          chartData: [280, 320, 295, 380, 415, 395, 450, 470],
          chartType: 'line',
          category: 'Customers'
        },
        {
          id: 'conversion-rate',
          label: 'Conversion Rate',
          value: 4.76,
          previousValue: 4.23,
          format: 'percentage',
          decimals: 2,
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
          </svg>`,
          color: 'purple',
          trend: 'up',
          change: 12.5,
          changePeriod: 'vs last month',
          target: 5.0,
          progress: 95.2,
          animated: true,
          chartData: [3.2, 3.8, 4.1, 3.9, 4.3, 4.6, 4.8, 4.76],
          chartType: 'area',
          category: 'Performance'
        },
        {
          id: 'avg-order-value',
          label: 'Avg. Order Value',
          value: 154.32,
          previousValue: 147.85,
          format: 'currency',
          currency: 'USD',
          decimals: 2,
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
          </svg>`,
          color: 'yellow',
          trend: 'up',
          change: 4.4,
          changePeriod: 'vs last month',
          animated: true,
          chartData: [142, 138, 145, 151, 148, 156, 159, 154],
          chartType: 'bar',
          category: 'Revenue'
        },
        {
          id: 'total-orders',
          label: 'Total Orders',
          value: 8394,
          previousValue: 7823,
          format: 'number',
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
          </svg>`,
          color: 'indigo',
          trend: 'up',
          change: 7.3,
          changePeriod: 'vs last month',
          animated: true,
          chartData: [1200, 1380, 1250, 1450, 1520, 1380, 1650, 1700],
          chartType: 'line',
          category: 'Orders'
        },
        {
          id: 'bounce-rate',
          label: 'Bounce Rate',
          value: 24.6,
          previousValue: 28.3,
          format: 'percentage',
          decimals: 1,
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>
          </svg>`,
          color: 'red',
          trend: 'down',
          change: -13.1,
          changePeriod: 'vs last month',
          animated: true,
          chartData: [32, 30, 28, 26, 29, 25, 23, 24.6],
          chartType: 'area',
          category: 'Performance'
        },
        {
          id: 'page-views',
          label: 'Page Views',
          value: 156750,
          previousValue: 142380,
          format: 'number',
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
          </svg>`,
          color: 'gray',
          trend: 'up',
          change: 10.1,
          changePeriod: 'vs last month',
          animated: true,
          category: 'Traffic'
        },
        {
          id: 'support-tickets',
          label: 'Support Tickets',
          value: 23,
          previousValue: 31,
          format: 'number',
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
          </svg>`,
          color: 'pink',
          trend: 'down',
          change: -25.8,
          changePeriod: 'vs last month',
          animated: true,
          category: 'Support'
        }
      ],
      layout: 'grid',
      style: 'shadowed',
      valueDisplay: 'progress',
      columns: {
        mobile: 1,
        tablet: 2,
        desktop: 4
      },
      spacing: 'normal',
      showIcons: true,
      showTrends: true,
      showChanges: true,
      showProgress: true,
      showCharts: true,
      filterable: true,
      filters: [
        {
          type: 'category',
          key: 'category',
          label: 'Category',
          options: [
            { value: 'all', label: 'All Categories' },
            { value: 'Revenue', label: 'Revenue' },
            { value: 'Customers', label: 'Customers' },
            { value: 'Performance', label: 'Performance' },
            { value: 'Orders', label: 'Orders' },
            { value: 'Traffic', label: 'Traffic' },
            { value: 'Support', label: 'Support' }
          ],
          defaultValue: 'all'
        }
      ],
      searchable: true,
      searchPlaceholder: 'Search metrics...',
      showRefresh: true,
      showPeriodSelector: true,
      periodOptions: ['Last 7 days', 'Last 30 days', 'Last 3 months', 'Last year'],
      defaultPeriod: 'Last 30 days',
      exportable: true,
      exportFormats: ['csv', 'json', 'pdf'],
      enableAnimations: true,
      staggerAnimation: true,
      padding: 'xl',
      maxWidth: '2xl',
      cardShadow: 'lg'
    },
    containerClasses: '',
    description: 'Interactive analytics dashboard with KPIs, trends, and progress tracking'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['stats', 'dashboard', 'analytics', 'metrics', 'kpi', 'charts', 'interactive']
};

export default statsDashboardComponent;

// Export types for external use
export type { 
  StatsDashboardProps, 
  Statistic,
  DashboardLayout,
  DashboardStyle,
  ValueDisplay,
  ChartConfig,
  DashboardFilter
} from './types';
export { statsDashboardVariants } from './variants';
export { statsDashboardTemplate } from './template';