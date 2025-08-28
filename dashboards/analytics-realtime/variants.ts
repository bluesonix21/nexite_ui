/**
 * @fileoverview Real-time Analytics Dashboard component variants and styling configurations
 */

import { 
  RealtimeMetric, 
  LiveChart, 
  PerformanceMetric,
  FunnelStage,
  EventStreamItem 
} from './types';

/**
 * Dashboard themes
 */
export const dashboardThemes = {
  light: {
    background: 'bg-gray-50',
    surface: 'bg-white',
    text: 'text-gray-900',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50'
  },
  dark: {
    background: 'bg-gray-900',
    surface: 'bg-gray-800',
    text: 'text-white',
    border: 'border-gray-700',
    hover: 'hover:bg-gray-700'
  },
  midnight: {
    background: 'bg-slate-950',
    surface: 'bg-slate-900',
    text: 'text-slate-100',
    border: 'border-slate-800',
    hover: 'hover:bg-slate-800'
  }
};

/**
 * Metric card styles
 */
export const metricCardStyles = {
  default: `
    p-6 bg-white dark:bg-gray-800 rounded-xl
    border border-gray-200 dark:border-gray-700
    hover:shadow-lg transition-all duration-200
  `,
  glass: `
    p-6 bg-white/80 dark:bg-gray-900/80
    backdrop-blur-lg rounded-xl
    border border-gray-200/50 dark:border-gray-700/50
    shadow-xl
  `,
  gradient: `
    p-6 rounded-xl
    bg-gradient-to-br from-primary/10 to-secondary/10
    border border-primary/20
    hover:from-primary/20 hover:to-secondary/20
    transition-all duration-200
  `,
  minimal: `
    p-4 bg-transparent
    border-b border-gray-200 dark:border-gray-700
  `
};

/**
 * Chart color schemes
 */
export const chartColorSchemes = {
  default: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'],
  vibrant: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'],
  monochrome: ['#1a1a1a', '#333333', '#4d4d4d', '#666666', '#808080', '#999999', '#b3b3b3', '#cccccc'],
  ocean: ['#006BA6', '#0496FF', '#38B6FF', '#5CE1E6', '#7ED7C1', '#B6E5D8', '#D4F1F4', '#EAF9FF'],
  sunset: ['#FF6B35', '#F77B71', '#FF9F1C', '#FFBF69', '#CBF3F0', '#2EC4B6', '#264653', '#2A9D8F'],
  neon: ['#FF00FF', '#00FFFF', '#FFFF00', '#FF00AA', '#00FF00', '#FF5500', '#AA00FF', '#00AAFF']
};

/**
 * Animation configurations
 */
export const animations = {
  pulse: 'animate-pulse',
  spin: 'animate-spin',
  bounce: 'animate-bounce',
  fadeIn: 'animate-fade-in',
  slideUp: 'animate-slide-up',
  scaleIn: 'animate-scale-in',
  shimmer: 'animate-shimmer'
};

/**
 * Real-time status indicators
 */
export const statusIndicators = {
  live: `
    <span class="flex items-center">
      <span class="relative flex h-3 w-3 mr-2">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
      </span>
      <span class="text-xs font-medium text-green-600 dark:text-green-400">LIVE</span>
    </span>
  `,
  
  streaming: `
    <span class="flex items-center">
      <svg class="animate-spin h-4 w-4 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span class="text-xs font-medium text-blue-600 dark:text-blue-400">Streaming</span>
    </span>
  `,
  
  updating: `
    <span class="flex items-center">
      <span class="mr-2">
        <span class="block w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
      </span>
      <span class="text-xs font-medium text-yellow-600 dark:text-yellow-400">Updating</span>
    </span>
  `,
  
  paused: `
    <span class="flex items-center">
      <span class="mr-2">
        <span class="block w-2 h-2 bg-gray-500 rounded-full"></span>
      </span>
      <span class="text-xs font-medium text-gray-600 dark:text-gray-400">Paused</span>
    </span>
  `
};

/**
 * Performance status colors
 */
export const performanceColors = {
  healthy: 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20',
  degraded: 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20',
  unhealthy: 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20'
};

/**
 * Sample real-time metrics
 */
export const sampleMetrics: RealtimeMetric[] = [
  {
    id: 'active-users',
    name: 'Active Users',
    value: 1234,
    previousValue: 1156,
    change: 6.7,
    changeType: 'increase',
    trend: [1100, 1120, 1150, 1156, 1180, 1200, 1234],
    sparkline: true,
    updateInterval: 5000,
    status: 'normal'
  },
  {
    id: 'requests-per-second',
    name: 'Requests/sec',
    value: 8456,
    unit: 'req/s',
    threshold: { warning: 10000, critical: 15000 },
    status: 'normal',
    updateInterval: 1000
  },
  {
    id: 'response-time',
    name: 'Avg Response Time',
    value: 145,
    unit: 'ms',
    previousValue: 152,
    change: -4.6,
    changeType: 'decrease',
    threshold: { warning: 200, critical: 500 },
    status: 'normal',
    updateInterval: 2000
  },
  {
    id: 'error-rate',
    name: 'Error Rate',
    value: 0.23,
    unit: '%',
    previousValue: 0.45,
    change: -48.9,
    changeType: 'decrease',
    threshold: { warning: 1, critical: 5 },
    status: 'normal',
    updateInterval: 5000
  }
];

/**
 * Sample live charts
 */
export const sampleCharts: LiveChart[] = [
  {
    id: 'traffic-flow',
    type: 'line',
    title: 'Real-time Traffic Flow',
    subtitle: 'Requests per second over time',
    data: {
      labels: Array.from({ length: 20 }, (_, i) => `${i}s ago`).reverse(),
      datasets: [
        {
          id: 'requests',
          label: 'Requests',
          data: Array.from({ length: 20 }, () => Math.floor(Math.random() * 5000) + 5000),
          color: '#6366f1',
          streaming: true
        }
      ]
    },
    config: {
      showLegend: false,
      showGrid: true,
      smooth: true,
      animated: true
    },
    refreshRate: 1000,
    maxDataPoints: 60,
    animated: true
  },
  {
    id: 'response-distribution',
    type: 'bar',
    title: 'Response Time Distribution',
    subtitle: 'Last 60 seconds',
    data: {
      labels: ['0-50ms', '50-100ms', '100-200ms', '200-500ms', '500ms+'],
      datasets: [
        {
          id: 'distribution',
          label: 'Requests',
          data: [2345, 3456, 1234, 456, 89],
          backgroundColor: '#10b981'
        }
      ]
    },
    refreshRate: 5000,
    animated: true
  }
];

/**
 * Sample performance metrics
 */
export const samplePerformance: PerformanceMetric[] = [
  {
    id: 'api-gateway',
    category: 'api',
    name: 'API Gateway',
    responseTime: 45,
    throughput: 12345,
    errorRate: 0.12,
    successRate: 99.88,
    p50: 35,
    p95: 85,
    p99: 145,
    availability: 99.99,
    trend: 'stable',
    health: 'healthy'
  },
  {
    id: 'database-primary',
    category: 'database',
    name: 'Primary Database',
    responseTime: 12,
    throughput: 8976,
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
    id: 'cache-redis',
    category: 'cache',
    name: 'Redis Cache',
    responseTime: 2,
    throughput: 45678,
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
    id: 'cdn-cloudflare',
    category: 'cdn',
    name: 'CloudFlare CDN',
    responseTime: 18,
    throughput: 98765,
    errorRate: 0.05,
    successRate: 99.95,
    availability: 99.99,
    trend: 'stable',
    health: 'healthy'
  }
];

/**
 * Sample conversion funnel
 */
export const sampleFunnel: FunnelStage[] = [
  {
    id: 'landing',
    name: 'Landing Page',
    value: 10000,
    percentage: 100,
    icon: '🏠',
    color: '#6366f1'
  },
  {
    id: 'signup',
    name: 'Sign Up',
    value: 3500,
    percentage: 35,
    dropoff: 65,
    icon: '✍️',
    color: '#10b981'
  },
  {
    id: 'activation',
    name: 'Activation',
    value: 2100,
    percentage: 21,
    dropoff: 40,
    icon: '🚀',
    color: '#f59e0b'
  },
  {
    id: 'purchase',
    name: 'Purchase',
    value: 840,
    percentage: 8.4,
    dropoff: 60,
    icon: '💳',
    color: '#ef4444'
  },
  {
    id: 'retention',
    name: 'Retention',
    value: 672,
    percentage: 6.72,
    dropoff: 20,
    icon: '🔄',
    color: '#8b5cf6'
  }
];

/**
 * Sample event stream
 */
export const generateEventStream = (count: number = 20): EventStreamItem[] => {
  const eventTypes = ['page_view', 'click', 'form_submit', 'purchase', 'error', 'api_call'];
  const categories = ['user', 'system', 'performance', 'security', 'business'];
  const severities: Array<'info' | 'warning' | 'error' | 'critical'> = ['info', 'warning', 'error', 'critical'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: `event-${i}`,
    type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
    action: `Action ${i}`,
    value: Math.random() * 1000,
    userId: `user-${Math.floor(Math.random() * 100)}`,
    sessionId: `session-${Math.floor(Math.random() * 50)}`,
    timestamp: new Date(Date.now() - Math.random() * 3600000),
    severity: severities[Math.floor(Math.random() * severities.length)]
  }));
};

/**
 * Widget layouts
 */
export const widgetLayouts = {
  default: [
    { id: 'metrics', x: 0, y: 0, w: 12, h: 2 },
    { id: 'main-chart', x: 0, y: 2, w: 8, h: 4 },
    { id: 'events', x: 8, y: 2, w: 4, h: 4 },
    { id: 'performance', x: 0, y: 6, w: 6, h: 3 },
    { id: 'funnel', x: 6, y: 6, w: 6, h: 3 }
  ],
  
  compact: [
    { id: 'metrics', x: 0, y: 0, w: 12, h: 1 },
    { id: 'charts', x: 0, y: 1, w: 12, h: 3 },
    { id: 'tables', x: 0, y: 4, w: 12, h: 2 }
  ],
  
  focused: [
    { id: 'main-metric', x: 0, y: 0, w: 12, h: 1 },
    { id: 'main-visualization', x: 0, y: 1, w: 12, h: 6 },
    { id: 'supporting-data', x: 0, y: 7, w: 12, h: 2 }
  ]
};

/**
 * Time range presets
 */
export const timeRangePresets = {
  realtime: { label: 'Real-time', value: 'realtime', interval: 1000 },
  '1h': { label: 'Last Hour', value: '1h', interval: 5000 },
  '24h': { label: 'Last 24 Hours', value: '24h', interval: 60000 },
  '7d': { label: 'Last 7 Days', value: '7d', interval: 300000 },
  '30d': { label: 'Last 30 Days', value: '30d', interval: 900000 }
};

/**
 * Export formats
 */
export const exportFormats = [
  { id: 'pdf', label: 'PDF Report', icon: '📄' },
  { id: 'csv', label: 'CSV Data', icon: '📊' },
  { id: 'json', label: 'JSON Export', icon: '{ }' },
  { id: 'png', label: 'PNG Image', icon: '🖼️' }
];

export const realtimeAnalyticsVariants = {
  themes: dashboardThemes,
  styles: {
    metricCards: metricCardStyles,
    status: statusIndicators,
    performance: performanceColors,
    animations
  },
  colorSchemes: chartColorSchemes,
  data: {
    metrics: sampleMetrics,
    charts: sampleCharts,
    performance: samplePerformance,
    funnel: sampleFunnel,
    eventStream: generateEventStream
  },
  layouts: widgetLayouts,
  presets: {
    timeRanges: timeRangePresets,
    exports: exportFormats
  }
};