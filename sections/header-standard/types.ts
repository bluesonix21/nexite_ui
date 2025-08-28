/**
 * @fileoverview TypeScript interfaces for Header component
 * Comprehensive type definitions for modern navigation headers with mega menus, responsive design, and rich features
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Logo configuration interface
 */
export interface HeaderLogo {
  /** Logo type */
  type?: 'text' | 'image' | 'icon' | 'combined';
  
  /** Logo text/brand name */
  text?: string;
  
  /** Logo image */
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    darkSrc?: string; // For dark mode
  };
  
  /** Logo icon */
  icon?: string;
  
  /** Logo URL/link */
  url?: string;
  
  /** Logo position */
  position?: 'left' | 'center' | 'right';
  
  /** Logo size */
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  
  /** Custom logo class */
  className?: string;
}

/**
 * Navigation item interface
 */
export interface NavigationItem {
  /** Item identifier */
  id: string;
  
  /** Item label */
  label: string;
  
  /** Item URL */
  url?: string;
  
  /** Item icon */
  icon?: string;
  
  /** Item description */
  description?: string;
  
  /** Item type */
  type?: 'link' | 'dropdown' | 'mega' | 'button' | 'divider';
  
  /** Sub-navigation items */
  children?: NavigationItem[];
  
  /** Is active */
  active?: boolean;
  
  /** Is disabled */
  disabled?: boolean;
  
  /** External link */
  external?: boolean;
  
  /** Target */
  target?: '_self' | '_blank' | '_parent' | '_top';
  
  /** Badge/label */
  badge?: {
    text: string;
    color: string;
    variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  };
  
  /** Item highlight */
  highlight?: boolean;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Mega menu column interface
 */
export interface MegaMenuColumn {
  /** Column title */
  title?: string;
  
  /** Column items */
  items: NavigationItem[];
  
  /** Column width */
  width?: 'auto' | '1/4' | '1/3' | '1/2' | '2/3' | '3/4' | 'full';
  
  /** Featured content */
  featured?: {
    title: string;
    description: string;
    image?: string;
    url?: string;
    button?: {
      text: string;
      variant: string;
    };
  };
}

/**
 * Call-to-action button interface
 */
export interface HeaderCTA {
  /** Button text */
  text: string;
  
  /** Button URL */
  url?: string;
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  
  /** Button size */
  size?: 'small' | 'medium' | 'large';
  
  /** Button icon */
  icon?: string;
  
  /** Icon position */
  iconPosition?: 'left' | 'right';
  
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  
  /** Click handler */
  onClick?: () => void;
  
  /** Loading state */
  loading?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * User account interface
 */
export interface UserAccount {
  /** User avatar */
  avatar?: string;
  
  /** User name */
  name?: string;
  
  /** User email */
  email?: string;
  
  /** User role */
  role?: string;
  
  /** Account menu items */
  menuItems?: NavigationItem[];
  
  /** Login URL */
  loginUrl?: string;
  
  /** Register URL */
  registerUrl?: string;
  
  /** Logout handler */
  onLogout?: () => void;
  
  /** Is authenticated */
  authenticated?: boolean;
}

/**
 * Search functionality interface
 */
export interface HeaderSearch {
  /** Enable search */
  enabled?: boolean;
  
  /** Search placeholder */
  placeholder?: string;
  
  /** Search handler */
  onSearch?: (query: string) => void;
  
  /** Search suggestions */
  suggestions?: Array<{
    text: string;
    url?: string;
    category?: string;
  }>;
  
  /** Search position */
  position?: 'left' | 'center' | 'right' | 'mobile-only';
  
  /** Search style */
  style?: 'minimal' | 'pill' | 'bordered' | 'floating';
}

/**
 * Shopping cart interface
 */
export interface ShoppingCart {
  /** Enable cart */
  enabled?: boolean;
  
  /** Cart items count */
  itemCount?: number;
  
  /** Cart total */
  total?: string;
  
  /** Cart URL */
  cartUrl?: string;
  
  /** Cart items preview */
  items?: Array<{
    id: string;
    name: string;
    price: string;
    quantity: number;
    image?: string;
  }>;
  
  /** Add to cart handler */
  onAddToCart?: (item: any) => void;
  
  /** Remove from cart handler */
  onRemoveFromCart?: (itemId: string) => void;
}

/**
 * Language/Locale selector interface
 */
export interface LanguageSelector {
  /** Enable language selector */
  enabled?: boolean;
  
  /** Current language */
  currentLanguage?: string;
  
  /** Available languages */
  languages?: Array<{
    code: string;
    name: string;
    flag?: string;
  }>;
  
  /** Language change handler */
  onLanguageChange?: (languageCode: string) => void;
  
  /** Selector style */
  style?: 'dropdown' | 'flags' | 'minimal';
}

/**
 * Header announcement bar interface
 */
export interface AnnouncementBar {
  /** Announcement text */
  text: string;
  
  /** Announcement URL */
  url?: string;
  
  /** Background color */
  backgroundColor?: string;
  
  /** Text color */
  textColor?: string;
  
  /** Dismissible */
  dismissible?: boolean;
  
  /** Auto-hide timeout */
  autoHide?: number;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Header layout variants
 */
export type HeaderVariant = 
  | 'standard'      // Standard horizontal header
  | 'minimal'       // Minimal header design
  | 'mega'          // Mega menu header
  | 'sidebar'       // Sidebar navigation
  | 'centered'      // Centered navigation
  | 'split'         // Split navigation layout
  | 'overlay'       // Overlay header
  | 'floating'      // Floating header
  | 'sticky'        // Sticky header
  | 'transparent';  // Transparent header

/**
 * Header style variants
 */
export type HeaderStyle = 
  | 'modern'        // Contemporary design
  | 'classic'       // Traditional header
  | 'minimal'       // Clean and simple
  | 'corporate'     // Business professional
  | 'creative'      // Artistic design
  | 'tech'          // Technology focused
  | 'elegant'       // Sophisticated style
  | 'playful'       // Fun and colorful
  | 'industrial'    // Industrial design
  | 'academic';     // Educational style

/**
 * Header theme variants
 */
export type HeaderTheme = 
  | 'light'         // Light background
  | 'dark'          // Dark background
  | 'primary'       // Primary brand colors
  | 'neutral'       // Neutral colors
  | 'transparent'   // Transparent background
  | 'gradient'      // Gradient backgrounds
  | 'glass'         // Glassmorphism effect
  | 'solid';        // Solid background

/**
 * Header component props interface
 */
export interface HeaderProps extends BaseComponentProps {
  /** Header logo configuration */
  logo?: HeaderLogo;
  
  /** Navigation items */
  navigation?: NavigationItem[];
  
  /** Mega menu columns */
  megaMenu?: Record<string, MegaMenuColumn[]>;
  
  /** Call-to-action buttons */
  cta?: HeaderCTA[];
  
  /** User account configuration */
  userAccount?: UserAccount;
  
  /** Search functionality */
  search?: HeaderSearch;
  
  /** Shopping cart */
  shoppingCart?: ShoppingCart;
  
  /** Language selector */
  languageSelector?: LanguageSelector;
  
  /** Announcement bar */
  announcementBar?: AnnouncementBar;
  
  /** Layout variant */
  variant?: HeaderVariant;
  
  /** Style variant */
  style?: HeaderStyle;
  
  /** Theme variant */
  theme?: HeaderTheme;
  
  /** Header position */
  position?: 'static' | 'fixed' | 'sticky' | 'relative' | 'absolute';
  
  /** Header height */
  height?: 'compact' | 'normal' | 'tall' | 'auto';
  
  /** Enable shadows */
  shadow?: boolean;
  
  /** Enable border */
  border?: boolean;
  
  /** Enable blur effect */
  blur?: boolean;
  
  /** Mobile menu style */
  mobileMenu?: 'drawer' | 'dropdown' | 'fullscreen' | 'overlay';
  
  /** Breakpoint for mobile menu */
  mobileBreakpoint?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Enable animations */
  animated?: boolean;
  
  /** Scroll behavior */
  scrollBehavior?: {
    hideOnScroll?: boolean;
    shrinkOnScroll?: boolean;
    transparentOnTop?: boolean;
    colorChangeOnScroll?: boolean;
  };
  
  /** Social media links */
  socialLinks?: Array<{
    platform: string;
    url: string;
    icon: string;
  }>;
  
  /** Contact information */
  contactInfo?: {
    phone?: string;
    email?: string;
    address?: string;
  };
  
  /** Business hours */
  businessHours?: {
    text: string;
    tooltip?: string;
  };
  
  /** Enable breadcrumbs */
  breadcrumbs?: {
    enabled: boolean;
    items?: Array<{
      label: string;
      url?: string;
    }>;
  };
  
  /** Enable notifications */
  notifications?: {
    enabled: boolean;
    count?: number;
    items?: Array<{
      id: string;
      title: string;
      message: string;
      time: string;
      read?: boolean;
      url?: string;
    }>;
  };
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Center content */
  centered?: boolean;
  
  /** Custom spacing */
  spacing?: {
    horizontal?: 'tight' | 'normal' | 'relaxed' | 'loose';
    vertical?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Custom colors */
  colors?: {
    background?: string;
    text?: string;
    accent?: string;
    border?: string;
    hover?: string;
  };
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** Accessibility options */
  ariaLabel?: string;
  ariaDescribedBy?: string;
  
  /** SEO optimization */
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
  
  /** Analytics tracking */
  analytics?: {
    trackClicks?: boolean;
    trackNavigation?: boolean;
    trackSearch?: boolean;
    trackCart?: boolean;
  };
  
  /** Performance optimization */
  optimization?: {
    lazyLoad?: boolean;
    preloadImages?: boolean;
    minifyHtml?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  navigationClassName?: string;
  logoClassName?: string;
  ctaClassName?: string;
  
  /** Z-index for layering */
  zIndex?: number;
  
  /** Enable GDPR compliance */
  gdpr?: {
    enabled: boolean;
    cookieNotice?: string;
    privacyPolicyUrl?: string;
  };
}

/**
 * Header variant configuration
 */
export interface HeaderVariantConfig {
  container: string;
  wrapper: string;
  navigation: string;
  logo: string;
  menu: string;
  mobile: string;
}

/**
 * Header style configuration
 */
export interface HeaderStyleConfig {
  container: string;
  navigation: string;
  logo: string;
  menu: string;
  item: string;
  button: string;
  mobile: string;
}

/**
 * Header theme configuration
 */
export interface HeaderThemeConfig {
  container: string;
  background: string;
  text: string;
  accent: string;
  border: string;
  hover: string;
}

/**
 * Complete header variants configuration
 */
export interface HeaderVariants {
  layout: Record<HeaderVariant, HeaderVariantConfig>;
  style: Record<HeaderStyle, HeaderStyleConfig>;
  theme: Record<HeaderTheme, HeaderThemeConfig>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', any>;
}