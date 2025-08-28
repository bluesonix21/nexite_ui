/**
 * @fileoverview TypeScript interfaces for Before/After Slider component
 * Interactive comparison slider for images and content
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Slider orientation
 */
export type SliderOrientation = 'horizontal' | 'vertical' | 'diagonal';

/**
 * Slider handle style
 */
export type HandleStyle = 'line' | 'circle' | 'arrow' | 'custom';

/**
 * Comparison mode
 */
export type ComparisonMode = 'slider' | 'hover' | 'click' | 'auto';

/**
 * Before/After slider variants
 */
export type BeforeAfterVariant = 
  | 'standard'      // Standard comparison
  | 'minimal'       // Minimal design
  | 'detailed'      // With labels and descriptions
  | 'split'         // Split screen
  | 'overlay'       // Overlay comparison
  | 'spotlight'     // Spotlight reveal
  | 'reveal';       // Progressive reveal

/**
 * Slider style variants
 */
export type BeforeAfterStyle = 
  | 'modern'        // Clean modern design
  | 'classic'       // Traditional style
  | 'elegant'       // Sophisticated look
  | 'bold'          // Strong visual impact
  | 'minimal'       // Minimalistic
  | 'glassmorphic'  // Glass morphism
  | 'neon';         // Neon glow effects

/**
 * Before/After content item
 */
export interface BeforeAfterItem {
  /** Before image URL */
  beforeImage: string;
  
  /** After image URL */
  afterImage: string;
  
  /** Before label */
  beforeLabel?: string;
  
  /** After label */
  afterLabel?: string;
  
  /** Item title */
  title?: string;
  
  /** Item description */
  description?: string;
  
  /** Alt text for accessibility */
  alt?: string;
  
  /** Custom handle content */
  handleContent?: string;
  
  /** Initial slider position (0-100) */
  initialPosition?: number;
  
  /** Enable zoom on hover */
  enableZoom?: boolean;
  
  /** Stats or metrics */
  stats?: {
    before?: { label: string; value: string }[];
    after?: { label: string; value: string }[];
  };
}

/**
 * Before/After Slider component props
 */
export interface BeforeAfterProps extends BaseComponentProps {
  /** Main comparison item */
  item: BeforeAfterItem;
  
  /** Additional comparison items (for gallery mode) */
  items?: BeforeAfterItem[];
  
  /** Layout variant */
  variant?: BeforeAfterVariant;
  
  /** Style variant */
  style?: BeforeAfterStyle;
  
  /** Slider orientation */
  orientation?: SliderOrientation;
  
  /** Handle style */
  handleStyle?: HandleStyle;
  
  /** Comparison mode */
  mode?: ComparisonMode;
  
  /** Show labels */
  showLabels?: boolean;
  
  /** Label position */
  labelPosition?: 'top' | 'bottom' | 'overlay';
  
  /** Enable keyboard navigation */
  keyboard?: boolean;
  
  /** Enable touch/swipe */
  touch?: boolean;
  
  /** Animation speed (ms) */
  animationSpeed?: number;
  
  /** Auto-play settings */
  autoPlay?: {
    enabled: boolean;
    duration?: number;
    pauseOnHover?: boolean;
  };
  
  /** Container aspect ratio */
  aspectRatio?: 'square' | '16:9' | '4:3' | '21:9' | 'auto';
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Border radius */
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Shadow effect */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  
  /** Section title */
  title?: string;
  
  /** Section description */
  description?: string;
  
  /** Call-to-action */
  cta?: {
    text: string;
    href: string;
    variant?: 'primary' | 'secondary' | 'outline';
  };
  
  /** Gallery mode settings */
  gallery?: {
    enabled: boolean;
    columns?: 2 | 3 | 4;
    gap?: 'tight' | 'normal' | 'relaxed';
    showThumbnails?: boolean;
  };
  
  /** Background settings */
  background?: {
    type: 'color' | 'gradient' | 'pattern' | 'image';
    value: string;
  };
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      orientation?: SliderOrientation;
      showLabels?: boolean;
      handleStyle?: HandleStyle;
    };
    tablet?: {
      maxWidth?: 'md' | 'lg' | 'xl';
    };
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  sliderClassName?: string;
  handleClassName?: string;
  labelClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onSliderChange?: string; // Function name for slider change
  onSliderComplete?: string; // Function name for comparison complete
}

/**
 * Slider configuration
 */
export interface SliderConfig {
  container: string;
  wrapper: string;
  before: string;
  after: string;
  handle: string;
  label: string;
}

/**
 * Complete before/after variants
 */
export interface BeforeAfterVariants {
  layout: Record<BeforeAfterVariant, SliderConfig>;
  style: Record<BeforeAfterStyle, any>;
  handle: Record<HandleStyle, any>;
}