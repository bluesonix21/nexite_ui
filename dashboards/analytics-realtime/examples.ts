/**
 * @fileoverview Real-time Analytics Dashboard component usage examples
 */

import { RealtimeAnalyticsDashboardProps } from './types';
import { 
  sampleMetrics, 
  sampleCharts, 
  samplePerformance, 
  sampleFunnel,
  generateEventStream 
} from './variants';

// Example 1: Complete Real-time Analytics Dashboard
export const fullRealtimeAnalytics: RealtimeAnalyticsDashboardProps = {
  title: '📊 Real-time Analytics',
  subtitle: 'Live data streaming',
  metrics: [
    {
      id: 'active-users',
      name: 'Active Users',
      value: 3456,
      previousValue: 3123,
      change: 10.66,
      changeType: 'increase',
      trend: [2800, 2900, 3000, 3123, 3200, 3350, 3456],
      sparkline: true,
      updateInterval: 2000,
      status: 'normal'
    },
    {
      id: 'page-views',
      name: 'Page Views/min',
      value: 12456,
      unit: 'views',
      previousValue: 11234,
      change: 10.88,
      changeType: 'increase',
      threshold: { warning: 15000, critical: 20000 },
      status: 'normal',
      updateInterval: 1000
    },
    {
      id: 'avg-load-time',
      name: 'Avg Load Time',
      value: 234,
      unit: 'ms',
      previousValue: 256,
      change: -8.59,
      changeType: 'decrease',
      threshold: { warning: 300, critical: 500 },
      status: 'normal',
      updateInterval: 3000
    },
    {
      id: 'conversion-rate',
      name: 'Conversion Rate',
      value: 3.45,
      unit: '%',
      previousValue: 3.12,
      change: 10.58,
      changeType: 'increase',
      trend: [2.8, 2.9, 3.0, 3.12, 3.25, 3.38, 3.45],
      sparkline: true,
      updateInterval: 5000
    }
  ],
  charts: [
    {
      id: 'realtime-traffic',
      type: 'line',
      title: '📈 Live Traffic Flow',
      subtitle: 'Requests per second',
      data: {
        labels: Array.from({ length: 60 }, (_, i) => `${60 - i}s`),
        datasets: [
          {
            id: 'requests',
            label: 'Requests',
            data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 1000) + 8000),
            color: '#6366f1',
            streaming: true,
            buffer: []
          },
          {
            id: 'responses',
            label: 'Responses',
            data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 1000) + 7800),
            color: '#10b981',
            streaming: true,
            buffer: []
          }
        ]
      },
      config: {
        showLegend: true,
        showGrid: true,
        smooth: true,
        animated: true
      },
      refreshRate: 1000,
      maxDataPoints: 60,
      animated: true,
      interactive: true
    },
    {
      id: 'geo-distribution',
      type: 'heatmap',
      title: '🗺️ Geographic Distribution',
      subtitle: 'Active users by region',
      data: {
        datasets: [
          {
            id: 'geo',
            label: 'Users',
            data: [
              1234, 2345, 3456, 876, 567, 
              4567, 3456, 2345, 1234, 987
            ]
          }
        ]
      },
      refreshRate: 10000,
      animated: true
    },
    {
      id: 'performance-gauge',
      type: 'gauge',
      title: '⚡ System Performance',
      subtitle: 'Overall health score',
      data: {
        datasets: [
          {
            id: 'performance',
            label: 'Score',
            data: [94.5]
          }
        ]
      },
      config: {
        showLegend: false
      },
      refreshRate: 5000,
      animated: true
    }
  ],
  performance: [
    {
      id: 'api-gateway',
      category: 'api',
      name: 'API Gateway',
      responseTime: 45,
      throughput: 15678,
      errorRate: 0.08,
      successRate: 99.92,
      p50: 35,
      p95: 85,
      p99: 145,
      availability: 99.99,
      trend: 'stable',
      health: 'healthy'
    },
    {
      id: 'database',
      category: 'database',
      name: 'Primary Database',
      responseTime: 12,
      throughput: 9876,
      errorRate: 0.01,
      successRate: 99.99,
      p50: 8,
      p95: 18,
      p99: 35,
      availability: 100,
      trend: 'improving',
      health: 'healthy'
    },
    {
      id: 'cache',
      category: 'cache',
      name: 'Redis Cache',
      responseTime: 2,
      throughput: 56789,
      errorRate: 0,
      successRate: 100,
      p50: 1,
      p95: 3,
      p99: 5,
      availability: 100,
      trend: 'stable',
      health: 'healthy'
    },
    {
      id: 'cdn',
      category: 'cdn',
      name: 'CloudFlare CDN',
      responseTime: 22,
      throughput: 123456,
      errorRate: 0.03,
      successRate: 99.97,
      availability: 99.99,
      trend: 'stable',
      health: 'healthy'
    },
    {
      id: 'search',
      category: 'api',
      name: 'Search Service',
      responseTime: 89,
      throughput: 3456,
      errorRate: 0.15,
      successRate: 99.85,
      p50: 65,
      p95: 120,
      p99: 180,
      availability: 99.95,
      trend: 'degrading',
      health: 'degraded'
    }
  ],
  traffic: {
    currentVisitors: 8456,
    pageViews: 234567,
    uniqueVisitors: 45678,
    bounceRate: 32.5,
    avgSessionDuration: 342,
    pagesPerSession: 4.5,
    newVsReturning: {
      new: 65,
      returning: 35
    },
    devices: {
      desktop: 58,
      mobile: 35,
      tablet: 7
    },
    browsers: {
      'Chrome': 65,
      'Safari': 18,
      'Firefox': 10,
      'Edge': 5,
      'Other': 2
    },
    countries: {
      'United States': 35,
      'United Kingdom': 12,
      'Germany': 8,
      'France': 6,
      'Canada': 5,
      'Other': 34
    },
    referrers: [
      { source: 'Google', count: 12345, percentage: 45 },
      { source: 'Direct', count: 8765, percentage: 32 },
      { source: 'Facebook', count: 3456, percentage: 13 },
      { source: 'Twitter', count: 1876, percentage: 7 },
      { source: 'Other', count: 876, percentage: 3 }
    ],
    topPages: [
      { path: '/', views: 45678, uniqueViews: 34567, avgTime: 145 },
      { path: '/products', views: 34567, uniqueViews: 23456, avgTime: 234 },
      { path: '/blog', views: 23456, uniqueViews: 18765, avgTime: 456 },
      { path: '/about', views: 12345, uniqueViews: 9876, avgTime: 123 },
      { path: '/contact', views: 8765, uniqueViews: 6543, avgTime: 89 }
    ]
  },
  funnels: [
    {
      id: 'conversion',
      name: 'Homepage',
      value: 50000,
      percentage: 100,
      icon: '🏠',
      color: '#6366f1'
    },
    {
      id: 'product-view',
      name: 'Product View',
      value: 20000,
      percentage: 40,
      dropoff: 60,
      icon: '👁️',
      color: '#10b981'
    },
    {
      id: 'add-to-cart',
      name: 'Add to Cart',
      value: 8000,
      percentage: 16,
      dropoff: 60,
      icon: '🛒',
      color: '#f59e0b'
    },
    {
      id: 'checkout',
      name: 'Checkout',
      value: 4000,
      percentage: 8,
      dropoff: 50,
      icon: '💳',
      color: '#ef4444'
    },
    {
      id: 'purchase',
      name: 'Purchase',
      value: 2500,
      percentage: 5,
      dropoff: 37.5,
      icon: '✅',
      color: '#8b5cf6'
    }
  ],
  events: generateEventStream(50),
  alerts: [
    {
      id: 'high-traffic',
      name: 'High Traffic Alert',
      metric: 'page_views',
      condition: 'above',
      threshold: 100000,
      duration: 300,
      enabled: true,
      notifications: {
        email: true,
        push: true
      }
    },
    {
      id: 'slow-response',
      name: 'Slow Response Time',
      metric: 'response_time',
      condition: 'above',
      threshold: 500,
      duration: 60,
      enabled: true,
      notifications: {
        email: true,
        sms: true,
        webhook: true
      }
    },
    {
      id: 'error-rate',
      name: 'High Error Rate',
      metric: 'error_rate',
      condition: 'above',
      threshold: 5,
      duration: 120,
      enabled: true,
      notifications: {
        email: true,
        sms: true,
        push: true
      },
      lastTriggered: new Date(Date.now() - 3600000)
    }
  ],
  realtime: true,
  updateInterval: 1000,
  websocketUrl: 'wss://analytics.example.com/realtime',
  theme: 'light',
  showHeader: true,
  showFilters: true,
  showTimeRange: true,
  showRefresh: true,
  showFullscreen: true,
  showExport: true,
  animations: true,
  interactions: true
};

// Example 2: Performance Monitoring Dashboard
export const performanceMonitoring: RealtimeAnalyticsDashboardProps = {
  title: '⚡ Performance Monitoring',
  subtitle: 'System health and metrics',
  metrics: [
    {
      id: 'cpu-usage',
      name: 'CPU Usage',
      value: 67,
      unit: '%',
      threshold: { warning: 70, critical: 90 },
      status: 'normal',
      updateInterval: 1000,
      trend: [55, 58, 62, 65, 63, 66, 67],
      sparkline: true
    },
    {
      id: 'memory-usage',
      name: 'Memory Usage',
      value: 4.2,
      unit: 'GB',
      threshold: { warning: 6, critical: 7.5 },
      status: 'normal',
      updateInterval: 2000
    },
    {
      id: 'disk-io',
      name: 'Disk I/O',
      value: 124,
      unit: 'MB/s',
      updateInterval: 1000
    },
    {
      id: 'network-throughput',
      name: 'Network',
      value: 856,
      unit: 'Mbps',
      updateInterval: 500
    }
  ],
  performance: samplePerformance,
  charts: [
    {
      id: 'system-metrics',
      type: 'line',
      title: 'System Metrics',
      subtitle: 'Real-time monitoring',
      data: {
        labels: Array.from({ length: 30 }, (_, i) => `${30 - i}s`),
        datasets: [
          {
            id: 'cpu',
            label: 'CPU %',
            data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 30) + 50),
            color: '#ef4444',
            streaming: true
          },
          {
            id: 'memory',
            label: 'Memory %',
            data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 20) + 60),
            color: '#3b82f6',
            streaming: true
          }
        ]
      },
      refreshRate: 1000,
      animated: true
    }
  ],
  realtime: true,
  updateInterval: 1000,
  theme: 'dark'
};

// Example 3: E-commerce Analytics
export const ecommerceAnalytics: RealtimeAnalyticsDashboardProps = {
  title: '🛍️ E-commerce Analytics',
  subtitle: 'Real-time sales tracking',
  metrics: [
    {
      id: 'revenue-today',
      name: 'Revenue Today',
      value: 125430,
      unit: '$',
      previousValue: 98765,
      change: 27.01,
      changeType: 'increase',
      updateInterval: 5000
    },
    {
      id: 'orders',
      name: 'Orders',
      value: 456,
      previousValue: 398,
      change: 14.57,
      changeType: 'increase',
      updateInterval: 3000
    },
    {
      id: 'cart-abandonment',
      name: 'Cart Abandonment',
      value: 23.4,
      unit: '%',
      previousValue: 28.6,
      change: -18.18,
      changeType: 'decrease',
      updateInterval: 10000
    },
    {
      id: 'avg-order-value',
      name: 'Avg Order Value',
      value: 275,
      unit: '$',
      previousValue: 248,
      change: 10.89,
      changeType: 'increase',
      updateInterval: 5000
    }
  ],
  funnels: [
    {
      id: 'shopping',
      name: 'Product Browse',
      value: 25000,
      percentage: 100,
      icon: '🔍',
      color: '#6366f1'
    },
    {
      id: 'product-detail',
      name: 'Product Detail',
      value: 15000,
      percentage: 60,
      dropoff: 40,
      icon: '📦',
      color: '#10b981'
    },
    {
      id: 'add-cart',
      name: 'Add to Cart',
      value: 6000,
      percentage: 24,
      dropoff: 60,
      icon: '🛒',
      color: '#f59e0b'
    },
    {
      id: 'checkout-start',
      name: 'Checkout',
      value: 3000,
      percentage: 12,
      dropoff: 50,
      icon: '📝',
      color: '#ef4444'
    },
    {
      id: 'payment',
      name: 'Payment',
      value: 2100,
      percentage: 8.4,
      dropoff: 30,
      icon: '💳',
      color: '#8b5cf6'
    },
    {
      id: 'confirmation',
      name: 'Order Complete',
      value: 1890,
      percentage: 7.56,
      dropoff: 10,
      icon: '✅',
      color: '#10b981'
    }
  ],
  traffic: {
    currentVisitors: 3456,
    pageViews: 45678,
    uniqueVisitors: 12345,
    bounceRate: 28.5,
    avgSessionDuration: 456,
    pagesPerSession: 6.7,
    newVsReturning: {
      new: 45,
      returning: 55
    },
    devices: {
      desktop: 42,
      mobile: 48,
      tablet: 10
    },
    browsers: {},
    countries: {},
    referrers: [
      { source: 'Google Shopping', count: 5678, percentage: 35 },
      { source: 'Facebook Ads', count: 4567, percentage: 28 },
      { source: 'Instagram', count: 3456, percentage: 21 },
      { source: 'Email Campaign', count: 2345, percentage: 14 },
      { source: 'Direct', count: 345, percentage: 2 }
    ],
    topPages: [
      { path: '/products/bestseller-1', views: 8765, uniqueViews: 6543, avgTime: 234 },
      { path: '/products/new-arrival', views: 6543, uniqueViews: 5432, avgTime: 189 },
      { path: '/sale', views: 5432, uniqueViews: 4321, avgTime: 167 },
      { path: '/categories/electronics', views: 4321, uniqueViews: 3210, avgTime: 145 },
      { path: '/cart', views: 3210, uniqueViews: 2345, avgTime: 89 }
    ]
  },
  realtime: true,
  theme: 'light'
};

// Example 4: Social Media Analytics
export const socialMediaAnalytics: RealtimeAnalyticsDashboardProps = {
  title: '📱 Social Media Analytics',
  subtitle: 'Real-time engagement tracking',
  metrics: [
    {
      id: 'followers',
      name: 'Total Followers',
      value: 125678,
      previousValue: 124890,
      change: 0.63,
      changeType: 'increase',
      updateInterval: 10000
    },
    {
      id: 'engagement-rate',
      name: 'Engagement Rate',
      value: 4.8,
      unit: '%',
      previousValue: 4.2,
      change: 14.29,
      changeType: 'increase',
      trend: [3.8, 4.0, 4.2, 4.3, 4.5, 4.7, 4.8],
      sparkline: true,
      updateInterval: 5000
    },
    {
      id: 'mentions',
      name: 'Mentions/hr',
      value: 234,
      previousValue: 198,
      change: 18.18,
      changeType: 'increase',
      updateInterval: 2000
    },
    {
      id: 'sentiment',
      name: 'Sentiment Score',
      value: 82,
      unit: '/100',
      status: 'normal',
      threshold: { warning: 60, critical: 40 },
      updateInterval: 5000
    }
  ],
  events: Array.from({ length: 30 }, (_, i) => ({
    id: `social-${i}`,
    type: ['like', 'share', 'comment', 'mention', 'follow'][Math.floor(Math.random() * 5)],
    category: 'social',
    action: `User interaction ${i}`,
    userId: `user-${Math.floor(Math.random() * 1000)}`,
    sessionId: `session-${Math.floor(Math.random() * 100)}`,
    timestamp: new Date(Date.now() - Math.random() * 3600000),
    severity: 'info'
  })),
  charts: [
    {
      id: 'engagement-timeline',
      type: 'area',
      title: 'Engagement Timeline',
      subtitle: 'Interactions per minute',
      data: {
        labels: Array.from({ length: 60 }, (_, i) => `${60 - i}m`),
        datasets: [
          {
            id: 'likes',
            label: 'Likes',
            data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 100) + 200),
            backgroundColor: '#ef4444',
            streaming: true
          },
          {
            id: 'shares',
            label: 'Shares',
            data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 50) + 50),
            backgroundColor: '#3b82f6',
            streaming: true
          },
          {
            id: 'comments',
            label: 'Comments',
            data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 30) + 20),
            backgroundColor: '#10b981',
            streaming: true
          }
        ]
      },
      config: {
        stacked: true,
        smooth: true,
        gradient: true
      },
      refreshRate: 2000,
      animated: true
    }
  ],
  realtime: true,
  updateInterval: 2000,
  theme: 'dark'
};

// Example 5: Minimal Real-time Dashboard
export const minimalRealtimeDashboard: RealtimeAnalyticsDashboardProps = {
  title: 'Analytics',
  metrics: sampleMetrics.slice(0, 2),
  charts: sampleCharts.slice(0, 1),
  realtime: true,
  updateInterval: 5000,
  theme: 'light',
  showHeader: true,
  showTimeRange: false,
  showFilters: false,
  showRefresh: false,
  showExport: false
};

// Export all examples
export const realtimeAnalyticsExamples = {
  full: fullRealtimeAnalytics,
  performance: performanceMonitoring,
  ecommerce: ecommerceAnalytics,
  social: socialMediaAnalytics,
  minimal: minimalRealtimeDashboard
};