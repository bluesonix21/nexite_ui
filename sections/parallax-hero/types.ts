/**
 * @fileoverview TypeScript interfaces for Parallax Hero component
 * Hero section with parallax scrolling effects
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Parallax layer configuration
 */
export interface ParallaxLayer {
  /** Layer ID */
  id: string;
  
  /** Layer type */
  type: 'image' | 'video' | 'text' | 'shape' | 'particle' | 'custom';
  
  /** Content source (image/video URL or text) */
  content: string;
  
  /** Parallax speed (0-2, 1 = normal) */
  speed: number;
  
  /** Layer depth (z-index) */
  depth: number;
  
  /** Initial position */
  position?: {
    x?: string;
    y?: string;
  };
  
  /** Size configuration */
  size?: {
    width?: string;
    height?: string;
  };
  
  /** Opacity (0-1) */
  opacity?: number;
  
  /** Blur amount (px) */
  blur?: number;
  
  /** Animation settings */
  animation?: {
    type: 'float' | 'rotate' | 'scale' | 'fade' | 'slide';
    duration?: number;
    delay?: number;
    loop?: boolean;
  };
  
  /** Responsive visibility */
  responsive?: {
    mobile?: boolean;
    tablet?: boolean;
    desktop?: boolean;
  };
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Hero style variants
 */
export type HeroStyle = 
  | 'modern'        // Clean modern design
  | 'gradient'      // Gradient backgrounds
  | 'glassmorphic'  // Glass morphism
  | 'cosmic'        // Space/cosmic theme
  | 'nature'        // Natural/organic
  | 'tech'          // Tech/futuristic
  | 'minimal'       // Minimalistic
  | 'bold';         // Bold and dramatic

/**
 * Hero layout variants
 */
export type HeroLayout = 
  | 'centered'      // Center aligned content
  | 'split'         // Split screen
  | 'asymmetric'    // Asymmetric layout
  | 'fullscreen'    // Full viewport height
  | 'stacked'       // Stacked layers
  | 'diagonal'      // Diagonal composition
  | 'circular'      // Circular/radial
  | 'zigzag';       // Zigzag pattern

/**
 * Content alignment
 */
export type ContentAlignment = 
  | 'left'
  | 'center'
  | 'right'
  | 'justify';

/**
 * Overlay configuration
 */
export interface OverlayConfig {
  /** Enable overlay */
  enabled: boolean;
  
  /** Overlay type */
  type: 'color' | 'gradient' | 'pattern' | 'mesh';
  
  /** Overlay color/gradient */
  value: string;
  
  /** Overlay opacity */
  opacity: number;
  
  /** Blend mode */
  blendMode?: 'normal' | 'multiply' | 'screen' | 'overlay' | 'darken' | 'lighten';
}

/**
 * CTA button configuration
 */
export interface CTAButton {
  /** Button text */
  text: string;
  
  /** Button link */
  href: string;
  
  /** Button variant */
  variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  
  /** Button size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Icon */
  icon?: string;
  
  /** Icon position */
  iconPosition?: 'left' | 'right';
  
  /** Custom classes */
  className?: string;
}

/**
 * Particle effect configuration
 */
export interface ParticleConfig {
  /** Enable particles */
  enabled: boolean;
  
  /** Particle type */
  type: 'stars' | 'snow' | 'bubbles' | 'fireflies' | 'geometric' | 'custom';
  
  /** Number of particles */
  count: number;
  
  /** Particle color */
  color?: string;
  
  /** Particle size range */
  sizeRange?: [number, number];
  
  /** Movement speed */
  speed?: number;
  
  /** Movement direction */
  direction?: 'up' | 'down' | 'left' | 'right' | 'random';
}

/**
 * Parallax Hero component props
 */
export interface ParallaxHeroProps extends BaseComponentProps {
  /** Hero title */
  title: string;
  
  /** Title HTML tag */
  titleTag?: 'h1' | 'h2' | 'h3';
  
  /** Subtitle */
  subtitle?: string;
  
  /** Description text */
  description?: string;
  
  /** Hero layout */
  layout?: HeroLayout;
  
  /** Visual style */
  style?: HeroStyle;
  
  /** Content alignment */
  alignment?: ContentAlignment;
  
  /** Parallax layers */
  layers?: ParallaxLayer[];
  
  /** Enable parallax effect */
  parallaxEnabled?: boolean;
  
  /** Parallax intensity (0-2) */
  parallaxIntensity?: number;
  
  /** Mouse parallax */
  mouseParallax?: boolean;
  
  /** Gyroscope parallax (mobile) */
  gyroParallax?: boolean;
  
  /** Background image */
  backgroundImage?: string;
  
  /** Background video */
  backgroundVideo?: string;
  
  /** Background color/gradient */
  backgroundColor?: string;
  
  /** Overlay configuration */
  overlay?: OverlayConfig;
  
  /** CTA buttons */
  buttons?: CTAButton[];
  
  /** Show scroll indicator */
  scrollIndicator?: boolean;
  
  /** Scroll indicator style */
  scrollIndicatorStyle?: 'arrow' | 'mouse' | 'chevron' | 'text';
  
  /** Hero height */
  height?: 'auto' | 'screen' | 'large' | 'medium' | 'small' | string;
  
  /** Minimum height */
  minHeight?: string;
  
  /** Maximum height */
  maxHeight?: string;
  
  /** Padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Enable particles */
  particles?: ParticleConfig;
  
  /** Enable text animation */
  textAnimation?: {
    enabled: boolean;
    type: 'fade' | 'slide' | 'typewriter' | 'glitch' | 'reveal';
    duration?: number;
    delay?: number;
    stagger?: number;
  };
  
  /** Enable reveal animation on scroll */
  revealOnScroll?: boolean;
  
  /** Badge/tag text */
  badge?: {
    text: string;
    variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  };
  
  /** Features list */
  features?: string[];
  
  /** Social links */
  socialLinks?: {
    platform: string;
    url: string;
    icon?: string;
  }[];
  
  /** Video play button */
  videoButton?: {
    enabled: boolean;
    videoUrl: string;
    text?: string;
  };
  
  /** Stats/metrics */
  stats?: {
    value: string;
    label: string;
    icon?: string;
  }[];
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      layout?: HeroLayout;
      height?: string;
      hideParallax?: boolean;
    };
    tablet?: {
      layout?: HeroLayout;
      height?: string;
    };
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  contentClassName?: string;
  titleClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onScrollDown?: string; // Function name
  onCTAClick?: string; // Function name
}

/**
 * Hero configuration
 */
export interface HeroConfig {
  container: string;
  content: string;
  title: string;
  subtitle: string;
  description: string;
  buttons: string;
  overlay: string;
}

/**
 * Complete parallax hero variants
 */
export interface ParallaxHeroVariants {
  layout: Record<HeroLayout, HeroConfig>;
  style: Record<HeroStyle, any>;
}