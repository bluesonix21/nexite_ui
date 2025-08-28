/**
 * @fileoverview TypeScript interfaces for CTA Banner component
 * Call-to-action banners for conversions and user engagement
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * CTA banner layout variants
 */
export type CTALayout = 
  | 'horizontal'        // Side-by-side layout
  | 'vertical'          // Stacked layout
  | 'centered'          // Centered content
  | 'split'             // Split screen layout
  | 'overlay'           // Text overlay on background
  | 'minimal'           // Minimal text-only
  | 'card'              // Card-style banner
  | 'full-width';       // Full width banner

/**
 * CTA banner style variants
 */
export type CTAStyle = 
  | 'modern'            // Clean modern design
  | 'minimal'           // Minimalistic
  | 'bold'              // Bold and impactful
  | 'gradient'          // Gradient backgrounds
  | 'outlined'          // Outlined style
  | 'filled'            // Filled backgrounds
  | 'glassmorphic'      // Glass effect
  | 'neumorphic';       // Soft 3D effect

/**
 * CTA banner size variants
 */
export type CTASize = 
  | 'sm'                // Small banner
  | 'md'                // Medium banner
  | 'lg'                // Large banner
  | 'xl';               // Extra large banner

/**
 * Button configuration
 */
export interface CTAButton {
  /** Button text */
  text: string;
  
  /** Button URL */
  url?: string;
  
  /** Button style variant */
  style?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  
  /** Button size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Button icon */
  icon?: string;
  
  /** Icon position */
  iconPosition?: 'left' | 'right';
  
  /** Click handler function name */
  onClick?: string;
  
  /** Open in new tab */
  newTab?: boolean;
  
  /** Button disabled state */
  disabled?: boolean;
  
  /** Loading state */
  loading?: boolean;
  
  /** Loading text */
  loadingText?: string;
  
  /** Button ID */
  id?: string;
  
  /** Custom CSS class */
  className?: string;
  
  /** Analytics tracking */
  trackingId?: string;
  
  /** A/B test variant */
  variant?: string;
}

/**
 * Social proof element
 */
export interface SocialProof {
  /** Type of social proof */
  type: 'testimonial' | 'rating' | 'users' | 'companies' | 'features' | 'badges';
  
  /** Display value */
  value?: string | number;
  
  /** Label or description */
  label?: string;
  
  /** Icon or image */
  icon?: string;
  
  /** Rating value (for rating type) */
  rating?: number;
  
  /** Maximum rating value */
  maxRating?: number;
  
  /** Star style for ratings */
  starStyle?: 'filled' | 'outline' | 'half';
  
  /** Testimonial text */
  testimonial?: string;
  
  /** Author name */
  author?: string;
  
  /** Author title */
  authorTitle?: string;
  
  /** Author avatar */
  authorAvatar?: string;
  
  /** Company logos (for companies type) */
  logos?: Array<{
    src: string;
    alt: string;
    url?: string;
  }>;
  
  /** Feature list (for features type) */
  features?: string[];
  
  /** Badge configuration */
  badge?: {
    text: string;
    color?: string;
    icon?: string;
  };
}

/**
 * Media configuration
 */
export interface CTAMedia {
  /** Media type */
  type: 'image' | 'video' | 'animation' | 'illustration';
  
  /** Media source */
  src: string;
  
  /** Alt text for images */
  alt?: string;
  
  /** Media width */
  width?: number;
  
  /** Media height */
  height?: number;
  
  /** Video poster image */
  poster?: string;
  
  /** Video autoplay */
  autoplay?: boolean;
  
  /** Video loop */
  loop?: boolean;
  
  /** Video muted */
  muted?: boolean;
  
  /** Video controls */
  controls?: boolean;
  
  /** Media position */
  position?: 'left' | 'right' | 'top' | 'bottom' | 'background';
  
  /** Media aspect ratio */
  aspectRatio?: '1:1' | '4:3' | '16:9' | '3:2' | 'auto';
  
  /** Object fit for images/videos */
  objectFit?: 'cover' | 'contain' | 'fill' | 'scale-down';
  
  /** Loading strategy */
  loading?: 'lazy' | 'eager';
  
  /** Media overlay */
  overlay?: {
    type: 'gradient' | 'color' | 'pattern';
    value: string;
    opacity?: number;
  };
}

/**
 * Form configuration for inline forms
 */
export interface CTAForm {
  /** Form type */
  type: 'email' | 'newsletter' | 'contact' | 'demo' | 'custom';
  
  /** Form fields */
  fields: Array<{
    name: string;
    type: 'text' | 'email' | 'tel' | 'select' | 'textarea' | 'checkbox';
    label?: string;
    placeholder?: string;
    required?: boolean;
    options?: Array<{ value: string; label: string }>;
    validation?: {
      pattern?: string;
      message?: string;
    };
  }>;
  
  /** Submit button text */
  submitText?: string;
  
  /** Success message */
  successMessage?: string;
  
  /** Error message */
  errorMessage?: string;
  
  /** Form action URL */
  action?: string;
  
  /** Form method */
  method?: 'GET' | 'POST';
  
  /** GDPR compliance text */
  gdprText?: string;
  
  /** Privacy policy URL */
  privacyUrl?: string;
  
  /** Submit handler function name */
  onSubmit?: string;
  
  /** Form validation function name */
  onValidate?: string;
}

/**
 * Urgency/scarcity elements
 */
export interface UrgencyElement {
  /** Urgency type */
  type: 'countdown' | 'limited-spots' | 'limited-time' | 'stock-counter' | 'visitors';
  
  /** Countdown end date */
  endDate?: string;
  
  /** Current count */
  currentCount?: number;
  
  /** Maximum count */
  maxCount?: number;
  
  /** Display format */
  format?: 'simple' | 'detailed' | 'compact';
  
  /** Update interval (ms) */
  updateInterval?: number;
  
  /** Urgency text */
  text?: string;
  
  /** Show on completion */
  onComplete?: string;
}

/**
 * CTA Banner component props
 */
export interface CTABannerProps extends BaseComponentProps {
  /** Banner layout */
  layout?: CTALayout;
  
  /** Visual style */
  style?: CTAStyle;
  
  /** Banner size */
  size?: CTASize;
  
  /** Main headline */
  headline?: string;
  
  /** Supporting subheading */
  subheading?: string;
  
  /** Description text */
  description?: string;
  
  /** Primary CTA button */
  primaryButton?: CTAButton;
  
  /** Secondary CTA button */
  secondaryButton?: CTAButton;
  
  /** Additional action buttons */
  additionalButtons?: CTAButton[];
  
  /** Media content */
  media?: CTAMedia;
  
  /** Social proof elements */
  socialProof?: SocialProof[];
  
  /** Inline form */
  form?: CTAForm;
  
  /** Urgency/scarcity elements */
  urgency?: UrgencyElement;
  
  /** Background configuration */
  background?: {
    type: 'color' | 'gradient' | 'image' | 'video' | 'pattern';
    value: string;
    opacity?: number;
    overlay?: {
      type: 'gradient' | 'color';
      value: string;
      opacity?: number;
    };
  };
  
  /** Text alignment */
  textAlign?: 'left' | 'center' | 'right';
  
  /** Content alignment */
  contentAlign?: 'start' | 'center' | 'end';
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Border configuration */
  border?: {
    enabled: boolean;
    width?: number;
    color?: string;
    style?: 'solid' | 'dashed' | 'dotted';
    radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  };
  
  /** Shadow configuration */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  
  /** Animation configuration */
  animations?: {
    enabled: boolean;
    type?: 'fade' | 'slide' | 'zoom' | 'bounce';
    duration?: number;
    delay?: number;
    trigger?: 'load' | 'scroll' | 'hover';
  };
  
  /** Sticky positioning */
  sticky?: {
    enabled: boolean;
    position?: 'top' | 'bottom';
    offset?: number;
    hideOn?: string[]; // page paths to hide on
  };
  
  /** Dismissible banner */
  dismissible?: {
    enabled: boolean;
    hideFor?: number; // hours to hide after dismissal
    showCloseButton?: boolean;
    closeButtonPosition?: 'top-right' | 'top-left';
  };
  
  /** A/B testing */
  abTest?: {
    variant: string;
    testId: string;
  };
  
  /** Analytics tracking */
  tracking?: {
    category?: string;
    action?: string;
    label?: string;
    value?: number;
  };
  
  /** Accessibility */
  accessibility?: {
    ariaLabel?: string;
    role?: string;
    skipLink?: boolean;
    focusManagement?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  contentClassName?: string;
  headlineClassName?: string;
  descriptionClassName?: string;
  buttonsClassName?: string;
  mediaClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onView?: string; // Function name
  onButtonClick?: string; // Function name
  onFormSubmit?: string; // Function name
  onDismiss?: string; // Function name
  onMediaPlay?: string; // Function name
  onUrgencyComplete?: string; // Function name
  
  /** Conditional display */
  showOn?: {
    devices?: ('mobile' | 'tablet' | 'desktop')[];
    pages?: string[]; // page paths
    userTypes?: ('new' | 'returning' | 'logged-in' | 'logged-out')[];
    timeRange?: {
      start?: string;
      end?: string;
    };
  };
  
  /** Exit intent configuration */
  exitIntent?: {
    enabled: boolean;
    delay?: number; // delay before showing (ms)
    sensitivity?: number; // mouse movement sensitivity
    onlyOnce?: boolean; // show only once per session
  };
  
  /** Personalization */
  personalization?: {
    enabled: boolean;
    userSegment?: string;
    dynamicContent?: {
      headline?: string;
      description?: string;
      buttonText?: string;
    };
  };
}

/**
 * Complete CTA banner variants
 */
export interface CTABannerVariants {
  layout: Record<CTALayout, any>;
  style: Record<CTAStyle, any>;
  size: Record<CTASize, any>;
}