/**
 * @fileoverview TypeScript interfaces for Gradient Timeline component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Timeline event/milestone configuration
 */
export interface TimelineEvent {
  /** Event title */
  title: string;
  
  /** Event description */
  description?: string;
  
  /** Event date/time */
  date: string;
  
  /** Time label (e.g., "9:00 AM", "Q1 2024") */
  timeLabel?: string;
  
  /** Icon (SVG string or icon name) */
  icon?: string;
  
  /** Image URL */
  image?: string;
  
  /** Event type/category */
  type?: 'milestone' | 'event' | 'release' | 'achievement' | 'update' | 'announcement';
  
  /** Custom color for this event */
  color?: string;
  
  /** Gradient colors [from, to] */
  gradient?: [string, string];
  
  /** Tags/labels */
  tags?: string[];
  
  /** Links */
  links?: Array<{
    text: string;
    url: string;
    icon?: string;
  }>;
  
  /** Featured/highlighted event */
  featured?: boolean;
  
  /** Status indicator */
  status?: 'completed' | 'current' | 'upcoming' | 'cancelled';
  
  /** Progress percentage (0-100) */
  progress?: number;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Animation delay (ms) */
  animationDelay?: number;
  
  /** Hover content */
  hoverContent?: string;
  
  /** Additional metadata */
  metadata?: Record<string, any>;
}

/**
 * Animation configuration
 */
export interface TimelineAnimation {
  /** Enable animations */
  enabled: boolean;
  
  /** Animation type */
  type: 'fade' | 'slide' | 'scale' | 'draw' | 'glow' | 'pulse';
  
  /** Animation duration (ms) */
  duration?: number;
  
  /** Stagger delay between items (ms) */
  stagger?: number;
  
  /** Enable line drawing animation */
  drawLine?: boolean;
  
  /** Line drawing speed (ms) */
  lineSpeed?: number;
  
  /** Enable parallax on scroll */
  parallax?: boolean;
  
  /** Enable hover effects */
  hover?: boolean;
}

/**
 * Line/connector style configuration
 */
export interface TimelineLine {
  /** Line style */
  style: 'solid' | 'dashed' | 'dotted' | 'gradient' | 'glow' | 'animated';
  
  /** Line width */
  width?: 'thin' | 'medium' | 'thick';
  
  /** Line color */
  color?: string;
  
  /** Gradient colors */
  gradientColors?: string[];
  
  /** Glow effect */
  glow?: boolean;
  
  /** Glow color */
  glowColor?: string;
  
  /** Animated particles on line */
  particles?: boolean;
  
  /** Pulse animation */
  pulse?: boolean;
}

/**
 * Background configuration
 */
export interface TimelineBackground {
  /** Background type */
  type: 'none' | 'gradient' | 'mesh' | 'dots' | 'grid' | 'waves' | 'circuit';
  
  /** Gradient colors */
  colors?: string[];
  
  /** Pattern opacity */
  opacity?: number;
  
  /** Blur effect */
  blur?: boolean;
  
  /** Animated background */
  animated?: boolean;
}

/**
 * Node/point style configuration
 */
export interface TimelineNode {
  /** Node shape */
  shape: 'circle' | 'square' | 'diamond' | 'hexagon' | 'star';
  
  /** Node size */
  size: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Node style */
  style: 'solid' | 'outline' | 'gradient' | 'glow' | 'pulse';
  
  /** Show icons in nodes */
  showIcons?: boolean;
  
  /** Show numbers in nodes */
  showNumbers?: boolean;
  
  /** Custom node content */
  customContent?: boolean;
}

/**
 * Gradient Timeline component properties
 */
export interface GradientTimelineProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section tagline */
  tagline?: string;
  
  /** Timeline events */
  events: TimelineEvent[];
  
  /** Layout variant */
  variant?: 'vertical' | 'horizontal' | 'alternating' | 'curved' | 'branched' | 'spiral';
  
  /** Orientation (for vertical variant) */
  orientation?: 'left' | 'center' | 'right';
  
  /** Size variant */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'gradient' | 'neon' | 'cosmic' | 'rainbow';
  
  /** Line configuration */
  line?: TimelineLine;
  
  /** Node configuration */
  node?: TimelineNode;
  
  /** Animation configuration */
  animation?: TimelineAnimation;
  
  /** Background configuration */
  background?: TimelineBackground;
  
  /** Card style for events */
  cardStyle?: 'solid' | 'glass' | 'gradient' | 'neumorphic' | 'minimal' | 'bordered';
  
  /** Show dates */
  showDates?: boolean;
  
  /** Show time labels */
  showTimeLabels?: boolean;
  
  /** Show progress indicators */
  showProgress?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Show links */
  showLinks?: boolean;
  
  /** Show images */
  showImages?: boolean;
  
  /** Enable zoom on hover */
  enableZoom?: boolean;
  
  /** Enable click to expand */
  expandable?: boolean;
  
  /** Start from current date */
  startFromCurrent?: boolean;
  
  /** Reverse order */
  reverseOrder?: boolean;
  
  /** Max events to show initially */
  maxVisible?: number;
  
  /** Show load more button */
  showLoadMore?: boolean;
  
  /** Container classes */
  containerClassName?: string;
  
  /** Event card classes */
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
}

/**
 * Layout variant configuration
 */
export interface TimelineLayoutConfig {
  container: string;
  wrapper: string;
  line: string;
  event: string;
  content: string;
  node: string;
}

/**
 * Card style configuration
 */
export interface TimelineCardConfig {
  base: string;
  hover: string;
  featured: string;
  status: Record<string, string>;
}