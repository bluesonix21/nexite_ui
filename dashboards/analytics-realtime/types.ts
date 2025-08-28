/**
 * @fileoverview TypeScript interfaces for Real-time Analytics Dashboard component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Real-time metric data
 */
export interface RealtimeMetric {
  id: string;
  name: string;
  value: number;
  previousValue?: number;
  unit?: string;
  change?: number;
  changeType?: 'increase' | 'decrease' | 'stable';
  trend?: number[];
  sparkline?: boolean;
  updateInterval?: number;
  threshold?: {
    warning?: number;
    critical?: number;
  };
  status?: 'normal' | 'warning' | 'critical';
  lastUpdated?: Date | string;
}

/**
 * Live chart configuration
 */
export interface LiveChart {
  id: string;
  type: 'line' | 'bar' | 'area' | 'scatter' | 'heatmap' | 'gauge' | 'radar';
  title: string;
  subtitle?: string;
  data: ChartDataStream;
  config?: ChartConfig;
  refreshRate?: number;
  maxDataPoints?: number;
  animated?: boolean;
  interactive?: boolean;
}

/**
 * Chart data stream
 */
export interface ChartDataStream {
  labels?: string[];
  datasets: Array<{
    id: string;
    label: string;
    data: number[];
    color?: string;
    backgroundColor?: string;
    borderColor?: string;
    streaming?: boolean;
    buffer?: number[];
  }>;
  timestamp?: Date | string;
}

/**
 * Chart configuration
 */
export interface ChartConfig {
  showLegend?: boolean;
  showGrid?: boolean;
  showTooltip?: boolean;
  smooth?: boolean;
  stacked?: boolean;
  gradient?: boolean;
  responsive?: boolean;
  maintainAspectRatio?: boolean;
  scales?: {
    x?: any;
    y?: any;
  };
  plugins?: any;
}

/**
 * Performance metric
 */
export interface PerformanceMetric {
  id: string;
  category: 'api' | 'database' | 'cache' | 'cdn' | 'server' | 'client';
  name: string;
  responseTime: number;
  throughput?: number;
  errorRate?: number;
  successRate?: number;
  p50?: number;
  p95?: number;
  p99?: number;
  availability?: number;
  trend?: 'improving' | 'degrading' | 'stable';
  health?: 'healthy' | 'degraded' | 'unhealthy';
}

/**
 * Traffic analytics
 */
export interface TrafficAnalytics {
  currentVisitors: number;
  pageViews: number;
  uniqueVisitors: number;
  bounceRate: number;
  avgSessionDuration: number;
  pagesPerSession: number;
  newVsReturning: {
    new: number;
    returning: number;
  };
  devices: {
    desktop: number;
    mobile: number;
    tablet: number;
  };
  browsers: Record<string, number>;
  countries: Record<string, number>;
  referrers: Array<{
    source: string;
    count: number;
    percentage: number;
  }>;
  topPages: Array<{
    path: string;
    views: number;
    uniqueViews: number;
    avgTime: number;
  }>;
}

/**
 * Conversion funnel stage
 */
export interface FunnelStage {
  id: string;
  name: string;
  value: number;
  percentage: number;
  dropoff?: number;
  icon?: string;
  color?: string;
}

/**
 * Event stream item
 */
export interface EventStreamItem {
  id: string;
  type: string;
  category?: string;
  action: string;
  label?: string;
  value?: any;
  userId?: string;
  sessionId?: string;
  timestamp: Date | string;
  metadata?: Record<string, any>;
  severity?: 'info' | 'warning' | 'error' | 'critical';
}

/**
 * Geographic data point
 */
export interface GeoDataPoint {
  country?: string;
  region?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  value: number;
  label?: string;
  metadata?: Record<string, any>;
}

/**
 * Heatmap data
 */
export interface HeatmapData {
  id: string;
  type: 'click' | 'scroll' | 'attention' | 'movement';
  pageUrl: string;
  data: Array<{
    x: number;
    y: number;
    value: number;
  }>;
  resolution?: {
    width: number;
    height: number;
  };
  timestamp?: Date | string;
}

/**
 * A/B test data
 */
export interface ABTestData {
  id: string;
  name: string;
  status: 'running' | 'completed' | 'paused';
  variants: Array<{
    id: string;
    name: string;
    visitors: number;
    conversions: number;
    conversionRate: number;
    confidence?: number;
    isWinner?: boolean;
  }>;
  startDate: Date | string;
  endDate?: Date | string;
  significance?: number;
}

/**
 * User behavior flow
 */
export interface UserFlow {
  id: string;
  name: string;
  steps: Array<{
    id: string;
    name: string;
    users: number;
    dropoff?: number;
    avgTime?: number;
    nextSteps?: Array<{
      id: string;
      name: string;
      percentage: number;
    }>;
  }>;
  completionRate: number;
  avgCompletionTime: number;
}

/**
 * Alert configuration
 */
export interface AlertConfig {
  id: string;
  name: string;
  metric: string;
  condition: 'above' | 'below' | 'equals' | 'change';
  threshold: number;
  duration?: number;
  enabled: boolean;
  notifications?: {
    email?: boolean;
    sms?: boolean;
    webhook?: boolean;
    push?: boolean;
  };
  lastTriggered?: Date | string;
}

/**
 * Dashboard filter
 */
export interface DashboardFilter {
  id: string;
  type: 'date' | 'segment' | 'dimension' | 'metric';
  label: string;
  value: any;
  options?: Array<{
    value: any;
    label: string;
    count?: number;
  }>;
  multiple?: boolean;
  required?: boolean;
}

/**
 * Widget configuration
 */
export interface AnalyticsWidget {
  id: string;
  type: 'metric' | 'chart' | 'map' | 'table' | 'funnel' | 'flow' | 'heatmap' | 'stream';
  title: string;
  subtitle?: string;
  size: 'small' | 'medium' | 'large' | 'full';
  position?: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
  refreshInterval?: number;
  dataSource?: string;
  config?: any;
  visible?: boolean;
  locked?: boolean;
}

/**
 * Data source configuration
 */
export interface DataSource {
  id: string;
  type: 'api' | 'websocket' | 'database' | 'stream' | 'mock';
  name: string;
  url?: string;
  credentials?: {
    apiKey?: string;
    token?: string;
    username?: string;
    password?: string;
  };
  polling?: {
    enabled: boolean;
    interval: number;
  };
  streaming?: {
    enabled: boolean;
    protocol?: 'ws' | 'sse' | 'long-polling';
  };
  status?: 'connected' | 'disconnected' | 'error' | 'connecting';
}

/**
 * Real-time Analytics Dashboard properties
 */
export interface RealtimeAnalyticsDashboardProps extends BaseComponentProps {
  /** Dashboard title */
  title?: string;
  
  /** Dashboard subtitle */
  subtitle?: string;
  
  /** Real-time metrics */
  metrics?: RealtimeMetric[];
  
  /** Live charts */
  charts?: LiveChart[];
  
  /** Performance metrics */
  performance?: PerformanceMetric[];
  
  /** Traffic analytics */
  traffic?: TrafficAnalytics;
  
  /** Conversion funnels */
  funnels?: FunnelStage[];
  
  /** Event stream */
  events?: EventStreamItem[];
  
  /** Geographic data */
  geoData?: GeoDataPoint[];
  
  /** Heatmap data */
  heatmaps?: HeatmapData[];
  
  /** A/B tests */
  abTests?: ABTestData[];
  
  /** User flows */
  userFlows?: UserFlow[];
  
  /** Alerts configuration */
  alerts?: AlertConfig[];
  
  /** Dashboard filters */
  filters?: DashboardFilter[];
  
  /** Widgets configuration */
  widgets?: AnalyticsWidget[];
  
  /** Data sources */
  dataSources?: DataSource[];
  
  /** Update interval (ms) */
  updateInterval?: number;
  
  /** Enable real-time updates */
  realtime?: boolean;
  
  /** WebSocket URL */
  websocketUrl?: string;
  
  /** API endpoints */
  endpoints?: {
    metrics?: string;
    charts?: string;
    events?: string;
    traffic?: string;
    performance?: string;
  };
  
  /** Theme */
  theme?: 'light' | 'dark' | 'auto';
  
  /** Color scheme */
  colorScheme?: string[];
  
  /** Show header */
  showHeader?: boolean;
  
  /** Show filters */
  showFilters?: boolean;
  
  /** Show time range */
  showTimeRange?: boolean;
  
  /** Time range */
  timeRange?: {
    start?: Date | string;
    end?: Date | string;
    preset?: 'realtime' | '1h' | '24h' | '7d' | '30d' | 'custom';
  };
  
  /** Show refresh button */
  showRefresh?: boolean;
  
  /** Show fullscreen */
  showFullscreen?: boolean;
  
  /** Show export */
  showExport?: boolean;
  
  /** Enable animations */
  animations?: boolean;
  
  /** Enable interactions */
  interactions?: boolean;
  
  /** Auto-play */
  autoPlay?: boolean;
  
  /** Container classes */
  containerClassName?: string;
  
  /** Dashboard ID */
  dashboardId?: string;
  
  /** Event handlers */
  onMetricUpdate?: (metric: RealtimeMetric) => void;
  onChartUpdate?: (chart: LiveChart) => void;
  onEventReceived?: (event: EventStreamItem) => void;
  onAlertTriggered?: (alert: AlertConfig) => void;
  onFilterChange?: (filters: DashboardFilter[]) => void;
  onTimeRangeChange?: (range: any) => void;
  onWidgetAction?: (widgetId: string, action: string) => void;
  onDataSourceConnect?: (source: DataSource) => void;
  onDataSourceDisconnect?: (source: DataSource) => void;
  onExport?: (format: string) => void;
}