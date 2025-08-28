/**
 * @fileoverview TypeScript interfaces for Interactive Pricing Tables component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Pricing feature configuration
 */
export interface PricingFeature {
  /** Feature name */
  name: string;
  
  /** Feature description */
  description?: string;
  
  /** Feature tooltip */
  tooltip?: string;
  
  /** Feature icon */
  icon?: string;
  
  /** Availability by plan */
  availability?: {
    [planId: string]: boolean | string | number;
  };
  
  /** Feature category */
  category?: string;
  
  /** Highlight feature */
  highlight?: boolean;
  
  /** New feature badge */
  isNew?: boolean;
  
  /** Coming soon badge */
  comingSoon?: boolean;
}

/**
 * Pricing plan configuration
 */
export interface PricingPlan {
  /** Unique plan ID */
  id: string;
  
  /** Plan name */
  name: string;
  
  /** Plan description */
  description?: string;
  
  /** Badge text (Popular, Best Value, etc.) */
  badge?: string;
  
  /** Badge color */
  badgeColor?: string;
  
  /** Price */
  price: number | string;
  
  /** Original price (for discount) */
  originalPrice?: number | string;
  
  /** Currency symbol */
  currency?: string;
  
  /** Billing period */
  period?: 'monthly' | 'yearly' | 'lifetime' | 'one-time' | string;
  
  /** Price per unit */
  unit?: string;
  
  /** Features list */
  features?: string[];
  
  /** Feature details */
  featureDetails?: PricingFeature[];
  
  /** CTA button text */
  ctaText?: string;
  
  /** CTA button URL */
  ctaUrl?: string;
  
  /** CTA button style */
  ctaStyle?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  
  /** Featured/recommended plan */
  featured?: boolean;
  
  /** Plan color/gradient */
  color?: string;
  gradient?: [string, string];
  
  /** Icon or image */
  icon?: string;
  image?: string;
  
  /** Animation delay */
  animationDelay?: number;
  
  /** Custom badge component */
  customBadge?: string;
  
  /** Savings text */
  savings?: string;
  
  /** Trial period */
  trial?: string;
  
  /** Users included */
  users?: string | number;
  
  /** Storage included */
  storage?: string;
  
  /** Support level */
  support?: string;
  
  /** Custom fields */
  custom?: Record<string, any>;
  
  /** Disabled state */
  disabled?: boolean;
}

/**
 * Billing toggle configuration
 */
export interface BillingToggle {
  /** Enable toggle */
  enabled: boolean;
  
  /** Options */
  options: Array<{
    id: string;
    label: string;
    discount?: string;
    badge?: string;
    default?: boolean;
  }>;
  
  /** Toggle style */
  style?: 'switch' | 'tabs' | 'buttons' | 'dropdown';
  
  /** Position */
  position?: 'top' | 'bottom' | 'inline';
  
  /** Show savings */
  showSavings?: boolean;
}

/**
 * Comparison table configuration
 */
export interface ComparisonTable {
  /** Enable comparison */
  enabled: boolean;
  
  /** Show all features */
  showAllFeatures?: boolean;
  
  /** Collapsible sections */
  collapsible?: boolean;
  
  /** Sticky header */
  stickyHeader?: boolean;
  
  /** Feature categories */
  categories?: string[];
  
  /** Highlight differences */
  highlightDifferences?: boolean;
  
  /** Show tooltips */
  showTooltips?: boolean;
}

/**
 * Animation configuration
 */
export interface PricingAnimation {
  /** Enable animations */
  enabled: boolean;
  
  /** Animation type */
  type: 'fade' | 'slide' | 'scale' | 'flip' | 'bounce' | 'float';
  
  /** Stagger delay */
  stagger?: number;
  
  /** Hover effects */
  hover?: boolean;
  
  /** Counter animation for prices */
  counter?: boolean;
  
  /** Parallax scroll */
  parallax?: boolean;
  
  /** 3D tilt effect */
  tilt?: boolean;
  
  /** Floating elements */
  float?: boolean;
}

/**
 * Layout configuration
 */
export interface PricingLayout {
  /** Layout type */
  type: 'cards' | 'table' | 'comparison' | 'slider' | 'stacked' | 'minimal';
  
  /** Number of columns */
  columns?: {
    mobile?: 1 | 2;
    tablet?: 2 | 3 | 4;
    desktop?: 2 | 3 | 4 | 5;
  };
  
  /** Gap between items */
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Card width (for slider) */
  cardWidth?: string;
  
  /** Alignment */
  alignment?: 'left' | 'center' | 'right';
  
  /** Stack direction (for stacked) */
  stackDirection?: 'horizontal' | 'vertical';
}

/**
 * Card style configuration
 */
export interface PricingCardStyle {
  /** Style variant */
  variant: 'solid' | 'outline' | 'glass' | 'gradient' | 'neumorphic' | 'minimal';
  
  /** Corner radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /** Shadow style */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'colored' | 'neon';
  
  /** Border style */
  border?: 'none' | 'solid' | 'gradient' | 'glow';
  
  /** Hover effect */
  hoverEffect?: 'lift' | 'scale' | 'glow' | 'rotate' | 'none';
  
  /** Glass intensity (for glass variant) */
  glassIntensity?: 'light' | 'medium' | 'strong';
  
  /** Neumorphic depth */
  depth?: 'shallow' | 'medium' | 'deep';
}

/**
 * Interactive Pricing Tables component properties
 */
export interface PricingInteractiveProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section tagline */
  tagline?: string;
  
  /** Pricing plans */
  plans: PricingPlan[];
  
  /** Layout configuration */
  layout?: PricingLayout;
  
  /** Card style */
  cardStyle?: PricingCardStyle;
  
  /** Billing toggle */
  billingToggle?: BillingToggle;
  
  /** Comparison table */
  comparison?: ComparisonTable;
  
  /** Animation configuration */
  animation?: PricingAnimation;
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'gradient' | 'cosmic';
  
  /** Currency position */
  currencyPosition?: 'before' | 'after';
  
  /** Show features */
  showFeatures?: boolean;
  
  /** Features style */
  featuresStyle?: 'list' | 'grid' | 'icons' | 'checks';
  
  /** Show testimonial */
  showTestimonial?: boolean;
  
  /** Testimonial data */
  testimonial?: {
    quote: string;
    author: string;
    role?: string;
    company?: string;
    image?: string;
  };
  
  /** Show guarantee */
  showGuarantee?: boolean;
  
  /** Guarantee text */
  guaranteeText?: string;
  
  /** Show FAQ */
  showFAQ?: boolean;
  
  /** FAQ items */
  faqItems?: Array<{
    question: string;
    answer: string;
  }>;
  
  /** Enable tooltips */
  enableTooltips?: boolean;
  
  /** Enable quick select */
  enableQuickSelect?: boolean;
  
  /** Container classes */
  containerClassName?: string;
  
  /** Card classes */
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Background pattern */
  backgroundPattern?: 'none' | 'dots' | 'grid' | 'waves' | 'gradient' | 'mesh';
  
  /** Custom CTA handler */
  onPlanSelect?: (plan: PricingPlan) => void;
  
  /** Custom toggle handler */
  onBillingToggle?: (option: string) => void;
}

/**
 * Pricing preset configuration
 */
export interface PricingPreset {
  name: string;
  description: string;
  config: {
    layout: PricingLayout;
    cardStyle: PricingCardStyle;
    animation: PricingAnimation;
  };
}