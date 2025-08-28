/**
 * @fileoverview TypeScript interfaces for Header Transparent component
 * Type definitions for transparent and glassmorphism header design
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderTransparentLogo {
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
    light?: string; // Light version for dark backgrounds
    dark?: string;  // Dark version for light backgrounds
  };
  
  /** Logo URL */
  url?: string;
  
  /** Logo color mode */
  colorMode?: 'auto' | 'light' | 'dark' | 'adaptive';
  
  /** Logo visibility on scroll */
  hideOnScroll?: boolean;
}

/**
 * Navigation item interface
 */
export interface HeaderTransparentNavItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url?: string;
  
  /** Item icon */
  icon?: string;
  
  /** Is active */
  active?: boolean;
  
  /** Glow effect */
  glow?: boolean;
  
  /** Submenu items */
  submenu?: {
    label: string;
    url: string;
    icon?: string;
    description?: string;
  }[];
  
  /** Hover effect */
  hoverEffect?: 'glow' | 'blur' | 'fade' | 'underline';
}

/**
 * CTA configuration
 */
export interface HeaderTransparentCTA {
  /** CTA text */
  text: string;
  
  /** CTA URL */
  url: string;
  
  /** CTA style */
  style?: 'glass' | 'outline' | 'glow' | 'solid' | 'gradient';
  
  /** Icon */
  icon?: string;
  
  /** Blur background */
  blur?: boolean;
  
  /** Glow effect */
  glow?: boolean;
}

/**
 * Glassmorphism configuration
 */
export interface HeaderTransparentGlass {
  /** Enable glassmorphism */
  enabled?: boolean;
  
  /** Blur intensity */
  blur?: 'light' | 'medium' | 'heavy' | 'ultra';
  
  /** Background opacity */
  opacity?: number;
  
  /** Border */
  border?: boolean;
  
  /** Border color */
  borderColor?: string;
  
  /** Tint color */
  tint?: string;
  
  /** Saturation */
  saturation?: number;
}

/**
 * Scroll behavior configuration
 */
export interface HeaderTransparentScroll {
  /** Change on scroll */
  changeOnScroll?: boolean;
  
  /** Scroll threshold */
  threshold?: number;
  
  /** Background on scroll */
  backgroundOnScroll?: string;
  
  /** Blur on scroll */
  blurOnScroll?: boolean;
  
  /** Hide on scroll down */
  hideOnScrollDown?: boolean;
  
  /** Shrink on scroll */
  shrinkOnScroll?: boolean;
}

/**
 * Header Transparent variant types
 */
export type HeaderTransparentVariant = 
  | 'default'      // Default transparent
  | 'hero'         // Hero section
  | 'video'        // Video background
  | 'parallax'     // Parallax effect
  | 'fullscreen';  // Fullscreen header

/**
 * Header Transparent style types
 */
export type HeaderTransparentStyle = 
  | 'glass'        // Glassmorphism
  | 'frosted'      // Frosted glass
  | 'crystal'      // Crystal clear
  | 'blur'         // Blur only
  | 'clear';       // Clear transparent

/**
 * Header Transparent theme types
 */
export type HeaderTransparentTheme = 
  | 'auto'         // Auto detect
  | 'light'        // Light text
  | 'dark'         // Dark text
  | 'adaptive'     // Adaptive to background
  | 'custom';      // Custom theme

/**
 * Header Transparent component props
 */
export interface HeaderTransparentProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: HeaderTransparentLogo;
  
  /** Navigation items */
  navigation?: HeaderTransparentNavItem[];
  
  /** CTA button */
  cta?: HeaderTransparentCTA;
  
  /** Secondary CTA */
  secondaryCTA?: {
    text: string;
    url: string;
    style?: 'outline' | 'text';
  };
  
  /** Glassmorphism settings */
  glass?: HeaderTransparentGlass;
  
  /** Scroll behavior */
  scroll?: HeaderTransparentScroll;
  
  /** Layout variant */
  variant?: HeaderTransparentVariant;
  
  /** Style variant */
  style?: HeaderTransparentStyle;
  
  /** Theme variant */
  theme?: HeaderTransparentTheme;
  
  /** Fixed position */
  fixed?: boolean;
  
  /** Sticky position */
  sticky?: boolean;
  
  /** Full width */
  fullWidth?: boolean;
  
  /** Container width */
  containerWidth?: 'full' | 'xl' | '2xl' | '7xl';
  
  /** Padding */
  padding?: 'tight' | 'normal' | 'spacious';
  
  /** Typography */
  typography?: {
    font?: 'sans' | 'serif' | 'modern' | 'elegant';
    size?: 'small' | 'medium' | 'large';
    weight?: 'light' | 'normal' | 'medium' | 'bold';
    letterSpacing?: 'normal' | 'wide' | 'wider';
  };
  
  /** Background */
  background?: {
    type?: 'transparent' | 'gradient' | 'pattern' | 'mesh';
    gradient?: {
      from: string;
      to: string;
      opacity?: number;
    };
    pattern?: string;
    mesh?: boolean;
  };
  
  /** Effects */
  effects?: {
    parallax?: boolean;
    fadeIn?: boolean;
    floatingNav?: boolean;
    glowOnHover?: boolean;
    magneticButtons?: boolean;
  };
  
  /** Overlay */
  overlay?: {
    enabled?: boolean;
    color?: string;
    opacity?: number;
    gradient?: boolean;
  };
  
  /** Actions */
  actions?: {
    search?: {
      enabled: boolean;
      placeholder?: string;
      glass?: boolean;
    };
    menu?: {
      enabled: boolean;
      style?: 'hamburger' | 'dots' | 'text';
    };
    theme?: {
      enabled: boolean;
      auto?: boolean;
    };
  };
  
  /** Social links */
  social?: {
    enabled: boolean;
    links?: {
      platform: string;
      url: string;
      icon?: string;
    }[];
    position?: 'left' | 'right' | 'center';
  };
  
  /** Mobile menu */
  mobileMenu?: {
    style?: 'slide' | 'fullscreen' | 'overlay';
    glass?: boolean;
    blur?: boolean;
  };
  
  /** Animations */
  animations?: {
    enabled?: boolean;
    entrance?: 'fade' | 'slide' | 'blur' | 'scale';
    hover?: 'subtle' | 'smooth' | 'none';
    scroll?: 'fade' | 'blur' | 'none';
  };
  
  /** Accessibility */
  accessibility?: {
    highContrast?: boolean;
    focusIndicators?: boolean;
    skipLinks?: boolean;
  };
  
  /** Analytics */
  analytics?: {
    trackClicks?: boolean;
    trackScroll?: boolean;
    trackVisibility?: boolean;
  };
}