/**
 * @fileoverview TypeScript interfaces for FAQ component
 * Comprehensive type definitions for FAQ sections with search and categorization
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Individual FAQ item interface
 */
export interface FAQItem {
  /** Unique identifier for the FAQ */
  id: string;
  
  /** Question text */
  question: string;
  
  /** Answer content (supports HTML) */
  answer: string;
  
  /** FAQ category */
  category?: string;
  
  /** Keywords for search */
  keywords?: string[];
  
  /** Question icon (Lucide icon name) */
  icon?: string;
  
  /** Popular/featured FAQ */
  featured?: boolean;
  
  /** FAQ importance level */
  priority?: 'high' | 'medium' | 'low';
  
  /** Last updated date */
  lastUpdated?: string;
  
  /** Related FAQ IDs */
  relatedFAQs?: string[];
  
  /** Custom CSS classes */
  className?: string;
  
  /** Default expanded state */
  defaultExpanded?: boolean;
  
  /** Help article URL */
  helpUrl?: string;
  
  /** Contact support for this question */
  supportContact?: {
    text: string;
    href?: string;
    onClick?: string;
  };
}

/**
 * FAQ category interface
 */
export interface FAQCategory {
  /** Category identifier */
  id: string;
  
  /** Category name */
  name: string;
  
  /** Category description */
  description?: string;
  
  /** Category icon (Lucide icon name) */
  icon?: string;
  
  /** Category color */
  color?: string;
  
  /** Number of FAQs in category */
  count?: number;
  
  /** Featured category */
  featured?: boolean;
}

/**
 * FAQ layout variants
 */
export type FAQVariant = 
  | 'accordion'   // Traditional accordion
  | 'grid'        // Grid-based layout
  | 'list'        // Simple list layout
  | 'cards'       // Card-based layout
  | 'masonry'     // Pinterest-style masonry
  | 'tabs'        // Tabbed interface
  | 'search'      // Search-focused layout
  | 'minimal'     // Clean minimal design
  | 'grouped'     // Grouped by categories
  | 'sidebar';    // Sidebar navigation

/**
 * FAQ style variants
 */
export type FAQStyle = 
  | 'modern'      // Contemporary design
  | 'classic'     // Traditional FAQ style
  | 'minimal'     // Clean and simple
  | 'corporate'   // Professional business
  | 'creative'    // Artistic and unique
  | 'outline'     // Outlined style
  | 'filled'      // Filled backgrounds
  | 'flat';       // Flat design

/**
 * FAQ theme variants
 */
export type FAQTheme = 
  | 'light'       // Light theme
  | 'dark'        // Dark theme
  | 'neutral'     // Neutral colors
  | 'primary'     // Primary brand colors
  | 'colorful'    // Multi-color theme
  | 'monochrome'  // Black and white
  | 'branded';    // Brand-specific colors

/**
 * Search configuration
 */
export interface FAQSearch {
  /** Enable search functionality */
  enabled: boolean;
  
  /** Search placeholder text */
  placeholder?: string;
  
  /** Search by categories */
  searchCategories?: boolean;
  
  /** Fuzzy search enabled */
  fuzzySearch?: boolean;
  
  /** Minimum characters to trigger search */
  minChars?: number;
  
  /** Highlight search results */
  highlightResults?: boolean;
  
  /** Search debounce delay (ms) */
  debounceDelay?: number;
  
  /** Show search statistics */
  showStats?: boolean;
  
  /** Popular searches */
  popularSearches?: string[];
}

/**
 * Filter configuration
 */
export interface FAQFilter {
  /** Enable category filtering */
  enableCategoryFilter?: boolean;
  
  /** Enable priority filtering */
  enablePriorityFilter?: boolean;
  
  /** Show featured FAQs first */
  showFeaturedFirst?: boolean;
  
  /** Filter position */
  position?: 'top' | 'sidebar' | 'bottom';
  
  /** Filter style */
  style?: 'buttons' | 'dropdown' | 'chips' | 'sidebar';
}

/**
 * FAQ component props interface
 */
export interface FAQProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** FAQ items */
  faqs: FAQItem[];
  
  /** FAQ categories */
  categories?: FAQCategory[];
  
  /** Layout variant */
  variant?: FAQVariant;
  
  /** Style variant */
  style?: FAQStyle;
  
  /** Theme variant */
  theme?: FAQTheme;
  
  /** Text alignment */
  textAlign?: 'left' | 'center' | 'right';
  
  /** Container max width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Search configuration */
  search?: FAQSearch;
  
  /** Filter configuration */
  filter?: FAQFilter;
  
  /** Default expanded FAQ IDs */
  defaultExpanded?: string[];
  
  /** Allow multiple FAQs open at once */
  allowMultipleOpen?: boolean;
  
  /** Show FAQ numbers */
  showNumbers?: boolean;
  
  /** Show last updated dates */
  showLastUpdated?: boolean;
  
  /** Show category badges */
  showCategoryBadges?: boolean;
  
  /** Enable FAQ sharing */
  enableSharing?: boolean;
  
  /** Enable FAQ voting/rating */
  enableVoting?: boolean;
  
  /** Show related FAQs */
  showRelatedFAQs?: boolean;
  
  /** Enable animations */
  animated?: boolean;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Contact support section */
  contactSupport?: {
    title: string;
    description: string;
    cta: {
      text: string;
      href?: string;
      onClick?: string;
    };
    methods?: Array<{
      type: 'email' | 'phone' | 'chat' | 'form';
      label: string;
      value: string;
      icon?: string;
    }>;
  };
  
  /** Help center link */
  helpCenter?: {
    text: string;
    href: string;
    icon?: string;
  };
  
  /** FAQ statistics */
  showStats?: {
    totalQuestions?: boolean;
    averageReadTime?: boolean;
    lastUpdated?: boolean;
    popularityScore?: boolean;
  };
  
  /** Custom spacing */
  spacing?: {
    section?: 'tight' | 'normal' | 'relaxed' | 'loose';
    items?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      variant?: FAQVariant;
      hideSearch?: boolean;
      collapseCategories?: boolean;
    };
    tablet?: {
      variant?: FAQVariant;
      columns?: number;
    };
  };
  
  /** Analytics tracking */
  analytics?: {
    trackFAQView?: boolean;
    trackFAQExpand?: boolean;
    trackSearch?: boolean;
    trackCategoryFilter?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  headerClassName?: string;
  searchClassName?: string;
  faqClassName?: string;
  categoryClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  descriptionClassName?: string;
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** Accessibility options */
  ariaLabel?: string;
  ariaDescribedBy?: string;
  
  /** Schema.org structured data */
  enableStructuredData?: boolean;
}

/**
 * FAQ variant configuration
 */
export interface FAQVariantConfig {
  container: string;
  header: string;
  search: string;
  categories: string;
  faqs: string;
  faq: string;
  question: string;
  answer: string;
}

/**
 * FAQ style configuration
 */
export interface FAQStyleConfig {
  container: string;
  faq: string;
  question: string;
  answer: string;
  icon: string;
  badge: string;
  button: string;
}

/**
 * FAQ theme configuration
 */
export interface FAQThemeConfig {
  container: string;
  faq: string;
  question: string;
  answer: string;
  border: string;
  background: string;
  featured: string;
}

/**
 * Complete FAQ variants configuration
 */
export interface FAQVariants {
  layout: Record<FAQVariant, FAQVariantConfig>;
  style: Record<FAQStyle, FAQStyleConfig>;
  theme: Record<FAQTheme, FAQThemeConfig>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', any>;
}