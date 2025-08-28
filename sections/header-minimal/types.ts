/**
 * @fileoverview TypeScript interfaces for Header Minimal component
 * Type definitions for clean minimalist header with essential elements
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderMinimalLogo {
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
  type?: 'text' | 'image' | 'wordmark';
  
  /** Logo size */
  size?: 'small' | 'medium' | 'large';
  
  /** Logo weight */
  weight?: 'light' | 'normal' | 'medium' | 'bold';
}

/**
 * Navigation item interface
 */
export interface HeaderMinimalNavItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url?: string;
  
  /** Is active */
  active?: boolean;
  
  /** Item style */
  style?: 'normal' | 'underline' | 'dot';
}

/**
 * CTA configuration
 */
export interface HeaderMinimalCTA {
  /** CTA text */
  text: string;
  
  /** CTA URL */
  url: string;
  
  /** CTA style */
  style?: 'text' | 'outline' | 'solid';
  
  /** CTA size */
  size?: 'small' | 'medium' | 'large';
}

/**
 * Header Minimal variant types
 */
export type HeaderMinimalVariant = 
  | 'default'       // Logo left, nav center, CTA right
  | 'centered'      // Everything centered
  | 'split'         // Logo left, nav right
  | 'inline'        // All inline
  | 'stacked';      // Logo top, nav bottom

/**
 * Header Minimal style types
 */
export type HeaderMinimalStyle = 
  | 'clean'         // Clean minimal
  | 'modern'        // Modern minimal
  | 'classic'       // Classic minimal
  | 'bold'          // Bold minimal
  | 'elegant';      // Elegant minimal

/**
 * Header Minimal theme types
 */
export type HeaderMinimalTheme = 
  | 'light'         // Light theme
  | 'dark'          // Dark theme
  | 'transparent'   // Transparent
  | 'monochrome'    // Black and white
  | 'auto';         // Auto theme

/**
 * Header Minimal component props
 */
export interface HeaderMinimalProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: HeaderMinimalLogo;
  
  /** Navigation items */
  navigation?: HeaderMinimalNavItem[];
  
  /** CTA button */
  cta?: HeaderMinimalCTA;
  
  /** Show hamburger menu on mobile */
  showMobileMenu?: boolean;
  
  /** Mobile menu style */
  mobileMenuStyle?: 'slide' | 'fade' | 'minimal';
  
  /** Layout variant */
  variant?: HeaderMinimalVariant;
  
  /** Style variant */
  style?: HeaderMinimalStyle;
  
  /** Theme variant */
  theme?: HeaderMinimalTheme;
  
  /** Fixed/Sticky header */
  fixed?: boolean;
  
  /** Transparent header */
  transparent?: boolean;
  
  /** Show border */
  showBorder?: boolean;
  
  /** Border style */
  borderStyle?: 'solid' | 'dashed' | 'dotted';
  
  /** Padding */
  padding?: 'tight' | 'normal' | 'loose' | 'none';
  
  /** Container width */
  containerWidth?: 'full' | 'xl' | '2xl' | '7xl';
  
  /** Typography */
  typography?: {
    logoFont?: string;
    navFont?: string;
    weight?: 'light' | 'normal' | 'medium' | 'bold';
    letterSpacing?: 'tight' | 'normal' | 'wide';
    textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  };
  
  /** Animation */
  animation?: {
    hover?: 'none' | 'underline' | 'fade' | 'scale';
    transition?: 'instant' | 'fast' | 'normal' | 'slow';
  };
  
  /** Alignment */
  alignment?: {
    logo?: 'left' | 'center' | 'right';
    nav?: 'left' | 'center' | 'right';
    cta?: 'left' | 'center' | 'right';
  };
  
  /** Spacing */
  spacing?: {
    navItems?: 'tight' | 'normal' | 'loose';
    sections?: 'tight' | 'normal' | 'loose';
  };
}