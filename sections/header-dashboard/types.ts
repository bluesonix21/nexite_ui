/**
 * @fileoverview TypeScript interfaces for Header Dashboard component
 * Type definitions for admin panel and dashboard header design
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo/Brand configuration interface
 */
export interface HeaderDashboardLogo {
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
  
  /** Compact mode */
  compact?: boolean;
}

/**
 * User profile configuration
 */
export interface HeaderDashboardUser {
  /** User name */
  name: string;
  
  /** User email */
  email?: string;
  
  /** User role */
  role?: string;
  
  /** User avatar */
  avatar?: string;
  
  /** User status */
  status?: 'online' | 'away' | 'busy' | 'offline';
  
  /** User menu items */
  menu?: {
    label: string;
    url?: string;
    icon?: string;
    divider?: boolean;
    action?: string;
  }[];
}

/**
 * Notification configuration
 */
export interface HeaderDashboardNotification {
  /** Notification ID */
  id: string;
  
  /** Notification title */
  title: string;
  
  /** Notification message */
  message?: string;
  
  /** Notification type */
  type?: 'info' | 'success' | 'warning' | 'error';
  
  /** Notification time */
  time?: string;
  
  /** Is read */
  read?: boolean;
  
  /** Action URL */
  url?: string;
  
  /** Icon */
  icon?: string;
}

/**
 * Search configuration
 */
export interface HeaderDashboardSearch {
  /** Enable search */
  enabled?: boolean;
  
  /** Search placeholder */
  placeholder?: string;
  
  /** Global search */
  global?: boolean;
  
  /** Search shortcuts */
  shortcuts?: boolean;
  
  /** Recent searches */
  recent?: string[];
  
  /** Search suggestions */
  suggestions?: {
    category: string;
    items: {
      label: string;
      url: string;
      icon?: string;
    }[];
  }[];
}

/**
 * Quick actions configuration
 */
export interface HeaderDashboardQuickAction {
  /** Action label */
  label: string;
  
  /** Action icon */
  icon: string;
  
  /** Action URL */
  url?: string;
  
  /** Action handler */
  action?: string;
  
  /** Badge count */
  badge?: number;
  
  /** Tooltip */
  tooltip?: string;
}

/**
 * Breadcrumb item
 */
export interface HeaderDashboardBreadcrumb {
  /** Breadcrumb label */
  label: string;
  
  /** Breadcrumb URL */
  url?: string;
  
  /** Breadcrumb icon */
  icon?: string;
  
  /** Is active */
  active?: boolean;
}

/**
 * Header Dashboard variant types
 */
export type HeaderDashboardVariant = 
  | 'default'      // Default dashboard
  | 'compact'      // Compact layout
  | 'sidebar'      // With sidebar toggle
  | 'minimal'      // Minimal dashboard
  | 'enterprise';  // Enterprise admin

/**
 * Header Dashboard style types
 */
export type HeaderDashboardStyle = 
  | 'light'        // Light style
  | 'dark'         // Dark style
  | 'colored'      // Colored header
  | 'glass'        // Glass effect
  | 'flat';        // Flat design

/**
 * Header Dashboard theme types
 */
export type HeaderDashboardTheme = 
  | 'default'      // Default theme
  | 'blue'         // Blue theme
  | 'green'        // Green theme
  | 'purple'       // Purple theme
  | 'custom';      // Custom theme

/**
 * Header Dashboard component props
 */
export interface HeaderDashboardProps extends BaseComponentProps {
  /** Logo/Brand configuration */
  logo?: HeaderDashboardLogo;
  
  /** User profile */
  user?: HeaderDashboardUser;
  
  /** Notifications */
  notifications?: {
    enabled?: boolean;
    items?: HeaderDashboardNotification[];
    showBadge?: boolean;
    maxVisible?: number;
  };
  
  /** Search configuration */
  search?: HeaderDashboardSearch;
  
  /** Quick actions */
  quickActions?: HeaderDashboardQuickAction[];
  
  /** Breadcrumbs */
  breadcrumbs?: HeaderDashboardBreadcrumb[];
  
  /** Layout variant */
  variant?: HeaderDashboardVariant;
  
  /** Style variant */
  style?: HeaderDashboardStyle;
  
  /** Theme variant */
  theme?: HeaderDashboardTheme;
  
  /** Fixed header */
  fixed?: boolean;
  
  /** Show sidebar toggle */
  sidebarToggle?: boolean;
  
  /** Show border */
  showBorder?: boolean;
  
  /** Container width */
  containerWidth?: 'full' | 'xl' | '2xl' | '7xl';
  
  /** Padding */
  padding?: 'tight' | 'normal' | 'spacious';
  
  /** Show page title */
  pageTitle?: {
    enabled?: boolean;
    title?: string;
    subtitle?: string;
    icon?: string;
  };
  
  /** Settings menu */
  settings?: {
    enabled?: boolean;
    items?: {
      label: string;
      url?: string;
      icon?: string;
      action?: string;
    }[];
  };
  
  /** Apps menu */
  apps?: {
    enabled?: boolean;
    items?: {
      name: string;
      url: string;
      icon?: string;
      color?: string;
      description?: string;
    }[];
  };
  
  /** Messages */
  messages?: {
    enabled?: boolean;
    count?: number;
    items?: {
      id: string;
      from: string;
      avatar?: string;
      message: string;
      time: string;
      read?: boolean;
    }[];
  };
  
  /** Tasks */
  tasks?: {
    enabled?: boolean;
    count?: number;
    items?: {
      id: string;
      title: string;
      priority?: 'low' | 'medium' | 'high';
      dueDate?: string;
      completed?: boolean;
    }[];
  };
  
  /** Language selector */
  language?: {
    enabled?: boolean;
    current: string;
    options: {
      code: string;
      label: string;
      flag?: string;
    }[];
  };
  
  /** Theme switcher */
  themeSwitcher?: {
    enabled?: boolean;
    mode?: 'light' | 'dark' | 'auto';
  };
  
  /** Help menu */
  help?: {
    enabled?: boolean;
    items?: {
      label: string;
      url?: string;
      icon?: string;
    }[];
  };
  
  /** Mobile menu */
  mobileMenu?: {
    style?: 'slide' | 'dropdown' | 'overlay';
  };
  
  /** Accessibility */
  accessibility?: {
    skipLinks?: boolean;
    keyboardShortcuts?: boolean;
    announcements?: boolean;
  };
  
  /** Analytics */
  analytics?: {
    trackClicks?: boolean;
    trackSearch?: boolean;
    trackNotifications?: boolean;
  };
}