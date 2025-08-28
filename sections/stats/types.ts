/**
 * @fileoverview TypeScript interfaces for Stats/Metrics component
 * Comprehensive type definitions for statistics, counters, progress bars, and achievement sections
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Individual statistic item interface
 */
export interface StatItem {
  /** Stat identifier */
  id: string;
  
  /** Stat label/title */
  label: string;
  
  /** Stat value (can be number or string for formatting) */
  value: string | number;
  
  /** Stat description or subtitle */
  description?: string;
  
  /** Icon for the stat */
  icon?: string;
  
  /** Prefix symbol (e.g., $, €, +) */
  prefix?: string;
  
  /** Suffix symbol (e.g., %, K, M, B) */
  suffix?: string;
  
  /** Trend indicator */
  trend?: {
    direction: 'up' | 'down' | 'stable';
    value?: string;
    description?: string;
  };
  
  /** Progress percentage (0-100) for progress bars */
  progress?: number;
  
  /** Target value for comparison */
  target?: number;
  
  /** Color theme for this stat */
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
  
  /** Animation configuration */
  animation?: {
    enabled: boolean;
    duration?: number;
    delay?: number;
    countUp?: boolean;
    startValue?: number;
  };
  
  /** Additional context information */
  context?: {
    period?: string;
    comparison?: string;
    source?: string;
    lastUpdated?: string;
  };
  
  /** Custom formatting options */
  formatting?: {
    decimals?: number;
    thousandsSeparator?: string;
    abbreviate?: boolean;
    currency?: string;
    locale?: string;
  };
  
  /** URL for detailed view */
  detailUrl?: string;
  
  /** Stat category for grouping */
  category?: string;
  
  /** Stat order/priority */
  order?: number;
  
  /** Stat is featured/highlighted */
  featured?: boolean;
  
  /** Stat visibility conditions */
  visibility?: {
    roles?: string[];
    permissions?: string[];
    conditional?: boolean;
  };
  
  /** Custom CSS classes */
  className?: string;
  
  /** Custom styling */
  style?: Record<string, any>;
}

/**
 * Achievement/badge interface
 */
export interface Achievement {
  /** Achievement identifier */
  id: string;
  
  /** Achievement title */
  title: string;
  
  /** Achievement description */
  description?: string;
  
  /** Achievement icon */
  icon?: string;
  
  /** Achievement image/badge */
  image?: string;
  
  /** Achievement category */
  category?: string;
  
  /** Achievement date */
  date?: string;
  
  /** Achievement issuer/organization */
  issuer?: string;
  
  /** Achievement verification URL */
  verificationUrl?: string;
  
  /** Achievement rank/level */
  rank?: string;
  
  /** Achievement metrics */
  metrics?: {
    score?: number;
    participants?: number;
    rank?: number;
  };
  
  /** Achievement is featured */
  featured?: boolean;
  
  /** Achievement order */
  order?: number;
}

/**
 * Chart/graph data interface
 */
export interface ChartData {
  /** Chart identifier */
  id: string;
  
  /** Chart title */
  title: string;
  
  /** Chart type */
  type: 'line' | 'bar' | 'pie' | 'doughnut' | 'area' | 'radar';
  
  /** Chart data points */
  data: Array<{
    label: string;
    value: number;
    color?: string;
  }>;
  
  /** Chart configuration */
  config?: {
    responsive?: boolean;
    maintainAspectRatio?: boolean;
    showLegend?: boolean;
    showTooltip?: boolean;
    colors?: string[];
  };
  
  /** Chart description */
  description?: string;
  
  /** Data source */
  source?: string;
  
  /** Chart order */
  order?: number;
}

/**
 * Stats layout variants
 */
export type StatsVariant = 
  | 'grid'          // Grid layout
  | 'row'           // Horizontal row
  | 'column'        // Vertical column
  | 'cards'         // Card-based layout
  | 'minimal'       // Minimal design
  | 'dashboard'     // Dashboard style
  | 'infographic'   // Infographic style
  | 'timeline'      // Timeline layout
  | 'comparison'    // Comparison layout
  | 'featured';     // Featured stats

/**
 * Stats style variants
 */
export type StatsStyle = 
  | 'modern'        // Contemporary design
  | 'classic'       // Traditional style
  | 'minimal'       // Clean and simple
  | 'bold'          // Bold and impactful
  | 'corporate'     // Business professional
  | 'creative'      // Artistic and unique
  | 'tech'          // Technology focused
  | 'financial'     // Financial/business
  | 'dashboard'     // Dashboard style
  | 'report';       // Report style

/**
 * Stats theme variants
 */
export type StatsTheme = 
  | 'light'         // Light background
  | 'dark'          // Dark background
  | 'primary'       // Primary brand colors
  | 'success'       // Success/green theme
  | 'neutral'       // Neutral colors
  | 'gradient'      // Gradient background
  | 'colorful'      // Multi-color theme
  | 'monochrome';   // Black and white

/**
 * Stats component props interface
 */
export interface StatsProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Statistics items */
  stats?: StatItem[];
  
  /** Achievement items */
  achievements?: Achievement[];
  
  /** Chart data */
  charts?: ChartData[];
  
  /** Layout variant */
  variant?: StatsVariant;
  
  /** Style variant */
  style?: StatsStyle;
  
  /** Theme variant */
  theme?: StatsTheme;
  
  /** Columns per row */
  columnsPerRow?: 2 | 3 | 4 | 5 | 6;
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Show trends */
  showTrends?: boolean;
  
  /** Show progress bars */
  showProgress?: boolean;
  
  /** Show achievements */
  showAchievements?: boolean;
  
  /** Show charts */
  showCharts?: boolean;
  
  /** Enable animations */
  animated?: boolean;
  
  /** Enable counter animations */
  counterAnimation?: boolean;
  
  /** Animation duration (ms) */
  animationDuration?: number;
  
  /** Animation delay (ms) */
  animationDelay?: number;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Real-time updates */
  realTime?: boolean;
  
  /** Auto-refresh interval (seconds) */
  refreshInterval?: number;
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Center content */
  centered?: boolean;
  
  /** Custom spacing */
  spacing?: {
    section?: 'tight' | 'normal' | 'relaxed' | 'loose';
    items?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      variant?: StatsVariant;
      columnsPerRow?: number;
      hideCharts?: boolean;
      compactView?: boolean;
    };
    tablet?: {
      columnsPerRow?: number;
      itemSize?: 'small' | 'medium' | 'large';
    };
  };
  
  /** Loading state */
  loading?: boolean;
  
  /** Error state */
  error?: {
    message: string;
    retry?: () => void;
  };
  
  /** Data source configuration */
  dataSource?: {
    endpoint?: string;
    refreshRate?: number;
    authentication?: boolean;
    caching?: boolean;
  };
  
  /** Comparison configuration */
  comparison?: {
    enabled: boolean;
    period?: 'day' | 'week' | 'month' | 'quarter' | 'year';
    showDifference?: boolean;
    showPercentage?: boolean;
  };
  
  /** Export options */
  export?: {
    enabled: boolean;
    formats?: ('pdf' | 'excel' | 'csv' | 'image')[];
    includeCharts?: boolean;
  };
  
  /** Filter options */
  filters?: {
    enabled: boolean;
    categories?: string[];
    dateRange?: boolean;
    customFilters?: Array<{
      id: string;
      label: string;
      options: string[];
    }>;
  };
  
  /** Performance optimization */
  optimization?: {
    lazyLoad?: boolean;
    virtualScrolling?: boolean;
    memoryLimit?: number;
  };
  
  /** Analytics tracking */
  analytics?: {
    trackViews?: boolean;
    trackInteractions?: boolean;
    trackExports?: boolean;
    trackFilters?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  itemClassName?: string;
  chartClassName?: string;
  achievementClassName?: string;
  
  /** Accessibility options */
  accessibility?: {
    announceUpdates?: boolean;
    highContrast?: boolean;
    reducedMotion?: boolean;
    screenReaderOptimized?: boolean;
  };
  
  /** SEO optimization */
  seo?: {
    structuredData?: boolean;
    organizationSchema?: boolean;
    achievementSchema?: boolean;
  };
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** ARIA labels */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Stats variant configuration
 */
export interface StatsVariantConfig {
  container: string;
  layout: string;
  grid: string;
  item: string;
  header: string;
}

/**
 * Stats style configuration
 */
export interface StatsStyleConfig {
  container: string;
  item: string;
  value: string;
  label: string;
  description: string;
  icon: string;
  trend: string;
  progress: string;
}

/**
 * Stats theme configuration
 */
export interface StatsThemeConfig {
  container: string;
  background: string;
  text: string;
  accent: string;
  border: string;
  value: string;
}

/**
 * Complete stats variants configuration
 */
export interface StatsVariants {
  layout: Record<StatsVariant, StatsVariantConfig>;
  style: Record<StatsStyle, StatsStyleConfig>;
  theme: Record<StatsTheme, StatsThemeConfig>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', any>;
}