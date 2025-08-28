/**
 * @fileoverview TypeScript interfaces for Feature Comparison component
 * Interactive feature comparison tables and grids
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Feature item configuration
 */
export interface Feature {
  /** Unique identifier */
  id: string;
  
  /** Feature name/title */
  name: string;
  
  /** Feature description */
  description?: string;
  
  /** Feature icon */
  icon?: string;
  
  /** Feature category */
  category?: string;
  
  /** Feature tooltip/help text */
  tooltip?: string;
  
  /** Feature importance level */
  importance?: 'low' | 'medium' | 'high' | 'critical';
  
  /** Custom CSS class */
  className?: string;
}

/**
 * Plan/Product configuration
 */
export interface ComparisonPlan {
  /** Unique identifier */
  id: string;
  
  /** Plan name */
  name: string;
  
  /** Plan description */
  description?: string;
  
  /** Plan price */
  price?: {
    amount: number | string;
    currency?: string;
    period?: string;
    originalAmount?: number | string;
  };
  
  /** Plan features with values */
  features: Record<string, FeatureValue>;
  
  /** Plan icon */
  icon?: string;
  
  /** Is popular/recommended */
  popular?: boolean;
  
  /** Plan badge text */
  badge?: string;
  
  /** Plan color theme */
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'gray';
  
  /** Call to action button */
  cta?: {
    text: string;
    url?: string;
    onClick?: string; // Function name
    style?: 'primary' | 'secondary' | 'outline';
    disabled?: boolean;
  };
  
  /** Additional plan details */
  details?: string[];
  
  /** Plan order/position */
  order?: number;
  
  /** Custom CSS class */
  className?: string;
}

/**
 * Feature value types
 */
export type FeatureValue = 
  | boolean                    // Yes/No, included/not included
  | string                     // Text value, custom text
  | number                     // Numeric value, limits
  | {                         // Complex value
      value: string | number | boolean;
      display?: string;        // Custom display text
      tooltip?: string;        // Additional info
      icon?: string;          // Custom icon
      color?: string;         // Custom color
      highlight?: boolean;    // Highlight this value
    };

/**
 * Feature comparison layout variants
 */
export type ComparisonLayout = 
  | 'table'            // Traditional table layout
  | 'cards'            // Card-based layout
  | 'accordion'        // Accordion sections
  | 'tabs'             // Tabbed interface
  | 'sidebar'          // Sidebar comparison
  | 'modal'            // Modal comparison
  | 'split'            // Split screen comparison
  | 'grid';            // Grid layout

/**
 * Feature comparison style variants
 */
export type ComparisonStyle = 
  | 'modern'           // Clean modern design
  | 'minimal'          // Minimalistic
  | 'bordered'         // With borders
  | 'shadowed'         // With shadows
  | 'filled'           // Filled backgrounds
  | 'striped'          // Striped rows
  | 'gradient'         // Gradient backgrounds
  | 'glassmorphic';    // Glass morphism

/**
 * Feature comparison size variants
 */
export type ComparisonSize = 
  | 'sm'               // Small/compact
  | 'md'               // Medium
  | 'lg'               // Large
  | 'xl';              // Extra large

/**
 * Filter configuration
 */
export interface ComparisonFilter {
  /** Filter type */
  type: 'category' | 'importance' | 'custom';
  
  /** Filter key */
  key: string;
  
  /** Filter label */
  label: string;
  
  /** Filter options */
  options: {
    value: string;
    label: string;
    count?: number;
  }[];
  
  /** Default selected value */
  defaultValue?: string;
  
  /** Allow multiple selections */
  multiple?: boolean;
}

/**
 * Feature Comparison component props
 */
export interface FeatureComparisonProps extends BaseComponentProps {
  /** Features list */
  features: Feature[];
  
  /** Plans/products to compare */
  plans: ComparisonPlan[];
  
  /** Layout variant */
  layout?: ComparisonLayout;
  
  /** Visual style */
  style?: ComparisonStyle;
  
  /** Component size */
  size?: ComparisonSize;
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Enable feature filtering */
  enableFiltering?: boolean;
  
  /** Filter configuration */
  filters?: ComparisonFilter[];
  
  /** Enable feature search */
  enableSearch?: boolean;
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Enable feature categories */
  enableCategories?: boolean;
  
  /** Show feature descriptions */
  showDescriptions?: boolean;
  
  /** Show feature tooltips */
  showTooltips?: boolean;
  
  /** Show feature icons */
  showIcons?: boolean;
  
  /** Show plan prices */
  showPrices?: boolean;
  
  /** Show plan badges */
  showBadges?: boolean;
  
  /** Show plan details */
  showDetails?: boolean;
  
  /** Show CTA buttons */
  showCTA?: boolean;
  
  /** Enable plan comparison */
  enableComparison?: boolean;
  
  /** Max plans to compare */
  maxComparisons?: number;
  
  /** Enable plan switching */
  enableSwitching?: boolean;
  
  /** Show only differences */
  showOnlyDifferences?: boolean;
  
  /** Highlight differences */
  highlightDifferences?: boolean;
  
  /** Enable sticky headers */
  stickyHeaders?: boolean;
  
  /** Enable responsive stacking */
  responsiveStacking?: boolean;
  
  /** Enable animations */
  enableAnimations?: boolean;
  
  /** Feature importance colors */
  importanceColors?: {
    low: string;
    medium: string;
    high: string;
    critical: string;
  };
  
  /** Custom feature renderers */
  customRenderers?: {
    [key: string]: string; // Function name
  };
  
  /** Background configuration */
  background?: {
    type: 'color' | 'gradient' | 'image' | 'pattern';
    value: string;
  };
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Loading state */
  loading?: boolean;
  
  /** Error state */
  error?: string;
  
  /** Empty state message */
  emptyMessage?: string;
  
  /** Custom CSS classes */
  containerClassName?: string;
  tableClassName?: string;
  headerClassName?: string;
  rowClassName?: string;
  cellClassName?: string;
  planClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onPlanSelect?: string; // Function name
  onFeatureToggle?: string; // Function name
  onFilterChange?: string; // Function name
  onSearchChange?: string; // Function name
  onCompareToggle?: string; // Function name
  onCTAClick?: string; // Function name
}

/**
 * Complete feature comparison variants
 */
export interface FeatureComparisonVariants {
  layout: Record<ComparisonLayout, any>;
  style: Record<ComparisonStyle, any>;
  size: Record<ComparisonSize, any>;
}