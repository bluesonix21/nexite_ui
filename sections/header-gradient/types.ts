/**
 * @fileoverview TypeScript interfaces for Header Gradient component
 * Type definitions for gradient and color transition header design
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderGradientLogo {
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
  
  /** Logo gradient */
  gradient?: boolean;
  
  /** Logo animation */
  animation?: 'shimmer' | 'glow' | 'pulse' | 'none';
}

/**
 * Navigation item interface
 */
export interface HeaderGradientNavItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url?: string;
  
  /** Item icon */
  icon?: string;
  
  /** Is active */
  active?: boolean;
  
  /** Has gradient */
  gradient?: boolean;
  
  /** Badge */
  badge?: {
    text: string;
    gradient?: boolean;
    animated?: boolean;
  };
  
  /** Submenu items */
  submenu?: {
    label: string;
    url: string;
    icon?: string;
    description?: string;
    highlight?: boolean;
  }[];
  
  /** Hover effect */
  hoverEffect?: 'gradient' | 'glow' | 'shift' | 'underline';
}

/**
 * CTA configuration
 */
export interface HeaderGradientCTA {
  /** CTA text */
  text: string;
  
  /** CTA URL */
  url: string;
  
  /** CTA style */
  style?: 'gradient' | 'outline' | 'solid' | 'animated' | 'holographic';
  
  /** Gradient colors */
  gradient?: {
    from: string;
    via?: string;
    to: string;
    angle?: number;
  };
  
  /** Icon */
  icon?: string;
  
  /** Animation */
  animation?: 'shimmer' | 'pulse' | 'flow' | 'none';
}

/**
 * Gradient configuration
 */
export interface HeaderGradientConfig {
  /** Background gradient */
  background?: {
    enabled: boolean;
    colors: string[];
    angle?: number;
    animated?: boolean;
    speed?: 'slow' | 'medium' | 'fast';
  };
  
  /** Text gradient */
  text?: {
    enabled: boolean;
    colors: string[];
    angle?: number;
  };
  
  /** Border gradient */
  border?: {
    enabled: boolean;
    colors: string[];
    width?: number;
  };
  
  /** Mesh gradient */
  mesh?: {
    enabled: boolean;
    intensity?: number;
    colors?: string[];
  };
}

/**
 * Color scheme configuration
 */
export interface HeaderGradientColorScheme {
  /** Primary colors */
  primary: string[];
  
  /** Secondary colors */
  secondary?: string[];
  
  /** Accent colors */
  accent?: string[];
  
  /** Dark mode colors */
  dark?: {
    primary: string[];
    secondary?: string[];
  };
}

/**
 * Header Gradient variant types
 */
export type HeaderGradientVariant = 
  | 'default'      // Default gradient
  | 'vibrant'      // Vibrant colors
  | 'subtle'       // Subtle gradients
  | 'mesh'         // Mesh gradient
  | 'animated';    // Animated gradient

/**
 * Header Gradient style types
 */
export type HeaderGradientStyle = 
  | 'linear'       // Linear gradient
  | 'radial'       // Radial gradient
  | 'conic'        // Conic gradient
  | 'mesh'         // Mesh gradient
  | 'aurora';      // Aurora effect

/**
 * Header Gradient theme types
 */
export type HeaderGradientTheme = 
  | 'sunset'       // Sunset colors
  | 'ocean'        // Ocean blues
  | 'forest'       // Forest greens
  | 'cosmic'       // Cosmic purples
  | 'custom';      // Custom colors

/**
 * Header Gradient component props
 */
export interface HeaderGradientProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: HeaderGradientLogo;
  
  /** Navigation items */
  navigation?: HeaderGradientNavItem[];
  
  /** CTA button */
  cta?: HeaderGradientCTA;
  
  /** Secondary CTA */
  secondaryCTA?: {
    text: string;
    url: string;
    style?: 'outline' | 'text';
  };
  
  /** Gradient configuration */
  gradient?: HeaderGradientConfig;
  
  /** Color scheme */
  colorScheme?: HeaderGradientColorScheme;
  
  /** Layout variant */
  variant?: HeaderGradientVariant;
  
  /** Style variant */
  style?: HeaderGradientStyle;
  
  /** Theme variant */
  theme?: HeaderGradientTheme;
  
  /** Fixed header */
  fixed?: boolean;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** Transparent background */
  transparent?: boolean;
  
  /** Blur background */
  blurBackground?: boolean;
  
  /** Show border */
  showBorder?: boolean;
  
  /** Container width */
  containerWidth?: 'full' | 'xl' | '2xl' | '7xl';
  
  /** Padding */
  padding?: 'tight' | 'normal' | 'spacious';
  
  /** Typography */
  typography?: {
    font?: 'sans' | 'serif' | 'mono' | 'display';
    size?: 'small' | 'medium' | 'large';
    weight?: 'light' | 'normal' | 'medium' | 'bold';
  };
  
  /** Effects */
  effects?: {
    parallax?: boolean;
    noise?: boolean;
    blur?: boolean;
    glow?: boolean;
    particles?: boolean;
  };
  
  /** Actions */
  actions?: {
    search?: {
      enabled: boolean;
      placeholder?: string;
      gradient?: boolean;
    };
    theme?: {
      enabled: boolean;
      gradient?: boolean;
    };
    language?: {
      enabled: boolean;
      current: string;
      options: {
        code: string;
        label: string;
      }[];
    };
  };
  
  /** Announcement */
  announcement?: {
    enabled: boolean;
    text: string;
    gradient?: boolean;
    link?: {
      text: string;
      url: string;
    };
  };
  
  /** Mobile menu */
  mobileMenu?: {
    style?: 'slide' | 'fullscreen' | 'overlay';
    gradient?: boolean;
  };
  
  /** Animations */
  animations?: {
    enabled?: boolean;
    entrance?: 'fade' | 'slide' | 'scale' | 'blur';
    hover?: 'smooth' | 'energetic' | 'none';
    gradient?: 'flow' | 'shift' | 'pulse' | 'none';
  };
  
  /** Accessibility */
  accessibility?: {
    reduceMotion?: boolean;
    highContrast?: boolean;
    focusIndicators?: boolean;
  };
  
  /** Analytics */
  analytics?: {
    trackClicks?: boolean;
    trackHover?: boolean;
    trackScroll?: boolean;
  };
}