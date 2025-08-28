/**
 * @fileoverview TypeScript interfaces for Header Ecommerce component
 * Type definitions for e-commerce platform header with shopping features
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderEcommerceLogo {
  /** Logo text */
  text?: string;
  
  /** Logo image */
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  
  /** Logo URL */
  url?: string;
  
  /** Logo type */
  type?: 'text' | 'image' | 'combined';
  
  /** Logo badge (e.g., "SALE", "NEW") */
  badge?: {
    text: string;
    color?: 'red' | 'green' | 'blue' | 'purple' | 'orange';
  };
}

/**
 * Category menu item
 */
export interface HeaderEcommerceCategory {
  /** Category label */
  label: string;
  
  /** Category URL */
  url?: string;
  
  /** Category icon */
  icon?: string;
  
  /** Category image */
  image?: string;
  
  /** Is featured category */
  featured?: boolean;
  
  /** Is sale category */
  sale?: boolean;
  
  /** Subcategories */
  subcategories?: {
    title?: string;
    items: {
      label: string;
      url: string;
      count?: number;
      image?: string;
      badge?: string;
    }[];
  }[];
  
  /** Featured products in menu */
  featuredProducts?: {
    title: string;
    image: string;
    price: string;
    originalPrice?: string;
    badge?: string;
    url: string;
  }[];
}

/**
 * Search configuration
 */
export interface HeaderEcommerceSearch {
  /** Search placeholder */
  placeholder?: string;
  
  /** Show categories dropdown */
  showCategories?: boolean;
  
  /** Categories for search */
  categories?: {
    label: string;
    value: string;
  }[];
  
  /** Show suggestions */
  showSuggestions?: boolean;
  
  /** Popular searches */
  popularSearches?: string[];
  
  /** Recent searches */
  recentSearches?: string[];
  
  /** Search button text */
  buttonText?: string;
  
  /** Voice search enabled */
  voiceSearch?: boolean;
  
  /** Image search enabled */
  imageSearch?: boolean;
}

/**
 * Shopping cart configuration
 */
export interface HeaderEcommerceCart {
  /** Cart items count */
  count?: number;
  
  /** Cart total */
  total?: string;
  
  /** Cart URL */
  url?: string;
  
  /** Show preview on hover */
  showPreview?: boolean;
  
  /** Preview items */
  previewItems?: {
    id: string;
    name: string;
    price: string;
    quantity: number;
    image?: string;
  }[];
  
  /** Empty cart message */
  emptyMessage?: string;
  
  /** Checkout button text */
  checkoutText?: string;
  
  /** View cart text */
  viewCartText?: string;
}

/**
 * User account configuration
 */
export interface HeaderEcommerceAccount {
  /** Is logged in */
  isLoggedIn?: boolean;
  
  /** User name */
  userName?: string;
  
  /** User avatar */
  avatar?: string;
  
  /** Login URL */
  loginUrl?: string;
  
  /** Register URL */
  registerUrl?: string;
  
  /** Account menu items */
  menuItems?: {
    label: string;
    url: string;
    icon?: string;
    badge?: string | number;
  }[];
  
  /** Show wishlist */
  showWishlist?: boolean;
  
  /** Wishlist count */
  wishlistCount?: number;
  
  /** Show orders */
  showOrders?: boolean;
}

/**
 * Promotional banner
 */
export interface HeaderEcommercePromo {
  /** Promo text */
  text: string;
  
  /** Promo link */
  link?: {
    text: string;
    url: string;
  };
  
  /** Promo code */
  code?: string;
  
  /** Promo type */
  type?: 'sale' | 'shipping' | 'discount' | 'announcement';
  
  /** Dismissible */
  dismissible?: boolean;
  
  /** Countdown timer */
  countdown?: {
    endTime: string;
    text?: string;
  };
}

/**
 * Quick links
 */
export interface HeaderEcommerceQuickLink {
  /** Link label */
  label: string;
  
  /** Link URL */
  url: string;
  
  /** Link icon */
  icon?: string;
  
  /** Link badge */
  badge?: string;
  
  /** Highlight link */
  highlight?: boolean;
}

/**
 * Header Ecommerce variant types
 */
export type HeaderEcommerceVariant = 
  | 'default'       // Default e-commerce style
  | 'minimal'       // Minimal clean style
  | 'mega'          // With mega menu
  | 'centered'      // Centered search
  | 'stacked';      // Stacked layout

/**
 * Header Ecommerce style types
 */
export type HeaderEcommerceStyle = 
  | 'modern'        // Modern design
  | 'classic'       // Classic e-commerce
  | 'luxury'        // Luxury brand
  | 'playful'       // Playful colorful
  | 'minimal';      // Minimal clean

/**
 * Header Ecommerce theme types
 */
export type HeaderEcommerceTheme = 
  | 'light'         // Light theme
  | 'dark'          // Dark theme
  | 'brand'         // Brand colors
  | 'seasonal'      // Seasonal theme
  | 'auto';         // Auto theme

/**
 * Header Ecommerce component props
 */
export interface HeaderEcommerceProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: HeaderEcommerceLogo;
  
  /** Category navigation */
  categories?: HeaderEcommerceCategory[];
  
  /** Search configuration */
  search?: HeaderEcommerceSearch;
  
  /** Shopping cart */
  cart?: HeaderEcommerceCart;
  
  /** User account */
  account?: HeaderEcommerceAccount;
  
  /** Promotional banner */
  promo?: HeaderEcommercePromo;
  
  /** Quick links */
  quickLinks?: HeaderEcommerceQuickLink[];
  
  /** Top bar items */
  topBar?: {
    left?: string[];
    right?: string[];
    center?: string;
  };
  
  /** Layout variant */
  variant?: HeaderEcommerceVariant;
  
  /** Style variant */
  style?: HeaderEcommerceStyle;
  
  /** Theme variant */
  theme?: HeaderEcommerceTheme;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** Sticky offset */
  stickyOffset?: number;
  
  /** Show mega menu */
  showMegaMenu?: boolean;
  
  /** Show departments */
  showDepartments?: boolean;
  
  /** Department button text */
  departmentsText?: string;
  
  /** Show offers */
  showOffers?: boolean;
  
  /** Offers link */
  offersLink?: {
    text: string;
    url: string;
    badge?: string;
  };
  
  /** Currency selector */
  currency?: {
    current: string;
    options: { code: string; symbol: string; }[];
  };
  
  /** Language selector */
  language?: {
    current: string;
    options: { code: string; label: string; flag?: string; }[];
  };
  
  /** Customer service */
  customerService?: {
    phone?: string;
    email?: string;
    chat?: boolean;
    hours?: string;
  };
  
  /** Social links */
  social?: {
    platform: string;
    url: string;
    icon?: string;
  }[];
  
  /** Mobile configuration */
  mobile?: {
    showSearch?: boolean;
    showCategories?: boolean;
    menuStyle?: 'slide' | 'fullscreen' | 'accordion';
  };
  
  /** Analytics tracking */
  analytics?: {
    trackSearch?: boolean;
    trackCart?: boolean;
    trackCategories?: boolean;
  };
}