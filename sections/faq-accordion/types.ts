/**
 * @fileoverview TypeScript interfaces for Modern FAQ Accordion component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * FAQ item configuration
 */
export interface FAQItem {
  /** Unique FAQ ID */
  id: string;
  
  /** Question text */
  question: string;
  
  /** Answer text or HTML */
  answer: string;
  
  /** Category */
  category?: string;
  
  /** Tags for search */
  tags?: string[];
  
  /** Icon */
  icon?: string;
  
  /** Featured/popular question */
  featured?: boolean;
  
  /** Pin to top */
  pinned?: boolean;
  
  /** Helpful count */
  helpfulCount?: number;
  
  /** View count */
  views?: number;
  
  /** Last updated */
  updatedAt?: string;
  
  /** Author info */
  author?: {
    name: string;
    role?: string;
    avatar?: string;
  };
  
  /** Related questions */
  relatedIds?: string[];
  
  /** Video URL */
  videoUrl?: string;
  
  /** Image URL */
  imageUrl?: string;
  
  /** Code snippet */
  codeSnippet?: {
    language: string;
    code: string;
  };
  
  /** External link */
  link?: {
    text: string;
    url: string;
  };
  
  /** Expandable by default */
  defaultOpen?: boolean;
  
  /** Custom color */
  color?: string;
  
  /** Gradient colors */
  gradient?: [string, string];
  
  /** Animation delay */
  animationDelay?: number;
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
  
  /** Items count */
  count?: number;
  
  /** Order priority */
  order?: number;
}

/**
 * Search configuration
 */
export interface FAQSearch {
  /** Enable search */
  enabled: boolean;
  
  /** Search placeholder */
  placeholder?: string;
  
  /** Search type */
  type?: 'instant' | 'debounced' | 'submit';
  
  /** Debounce delay */
  debounceDelay?: number;
  
  /** Minimum characters */
  minChars?: number;
  
  /** Show suggestions */
  showSuggestions?: boolean;
  
  /** Highlight matches */
  highlightMatches?: boolean;
  
  /** Fuzzy search */
  fuzzySearch?: boolean;
  
  /** Search in answers */
  searchInAnswers?: boolean;
  
  /** Show results count */
  showResultsCount?: boolean;
}

/**
 * Filter configuration
 */
export interface FAQFilter {
  /** Enable filters */
  enabled: boolean;
  
  /** Filter by categories */
  categories?: boolean;
  
  /** Filter by tags */
  tags?: boolean;
  
  /** Filter style */
  style?: 'tabs' | 'pills' | 'dropdown' | 'sidebar';
  
  /** Show count */
  showCount?: boolean;
  
  /** Multi-select */
  multiSelect?: boolean;
  
  /** Show all option */
  showAll?: boolean;
}

/**
 * Layout configuration
 */
export interface FAQLayout {
  /** Layout type */
  type: 'accordion' | 'grid' | 'masonry' | 'tabs' | 'timeline' | 'split';
  
  /** Columns (for grid/masonry) */
  columns?: {
    mobile?: 1 | 2;
    tablet?: 2 | 3;
    desktop?: 2 | 3 | 4;
  };
  
  /** Gap between items */
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Allow multiple open */
  allowMultiple?: boolean;
  
  /** Collapsible */
  collapsible?: boolean;
  
  /** Sticky header */
  stickyHeader?: boolean;
  
  /** Compact mode */
  compact?: boolean;
}

/**
 * Animation configuration
 */
export interface FAQAnimation {
  /** Enable animations */
  enabled: boolean;
  
  /** Animation type */
  type: 'fade' | 'slide' | 'scale' | 'rotate' | 'flip' | 'bounce';
  
  /** Animation duration */
  duration?: number;
  
  /** Stagger delay */
  stagger?: number;
  
  /** Expand animation */
  expandAnimation?: 'slide' | 'fade' | 'scale' | 'none';
  
  /** Hover effects */
  hover?: boolean;
  
  /** Icon rotation */
  iconRotation?: boolean;
  
  /** Parallax effect */
  parallax?: boolean;
}

/**
 * Accordion style configuration
 */
export interface AccordionStyle {
  /** Style variant */
  variant: 'solid' | 'outline' | 'ghost' | 'gradient' | 'glass' | 'neumorphic';
  
  /** Corner radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /** Shadow style */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'colored';
  
  /** Border style */
  border?: 'none' | 'solid' | 'gradient' | 'dashed';
  
  /** Icon position */
  iconPosition?: 'left' | 'right';
  
  /** Icon style */
  iconStyle?: 'plus' | 'chevron' | 'arrow' | 'caret' | 'custom';
  
  /** Hover effect */
  hoverEffect?: 'none' | 'lift' | 'glow' | 'scale' | 'highlight';
  
  /** Active indicator */
  activeIndicator?: 'none' | 'border' | 'background' | 'icon';
}

/**
 * Interaction configuration
 */
export interface FAQInteraction {
  /** Enable voting */
  enableVoting?: boolean;
  
  /** Enable sharing */
  enableSharing?: boolean;
  
  /** Enable copying */
  enableCopy?: boolean;
  
  /** Enable printing */
  enablePrint?: boolean;
  
  /** Enable bookmarking */
  enableBookmark?: boolean;
  
  /** Track views */
  trackViews?: boolean;
  
  /** Show related */
  showRelated?: boolean;
  
  /** Contact support link */
  contactSupport?: {
    text: string;
    url: string;
  };
}

/**
 * Modern FAQ Accordion component properties
 */
export interface FAQAccordionProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section tagline */
  tagline?: string;
  
  /** FAQ items */
  items: FAQItem[];
  
  /** Categories */
  categories?: FAQCategory[];
  
  /** Layout configuration */
  layout?: FAQLayout;
  
  /** Accordion style */
  accordionStyle?: AccordionStyle;
  
  /** Search configuration */
  search?: FAQSearch;
  
  /** Filter configuration */
  filter?: FAQFilter;
  
  /** Animation configuration */
  animation?: FAQAnimation;
  
  /** Interaction configuration */
  interaction?: FAQInteraction;
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'gradient' | 'glass';
  
  /** Show question numbers */
  showNumbers?: boolean;
  
  /** Show timestamps */
  showTimestamps?: boolean;
  
  /** Show authors */
  showAuthors?: boolean;
  
  /** Show statistics */
  showStats?: boolean;
  
  /** Empty state */
  emptyState?: {
    title?: string;
    description?: string;
    icon?: string;
    action?: {
      text: string;
      url: string;
    };
  };
  
  /** Loading state */
  loadingState?: {
    show: boolean;
    text?: string;
  };
  
  /** Container classes */
  containerClassName?: string;
  
  /** Item classes */
  itemClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Background pattern */
  backgroundPattern?: 'none' | 'dots' | 'grid' | 'waves' | 'gradient';
  
  /** Event handlers */
  onItemClick?: (item: FAQItem) => void;
  onItemExpand?: (item: FAQItem) => void;
  onItemCollapse?: (item: FAQItem) => void;
  onSearch?: (query: string) => void;
  onFilter?: (category: string) => void;
  onVote?: (itemId: string, helpful: boolean) => void;
}

/**
 * FAQ preset configuration
 */
export interface FAQPreset {
  name: string;
  description: string;
  config: {
    layout: FAQLayout;
    accordionStyle: AccordionStyle;
    animation: FAQAnimation;
  };
}