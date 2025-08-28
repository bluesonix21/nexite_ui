/**
 * @fileoverview TypeScript interfaces for Header Elegant component
 * Type definitions for elegant and sophisticated header design
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderElegantLogo {
  /** Logo text */
  text?: string;
  
  /** Logo subtitle */
  subtitle?: string;
  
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
  
  /** Logo style */
  style?: 'serif' | 'script' | 'modern' | 'classic' | 'minimal';
  
  /** Logo animation */
  animation?: 'fade' | 'slide' | 'reveal' | 'none';
}

/**
 * Navigation item interface
 */
export interface HeaderElegantNavItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url?: string;
  
  /** Is active */
  active?: boolean;
  
  /** Submenu items */
  submenu?: {
    label: string;
    url: string;
    description?: string;
    image?: string;
    featured?: boolean;
  }[];
  
  /** Mega menu configuration */
  megaMenu?: {
    columns: {
      title?: string;
      items: {
        label: string;
        url: string;
        description?: string;
        icon?: string;
        isNew?: boolean;
      }[];
    }[];
    featured?: {
      title: string;
      description: string;
      image: string;
      url: string;
      buttonText?: string;
    };
  };
  
  /** Hover effect */
  hoverEffect?: 'underline' | 'fade' | 'reveal' | 'elegant';
}

/**
 * CTA configuration
 */
export interface HeaderElegantCTA {
  /** CTA text */
  text: string;
  
  /** CTA URL */
  url: string;
  
  /** CTA style */
  style?: 'elegant' | 'luxury' | 'minimal' | 'outlined' | 'gold';
  
  /** Icon */
  icon?: string;
  
  /** Animation */
  animation?: 'shimmer' | 'glow' | 'none';
}

/**
 * Announcement bar configuration
 */
export interface HeaderElegantAnnouncement {
  /** Enable announcement bar */
  enabled?: boolean;
  
  /** Announcement text */
  text?: string;
  
  /** Link */
  link?: {
    text: string;
    url: string;
  };
  
  /** Style */
  style?: 'elegant' | 'luxury' | 'minimal';
  
  /** Dismissible */
  dismissible?: boolean;
}

/**
 * Header Elegant variant types
 */
export type HeaderElegantVariant = 
  | 'default'      // Default elegant
  | 'luxury'       // Luxury brand
  | 'fashion'      // Fashion house
  | 'jewelry'      // Jewelry store
  | 'hotel';       // Hotel/hospitality

/**
 * Header Elegant style types
 */
export type HeaderElegantStyle = 
  | 'classic'      // Classic elegance
  | 'modern'       // Modern elegant
  | 'luxury'       // Luxury style
  | 'minimal'      // Minimal elegant
  | 'opulent';     // Opulent/rich

/**
 * Header Elegant theme types
 */
export type HeaderElegantTheme = 
  | 'light'        // Light theme
  | 'dark'         // Dark theme
  | 'cream'        // Cream/beige
  | 'gold'         // Gold accents
  | 'custom';      // Custom theme

/**
 * Header Elegant component props
 */
export interface HeaderElegantProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: HeaderElegantLogo;
  
  /** Navigation items */
  navigation?: HeaderElegantNavItem[];
  
  /** CTA button */
  cta?: HeaderElegantCTA;
  
  /** Secondary CTA */
  secondaryCTA?: {
    text: string;
    url: string;
    style?: 'text' | 'outlined';
  };
  
  /** Announcement bar */
  announcement?: HeaderElegantAnnouncement;
  
  /** Layout variant */
  variant?: HeaderElegantVariant;
  
  /** Style variant */
  style?: HeaderElegantStyle;
  
  /** Theme variant */
  theme?: HeaderElegantTheme;
  
  /** Fixed header */
  fixed?: boolean;
  
  /** Transparent header */
  transparent?: boolean;
  
  /** Blur background */
  blurBackground?: boolean;
  
  /** Show border */
  showBorder?: boolean;
  
  /** Border style */
  borderStyle?: 'solid' | 'double' | 'elegant';
  
  /** Container width */
  containerWidth?: 'full' | 'xl' | '2xl' | '7xl';
  
  /** Padding */
  padding?: 'tight' | 'normal' | 'spacious' | 'luxury';
  
  /** Typography */
  typography?: {
    font?: 'serif' | 'sans' | 'script' | 'display';
    letterSpacing?: 'normal' | 'wide' | 'wider' | 'widest';
    weight?: 'light' | 'normal' | 'medium' | 'semibold';
    transform?: 'none' | 'uppercase' | 'capitalize';
  };
  
  /** Accent elements */
  accents?: {
    decorativeLine?: boolean;
    goldAccents?: boolean;
    ornaments?: boolean;
    patterns?: boolean;
  };
  
  /** Actions */
  actions?: {
    search?: {
      enabled: boolean;
      placeholder?: string;
      style?: 'elegant' | 'minimal';
    };
    account?: {
      enabled: boolean;
      icon?: string;
      dropdown?: boolean;
    };
    wishlist?: {
      enabled: boolean;
      count?: number;
      icon?: string;
    };
    cart?: {
      enabled: boolean;
      count?: number;
      icon?: string;
      style?: 'elegant' | 'minimal';
    };
    language?: {
      enabled: boolean;
      current: string;
      options: {
        code: string;
        label: string;
        flag?: string;
      }[];
    };
    currency?: {
      enabled: boolean;
      current: string;
      options: {
        code: string;
        symbol: string;
        label: string;
      }[];
    };
  };
  
  /** Social links */
  social?: {
    enabled: boolean;
    position?: 'top' | 'bottom' | 'none';
    links?: {
      platform: string;
      url: string;
      icon?: string;
    }[];
  };
  
  /** Contact info */
  contact?: {
    phone?: string;
    email?: string;
    showInHeader?: boolean;
    style?: 'elegant' | 'minimal';
  };
  
  /** Mobile menu */
  mobileMenu?: {
    style?: 'slide' | 'fullscreen' | 'elegant';
    animation?: 'slide' | 'fade' | 'reveal';
  };
  
  /** Animations */
  animations?: {
    enabled?: boolean;
    entrance?: 'fade' | 'slide' | 'reveal';
    hover?: 'elegant' | 'smooth' | 'none';
    scroll?: 'shrink' | 'hide' | 'none';
  };
  
  /** Accessibility */
  accessibility?: {
    skipLink?: boolean;
    keyboardNav?: boolean;
    ariaLabels?: boolean;
  };
  
  /** Analytics */
  analytics?: {
    trackClicks?: boolean;
    trackSearch?: boolean;
    trackNavigation?: boolean;
  };
}