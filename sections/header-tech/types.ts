/**
 * @fileoverview TypeScript interfaces for Header Tech component
 * Type definitions for technology-focused header with developer features
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderTechLogo {
  /** Logo text */
  text?: string;
  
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
  
  /** Logo type */
  type?: 'text' | 'terminal' | 'code' | 'matrix' | 'binary';
  
  /** Logo animation */
  animation?: 'typing' | 'glitch' | 'matrix' | 'pulse' | 'scan';
  
  /** Show cursor */
  showCursor?: boolean;
}

/**
 * Navigation item interface
 */
export interface HeaderTechNavItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url?: string;
  
  /** Item icon */
  icon?: string;
  
  /** Is active */
  active?: boolean;
  
  /** Submenu items */
  submenu?: {
    label: string;
    url: string;
    icon?: string;
    description?: string;
    badge?: string;
    isNew?: boolean;
  }[];
  
  /** Terminal command */
  command?: string;
  
  /** Hover effect */
  hoverEffect?: 'glow' | 'matrix' | 'terminal' | 'scan' | 'code';
}

/**
 * CTA configuration
 */
export interface HeaderTechCTA {
  /** CTA text */
  text: string;
  
  /** CTA URL */
  url: string;
  
  /** CTA style */
  style?: 'terminal' | 'matrix' | 'hologram' | 'cyber' | 'neon';
  
  /** Icon */
  icon?: string;
  
  /** Animation */
  animation?: 'pulse' | 'scan' | 'glitch' | 'type';
  
  /** Show as command */
  asCommand?: boolean;
}

/**
 * Terminal mode configuration
 */
export interface HeaderTechTerminal {
  /** Enable terminal mode */
  enabled?: boolean;
  
  /** Terminal prefix */
  prefix?: string;
  
  /** Terminal commands */
  commands?: {
    [key: string]: {
      description: string;
      action: string;
    };
  };
  
  /** Terminal theme */
  theme?: 'dark' | 'light' | 'matrix' | 'cyberpunk';
  
  /** Show help */
  showHelp?: boolean;
}

/**
 * Code display configuration
 */
export interface HeaderTechCode {
  /** Show code snippets */
  enabled?: boolean;
  
  /** Code language */
  language?: 'javascript' | 'typescript' | 'python' | 'rust' | 'go';
  
  /** Code theme */
  theme?: 'dark' | 'light' | 'monokai' | 'dracula';
  
  /** Code snippets */
  snippets?: string[];
  
  /** Syntax highlighting */
  syntaxHighlight?: boolean;
}

/**
 * Developer tools configuration
 */
export interface HeaderTechDevTools {
  /** GitHub link */
  github?: {
    url: string;
    stars?: number;
    showStats?: boolean;
  };
  
  /** API status */
  apiStatus?: {
    enabled: boolean;
    endpoint?: string;
    showLatency?: boolean;
  };
  
  /** Version info */
  version?: {
    current: string;
    showChangelog?: boolean;
  };
  
  /** Documentation link */
  docs?: {
    url: string;
    label?: string;
  };
}

/**
 * Tech animations
 */
export interface HeaderTechAnimations {
  /** Enable animations */
  enabled?: boolean;
  
  /** Background effect */
  background?: 'matrix' | 'particles' | 'grid' | 'circuit' | 'stars';
  
  /** Text effect */
  text?: 'typing' | 'glitch' | 'scramble' | 'decrypt';
  
  /** Hover effects */
  hover?: 'glow' | 'scan' | 'matrix' | 'terminal';
  
  /** Cursor */
  cursor?: 'terminal' | 'crosshair' | 'custom';
}

/**
 * Header Tech variant types
 */
export type HeaderTechVariant = 
  | 'default'       // Default tech
  | 'terminal'      // Terminal style
  | 'developer'     // Developer focused
  | 'startup'       // Tech startup
  | 'enterprise';   // Enterprise tech

/**
 * Header Tech style types
 */
export type HeaderTechStyle = 
  | 'dark'          // Dark mode
  | 'matrix'        // Matrix style
  | 'cyberpunk'     // Cyberpunk theme
  | 'minimal'       // Minimal tech
  | 'hologram';     // Holographic

/**
 * Header Tech theme types
 */
export type HeaderTechTheme = 
  | 'dark'          // Dark theme
  | 'light'         // Light theme
  | 'matrix'        // Matrix green
  | 'cyber'         // Cyberpunk
  | 'custom';       // Custom theme

/**
 * Header Tech component props
 */
export interface HeaderTechProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: HeaderTechLogo;
  
  /** Navigation items */
  navigation?: HeaderTechNavItem[];
  
  /** CTA button */
  cta?: HeaderTechCTA;
  
  /** Secondary CTA */
  secondaryCTA?: {
    text: string;
    url: string;
    style?: 'text' | 'outline';
  };
  
  /** Terminal mode */
  terminal?: HeaderTechTerminal;
  
  /** Code display */
  code?: HeaderTechCode;
  
  /** Developer tools */
  devTools?: HeaderTechDevTools;
  
  /** Tech animations */
  animations?: HeaderTechAnimations;
  
  /** Layout variant */
  variant?: HeaderTechVariant;
  
  /** Style variant */
  style?: HeaderTechStyle;
  
  /** Theme variant */
  theme?: HeaderTechTheme;
  
  /** Fixed header */
  fixed?: boolean;
  
  /** Transparent header */
  transparent?: boolean;
  
  /** Blur background */
  blurBackground?: boolean;
  
  /** Show border */
  showBorder?: boolean;
  
  /** Container width */
  containerWidth?: 'full' | 'xl' | '2xl' | '7xl';
  
  /** Padding */
  padding?: 'tight' | 'normal' | 'loose';
  
  /** Typography */
  typography?: {
    font?: 'mono' | 'sans' | 'tech' | 'code';
    size?: 'small' | 'medium' | 'large';
    weight?: 'light' | 'normal' | 'medium' | 'bold';
  };
  
  /** Search */
  search?: {
    enabled: boolean;
    placeholder?: string;
    aiPowered?: boolean;
    shortcuts?: boolean;
  };
  
  /** Command palette */
  commandPalette?: {
    enabled: boolean;
    shortcut?: string;
    commands?: {
      id: string;
      label: string;
      action: string;
      icon?: string;
    }[];
  };
  
  /** Theme switcher */
  themeSwitcher?: {
    enabled: boolean;
    options?: string[];
    showIcon?: boolean;
  };
  
  /** Notifications */
  notifications?: {
    enabled: boolean;
    count?: number;
    items?: {
      id: string;
      title: string;
      description?: string;
      time?: string;
      read?: boolean;
    }[];
  };
  
  /** User menu */
  userMenu?: {
    enabled: boolean;
    user?: {
      name: string;
      email?: string;
      avatar?: string;
      role?: string;
    };
    items?: {
      label: string;
      url: string;
      icon?: string;
    }[];
  };
  
  /** Language */
  language?: {
    current: string;
    options: {
      code: string;
      label: string;
    }[];
  };
  
  /** Mobile menu */
  mobileMenu?: {
    style?: 'slide' | 'terminal' | 'fullscreen';
    animation?: 'slide' | 'fade' | 'matrix';
  };
  
  /** Accessibility */
  accessibility?: {
    skipLink?: boolean;
    keyboardShortcuts?: boolean;
    screenReaderText?: boolean;
  };
  
  /** Analytics */
  analytics?: {
    trackClicks?: boolean;
    trackCommands?: boolean;
    trackSearch?: boolean;
  };
}