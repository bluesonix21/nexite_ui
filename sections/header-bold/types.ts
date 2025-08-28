/**
 * @fileoverview TypeScript interfaces for Header Bold component
 * Type definitions for bold and impactful header design
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderBoldLogo {
  /** Logo text */
  text?: string;
  
  /** Logo tagline */
  tagline?: string;
  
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
  
  /** Logo size */
  size?: 'small' | 'medium' | 'large' | 'huge';
  
  /** Logo style */
  style?: 'text' | 'badge' | 'stamp' | 'impact' | 'explosive';
  
  /** Logo animation */
  animation?: 'slam' | 'bounce' | 'shake' | 'pulse' | 'none';
}

/**
 * Navigation item interface
 */
export interface HeaderBoldNavItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url?: string;
  
  /** Item icon */
  icon?: string;
  
  /** Is active */
  active?: boolean;
  
  /** Is highlighted */
  highlighted?: boolean;
  
  /** Badge */
  badge?: {
    text: string;
    style?: 'hot' | 'new' | 'sale' | 'limited';
    animated?: boolean;
  };
  
  /** Submenu items */
  submenu?: {
    label: string;
    url: string;
    icon?: string;
    description?: string;
    featured?: boolean;
  }[];
  
  /** Hover effect */
  hoverEffect?: 'punch' | 'expand' | 'shake' | 'glow' | 'underline';
}

/**
 * CTA configuration
 */
export interface HeaderBoldCTA {
  /** CTA text */
  text: string;
  
  /** CTA URL */
  url: string;
  
  /** CTA style */
  style?: 'impact' | 'gradient' | 'neon' | 'solid' | 'explosive';
  
  /** CTA size */
  size?: 'normal' | 'large' | 'huge';
  
  /** Icon */
  icon?: string;
  
  /** Animation */
  animation?: 'pulse' | 'shake' | 'bounce' | 'glow';
  
  /** Arrow */
  arrow?: boolean;
  
  /** Urgency text */
  urgency?: string;
}

/**
 * Promo banner configuration
 */
export interface HeaderBoldPromo {
  /** Enable promo banner */
  enabled?: boolean;
  
  /** Promo text */
  text?: string;
  
  /** Highlight text */
  highlight?: string;
  
  /** CTA */
  cta?: {
    text: string;
    url: string;
  };
  
  /** Timer */
  timer?: {
    enabled: boolean;
    endDate?: string;
    text?: string;
  };
  
  /** Style */
  style?: 'gradient' | 'solid' | 'pattern';
  
  /** Animated */
  animated?: boolean;
}

/**
 * Header Bold variant types
 */
export type HeaderBoldVariant = 
  | 'default'      // Default bold
  | 'sports'       // Sports brand
  | 'gaming'       // Gaming style
  | 'fitness'      // Fitness/gym
  | 'action';      // Action-oriented

/**
 * Header Bold style types
 */
export type HeaderBoldStyle = 
  | 'impact'       // High impact
  | 'gradient'     // Bold gradients
  | 'neon'         // Neon bold
  | 'solid'        // Solid bold
  | 'explosive';   // Explosive style

/**
 * Header Bold theme types
 */
export type HeaderBoldTheme = 
  | 'dark'         // Dark theme
  | 'light'        // Light theme
  | 'vibrant'      // Vibrant colors
  | 'contrast'     // High contrast
  | 'custom';      // Custom theme

/**
 * Header Bold component props
 */
export interface HeaderBoldProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: HeaderBoldLogo;
  
  /** Navigation items */
  navigation?: HeaderBoldNavItem[];
  
  /** CTA button */
  cta?: HeaderBoldCTA;
  
  /** Secondary CTA */
  secondaryCTA?: {
    text: string;
    url: string;
    style?: 'outline' | 'text';
  };
  
  /** Promo banner */
  promo?: HeaderBoldPromo;
  
  /** Layout variant */
  variant?: HeaderBoldVariant;
  
  /** Style variant */
  style?: HeaderBoldStyle;
  
  /** Theme variant */
  theme?: HeaderBoldTheme;
  
  /** Fixed header */
  fixed?: boolean;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** Full width */
  fullWidth?: boolean;
  
  /** Show border */
  showBorder?: boolean;
  
  /** Border style */
  borderStyle?: 'solid' | 'thick' | 'gradient';
  
  /** Container width */
  containerWidth?: 'full' | 'xl' | '2xl' | '7xl';
  
  /** Padding */
  padding?: 'tight' | 'normal' | 'spacious';
  
  /** Typography */
  typography?: {
    font?: 'impact' | 'bold' | 'black' | 'sport';
    size?: 'normal' | 'large' | 'huge';
    transform?: 'none' | 'uppercase' | 'capitalize';
    weight?: 'bold' | 'black' | 'heavy';
  };
  
  /** Colors */
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
    gradient?: {
      from: string;
      to: string;
      angle?: number;
    };
  };
  
  /** Effects */
  effects?: {
    shadow?: boolean;
    glow?: boolean;
    gradient?: boolean;
    pattern?: boolean;
    particles?: boolean;
  };
  
  /** Actions */
  actions?: {
    search?: {
      enabled: boolean;
      placeholder?: string;
      style?: 'bold' | 'minimal';
    };
    cart?: {
      enabled: boolean;
      count?: number;
      style?: 'bold' | 'minimal';
    };
    menu?: {
      enabled: boolean;
      style?: 'hamburger' | 'dots' | 'bold';
    };
  };
  
  /** Social proof */
  socialProof?: {
    enabled: boolean;
    text?: string;
    count?: number;
    icon?: string;
  };
  
  /** Urgency elements */
  urgency?: {
    stock?: {
      enabled: boolean;
      count?: number;
      text?: string;
    };
    viewers?: {
      enabled: boolean;
      count?: number;
      text?: string;
    };
    sale?: {
      enabled: boolean;
      percentage?: number;
      text?: string;
    };
  };
  
  /** Mobile menu */
  mobileMenu?: {
    style?: 'slide' | 'fullscreen' | 'push';
    animation?: 'slide' | 'fade' | 'scale';
  };
  
  /** Animations */
  animations?: {
    enabled?: boolean;
    entrance?: 'slam' | 'slide' | 'fade' | 'bounce';
    hover?: 'aggressive' | 'smooth' | 'none';
    scroll?: 'shrink' | 'hide' | 'none';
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