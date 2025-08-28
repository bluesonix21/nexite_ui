/**
 * @fileoverview TypeScript interfaces for Infinite Marquee component
 * Auto-scrolling content strip with logos, testimonials, or any content
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Marquee item configuration
 */
export interface MarqueeItem {
  /** Unique identifier */
  id: string;
  
  /** Item type */
  type: 'logo' | 'testimonial' | 'text' | 'image' | 'custom';
  
  /** Content based on type */
  content?: string;
  
  /** Image URL (for logo/image types) */
  image?: string;
  
  /** Alt text for images */
  alt?: string;
  
  /** Link URL */
  href?: string;
  
  /** Author (for testimonials) */
  author?: {
    name: string;
    role?: string;
    company?: string;
    avatar?: string;
  };
  
  /** Rating (for testimonials) */
  rating?: number;
  
  /** Custom HTML content */
  html?: string;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Marquee direction
 */
export type MarqueeDirection = 'left' | 'right' | 'up' | 'down';

/**
 * Marquee speed presets
 */
export type MarqueeSpeed = 'slow' | 'normal' | 'fast' | 'custom';

/**
 * Marquee variants
 */
export type MarqueeVariant = 
  | 'logos'         // Company logos
  | 'testimonials'  // Customer testimonials
  | 'text'          // Text announcements
  | 'mixed'         // Mixed content
  | 'cards'         // Card-based items
  | 'minimal'       // Minimal style
  | 'gradient';     // With gradient overlay

/**
 * Marquee style variants
 */
export type MarqueeStyle = 
  | 'modern'        // Clean modern design
  | 'classic'       // Traditional style
  | 'bold'          // Bold and impactful
  | 'subtle'        // Subtle and elegant
  | 'neon'          // Neon/glow effects
  | 'glassmorphic'; // Glass morphism

/**
 * Infinite Marquee component props
 */
export interface InfiniteMarqueeProps extends BaseComponentProps {
  /** Marquee items */
  items: MarqueeItem[];
  
  /** Layout variant */
  variant?: MarqueeVariant;
  
  /** Style variant */
  style?: MarqueeStyle;
  
  /** Scroll direction */
  direction?: MarqueeDirection;
  
  /** Speed preset */
  speed?: MarqueeSpeed;
  
  /** Custom speed in pixels per second */
  customSpeed?: number;
  
  /** Pause on hover */
  pauseOnHover?: boolean;
  
  /** Gradient overlay on edges */
  gradient?: boolean;
  
  /** Gap between items */
  gap?: 'none' | 'tight' | 'normal' | 'relaxed' | 'loose';
  
  /** Height (for horizontal) or width (for vertical) */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'auto';
  
  /** Number of visible items (desktop) */
  visibleItems?: number;
  
  /** Reverse direction */
  reverse?: boolean;
  
  /** Enable autoplay */
  autoplay?: boolean;
  
  /** Delay before start (ms) */
  delay?: number;
  
  /** Section title */
  title?: string;
  
  /** Section description */
  description?: string;
  
  /** Background style */
  background?: 'transparent' | 'light' | 'dark' | 'gradient' | 'pattern';
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      visibleItems?: number;
      speed?: MarqueeSpeed;
      size?: 'sm' | 'md' | 'lg';
    };
    tablet?: {
      visibleItems?: number;
      speed?: MarqueeSpeed;
    };
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  trackClassName?: string;
  itemClassName?: string;
  
  /** Section ID */
  sectionId?: string;
}

/**
 * Marquee configuration
 */
export interface MarqueeConfig {
  container: string;
  track: string;
  item: string;
  gradient: string;
}

/**
 * Complete marquee variants
 */
export interface MarqueeVariants {
  layout: Record<MarqueeVariant, MarqueeConfig>;
  style: Record<MarqueeStyle, any>;
  speed: Record<MarqueeSpeed, number>;
  gap: Record<string, string>;
}