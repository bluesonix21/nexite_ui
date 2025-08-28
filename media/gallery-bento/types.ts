/**
 * @fileoverview TypeScript interfaces for Bento Gallery component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Individual gallery item configuration
 */
export interface BentoItem {
  /** Unique item ID */
  id: string;
  
  /** Item type */
  type: 'image' | 'video' | 'text' | 'quote' | 'stat' | 'icon' | 'mixed';
  
  /** Image/Video source URL */
  src?: string;
  
  /** Thumbnail URL (for videos) */
  thumbnail?: string;
  
  /** Alt text for accessibility */
  alt?: string;
  
  /** Title/heading */
  title?: string;
  
  /** Description/caption */
  description?: string;
  
  /** Text content (for text/quote items) */
  content?: string;
  
  /** Author (for quotes) */
  author?: string;
  
  /** Statistic value */
  value?: string | number;
  
  /** Statistic label */
  label?: string;
  
  /** Icon (SVG string or icon name) */
  icon?: string;
  
  /** Grid span configuration */
  span?: {
    cols?: 1 | 2 | 3 | 4;
    rows?: 1 | 2 | 3 | 4;
  };
  
  /** Custom size preset */
  size?: 'small' | 'medium' | 'large' | 'tall' | 'wide' | 'featured';
  
  /** Background color/gradient */
  background?: string;
  
  /** Gradient colors [from, to] */
  gradient?: [string, string];
  
  /** Text color */
  textColor?: string;
  
  /** Tags/categories */
  tags?: string[];
  
  /** Link URL */
  href?: string;
  
  /** Open in new tab */
  target?: '_blank' | '_self';
  
  /** Custom CSS classes */
  className?: string;
  
  /** Featured item */
  featured?: boolean;
  
  /** Hover effect */
  hoverEffect?: 'zoom' | 'tilt' | 'fade' | 'blur' | 'slide' | 'none';
  
  /** Animation */
  animation?: 'fade' | 'scale' | 'slide' | 'rotate' | 'none';
  
  /** Animation delay (ms) */
  animationDelay?: number;
  
  /** Overlay configuration */
  overlay?: {
    show: boolean;
    color?: string;
    opacity?: number;
    content?: string;
  };
  
  /** Interactive actions */
  actions?: Array<{
    icon: string;
    label: string;
    onClick?: string;
  }>;
}

/**
 * Layout configuration
 */
export interface BentoLayout {
  /** Layout type */
  type: 'bento' | 'masonry' | 'magazine' | 'mosaic' | 'dashboard' | 'pinterest';
  
  /** Number of columns */
  columns?: {
    mobile?: 1 | 2;
    tablet?: 2 | 3 | 4;
    desktop?: 3 | 4 | 5 | 6;
  };
  
  /** Gap between items */
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Auto-flow algorithm */
  autoFlow?: 'dense' | 'row' | 'column';
  
  /** Aspect ratio enforcement */
  aspectRatio?: 'square' | '16:9' | '4:3' | 'golden' | 'auto';
  
  /** Custom pattern (for specific layouts) */
  pattern?: string[];
}

/**
 * Animation configuration
 */
export interface BentoAnimation {
  /** Enable animations */
  enabled: boolean;
  
  /** Animation type */
  type: 'stagger' | 'cascade' | 'random' | 'wave' | 'none';
  
  /** Animation duration (ms) */
  duration?: number;
  
  /** Stagger delay (ms) */
  stagger?: number;
  
  /** Enable parallax on scroll */
  parallax?: boolean;
  
  /** Enable hover animations */
  hover?: boolean;
  
  /** Enable infinite scroll */
  infiniteScroll?: boolean;
}

/**
 * Filter/category configuration
 */
export interface BentoFilter {
  /** Enable filtering */
  enabled: boolean;
  
  /** Filter categories */
  categories?: string[];
  
  /** Default category */
  defaultCategory?: string;
  
  /** Filter position */
  position?: 'top' | 'left' | 'right';
  
  /** Filter style */
  style?: 'tabs' | 'pills' | 'dropdown' | 'minimal';
  
  /** Enable search */
  search?: boolean;
  
  /** Enable sorting */
  sort?: boolean;
  
  /** Sort options */
  sortOptions?: Array<{
    label: string;
    value: string;
    direction?: 'asc' | 'desc';
  }>;
}

/**
 * Lightbox configuration
 */
export interface BentoLightbox {
  /** Enable lightbox */
  enabled: boolean;
  
  /** Lightbox style */
  style?: 'modal' | 'fullscreen' | 'sidebar' | 'minimal';
  
  /** Show thumbnails */
  showThumbnails?: boolean;
  
  /** Show captions */
  showCaptions?: boolean;
  
  /** Enable zoom */
  enableZoom?: boolean;
  
  /** Enable download */
  enableDownload?: boolean;
  
  /** Enable sharing */
  enableShare?: boolean;
  
  /** Auto-play videos */
  autoPlayVideos?: boolean;
}

/**
 * Bento Gallery component properties
 */
export interface BentoGalleryProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section tagline */
  tagline?: string;
  
  /** Gallery items */
  items: BentoItem[];
  
  /** Layout configuration */
  layout?: BentoLayout;
  
  /** Animation configuration */
  animation?: BentoAnimation;
  
  /** Filter configuration */
  filter?: BentoFilter;
  
  /** Lightbox configuration */
  lightbox?: BentoLightbox;
  
  /** Card style */
  cardStyle?: 'solid' | 'glass' | 'gradient' | 'neumorphic' | 'minimal' | 'bordered';
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'gradient' | 'neon' | 'monochrome';
  
  /** Corner radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /** Shadow style */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'colored';
  
  /** Show item titles */
  showTitles?: boolean;
  
  /** Show item descriptions */
  showDescriptions?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Enable lazy loading */
  lazyLoad?: boolean;
  
  /** Max items to show initially */
  maxItems?: number;
  
  /** Show load more button */
  showLoadMore?: boolean;
  
  /** Container classes */
  containerClassName?: string;
  
  /** Item classes */
  itemClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Background pattern */
  backgroundPattern?: 'none' | 'dots' | 'grid' | 'mesh' | 'gradient';
  
  /** Enable 3D tilt effect */
  enable3D?: boolean;
  
  /** Cursor style */
  cursorStyle?: 'default' | 'pointer' | 'grab' | 'zoom';
}

/**
 * Layout preset configuration
 */
export interface BentoLayoutPreset {
  name: string;
  description: string;
  pattern: string[];
  columns: number;
}