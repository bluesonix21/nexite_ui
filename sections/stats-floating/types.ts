/**
 * @fileoverview TypeScript interfaces for Floating Stats component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Individual stat configuration
 */
export interface FloatingStat {
  /** The numeric value or text to display */
  value: string | number;
  
  /** Label/description for the stat */
  label: string;
  
  /** Optional prefix (e.g., "$", "+") */
  prefix?: string;
  
  /** Optional suffix (e.g., "%", "k", "M") */
  suffix?: string;
  
  /** Icon (SVG string or icon name) */
  icon?: string;
  
  /** Custom color for this stat */
  color?: string;
  
  /** Gradient colors [from, to] */
  gradient?: [string, string];
  
  /** Trend indicator */
  trend?: {
    value: number;
    direction: 'up' | 'down' | 'neutral';
    text?: string;
  };
  
  /** Additional description */
  description?: string;
  
  /** Animate counting from 0 to value */
  animateCount?: boolean;
  
  /** Animation duration for counting (ms) */
  countDuration?: number;
  
  /** Decimal places for number formatting */
  decimals?: number;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Featured/highlighted stat */
  featured?: boolean;
  
  /** Floating animation speed (1-10) */
  floatSpeed?: number;
  
  /** Floating animation delay (ms) */
  floatDelay?: number;
  
  /** Click handler identifier */
  onClick?: string;
  
  /** Hover effect type */
  hoverEffect?: 'scale' | 'glow' | 'tilt' | 'none';
}

/**
 * Animation configuration
 */
export interface FloatingAnimation {
  /** Enable floating animation */
  enabled: boolean;
  
  /** Animation type */
  type: 'float' | 'pulse' | 'bounce' | 'orbit' | 'wave';
  
  /** Animation speed (1-10) */
  speed?: number;
  
  /** Enable parallax on scroll */
  parallax?: boolean;
  
  /** Parallax intensity (0-1) */
  parallaxIntensity?: number;
  
  /** Enable hover pause */
  pauseOnHover?: boolean;
  
  /** Stagger animation between items */
  stagger?: boolean;
  
  /** Stagger delay (ms) */
  staggerDelay?: number;
}

/**
 * Background effects
 */
export interface FloatingBackground {
  /** Background type */
  type: 'none' | 'gradient' | 'mesh' | 'aurora' | 'particles' | 'blur';
  
  /** Gradient colors */
  gradientColors?: string[];
  
  /** Blur amount */
  blurAmount?: number;
  
  /** Particle count */
  particleCount?: number;
  
  /** Custom pattern */
  pattern?: string;
  
  /** Opacity */
  opacity?: number;
}

/**
 * Card style configuration
 */
export interface FloatingCardStyle {
  /** Base style */
  type: 'glass' | 'solid' | 'gradient' | 'neon' | 'minimal' | 'neumorphic';
  
  /** Border style */
  border?: 'none' | 'solid' | 'gradient' | 'glow';
  
  /** Shadow style */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'glow' | 'colored';
  
  /** Backdrop blur */
  blur?: boolean;
  
  /** Corner radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

/**
 * Floating Stats component properties
 */
export interface FloatingStatsProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section tagline */
  tagline?: string;
  
  /** List of stats to display */
  stats: FloatingStat[];
  
  /** Layout variant */
  variant?: 'floating' | 'grid' | 'carousel' | 'scattered' | 'orbit' | 'masonry';
  
  /** Number of columns (for grid variant) */
  columns?: 2 | 3 | 4 | 5 | 6;
  
  /** Size variant */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'gradient' | 'neon' | 'cosmic';
  
  /** Card style configuration */
  cardStyle?: FloatingCardStyle;
  
  /** Animation configuration */
  animation?: FloatingAnimation;
  
  /** Background effects */
  background?: FloatingBackground;
  
  /** Gap between cards */
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Show trends */
  showTrends?: boolean;
  
  /** Show descriptions */
  showDescriptions?: boolean;
  
  /** Enable count animation */
  enableCountAnimation?: boolean;
  
  /** Count animation duration (ms) */
  countDuration?: number;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Container classes */
  containerClassName?: string;
  
  /** Card classes */
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Auto-rotate for orbit variant */
  autoRotate?: boolean;
  
  /** Rotation speed (for orbit variant) */
  rotationSpeed?: number;
  
  /** Enable 3D perspective */
  enable3D?: boolean;
  
  /** Perspective depth */
  perspectiveDepth?: number;
}

/**
 * Layout variant configuration
 */
export interface FloatingLayoutConfig {
  container: string;
  wrapper: string;
  card: string;
  content: string;
  animation: string;
}

/**
 * Card variant configuration
 */
export interface FloatingCardConfig {
  base: string;
  hover: string;
  border: string;
  shadow: string;
  background: string;
}