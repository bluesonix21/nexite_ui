/**
 * @fileoverview TypeScript interfaces for CTA (Call-to-Action) component
 * Comprehensive type definitions for conversion-focused sections
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * CTA button interface
 */
export interface CTAButton {
  /** Button text/label */
  text: string;
  
  /** Button URL/href */
  href?: string;
  
  /** Click handler function */
  onClick?: string;
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  
  /** Button size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Icon (Lucide icon name) */
  icon?: string;
  
  /** Icon position */
  iconPosition?: 'left' | 'right';
  
  /** Open in new tab */
  target?: '_self' | '_blank';
  
  /** Additional attributes */
  attributes?: Record<string, string>;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Loading state */
  loading?: boolean;
  
  /** Analytics tracking */
  analytics?: {
    event?: string;
    category?: string;
    label?: string;
    value?: number;
  };
}

/**
 * CTA layout variants
 */
export type CTAVariant = 
  | 'banner'      // Full-width banner
  | 'hero'        // Hero-style CTA  
  | 'card'        // Card-based layout
  | 'minimal'     // Clean minimal design
  | 'split'       // Split content layout
  | 'centered'    // Centered content
  | 'sidebar'     // Sidebar placement
  | 'sticky'      // Sticky/floating CTA
  | 'inline'      // Inline with content
  | 'overlay';    // Modal/overlay style

/**
 * CTA style variants
 */
export type CTAStyle = 
  | 'modern'      // Contemporary design
  | 'classic'     // Traditional style
  | 'minimal'     // Clean and simple
  | 'corporate'   // Professional business
  | 'creative'    // Artistic and unique
  | 'gradient'    // Gradient backgrounds
  | 'glassmorphism' // Glass effect
  | 'neumorphism'; // Soft UI style

/**
 * CTA theme variants
 */
export type CTATheme = 
  | 'light'       // Light theme
  | 'dark'        // Dark theme
  | 'neutral'     // Neutral colors
  | 'primary'     // Primary brand colors
  | 'secondary'   // Secondary colors
  | 'success'     // Success/green theme
  | 'warning'     // Warning/orange theme
  | 'danger';     // Danger/red theme

/**
 * CTA size variants
 */
export type CTASize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Background configuration
 */
export interface CTABackground {
  /** Background type */
  type?: 'none' | 'solid' | 'gradient' | 'pattern' | 'image' | 'video';
  
  /** Background value (color, gradient, URL, etc.) */
  value?: string;
  
  /** Background opacity */
  opacity?: number;
  
  /** Background overlay */
  overlay?: boolean;
  
  /** Overlay color */
  overlayColor?: string;
  
  /** Overlay opacity */
  overlayOpacity?: number;
  
  /** Background position */
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right' | 'cover' | 'contain';
  
  /** Background repeat */
  repeat?: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y';
  
  /** Background attachment */
  attachment?: 'scroll' | 'fixed' | 'local';
}

/**
 * Badge/tag configuration
 */
export interface CTABadge {
  /** Badge text */
  text: string;
  
  /** Badge variant */
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  
  /** Badge size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Badge icon */
  icon?: string;
  
  /** Badge positioning */
  position?: 'top' | 'bottom' | 'inline';
}

/**
 * Social proof elements
 */
export interface CTASocialProof {
  /** Type of social proof */
  type: 'customers' | 'reviews' | 'downloads' | 'users' | 'companies' | 'testimonial' | 'logos';
  
  /** Value/number */
  value?: string | number;
  
  /** Description text */
  text?: string;
  
  /** Icon */
  icon?: string;
  
  /** Company logos */
  logos?: Array<{
    src: string;
    alt: string;
    href?: string;
  }>;
  
  /** Customer avatars */
  avatars?: string[];
  
  /** Rating */
  rating?: {
    value: number;
    max: number;
    reviews: number;
  };
}

/**
 * CTA component props interface
 */
export interface CTAProps extends BaseComponentProps {
  /** Primary headline */
  title?: string;
  
  /** Secondary description */
  subtitle?: string;
  
  /** Supporting text */
  description?: string;
  
  /** Primary action button */
  primaryButton?: CTAButton;
  
  /** Secondary action button */
  secondaryButton?: CTAButton;
  
  /** Additional action buttons */
  buttons?: CTAButton[];
  
  /** Layout variant */
  variant?: CTAVariant;
  
  /** Style variant */
  style?: CTAStyle;
  
  /** Theme variant */
  theme?: CTATheme;
  
  /** Size variant */
  size?: CTASize;
  
  /** Text alignment */
  textAlign?: 'left' | 'center' | 'right';
  
  /** Container max width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Background configuration */
  background?: CTABackground;
  
  /** Badge/tag element */
  badge?: CTABadge;
  
  /** Social proof elements */
  socialProof?: CTASocialProof;
  
  /** Hero image */
  image?: {
    src: string;
    alt: string;
    position?: 'left' | 'right' | 'top' | 'bottom' | 'background';
    width?: number;
    height?: number;
  };
  
  /** Video background */
  video?: {
    src: string;
    poster?: string;
    autoplay?: boolean;
    loop?: boolean;
    muted?: boolean;
  };
  
  /** Enable animations */
  animated?: boolean;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Urgency/scarcity elements */
  urgency?: {
    type: 'countdown' | 'limited' | 'deadline' | 'spots';
    value?: string | number;
    text?: string;
    expires?: string; // ISO date string
  };
  
  /** Custom spacing */
  spacing?: {
    section?: 'tight' | 'normal' | 'relaxed' | 'loose';
    content?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      variant?: CTAVariant;
      textAlign?: 'left' | 'center' | 'right';
      hideSecondaryButton?: boolean;
    };
    tablet?: {
      variant?: CTAVariant;
      textAlign?: 'left' | 'center' | 'right';
    };
  };
  
  /** A/B testing support */
  experiment?: {
    name: string;
    variant: string;
    track?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  contentClassName?: string;
  headerClassName?: string;
  buttonClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  descriptionClassName?: string;
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** Accessibility options */
  ariaLabel?: string;
  ariaDescribedBy?: string;
  
  /** Custom attributes */
  attributes?: Record<string, string>;
}

/**
 * CTA variant configuration
 */
export interface CTAVariantConfig {
  container: string;
  content: string;
  header: string;
  actions: string;
  image?: string;
  background?: string;
}

/**
 * CTA style configuration
 */
export interface CTAStyleConfig {
  container: string;
  content: string;
  title: string;
  subtitle: string;
  description: string;
  button: string;
  background: string;
}

/**
 * CTA theme configuration
 */
export interface CTAThemeConfig {
  container: string;
  content: string;
  title: string;
  subtitle: string;
  description: string;
  button: string;
  border: string;
  background: string;
}

/**
 * Complete CTA variants configuration
 */
export interface CTAVariants {
  layout: Record<CTAVariant, CTAVariantConfig>;
  style: Record<CTAStyle, CTAStyleConfig>;
  theme: Record<CTATheme, CTAThemeConfig>;
  size: Record<CTASize, string>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', any>;
}