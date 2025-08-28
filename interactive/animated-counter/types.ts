/**
 * @fileoverview TypeScript interfaces for Animated Counter component
 * Numerical animations with various styles and triggers
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Counter item configuration
 */
export interface CounterItem {
  /** Unique identifier */
  id: string;
  
  /** Starting value */
  start?: number;
  
  /** Target value to count to */
  end: number;
  
  /** Duration in milliseconds */
  duration?: number;
  
  /** Number of decimal places */
  decimals?: number;
  
  /** Prefix (e.g., '$', '€') */
  prefix?: string;
  
  /** Suffix (e.g., '%', '+', 'K') */
  suffix?: string;
  
  /** Label text */
  label?: string;
  
  /** Description text */
  description?: string;
  
  /** Icon (Lucide icon name or SVG) */
  icon?: string;
  
  /** Icon color */
  iconColor?: string;
  
  /** Value color */
  valueColor?: string;
  
  /** Use thousand separator */
  separator?: boolean;
  
  /** Custom formatting function name */
  formatter?: string;
  
  /** Enable count down instead of up */
  countDown?: boolean;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Counter animation styles
 */
export type CounterStyle = 
  | 'modern'        // Clean modern style
  | 'minimal'       // Minimalistic design
  | 'bold'          // Bold typography
  | 'gradient'      // Gradient colors
  | 'neon'          // Neon glow effect
  | 'retro'         // Retro digital style
  | 'glassmorphic'  // Glass morphism
  | 'brutalist';    // Brutalist design

/**
 * Counter layout variants
 */
export type CounterVariant = 
  | 'single'        // Single counter
  | 'inline'        // Inline counters
  | 'grid'          // Grid layout
  | 'cards'         // Card-based layout
  | 'stacked'       // Stacked vertically
  | 'horizontal'    // Horizontal scroll
  | 'circular'      // Circular progress
  | 'dashboard';    // Dashboard stats

/**
 * Animation timing functions
 */
export type AnimationEasing = 
  | 'linear'        // Linear animation
  | 'easeIn'        // Ease in
  | 'easeOut'       // Ease out
  | 'easeInOut'     // Ease in-out
  | 'bounce'        // Bounce effect
  | 'elastic'       // Elastic effect
  | 'exponential'   // Exponential curve
  | 'custom';       // Custom easing

/**
 * Trigger options
 */
export type TriggerType = 
  | 'viewport'      // When in viewport
  | 'immediate'     // Start immediately
  | 'hover'         // On hover
  | 'click'         // On click
  | 'delay'         // After delay
  | 'scroll'        // On scroll position
  | 'manual';       // Manual trigger

/**
 * Icon position
 */
export type IconPosition = 'top' | 'left' | 'right' | 'bottom' | 'inline';

/**
 * Animated Counter component props
 */
export interface AnimatedCounterProps extends BaseComponentProps {
  /** Counter items */
  counters: CounterItem[];
  
  /** Layout variant */
  variant?: CounterVariant;
  
  /** Visual style */
  style?: CounterStyle;
  
  /** Animation easing */
  easing?: AnimationEasing;
  
  /** Default duration (ms) */
  duration?: number;
  
  /** Trigger type */
  trigger?: TriggerType;
  
  /** Trigger delay (ms) */
  triggerDelay?: number;
  
  /** Trigger threshold (0-1 for viewport) */
  triggerThreshold?: number;
  
  /** Enable stagger animation */
  stagger?: boolean;
  
  /** Stagger delay between items (ms) */
  staggerDelay?: number;
  
  /** Enable loop animation */
  loop?: boolean;
  
  /** Loop delay (ms) */
  loopDelay?: number;
  
  /** Icon position */
  iconPosition?: IconPosition;
  
  /** Icon size */
  iconSize?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Number size */
  numberSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  
  /** Show progress bar */
  showProgress?: boolean;
  
  /** Progress bar position */
  progressPosition?: 'top' | 'bottom' | 'background';
  
  /** Progress bar height */
  progressHeight?: 'thin' | 'medium' | 'thick';
  
  /** Enable parallax effect */
  parallax?: boolean;
  
  /** Enable glow effect */
  glow?: boolean;
  
  /** Glow color */
  glowColor?: string;
  
  /** Enable pulse animation on complete */
  pulseOnComplete?: boolean;
  
  /** Enable sound effects */
  soundEnabled?: boolean;
  
  /** Sound type */
  soundType?: 'tick' | 'beep' | 'coin' | 'pop';
  
  /** Grid columns (for grid variant) */
  columns?: 2 | 3 | 4 | 5 | 6;
  
  /** Gap between items */
  gap?: 'none' | 'tight' | 'normal' | 'relaxed' | 'loose';
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Background settings */
  background?: {
    type: 'color' | 'gradient' | 'pattern' | 'animated';
    value: string;
  };
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      columns?: 1 | 2;
      numberSize?: 'sm' | 'md' | 'lg';
      hideLabels?: boolean;
    };
    tablet?: {
      columns?: 2 | 3 | 4;
      numberSize?: 'md' | 'lg' | 'xl';
    };
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  gridClassName?: string;
  itemClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onCounterStart?: string; // Function name
  onCounterComplete?: string; // Function name
  onAllComplete?: string; // Function name
}

/**
 * Counter configuration
 */
export interface CounterConfig {
  container: string;
  item: string;
  number: string;
  label: string;
  description: string;
  icon: string;
  progress: string;
}

/**
 * Complete animated counter variants
 */
export interface AnimatedCounterVariants {
  layout: Record<CounterVariant, CounterConfig>;
  style: Record<CounterStyle, any>;
  easing: Record<AnimationEasing, string>;
  trigger: Record<TriggerType, any>;
}