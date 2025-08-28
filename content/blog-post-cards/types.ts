/**
 * @fileoverview TypeScript interfaces for Blog Post Cards component
 * Content cards for displaying blog posts, articles, and news
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Blog post data structure
 */
export interface BlogPost {
  /** Unique identifier */
  id: string;
  
  /** Post title */
  title: string;
  
  /** Post excerpt/summary */
  excerpt?: string;
  
  /** Post content (full or preview) */
  content?: string;
  
  /** Featured image */
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  
  /** Author information */
  author?: {
    name: string;
    avatar?: string;
    bio?: string;
    url?: string;
  };
  
  /** Publication date */
  publishedAt: string;
  
  /** Last updated date */
  updatedAt?: string;
  
  /** Post category */
  category?: {
    name: string;
    slug: string;
    color?: string;
  };
  
  /** Post tags */
  tags?: string[];
  
  /** Reading time estimate */
  readingTime?: number;
  
  /** Post URL */
  url?: string;
  
  /** Post slug */
  slug?: string;
  
  /** Is featured post */
  featured?: boolean;
  
  /** View count */
  views?: number;
  
  /** Comment count */
  comments?: number;
  
  /** Like count */
  likes?: number;
  
  /** Post status */
  status?: 'published' | 'draft' | 'scheduled';
  
  /** Custom CSS class */
  className?: string;
  
  /** Custom metadata */
  metadata?: Record<string, any>;
}

/**
 * Blog post cards layout variants
 */
export type BlogLayout = 
  | 'grid'             // Grid layout
  | 'list'             // List layout
  | 'masonry'          // Masonry layout
  | 'featured'         // Featured post with others
  | 'timeline'         // Timeline layout
  | 'magazine'         // Magazine-style layout
  | 'minimal'          // Minimal layout
  | 'carousel';        // Carousel/slider layout

/**
 * Blog post cards style variants
 */
export type BlogStyle = 
  | 'modern'           // Clean modern design
  | 'minimal'          // Minimalistic
  | 'bordered'         // With borders
  | 'shadowed'         // With shadows
  | 'filled'           // Filled backgrounds
  | 'outlined'         // Outlined cards
  | 'magazine'         // Magazine-style
  | 'newspaper';       // Newspaper-style

/**
 * Blog post cards size variants
 */
export type BlogSize = 
  | 'sm'               // Small cards
  | 'md'               // Medium cards
  | 'lg'               // Large cards
  | 'xl';              // Extra large cards

/**
 * Filter configuration
 */
export interface BlogFilter {
  /** Filter type */
  type: 'category' | 'tag' | 'author' | 'date' | 'custom';
  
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
 * Sort configuration
 */
export interface BlogSort {
  /** Sort key */
  key: string;
  
  /** Sort label */
  label: string;
  
  /** Sort direction */
  direction: 'asc' | 'desc';
}

/**
 * Blog Post Cards component props
 */
export interface BlogPostCardsProps extends BaseComponentProps {
  /** Blog posts data */
  posts: BlogPost[];
  
  /** Layout variant */
  layout?: BlogLayout;
  
  /** Visual style */
  style?: BlogStyle;
  
  /** Card size */
  size?: BlogSize;
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Grid columns configuration */
  columns?: {
    mobile?: 1 | 2;
    tablet?: 2 | 3;
    desktop?: 3 | 4 | 5 | 6;
  };
  
  /** Card spacing */
  spacing?: 'none' | 'tight' | 'normal' | 'relaxed' | 'loose';
  
  /** Show featured post */
  showFeatured?: boolean;
  
  /** Featured post layout */
  featuredLayout?: 'large' | 'wide' | 'overlay';
  
  /** Show post images */
  showImages?: boolean;
  
  /** Image aspect ratio */
  imageAspectRatio?: '1:1' | '4:3' | '16:9' | '3:2' | 'auto';
  
  /** Show author information */
  showAuthor?: boolean;
  
  /** Show publication date */
  showDate?: boolean;
  
  /** Date format */
  dateFormat?: 'relative' | 'absolute' | 'short' | 'long';
  
  /** Show category */
  showCategory?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Show reading time */
  showReadingTime?: boolean;
  
  /** Show excerpt */
  showExcerpt?: boolean;
  
  /** Excerpt length (words) */
  excerptLength?: number;
  
  /** Show engagement stats */
  showEngagement?: boolean;
  
  /** Enable post filtering */
  enableFiltering?: boolean;
  
  /** Filter configuration */
  filters?: BlogFilter[];
  
  /** Enable post search */
  enableSearch?: boolean;
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Enable post sorting */
  enableSorting?: boolean;
  
  /** Sort options */
  sortOptions?: BlogSort[];
  
  /** Default sort */
  defaultSort?: string;
  
  /** Enable pagination */
  enablePagination?: boolean;
  
  /** Posts per page */
  postsPerPage?: number;
  
  /** Enable infinite scroll */
  enableInfiniteScroll?: boolean;
  
  /** Show "Load More" button */
  showLoadMore?: boolean;
  
  /** Load more button text */
  loadMoreText?: string;
  
  /** Enable animations */
  enableAnimations?: boolean;
  
  /** Animation type */
  animationType?: 'fade' | 'slide' | 'zoom' | 'bounce';
  
  /** Stagger animations */
  staggerAnimations?: boolean;
  
  /** Enable lazy loading */
  enableLazyLoading?: boolean;
  
  /** Read more button text */
  readMoreText?: string;
  
  /** Show view count */
  showViews?: boolean;
  
  /** Show comment count */
  showComments?: boolean;
  
  /** Show like count */
  showLikes?: boolean;
  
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
  gridClassName?: string;
  cardClassName?: string;
  imageClassName?: string;
  contentClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onPostClick?: string; // Function name
  onAuthorClick?: string; // Function name
  onCategoryClick?: string; // Function name
  onTagClick?: string; // Function name
  onFilterChange?: string; // Function name
  onSortChange?: string; // Function name
  onSearchChange?: string; // Function name
  onLoadMore?: string; // Function name
  onPostView?: string; // Function name
  onPostLike?: string; // Function name
}

/**
 * Complete blog post cards variants
 */
export interface BlogPostCardsVariants {
  layout: Record<BlogLayout, any>;
  style: Record<BlogStyle, any>;
  size: Record<BlogSize, any>;
}