/**
 * @fileoverview TypeScript interfaces for Header/Navigation component
 * Comprehensive type definitions for header navigation with responsive design
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Navigation menu item interface
 */
export interface NavItem {
  /** Unique identifier for the nav item */
  id: string;
  
  /** Menu item label */
  label: string;
  
  /** Link URL */
  href?: string;
  
  /** Click handler function name */
  onClick?: string;
  
  /** Icon name (Lucide icon) */
  icon?: string;
  
  /** Badge text/number */
  badge?: string | number;
  
  /** Item description for mega menu */
  description?: string;
  
  /** Featured/highlighted item */
  featured?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** External link */
  external?: boolean;
  
  /** Open in new tab */
  target?: '_blank' | '_self';
  
  /** Submenu items */
  children?: NavItem[];
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Navigation section for mega menu
 */
export interface NavSection {
  /** Section identifier */
  id: string;
  
  /** Section title */
  title: string;
  
  /** Section description */
  description?: string;
  
  /** Section icon */
  icon?: string;
  
  /** Navigation items in section */
  items: NavItem[];
  
  /** Featured section */
  featured?: boolean;
  
  /** Section image/illustration */
  image?: string;
}

/**
 * Logo configuration
 */
export interface LogoConfig {
  /** Logo type */
  type: 'text' | 'image' | 'svg';
  
  /** Text content for text logo */
  text?: string;
  
  /** Image URL for image logo */
  src?: string;
  
  /** Alt text for image logo */
  alt?: string;
  
  /** SVG content for SVG logo */
  svg?: string;
  
  /** Logo width */
  width?: string;
  
  /** Logo height */
  height?: string;
  
  /** Logo href */
  href?: string;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * CTA button configuration
 */
export interface HeaderCTA {
  /** Button text */
  text: string;
  
  /** Button URL */
  href?: string;
  
  /** Click handler */
  onClick?: string;
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  
  /** Button size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Button icon */
  icon?: string;
  
  /** Icon position */
  iconPosition?: 'left' | 'right';
  
  /** External link */
  external?: boolean;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Social link configuration
 */
export interface SocialLink {
  /** Platform name */
  platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin' | 'youtube' | 'github' | 'discord' | 'tiktok';
  
  /** Profile URL */
  href: string;
  
  /** Custom label */
  label?: string;
  
  /** Show platform name */
  showLabel?: boolean;
}

/**
 * Search configuration
 */
export interface HeaderSearch {
  /** Enable search */
  enabled: boolean;
  
  /** Search placeholder */
  placeholder?: string;
  
  /** Search action URL */
  action?: string;
  
  /** Search input name */
  name?: string;
  
  /** Show search suggestions */
  suggestions?: boolean;
  
  /** Popular searches */
  popularSearches?: string[];
}

/**
 * Mobile menu configuration
 */
export interface MobileConfig {
  /** Enable mobile menu */
  enabled?: boolean;
  
  /** Mobile menu style */
  style?: 'overlay' | 'slide' | 'push' | 'drawer';
  
  /** Animation direction */
  direction?: 'left' | 'right' | 'top' | 'bottom';
  
  /** Show logo in mobile menu */
  showLogo?: boolean;
  
  /** Show social links in mobile menu */
  showSocial?: boolean;
  
  /** Show CTA in mobile menu */
  showCTA?: boolean;
}

/**
 * Header layout variants
 */
export type HeaderVariant = 
  | 'standard'      // Standard horizontal layout
  | 'centered'      // Centered logo with nav sides
  | 'minimal'       // Clean minimal design
  | 'mega'          // Mega menu support
  | 'sidebar'       // Sidebar navigation
  | 'split'         // Split layout with CTA
  | 'transparent'   // Transparent overlay
  | 'sticky'        // Sticky header
  | 'compact'       // Compact height
  | 'extended';     // Extended with additional info

/**
 * Header style variants
 */
export type HeaderStyle = 
  | 'modern'        // Contemporary design
  | 'classic'       // Traditional style
  | 'minimal'       // Clean and simple
  | 'corporate'     // Professional business
  | 'creative'      // Artistic and unique
  | 'tech'          // Technology focused
  | 'elegant'       // Sophisticated design
  | 'bold';         // Strong visual impact

/**
 * Header theme variants
 */
export type HeaderTheme = 
  | 'light'         // Light background
  | 'dark'          // Dark background
  | 'primary'       // Primary brand colors
  | 'neutral'       // Neutral colors
  | 'gradient'      // Gradient background
  | 'glass'         // Glassmorphism effect
  | 'bordered'      // Bordered design
  | 'shadow';       // Drop shadow

/**
 * Header component props interface
 */
export interface HeaderProps extends BaseComponentProps {
  /** Logo configuration */
  logo?: LogoConfig;
  
  /** Navigation items */
  nav?: NavItem[];
  
  /** Navigation sections for mega menu */
  sections?: NavSection[];
  
  /** CTA buttons */
  cta?: HeaderCTA[];
  
  /** Social links */
  social?: SocialLink[];
  
  /** Search configuration */
  search?: HeaderSearch;
  
  /** Layout variant */
  variant?: HeaderVariant;
  
  /** Style variant */
  style?: HeaderStyle;
  
  /** Theme variant */
  theme?: HeaderTheme;
  
  /** Fixed/sticky header */
  fixed?: boolean;
  
  /** Transparent background */
  transparent?: boolean;
  
  /** Mobile configuration */
  mobile?: MobileConfig;
  
  /** Show separator line */
  showSeparator?: boolean;
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Center content */
  centered?: boolean;
  
  /** Header height */
  height?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Enable animations */
  animated?: boolean;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Active navigation item */
  activeItem?: string;
  
  /** Enable breadcrumbs */
  breadcrumbs?: boolean;
  
  /** Announcement bar */
  announcement?: {
    text: string;
    href?: string;
    dismissible?: boolean;
    variant?: 'info' | 'warning' | 'success' | 'error';
  };
  
  /** Language selector */
  language?: {
    enabled: boolean;
    current: string;
    options: Array<{
      code: string;
      name: string;
      flag?: string;
    }>;
  };
  
  /** User account menu */
  account?: {
    enabled: boolean;
    user?: {
      name: string;
      email?: string;
      avatar?: string;
    };
    items: NavItem[];
  };
  
  /** Shopping cart */
  cart?: {
    enabled: boolean;
    itemCount?: number;
    totalPrice?: string;
  };
  
  /** Custom spacing */
  spacing?: {
    x?: 'tight' | 'normal' | 'relaxed' | 'loose';
    y?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      hideNav?: boolean;
      hideSearch?: boolean;
      hideCTA?: boolean;
      logoSize?: 'sm' | 'md' | 'lg';
    };
    tablet?: {
      showFullNav?: boolean;
      compactSpacing?: boolean;
    };
  };
  
  /** Analytics tracking */
  analytics?: {
    trackNavClick?: boolean;
    trackCTAClick?: boolean;
    trackSearch?: boolean;
    trackMobileMenu?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  logoClassName?: string;
  navClassName?: string;
  ctaClassName?: string;
  mobileClassName?: string;
  
  /** SEO optimization */
  seo?: {
    skipLinks?: boolean;
    ariaLabel?: string;
    landmarkRole?: boolean;
  };
  
  /** Section ID for navigation */
  sectionId?: string;
}

/**
 * Header variant configuration
 */
export interface HeaderVariantConfig {
  container: string;
  inner: string;
  logo: string;
  nav: string;
  cta: string;
  mobile: string;
}

/**
 * Header style configuration
 */
export interface HeaderStyleConfig {
  container: string;
  logo: string;
  nav: string;
  navItem: string;
  cta: string;
  mobile: string;
  border: string;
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
  shadow: string;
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