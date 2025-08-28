/**
 * @component Real-time Analytics Dashboard
 * @description Live data streaming analytics dashboard with real-time metrics and visualizations
 * @category dashboards
 * @usage analytics, real-time, monitoring, metrics, streaming, live-data, performance
 * @style default, dark, midnight, glass, minimal, modern
 * @responsive mobile-first design, responsive grid, adaptive layouts
 * @dependencies tailwindcss, charts, websocket, real-time, streaming
 * @keywords analytics, real-time, dashboard, monitoring, metrics, streaming, live
 * @difficulty advanced
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { realtimeAnalyticsDashboardTemplate } from './template';
import { RealtimeAnalyticsDashboardProps } from './types';
import { realtimeAnalyticsVariants, sampleMetrics, sampleCharts, samplePerformance, sampleFunnel, generateEventStream } from './variants';

export const realtimeAnalyticsDashboardComponent: NexiteComponent<RealtimeAnalyticsDashboardProps> = {
  // Basic Information
  id: 'nx-dashboards-analytics-realtime',
  label: 'Real-time Analytics Dashboard',
  category: 'dashboards',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    <circle cx="12" cy="12" r="1" class="animate-pulse"/>
  </svg>`,
  description: 'Real-time analytics dashboard with live data streaming',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A sophisticated real-time analytics dashboard featuring live data streaming, real-time metrics with sparklines and thresholds, interactive charts (line, bar, area, heatmap, gauge, radar), performance monitoring with latency metrics, traffic analytics with geographic distribution, conversion funnel visualization, event stream monitoring, WebSocket support for live updates, customizable refresh intervals, alert configurations, A/B testing results, user behavior flows, device and browser analytics, responsive grid layouts, dark/light theme support, data export capabilities, fullscreen mode, and comprehensive filtering options. Perfect for monitoring applications, analytics platforms, e-commerce tracking, performance monitoring, and any system requiring real-time data visualization.',
    
    keywords: [
      // Primary keywords
      'real-time-analytics', 'analytics-dashboard', 'live-dashboard',
      'streaming-dashboard', 'real-time-data', 'live-analytics',
      'monitoring-dashboard', 'metrics-dashboard',
      
      // Features
      'live-streaming', 'websocket-data', 'real-time-updates',
      'live-charts', 'streaming-charts', 'animated-charts',
      'sparklines', 'threshold-monitoring', 'alert-system',
      'performance-metrics', 'latency-tracking', 'throughput-monitoring',
      'error-rate-tracking', 'availability-monitoring',
      
      // Analytics types
      'traffic-analytics', 'user-analytics', 'behavior-analytics',
      'conversion-funnel', 'funnel-analysis', 'drop-off-analysis',
      'event-tracking', 'event-stream', 'activity-monitoring',
      'geographic-analytics', 'geo-distribution', 'heatmap-analytics',
      
      // Metrics
      'active-users', 'page-views', 'bounce-rate', 'session-duration',
      'conversion-rate', 'engagement-metrics', 'performance-indicators',
      'response-time', 'error-rate', 'success-rate', 'uptime',
      'p50-p95-p99', 'percentile-metrics', 'sla-monitoring',
      
      // Visualization
      'real-time-charts', 'live-graphs', 'streaming-visualization',
      'gauge-charts', 'radar-charts', 'heatmaps', 'time-series',
      'trend-analysis', 'sparkline-charts', 'mini-charts',
      
      // Technical
      'websocket', 'server-sent-events', 'polling', 'streaming-api',
      'auto-refresh', 'data-pipeline', 'event-driven', 'push-updates',
      'real-time-processing', 'stream-processing', 'live-connection',
      
      // Industries
      'saas-analytics', 'ecommerce-analytics', 'social-media-analytics',
      'iot-monitoring', 'devops-monitoring', 'apm-dashboard',
      'business-intelligence', 'operational-intelligence',
      
      // Use cases
      'application-monitoring', 'infrastructure-monitoring',
      'user-behavior-tracking', 'sales-tracking', 'marketing-analytics',
      'social-engagement', 'content-analytics', 'campaign-tracking'
    ],
    
    useCases: [
      'real-time-monitoring', 'analytics-dashboard', 'performance-monitoring',
      'traffic-analytics', 'user-analytics', 'conversion-tracking',
      'event-monitoring', 'system-monitoring', 'application-monitoring',
      'business-analytics', 'operational-dashboard', 'kpi-tracking',
      'live-reporting', 'streaming-analytics', 'iot-monitoring'
    ],
    
    styles: [
      'default', 'dark', 'midnight', 'glass',
      'minimal', 'modern', 'vibrant', 'monochrome',
      'neon', 'professional'
    ],
    
    variants: [
      'full-featured', 'performance-focused', 'ecommerce',
      'social-media', 'minimal', 'traffic-analytics',
      'conversion-focused', 'event-driven', 'geographic'
    ],
    
    difficulty: 'advanced',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'I need real-time analytics',
      'Create live dashboard',
      'Build streaming analytics',
      'Make real-time monitoring',
      'Add live metrics dashboard',
      'Create performance monitoring',
      'Build traffic analytics',
      'Make conversion funnel',
      'Add event stream monitoring',
      'Create live data visualization',
      'Build websocket dashboard',
      'Make streaming charts',
      'Add real-time updates',
      'Create activity monitoring',
      'Build user analytics',
      'Make engagement tracking',
      'Add system monitoring',
      'Create APM dashboard',
      'Build IoT monitoring',
      'Make operational dashboard'
    ],
    
    industries: [
      'technology', 'saas', 'e-commerce', 'finance',
      'media', 'gaming', 'iot', 'telecommunications',
      'healthcare', 'logistics', 'retail', 'marketing',
      'social-media', 'streaming', 'cloud-services', 'devops'
    ]
  },

  // Template & Rendering
  template: realtimeAnalyticsDashboardTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Real-time Analytics',
    subtitle: 'Live data streaming',
    metrics: sampleMetrics.slice(0, 4),
    charts: sampleCharts.slice(0, 2),
    performance: samplePerformance.slice(0, 3),
    funnels: sampleFunnel,
    events: generateEventStream(20),
    traffic: {
      currentVisitors: 1234,
      pageViews: 45678,
      uniqueVisitors: 12345,
      bounceRate: 35.6,
      avgSessionDuration: 234,
      pagesPerSession: 3.4,
      newVsReturning: {
        new: 60,
        returning: 40
      },
      devices: {
        desktop: 55,
        mobile: 38,
        tablet: 7
      },
      browsers: {},
      countries: {},
      referrers: [],
      topPages: []
    },
    realtime: true,
    updateInterval: 2000,
    theme: 'light',
    showHeader: true,
    showTimeRange: true,
    showRefresh: true,
    showFullscreen: true,
    showExport: true,
    animations: true,
    interactions: true
  },

  // Variants Configuration
  variants: realtimeAnalyticsVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    charts: true,
    metrics: true,
    themes: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'charts', 'websocket'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      title: '📊 Real-time Analytics Dashboard',
      subtitle: 'Live streaming data visualization',
      metrics: [
        {
          id: 'online-users',
          name: 'Online Users',
          value: 12456,
          previousValue: 11234,
          change: 10.88,
          changeType: 'increase',
          trend: [10000, 10500, 11000, 11234, 11500, 12000, 12456],
          sparkline: true,
          updateInterval: 1000,
          status: 'normal'
        },
        {
          id: 'requests-sec',
          name: 'Requests/sec',
          value: 8976,
          unit: 'req/s',
          threshold: { warning: 10000, critical: 15000 },
          status: 'normal',
          updateInterval: 500
        },
        {
          id: 'response-time',
          name: 'Response Time',
          value: 89,
          unit: 'ms',
          previousValue: 95,
          change: -6.32,
          changeType: 'decrease',
          threshold: { warning: 150, critical: 300 },
          status: 'normal',
          updateInterval: 1000
        },
        {
          id: 'error-rate',
          name: 'Error Rate',
          value: 0.12,
          unit: '%',
          previousValue: 0.18,
          change: -33.33,
          changeType: 'decrease',
          threshold: { warning: 1, critical: 5 },
          status: 'normal',
          updateInterval: 2000
        }
      ],
      charts: [
        {
          id: 'traffic-flow',
          type: 'line',
          title: '📈 Live Traffic Flow',
          subtitle: 'Real-time request monitoring',
          data: {
            labels: Array.from({ length: 60 }, (_, i) => `${60 - i}s`),
            datasets: [
              {
                id: 'incoming',
                label: 'Incoming',
                data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 2000) + 7000),
                color: '#6366f1',
                streaming: true,
                buffer: []
              },
              {
                id: 'processed',
                label: 'Processed',
                data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 2000) + 6800),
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
            animated: true,
            gradient: true
          },
          refreshRate: 1000,
          maxDataPoints: 60,
          animated: true,
          interactive: true
        },
        {
          id: 'geo-heatmap',
          type: 'heatmap',
          title: '🗺️ Geographic Activity',
          subtitle: 'User distribution by region',
          data: {
            datasets: [
              {
                id: 'geo-data',
                label: 'Active Users',
                data: Array.from({ length: 50 }, () => Math.floor(Math.random() * 5000))
              }
            ]
          },
          refreshRate: 5000,
          animated: true
        },
        {
          id: 'system-gauge',
          type: 'gauge',
          title: '⚡ System Health',
          subtitle: 'Overall performance score',
          data: {
            datasets: [
              {
                id: 'health-score',
                label: 'Health',
                data: [96.5]
              }
            ]
          },
          config: {
            showLegend: false
          },
          refreshRate: 3000,
          animated: true
        }
      ],
      performance: [
        {
          id: 'api',
          category: 'api',
          name: 'API Gateway',
          responseTime: 32,
          throughput: 18945,
          errorRate: 0.05,
          successRate: 99.95,
          p50: 25,
          p95: 65,
          p99: 125,
          availability: 99.99,
          trend: 'stable',
          health: 'healthy'
        },
        {
          id: 'db',
          category: 'database',
          name: 'PostgreSQL',
          responseTime: 8,
          throughput: 12456,
          errorRate: 0.01,
          successRate: 99.99,
          p50: 5,
          p95: 12,
          p99: 25,
          availability: 100,
          trend: 'improving',
          health: 'healthy'
        },
        {
          id: 'cache',
          category: 'cache',
          name: 'Redis',
          responseTime: 1,
          throughput: 89456,
          errorRate: 0,
          successRate: 100,
          p50: 0.5,
          p95: 2,
          p99: 4,
          availability: 100,
          trend: 'stable',
          health: 'healthy'
        },
        {
          id: 'cdn',
          category: 'cdn',
          name: 'CloudFlare',
          responseTime: 15,
          throughput: 234567,
          errorRate: 0.02,
          successRate: 99.98,
          availability: 99.99,
          trend: 'stable',
          health: 'healthy'
        },
        {
          id: 'ml-api',
          category: 'api',
          name: 'ML Service',
          responseTime: 156,
          throughput: 2345,
          errorRate: 0.8,
          successRate: 99.2,
          p50: 120,
          p95: 250,
          p99: 450,
          availability: 99.5,
          trend: 'degrading',
          health: 'degraded'
        }
      ],
      traffic: {
        currentVisitors: 15678,
        pageViews: 456789,
        uniqueVisitors: 89456,
        bounceRate: 28.5,
        avgSessionDuration: 456,
        pagesPerSession: 5.6,
        newVsReturning: {
          new: 58,
          returning: 42
        },
        devices: {
          desktop: 52,
          mobile: 41,
          tablet: 7
        },
        browsers: {
          'Chrome': 68,
          'Safari': 15,
          'Firefox': 9,
          'Edge': 6,
          'Other': 2
        },
        countries: {
          'United States': 38,
          'United Kingdom': 14,
          'Germany': 9,
          'Canada': 7,
          'Australia': 5,
          'Other': 27
        },
        referrers: [
          { source: 'Google', count: 45678, percentage: 48 },
          { source: 'Direct', count: 28456, percentage: 30 },
          { source: 'Social Media', count: 12345, percentage: 13 },
          { source: 'Email', count: 6789, percentage: 7 },
          { source: 'Other', count: 1890, percentage: 2 }
        ],
        topPages: [
          { path: '/dashboard', views: 89456, uniqueViews: 67890, avgTime: 234 },
          { path: '/analytics', views: 67890, uniqueViews: 45678, avgTime: 345 },
          { path: '/reports', views: 45678, uniqueViews: 34567, avgTime: 456 },
          { path: '/settings', views: 23456, uniqueViews: 18765, avgTime: 123 },
          { path: '/profile', views: 12345, uniqueViews: 9876, avgTime: 89 }
        ]
      },
      funnels: [
        {
          id: 'visit',
          name: 'Site Visit',
          value: 100000,
          percentage: 100,
          icon: '🌐',
          color: '#6366f1'
        },
        {
          id: 'engagement',
          name: 'Engagement',
          value: 45000,
          percentage: 45,
          dropoff: 55,
          icon: '👆',
          color: '#10b981'
        },
        {
          id: 'signup',
          name: 'Sign Up',
          value: 15000,
          percentage: 15,
          dropoff: 66.67,
          icon: '✍️',
          color: '#f59e0b'
        },
        {
          id: 'activation',
          name: 'Activation',
          value: 9000,
          percentage: 9,
          dropoff: 40,
          icon: '🚀',
          color: '#ef4444'
        },
        {
          id: 'retention',
          name: 'Retention',
          value: 7200,
          percentage: 7.2,
          dropoff: 20,
          icon: '🔄',
          color: '#8b5cf6'
        }
      ],
      events: generateEventStream(100),
      alerts: [
        {
          id: 'traffic-spike',
          name: 'Traffic Spike Detection',
          metric: 'page_views',
          condition: 'above',
          threshold: 500000,
          duration: 300,
          enabled: true,
          notifications: {
            email: true,
            push: true,
            webhook: true
          }
        },
        {
          id: 'high-error-rate',
          name: 'High Error Rate',
          metric: 'error_rate',
          condition: 'above',
          threshold: 2,
          duration: 60,
          enabled: true,
          notifications: {
            email: true,
            sms: true,
            push: true
          }
        },
        {
          id: 'slow-response',
          name: 'Slow Response Time',
          metric: 'response_time',
          condition: 'above',
          threshold: 300,
          duration: 120,
          enabled: true,
          notifications: {
            email: true,
            webhook: true
          }
        }
      ],
      realtime: true,
      updateInterval: 1000,
      websocketUrl: 'wss://analytics.nexite.io/realtime',
      theme: 'light',
      colorScheme: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'],
      showHeader: true,
      showFilters: true,
      showTimeRange: true,
      timeRange: {
        preset: 'realtime'
      },
      showRefresh: true,
      showFullscreen: true,
      showExport: true,
      animations: true,
      interactions: true,
      autoPlay: true
    },
    containerClasses: 'min-h-screen',
    description: 'Advanced real-time analytics with live data streaming and visualizations'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['analytics', 'real-time', 'dashboard', 'monitoring', 'streaming', 'live', 'websocket']
};

export default realtimeAnalyticsDashboardComponent;

// Export types for external use
export type { 
  RealtimeAnalyticsDashboardProps,
  RealtimeMetric,
  LiveChart,
  ChartDataStream,
  ChartConfig,
  PerformanceMetric,
  TrafficAnalytics,
  FunnelStage,
  EventStreamItem,
  GeoDataPoint,
  HeatmapData,
  ABTestData,
  UserFlow,
  AlertConfig,
  DashboardFilter,
  AnalyticsWidget,
  DataSource
} from './types';
export { realtimeAnalyticsVariants, sampleMetrics, sampleCharts, samplePerformance, sampleFunnel, generateEventStream } from './variants';
export { realtimeAnalyticsDashboardTemplate } from './template';
export { realtimeAnalyticsExamples } from './examples';