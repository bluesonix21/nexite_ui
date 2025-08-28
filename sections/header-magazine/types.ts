/**
 * @fileoverview TypeScript interfaces for Header Magazine component
 * Type definitions for magazine and blog header design
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Magazine logo/brand configuration interface
 */
export interface HeaderMagazineLogo {
  /** Magazine name */
  text: string;
  
  /** Magazine tagline */
  tagline?: string;
  
  /** Logo image */
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  
  /** Logo URL */
  url?: string;
  
  /** Logo style */
  style?: 'text' | 'image' | 'combined';
}

/**
 * Magazine category interface
 */
export interface HeaderMagazineCategory {
  /** Category name */
  name: string;
  
  /** Category URL */
  url: string;
  
  /** Category description */
  description?: string;
  
  /** Featured status */
  featured?: boolean;
  
  /** Article count */
  count?: number;
  
  /** Icon */
  icon?: string;
  
  /** Color */
  color?: string;
  
  /** Subcategories */
  subcategories?: {
    name: string;
    url: string;
    count?: number;
  }[];
}

/**
 * Trending/Latest article interface
 */
export interface HeaderMagazineArticle {
  /** Article title */
  title: string;
  
  /** Article URL */
  url: string;
  
  /** Article category */
  category?: string;
  
  /** Author name */
  author?: string;
  
  /** Publish date */
  date?: string;
  
  /** Reading time */
  readTime?: string;
  
  /** Thumbnail */
  thumbnail?: string;
  
  /** Views count */
  views?: number;
  
  /** Is trending */
  trending?: boolean;
  
  /** Is featured */
  featured?: boolean;
}

/**
 * Social media link interface
 */
export interface HeaderMagazineSocial {
  /** Platform name */
  platform: string;
  
  /** Profile URL */
  url: string;
  
  /** Icon */
  icon?: string;
  
  /** Followers count */
  followers?: string;
}

/**
 * Newsletter subscription interface
 */
export interface HeaderMagazineNewsletter {
  /** Enable newsletter */
  enabled?: boolean;
  
  /** Newsletter title */
  title?: string;
  
  /** Newsletter description */
  description?: string;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Button text */
  buttonText?: string;
  
  /** Subscriber count */
  subscriberCount?: string;
  
  /** Success message */
  successMessage?: string;
}

/**
 * Header Magazine variant types
 */
export type HeaderMagazineVariant = 
  | 'classic'       // Classic magazine layout
  | 'modern'        // Modern blog style
  | 'newspaper'     // Newspaper style
  | 'minimal'       // Minimal magazine
  | 'editorial';    // Editorial style

/**
 * Header Magazine style types
 */
export type HeaderMagazineStyle = 
  | 'light'         // Light theme
  | 'dark'          // Dark theme
  | 'sepia'         // Sepia/vintage
  | 'contrast'      // High contrast
  | 'colorful';     // Colorful design

/**
 * Header Magazine component props
 */
export interface HeaderMagazineProps extends BaseComponentProps {
  /** Logo configuration */
  logo: HeaderMagazineLogo;
  
  /** Categories/Topics */
  categories?: HeaderMagazineCategory[];
  
  /** Navigation links */
  navigation?: {
    label: string;
    url: string;
    badge?: string;
  }[];
  
  /** Search configuration */
  search?: {
    enabled?: boolean;
    placeholder?: string;
    popular?: string[];
    suggestions?: boolean;
  };
  
  /** Trending articles */
  trending?: {
    enabled?: boolean;
    title?: string;
    articles: HeaderMagazineArticle[];
  };
  
  /** Latest articles */
  latest?: {
    enabled?: boolean;
    title?: string;
    articles: HeaderMagazineArticle[];
  };
  
  /** Social media links */
  social?: HeaderMagazineSocial[];
  
  /** Newsletter subscription */
  newsletter?: HeaderMagazineNewsletter;
  
  /** Weather widget */
  weather?: {
    enabled?: boolean;
    location?: string;
    temperature?: string;
    condition?: string;
    icon?: string;
  };
  
  /** Date display */
  dateDisplay?: {
    enabled?: boolean;
    format?: 'short' | 'long' | 'custom';
    customFormat?: string;
  };
  
  /** Breaking news ticker */
  breakingNews?: {
    enabled?: boolean;
    label?: string;
    items: {
      text: string;
      url?: string;
      time?: string;
    }[];
  };
  
  /** Edition info */
  edition?: {
    enabled?: boolean;
    text?: string;
    volume?: string;
    issue?: string;
  };
  
  /** User account */
  userAccount?: {
    enabled?: boolean;
    loginText?: string;
    signupText?: string;
    profileUrl?: string;
    subscribeUrl?: string;
  };
  
  /** Language selector */
  language?: {
    enabled?: boolean;
    current: string;
    options: {
      code: string;
      label: string;
    }[];
  };
  
  /** Layout variant */
  variant?: HeaderMagazineVariant;
  
  /** Style variant */
  style?: HeaderMagazineStyle;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** Show top bar */
  showTopBar?: boolean;
  
  /** Show categories bar */
  showCategories?: boolean;
  
  /** Mega menu style */
  megaMenu?: boolean;
  
  /** Container width */
  containerWidth?: 'full' | 'boxed' | 'wide';
  
  /** Mobile menu style */
  mobileMenu?: 'slide' | 'dropdown' | 'fullscreen';
  
  /** Advertisement banner */
  advertisement?: {
    enabled?: boolean;
    position?: 'top' | 'between' | 'side';
    content?: string;
    url?: string;
  };
  
  /** Featured content */
  featuredContent?: {
    enabled?: boolean;
    type?: 'article' | 'video' | 'podcast' | 'gallery';
    title?: string;
    description?: string;
    url?: string;
    media?: string;
  };
}