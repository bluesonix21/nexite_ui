/**
 * @fileoverview TypeScript interfaces for Footer component
 * Comprehensive type definitions for footer navigation with multi-column layouts
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Footer link item interface
 */
export interface FooterLink {
  /** Unique identifier for the link */
  id: string;
  
  /** Link label */
  label: string;
  
  /** Link URL */
  href?: string;
  
  /** Click handler function name */
  onClick?: string;
  
  /** Icon name (Lucide icon) */
  icon?: string;
  
  /** Link description */
  description?: string;
  
  /** Featured/highlighted link */
  featured?: boolean;
  
  /** External link */
  external?: boolean;
  
  /** Open in new tab */
  target?: '_blank' | '_self';
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Footer column/section interface
 */
export interface FooterSection {
  /** Section identifier */
  id: string;
  
  /** Section title */
  title: string;
  
  /** Section description */
  description?: string;
  
  /** Section icon */
  icon?: string;
  
  /** Links in this section */
  links: FooterLink[];
  
  /** Featured section */
  featured?: boolean;
  
  /** Column span (for grid layouts) */
  colSpan?: number;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Social link configuration
 */
export interface FooterSocialLink {
  /** Platform name */
  platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin' | 'youtube' | 'github' | 'discord' | 'tiktok' | 'pinterest' | 'snapchat';
  
  /** Profile URL */
  href: string;
  
  /** Custom label */
  label?: string;
  
  /** Show platform name */
  showLabel?: boolean;
  
  /** Follow count */
  followCount?: string;
}

/**
 * Newsletter signup configuration
 */
export interface NewsletterConfig {
  /** Enable newsletter signup */
  enabled: boolean;
  
  /** Newsletter title */
  title?: string;
  
  /** Newsletter description */
  description?: string;
  
  /** Input placeholder */
  placeholder?: string;
  
  /** Submit button text */
  buttonText?: string;
  
  /** Form action URL */
  action?: string;
  
  /** Input name attribute */
  inputName?: string;
  
  /** Privacy policy link */
  privacyLink?: string;
  
  /** Success message */
  successMessage?: string;
  
  /** Show privacy disclaimer */
  showPrivacy?: boolean;
  
  /** Newsletter frequency */
  frequency?: string;
}

/**
 * Company information configuration
 */
export interface CompanyInfo {
  /** Company name */
  name?: string;
  
  /** Company description */
  description?: string;
  
  /** Company logo */
  logo?: {
    type: 'text' | 'image' | 'svg';
    text?: string;
    src?: string;
    alt?: string;
    svg?: string;
    width?: string;
    height?: string;
    className?: string;
  };
  
  /** Physical address */
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  };
  
  /** Contact information */
  contact?: {
    phone?: string;
    email?: string;
    fax?: string;
  };
  
  /** Business hours */
  hours?: {
    weekdays?: string;
    weekends?: string;
    timezone?: string;
  };
  
  /** Company registration */
  registration?: {
    number?: string;
    vatNumber?: string;
    jurisdiction?: string;
  };
}

/**
 * App download links
 */
export interface AppDownload {
  /** Platform name */
  platform: 'ios' | 'android' | 'windows' | 'mac';
  
  /** Download URL */
  href: string;
  
  /** Custom label */
  label?: string;
  
  /** App store badge image */
  badge?: string;
  
  /** QR code for download */
  qrCode?: string;
}

/**
 * Footer layout variants
 */
export type FooterVariant = 
  | 'standard'      // Standard multi-column layout
  | 'minimal'       // Clean minimal design
  | 'centered'      // Centered single column
  | 'split'         // Split layout with logo/links
  | 'stacked'       // Stacked sections
  | 'sidebar'       // Sidebar-style layout
  | 'newsletter'    // Newsletter-focused
  | 'compact'       // Compact single row
  | 'extended'      // Extended with extra info
  | 'creative';     // Creative/unique layout

/**
 * Footer style variants
 */
export type FooterStyle = 
  | 'modern'        // Contemporary design
  | 'classic'       // Traditional style
  | 'minimal'       // Clean and simple
  | 'corporate'     // Professional business
  | 'creative'      // Artistic and unique
  | 'tech'          // Technology focused
  | 'elegant'       // Sophisticated design
  | 'bold';         // Strong visual impact

/**
 * Footer theme variants
 */
export type FooterTheme = 
  | 'light'         // Light background
  | 'dark'          // Dark background
  | 'primary'       // Primary brand colors
  | 'neutral'       // Neutral colors
  | 'gradient'      // Gradient background
  | 'contrast'      // High contrast
  | 'monochrome'    // Black and white
  | 'branded';      // Brand-specific colors

/**
 * Footer component props interface
 */
export interface FooterProps extends BaseComponentProps {
  /** Company information */
  company?: CompanyInfo;
  
  /** Footer sections/columns */
  sections?: FooterSection[];
  
  /** Social media links */
  social?: FooterSocialLink[];
  
  /** Newsletter configuration */
  newsletter?: NewsletterConfig;
  
  /** App download links */
  appDownloads?: AppDownload[];
  
  /** Layout variant */
  variant?: FooterVariant;
  
  /** Style variant */
  style?: FooterStyle;
  
  /** Theme variant */
  theme?: FooterTheme;
  
  /** Copyright text */
  copyright?: string;
  
  /** Copyright year (auto-generated if not provided) */
  copyrightYear?: string;
  
  /** Legal links */
  legal?: FooterLink[];
  
  /** Language selector */
  languages?: {
    enabled: boolean;
    current: string;
    options: Array<{
      code: string;
      name: string;
      flag?: string;
    }>;
  };
  
  /** Currency selector */
  currencies?: {
    enabled: boolean;
    current: string;
    options: Array<{
      code: string;
      name: string;
      symbol: string;
    }>;
  };
  
  /** Trust badges/certifications */
  trustBadges?: Array<{
    name: string;
    image: string;
    alt: string;
    href?: string;
  }>;
  
  /** Payment methods */
  paymentMethods?: Array<{
    name: string;
    icon: string;
    alt: string;
  }>;
  
  /** Awards/certifications */
  awards?: Array<{
    name: string;
    image: string;
    alt: string;
    year?: string;
    href?: string;
  }>;
  
  /** Show back to top button */
  backToTop?: boolean;
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Center content */
  centered?: boolean;
  
  /** Enable animations */
  animated?: boolean;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Show separator line */
  showSeparator?: boolean;
  
  /** Sticky footer */
  sticky?: boolean;
  
  /** Custom spacing */
  spacing?: {
    top?: 'tight' | 'normal' | 'relaxed' | 'loose';
    bottom?: 'tight' | 'normal' | 'relaxed' | 'loose';
    sections?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      variant?: FooterVariant;
      stackSections?: boolean;
      hideNewsletter?: boolean;
      hideSocial?: boolean;
    };
    tablet?: {
      columns?: number;
      compactSpacing?: boolean;
    };
  };
  
  /** Analytics tracking */
  analytics?: {
    trackLinkClick?: boolean;
    trackNewsletterSignup?: boolean;
    trackSocialClick?: boolean;
    trackAppDownload?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  sectionClassName?: string;
  linkClassName?: string;
  socialClassName?: string;
  newsletterClassName?: string;
  copyrightClassName?: string;
  
  /** SEO optimization */
  seo?: {
    structuredData?: boolean;
    organizationSchema?: boolean;
    contactSchema?: boolean;
  };
  
  /** Section ID for navigation */
  sectionId?: string;
}

/**
 * Footer variant configuration
 */
export interface FooterVariantConfig {
  container: string;
  sections: string;
  section: string;
  bottom: string;
  copyright: string;
}

/**
 * Footer style configuration
 */
export interface FooterStyleConfig {
  container: string;
  section: string;
  sectionTitle: string;
  link: string;
  social: string;
  newsletter: string;
  copyright: string;
}

/**
 * Footer theme configuration
 */
export interface FooterThemeConfig {
  container: string;
  background: string;
  text: string;
  accent: string;
  border: string;
  input: string;
}

/**
 * Complete footer variants configuration
 */
export interface FooterVariants {
  layout: Record<FooterVariant, FooterVariantConfig>;
  style: Record<FooterStyle, FooterStyleConfig>;
  theme: Record<FooterTheme, FooterThemeConfig>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', any>;
}