/**
 * @fileoverview TypeScript interfaces for Header Marketplace component
 * Type definitions for marketplace and platform header design
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Marketplace logo/brand configuration interface
 */
export interface HeaderMarketplaceLogo {
  /** Platform name */
  text?: string;
  
  /** Logo icon */
  icon?: string;
  
  /** Logo image */
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  
  /** Logo URL */
  url?: string;
  
  /** Show badge */
  badge?: {
    text: string;
    color?: string;
  };
}

/**
 * Category/Department interface
 */
export interface HeaderMarketplaceCategory {
  /** Category name */
  name: string;
  
  /** Category URL */
  url: string;
  
  /** Category icon */
  icon?: string;
  
  /** Category image */
  image?: string;
  
  /** Item count */
  count?: number;
  
  /** Subcategories */
  subcategories?: {
    name: string;
    url: string;
    count?: number;
    trending?: boolean;
  }[];
  
  /** Featured status */
  featured?: boolean;
  
  /** Hot/New badge */
  badge?: string;
}

/**
 * Search configuration interface
 */
export interface HeaderMarketplaceSearch {
  /** Enable search */
  enabled?: boolean;
  
  /** Search placeholder */
  placeholder?: string;
  
  /** Category filter */
  categoryFilter?: boolean;
  
  /** Search suggestions */
  suggestions?: {
    trending?: string[];
    recent?: string[];
    categories?: string[];
  };
  
  /** Advanced filters */
  filters?: {
    price?: boolean;
    rating?: boolean;
    location?: boolean;
    condition?: boolean;
  };
}

/**
 * User account interface
 */
export interface HeaderMarketplaceUser {
  /** User mode */
  mode?: 'buyer' | 'seller' | 'both';
  
  /** Login/Signup */
  auth?: {
    loginText?: string;
    signupText?: string;
    loginUrl?: string;
    signupUrl?: string;
  };
  
  /** User menu */
  menu?: {
    profile?: boolean;
    orders?: boolean;
    wishlist?: boolean;
    messages?: boolean;
    settings?: boolean;
    help?: boolean;
  };
  
  /** Seller dashboard */
  sellerDashboard?: {
    enabled?: boolean;
    url?: string;
    stats?: {
      sales?: number;
      revenue?: string;
      rating?: number;
    };
  };
}

/**
 * Shopping cart interface
 */
export interface HeaderMarketplaceCart {
  /** Enable cart */
  enabled?: boolean;
  
  /** Cart items count */
  count?: number;
  
  /** Cart total */
  total?: string;
  
  /** Mini cart preview */
  preview?: {
    enabled?: boolean;
    items?: {
      id: string;
      name: string;
      price: string;
      quantity: number;
      image?: string;
    }[];
  };
  
  /** Cart URL */
  url?: string;
}

/**
 * Platform stats interface
 */
export interface HeaderMarketplaceStats {
  /** Enable stats display */
  enabled?: boolean;
  
  /** Stats items */
  items?: {
    label: string;
    value: string;
    icon?: string;
    trend?: 'up' | 'down';
  }[];
}

/**
 * Header Marketplace variant types
 */
export type HeaderMarketplaceVariant = 
  | 'ecommerce'    // E-commerce platform
  | 'services'     // Service marketplace
  | 'digital'      // Digital goods
  | 'community'    // Community marketplace
  | 'enterprise';  // B2B marketplace

/**
 * Header Marketplace style types
 */
export type HeaderMarketplaceStyle = 
  | 'modern'       // Modern clean
  | 'classic'      // Classic marketplace
  | 'minimal'      // Minimal design
  | 'vibrant'      // Colorful and vibrant
  | 'professional';// Professional B2B

/**
 * Header Marketplace component props
 */
export interface HeaderMarketplaceProps extends BaseComponentProps {
  /** Logo configuration */
  logo: HeaderMarketplaceLogo;
  
  /** Categories/Departments */
  categories?: HeaderMarketplaceCategory[];
  
  /** Navigation links */
  navigation?: {
    label: string;
    url: string;
    icon?: string;
    badge?: string;
    highlight?: boolean;
  }[];
  
  /** Search configuration */
  search?: HeaderMarketplaceSearch;
  
  /** User account */
  user?: HeaderMarketplaceUser;
  
  /** Shopping cart */
  cart?: HeaderMarketplaceCart;
  
  /** Platform stats */
  stats?: HeaderMarketplaceStats;
  
  /** Notifications */
  notifications?: {
    enabled?: boolean;
    count?: number;
    items?: {
      id: string;
      title: string;
      message?: string;
      type?: 'order' | 'message' | 'alert' | 'promotion';
      time?: string;
      read?: boolean;
    }[];
  };
  
  /** Messages/Chat */
  messages?: {
    enabled?: boolean;
    count?: number;
    url?: string;
  };
  
  /** Wishlist/Favorites */
  wishlist?: {
    enabled?: boolean;
    count?: number;
    url?: string;
  };
  
  /** Compare items */
  compare?: {
    enabled?: boolean;
    count?: number;
    maxItems?: number;
    url?: string;
  };
  
  /** Seller tools */
  sellerTools?: {
    enabled?: boolean;
    listItem?: {
      text: string;
      url: string;
    };
    dashboard?: {
      text: string;
      url: string;
    };
    analytics?: {
      text: string;
      url: string;
    };
  };
  
  /** Location selector */
  location?: {
    enabled?: boolean;
    current?: string;
    options?: {
      name: string;
      code: string;
    }[];
  };
  
  /** Currency selector */
  currency?: {
    enabled?: boolean;
    current?: string;
    options?: {
      code: string;
      symbol: string;
      name: string;
    }[];
  };
  
  /** Language selector */
  language?: {
    enabled?: boolean;
    current?: string;
    options?: {
      code: string;
      label: string;
      flag?: string;
    }[];
  };
  
  /** Promotional banner */
  promotion?: {
    enabled?: boolean;
    text?: string;
    link?: {
      text: string;
      url: string;
    };
    dismissible?: boolean;
    color?: string;
  };
  
  /** Trust badges */
  trustBadges?: {
    enabled?: boolean;
    items?: {
      name: string;
      icon?: string;
      tooltip?: string;
    }[];
  };
  
  /** Help/Support */
  help?: {
    enabled?: boolean;
    items?: {
      label: string;
      url: string;
      icon?: string;
    }[];
    contact?: {
      phone?: string;
      email?: string;
      chat?: boolean;
    };
  };
  
  /** Layout variant */
  variant?: HeaderMarketplaceVariant;
  
  /** Style variant */
  style?: HeaderMarketplaceStyle;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** Mega menu for categories */
  megaMenu?: boolean;
  
  /** Show top bar */
  showTopBar?: boolean;
  
  /** Show category bar */
  showCategoryBar?: boolean;
  
  /** Mobile menu style */
  mobileMenu?: 'slide' | 'bottom' | 'fullscreen';
  
  /** Quick links */
  quickLinks?: {
    label: string;
    url: string;
    icon?: string;
  }[];
  
  /** Featured deals */
  featuredDeals?: {
    enabled?: boolean;
    items?: {
      title: string;
      discount: string;
      url: string;
      endTime?: string;
    }[];
  };
}