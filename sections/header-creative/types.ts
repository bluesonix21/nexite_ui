/**
 * @fileoverview TypeScript interfaces for Header Creative component
 * Type definitions for creative agency header with dynamic animations
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderCreativeLogo {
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
  type?: 'text' | 'icon' | 'image' | 'animated' | 'morphing';
  
  /** Logo animation */
  animation?: 'bounce' | 'rotate' | 'pulse' | 'morph' | 'glitch';
  
  /** Logo color mode */
  colorMode?: 'solid' | 'gradient' | 'rainbow' | 'animated';
}

/**
 * Navigation item interface
 */
export interface HeaderCreativeNavItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url?: string;
  
  /** Item emoji/icon */
  emoji?: string;
  
  /** Is active */
  active?: boolean;
  
  /** Item color */
  color?: string;
  
  /** Hover effect */
  hoverEffect?: 'underline' | 'background' | 'scale' | 'rotate' | 'shake';
  
  /** Badge */
  badge?: {
    text: string;
    color?: string;
    animated?: boolean;
  };
}

/**
 * CTA configuration
 */
export interface HeaderCreativeCTA {
  /** CTA text */
  text: string;
  
  /** CTA URL */
  url: string;
  
  /** CTA style */
  style?: 'gradient' | 'neon' | 'glass' | 'solid' | 'outline';
  
  /** CTA animation */
  animation?: 'pulse' | 'glow' | 'bounce' | 'shake' | 'morph';
  
  /** Icon */
  icon?: string;
  
  /** Particle effect */
  particles?: boolean;
}

/**
 * Creative animations
 */
export interface HeaderCreativeAnimations {
  /** Enable animations */
  enabled?: boolean;
  
  /** Background animation */
  background?: 'gradient' | 'particles' | 'waves' | 'geometric' | 'blob';
  
  /** Text animations */
  text?: 'typewriter' | 'scramble' | 'fade' | 'slide' | 'glitch';
  
  /** Hover animations */
  hover?: 'magnetic' | 'elastic' | 'liquid' | 'morph';
  
  /** Scroll animations */
  scroll?: 'parallax' | 'fade' | 'shrink' | 'blur';
  
  /** Cursor effect */
  cursor?: 'custom' | 'trail' | 'glow' | 'emoji';
}

/**
 * Color scheme
 */
export interface HeaderCreativeColors {
  /** Primary color */
  primary?: string;
  
  /** Secondary color */
  secondary?: string;
  
  /** Accent colors */
  accents?: string[];
  
  /** Gradient */
  gradient?: {
    from: string;
    via?: string;
    to: string;
    angle?: number;
  };
  
  /** Color animation */
  animated?: boolean;
  
  /** Dark mode */
  darkMode?: boolean;
}

/**
 * Fun elements
 */
export interface HeaderCreativeFunElements {
  /** Emoji rain */
  emojiRain?: boolean;
  
  /** Confetti on click */
  confetti?: boolean;
  
  /** Sound effects */
  soundEffects?: boolean;
  
  /** Easter eggs */
  easterEggs?: string[];
  
  /** Random quotes */
  quotes?: string[];
  
  /** Mood indicator */
  mood?: 'happy' | 'creative' | 'energetic' | 'chill' | 'party';
}

/**
 * Header Creative variant types
 */
export type HeaderCreativeVariant = 
  | 'default'       // Default creative
  | 'playful'       // Playful and fun
  | 'artistic'      // Artistic style
  | 'experimental'  // Experimental
  | 'minimalist';   // Creative minimal

/**
 * Header Creative style types
 */
export type HeaderCreativeStyle = 
  | 'vibrant'       // Vibrant colors
  | 'neon'          // Neon style
  | 'pastel'        // Pastel colors
  | 'monochrome'    // Creative monochrome
  | 'gradient';     // Gradient heavy

/**
 * Header Creative theme types
 */
export type HeaderCreativeTheme = 
  | 'light'         // Light theme
  | 'dark'          // Dark theme
  | 'colorful'      // Colorful theme
  | 'dynamic'       // Dynamic colors
  | 'custom';       // Custom theme

/**
 * Header Creative component props
 */
export interface HeaderCreativeProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: HeaderCreativeLogo;
  
  /** Navigation items */
  navigation?: HeaderCreativeNavItem[];
  
  /** CTA button */
  cta?: HeaderCreativeCTA;
  
  /** Creative animations */
  animations?: HeaderCreativeAnimations;
  
  /** Color scheme */
  colors?: HeaderCreativeColors;
  
  /** Fun elements */
  funElements?: HeaderCreativeFunElements;
  
  /** Layout variant */
  variant?: HeaderCreativeVariant;
  
  /** Style variant */
  style?: HeaderCreativeStyle;
  
  /** Theme variant */
  theme?: HeaderCreativeTheme;
  
  /** Fixed header */
  fixed?: boolean;
  
  /** Transparent header */
  transparent?: boolean;
  
  /** Blur background */
  blurBackground?: boolean;
  
  /** Show border */
  showBorder?: boolean;
  
  /** Border style */
  borderStyle?: 'solid' | 'dashed' | 'animated' | 'gradient';
  
  /** Container width */
  containerWidth?: 'full' | 'xl' | '2xl' | '7xl';
  
  /** Padding */
  padding?: 'tight' | 'normal' | 'loose';
  
  /** Typography */
  typography?: {
    font?: 'playful' | 'modern' | 'artistic' | 'bold' | 'handwritten';
    size?: 'small' | 'medium' | 'large' | 'huge';
    weight?: 'light' | 'normal' | 'bold' | 'black';
    transform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  };
  
  /** Mobile menu */
  mobileMenu?: {
    style?: 'fullscreen' | 'slide' | 'circular' | 'creative';
    animation?: 'slide' | 'fade' | 'scale' | 'rotate';
  };
  
  /** Social links */
  social?: {
    platform: string;
    url: string;
    icon?: string;
    color?: string;
  }[];
  
  /** Contact info */
  contact?: {
    email?: string;
    phone?: string;
    showInHeader?: boolean;
  };
  
  /** Language switcher */
  languages?: {
    current: string;
    options: {
      code: string;
      label: string;
      flag?: string;
    }[];
  };
  
  /** Dark mode toggle */
  darkModeToggle?: boolean;
  
  /** Sound toggle */
  soundToggle?: boolean;
  
  /** Analytics */
  analytics?: {
    trackInteractions?: boolean;
    trackAnimations?: boolean;
  };
}