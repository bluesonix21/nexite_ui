/**
 * @fileoverview TypeScript interfaces for Blog/Article component
 * Comprehensive type definitions for blog posts, articles, and content listing sections
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Author information interface
 */
export interface Author {
  /** Author identifier */
  id: string;
  
  /** Author name */
  name: string;
  
  /** Author bio/description */
  bio?: string;
  
  /** Author avatar image */
  avatar?: string;
  
  /** Author title/role */
  title?: string;
  
  /** Author company/organization */
  company?: string;
  
  /** Author email */
  email?: string;
  
  /** Author website */
  website?: string;
  
  /** Author social links */
  social?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    instagram?: string;
    facebook?: string;
    youtube?: string;
    medium?: string;
    dribbble?: string;
  };
  
  /** Author expertise/specialties */
  expertise?: string[];
  
  /** Author location */
  location?: string;
  
  /** Author is verified */
  verified?: boolean;
  
  /** Author is featured */
  featured?: boolean;
}

/**
 * Blog category interface
 */
export interface BlogCategory {
  /** Category identifier */
  id: string;
  
  /** Category name */
  name: string;
  
  /** Category description */
  description?: string;
  
  /** Category slug for URL */
  slug: string;
  
  /** Category color */
  color?: string;
  
  /** Category icon */
  icon?: string;
  
  /** Number of posts in category */
  count?: number;
  
  /** Category order */
  order?: number;
  
  /** Category is featured */
  featured?: boolean;
}

/**
 * Blog tag interface
 */
export interface BlogTag {
  /** Tag identifier */
  id: string;
  
  /** Tag name */
  name: string;
  
  /** Tag slug for URL */
  slug: string;
  
  /** Number of posts with this tag */
  count?: number;
  
  /** Tag color */
  color?: string;
}

/**
 * Blog post/article interface
 */
export interface BlogPost {
  /** Post identifier */
  id: string;
  
  /** Post title */
  title: string;
  
  /** Post subtitle */
  subtitle?: string;
  
  /** Post excerpt/summary */
  excerpt?: string;
  
  /** Post content */
  content?: string;
  
  /** Post slug for URL */
  slug: string;
  
  /** Featured image */
  featuredImage?: {
    src: string;
    alt: string;
    caption?: string;
    credit?: string;
    width?: number;
    height?: number;
  };
  
  /** Post author */
  author: Author;
  
  /** Co-authors */
  coAuthors?: Author[];
  
  /** Post category */
  category?: BlogCategory;
  
  /** Post tags */
  tags?: BlogTag[];
  
  /** Publication date */
  publishedAt: string;
  
  /** Last updated date */
  updatedAt?: string;
  
  /** Reading time in minutes */
  readingTime?: number;
  
  /** Post status */
  status: 'draft' | 'published' | 'scheduled' | 'archived';
  
  /** Post type */
  type?: 'article' | 'tutorial' | 'news' | 'review' | 'opinion' | 'case-study' | 'announcement';
  
  /** Post URL */
  url: string;
  
  /** Post is featured */
  featured?: boolean;
  
  /** Post is sponsored */
  sponsored?: boolean;
  
  /** Post is premium content */
  premium?: boolean;
  
  /** View count */
  views?: number;
  
  /** Like count */
  likes?: number;
  
  /** Comment count */
  comments?: number;
  
  /** Share count */
  shares?: number;
  
  /** Related posts */
  relatedPosts?: string[];
  
  /** SEO metadata */
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
    canonicalUrl?: string;
    noIndex?: boolean;
    noFollow?: boolean;
  };
  
  /** Social sharing metadata */
  social?: {
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    twitterTitle?: string;
    twitterDescription?: string;
    twitterImage?: string;
  };
  
  /** Content structure */
  structure?: {
    headings?: Array<{
      level: number;
      text: string;
      id: string;
    }>;
    tableOfContents?: boolean;
    estimatedReadTime?: number;
    wordCount?: number;
  };
  
  /** Custom fields */
  customFields?: Record<string, any>;
  
  /** Post order/priority */
  order?: number;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Comment interface
 */
export interface Comment {
  /** Comment identifier */
  id: string;
  
  /** Comment content */
  content: string;
  
  /** Comment author */
  author: {
    name: string;
    email?: string;
    avatar?: string;
    website?: string;
    verified?: boolean;
  };
  
  /** Comment date */
  createdAt: string;
  
  /** Parent comment ID for replies */
  parentId?: string;
  
  /** Comment status */
  status: 'approved' | 'pending' | 'spam' | 'trash';
  
  /** Like count */
  likes?: number;
  
  /** Reply count */
  replies?: number;
}

/**
 * Blog layout variants
 */
export type BlogVariant = 
  | 'grid'          // Grid layout
  | 'list'          // List layout
  | 'cards'         // Card-based layout
  | 'masonry'       // Masonry layout
  | 'magazine'      // Magazine-style layout
  | 'minimal'       // Minimal design
  | 'featured'      // Featured posts layout
  | 'timeline'      // Timeline layout
  | 'carousel'      // Carousel/slider
  | 'sidebar';      // Sidebar layout

/**
 * Blog style variants
 */
export type BlogStyle = 
  | 'modern'        // Contemporary design
  | 'classic'       // Traditional blog style
  | 'minimal'       // Clean and simple
  | 'magazine'      // Magazine-style
  | 'newspaper'     // Newspaper layout
  | 'creative'      // Artistic and unique
  | 'tech'          // Technology focused
  | 'business'      // Business professional
  | 'personal'      // Personal blog style
  | 'news';         // News website style

/**
 * Blog theme variants
 */
export type BlogTheme = 
  | 'light'         // Light background
  | 'dark'          // Dark background
  | 'primary'       // Primary brand colors
  | 'neutral'       // Neutral colors
  | 'warm'          // Warm color palette
  | 'cool'          // Cool color palette
  | 'monochrome'    // Black and white
  | 'colorful';     // Vibrant colors

/**
 * Blog component props interface
 */
export interface BlogProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Blog posts */
  posts?: BlogPost[];
  
  /** Featured posts */
  featuredPosts?: BlogPost[];
  
  /** Available categories */
  categories?: BlogCategory[];
  
  /** Popular tags */
  tags?: BlogTag[];
  
  /** Layout variant */
  variant?: BlogVariant;
  
  /** Style variant */
  style?: BlogStyle;
  
  /** Theme variant */
  theme?: BlogTheme;
  
  /** Posts per page */
  postsPerPage?: number;
  
  /** Posts per row */
  postsPerRow?: 2 | 3 | 4 | 5;
  
  /** Show featured posts */
  showFeatured?: boolean;
  
  /** Show categories */
  showCategories?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Show author info */
  showAuthor?: boolean;
  
  /** Show publication date */
  showDate?: boolean;
  
  /** Show reading time */
  showReadingTime?: boolean;
  
  /** Show excerpt */
  showExcerpt?: boolean;
  
  /** Show view count */
  showViews?: boolean;
  
  /** Show like count */
  showLikes?: boolean;
  
  /** Show comment count */
  showComments?: boolean;
  
  /** Show share buttons */
  showShare?: boolean;
  
  /** Enable search */
  enableSearch?: boolean;
  
  /** Enable filtering */
  enableFiltering?: boolean;
  
  /** Enable sorting */
  enableSorting?: boolean;
  
  /** Sort options */
  sortOptions?: Array<{
    value: string;
    label: string;
  }>;
  
  /** Default sort */
  defaultSort?: string;
  
  /** Enable pagination */
  enablePagination?: boolean;
  
  /** Enable load more */
  enableLoadMore?: boolean;
  
  /** Enable infinite scroll */
  enableInfiniteScroll?: boolean;
  
  /** Show sidebar */
  showSidebar?: boolean;
  
  /** Sidebar position */
  sidebarPosition?: 'left' | 'right';
  
  /** Sidebar content */
  sidebar?: {
    showCategories?: boolean;
    showTags?: boolean;
    showPopularPosts?: boolean;
    showRecentPosts?: boolean;
    showArchive?: boolean;
    showSearch?: boolean;
    showNewsletter?: boolean;
    customContent?: string;
  };
  
  /** Enable animations */
  animated?: boolean;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Lazy load images */
  lazyLoad?: boolean;
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Center content */
  centered?: boolean;
  
  /** Custom spacing */
  spacing?: {
    section?: 'tight' | 'normal' | 'relaxed' | 'loose';
    posts?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      variant?: BlogVariant;
      postsPerRow?: number;
      hideSidebar?: boolean;
      compactView?: boolean;
    };
    tablet?: {
      postsPerRow?: number;
      showSidebar?: boolean;
    };
  };
  
  /** Loading state */
  loading?: boolean;
  
  /** Error state */
  error?: {
    message: string;
    retry?: () => void;
  };
  
  /** Empty state */
  emptyState?: {
    title: string;
    description: string;
    action?: {
      label: string;
      url: string;
    };
  };
  
  /** Performance optimization */
  optimization?: {
    lazyLoad?: boolean;
    preloadCount?: number;
    imageQuality?: 'low' | 'medium' | 'high';
    enableWebP?: boolean;
  };
  
  /** Analytics tracking */
  analytics?: {
    trackPostViews?: boolean;
    trackPostClicks?: boolean;
    trackCategoryClicks?: boolean;
    trackTagClicks?: boolean;
    trackShareClicks?: boolean;
    trackSearchUsage?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  postClassName?: string;
  sidebarClassName?: string;
  
  /** SEO optimization */
  seo?: {
    structuredData?: boolean;
    blogSchema?: boolean;
    articleSchema?: boolean;
    authorSchema?: boolean;
  };
  
  /** Social sharing */
  socialSharing?: {
    enabled: boolean;
    platforms?: ('twitter' | 'facebook' | 'linkedin' | 'pinterest' | 'reddit' | 'email')[];
    customMessage?: string;
  };
  
  /** Comments system */
  comments?: {
    enabled: boolean;
    provider?: 'disqus' | 'facebook' | 'custom';
    configuration?: Record<string, any>;
  };
  
  /** Newsletter integration */
  newsletter?: {
    enabled: boolean;
    title?: string;
    description?: string;
    placeholder?: string;
    buttonText?: string;
    provider?: string;
  };
  
  /** Archive configuration */
  archive?: {
    enabled: boolean;
    groupBy?: 'year' | 'month' | 'category';
    showCounts?: boolean;
  };
  
  /** Related posts */
  relatedPosts?: {
    enabled: boolean;
    count?: number;
    algorithm?: 'category' | 'tags' | 'custom';
    title?: string;
  };
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** Accessibility options */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Blog variant configuration
 */
export interface BlogVariantConfig {
  container: string;
  layout: string;
  grid: string;
  post: string;
  sidebar: string;
}

/**
 * Blog style configuration
 */
export interface BlogStyleConfig {
  container: string;
  post: string;
  image: string;
  title: string;
  excerpt: string;
  meta: string;
  author: string;
  category: string;
  tags: string;
}

/**
 * Blog theme configuration
 */
export interface BlogThemeConfig {
  container: string;
  background: string;
  text: string;
  accent: string;
  border: string;
  meta: string;
}

/**
 * Complete blog variants configuration
 */
export interface BlogVariants {
  layout: Record<BlogVariant, BlogVariantConfig>;
  style: Record<BlogStyle, BlogStyleConfig>;
  theme: Record<BlogTheme, BlogThemeConfig>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', any>;
}