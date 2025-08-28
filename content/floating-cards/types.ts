/**
 * @fileoverview TypeScript interfaces for Floating Cards component
 * Interactive 3D cards with hover effects and animations
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Card item configuration
 */
export interface FloatingCard {
  /** Unique identifier */
  id: string;
  
  /** Card title */
  title: string;
  
  /** Card description */
  description?: string;
  
  /** Extended content */
  content?: string;
  
  /** Image URL */
  image?: string;
  
  /** Background gradient or color */
  background?: {
    type: 'color' | 'gradient' | 'image';
    value: string;
  };
  
  /** Icon (Lucide icon name or SVG) */
  icon?: string;
  
  /** Icon color */
  iconColor?: string;
  
  /** Tags/categories */
  tags?: string[];
  
  /** Link URL */
  href?: string;
  
  /** CTA button */
  cta?: {
    text: string;
    href: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  };
  
  /** Statistics */
  stats?: {
    label: string;
    value: string;
    icon?: string;
  }[];
  
  /** Author/creator */
  author?: {
    name: string;
    avatar?: string;
    role?: string;
  };
  
  /** Badge */
  badge?: {
    text: string;
    variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  };
  
  /** Featured card */
  featured?: boolean;
  
  /** Floating depth (z-index layer) */
  depth?: number;
  
  /** Animation delay */
  delay?: number;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Card layout variants
 */
export type FloatingCardVariant = 
  | 'standard'      // Standard 3D cards
  | 'stacked'       // Stacked/overlapping cards
  | 'scattered'     // Randomly scattered
  | 'grid'          // Organized grid
  | 'masonry'       // Masonry layout
  | 'carousel'      // 3D carousel
  | 'helix'         // Helix/spiral layout
  | 'wave';         // Wave pattern

/**
 * Card style variants
 */
export type FloatingCardStyle = 
  | 'modern'        // Clean modern design
  | 'glassmorphic'  // Glass morphism
  | 'neumorphic'    // Neumorphism
  | 'brutalist'     // Bold brutalist
  | 'gradient'      // Gradient cards
  | 'neon'          // Neon glow
  | 'minimal'       // Minimalistic
  | 'holographic';  // Holographic effect

/**
 * Hover effect types
 */
export type HoverEffect = 
  | 'tilt'          // 3D tilt effect
  | 'lift'          // Lift up
  | 'rotate'        // 3D rotation
  | 'flip'          // Card flip
  | 'zoom'          // Zoom in
  | 'glitch'        // Glitch effect
  | 'morph'         // Shape morph
  | 'parallax';     // Parallax layers

/**
 * Animation types
 */
export type AnimationType = 
  | 'float'         // Floating animation
  | 'bounce'        // Bounce effect
  | 'pulse'         // Pulsing
  | 'wave'          // Wave motion
  | 'orbit'         // Orbital motion
  | 'none';         // No animation

/**
 * Floating Cards component props
 */
export interface FloatingCardsProps extends BaseComponentProps {
  /** Card items */
  cards: FloatingCard[];
  
  /** Layout variant */
  variant?: FloatingCardVariant;
  
  /** Style variant */
  style?: FloatingCardStyle;
  
  /** Hover effect */
  hoverEffect?: HoverEffect;
  
  /** Animation type */
  animation?: AnimationType;
  
  /** Enable 3D perspective */
  perspective?: boolean;
  
  /** Perspective distance */
  perspectiveDistance?: number;
  
  /** Enable mouse tracking */
  mouseTracking?: boolean;
  
  /** Enable touch gestures */
  touchGestures?: boolean;
  
  /** Auto-rotate cards */
  autoRotate?: boolean;
  
  /** Rotation speed */
  rotationSpeed?: 'slow' | 'normal' | 'fast';
  
  /** Card size */
  cardSize?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Grid columns (for grid variant) */
  columns?: 2 | 3 | 4 | 5 | 6;
  
  /** Gap between cards */
  gap?: 'none' | 'tight' | 'normal' | 'relaxed' | 'loose';
  
  /** Enable shadows */
  shadows?: boolean;
  
  /** Shadow intensity */
  shadowIntensity?: 'light' | 'medium' | 'heavy';
  
  /** Enable glow effects */
  glow?: boolean;
  
  /** Glow color */
  glowColor?: string;
  
  /** Enable blur on non-hovered */
  blurOthers?: boolean;
  
  /** Section title */
  title?: string;
  
  /** Section description */
  description?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Background settings */
  background?: {
    type: 'color' | 'gradient' | 'pattern' | 'animated';
    value: string;
  };
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      columns?: 1 | 2;
      cardSize?: 'sm' | 'md';
      hoverEffect?: HoverEffect;
    };
    tablet?: {
      columns?: 2 | 3 | 4;
      gap?: 'tight' | 'normal';
    };
  };
  
  /** Filter options */
  filters?: {
    enabled: boolean;
    categories: string[];
    activeCategory?: string;
  };
  
  /** Light/particles effects */
  particles?: {
    enabled: boolean;
    type: 'stars' | 'dots' | 'lines' | 'geometric';
    color?: string;
    density?: 'low' | 'medium' | 'high';
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  gridClassName?: string;
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onCardHover?: string; // Function name
  onCardClick?: string; // Function name
}

/**
 * Card configuration
 */
export interface CardConfig {
  container: string;
  card: string;
  inner: string;
  front: string;
  back: string;
  shadow: string;
}

/**
 * Complete floating cards variants
 */
export interface FloatingCardsVariants {
  layout: Record<FloatingCardVariant, CardConfig>;
  style: Record<FloatingCardStyle, any>;
  hover: Record<HoverEffect, any>;
  animation: Record<AnimationType, any>;
}