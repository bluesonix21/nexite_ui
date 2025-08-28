/**
 * @fileoverview TypeScript interfaces for Interactive FAQ component
 * Accordion-style frequently asked questions section
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * FAQ item configuration
 */
export interface FAQItem {
  /** Unique identifier */
  id: string;
  
  /** Question text */
  question: string;
  
  /** Answer text or HTML */
  answer: string;
  
  /** Category/tag */
  category?: string;
  
  /** Icon (Lucide icon name or SVG) */
  icon?: string;
  
  /** Is featured/important */
  featured?: boolean;
  
  /** Initial open state */
  defaultOpen?: boolean;
  
  /** Custom badge */
  badge?: {
    text: string;
    variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'new' | 'popular';
  };
  
  /** Related links */
  links?: {
    text: string;
    url: string;
    external?: boolean;
  }[];
  
  /** Vote count */
  votes?: number;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * FAQ category configuration
 */
export interface FAQCategory {
  /** Category ID */
  id: string;
  
  /** Category name */
  name: string;
  
  /** Category description */
  description?: string;
  
  /** Category icon */
  icon?: string;
  
  /** Category color */
  color?: string;
  
  /** Item count */
  count?: number;
}

/**
 * FAQ layout variants
 */
export type FAQLayout = 
  | 'single'        // Single column
  | 'two-column'    // Two columns
  | 'grid'          // Grid layout
  | 'sidebar'       // With category sidebar
  | 'tabbed'        // Tab-based categories
  | 'minimal'       // Minimal design
  | 'cards'         // Card-based layout
  | 'timeline';     // Timeline style

/**
 * FAQ style variants
 */
export type FAQStyle = 
  | 'modern'        // Clean modern design
  | 'minimal'       // Minimalistic
  | 'bordered'      // With borders
  | 'shadowed'      // With shadows
  | 'gradient'      // Gradient accents
  | 'glassmorphic'  // Glass morphism
  | 'neon'          // Neon style
  | 'brutalist';    // Brutalist design

/**
 * Expand behavior
 */
export type ExpandBehavior = 
  | 'single'        // Only one open at a time
  | 'multiple'      // Multiple can be open
  | 'all';          // All can be toggled

/**
 * Icon position
 */
export type IconPosition = 'left' | 'right' | 'none';

/**
 * Animation type
 */
export type AnimationType = 
  | 'slide'         // Slide down/up
  | 'fade'          // Fade in/out
  | 'collapse'      // Collapse effect
  | 'none';         // No animation

/**
 * Interactive FAQ component props
 */
export interface InteractiveFAQProps extends BaseComponentProps {
  /** FAQ items */
  items: FAQItem[];
  
  /** Layout variant */
  layout?: FAQLayout;
  
  /** Visual style */
  style?: FAQStyle;
  
  /** Expand behavior */
  expandBehavior?: ExpandBehavior;
  
  /** Animation type */
  animation?: AnimationType;
  
  /** Animation duration (ms) */
  animationDuration?: number;
  
  /** Show categories */
  showCategories?: boolean;
  
  /** Categories list */
  categories?: FAQCategory[];
  
  /** Active category filter */
  activeCategory?: string;
  
  /** Enable search */
  searchEnabled?: boolean;
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Show search icon */
  showSearchIcon?: boolean;
  
  /** Enable filtering */
  filterEnabled?: boolean;
  
  /** Show item count */
  showItemCount?: boolean;
  
  /** Icon type for expand/collapse */
  expandIcon?: 'plus' | 'chevron' | 'arrow' | 'caret';
  
  /** Icon position */
  iconPosition?: IconPosition;
  
  /** Show numbers */
  showNumbers?: boolean;
  
  /** Enable voting */
  votingEnabled?: boolean;
  
  /** Show related links */
  showRelatedLinks?: boolean;
  
  /** Enable copy to clipboard */
  copyEnabled?: boolean;
  
  /** Enable sharing */
  shareEnabled?: boolean;
  
  /** Show last updated */
  showLastUpdated?: boolean;
  
  /** Last updated date */
  lastUpdated?: string;
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Show CTA section */
  showCTA?: boolean;
  
  /** CTA configuration */
  cta?: {
    title: string;
    description: string;
    buttonText: string;
    buttonHref: string;
    buttonVariant?: 'primary' | 'secondary' | 'outline';
  };
  
  /** Background configuration */
  background?: {
    type: 'color' | 'gradient' | 'pattern' | 'image';
    value: string;
  };
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Gap between items */
  gap?: 'none' | 'tight' | 'normal' | 'relaxed' | 'loose';
  
  /** Enable smooth scroll to item */
  smoothScroll?: boolean;
  
  /** Highlight on hover */
  highlightOnHover?: boolean;
  
  /** Show dividers between items */
  showDividers?: boolean;
  
  /** Sticky header (for sidebar layout) */
  stickyHeader?: boolean;
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      layout?: FAQLayout;
      expandBehavior?: ExpandBehavior;
      hideSearch?: boolean;
    };
    tablet?: {
      layout?: FAQLayout;
      columns?: 1 | 2;
    };
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  itemClassName?: string;
  questionClassName?: string;
  answerClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onItemExpand?: string; // Function name
  onItemCollapse?: string; // Function name
  onSearch?: string; // Function name
  onVote?: string; // Function name
  onShare?: string; // Function name
}

/**
 * FAQ configuration
 */
export interface FAQConfig {
  container: string;
  item: string;
  question: string;
  answer: string;
  icon: string;
  category: string;
}

/**
 * Complete interactive FAQ variants
 */
export interface InteractiveFAQVariants {
  layout: Record<FAQLayout, FAQConfig>;
  style: Record<FAQStyle, any>;
  animation: Record<AnimationType, string>;
}