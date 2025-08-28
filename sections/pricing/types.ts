/**
 * @fileoverview TypeScript interfaces for Pricing component
 * Comprehensive type definitions for pricing sections and tables
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Pricing feature interface
 */
export interface PricingFeature {
  /** Feature name/text */
  name: string;
  
  /** Feature description */
  description?: string;
  
  /** Feature included status */
  included: boolean | 'partial' | 'unlimited' | string;
  
  /** Feature icon (Lucide icon name) */
  icon?: string;
  
  /** Tooltip text for feature */
  tooltip?: string;
  
  /** Custom highlight for feature */
  highlight?: boolean;
  
  /** Feature category */
  category?: string;
}

/**
 * Pricing plan interface
 */
export interface PricingPlan {
  /** Plan identifier */
  id: string;
  
  /** Plan name */
  name: string;
  
  /** Plan description */
  description?: string;
  
  /** Plan price */
  price: number | string;
  
  /** Original price (for showing discounts) */
  originalPrice?: number | string;
  
  /** Currency symbol */
  currency?: string;
  
  /** Billing period */
  period?: 'month' | 'year' | 'week' | 'day' | 'one-time' | string;
  
  /** Features included in this plan */
  features: PricingFeature[];
  
  /** Plan is popular/recommended */
  popular?: boolean;
  
  /** Plan is featured */
  featured?: boolean;
  
  /** Custom badge text */
  badge?: string;
  
  /** Call-to-action button */
  cta: {
    text: string;
    href?: string;
    onClick?: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    disabled?: boolean;
    loading?: boolean;
  };
  
  /** Additional information */
  additionalInfo?: string;
  
  /** Plan limits or usage info */
  limits?: Record<string, string | number>;
  
  /** Plan color theme */
  color?: string;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Plan availability */
  available?: boolean;
  
  /** Coming soon status */
  comingSoon?: boolean;
}

/**
 * Add-on or extra feature
 */
export interface PricingAddon {
  /** Add-on ID */
  id: string;
  
  /** Add-on name */
  name: string;
  
  /** Add-on description */
  description?: string;
  
  /** Add-on price */
  price: number | string;
  
  /** Currency symbol */
  currency?: string;
  
  /** Billing period */
  period?: string;
  
  /** Add-on icon */
  icon?: string;
  
  /** Available for which plans */
  availableFor?: string[];
}

/**
 * Pricing layout variants
 */
export type PricingVariant = 
  | 'table'       // Traditional pricing table
  | 'cards'       // Card-based layout
  | 'comparison'  // Feature comparison table
  | 'minimal'     // Clean minimal design
  | 'list'        // List-based layout
  | 'toggle'      // Monthly/yearly toggle
  | 'slider'      // Horizontal slider
  | 'masonry'     // Pinterest-style masonry
  | 'accordion'   // Collapsible plans
  | 'tier';       // Tiered pricing

/**
 * Pricing style variants
 */
export type PricingStyle = 
  | 'modern'      // Contemporary design
  | 'classic'     // Traditional table style
  | 'minimal'     // Clean and simple
  | 'corporate'   // Professional business
  | 'creative'    // Artistic and unique
  | 'gradient'    // Gradient backgrounds
  | 'glass'       // Glassmorphism effect
  | 'flat';       // Flat design

/**
 * Pricing theme variants
 */
export type PricingTheme = 
  | 'light'       // Light theme
  | 'dark'        // Dark theme
  | 'neutral'     // Neutral colors
  | 'primary'     // Primary brand colors
  | 'colorful'    // Multi-color theme
  | 'monochrome'  // Black and white
  | 'branded';    // Brand-specific colors

/**
 * Feature comparison mode
 */
export type ComparisonMode = 'all' | 'differences' | 'categories';

/**
 * Billing cycle options
 */
export interface BillingCycle {
  /** Cycle period */
  period: 'month' | 'year' | 'quarter' | string;
  
  /** Display label */
  label: string;
  
  /** Discount percentage */
  discount?: number;
  
  /** Discount text */
  discountText?: string;
  
  /** Default selection */
  default?: boolean;
}

/**
 * Pricing component props interface
 */
export interface PricingProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Pricing plans */
  plans: PricingPlan[];
  
  /** Layout variant */
  variant?: PricingVariant;
  
  /** Style variant */
  style?: PricingStyle;
  
  /** Theme variant */
  theme?: PricingTheme;
  
  /** Text alignment */
  textAlign?: 'left' | 'center' | 'right';
  
  /** Container max width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Billing cycles */
  billingCycles?: BillingCycle[];
  
  /** Default billing cycle */
  defaultBillingCycle?: string;
  
  /** Show billing toggle */
  showBillingToggle?: boolean;
  
  /** Currency symbol */
  currency?: string;
  
  /** Show original prices */
  showOriginalPrices?: boolean;
  
  /** Comparison mode for features */
  comparisonMode?: ComparisonMode;
  
  /** Feature categories */
  featureCategories?: Array<{
    name: string;
    description?: string;
    icon?: string;
  }>;
  
  /** Add-ons available */
  addons?: PricingAddon[];
  
  /** Show feature comparison */
  showComparison?: boolean;
  
  /** Enable feature tooltips */
  enableTooltips?: boolean;
  
  /** Highlight differences */
  highlightDifferences?: boolean;
  
  /** Enable animations */
  animated?: boolean;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Show testimonials */
  testimonial?: {
    content: string;
    author: string;
    role?: string;
    company?: string;
    image?: string;
  };
  
  /** Enterprise contact info */
  enterprise?: {
    title: string;
    description: string;
    cta: {
      text: string;
      href?: string;
      onClick?: string;
    };
  };
  
  /** FAQ section */
  faq?: Array<{
    question: string;
    answer: string;
  }>;
  
  /** Money back guarantee */
  guarantee?: {
    days: number;
    text?: string;
    icon?: string;
  };
  
  /** Security badges */
  securityBadges?: Array<{
    name: string;
    icon?: string;
    src?: string;
    alt?: string;
  }>;
  
  /** Custom spacing */
  spacing?: {
    section?: 'tight' | 'normal' | 'relaxed' | 'loose';
    plans?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      variant?: PricingVariant;
      hiddenFeatures?: boolean;
      stackCards?: boolean;
    };
    tablet?: {
      variant?: PricingVariant;
      columns?: number;
    };
  };
  
  /** Analytics tracking */
  analytics?: {
    trackPlanView?: boolean;
    trackFeatureClick?: boolean;
    trackCTAClick?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  headerClassName?: string;
  plansClassName?: string;
  planClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  descriptionClassName?: string;
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** Accessibility options */
  ariaLabel?: string;
  ariaDescribedBy?: string;
  
  /** A/B testing support */
  experiment?: {
    name: string;
    variant: string;
    track?: boolean;
  };
}

/**
 * Pricing variant configuration
 */
export interface PricingVariantConfig {
  container: string;
  header: string;
  plans: string;
  plan: string;
  features: string;
  cta: string;
}

/**
 * Pricing style configuration
 */
export interface PricingStyleConfig {
  container: string;
  plan: string;
  header: string;
  price: string;
  features: string;
  cta: string;
  badge: string;
}

/**
 * Pricing theme configuration
 */
export interface PricingThemeConfig {
  container: string;
  plan: string;
  popular: string;
  header: string;
  price: string;
  features: string;
  cta: string;
  border: string;
}

/**
 * Complete pricing variants configuration
 */
export interface PricingVariants {
  layout: Record<PricingVariant, PricingVariantConfig>;
  style: Record<PricingStyle, PricingStyleConfig>;
  theme: Record<PricingTheme, PricingThemeConfig>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', any>;
}