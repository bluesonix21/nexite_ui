/**
 * @fileoverview TypeScript interfaces for Timeline component
 * Comprehensive type definitions for timeline, company history, and process step sections
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Timeline event interface
 */
export interface TimelineEvent {
  /** Event identifier */
  id: string;
  
  /** Event title */
  title: string;
  
  /** Event subtitle */
  subtitle?: string;
  
  /** Event description */
  description?: string;
  
  /** Event content/details */
  content?: string;
  
  /** Event date */
  date: string;
  
  /** Event year (for grouping) */
  year?: number;
  
  /** Event month (for grouping) */
  month?: number;
  
  /** Event type */
  type?: 'milestone' | 'achievement' | 'launch' | 'expansion' | 'partnership' | 'award' | 'funding' | 'custom';
  
  /** Event status */
  status?: 'completed' | 'current' | 'upcoming' | 'cancelled';
  
  /** Event importance/priority */
  priority?: 'low' | 'medium' | 'high' | 'critical';
  
  /** Event image */
  image?: {
    src: string;
    alt: string;
    caption?: string;
    width?: number;
    height?: number;
  };
  
  /** Event icon */
  icon?: string;
  
  /** Event color */
  color?: string;
  
  /** Event category */
  category?: string;
  
  /** Event tags */
  tags?: string[];
  
  /** Event link/URL */
  url?: string;
  
  /** Event location */
  location?: string;
  
  /** Event duration */
  duration?: {
    start: string;
    end?: string;
  };
  
  /** Related people */
  people?: Array<{
    name: string;
    role?: string;
    avatar?: string;
  }>;
  
  /** Event metrics/stats */
  metrics?: Array<{
    label: string;
    value: string;
    change?: string;
    trend?: 'up' | 'down' | 'neutral';
  }>;
  
  /** Media attachments */
  media?: Array<{
    type: 'image' | 'video' | 'document';
    src: string;
    title?: string;
    thumbnail?: string;
  }>;
  
  /** Event highlights */
  highlights?: string[];
  
  /** Custom fields */
  customFields?: Record<string, any>;
  
  /** Event order */
  order?: number;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Process step interface
 */
export interface ProcessStep {
  /** Step identifier */
  id: string;
  
  /** Step number */
  step: number;
  
  /** Step title */
  title: string;
  
  /** Step description */
  description?: string;
  
  /** Step details */
  details?: string;
  
  /** Step icon */
  icon?: string;
  
  /** Step image */
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
  
  /** Step color */
  color?: string;
  
  /** Step duration */
  duration?: string;
  
  /** Step status */
  status?: 'pending' | 'active' | 'completed' | 'skipped';
  
  /** Step type */
  type?: 'process' | 'review' | 'approval' | 'delivery' | 'custom';
  
  /** Step requirements */
  requirements?: string[];
  
  /** Step deliverables */
  deliverables?: string[];
  
  /** Step tools/resources */
  tools?: Array<{
    name: string;
    description?: string;
    url?: string;
    icon?: string;
  }>;
  
  /** Responsible team/person */
  responsible?: {
    name: string;
    role?: string;
    avatar?: string;
    contact?: string;
  };
  
  /** Step timeline */
  timeline?: {
    estimated: string;
    actual?: string;
    deadline?: string;
  };
  
  /** Related steps */
  dependencies?: string[];
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Timeline milestone interface
 */
export interface TimelineMilestone {
  /** Milestone identifier */
  id: string;
  
  /** Milestone title */
  title: string;
  
  /** Milestone description */
  description?: string;
  
  /** Milestone date */
  date: string;
  
  /** Milestone type */
  type: 'founding' | 'funding' | 'launch' | 'expansion' | 'partnership' | 'award' | 'acquisition' | 'ipo' | 'custom';
  
  /** Milestone achievement */
  achievement?: string;
  
  /** Milestone impact */
  impact?: string;
  
  /** Milestone image */
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
  
  /** Milestone icon */
  icon?: string;
  
  /** Milestone color */
  color?: string;
  
  /** Milestone metrics */
  metrics?: Array<{
    label: string;
    value: string;
    unit?: string;
  }>;
  
  /** Related news/links */
  links?: Array<{
    title: string;
    url: string;
    type?: 'news' | 'blog' | 'press' | 'internal';
  }>;
  
  /** Milestone importance */
  importance?: 'low' | 'medium' | 'high' | 'critical';
  
  /** Custom fields */
  customFields?: Record<string, any>;
}

/**
 * Company phase interface
 */
export interface CompanyPhase {
  /** Phase identifier */
  id: string;
  
  /** Phase name */
  name: string;
  
  /** Phase description */
  description?: string;
  
  /** Phase start date */
  startDate: string;
  
  /** Phase end date */
  endDate?: string;
  
  /** Phase duration */
  duration?: string;
  
  /** Phase type */
  type: 'startup' | 'growth' | 'expansion' | 'maturity' | 'transformation' | 'acquisition' | 'custom';
  
  /** Phase highlights */
  highlights?: string[];
  
  /** Phase achievements */
  achievements?: Array<{
    title: string;
    description: string;
    impact?: string;
  }>;
  
  /** Phase metrics */
  metrics?: Array<{
    label: string;
    value: string;
    change?: string;
    trend?: 'up' | 'down' | 'neutral';
  }>;
  
  /** Phase events */
  events?: TimelineEvent[];
  
  /** Phase team size */
  teamSize?: {
    start: number;
    end?: number;
    peak?: number;
  };
  
  /** Phase funding */
  funding?: {
    amount: string;
    type: 'seed' | 'series-a' | 'series-b' | 'series-c' | 'ipo' | 'acquisition' | 'custom';
    investors?: string[];
  };
  
  /** Phase color */
  color?: string;
  
  /** Phase image */
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
}

/**
 * Timeline layout variants
 */
export type TimelineVariant = 
  | 'vertical'      // Vertical timeline
  | 'horizontal'    // Horizontal timeline
  | 'alternating'   // Alternating sides
  | 'centered'      // Centered timeline
  | 'process'       // Process steps
  | 'roadmap'       // Product roadmap
  | 'history'       // Company history
  | 'milestones'    // Key milestones
  | 'journey'       // Customer journey
  | 'spiral';       // Spiral timeline

/**
 * Timeline style variants
 */
export type TimelineStyle = 
  | 'modern'        // Contemporary design
  | 'classic'       // Traditional timeline
  | 'minimal'       // Clean and simple
  | 'corporate'     // Business professional
  | 'creative'      // Artistic design
  | 'tech'          // Technology focused
  | 'elegant'       // Sophisticated style
  | 'playful'       // Fun and colorful
  | 'industrial'    // Industrial design
  | 'academic';     // Educational style

/**
 * Timeline theme variants
 */
export type TimelineTheme = 
  | 'light'         // Light background
  | 'dark'          // Dark background
  | 'primary'       // Primary brand colors
  | 'neutral'       // Neutral colors
  | 'warm'          // Warm color palette
  | 'cool'          // Cool color palette
  | 'monochrome'    // Black and white
  | 'gradient';     // Gradient backgrounds

/**
 * Timeline component props interface
 */
export interface TimelineProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Timeline events */
  events?: TimelineEvent[];
  
  /** Process steps */
  steps?: ProcessStep[];
  
  /** Company milestones */
  milestones?: TimelineMilestone[];
  
  /** Company phases */
  phases?: CompanyPhase[];
  
  /** Layout variant */
  variant?: TimelineVariant;
  
  /** Style variant */
  style?: TimelineStyle;
  
  /** Theme variant */
  theme?: TimelineTheme;
  
  /** Timeline type */
  type?: 'events' | 'process' | 'history' | 'milestones' | 'journey' | 'roadmap';
  
  /** Show dates */
  showDates?: boolean;
  
  /** Show time */
  showTime?: boolean;
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Show images */
  showImages?: boolean;
  
  /** Show descriptions */
  showDescriptions?: boolean;
  
  /** Show metrics */
  showMetrics?: boolean;
  
  /** Show people */
  showPeople?: boolean;
  
  /** Show navigation */
  showNavigation?: boolean;
  
  /** Enable filtering */
  enableFiltering?: boolean;
  
  /** Filter options */
  filterOptions?: Array<{
    value: string;
    label: string;
    count?: number;
  }>;
  
  /** Default filter */
  defaultFilter?: string;
  
  /** Enable search */
  enableSearch?: boolean;
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Enable zoom */
  enableZoom?: boolean;
  
  /** Enable scroll navigation */
  enableScrollNav?: boolean;
  
  /** Animated */
  animated?: boolean;
  
  /** Animation delay */
  animationDelay?: number;
  
  /** Auto play */
  autoPlay?: boolean;
  
  /** Auto play interval */
  autoPlayInterval?: number;
  
  /** Interactive */
  interactive?: boolean;
  
  /** Collapsible */
  collapsible?: boolean;
  
  /** Default collapsed */
  defaultCollapsed?: boolean;
  
  /** Maximum items to show */
  maxItems?: number;
  
  /** Enable load more */
  enableLoadMore?: boolean;
  
  /** Load more text */
  loadMoreText?: string;
  
  /** Date format */
  dateFormat?: 'short' | 'medium' | 'long' | 'relative' | 'custom';
  
  /** Custom date format */
  customDateFormat?: string;
  
  /** Timezone */
  timezone?: string;
  
  /** Group by */
  groupBy?: 'year' | 'month' | 'quarter' | 'phase' | 'category' | 'none';
  
  /** Sort order */
  sortOrder?: 'asc' | 'desc';
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      variant?: TimelineVariant;
      hideImages?: boolean;
      compactView?: boolean;
    };
    tablet?: {
      variant?: TimelineVariant;
      hideDescriptions?: boolean;
    };
  };
  
  /** Loading state */
  loading?: boolean;
  
  /** Error state */
  error?: {
    message: string;
    retry?: () => void;
  };
  
  /** Empty state */
  emptyState?: {
    title: string;
    description: string;
    action?: {
      label: string;
      url: string;
    };
  };
  
  /** Performance optimization */
  optimization?: {
    lazyLoad?: boolean;
    virtualScroll?: boolean;
    preloadCount?: number;
  };
  
  /** Analytics tracking */
  analytics?: {
    trackEventClicks?: boolean;
    trackNavigation?: boolean;
    trackFiltering?: boolean;
    trackExpansion?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  eventClassName?: string;
  stepClassName?: string;
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Center content */
  centered?: boolean;
  
  /** Custom spacing */
  spacing?: {
    section?: 'tight' | 'normal' | 'relaxed' | 'loose';
    items?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Custom colors */
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
    background?: string;
    text?: string;
    border?: string;
  };
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** Accessibility options */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Timeline variant configuration
 */
export interface TimelineVariantConfig {
  container: string;
  layout: string;
  timeline: string;
  item: string;
  connector: string;
}

/**
 * Timeline style configuration
 */
export interface TimelineStyleConfig {
  container: string;
  item: string;
  content: string;
  marker: string;
  line: string;
  title: string;
  description: string;
  date: string;
}

/**
 * Timeline theme configuration
 */
export interface TimelineThemeConfig {
  container: string;
  background: string;
  text: string;
  accent: string;
  border: string;
  marker: string;
}

/**
 * Complete timeline variants configuration
 */
export interface TimelineVariants {
  layout: Record<TimelineVariant, TimelineVariantConfig>;
  style: Record<TimelineStyle, TimelineStyleConfig>;
  theme: Record<TimelineTheme, TimelineThemeConfig>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', any>;
}