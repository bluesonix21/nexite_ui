/**
 * @fileoverview TypeScript interfaces for Mega Menu Navigation component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Menu item configuration
 */
export interface MenuItem {
  /** Item ID */
  id: string;
  
  /** Item label */
  label: string;
  
  /** Item URL */
  url?: string;
  
  /** Item icon */
  icon?: string;
  
  /** Item badge */
  badge?: {
    text: string;
    style?: 'default' | 'new' | 'hot' | 'beta' | 'pro';
  };
  
  /** Is active */
  active?: boolean;
  
  /** Is disabled */
  disabled?: boolean;
  
  /** Sub-items for dropdown */
  items?: MenuItem[];
  
  /** Mega menu content */
  megaMenu?: MegaMenuContent;
  
  /** Custom content */
  customContent?: string;
  
  /** Click handler */
  onClick?: () => void;
}

/**
 * Mega menu content configuration
 */
export interface MegaMenuContent {
  /** Menu type */
  type: 'columns' | 'grid' | 'featured' | 'mixed' | 'custom';
  
  /** Menu columns */
  columns?: MegaMenuColumn[];
  
  /** Featured section */
  featured?: {
    title?: string;
    description?: string;
    image?: string;
    link?: string;
    cta?: string;
  };
  
  /** Footer section */
  footer?: {
    text?: string;
    links?: { label: string; url: string; }[];
  };
  
  /** Custom HTML content */
  customHtml?: string;
  
  /** Width configuration */
  width?: 'auto' | 'full' | 'container' | number;
}

/**
 * Mega menu column
 */
export interface MegaMenuColumn {
  /** Column title */
  title?: string;
  
  /** Column items */
  items: MegaMenuItem[];
  
  /** Column width */
  width?: 'auto' | 'equal' | number;
  
  /** Column icon */
  icon?: string;
  
  /** Highlight column */
  highlighted?: boolean;
}

/**
 * Mega menu item
 */
export interface MegaMenuItem {
  /** Item label */
  label: string;
  
  /** Item URL */
  url: string;
  
  /** Item description */
  description?: string;
  
  /** Item icon */
  icon?: string;
  
  /** Item image */
  image?: string;
  
  /** Item badge */
  badge?: string;
  
  /** Is new */
  isNew?: boolean;
  
  /** Is popular */
  isPopular?: boolean;
  
  /** Tags */
  tags?: string[];
}

/**
 * Navigation layout configuration
 */
export interface NavigationLayout {
  /** Layout type */
  type: 'horizontal' | 'vertical' | 'sidebar' | 'centered' | 'split';
  
  /** Menu alignment */
  alignment?: 'left' | 'center' | 'right' | 'justify';
  
  /** Sticky navigation */
  sticky?: boolean;
  
  /** Transparent header */
  transparent?: boolean;
  
  /** Full width */
  fullWidth?: boolean;
  
  /** Mobile menu type */
  mobileType?: 'drawer' | 'fullscreen' | 'accordion' | 'dropdown';
  
  /** Mobile breakpoint */
  mobileBreakpoint?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Navigation style configuration
 */
export interface NavigationStyle {
  /** Style variant */
  variant: 'solid' | 'outline' | 'ghost' | 'gradient' | 'glass' | 'minimal';
  
  /** Color scheme */
  colorScheme?: 'light' | 'dark' | 'auto' | 'brand';
  
  /** Height */
  height?: 'sm' | 'md' | 'lg' | 'xl' | 'auto';
  
  /** Shadow */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Border */
  border?: 'none' | 'bottom' | 'top' | 'full';
  
  /** Hover effect */
  hoverEffect?: 'none' | 'underline' | 'background' | 'scale' | 'glow';
  
  /** Active indicator */
  activeIndicator?: 'none' | 'underline' | 'background' | 'dot' | 'pill';
  
  /** Menu animation */
  menuAnimation?: 'none' | 'fade' | 'slide' | 'scale' | 'flip';
  
  /** Dropdown shadow */
  dropdownShadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Brand/Logo configuration
 */
export interface BrandConfig {
  /** Logo image */
  logo?: string;
  
  /** Logo text */
  text?: string;
  
  /** Logo URL */
  url?: string;
  
  /** Logo height */
  height?: number;
  
  /** Dark mode logo */
  darkLogo?: string;
  
  /** Mobile logo */
  mobileLogo?: string;
  
  /** Show text on mobile */
  showTextOnMobile?: boolean;
}

/**
 * Search configuration
 */
export interface SearchConfig {
  /** Enable search */
  enabled: boolean;
  
  /** Search placeholder */
  placeholder?: string;
  
  /** Search type */
  type?: 'inline' | 'modal' | 'dropdown';
  
  /** Show suggestions */
  showSuggestions?: boolean;
  
  /** Recent searches */
  recentSearches?: string[];
  
  /** Popular searches */
  popularSearches?: string[];
  
  /** Search categories */
  categories?: { label: string; value: string; }[];
  
  /** Search handler */
  onSearch?: (query: string) => void;
}

/**
 * User menu configuration
 */
export interface UserMenuConfig {
  /** Show user menu */
  enabled: boolean;
  
  /** User data */
  user?: {
    name?: string;
    email?: string;
    avatar?: string;
    role?: string;
  };
  
  /** User menu items */
  items?: MenuItem[];
  
  /** Show notifications */
  showNotifications?: boolean;
  
  /** Notification count */
  notificationCount?: number;
  
  /** Login URL */
  loginUrl?: string;
  
  /** Signup URL */
  signupUrl?: string;
  
  /** Logout handler */
  onLogout?: () => void;
}

/**
 * CTA configuration
 */
export interface CTAConfig {
  /** Primary CTA */
  primary?: {
    text: string;
    url: string;
    style?: 'solid' | 'outline' | 'gradient';
    icon?: string;
  };
  
  /** Secondary CTA */
  secondary?: {
    text: string;
    url: string;
    style?: 'ghost' | 'outline';
    icon?: string;
  };
}

/**
 * Mobile configuration
 */
export interface MobileConfig {
  /** Show hamburger menu */
  showHamburger?: boolean;
  
  /** Hamburger position */
  hamburgerPosition?: 'left' | 'right';
  
  /** Mobile menu position */
  menuPosition?: 'left' | 'right' | 'top' | 'bottom';
  
  /** Show logo on mobile */
  showLogo?: boolean;
  
  /** Show search on mobile */
  showSearch?: boolean;
  
  /** Show user menu on mobile */
  showUserMenu?: boolean;
  
  /** Mobile menu width */
  menuWidth?: 'full' | 'auto' | number;
  
  /** Overlay */
  overlay?: boolean;
  
  /** Close on click outside */
  closeOnClickOutside?: boolean;
}

/**
 * Animation configuration
 */
export interface NavigationAnimation {
  /** Enable animations */
  enabled: boolean;
  
  /** Menu animation */
  menuAnimation?: 'fade' | 'slide' | 'scale' | 'flip';
  
  /** Dropdown delay */
  dropdownDelay?: number;
  
  /** Hover animation */
  hoverAnimation?: boolean;
  
  /** Mobile menu animation */
  mobileAnimation?: 'slide' | 'fade' | 'push' | 'reveal';
  
  /** Scroll animation */
  scrollAnimation?: boolean;
}

/**
 * Mega Menu Navigation component properties
 */
export interface MegaMenuProps extends BaseComponentProps {
  /** Navigation items */
  items: MenuItem[];
  
  /** Brand configuration */
  brand?: BrandConfig;
  
  /** Layout configuration */
  layout?: NavigationLayout;
  
  /** Style configuration */
  style?: NavigationStyle;
  
  /** Search configuration */
  search?: SearchConfig;
  
  /** User menu configuration */
  userMenu?: UserMenuConfig;
  
  /** CTA configuration */
  cta?: CTAConfig;
  
  /** Mobile configuration */
  mobile?: MobileConfig;
  
  /** Animation configuration */
  animation?: NavigationAnimation;
  
  /** Show language selector */
  showLanguageSelector?: boolean;
  
  /** Languages */
  languages?: {
    current: string;
    options: { code: string; label: string; flag?: string; }[];
    onChange?: (code: string) => void;
  };
  
  /** Show theme toggle */
  showThemeToggle?: boolean;
  
  /** Current theme */
  currentTheme?: 'light' | 'dark' | 'auto';
  
  /** Theme toggle handler */
  onThemeToggle?: () => void;
  
  /** Announcement bar */
  announcement?: {
    text: string;
    link?: string;
    style?: 'info' | 'warning' | 'success' | 'error';
    dismissible?: boolean;
  };
  
  /** Container classes */
  containerClassName?: string;
  
  /** Navigation ID */
  navigationId?: string;
  
  /** Event handlers */
  onItemClick?: (item: MenuItem) => void;
  onMenuOpen?: (item: MenuItem) => void;
  onMenuClose?: (item: MenuItem) => void;
}

/**
 * Navigation preset configuration
 */
export interface NavigationPreset {
  name: string;
  description: string;
  config: {
    layout: NavigationLayout;
    style: NavigationStyle;
    animation: NavigationAnimation;
  };
}