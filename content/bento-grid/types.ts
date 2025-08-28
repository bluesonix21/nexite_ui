/**
 * @fileoverview TypeScript interfaces for Bento Grid Gallery component
 * Modern magazine-style grid layout with asymmetric tiles
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Bento grid item configuration
 */
export interface BentoItem {
  /** Unique identifier */
  id: string;
  
  /** Item title */
  title: string;
  
  /** Item description */
  description?: string;
  
  /** Image URL */
  image?: string;
  
  /** Video URL (for video tiles) */
  video?: string;
  
  /** Icon name (Lucide) */
  icon?: string;
  
  /** Link URL */
  href?: string;
  
  /** Category/tag */
  category?: string;
  
  /** Author info */
  author?: {
    name: string;
    avatar?: string;
    role?: string;
  };
  
  /** Statistics */
  stats?: {
    views?: string;
    likes?: string;
    comments?: string;
    shares?: string;
  };
  
  /** Grid span configuration */
  span?: {
    cols?: 1 | 2 | 3 | 4;
    rows?: 1 | 2 | 3;
  };
  
  /** Custom background */
  background?: {
    type: 'color' | 'gradient' | 'image' | 'video';
    value: string;
  };
  
  /** Featured item */
  featured?: boolean;
  
  /** Content alignment */
  align?: 'top-left' | 'top-right' | 'center' | 'bottom-left' | 'bottom-right';
  
  /** Overlay style */
  overlay?: 'none' | 'dark' | 'light' | 'gradient';
  
  /** Animation on hover */
  animation?: 'zoom' | 'slide' | 'fade' | 'parallax';
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Bento grid layout variants
 */
export type BentoVariant = 
  | 'magazine'      // Magazine-style with mixed sizes
  | 'mosaic'        // Artistic mosaic pattern
  | 'featured'      // One large featured + small tiles
  | 'balanced'      // Balanced symmetric layout
  | 'cascade'       // Pinterest-style cascade
  | 'minimal'       // Clean minimal spacing
  | 'compact'       // Dense grid with small gaps
  | 'editorial';    // Editorial/newspaper style

/**
 * Grid style variants
 */
export type BentoStyle = 
  | 'modern'        // Clean modern design
  | 'glassmorphic'  // Glass morphism effects
  | 'brutalist'     // Bold brutalist design
  | 'neomorphic'    // Soft UI neumorphism
  | 'flat'          // Flat design
  | 'material'      // Material design inspired
  | 'organic'       // Organic shapes and curves
  | 'cyberpunk';    // Futuristic cyberpunk style

/**
 * Animation presets
 */
export type BentoAnimation = 
  | 'subtle'        // Subtle hover effects
  | 'dynamic'       // Dynamic animations
  | 'smooth'        // Smooth transitions
  | 'bouncy'        // Playful bounce effects
  | 'glitch'        // Glitch effects
  | 'morphing'      // Shape morphing
  | 'parallax'      // Parallax scrolling
  | 'none';         // No animations

/**
 * Bento Grid component props
 */
export interface BentoGridProps extends BaseComponentProps {
  /** Grid items */
  items: BentoItem[];
  
  /** Layout variant */
  variant?: BentoVariant;
  
  /** Style variant */
  style?: BentoStyle;
  
  /** Animation preset */
  animation?: BentoAnimation;
  
  /** Grid columns (desktop) */
  columns?: 2 | 3 | 4 | 5 | 6;
  
  /** Grid gap size */
  gap?: 'none' | 'tight' | 'normal' | 'relaxed' | 'loose';
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Enable auto-flow */
  autoFlow?: boolean;
  
  /** Enable masonry layout */
  masonry?: boolean;
  
  /** Aspect ratio for items */
  aspectRatio?: 'square' | 'video' | 'portrait' | 'landscape' | 'auto';
  
  /** Enable lazy loading */
  lazyLoad?: boolean;
  
  /** Enable infinite scroll */
  infiniteScroll?: boolean;
  
  /** Show item overlay on hover */
  showOverlay?: boolean;
  
  /** Enable lightbox on click */
  lightbox?: boolean;
  
  /** Filter options */
  filters?: {
    enabled: boolean;
    categories: string[];
    activeCategory?: string;
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      columns?: 1 | 2;
      gap?: 'tight' | 'normal';
    };
    tablet?: {
      columns?: 2 | 3 | 4;
      gap?: 'normal' | 'relaxed';
    };
  };
  
  /** Section title */
  title?: string;
  
  /** Section description */
  description?: string;
  
  /** Show view all link */
  viewAll?: {
    text: string;
    href: string;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  gridClassName?: string;
  itemClassName?: string;
  
  /** Section ID */
  sectionId?: string;
}

/**
 * Bento grid configuration
 */
export interface BentoGridConfig {
  container: string;
  grid: string;
  item: string;
  overlay: string;
  content: string;
}

/**
 * Complete bento grid variants
 */
export interface BentoGridVariants {
  layout: Record<BentoVariant, BentoGridConfig>;
  style: Record<BentoStyle, any>;
  animation: Record<BentoAnimation, any>;
  gap: Record<string, string>;
}