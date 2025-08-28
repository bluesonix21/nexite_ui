/**
 * @fileoverview TypeScript interfaces for Header Modern component
 * Type definitions for modern, clean header with announcement bar and gradient CTAs
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderModernLogo {
  /** Logo text */
  text?: string;
  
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
}

/**
 * Navigation item interface
 */
export interface HeaderModernNavItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url: string;
  
  /** Is active */
  active?: boolean;
  
  /** Item badge */
  badge?: {
    text: string;
    variant?: 'new' | 'hot' | 'beta' | 'pro';
  };
  
  /** Dropdown items */
  dropdown?: HeaderModernNavItem[];
}

/**
 * Announcement bar interface
 */
export interface HeaderModernAnnouncement {
  /** Announcement text */
  text: string;
  
  /** Announcement link */
  link?: {
    text: string;
    url: string;
  };
  
  /** Badge text */
  badge?: string;
  
  /** Background style */
  backgroundStyle?: 'gradient' | 'solid' | 'pattern';
  
  /** Dismissible */
  dismissible?: boolean;
  
  /** Icon */
  icon?: string;
}

/**
 * CTA button interface
 */
export interface HeaderModernCTA {
  /** Button text */
  text: string;
  
  /** Button URL */
  url: string;
  
  /** Button variant */
  variant?: 'gradient' | 'solid' | 'outline' | 'ghost';
  
  /** Button size */
  size?: 'small' | 'medium' | 'large';
  
  /** Icon */
  icon?: string;
  
  /** Show shadow */
  shadow?: boolean;
}

/**
 * Auth links interface
 */
export interface HeaderModernAuth {
  /** Login link */
  login?: {
    text: string;
    url: string;
  };
  
  /** Sign up link */
  signup?: {
    text: string;
    url: string;
    variant?: 'gradient' | 'solid' | 'outline';
  };
}

/**
 * Header Modern variant types
 */
export type HeaderModernVariant = 
  | 'default'       // Default modern style
  | 'centered'      // Centered navigation
  | 'split'         // Split navigation
  | 'minimal'       // Minimal style
  | 'bold';         // Bold style

/**
 * Header Modern style types
 */
export type HeaderModernStyle = 
  | 'clean'         // Clean white
  | 'gradient'      // Gradient accents
  | 'glassmorphism' // Glass effect
  | 'shadow'        // With shadows
  | 'flat';         // Flat design

/**
 * Header Modern theme types
 */
export type HeaderModernTheme = 
  | 'light'         // Light theme
  | 'dark'          // Dark theme
  | 'auto';         // Auto theme

/**
 * Header Modern component props
 */
export interface HeaderModernProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: HeaderModernLogo;
  
  /** Announcement bar */
  announcement?: HeaderModernAnnouncement;
  
  /** Navigation items */
  navigation?: HeaderModernNavItem[];
  
  /** Call-to-action buttons */
  cta?: HeaderModernCTA;
  
  /** Authentication links */
  auth?: HeaderModernAuth;
  
  /** Layout variant */
  variant?: HeaderModernVariant;
  
  /** Style variant */
  style?: HeaderModernStyle;
  
  /** Theme variant */
  theme?: HeaderModernTheme;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** Transparent on top */
  transparentOnTop?: boolean;
  
  /** Hide on scroll */
  hideOnScroll?: boolean;
  
  /** Show border */
  showBorder?: boolean;
  
  /** Show shadow */
  showShadow?: boolean;
  
  /** Mobile menu style */
  mobileMenuStyle?: 'slide' | 'dropdown' | 'fullscreen';
  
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
    accent?: string;
    gradient?: {
      from: string;
      to: string;
    };
  };
  
  /** Analytics tracking */
  analytics?: {
    trackClicks?: boolean;
    trackAnnouncement?: boolean;
  };
}