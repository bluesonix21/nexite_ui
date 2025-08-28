/**
 * @fileoverview Stats Dashboard example configurations
 * Ready-to-use dashboard examples for different use cases
 */

import { StatsDashboardProps } from './types';

/**
 * E-commerce analytics dashboard
 */
export const ecommerceDashboardExample: StatsDashboardProps = {
  title: 'E-commerce Analytics',
  subtitle: 'Store Performance',
  description: 'Monitor your online store performance and key business metrics.',
  stats: [
    {
      id: 'total-sales',
      label: 'Total Sales',
      value: 847250,
      previousValue: 692150,
      format: 'currency',
      currency: 'USD',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
      </svg>`,
      color: 'green',
      trend: 'up',
      change: 22.4,
      changePeriod: 'vs last month',
      featured: true,
      chartData: [580, 620, 680, 720, 780, 820, 870, 847],
      chartType: 'area',
      category: 'Sales'
    },
    {
      id: 'orders',
      label: 'Orders',
      value: 3247,
      previousValue: 2891,
      format: 'number',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
      </svg>`,
      color: 'blue',
      trend: 'up',
      change: 12.3,
      changePeriod: 'vs last month',
      chartData: [2200, 2450, 2380, 2650, 2780, 2920, 3100, 3247],
      chartType: 'line',
      category: 'Sales'
    },
    {
      id: 'conversion-rate',
      label: 'Conversion Rate',
      value: 2.84,
      previousValue: 2.31,
      format: 'percentage',
      decimals: 2,
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
      </svg>`,
      color: 'purple',
      trend: 'up',
      change: 22.9,
      changePeriod: 'vs last month',
      target: 3.0,
      progress: 94.7,
      category: 'Performance'
    },
    {
      id: 'avg-order-value',
      label: 'Avg. Order Value',
      value: 261.0,
      previousValue: 239.5,
      format: 'currency',
      currency: 'USD',
      decimals: 0,
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>
      </svg>`,
      color: 'indigo',
      trend: 'up',
      change: 9.0,
      changePeriod: 'vs last month',
      category: 'Sales'
    },
    {
      id: 'abandoned-carts',
      label: 'Cart Abandonment',
      value: 68.2,
      previousValue: 72.1,
      format: 'percentage',
      decimals: 1,
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13v6a1 1 0 001 1h9a1 1 0 001-1v-6M7 13H5"/>
      </svg>`,
      color: 'red',
      trend: 'down',
      change: -5.4,
      changePeriod: 'vs last month',
      category: 'Performance'
    },
    {
      id: 'new-customers',
      label: 'New Customers',
      value: 892,
      previousValue: 743,
      format: 'number',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
      </svg>`,
      color: 'green',
      trend: 'up',
      change: 20.0,
      changePeriod: 'vs last month',
      category: 'Customers'
    }
  ],
  layout: 'featured',
  style: 'gradient',
  valueDisplay: 'chart',
  columns: { mobile: 1, tablet: 2, desktop: 3 },
  showCharts: true,
  filterable: true,
  filters: [
    {
      type: 'category',
      key: 'category',
      label: 'Metric Type',
      options: [
        { value: 'all', label: 'All Metrics' },
        { value: 'Sales', label: 'Sales' },
        { value: 'Performance', label: 'Performance' },
        { value: 'Customers', label: 'Customers' }
      ]
    }
  ]
};

/**
 * SaaS metrics dashboard
 */
export const saasDashboardExample: StatsDashboardProps = {
  title: 'SaaS Metrics Dashboard',
  subtitle: 'Growth Analytics',
  stats: [
    {
      id: 'mrr',
      label: 'Monthly Recurring Revenue',
      value: 124750,
      previousValue: 118200,
      format: 'currency',
      currency: 'USD',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
      </svg>`,
      color: 'green',
      trend: 'up',
      change: 5.5,
      featured: true,
      target: 150000,
      progress: 83.2
    },
    {
      id: 'churn-rate',
      label: 'Churn Rate',
      value: 3.2,
      previousValue: 4.1,
      format: 'percentage',
      decimals: 1,
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>
      </svg>`,
      color: 'red',
      trend: 'down',
      change: -22.0,
      target: 3.0,
      progress: 93.8
    },
    {
      id: 'ltv',
      label: 'Customer LTV',
      value: 3840,
      previousValue: 3520,
      format: 'currency',
      currency: 'USD',
      decimals: 0,
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
      </svg>`,
      color: 'blue',
      trend: 'up',
      change: 9.1
    },
    {
      id: 'cac',
      label: 'Customer Acquisition Cost',
      value: 285,
      previousValue: 320,
      format: 'currency',
      currency: 'USD',
      decimals: 0,
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
      </svg>`,
      color: 'purple',
      trend: 'down',
      change: -10.9
    }
  ],
  layout: 'cards',
  style: 'modern',
  valueDisplay: 'progress',
  showProgress: true,
  columns: { mobile: 1, tablet: 2, desktop: 4 }
};

/**
 * Website analytics dashboard
 */
export const websiteAnalyticsExample: StatsDashboardProps = {
  title: 'Website Analytics',
  subtitle: 'Traffic & Engagement',
  stats: [
    {
      id: 'page-views',
      label: 'Page Views',
      value: 125480,
      previousValue: 98750,
      format: 'number',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
      </svg>`,
      color: 'blue',
      trend: 'up',
      change: 27.0,
      chartData: [85000, 92000, 88000, 105000, 118000, 112000, 125480],
      chartType: 'area'
    },
    {
      id: 'unique-visitors',
      label: 'Unique Visitors',
      value: 42350,
      previousValue: 38920,
      format: 'number',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
      </svg>`,
      color: 'green',
      trend: 'up',
      change: 8.8,
      chartData: [35000, 38000, 37000, 41000, 39500, 40200, 42350],
      chartType: 'line'
    },
    {
      id: 'bounce-rate',
      label: 'Bounce Rate',
      value: 32.4,
      previousValue: 38.7,
      format: 'percentage',
      decimals: 1,
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>
      </svg>`,
      color: 'red',
      trend: 'down',
      change: -16.3,
      chartData: [42, 40, 38, 35, 33, 34, 32.4],
      chartType: 'line'
    },
    {
      id: 'avg-session',
      label: 'Avg. Session Duration',
      value: 145,
      previousValue: 128,
      format: 'duration',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>`,
      color: 'purple',
      trend: 'up',
      change: 13.3
    }
  ],
  layout: 'grid',
  style: 'minimal',
  valueDisplay: 'chart',
  showCharts: true,
  columns: { mobile: 1, tablet: 2, desktop: 4 }
};

/**
 * Financial dashboard
 */
export const financialDashboardExample: StatsDashboardProps = {
  title: 'Financial Overview',
  subtitle: 'Q4 2024',
  stats: [
    {
      id: 'profit',
      label: 'Net Profit',
      value: 487250,
      previousValue: 412300,
      format: 'currency',
      currency: 'USD',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
      </svg>`,
      color: 'green',
      trend: 'up',
      change: 18.2,
      featured: true
    },
    {
      id: 'expenses',
      label: 'Operating Expenses',
      value: 234780,
      previousValue: 256890,
      format: 'currency',
      currency: 'USD',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
      </svg>`,
      color: 'red',
      trend: 'down',
      change: -8.6
    },
    {
      id: 'cash-flow',
      label: 'Cash Flow',
      value: 125480,
      format: 'currency',
      currency: 'USD',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
      </svg>`,
      color: 'blue',
      trend: 'up',
      change: 12.4
    }
  ],
  layout: 'detailed',
  style: 'shadowed',
  columns: { mobile: 1, tablet: 2, desktop: 3 }
};

/**
 * Marketing campaign dashboard
 */
export const marketingDashboardExample: StatsDashboardProps = {
  title: 'Campaign Performance',
  subtitle: 'Marketing Metrics',
  stats: [
    {
      id: 'impressions',
      label: 'Impressions',
      value: 2847520,
      format: 'number',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
      </svg>`,
      color: 'blue',
      trend: 'up',
      change: 15.2
    },
    {
      id: 'ctr',
      label: 'Click-through Rate',
      value: 3.24,
      format: 'percentage',
      decimals: 2,
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 2L9 9l11.5-11.5L21 7l-6 6"/>
      </svg>`,
      color: 'green',
      trend: 'up',
      change: 8.7
    },
    {
      id: 'cpc',
      label: 'Cost per Click',
      value: 1.82,
      format: 'currency',
      currency: 'USD',
      decimals: 2,
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
      </svg>`,
      color: 'yellow',
      trend: 'down',
      change: -12.5
    },
    {
      id: 'roas',
      label: 'Return on Ad Spend',
      value: 4.85,
      format: 'number',
      decimals: 2,
      unit: 'x',
      unitPosition: 'after',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
      </svg>`,
      color: 'purple',
      trend: 'up',
      change: 22.1
    }
  ],
  layout: 'compact',
  style: 'bordered',
  columns: { mobile: 2, tablet: 4, desktop: 4 }
};

/**
 * Simple metrics example
 */
export const simpleMetricsExample: StatsDashboardProps = {
  stats: [
    {
      id: 'users',
      label: 'Total Users',
      value: 12548,
      format: 'number',
      color: 'blue'
    },
    {
      id: 'revenue',
      label: 'Revenue',
      value: 24750,
      format: 'currency',
      currency: 'USD',
      color: 'green'
    },
    {
      id: 'growth',
      label: 'Growth Rate',
      value: 15.8,
      format: 'percentage',
      color: 'purple'
    }
  ],
  layout: 'minimal',
  style: 'flat',
  valueDisplay: 'simple',
  columns: { mobile: 1, tablet: 3, desktop: 3 }
};

/**
 * All examples export
 */
export const statsDashboardExamples = {
  ecommerce: ecommerceDashboardExample,
  saas: saasDashboardExample,
  website: websiteAnalyticsExample,
  financial: financialDashboardExample,
  marketing: marketingDashboardExample,
  simple: simpleMetricsExample
};