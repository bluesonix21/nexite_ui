/**
 * @fileoverview TypeScript interfaces for Stats Dashboard component
 * Interactive statistics and metrics dashboard
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Single statistic configuration
 */
export interface Statistic {
  /** Unique identifier */
  id: string;
  
  /** Display label */
  label: string;
  
  /** Current value */
  value: number | string;
  
  /** Previous value for comparison */
  previousValue?: number | string;
  
  /** Unit of measurement */
  unit?: string;
  
  /** Unit position */
  unitPosition?: 'before' | 'after';
  
  /** Icon */
  icon?: string;
  
  /** Category */
  category?: string;
  
  /** Description/tooltip */
  description?: string;
  
  /** Target value */
  target?: number;
  
  /** Color theme */
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'gray' | 'indigo' | 'pink';
  
  /** Trend direction */
  trend?: 'up' | 'down' | 'neutral';
  
  /** Percentage change */
  change?: number;
  
  /** Change period */
  changePeriod?: string;
  
  /** Progress percentage (0-100) */
  progress?: number;
  
  /** Chart data for sparkline */
  chartData?: number[];
  
  /** Chart type */
  chartType?: 'line' | 'bar' | 'area' | 'donut';
  
  /** Format type */
  format?: 'number' | 'currency' | 'percentage' | 'duration' | 'bytes';
  
  /** Currency code (for currency format) */
  currency?: string;
  
  /** Decimal places */
  decimals?: number;
  
  /** Show animation */
  animated?: boolean;
  
  /** Animation duration (ms) */
  animationDuration?: number;
  
  /** Is featured/highlighted */
  featured?: boolean;
  
  /** Custom CSS class */
  className?: string;
  
  /** Click handler function name */
  onClick?: string;
}

/**
 * Dashboard layout variants
 */
export type DashboardLayout = 
  | 'grid'            // Grid layout
  | 'cards'           // Card-based layout
  | 'rows'            // Row-based layout
  | 'columns'         // Column layout
  | 'masonry'         // Masonry layout
  | 'featured'        // Featured stat with others
  | 'compact'         // Compact layout
  | 'detailed';       // Detailed cards

/**
 * Dashboard style variants
 */
export type DashboardStyle = 
  | 'modern'          // Clean modern design
  | 'minimal'         // Minimalistic
  | 'bordered'        // With borders
  | 'shadowed'        // With shadows
  | 'gradient'        // Gradient backgrounds
  | 'glassmorphic'    // Glass morphism
  | 'neon'            // Neon style
  | 'flat';           // Flat design

/**
 * Value display type
 */
export type ValueDisplay = 
  | 'simple'          // Just the value
  | 'comparison'      // With previous value
  | 'progress'        // With progress bar
  | 'chart'           // With mini chart
  | 'gauge'           // Gauge/meter style
  | 'counter';        // Animated counter

/**
 * Chart configuration
 */
export interface ChartConfig {
  /** Chart type */
  type: 'line' | 'bar' | 'area' | 'donut' | 'gauge';
  
  /** Chart height */
  height?: number;
  
  /** Chart colors */
  colors?: string[];
  
  /** Show axes */
  showAxes?: boolean;
  
  /** Show grid */
  showGrid?: boolean;
  
  /** Show tooltip */
  showTooltip?: boolean;
  
  /** Animation enabled */
  animated?: boolean;
}

/**
 * Filter configuration
 */
export interface DashboardFilter {
  /** Filter type */
  type: 'period' | 'category' | 'custom';
  
  /** Filter key */
  key: string;
  
  /** Filter label */
  label: string;
  
  /** Filter options */
  options: {
    value: string;
    label: string;
  }[];
  
  /** Default value */
  defaultValue?: string;
}

/**
 * Stats Dashboard component props
 */
export interface StatsDashboardProps extends BaseComponentProps {
  /** Statistics data */
  stats: Statistic[];
  
  /** Layout variant */
  layout?: DashboardLayout;
  
  /** Visual style */
  style?: DashboardStyle;
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Grid columns configuration */
  columns?: {
    mobile?: 1 | 2;
    tablet?: 2 | 3 | 4;
    desktop?: 3 | 4 | 5 | 6;
  };
  
  /** Card spacing */
  spacing?: 'none' | 'tight' | 'normal' | 'relaxed' | 'loose';
  
  /** Value display type */
  valueDisplay?: ValueDisplay;
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Show trends */
  showTrends?: boolean;
  
  /** Show changes */
  showChanges?: boolean;
  
  /** Show progress bars */
  showProgress?: boolean;
  
  /** Show charts */
  showCharts?: boolean;
  
  /** Chart configuration */
  chartConfig?: ChartConfig;
  
  /** Enable filters */
  filterable?: boolean;
  
  /** Filter configuration */
  filters?: DashboardFilter[];
  
  /** Enable search */
  searchable?: boolean;
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Enable sorting */
  sortable?: boolean;
  
  /** Sort options */
  sortOptions?: {
    value: string;
    label: string;
  }[];
  
  /** Enable export */
  exportable?: boolean;
  
  /** Export formats */
  exportFormats?: ('csv' | 'json' | 'pdf' | 'png')[];
  
  /** Enable real-time updates */
  realtime?: boolean;
  
  /** Update interval (ms) */
  updateInterval?: number;
  
  /** Loading state */
  loading?: boolean;
  
  /** Error state */
  error?: string;
  
  /** Empty state message */
  emptyMessage?: string;
  
  /** Card alignment */
  cardAlign?: 'left' | 'center' | 'right';
  
  /** Text alignment */
  textAlign?: 'left' | 'center' | 'right';
  
  /** Background configuration */
  background?: {
    type: 'color' | 'gradient' | 'pattern' | 'image';
    value: string;
  };
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Card shadow */
  cardShadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Enable animations */
  enableAnimations?: boolean;
  
  /** Animation type */
  animationType?: 'fade' | 'slide' | 'zoom' | 'bounce';
  
  /** Stagger animation */
  staggerAnimation?: boolean;
  
  /** Refresh button */
  showRefresh?: boolean;
  
  /** Time period selector */
  showPeriodSelector?: boolean;
  
  /** Period options */
  periodOptions?: string[];
  
  /** Default period */
  defaultPeriod?: string;
  
  /** Custom CSS classes */
  containerClassName?: string;
  gridClassName?: string;
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onStatClick?: string; // Function name
  onFilterChange?: string; // Function name
  onPeriodChange?: string; // Function name
  onRefresh?: string; // Function name
  onExport?: string; // Function name
}

/**
 * Complete stats dashboard variants
 */
export interface StatsDashboardVariants {
  layout: Record<DashboardLayout, any>;
  style: Record<DashboardStyle, any>;
  valueDisplay: Record<ValueDisplay, any>;
}