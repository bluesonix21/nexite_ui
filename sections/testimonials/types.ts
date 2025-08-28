/**
 * @fileoverview TypeScript interfaces for Testimonials component
 * Comprehensive type definitions for testimonial sections
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Customer/Author information interface
 */
export interface TestimonialAuthor {
  /** Author's full name */
  name: string;
  
  /** Author's job title or role */
  role?: string;
  
  /** Author's company or organization */
  company?: string;
  
  /** Author's profile image URL */
  image?: string;
  
  /** Author's social media or profile URL */
  url?: string;
  
  /** Author's location */
  location?: string;
}

/**
 * Individual testimonial interface
 */
export interface Testimonial {
  /** Testimonial content/text */
  content: string;
  
  /** Author information */
  author: TestimonialAuthor;
  
  /** Star rating (1-5) */
  rating?: number;
  
  /** Testimonial date */
  date?: string;
  
  /** Featured testimonial (highlighted) */
  featured?: boolean;
  
  /** Video testimonial URL */
  video?: {
    url: string;
    thumbnail?: string;
    duration?: string;
  };
  
  /** Company/brand logo */
  companyLogo?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  
  /** Additional testimonial image */
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
  
  /** Testimonial source/platform */
  source?: {
    platform: 'google' | 'trustpilot' | 'linkedin' | 'twitter' | 'custom';
    url?: string;
    verified?: boolean;
  };
  
  /** Additional CSS classes */
  className?: string;
  
  /** Testimonial type */
  type?: 'text' | 'video' | 'image' | 'quote';
}

/**
 * Testimonials layout variants
 */
export type TestimonialsVariant = 
  | 'grid'        // Grid layout
  | 'slider'      // Horizontal slider
  | 'carousel'    // Auto-rotating carousel
  | 'masonry'     // Pinterest-style masonry
  | 'single'      // Single large testimonial
  | 'featured'    // One featured + smaller grid
  | 'wall'        // Wall of testimonials
  | 'cards'       // Card-based layout
  | 'minimal';    // Clean minimal layout

/**
 * Grid column options
 */
export type TestimonialsColumns = 1 | 2 | 3 | 4;

/**
 * Testimonials style variants
 */
export type TestimonialsStyle = 
  | 'modern'      // Contemporary design
  | 'classic'     // Traditional testimonial style
  | 'minimal'     // Clean and simple
  | 'corporate'   // Professional business
  | 'creative'    // Artistic and unique
  | 'social';     // Social media style

/**
 * Testimonials theme variants
 */
export type TestimonialsTheme = 
  | 'light'       // Light theme
  | 'dark'        // Dark theme
  | 'neutral'     // Neutral colors
  | 'branded'     // Brand colors
  | 'gradient';   // Gradient backgrounds

/**
 * Rating display options
 */
export type RatingDisplay = 
  | 'stars'       // Star ratings
  | 'numbers'     // Numeric ratings
  | 'both'        // Stars + numbers
  | 'none';       // No ratings

/**
 * Auto-play options for sliders/carousels
 */
export interface AutoPlayOptions {
  /** Enable auto-play */
  enabled: boolean;
  
  /** Delay between slides (in milliseconds) */
  delay?: number;
  
  /** Pause on hover */
  pauseOnHover?: boolean;
  
  /** Loop infinitely */
  loop?: boolean;
}

/**
 * Navigation options for sliders
 */
export interface NavigationOptions {
  /** Show navigation arrows */
  arrows?: boolean;
  
  /** Show dots/pagination */
  dots?: boolean;
  
  /** Enable touch/swipe */
  touch?: boolean;
  
  /** Enable keyboard navigation */
  keyboard?: boolean;
}

/**
 * Testimonials component props interface
 */
export interface TestimonialsProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle/description */
  subtitle?: string;
  
  /** Array of testimonials to display */
  testimonials: Testimonial[];
  
  /** Layout variant */
  variant?: TestimonialsVariant;
  
  /** Number of columns in grid layout */
  columns?: TestimonialsColumns;
  
  /** Style variant */
  style?: TestimonialsStyle;
  
  /** Theme variant */
  theme?: TestimonialsTheme;
  
  /** Rating display configuration */
  ratingDisplay?: RatingDisplay;
  
  /** Text alignment */
  textAlign?: 'left' | 'center' | 'right';
  
  /** Container max width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Show customer photos */
  showPhotos?: boolean;
  
  /** Show company logos */
  showLogos?: boolean;
  
  /** Show testimonial dates */
  showDates?: boolean;
  
  /** Show source/platform info */
  showSources?: boolean;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Enable animations */
  animated?: boolean;
  
  /** Auto-play configuration (for sliders/carousels) */
  autoPlay?: AutoPlayOptions;
  
  /** Navigation configuration (for sliders) */
  navigation?: NavigationOptions;
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      columns?: TestimonialsColumns;
      variant?: TestimonialsVariant;
    };
    tablet?: {
      columns?: TestimonialsColumns;
      variant?: TestimonialsVariant;
    };
  };
  
  /** Custom spacing */
  spacing?: {
    section?: 'tight' | 'normal' | 'relaxed' | 'loose';
    testimonials?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Background options */
  background?: {
    type?: 'none' | 'solid' | 'gradient' | 'pattern' | 'image';
    value?: string;
    opacity?: number;
    overlay?: boolean;
  };
  
  /** Call-to-action button */
  cta?: {
    text: string;
    href: string;
    variant?: 'primary' | 'secondary' | 'outline';
    target?: '_self' | '_blank';
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  headerClassName?: string;
  gridClassName?: string;
  testimonialClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** Accessibility options */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Testimonials component configuration for variants
 */
export interface TestimonialsVariantConfig {
  container: string;
  grid: string;
  testimonial: string;
  content: string;
  author: string;
  rating: string;
  image: string;
  navigation?: string;
}

/**
 * Testimonials component style configuration
 */
export interface TestimonialsStyleConfig {
  container: string;
  testimonial: string;
  content: string;
  author: string;
  rating: string;
  quote: string;
  source: string;
}

/**
 * Testimonials component theme configuration
 */
export interface TestimonialsThemeConfig {
  container: string;
  testimonial: string;
  content: string;
  author: string;
  rating: string;
  border: string;
}

/**
 * Complete testimonials variants configuration
 */
export interface TestimonialsVariants {
  layout: Record<TestimonialsVariant, TestimonialsVariantConfig>;
  style: Record<TestimonialsStyle, TestimonialsStyleConfig>;
  theme: Record<TestimonialsTheme, TestimonialsThemeConfig>;
  columns: Record<TestimonialsColumns, string>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', string>;
  ratingDisplay: Record<RatingDisplay, string>;
}