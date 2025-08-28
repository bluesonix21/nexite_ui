/**
 * @fileoverview TypeScript interfaces for Header Corporate component
 * Type definitions for professional corporate header with business features
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderCorporateLogo {
  /** Logo text */
  text?: string;
  
  /** Logo tagline */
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
  
  /** Logo type */
  type?: 'text' | 'image' | 'combined';
  
  /** Show registered trademark */
  showTrademark?: boolean;
}

/**
 * Navigation item interface
 */
export interface HeaderCorporateNavItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url?: string;
  
  /** Is active */
  active?: boolean;
  
  /** Item description */
  description?: string;
  
  /** Mega menu sections */
  sections?: HeaderCorporateSection[];
  
  /** Simple dropdown items */
  dropdown?: HeaderCorporateDropdownItem[];
  
  /** Featured content */
  featured?: {
    title: string;
    description: string;
    image?: string;
    link?: {
      text: string;
      url: string;
    };
  };
}

/**
 * Mega menu section
 */
export interface HeaderCorporateSection {
  /** Section title */
  title: string;
  
  /** Section items */
  items: HeaderCorporateDropdownItem[];
  
  /** Section icon */
  icon?: string;
  
  /** Section highlight */
  highlight?: boolean;
}

/**
 * Dropdown item
 */
export interface HeaderCorporateDropdownItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url: string;
  
  /** Item description */
  description?: string;
  
  /** Item icon */
  icon?: string;
  
  /** Is new */
  isNew?: boolean;
  
  /** Is external link */
  external?: boolean;
}

/**
 * Top bar configuration
 */
export interface HeaderCorporateTopBar {
  /** Show top bar */
  show?: boolean;
  
  /** Contact info */
  contact?: {
    phone?: string;
    email?: string;
    hours?: string;
  };
  
  /** Quick links */
  quickLinks?: {
    label: string;
    url: string;
    icon?: string;
  }[];
  
  /** Stock ticker */
  stockTicker?: {
    symbol: string;
    exchange: string;
    price?: string;
    change?: string;
  };
  
  /** Language selector */
  languages?: {
    current: string;
    options: {
      code: string;
      label: string;
      flag?: string;
    }[];
  };
  
  /** Location selector */
  locations?: {
    current: string;
    options: {
      code: string;
      label: string;
      icon?: string;
    }[];
  };
}

/**
 * Utility navigation
 */
export interface HeaderCorporateUtility {
  /** Search */
  search?: {
    show: boolean;
    placeholder?: string;
    advanced?: boolean;
  };
  
  /** Login/Portal */
  portal?: {
    label: string;
    url: string;
    icon?: string;
  };
  
  /** Contact button */
  contact?: {
    label: string;
    url: string;
    style?: 'text' | 'outline' | 'solid';
  };
  
  /** Social links */
  social?: {
    platform: string;
    url: string;
    icon: string;
  }[];
}

/**
 * Header Corporate variant types
 */
export type HeaderCorporateVariant = 
  | 'default'       // Standard corporate
  | 'enterprise'    // Enterprise level
  | 'professional'  // Professional services
  | 'institutional' // Institutional
  | 'government';   // Government/Public

/**
 * Header Corporate style types
 */
export type HeaderCorporateStyle = 
  | 'traditional'   // Traditional corporate
  | 'modern'        // Modern corporate
  | 'conservative'  // Conservative style
  | 'progressive'   // Progressive style
  | 'formal';       // Formal style

/**
 * Header Corporate theme types
 */
export type HeaderCorporateTheme = 
  | 'light'         // Light theme
  | 'dark'          // Dark theme
  | 'blue'          // Corporate blue
  | 'gray'          // Professional gray
  | 'custom';       // Custom brand colors

/**
 * Header Corporate component props
 */
export interface HeaderCorporateProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: HeaderCorporateLogo;
  
  /** Main navigation */
  navigation?: HeaderCorporateNavItem[];
  
  /** Top bar configuration */
  topBar?: HeaderCorporateTopBar;
  
  /** Utility navigation */
  utility?: HeaderCorporateUtility;
  
  /** Layout variant */
  variant?: HeaderCorporateVariant;
  
  /** Style variant */
  style?: HeaderCorporateStyle;
  
  /** Theme variant */
  theme?: HeaderCorporateTheme;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** Sticky offset */
  stickyOffset?: number;
  
  /** Show mega menu */
  showMegaMenu?: boolean;
  
  /** Mega menu width */
  megaMenuWidth?: 'contained' | 'full';
  
  /** Show breadcrumbs */
  showBreadcrumbs?: boolean;
  
  /** Breadcrumbs */
  breadcrumbs?: {
    label: string;
    url?: string;
  }[];
  
  /** Investor relations link */
  investorRelations?: {
    label: string;
    url: string;
  };
  
  /** Careers link */
  careers?: {
    label: string;
    url: string;
    badge?: string;
  };
  
  /** CSR/Sustainability link */
  sustainability?: {
    label: string;
    url: string;
  };
  
  /** Press/Media link */
  pressRoom?: {
    label: string;
    url: string;
  };
  
  /** Container width */
  containerWidth?: 'full' | 'xl' | '2xl' | '7xl';
  
  /** Mobile menu style */
  mobileMenuStyle?: 'slide' | 'accordion' | 'fullscreen';
  
  /** Accessibility */
  accessibility?: {
    skipToContent?: boolean;
    highContrast?: boolean;
    fontSize?: boolean;
  };
  
  /** Analytics */
  analytics?: {
    trackNavigation?: boolean;
    trackSearch?: boolean;
    trackLanguage?: boolean;
  };
}