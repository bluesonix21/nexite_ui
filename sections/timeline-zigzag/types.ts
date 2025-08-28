/**
 * @fileoverview TypeScript interfaces for Timeline Zigzag component
 * Modern alternating timeline with rich content support
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Timeline item configuration
 */
export interface TimelineItem {
  /** Unique identifier */
  id: string;
  
  /** Item date/time */
  date: string;
  
  /** Item title */
  title: string;
  
  /** Item description */
  description?: string;
  
  /** Extended content */
  content?: string;
  
  /** Image URL */
  image?: string;
  
  /** Video URL */
  video?: string;
  
  /** Icon name (Lucide) or custom SVG */
  icon?: string;
  
  /** Icon color */
  iconColor?: string;
  
  /** Icon background */
  iconBg?: string;
  
  /** Tags/categories */
  tags?: string[];
  
  /** Link URL */
  href?: string;
  
  /** CTA button */
  cta?: {
    text: string;
    href: string;
    variant?: 'primary' | 'secondary' | 'outline';
  };
  
  /** Statistics */
  stats?: {
    label: string;
    value: string;
    icon?: string;
  }[];
  
  /** Author/contributor */
  author?: {
    name: string;
    role?: string;
    avatar?: string;
  };
  
  /** Status indicator */
  status?: 'completed' | 'active' | 'upcoming' | 'milestone';
  
  /** Highlight item */
  highlight?: boolean;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Timeline layout variants
 */
export type TimelineVariant = 
  | 'zigzag'        // Alternating left/right
  | 'centered'      // Center line with cards
  | 'left'          // All items on left
  | 'right'         // All items on right
  | 'compact'       // Minimal spacing
  | 'extended'      // Extra spacing
  | 'roadmap'       // Product roadmap style
  | 'milestone';    // Milestone markers

/**
 * Timeline style variants
 */
export type TimelineStyle = 
  | 'modern'        // Clean modern design
  | 'minimal'       // Minimalistic
  | 'bold'          // Bold and impactful
  | 'elegant'       // Sophisticated
  | 'corporate'     // Professional
  | 'creative'      // Artistic
  | 'gradient'      // Gradient accents
  | 'neon';         // Neon/cyberpunk

/**
 * Connector line style
 */
export type ConnectorStyle = 
  | 'solid'         // Solid line
  | 'dashed'        // Dashed line
  | 'dotted'        // Dotted line
  | 'gradient'      // Gradient line
  | 'animated'      // Animated line
  | 'none';         // No connector

/**
 * Timeline orientation
 */
export type TimelineOrientation = 'vertical' | 'horizontal';

/**
 * Timeline Zigzag component props
 */
export interface TimelineZigzagProps extends BaseComponentProps {
  /** Timeline items */
  items: TimelineItem[];
  
  /** Layout variant */
  variant?: TimelineVariant;
  
  /** Style variant */
  style?: TimelineStyle;
  
  /** Timeline orientation */
  orientation?: TimelineOrientation;
  
  /** Connector line style */
  connectorStyle?: ConnectorStyle;
  
  /** Show dates */
  showDates?: boolean;
  
  /** Date format */
  dateFormat?: 'full' | 'short' | 'relative' | 'custom';
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Icon size */
  iconSize?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Show images */
  showImages?: boolean;
  
  /** Image position */
  imagePosition?: 'top' | 'bottom' | 'background';
  
  /** Enable animations */
  animated?: boolean;
  
  /** Animation type */
  animationType?: 'fade' | 'slide' | 'zoom' | 'bounce';
  
  /** Stagger animation */
  staggerAnimation?: boolean;
  
  /** Section title */
  title?: string;
  
  /** Section description */
  description?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Show progress indicator */
  showProgress?: boolean;
  
  /** Current progress (0-100) */
  progress?: number;
  
  /** Background style */
  background?: {
    type: 'color' | 'gradient' | 'pattern' | 'image';
    value: string;
  };
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Card style */
  cardStyle?: {
    shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    border?: boolean;
    padding?: 'sm' | 'md' | 'lg';
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      variant?: TimelineVariant;
      showImages?: boolean;
      iconSize?: 'sm' | 'md';
    };
    tablet?: {
      variant?: TimelineVariant;
      staggerAnimation?: boolean;
    };
  };
  
  /** Filter options */
  filters?: {
    enabled: boolean;
    categories: string[];
    activeCategory?: string;
  };
  
  /** Load more functionality */
  loadMore?: {
    enabled: boolean;
    initialCount?: number;
    increment?: number;
    buttonText?: string;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  lineClassName?: string;
  itemClassName?: string;
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
}

/**
 * Timeline configuration
 */
export interface TimelineConfig {
  container: string;
  line: string;
  item: string;
  card: string;
  icon: string;
  content: string;
}

/**
 * Complete timeline variants
 */
export interface TimelineVariants {
  layout: Record<TimelineVariant, TimelineConfig>;
  style: Record<TimelineStyle, any>;
  connector: Record<ConnectorStyle, any>;
}