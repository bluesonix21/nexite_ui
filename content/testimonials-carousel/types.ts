/**
 * @fileoverview TypeScript interfaces for Testimonials Carousel component
 * Customer reviews and testimonials slider
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Single testimonial configuration
 */
export interface Testimonial {
  /** Unique identifier */
  id: string;
  
  /** Testimonial text/content */
  content: string;
  
  /** Author name */
  author: string;
  
  /** Author role/title */
  role?: string;
  
  /** Company/organization */
  company?: string;
  
  /** Author avatar/photo URL */
  avatar?: string;
  
  /** Rating (1-5) */
  rating?: number;
  
  /** Date */
  date?: string;
  
  /** Is featured */
  featured?: boolean;
  
  /** Custom badge */
  badge?: {
    text: string;
    color?: string;
  };
  
  /** Source (e.g., Google, Trustpilot) */
  source?: {
    name: string;
    icon?: string;
    url?: string;
  };
  
  /** Verified status */
  verified?: boolean;
  
  /** Custom CSS class */
  className?: string;
}

/**
 * Carousel layout variants
 */
export type CarouselLayout = 
  | 'single'          // One testimonial at a time
  | 'multiple'        // Multiple cards visible
  | 'centered'        // Centered with side previews
  | 'stacked'         // Stacked cards
  | 'masonry'         // Masonry grid
  | 'timeline'        // Timeline layout
  | 'quotes'          // Quote-focused layout
  | 'compact';        // Compact layout

/**
 * Carousel style variants
 */
export type CarouselStyle = 
  | 'modern'          // Clean modern design
  | 'minimal'         // Minimalistic
  | 'cards'           // Card-based
  | 'bubbles'         // Speech bubbles
  | 'gradient'        // Gradient backgrounds
  | 'glassmorphic'    // Glass morphism
  | 'neon'            // Neon style
  | 'elegant';        // Elegant design

/**
 * Navigation style
 */
export type NavigationStyle = 
  | 'arrows'          // Arrow buttons
  | 'dots'            // Dot indicators
  | 'both'            // Arrows and dots
  | 'thumbnails'      // Thumbnail navigation
  | 'numbers'         // Numbered pagination
  | 'none';           // No navigation

/**
 * Animation type
 */
export type AnimationType = 
  | 'slide'           // Slide transition
  | 'fade'            // Fade transition
  | 'scale'           // Scale transition
  | 'flip'            // Flip transition
  | 'rotate'          // Rotate transition
  | 'none';           // No animation

/**
 * Testimonials Carousel component props
 */
export interface TestimonialsCarouselProps extends BaseComponentProps {
  /** Testimonials data */
  testimonials: Testimonial[];
  
  /** Layout variant */
  layout?: CarouselLayout;
  
  /** Visual style */
  style?: CarouselStyle;
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Auto-play carousel */
  autoplay?: boolean;
  
  /** Auto-play interval (ms) */
  autoplayInterval?: number;
  
  /** Pause on hover */
  pauseOnHover?: boolean;
  
  /** Loop/infinite scroll */
  loop?: boolean;
  
  /** Items per view */
  itemsPerView?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  
  /** Spacing between items */
  spacing?: 'none' | 'tight' | 'normal' | 'relaxed' | 'loose';
  
  /** Navigation style */
  navigation?: NavigationStyle;
  
  /** Show navigation arrows */
  showArrows?: boolean;
  
  /** Show dots/indicators */
  showDots?: boolean;
  
  /** Arrow position */
  arrowPosition?: 'inside' | 'outside' | 'overlay';
  
  /** Animation type */
  animation?: AnimationType;
  
  /** Animation duration (ms) */
  animationDuration?: number;
  
  /** Show ratings */
  showRatings?: boolean;
  
  /** Rating style */
  ratingStyle?: 'stars' | 'hearts' | 'circles' | 'numbers';
  
  /** Show avatars */
  showAvatars?: boolean;
  
  /** Avatar style */
  avatarStyle?: 'circle' | 'square' | 'rounded';
  
  /** Show company logos */
  showCompanyLogos?: boolean;
  
  /** Show dates */
  showDates?: boolean;
  
  /** Date format */
  dateFormat?: 'relative' | 'short' | 'long';
  
  /** Show source */
  showSource?: boolean;
  
  /** Show verified badge */
  showVerifiedBadge?: boolean;
  
  /** Enable swipe/touch */
  enableSwipe?: boolean;
  
  /** Enable keyboard navigation */
  enableKeyboard?: boolean;
  
  /** Quote style */
  quoteStyle?: 'default' | 'large' | 'italic' | 'decorative';
  
  /** Show quote marks */
  showQuoteMarks?: boolean;
  
  /** Background configuration */
  background?: {
    type: 'color' | 'gradient' | 'pattern' | 'image';
    value: string;
  };
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Card shadow */
  cardShadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Enable parallax effect */
  parallax?: boolean;
  
  /** Highlight featured */
  highlightFeatured?: boolean;
  
  /** Randomize order */
  randomize?: boolean;
  
  /** Filter by rating */
  minRating?: number;
  
  /** Max content length */
  maxContentLength?: number;
  
  /** Show read more */
  showReadMore?: boolean;
  
  /** CTA section */
  cta?: {
    text: string;
    buttonText: string;
    buttonUrl: string;
    buttonVariant?: 'primary' | 'secondary' | 'outline';
  };
  
  /** Statistics */
  stats?: {
    totalReviews?: number;
    averageRating?: number;
    satisfactionRate?: string;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onTestimonialChange?: string; // Function name
  onTestimonialClick?: string; // Function name
  onNavigate?: string; // Function name
}

/**
 * Complete testimonials carousel variants
 */
export interface TestimonialsCarouselVariants {
  layout: Record<CarouselLayout, any>;
  style: Record<CarouselStyle, any>;
  navigation: Record<NavigationStyle, any>;
  animation: Record<AnimationType, string>;
}