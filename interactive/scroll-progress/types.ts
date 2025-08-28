/**
 * @fileoverview TypeScript interfaces for Scroll Progress component
 * Visual indicators for page scroll position
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Progress bar position
 */
export type ProgressPosition = 
  | 'top'           // Top of viewport
  | 'bottom'        // Bottom of viewport
  | 'left'          // Left side vertical
  | 'right'         // Right side vertical
  | 'circular'      // Circular progress
  | 'custom';       // Custom position

/**
 * Progress style variants
 */
export type ProgressStyle = 
  | 'linear'        // Simple linear bar
  | 'gradient'      // Gradient colors
  | 'segmented'     // Segmented sections
  | 'dots'          // Dot indicators
  | 'waves'         // Wave animation
  | 'glow'          // Glowing effect
  | 'neon'          // Neon style
  | 'minimal';      // Minimal design

/**
 * Animation types
 */
export type AnimationType = 
  | 'smooth'        // Smooth transition
  | 'spring'        // Spring physics
  | 'elastic'       // Elastic effect
  | 'none';         // No animation

/**
 * Scroll target type
 */
export type ScrollTarget = 
  | 'document'      // Full document
  | 'container'     // Specific container
  | 'section'       // Section based
  | 'article';      // Article content

/**
 * Section configuration for multi-section progress
 */
export interface ScrollSection {
  /** Section ID */
  id: string;
  
  /** Section title */
  title: string;
  
  /** Section selector */
  selector: string;
  
  /** Section color */
  color?: string;
  
  /** Section icon */
  icon?: string;
  
  /** Completion threshold (0-1) */
  threshold?: number;
}

/**
 * Milestone markers
 */
export interface ProgressMilestone {
  /** Position percentage (0-100) */
  position: number;
  
  /** Label text */
  label?: string;
  
  /** Icon or symbol */
  icon?: string;
  
  /** Color */
  color?: string;
  
  /** Tooltip text */
  tooltip?: string;
  
  /** Callback function name */
  onReach?: string;
}

/**
 * Scroll Progress component props
 */
export interface ScrollProgressProps extends BaseComponentProps {
  /** Progress position */
  position?: ProgressPosition;
  
  /** Visual style */
  style?: ProgressStyle;
  
  /** Scroll target */
  target?: ScrollTarget;
  
  /** Target selector (for container/section) */
  targetSelector?: string;
  
  /** Animation type */
  animation?: AnimationType;
  
  /** Progress bar height/width */
  size?: 'thin' | 'medium' | 'thick' | 'extra-thick';
  
  /** Show percentage text */
  showPercentage?: boolean;
  
  /** Percentage position */
  percentagePosition?: 'inline' | 'tooltip' | 'fixed' | 'floating';
  
  /** Color configuration */
  colors?: {
    start?: string;
    end?: string;
    background?: string;
    text?: string;
  };
  
  /** Enable gradient */
  gradient?: boolean;
  
  /** Gradient colors array */
  gradientColors?: string[];
  
  /** Show sections */
  showSections?: boolean;
  
  /** Section configurations */
  sections?: ScrollSection[];
  
  /** Show milestones */
  showMilestones?: boolean;
  
  /** Milestone markers */
  milestones?: ProgressMilestone[];
  
  /** Show reading time */
  showReadingTime?: boolean;
  
  /** Words per minute for reading time */
  wordsPerMinute?: number;
  
  /** Hide on scroll up */
  hideOnScrollUp?: boolean;
  
  /** Auto hide after completion */
  autoHide?: boolean;
  
  /** Auto hide delay (ms) */
  autoHideDelay?: number;
  
  /** Z-index */
  zIndex?: number;
  
  /** Enable shadow */
  shadow?: boolean;
  
  /** Shadow intensity */
  shadowIntensity?: 'light' | 'medium' | 'heavy';
  
  /** Enable blur backdrop */
  blurBackdrop?: boolean;
  
  /** Sticky positioning */
  sticky?: boolean;
  
  /** Offset from edge (px) */
  offset?: number;
  
  /** Border radius */
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  
  /** Show chapter navigation */
  showChapters?: boolean;
  
  /** Chapter titles */
  chapters?: {
    id: string;
    title: string;
    selector: string;
  }[];
  
  /** Enable smooth scroll to chapter */
  smoothScroll?: boolean;
  
  /** Smooth scroll duration (ms) */
  scrollDuration?: number;
  
  /** Pulse on milestone */
  pulseOnMilestone?: boolean;
  
  /** Sound on complete */
  soundOnComplete?: boolean;
  
  /** Custom sound URL */
  soundUrl?: string;
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      position?: ProgressPosition;
      size?: 'thin' | 'medium';
      hidePercentage?: boolean;
    };
    tablet?: {
      position?: ProgressPosition;
      size?: 'medium' | 'thick';
    };
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  barClassName?: string;
  textClassName?: string;
  
  /** Component ID */
  componentId?: string;
  
  /** Event callbacks */
  onProgress?: string; // Function name
  onComplete?: string; // Function name
  onMilestone?: string; // Function name
}

/**
 * Progress configuration
 */
export interface ProgressConfig {
  container: string;
  bar: string;
  text: string;
  milestone: string;
  section: string;
}

/**
 * Complete scroll progress variants
 */
export interface ScrollProgressVariants {
  position: Record<ProgressPosition, ProgressConfig>;
  style: Record<ProgressStyle, any>;
  animation: Record<AnimationType, string>;
}