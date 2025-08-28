/**
 * @fileoverview TypeScript interfaces for Header Studio component
 * Type definitions for design studio and creative agency header
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Studio logo/brand configuration interface
 */
export interface HeaderStudioLogo {
  /** Studio name */
  text?: string;
  
  /** Logo mark/symbol */
  mark?: string;
  
  /** Logo image */
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  
  /** Logo animation */
  animated?: boolean;
  
  /** Logo URL */
  url?: string;
}

/**
 * Portfolio showcase interface
 */
export interface HeaderStudioPortfolio {
  /** Enable portfolio preview */
  enabled?: boolean;
  
  /** Portfolio items */
  items?: {
    id: string;
    title: string;
    category: string;
    thumbnail: string;
    url: string;
    featured?: boolean;
  }[];
  
  /** View all link */
  viewAllUrl?: string;
  
  /** Preview style */
  style?: 'grid' | 'carousel' | 'masonry';
}

/**
 * Service/Capability interface
 */
export interface HeaderStudioService {
  /** Service name */
  name: string;
  
  /** Service description */
  description?: string;
  
  /** Service icon */
  icon?: string;
  
  /** Service URL */
  url?: string;
  
  /** Service examples */
  examples?: string[];
  
  /** Highlight color */
  color?: string;
}

/**
 * Team member interface
 */
export interface HeaderStudioTeamMember {
  /** Member name */
  name: string;
  
  /** Member role */
  role: string;
  
  /** Member avatar */
  avatar?: string;
  
  /** Member bio */
  bio?: string;
  
  /** Social links */
  social?: {
    platform: string;
    url: string;
  }[];
}

/**
 * Studio stats/metrics interface
 */
export interface HeaderStudioStats {
  /** Enable stats display */
  enabled?: boolean;
  
  /** Stats items */
  items?: {
    label: string;
    value: string;
    icon?: string;
    suffix?: string;
  }[];
  
  /** Animation on scroll */
  animated?: boolean;
}

/**
 * Creative process interface
 */
export interface HeaderStudioProcess {
  /** Enable process display */
  enabled?: boolean;
  
  /** Process steps */
  steps?: {
    number: string;
    title: string;
    description?: string;
    icon?: string;
  }[];
}

/**
 * Header Studio variant types
 */
export type HeaderStudioVariant = 
  | 'creative'      // Creative agency style
  | 'minimal'       // Minimal studio
  | 'bold'          // Bold and impactful
  | 'elegant'       // Elegant and refined
  | 'experimental'; // Experimental/artistic

/**
 * Header Studio style types
 */
export type HeaderStudioStyle = 
  | 'light'         // Light theme
  | 'dark'          // Dark theme
  | 'monochrome'    // Black and white
  | 'gradient'      // Gradient colors
  | 'neon';         // Neon/vibrant

/**
 * Header Studio animation types
 */
export type HeaderStudioAnimation = 
  | 'none'          // No animations
  | 'subtle'        // Subtle animations
  | 'smooth'        // Smooth transitions
  | 'dynamic'       // Dynamic movements
  | 'playful';      // Playful interactions

/**
 * Header Studio component props
 */
export interface HeaderStudioProps extends BaseComponentProps {
  /** Logo configuration */
  logo: HeaderStudioLogo;
  
  /** Navigation links */
  navigation?: {
    label: string;
    url: string;
    highlight?: boolean;
    dropdown?: {
      label: string;
      url: string;
      description?: string;
    }[];
  }[];
  
  /** Services/Capabilities */
  services?: HeaderStudioService[];
  
  /** Portfolio showcase */
  portfolio?: HeaderStudioPortfolio;
  
  /** Team members */
  team?: {
    enabled?: boolean;
    members: HeaderStudioTeamMember[];
    title?: string;
  };
  
  /** Studio stats */
  stats?: HeaderStudioStats;
  
  /** Creative process */
  process?: HeaderStudioProcess;
  
  /** Contact information */
  contact?: {
    enabled?: boolean;
    email?: string;
    phone?: string;
    address?: string;
    cta?: {
      text: string;
      url: string;
      style?: 'button' | 'link' | 'animated';
    };
  };
  
  /** Social links */
  social?: {
    platform: string;
    url: string;
    icon?: string;
  }[];
  
  /** Awards/Recognition */
  awards?: {
    enabled?: boolean;
    items: {
      name: string;
      year?: string;
      icon?: string;
      url?: string;
    }[];
  };
  
  /** Client logos */
  clients?: {
    enabled?: boolean;
    title?: string;
    logos: {
      name: string;
      image: string;
      url?: string;
    }[];
  };
  
  /** Studio manifesto/tagline */
  manifesto?: {
    enabled?: boolean;
    text: string;
    author?: string;
  };
  
  /** Working hours */
  availability?: {
    enabled?: boolean;
    status?: 'available' | 'busy' | 'offline';
    message?: string;
    hours?: string;
  };
  
  /** Language selector */
  language?: {
    enabled?: boolean;
    current: string;
    options: {
      code: string;
      label: string;
    }[];
  };
  
  /** Theme switcher */
  themeSwitcher?: {
    enabled?: boolean;
    mode?: 'light' | 'dark' | 'auto';
  };
  
  /** Layout variant */
  variant?: HeaderStudioVariant;
  
  /** Style variant */
  style?: HeaderStudioStyle;
  
  /** Animation type */
  animation?: HeaderStudioAnimation;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** Transparent header */
  transparent?: boolean;
  
  /** Full width */
  fullWidth?: boolean;
  
  /** Show border */
  showBorder?: boolean;
  
  /** Mobile menu style */
  mobileMenu?: 'slide' | 'fullscreen' | 'minimal';
  
  /** Background effects */
  backgroundEffect?: {
    enabled?: boolean;
    type?: 'particles' | 'gradient' | 'mesh' | 'video' | 'canvas';
    content?: string;
  };
  
  /** Cursor effects */
  cursorEffect?: {
    enabled?: boolean;
    type?: 'follow' | 'blend' | 'custom';
  };
  
  /** Sound effects */
  soundEffects?: {
    enabled?: boolean;
    hover?: string;
    click?: string;
  };
}