/**
 * @fileoverview TypeScript interfaces for Statistics Dashboard component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Statistic metric data
 */
export interface StatisticMetric {
  /** Metric ID */
  id: string;
  
  /** Metric label */
  label: string;
  
  /** Current value */
  value: number | string;
  
  /** Previous value for comparison */
  previousValue?: number | string;
  
  /** Value format */
  format?: 'number' | 'currency' | 'percentage' | 'decimal' | 'time' | 'custom';
  
  /** Currency code (for currency format) */
  currency?: string;
  
  /** Decimal places */
  decimals?: number;
  
  /** Custom format function */
  customFormat?: (value: any) => string;
  
  /** Unit (e.g., 'users', 'GB', 'ms') */
  unit?: string;
  
  /** Change value */
  change?: number;
  
  /** Change type */
  changeType?: 'increase' | 'decrease' | 'neutral';
  
  /** Trend data points */
  trend?: number[];
  
  /** Target value */
  target?: number;
  
  /** Progress percentage */
  progress?: number;
  
  /** Icon */
  icon?: string;
  
  /** Color */
  color?: string;
  
  /** Description */
  description?: string;
  
  /** Last updated */
  lastUpdated?: string | Date;
  
  /** Click handler */
  onClick?: () => void;
}

/**
 * Chart data configuration
 */
export interface ChartData {
  /** Chart type */
  type: 'line' | 'bar' | 'pie' | 'donut' | 'area' | 'scatter' | 'radar' | 'heatmap' | 'gauge';
  
  /** Chart title */
  title?: string;
  
  /** Chart subtitle */
  subtitle?: string;
  
  /** Data labels */
  labels: string[];
  
  /** Data series */
  series: ChartSeries[];
  
  /** Chart options */
  options?: {
    showLegend?: boolean;
    showGrid?: boolean;
    showTooltip?: boolean;
    showDataLabels?: boolean;
    stacked?: boolean;
    smooth?: boolean;
    animated?: boolean;
    interactive?: boolean;
  };
  
  /** Color scheme */
  colors?: string[];
  
  /** Height */
  height?: number | string;
  
  /** Refresh interval (ms) */
  refreshInterval?: number;
}

/**
 * Chart series data
 */
export interface ChartSeries {
  /** Series name */
  name: string;
  
  /** Data points */
  data: number[];
  
  /** Series color */
  color?: string;
  
  /** Series type (for mixed charts) */
  type?: 'line' | 'bar' | 'area';
  
  /** Y-axis ID */
  yAxisId?: string;
}

/**
 * Widget configuration
 */
export interface DashboardWidget {
  /** Widget ID */
  id: string;
  
  /** Widget type */
  type: 'metric' | 'chart' | 'table' | 'list' | 'progress' | 'activity' | 'custom';
  
  /** Widget title */
  title?: string;
  
  /** Widget subtitle */
  subtitle?: string;
  
  /** Grid position */
  gridPosition?: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
  
  /** Widget size */
  size?: 'small' | 'medium' | 'large' | 'full';
  
  /** Widget data */
  data?: any;
  
  /** Metric data (for metric widget) */
  metric?: StatisticMetric;
  
  /** Chart data (for chart widget) */
  chart?: ChartData;
  
  /** Table data (for table widget) */
  table?: TableData;
  
  /** List data (for list widget) */
  list?: ListData;
  
  /** Progress data (for progress widget) */
  progress?: ProgressData;
  
  /** Activity data (for activity widget) */
  activity?: ActivityData;
  
  /** Custom content */
  customContent?: string;
  
  /** Refresh interval */
  refreshInterval?: number;
  
  /** Loading state */
  loading?: boolean;
  
  /** Error state */
  error?: string;
  
  /** Widget actions */
  actions?: WidgetAction[];
  
  /** Widget style */
  style?: WidgetStyle;
}

/**
 * Table data configuration
 */
export interface TableData {
  /** Table columns */
  columns: {
    key: string;
    label: string;
    sortable?: boolean;
    align?: 'left' | 'center' | 'right';
    format?: (value: any) => string;
  }[];
  
  /** Table rows */
  rows: Record<string, any>[];
  
  /** Pagination */
  pagination?: {
    enabled: boolean;
    pageSize: number;
    currentPage: number;
    totalPages: number;
  };
  
  /** Sorting */
  sorting?: {
    key: string;
    order: 'asc' | 'desc';
  };
  
  /** Searchable */
  searchable?: boolean;
  
  /** Striped rows */
  striped?: boolean;
  
  /** Hover effect */
  hoverable?: boolean;
}

/**
 * List data configuration
 */
export interface ListData {
  /** List items */
  items: {
    id: string;
    title: string;
    subtitle?: string;
    value?: string | number;
    icon?: string;
    avatar?: string;
    badge?: string;
    timestamp?: string;
    onClick?: () => void;
  }[];
  
  /** List style */
  style?: 'simple' | 'detailed' | 'timeline' | 'activity';
  
  /** Show dividers */
  dividers?: boolean;
  
  /** Max items to show */
  maxItems?: number;
  
  /** Show more link */
  showMore?: {
    text: string;
    onClick: () => void;
  };
}

/**
 * Progress data configuration
 */
export interface ProgressData {
  /** Progress items */
  items: {
    label: string;
    value: number;
    max: number;
    color?: string;
    icon?: string;
    showPercentage?: boolean;
  }[];
  
  /** Progress style */
  style?: 'bar' | 'circular' | 'radial' | 'step';
  
  /** Animation */
  animated?: boolean;
  
  /** Show labels */
  showLabels?: boolean;
}

/**
 * Activity data configuration
 */
export interface ActivityData {
  /** Activity items */
  items: {
    id: string;
    user?: {
      name: string;
      avatar?: string;
    };
    action: string;
    target?: string;
    timestamp: string | Date;
    icon?: string;
    color?: string;
  }[];
  
  /** Activity style */
  style?: 'feed' | 'timeline' | 'compact';
  
  /** Show timestamps */
  showTimestamps?: boolean;
  
  /** Group by date */
  groupByDate?: boolean;
}

/**
 * Widget action configuration
 */
export interface WidgetAction {
  /** Action label */
  label: string;
  
  /** Action icon */
  icon?: string;
  
  /** Action handler */
  onClick: () => void;
  
  /** Action style */
  style?: 'primary' | 'secondary' | 'ghost';
}

/**
 * Widget style configuration
 */
export interface WidgetStyle {
  /** Background color */
  background?: string;
  
  /** Border */
  border?: boolean;
  
  /** Shadow */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Border radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Padding */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  
  /** Glass effect */
  glass?: boolean;
  
  /** Dark mode */
  dark?: boolean;
}

/**
 * Dashboard layout configuration
 */
export interface DashboardLayout {
  /** Layout type */
  type: 'grid' | 'flex' | 'masonry' | 'fixed' | 'responsive';
  
  /** Grid columns */
  columns?: number;
  
  /** Grid gap */
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Responsive breakpoints */
  breakpoints?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  
  /** Allow widget resizing */
  resizable?: boolean;
  
  /** Allow widget dragging */
  draggable?: boolean;
  
  /** Compact mode */
  compact?: boolean;
}

/**
 * Dashboard theme configuration
 */
export interface DashboardTheme {
  /** Color scheme */
  colorScheme?: 'light' | 'dark' | 'auto';
  
  /** Primary color */
  primaryColor?: string;
  
  /** Accent colors */
  accentColors?: string[];
  
  /** Chart colors */
  chartColors?: string[];
  
  /** Success color */
  successColor?: string;
  
  /** Warning color */
  warningColor?: string;
  
  /** Error color */
  errorColor?: string;
  
  /** Neutral color */
  neutralColor?: string;
  
  /** Font family */
  fontFamily?: string;
}

/**
 * Dashboard filters configuration
 */
export interface DashboardFilters {
  /** Enable filters */
  enabled: boolean;
  
  /** Date range filter */
  dateRange?: {
    enabled: boolean;
    defaultRange?: 'today' | 'week' | 'month' | 'quarter' | 'year' | 'custom';
    startDate?: Date;
    endDate?: Date;
  };
  
  /** Category filter */
  categories?: {
    enabled: boolean;
    options: { value: string; label: string; }[];
    selected?: string[];
  };
  
  /** Comparison filter */
  comparison?: {
    enabled: boolean;
    options: { value: string; label: string; }[];
    selected?: string;
  };
  
  /** Custom filters */
  custom?: {
    label: string;
    type: 'select' | 'multiselect' | 'range' | 'text';
    options?: any[];
    value?: any;
    onChange?: (value: any) => void;
  }[];
}

/**
 * Statistics Dashboard component properties
 */
export interface StatisticsDashboardProps extends BaseComponentProps {
  /** Dashboard title */
  title?: string;
  
  /** Dashboard subtitle */
  subtitle?: string;
  
  /** Dashboard description */
  description?: string;
  
  /** Dashboard widgets */
  widgets: DashboardWidget[];
  
  /** Dashboard layout */
  layout?: DashboardLayout;
  
  /** Dashboard theme */
  theme?: DashboardTheme;
  
  /** Dashboard filters */
  filters?: DashboardFilters;
  
  /** Show header */
  showHeader?: boolean;
  
  /** Show filters */
  showFilters?: boolean;
  
  /** Show refresh button */
  showRefresh?: boolean;
  
  /** Show export button */
  showExport?: boolean;
  
  /** Show fullscreen button */
  showFullscreen?: boolean;
  
  /** Auto refresh interval (ms) */
  autoRefresh?: number;
  
  /** Loading state */
  loading?: boolean;
  
  /** Error state */
  error?: string;
  
  /** Empty state */
  emptyState?: {
    title?: string;
    description?: string;
    icon?: string;
    action?: {
      text: string;
      onClick: () => void;
    };
  };
  
  /** Container classes */
  containerClassName?: string;
  
  /** Dashboard ID */
  dashboardId?: string;
  
  /** Event handlers */
  onWidgetClick?: (widget: DashboardWidget) => void;
  onFilterChange?: (filters: any) => void;
  onRefresh?: () => void;
  onExport?: (format: 'pdf' | 'csv' | 'json') => void;
  onFullscreen?: () => void;
  onWidgetResize?: (widgetId: string, size: any) => void;
  onWidgetMove?: (widgetId: string, position: any) => void;
}

/**
 * Dashboard preset configuration
 */
export interface DashboardPreset {
  name: string;
  description: string;
  config: {
    layout: DashboardLayout;
    theme: DashboardTheme;
    defaultWidgets: DashboardWidget[];
  };
}