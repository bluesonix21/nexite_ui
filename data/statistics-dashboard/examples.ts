/**
 * @fileoverview Statistics Dashboard component usage examples
 */

import { statisticsDashboardComponent } from './index';
import { DashboardWidget } from './types';

// Example 1: Analytics Dashboard
const analyticsWidgets: DashboardWidget[] = [
  {
    id: 'total-users',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'users',
      label: 'Total Users',
      value: 54321,
      previousValue: 48652,
      format: 'number',
      change: 11.65,
      changeType: 'increase',
      trend: [45000, 46500, 47200, 48652, 51000, 52800, 54321],
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
      </svg>`,
      color: 'from-blue-500 to-cyan-500',
      description: 'Active users in the last 30 days'
    }
  },
  {
    id: 'revenue',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'revenue',
      label: 'Revenue',
      value: 125430,
      previousValue: 98760,
      format: 'currency',
      currency: 'USD',
      change: 27.01,
      changeType: 'increase',
      progress: 78,
      target: 160000,
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>`,
      color: 'from-green-500 to-emerald-500'
    }
  },
  {
    id: 'conversion',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'conversion',
      label: 'Conversion Rate',
      value: 0.0342,
      previousValue: 0.0298,
      format: 'percentage',
      decimals: 2,
      change: 14.77,
      changeType: 'increase',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
      </svg>`,
      color: 'from-purple-500 to-pink-500'
    }
  },
  {
    id: 'bounce-rate',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'bounce',
      label: 'Bounce Rate',
      value: 0.4256,
      previousValue: 0.4512,
      format: 'percentage',
      decimals: 1,
      change: -5.67,
      changeType: 'decrease',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>
      </svg>`,
      color: 'from-orange-500 to-red-500'
    }
  },
  {
    id: 'traffic-chart',
    type: 'chart',
    size: 'large',
    chart: {
      type: 'line',
      title: 'Website Traffic',
      subtitle: 'Daily visitors over the last 30 days',
      labels: Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`),
      series: [
        {
          name: 'Visitors',
          data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 5000) + 2000)
        },
        {
          name: 'Page Views',
          data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 15000) + 8000)
        }
      ],
      options: {
        showLegend: true,
        showGrid: true,
        showTooltip: true,
        smooth: true,
        animated: true
      },
      height: 350
    }
  },
  {
    id: 'device-chart',
    type: 'chart',
    size: 'medium',
    chart: {
      type: 'pie',
      title: 'Traffic by Device',
      labels: ['Desktop', 'Mobile', 'Tablet'],
      series: [
        {
          name: 'Devices',
          data: [58, 34, 8]
        }
      ],
      options: {
        showLegend: true,
        showDataLabels: true,
        animated: true
      },
      height: 300
    }
  },
  {
    id: 'top-pages',
    type: 'list',
    size: 'medium',
    title: 'Top Pages',
    subtitle: 'Most visited pages',
    list: {
      items: [
        { id: '1', title: '/home', subtitle: 'Homepage', value: '45,234', icon: '🏠' },
        { id: '2', title: '/products', subtitle: 'Product catalog', value: '32,891', icon: '📦' },
        { id: '3', title: '/blog', subtitle: 'Blog posts', value: '28,456', icon: '📝' },
        { id: '4', title: '/about', subtitle: 'About us', value: '21,234', icon: 'ℹ️' },
        { id: '5', title: '/contact', subtitle: 'Contact page', value: '18,901', icon: '📧' }
      ],
      style: 'detailed',
      dividers: true,
      maxItems: 5
    }
  }
];

export const analyticsDashboard = statisticsDashboardComponent.template({
  title: '📊 Analytics Dashboard',
  subtitle: 'Real-time insights and metrics',
  widgets: analyticsWidgets,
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
  filters: {
    enabled: true,
    dateRange: {
      enabled: true,
      defaultRange: 'month'
    },
    categories: {
      enabled: true,
      options: [
        { value: 'all', label: 'All Traffic' },
        { value: 'organic', label: 'Organic' },
        { value: 'paid', label: 'Paid' },
        { value: 'social', label: 'Social' },
        { value: 'direct', label: 'Direct' }
      ]
    }
  },
  showRefresh: true,
  showExport: true,
  autoRefresh: 60000 // Refresh every minute
});

// Example 2: Sales Dashboard
const salesWidgets: DashboardWidget[] = [
  {
    id: 'total-sales',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'sales',
      label: 'Total Sales',
      value: 892450,
      format: 'currency',
      currency: 'USD',
      change: 15.3,
      changeType: 'increase',
      icon: '💰',
      progress: 89,
      target: 1000000
    }
  },
  {
    id: 'orders',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'orders',
      label: 'Orders',
      value: 3456,
      format: 'number',
      change: 8.2,
      changeType: 'increase',
      icon: '📦',
      trend: [2800, 2950, 3100, 3200, 3350, 3456]
    }
  },
  {
    id: 'avg-order',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'avg-order',
      label: 'Avg Order Value',
      value: 258.45,
      format: 'currency',
      currency: 'USD',
      change: 6.7,
      changeType: 'increase',
      icon: '🛒'
    }
  },
  {
    id: 'customers',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'customers',
      label: 'New Customers',
      value: 1234,
      format: 'number',
      change: -2.1,
      changeType: 'decrease',
      icon: '👥'
    }
  },
  {
    id: 'sales-chart',
    type: 'chart',
    size: 'full',
    chart: {
      type: 'area',
      title: 'Sales Trend',
      subtitle: 'Monthly sales performance',
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      series: [
        {
          name: '2023',
          data: [65000, 72000, 68000, 79000, 85000, 92000, 88000, 95000, 102000, 98000, 105000, 112000]
        },
        {
          name: '2024',
          data: [78000, 85000, 82000, 91000, 98000, 105000, null, null, null, null, null, null]
        }
      ],
      options: {
        showLegend: true,
        showGrid: true,
        stacked: false,
        smooth: true,
        animated: true
      },
      height: 400
    }
  },
  {
    id: 'product-performance',
    type: 'table',
    size: 'large',
    title: 'Product Performance',
    table: {
      columns: [
        { key: 'product', label: 'Product', sortable: true },
        { key: 'units', label: 'Units Sold', sortable: true, align: 'right' },
        { key: 'revenue', label: 'Revenue', sortable: true, align: 'right', format: (v: number) => `$${v.toLocaleString()}` },
        { key: 'growth', label: 'Growth', sortable: true, align: 'right', format: (v: number) => `${v > 0 ? '+' : ''}${v}%` }
      ],
      rows: [
        { product: 'Product A', units: 1234, revenue: 45678, growth: 12.5 },
        { product: 'Product B', units: 987, revenue: 34567, growth: -3.2 },
        { product: 'Product C', units: 2345, revenue: 87654, growth: 25.7 },
        { product: 'Product D', units: 567, revenue: 23456, growth: 8.9 },
        { product: 'Product E', units: 3456, revenue: 123456, growth: 18.3 }
      ],
      pagination: {
        enabled: true,
        pageSize: 5,
        currentPage: 1,
        totalPages: 2
      },
      striped: true,
      hoverable: true
    }
  },
  {
    id: 'sales-by-region',
    type: 'chart',
    size: 'medium',
    chart: {
      type: 'bar',
      title: 'Sales by Region',
      labels: ['North', 'South', 'East', 'West', 'Central'],
      series: [
        {
          name: 'Q1',
          data: [120000, 98000, 145000, 132000, 89000]
        },
        {
          name: 'Q2',
          data: [135000, 102000, 158000, 141000, 95000]
        }
      ],
      options: {
        showLegend: true,
        stacked: true,
        animated: true
      }
    }
  }
];

export const salesDashboard = statisticsDashboardComponent.template({
  title: '💼 Sales Dashboard',
  subtitle: 'Track your sales performance',
  widgets: salesWidgets,
  layout: {
    type: 'grid',
    columns: 12,
    gap: 'lg'
  },
  theme: {
    colorScheme: 'light',
    primaryColor: '#10b981',
    chartColors: ['#10b981', '#6366f1', '#f59e0b', '#ef4444']
  },
  filters: {
    enabled: true,
    dateRange: {
      enabled: true,
      defaultRange: 'quarter'
    },
    comparison: {
      enabled: true,
      options: [
        { value: 'previous', label: 'vs Previous Period' },
        { value: 'year', label: 'vs Last Year' }
      ]
    }
  },
  showRefresh: true,
  showExport: true
});

// Example 3: Marketing Dashboard
const marketingWidgets: DashboardWidget[] = [
  {
    id: 'campaigns',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'campaigns',
      label: 'Active Campaigns',
      value: 12,
      format: 'number',
      icon: '📢'
    }
  },
  {
    id: 'reach',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'reach',
      label: 'Total Reach',
      value: 2456789,
      format: 'number',
      change: 23.4,
      changeType: 'increase',
      icon: '📡'
    }
  },
  {
    id: 'engagement',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'engagement',
      label: 'Engagement Rate',
      value: 0.0456,
      format: 'percentage',
      decimals: 2,
      change: 5.6,
      changeType: 'increase',
      icon: '💬'
    }
  },
  {
    id: 'roi',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'roi',
      label: 'ROI',
      value: 3.45,
      format: 'decimal',
      decimals: 2,
      unit: 'x',
      icon: '📈'
    }
  },
  {
    id: 'channel-performance',
    type: 'chart',
    size: 'large',
    chart: {
      type: 'radar',
      title: 'Channel Performance',
      labels: ['Email', 'Social Media', 'SEO', 'PPC', 'Content', 'Affiliate'],
      series: [
        {
          name: 'Current Month',
          data: [85, 72, 90, 68, 88, 75]
        },
        {
          name: 'Previous Month',
          data: [78, 68, 85, 62, 82, 70]
        }
      ],
      options: {
        showLegend: true,
        animated: true
      }
    }
  },
  {
    id: 'campaign-progress',
    type: 'progress',
    size: 'medium',
    title: 'Campaign Goals',
    progress: {
      items: [
        { label: 'Email Opens', value: 8500, max: 10000, color: '#6366f1' },
        { label: 'Click-throughs', value: 2100, max: 3000, color: '#10b981' },
        { label: 'Conversions', value: 450, max: 500, color: '#f59e0b' },
        { label: 'Social Shares', value: 1200, max: 2000, color: '#ec4899' }
      ],
      style: 'bar',
      animated: true,
      showLabels: true
    }
  },
  {
    id: 'recent-campaigns',
    type: 'activity',
    size: 'medium',
    title: 'Recent Campaign Activity',
    activity: {
      items: [
        {
          id: '1',
          user: { name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=1' },
          action: 'launched campaign',
          target: 'Summer Sale 2024',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          icon: '🚀'
        },
        {
          id: '2',
          user: { name: 'Mike Johnson', avatar: 'https://i.pravatar.cc/150?img=3' },
          action: 'updated targeting for',
          target: 'Newsletter Campaign',
          timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
          icon: '🎯'
        },
        {
          id: '3',
          user: { name: 'Emma Wilson', avatar: 'https://i.pravatar.cc/150?img=9' },
          action: 'paused',
          target: 'Facebook Ads',
          timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
          icon: '⏸️'
        },
        {
          id: '4',
          user: { name: 'David Kim', avatar: 'https://i.pravatar.cc/150?img=7' },
          action: 'completed A/B test for',
          target: 'Email Subject Lines',
          timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
          icon: '🧪'
        }
      ],
      style: 'timeline',
      showTimestamps: true
    }
  }
];

export const marketingDashboard = statisticsDashboardComponent.template({
  title: '🎯 Marketing Dashboard',
  subtitle: 'Campaign performance and insights',
  widgets: marketingWidgets,
  layout: {
    type: 'masonry',
    columns: 4,
    gap: 'lg'
  },
  theme: {
    colorScheme: 'colorful',
    primaryColor: '#8b5cf6'
  },
  showRefresh: true,
  showExport: true
});

// Example 4: Operations Dashboard
const operationsWidgets: DashboardWidget[] = [
  {
    id: 'uptime',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'uptime',
      label: 'System Uptime',
      value: 0.9987,
      format: 'percentage',
      decimals: 2,
      icon: '✅',
      color: 'from-green-500 to-emerald-500'
    }
  },
  {
    id: 'response-time',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'response',
      label: 'Avg Response Time',
      value: 243,
      format: 'time',
      unit: 'ms',
      change: -12.3,
      changeType: 'decrease',
      icon: '⚡'
    }
  },
  {
    id: 'error-rate',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'errors',
      label: 'Error Rate',
      value: 0.0023,
      format: 'percentage',
      decimals: 3,
      change: -25.6,
      changeType: 'decrease',
      icon: '⚠️'
    }
  },
  {
    id: 'throughput',
    type: 'metric',
    size: 'small',
    metric: {
      id: 'throughput',
      label: 'Throughput',
      value: 45678,
      format: 'number',
      unit: 'req/s',
      icon: '📊'
    }
  },
  {
    id: 'server-health',
    type: 'progress',
    size: 'large',
    title: 'Server Health',
    progress: {
      items: [
        { label: 'Server 1 - CPU', value: 45, max: 100, color: '#10b981' },
        { label: 'Server 1 - Memory', value: 62, max: 100, color: '#f59e0b' },
        { label: 'Server 2 - CPU', value: 38, max: 100, color: '#10b981' },
        { label: 'Server 2 - Memory', value: 71, max: 100, color: '#f59e0b' },
        { label: 'Database - Connections', value: 234, max: 500, color: '#6366f1' },
        { label: 'Cache - Hit Rate', value: 92, max: 100, color: '#10b981' }
      ],
      style: 'bar',
      animated: true
    }
  },
  {
    id: 'performance-chart',
    type: 'chart',
    size: 'large',
    chart: {
      type: 'line',
      title: 'System Performance',
      subtitle: 'Last 24 hours',
      labels: Array.from({ length: 24 }, (_, i) => `${i}:00`),
      series: [
        {
          name: 'CPU Usage (%)',
          data: Array.from({ length: 24 }, () => Math.floor(Math.random() * 40) + 30)
        },
        {
          name: 'Memory Usage (%)',
          data: Array.from({ length: 24 }, () => Math.floor(Math.random() * 30) + 50)
        }
      ],
      options: {
        showLegend: true,
        showGrid: true,
        smooth: true,
        animated: true
      }
    }
  }
];

export const operationsDashboard = statisticsDashboardComponent.template({
  title: '⚙️ Operations Dashboard',
  subtitle: 'System monitoring and performance',
  widgets: operationsWidgets,
  layout: {
    type: 'grid',
    columns: 12,
    gap: 'md'
  },
  theme: {
    colorScheme: 'dark',
    primaryColor: '#06b6d4'
  },
  showRefresh: true,
  autoRefresh: 5000 // Refresh every 5 seconds
});

// Example 5: Minimal Dashboard
const minimalWidgets: DashboardWidget[] = [
  {
    id: 'kpi-1',
    type: 'metric',
    size: 'medium',
    metric: {
      id: 'kpi1',
      label: 'Primary KPI',
      value: 98.7,
      format: 'decimal',
      decimals: 1,
      unit: '%',
      trend: [92, 93, 94, 95, 96, 97, 98.7]
    }
  },
  {
    id: 'kpi-2',
    type: 'metric',
    size: 'medium',
    metric: {
      id: 'kpi2',
      label: 'Secondary KPI',
      value: 456,
      format: 'number'
    }
  },
  {
    id: 'kpi-3',
    type: 'metric',
    size: 'medium',
    metric: {
      id: 'kpi3',
      label: 'Tertiary KPI',
      value: 0.234,
      format: 'percentage',
      decimals: 1
    }
  },
  {
    id: 'trend',
    type: 'chart',
    size: 'full',
    chart: {
      type: 'area',
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      series: [
        {
          name: 'Trend',
          data: [30, 40, 35, 50, 49, 60, 70]
        }
      ],
      options: {
        showLegend: false,
        showGrid: false,
        smooth: true,
        animated: true
      },
      height: 200
    }
  }
];

export const minimalDashboard = statisticsDashboardComponent.template({
  widgets: minimalWidgets,
  layout: {
    type: 'flex',
    gap: 'sm'
  },
  theme: {
    colorScheme: 'monochrome'
  },
  showHeader: false,
  showFilters: false,
  showRefresh: false,
  showExport: false
});

// AI Usage Examples
export const aiExamples = {
  'I need an analytics dashboard': analyticsDashboard,
  'Create sales performance dashboard': salesDashboard,
  'Build marketing metrics dashboard': marketingDashboard,
  'Make operations monitoring dashboard': operationsDashboard,
  'Create minimal KPI dashboard': minimalDashboard
};