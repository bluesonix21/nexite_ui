/**
 * @fileoverview TypeScript interfaces for Portfolio/Gallery component
 * Comprehensive type definitions for portfolio, gallery, and project showcase sections
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Portfolio project interface
 */
export interface PortfolioProject {
  /** Project identifier */
  id: string;
  
  /** Project title */
  title: string;
  
  /** Project subtitle or tagline */
  subtitle?: string;
  
  /** Project description */
  description?: string;
  
  /** Detailed project description */
  longDescription?: string;
  
  /** Project category */
  category?: string;
  
  /** Project tags */
  tags?: string[];
  
  /** Technology stack used */
  technologies?: string[];
  
  /** Project images */
  images: Array<{
    id: string;
    src: string;
    alt: string;
    title?: string;
    caption?: string;
    thumbnail?: string;
    width?: number;
    height?: number;
    aspectRatio?: string;
    featured?: boolean;
  }>;
  
  /** Thumbnail image (main project image) */
  thumbnail?: string;
  
  /** Project URL */
  url?: string;
  
  /** Project demo URL */
  demoUrl?: string;
  
  /** Source code URL */
  sourceUrl?: string;
  
  /** Case study URL */
  caseStudyUrl?: string;
  
  /** Client information */
  client?: {
    name: string;
    logo?: string;
    website?: string;
    industry?: string;
    location?: string;
  };
  
  /** Project team members */
  team?: Array<{
    name: string;
    role: string;
    photo?: string;
    linkedin?: string;
  }>;
  
  /** Project timeline */
  timeline?: {
    startDate?: string;
    endDate?: string;
    duration?: string;
    status?: 'planning' | 'in-progress' | 'completed' | 'launched' | 'maintenance';
  };
  
  /** Project metrics */
  metrics?: Array<{
    label: string;
    value: string;
    description?: string;
    icon?: string;
  }>;
  
  /** Project testimonial */
  testimonial?: {
    quote: string;
    author: string;
    title: string;
    company?: string;
    photo?: string;
  };
  
  /** Project challenges and solutions */
  challenges?: Array<{
    challenge: string;
    solution: string;
  }>;
  
  /** Project features */
  features?: string[];
  
  /** Awards received */
  awards?: Array<{
    title: string;
    organization: string;
    year: number;
    category?: string;
  }>;
  
  /** Project type */
  type?: 'website' | 'mobile-app' | 'web-app' | 'design' | 'branding' | 'e-commerce' | 'saas' | 'other';
  
  /** Project status */
  status?: 'draft' | 'published' | 'featured' | 'archived';
  
  /** Featured project */
  featured?: boolean;
  
  /** Project is coming soon */
  comingSoon?: boolean;
  
  /** Project order/priority */
  order?: number;
  
  /** Created date */
  createdAt?: string;
  
  /** Updated date */
  updatedAt?: string;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Custom styling */
  style?: Record<string, any>;
}

/**
 * Gallery image interface
 */
export interface GalleryImage {
  /** Image identifier */
  id: string;
  
  /** Image source URL */
  src: string;
  
  /** Image alt text */
  alt: string;
  
  /** Image title */
  title?: string;
  
  /** Image caption */
  caption?: string;
  
  /** Image description */
  description?: string;
  
  /** Thumbnail URL */
  thumbnail?: string;
  
  /** Image width */
  width?: number;
  
  /** Image height */
  height?: number;
  
  /** Aspect ratio */
  aspectRatio?: string;
  
  /** Image category */
  category?: string;
  
  /** Image tags */
  tags?: string[];
  
  /** Image is featured */
  featured?: boolean;
  
  /** Image order */
  order?: number;
  
  /** Photography metadata */
  metadata?: {
    camera?: string;
    lens?: string;
    settings?: string;
    location?: string;
    date?: string;
    photographer?: string;
  };
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Portfolio category interface
 */
export interface PortfolioCategory {
  /** Category identifier */
  id: string;
  
  /** Category name */
  name: string;
  
  /** Category description */
  description?: string;
  
  /** Category icon */
  icon?: string;
  
  /** Number of projects in category */
  count?: number;
  
  /** Category color */
  color?: string;
  
  /** Category order */
  order?: number;
  
  /** Category is featured */
  featured?: boolean;
}

/**
 * Portfolio filter interface
 */
export interface PortfolioFilter {
  /** Filter type */
  type: 'category' | 'tag' | 'technology' | 'client' | 'year' | 'status';
  
  /** Filter value */
  value: string;
  
  /** Filter label */
  label: string;
  
  /** Filter count */
  count?: number;
  
  /** Filter is active */
  active?: boolean;
}

/**
 * Portfolio layout variants
 */
export type PortfolioVariant = 
  | 'grid'          // Grid layout
  | 'masonry'       // Masonry layout
  | 'carousel'      // Carousel/slider
  | 'list'          // List layout
  | 'featured'      // Featured projects layout
  | 'gallery'       // Gallery layout
  | 'showcase'      // Showcase layout
  | 'timeline'      // Timeline layout
  | 'cards'         // Card-based layout
  | 'minimal';      // Minimal layout

/**
 * Portfolio style variants
 */
export type PortfolioStyle = 
  | 'modern'        // Contemporary design
  | 'classic'       // Traditional style
  | 'minimal'       // Clean and simple
  | 'creative'      // Artistic and unique
  | 'professional'  // Business professional
  | 'magazine'      // Magazine-style layout
  | 'photography'   // Photography focused
  | 'dark';         // Dark theme design

/**
 * Portfolio theme variants
 */
export type PortfolioTheme = 
  | 'light'         // Light background
  | 'dark'          // Dark background
  | 'primary'       // Primary brand colors
  | 'neutral'       // Neutral colors
  | 'gradient'      // Gradient background
  | 'branded'       // Brand-specific colors
  | 'monochrome'    // Black and white
  | 'colorful';     // Vibrant colors

/**
 * Portfolio component props interface
 */
export interface PortfolioProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Portfolio projects */
  projects?: PortfolioProject[];
  
  /** Gallery images (for gallery mode) */
  images?: GalleryImage[];
  
  /** Available categories */
  categories?: PortfolioCategory[];
  
  /** Layout variant */
  variant?: PortfolioVariant;
  
  /** Style variant */
  style?: PortfolioStyle;
  
  /** Theme variant */
  theme?: PortfolioTheme;
  
  /** Show categories filter */
  showCategories?: boolean;
  
  /** Show tags filter */
  showTags?: boolean;
  
  /** Show search */
  showSearch?: boolean;
  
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
  
  /** Items per page */
  itemsPerPage?: number;
  
  /** Enable pagination */
  enablePagination?: boolean;
  
  /** Enable load more */
  enableLoadMore?: boolean;
  
  /** Columns per row */
  columnsPerRow?: 2 | 3 | 4 | 5 | 6;
  
  /** Item aspect ratio */
  itemAspectRatio?: 'square' | 'portrait' | 'landscape' | 'auto';
  
  /** Enable lightbox */
  enableLightbox?: boolean;
  
  /** Show project details */
  showProjectDetails?: boolean;
  
  /** Show client info */
  showClientInfo?: boolean;
  
  /** Show technologies */
  showTechnologies?: boolean;
  
  /** Show metrics */
  showMetrics?: boolean;
  
  /** Show testimonials */
  showTestimonials?: boolean;
  
  /** Show team members */
  showTeam?: boolean;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Enable animations */
  animated?: boolean;
  
  /** Lazy load images */
  lazyLoad?: boolean;
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Center content */
  centered?: boolean;
  
  /** Custom spacing */
  spacing?: {
    section?: 'tight' | 'normal' | 'relaxed' | 'loose';
    items?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      variant?: PortfolioVariant;
      columnsPerRow?: number;
      hideFilters?: boolean;
      compactView?: boolean;
    };
    tablet?: {
      columnsPerRow?: number;
      itemSize?: 'small' | 'medium' | 'large';
    };
  };
  
  /** Modal configuration */
  modal?: {
    enabled: boolean;
    showNavigation?: boolean;
    showThumbnails?: boolean;
    showInfo?: boolean;
    showFullscreen?: boolean;
    autoplay?: boolean;
    autoplaySpeed?: number;
  };
  
  /** Carousel configuration */
  carousel?: {
    autoplay?: boolean;
    autoplaySpeed?: number;
    infinite?: boolean;
    showDots?: boolean;
    showArrows?: boolean;
    slidesToShow?: number;
    slidesToScroll?: number;
    centerMode?: boolean;
  };
  
  /** Masonry configuration */
  masonry?: {
    columnWidth?: number;
    gutter?: number;
    fitWidth?: boolean;
    horizontalOrder?: boolean;
  };
  
  /** Performance optimization */
  optimization?: {
    lazyLoad?: boolean;
    preloadCount?: number;
    imageQuality?: 'low' | 'medium' | 'high';
    enableWebP?: boolean;
    enableAVIF?: boolean;
  };
  
  /** Analytics tracking */
  analytics?: {
    trackProjectView?: boolean;
    trackImageView?: boolean;
    trackFilterUsage?: boolean;
    trackSearchUsage?: boolean;
    trackLightboxUsage?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  itemClassName?: string;
  filterClassName?: string;
  modalClassName?: string;
  
  /** SEO optimization */
  seo?: {
    structuredData?: boolean;
    imageSchema?: boolean;
    portfolioSchema?: boolean;
  };
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** Accessibility options */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Portfolio variant configuration
 */
export interface PortfolioVariantConfig {
  container: string;
  layout: string;
  grid: string;
  item: string;
  filter: string;
}

/**
 * Portfolio style configuration
 */
export interface PortfolioStyleConfig {
  container: string;
  item: string;
  image: string;
  title: string;
  description: string;
  category: string;
  tags: string;
  overlay: string;
  button: string;
}

/**
 * Portfolio theme configuration
 */
export interface PortfolioThemeConfig {
  container: string;
  background: string;
  text: string;
  accent: string;
  border: string;
  overlay: string;
}

/**
 * Complete portfolio variants configuration
 */
export interface PortfolioVariants {
  layout: Record<PortfolioVariant, PortfolioVariantConfig>;
  style: Record<PortfolioStyle, PortfolioStyleConfig>;
  theme: Record<PortfolioTheme, PortfolioThemeConfig>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', any>;
}