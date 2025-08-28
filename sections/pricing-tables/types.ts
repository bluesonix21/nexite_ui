/**
 * @fileoverview TypeScript interfaces for Pricing Tables component
 * Professional pricing plans comparison tables
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Pricing feature item
 */
export interface PricingFeature {
  /** Feature text */
  text: string;
  
  /** Is included in plan */
  included: boolean;
  
  /** Feature icon */
  icon?: string;
  
  /** Tooltip text */
  tooltip?: string;
  
  /** Feature badge */
  badge?: 'new' | 'hot' | 'pro' | 'beta';
  
  /** Highlight feature */
  highlight?: boolean;
}

/**
 * Pricing plan configuration
 */
export interface PricingPlan {
  /** Plan ID */
  id: string;
  
  /** Plan name */
  name: string;
  
  /** Plan description */
  description?: string;
  
  /** Price amount */
  price: number | string;
  
  /** Original price (for discount) */
  originalPrice?: number | string;
  
  /** Currency symbol */
  currency?: string;
  
  /** Billing period */
  period?: 'month' | 'year' | 'one-time' | 'lifetime';
  
  /** Period label */
  periodLabel?: string;
  
  /** Plan features */
  features: PricingFeature[];
  
  /** Is recommended/popular */
  isPopular?: boolean;
  
  /** Is featured */
  isFeatured?: boolean;
  
  /** Custom badge */
  badge?: {
    text: string;
    color?: string;
  };
  
  /** Button text */
  buttonText?: string;
  
  /** Button URL */
  buttonUrl?: string;
  
  /** Button variant */
  buttonVariant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom icon */
  icon?: string;
  
  /** Plan color theme */
  colorTheme?: string;
  
  /** Custom CSS class */
  className?: string;
}

/**
 * Pricing layout variants
 */
export type PricingLayout = 
  | 'cards'           // Card-based layout
  | 'table'           // Traditional table
  | 'comparison'      // Feature comparison table
  | 'minimal'         // Minimal cards
  | 'featured'        // One featured plan
  | 'horizontal'      // Horizontal cards
  | 'stacked'         // Stacked cards
  | 'gradient';       // Gradient cards

/**
 * Pricing style variants
 */
export type PricingStyle = 
  | 'modern'          // Clean modern design
  | 'minimal'         // Minimalistic
  | 'bordered'        // With borders
  | 'shadowed'        // With shadows
  | 'gradient'        // Gradient backgrounds
  | 'glassmorphic'    // Glass morphism
  | 'neon'            // Neon style
  | 'brutalist';      // Brutalist design

/**
 * Toggle period type
 */
export type BillingToggle = {
  monthly: {
    label: string;
    discount?: string;
  };
  yearly: {
    label: string;
    discount?: string;
  };
};

/**
 * Pricing Tables component props
 */
export interface PricingTablesProps extends BaseComponentProps {
  /** Pricing plans */
  plans: PricingPlan[];
  
  /** Layout variant */
  layout?: PricingLayout;
  
  /** Visual style */
  style?: PricingStyle;
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Show billing toggle */
  showBillingToggle?: boolean;
  
  /** Billing toggle config */
  billingToggle?: BillingToggle;
  
  /** Default billing period */
  defaultBilling?: 'monthly' | 'yearly';
  
  /** Show feature comparison */
  showComparison?: boolean;
  
  /** Feature categories */
  featureCategories?: {
    name: string;
    features: string[];
  }[];
  
  /** Show currency selector */
  showCurrencySelector?: boolean;
  
  /** Available currencies */
  currencies?: {
    code: string;
    symbol: string;
    rate?: number;
  }[];
  
  /** Show testimonial */
  showTestimonial?: boolean;
  
  /** Testimonial config */
  testimonial?: {
    text: string;
    author: string;
    role?: string;
    company?: string;
    avatar?: string;
  };
  
  /** Show FAQ section */
  showFAQ?: boolean;
  
  /** FAQ items */
  faqItems?: {
    question: string;
    answer: string;
  }[];
  
  /** Show guarantee badge */
  showGuarantee?: boolean;
  
  /** Guarantee text */
  guaranteeText?: string;
  
  /** Show trust badges */
  showTrustBadges?: boolean;
  
  /** Trust badges */
  trustBadges?: {
    icon: string;
    text: string;
  }[];
  
  /** Background configuration */
  background?: {
    type: 'color' | 'gradient' | 'pattern' | 'image';
    value: string;
  };
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Card gap */
  gap?: 'none' | 'tight' | 'normal' | 'relaxed' | 'loose';
  
  /** Enable animations */
  enableAnimations?: boolean;
  
  /** Hover effects */
  hoverEffect?: 'none' | 'lift' | 'scale' | 'glow' | 'tilt';
  
  /** Show save badge */
  showSaveBadge?: boolean;
  
  /** Align features */
  alignFeatures?: boolean;
  
  /** Show feature icons */
  showFeatureIcons?: boolean;
  
  /** Responsive columns */
  columns?: {
    mobile?: 1 | 2;
    tablet?: 2 | 3;
    desktop?: 3 | 4 | 5;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onPlanSelect?: string; // Function name
  onBillingToggle?: string; // Function name
  onCurrencyChange?: string; // Function name
}

/**
 * Complete pricing tables variants
 */
export interface PricingTablesVariants {
  layout: Record<PricingLayout, any>;
  style: Record<PricingStyle, any>;
}