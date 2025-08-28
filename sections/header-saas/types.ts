/**
 * @fileoverview TypeScript interfaces for Header SaaS component
 * Type definitions for professional SaaS platform header with dropdowns and multiple CTAs
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderSaasLogo {
  /** Logo text */
  text?: string;
  
  /** Logo tagline */
  tagline?: string;
  
  /** Logo icon/emoji */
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
  
  /** Logo type */
  type?: 'text' | 'icon' | 'image' | 'combined';
  
  /** Logo size */
  size?: 'small' | 'medium' | 'large';
}

/**
 * Navigation item interface
 */
export interface HeaderSaasNavItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url?: string;
  
  /** Is active */
  active?: boolean;
  
  /** Item description */
  description?: string;
  
  /** Item icon */
  icon?: string;
  
  /** Dropdown sections */
  sections?: HeaderSaasNavSection[];
  
  /** Simple dropdown items */
  dropdown?: HeaderSaasNavItem[];
  
  /** Featured content in dropdown */
  featured?: {
    title: string;
    description: string;
    image?: string;
    url?: string;
    cta?: string;
  };
}

/**
 * Navigation section for mega dropdown
 */
export interface HeaderSaasNavSection {
  /** Section title */
  title?: string;
  
  /** Section items */
  items: HeaderSaasNavItem[];
  
  /** Section column width */
  columnWidth?: '1/4' | '1/3' | '1/2' | '2/3' | 'full';
}

/**
 * CTA button interface
 */
export interface HeaderSaasCTA {
  /** Button text */
  text: string;
  
  /** Button URL */
  url: string;
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  
  /** Button size */
  size?: 'small' | 'medium' | 'large';
  
  /** Icon */
  icon?: string;
  
  /** Icon position */
  iconPosition?: 'left' | 'right';
  
  /** Show arrow */
  showArrow?: boolean;
}

/**
 * Auth section interface
 */
export interface HeaderSaasAuth {
  /** Show login */
  showLogin?: boolean;
  
  /** Login link */
  login?: {
    text: string;
    url: string;
    icon?: string;
  };
  
  /** Trial CTA */
  trial?: {
    text: string;
    url: string;
    variant?: 'primary' | 'secondary' | 'gradient';
    icon?: string;
  };
  
  /** Sales CTA */
  sales?: {
    text: string;
    url: string;
    variant?: 'outline' | 'ghost';
    icon?: string;
  };
}

/**
 * Notification/Status bar interface
 */
export interface HeaderSaasNotification {
  /** Notification text */
  text: string;
  
  /** Notification link */
  link?: {
    text: string;
    url: string;
  };
  
  /** Notification type */
  type?: 'info' | 'success' | 'warning' | 'new';
  
  /** Status indicator */
  status?: {
    text: string;
    type: 'operational' | 'degraded' | 'outage';
  };
  
  /** Dismissible */
  dismissible?: boolean;
}

/**
 * Header SaaS variant types
 */
export type HeaderSaasVariant = 
  | 'default'       // Default SaaS style
  | 'centered'      // Centered navigation
  | 'split'         // Split navigation
  | 'compact'       // Compact style
  | 'expanded';     // Expanded with mega menu

/**
 * Header SaaS style types
 */
export type HeaderSaasStyle = 
  | 'professional'  // Professional clean
  | 'modern'        // Modern design
  | 'minimal'       // Minimal style
  | 'gradient'      // Gradient accents
  | 'enterprise';   // Enterprise style

/**
 * Header SaaS theme types
 */
export type HeaderSaasTheme = 
  | 'light'         // Light theme
  | 'dark'          // Dark theme
  | 'purple'        // Purple accent (Cake style)
  | 'blue'          // Blue accent
  | 'auto';         // Auto theme

/**
 * Header SaaS component props
 */
export interface HeaderSaasProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: HeaderSaasLogo;
  
  /** Navigation items */
  navigation?: HeaderSaasNavItem[];
  
  /** Authentication section */
  auth?: HeaderSaasAuth;
  
  /** Primary CTAs */
  primaryCTAs?: HeaderSaasCTA[];
  
  /** Secondary CTAs */
  secondaryCTAs?: HeaderSaasCTA[];
  
  /** Notification/Status bar */
  notification?: HeaderSaasNotification;
  
  /** Layout variant */
  variant?: HeaderSaasVariant;
  
  /** Style variant */
  style?: HeaderSaasStyle;
  
  /** Theme variant */
  theme?: HeaderSaasTheme;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** Blur background */
  blurBackground?: boolean;
  
  /** Show shadow */
  showShadow?: boolean;
  
  /** Show border */
  showBorder?: boolean;
  
  /** Mega menu style */
  megaMenuStyle?: 'dropdown' | 'fullwidth' | 'compact';
  
  /** Mobile menu style */
  mobileMenuStyle?: 'slide' | 'overlay' | 'fullscreen';
  
  /** Container width */
  containerWidth?: 'full' | 'xl' | '2xl' | '7xl';
  
  /** Padding */
  padding?: {
    x?: 'tight' | 'normal' | 'loose';
    y?: 'tight' | 'normal' | 'loose';
  };
  
  /** Custom colors */
  colors?: {
    background?: string;
    text?: string;
    primary?: string;
    secondary?: string;
    accent?: string;
  };
  
  /** Show resources */
  showResources?: boolean;
  
  /** Show company info */
  showCompany?: boolean;
  
  /** Show search */
  showSearch?: boolean;
  
  /** Search configuration */
  search?: {
    placeholder?: string;
    hotkey?: string;
    results?: any[];
  };
  
  /** Analytics tracking */
  analytics?: {
    trackClicks?: boolean;
    trackDropdowns?: boolean;
    trackSearch?: boolean;
  };
  
  /** Performance */
  performance?: {
    lazyLoadImages?: boolean;
    prefetchDropdowns?: boolean;
  };
}