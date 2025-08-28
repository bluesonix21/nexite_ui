/**
 * @fileoverview TypeScript interfaces for Blog/Article Cards component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Article/Blog post data
 */
export interface BlogPost {
  /** Post ID */
  id: string;
  
  /** Post title */
  title: string;
  
  /** Post excerpt/summary */
  excerpt: string;
  
  /** Full content */
  content?: string;
  
  /** Featured image */
  image?: string;
  
  /** Thumbnail image */
  thumbnail?: string;
  
  /** Post URL/slug */
  url: string;
  
  /** Author information */
  author: {
    name: string;
    avatar?: string;
    bio?: string;
    url?: string;
  };
  
  /** Publication date */
  date: string | Date;
  
  /** Updated date */
  updatedDate?: string | Date;
  
  /** Reading time */
  readingTime?: string;
  
  /** Categories */
  categories?: string[];
  
  /** Tags */
  tags?: string[];
  
  /** Featured post */
  featured?: boolean;
  
  /** Sponsored/Ad */
  sponsored?: boolean;
  
  /** Post status */
  status?: 'published' | 'draft' | 'scheduled';
  
  /** View count */
  views?: number;
  
  /** Like count */
  likes?: number;
  
  /** Comment count */
  comments?: number;
  
  /** Share count */
  shares?: number;
  
  /** Post format */
  format?: 'standard' | 'video' | 'audio' | 'gallery' | 'quote' | 'link';
  
  /** Video URL */
  videoUrl?: string;
  
  /** Audio URL */
  audioUrl?: string;
  
  /** Gallery images */
  gallery?: string[];
  
  /** Custom metadata */
  metadata?: Record<string, any>;
}

/**
 * Card layout configuration
 */
export interface CardLayout {
  /** Layout type */
  type: 'grid' | 'list' | 'masonry' | 'magazine' | 'minimal' | 'timeline' | 'compact';
  
  /** Number of columns */
  columns?: {
    mobile?: 1 | 2;
    tablet?: 2 | 3 | 4;
    desktop?: 3 | 4 | 5 | 6;
  };
  
  /** Gap between cards */
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Card aspect ratio */
  aspectRatio?: 'square' | 'video' | 'portrait' | 'landscape' | 'auto';
  
  /** First post featured */
  featuredFirst?: boolean;
  
  /** Alternating layout */
  alternating?: boolean;
  
  /** Card alignment */
  alignment?: 'left' | 'center' | 'right';
}

/**
 * Card style configuration
 */
export interface CardStyle {
  /** Style variant */
  variant: 'classic' | 'modern' | 'minimal' | 'overlay' | 'glass' | 'neumorphic' | 'material';
  
  /** Image position */
  imagePosition?: 'top' | 'left' | 'right' | 'background' | 'none';
  
  /** Image size */
  imageSize?: 'sm' | 'md' | 'lg' | 'full' | 'cover';
  
  /** Corner radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /** Shadow style */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'colored';
  
  /** Border style */
  border?: 'none' | 'solid' | 'gradient' | 'animated';
  
  /** Hover effect */
  hoverEffect?: 'none' | 'lift' | 'scale' | 'rotate' | 'flip' | 'glow' | 'overlay';
  
  /** Text alignment */
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  
  /** Show gradient overlay */
  gradientOverlay?: boolean;
}

/**
 * Content display configuration
 */
export interface ContentDisplay {
  /** Show title */
  showTitle?: boolean;
  
  /** Title lines */
  titleLines?: 1 | 2 | 3 | 'auto';
  
  /** Show excerpt */
  showExcerpt?: boolean;
  
  /** Excerpt length */
  excerptLength?: number;
  
  /** Show author */
  showAuthor?: boolean;
  
  /** Author display */
  authorDisplay?: 'name' | 'avatar' | 'both';
  
  /** Show date */
  showDate?: boolean;
  
  /** Date format */
  dateFormat?: 'relative' | 'short' | 'long' | 'custom';
  
  /** Custom date format */
  customDateFormat?: string;
  
  /** Show reading time */
  showReadingTime?: boolean;
  
  /** Show categories */
  showCategories?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Max tags to show */
  maxTags?: number;
  
  /** Show stats */
  showStats?: boolean;
  
  /** Stats to show */
  statsToShow?: ('views' | 'likes' | 'comments' | 'shares')[];
  
  /** Show badges */
  showBadges?: boolean;
  
  /** Show format icon */
  showFormatIcon?: boolean;
}

/**
 * Interaction configuration
 */
export interface CardInteraction {
  /** Enable click */
  clickable?: boolean;
  
  /** Open in new tab */
  openInNewTab?: boolean;
  
  /** Enable quick view */
  quickView?: boolean;
  
  /** Enable bookmarking */
  bookmarkable?: boolean;
  
  /** Enable sharing */
  shareable?: boolean;
  
  /** Share platforms */
  sharePlatforms?: ('twitter' | 'facebook' | 'linkedin' | 'email' | 'copy')[];
  
  /** Enable liking */
  likeable?: boolean;
  
  /** Enable commenting */
  commentable?: boolean;
  
  /** Show tooltip */
  showTooltip?: boolean;
  
  /** Tooltip content */
  tooltipContent?: 'title' | 'excerpt' | 'custom';
  
  /** Enable infinite scroll */
  infiniteScroll?: boolean;
  
  /** Enable lazy loading */
  lazyLoad?: boolean;
}

/**
 * Filter configuration
 */
export interface FilterConfig {
  /** Enable filters */
  enabled: boolean;
  
  /** Filter position */
  position?: 'top' | 'left' | 'right';
  
  /** Filter by categories */
  categories?: boolean;
  
  /** Filter by tags */
  tags?: boolean;
  
  /** Filter by date */
  dateRange?: boolean;
  
  /** Filter by author */
  author?: boolean;
  
  /** Sort options */
  sortOptions?: ('date' | 'views' | 'likes' | 'comments' | 'title')[];
  
  /** Default sort */
  defaultSort?: 'date' | 'views' | 'likes' | 'comments' | 'title';
  
  /** Sort order */
  sortOrder?: 'asc' | 'desc';
  
  /** Search */
  search?: boolean;
  
  /** Search placeholder */
  searchPlaceholder?: string;
}

/**
 * Pagination configuration
 */
export interface PaginationConfig {
  /** Enable pagination */
  enabled: boolean;
  
  /** Pagination type */
  type?: 'numbers' | 'loadmore' | 'infinite' | 'simple';
  
  /** Posts per page */
  postsPerPage?: number;
  
  /** Show page info */
  showPageInfo?: boolean;
  
  /** Show total posts */
  showTotal?: boolean;
  
  /** Pagination position */
  position?: 'bottom' | 'top' | 'both';
  
  /** Pagination alignment */
  alignment?: 'left' | 'center' | 'right';
}

/**
 * Animation configuration
 */
export interface BlogAnimation {
  /** Enable animations */
  enabled: boolean;
  
  /** Entry animation */
  entryAnimation?: 'fade' | 'slide' | 'scale' | 'flip' | 'zoom';
  
  /** Stagger delay */
  stagger?: number;
  
  /** Hover animation */
  hoverAnimation?: boolean;
  
  /** Image animation */
  imageAnimation?: 'none' | 'zoom' | 'pan' | 'parallax';
  
  /** Scroll animation */
  scrollAnimation?: boolean;
  
  /** Loading animation */
  loadingAnimation?: 'skeleton' | 'pulse' | 'spinner';
}

/**
 * Blog/Article Cards component properties
 */
export interface BlogCardsProps extends BaseComponentProps {
  /** Blog posts data */
  posts: BlogPost[];
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Layout configuration */
  layout?: CardLayout;
  
  /** Style configuration */
  style?: CardStyle;
  
  /** Content display */
  display?: ContentDisplay;
  
  /** Interaction configuration */
  interaction?: CardInteraction;
  
  /** Filter configuration */
  filters?: FilterConfig;
  
  /** Pagination configuration */
  pagination?: PaginationConfig;
  
  /** Animation configuration */
  animation?: BlogAnimation;
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'gradient';
  
  /** Loading state */
  loading?: boolean;
  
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
  
  /** Container classes */
  containerClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event handlers */
  onPostClick?: (post: BlogPost) => void;
  onLike?: (post: BlogPost) => void;
  onShare?: (post: BlogPost, platform: string) => void;
  onBookmark?: (post: BlogPost) => void;
  onLoadMore?: () => void;
  onFilter?: (filters: any) => void;
  onSort?: (sortBy: string, order: string) => void;
}

/**
 * Blog cards preset configuration
 */
export interface BlogPreset {
  name: string;
  description: string;
  config: {
    layout: CardLayout;
    style: CardStyle;
    display: ContentDisplay;
    animation: BlogAnimation;
  };
}