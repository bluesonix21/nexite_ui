/**
 * @fileoverview TypeScript interfaces for Features component
 * Comprehensive type definitions for feature sections
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Individual feature item interface
 */
export interface Feature {
  /** Feature title */
  title: string;
  
  /** Feature description */
  description: string;
  
  /** Optional icon name (Lucide icons) */
  icon?: string;
  
  /** Optional image */
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  
  /** Optional link */
  link?: {
    href: string;
    text: string;
    target?: '_self' | '_blank';
    variant?: 'default' | 'primary' | 'secondary' | 'ghost';
  };
  
  /** Additional CSS classes */
  className?: string;
  
  /** Feature priority (for highlighting) */
  priority?: 'normal' | 'high' | 'featured';
  
  /** Badge or tag */
  badge?: {
    text: string;
    variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'destructive';
  };
}

/**
 * Features component layout variants
 */
export type FeaturesVariant = 
  | 'grid'        // Grid layout with cards
  | 'list'        // List layout (vertical)
  | 'cards'       // Enhanced card layout
  | 'highlight'   // Highlighted main feature + grid
  | 'minimal'     // Clean minimal layout
  | 'icons-left'  // Icons on the left side
  | 'icons-top'   // Icons on top
  | 'bento';      // Bento box style layout

/**
 * Grid column options
 */
export type FeaturesColumns = 1 | 2 | 3 | 4 | 6;

/**
 * Features component style variants
 */
export type FeaturesStyle = 
  | 'modern'      // Contemporary design
  | 'minimal'     // Clean and simple
  | 'corporate'   // Professional business
  | 'creative'    // Artistic and unique
  | 'tech'        // Technology-focused
  | 'elegant';    // Sophisticated design

/**
 * Features component theme variants
 */
export type FeaturesTheme = 
  | 'light'       // Light theme
  | 'dark'        // Dark theme  
  | 'neutral'     // Neutral colors
  | 'branded'     // Brand colors
  | 'gradient';   // Gradient backgrounds

/**
 * Icon display options
 */
export type IconDisplay = 
  | 'default'     // Standard icon size
  | 'large'       // Large icons
  | 'small'       // Small icons
  | 'none';       // No icons

/**
 * Text alignment options
 */
export type TextAlign = 'left' | 'center' | 'right';

/**
 * Container max width options
 */
export type MaxWidth = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

/**
 * Features component props interface
 */
export interface FeaturesProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle/description */
  subtitle?: string;
  
  /** Array of features to display */
  features: Feature[];
  
  /** Layout variant */
  variant?: FeaturesVariant;
  
  /** Number of columns in grid layout */
  columns?: FeaturesColumns;
  
  /** Style variant */
  style?: FeaturesStyle;
  
  /** Theme variant */
  theme?: FeaturesTheme;
  
  /** Icon display configuration */
  iconDisplay?: IconDisplay;
  
  /** Text alignment */
  textAlign?: TextAlign;
  
  /** Container max width */
  maxWidth?: MaxWidth;
  
  /** Show feature images */
  showImages?: boolean;
  
  /** Show feature links */
  showLinks?: boolean;
  
  /** Show feature badges */
  showBadges?: boolean;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Enable animations */
  animated?: boolean;
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      columns?: FeaturesColumns;
      variant?: FeaturesVariant;
    };
    tablet?: {
      columns?: FeaturesColumns;
      variant?: FeaturesVariant;
    };
  };
  
  /** Custom spacing */
  spacing?: {
    section?: 'tight' | 'normal' | 'relaxed' | 'loose';
    features?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Background options */
  background?: {
    type?: 'none' | 'solid' | 'gradient' | 'pattern';
    value?: string;
    opacity?: number;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  headerClassName?: string;
  gridClassName?: string;
  featureClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** Accessibility options */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Features component configuration for variants
 */
export interface FeaturesVariantConfig {
  container: string;
  grid: string;
  feature: string;
  icon: string;
  title: string;
  description: string;
  link: string;
}

/**
 * Features component style configuration
 */
export interface FeaturesStyleConfig {
  container: string;
  feature: string;
  icon: string;
  title: string;
  description: string;
  badge: string;
}

/**
 * Features component theme configuration
 */
export interface FeaturesThemeConfig {
  container: string;
  feature: string;
  title: string;
  description: string;
  icon: string;
  link: string;
}

/**
 * Complete features variants configuration
 */
export interface FeaturesVariants {
  layout: Record<FeaturesVariant, FeaturesVariantConfig>;
  style: Record<FeaturesStyle, FeaturesStyleConfig>;
  theme: Record<FeaturesTheme, FeaturesThemeConfig>;
  columns: Record<FeaturesColumns, string>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', string>;
  iconDisplay: Record<IconDisplay, string>;
}