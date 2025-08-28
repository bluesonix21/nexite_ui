/**
 * @fileoverview TypeScript interfaces for Cookie Consent Banner component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Cookie category configuration
 */
export interface CookieCategory {
  /** Category ID */
  id: string;
  
  /** Category name */
  name: string;
  
  /** Category description */
  description: string;
  
  /** Category icon */
  icon?: string;
  
  /** Is required (cannot be disabled) */
  required?: boolean;
  
  /** Default enabled state */
  defaultEnabled?: boolean;
  
  /** Cookies in this category */
  cookies?: CookieInfo[];
}

/**
 * Individual cookie information
 */
export interface CookieInfo {
  /** Cookie name */
  name: string;
  
  /** Cookie provider */
  provider?: string;
  
  /** Cookie purpose */
  purpose?: string;
  
  /** Cookie expiry */
  expiry?: string;
  
  /** Cookie type */
  type?: 'first-party' | 'third-party';
}

/**
 * Consent preferences
 */
export interface ConsentPreferences {
  /** Necessary cookies */
  necessary: boolean;
  
  /** Functional cookies */
  functional?: boolean;
  
  /** Analytics cookies */
  analytics?: boolean;
  
  /** Marketing cookies */
  marketing?: boolean;
  
  /** Custom categories */
  custom?: Record<string, boolean>;
  
  /** Consent timestamp */
  timestamp?: Date;
  
  /** Consent version */
  version?: string;
}

/**
 * Banner position configuration
 */
export interface BannerPosition {
  /** Position type */
  type: 'top' | 'bottom' | 'center' | 'corner' | 'floating';
  
  /** Horizontal alignment */
  horizontal?: 'left' | 'center' | 'right';
  
  /** Vertical alignment */
  vertical?: 'top' | 'center' | 'bottom';
  
  /** Offset from edges */
  offset?: {
    x?: number;
    y?: number;
  };
}

/**
 * Banner style configuration
 */
export interface BannerStyle {
  /** Style variant */
  variant: 'minimal' | 'detailed' | 'modal' | 'bar' | 'floating' | 'sidebar';
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'custom';
  
  /** Background style */
  background?: 'solid' | 'gradient' | 'glass' | 'blur';
  
  /** Text size */
  textSize?: 'xs' | 'sm' | 'md' | 'lg';
  
  /** Border radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /** Shadow */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Animation */
  animation?: 'none' | 'slide' | 'fade' | 'scale' | 'bounce';
  
  /** Custom colors */
  colors?: {
    background?: string;
    text?: string;
    primary?: string;
    secondary?: string;
    accent?: string;
  };
}

/**
 * Button configuration
 */
export interface ButtonConfig {
  /** Button text */
  text: string;
  
  /** Button style */
  style?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  
  /** Button size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Button icon */
  icon?: string;
  
  /** Button action */
  action?: 'accept-all' | 'reject-all' | 'save' | 'close' | 'manage' | 'custom';
  
  /** Custom click handler */
  onClick?: () => void;
}

/**
 * Legal links configuration
 */
export interface LegalLinks {
  /** Privacy policy link */
  privacyPolicy?: {
    text: string;
    url: string;
    target?: '_blank' | '_self';
  };
  
  /** Cookie policy link */
  cookiePolicy?: {
    text: string;
    url: string;
    target?: '_blank' | '_self';
  };
  
  /** Terms of service link */
  termsOfService?: {
    text: string;
    url: string;
    target?: '_blank' | '_self';
  };
  
  /** Custom links */
  custom?: Array<{
    text: string;
    url: string;
    target?: '_blank' | '_self';
  }>;
}

/**
 * Analytics configuration
 */
export interface AnalyticsConfig {
  /** Enable analytics tracking */
  enabled: boolean;
  
  /** Google Analytics ID */
  googleAnalytics?: string;
  
  /** Google Tag Manager ID */
  googleTagManager?: string;
  
  /** Facebook Pixel ID */
  facebookPixel?: string;
  
  /** Custom analytics scripts */
  customScripts?: Array<{
    id: string;
    src?: string;
    code?: string;
    category: string;
  }>;
}

/**
 * Storage configuration
 */
export interface StorageConfig {
  /** Storage type */
  type: 'cookie' | 'localStorage' | 'sessionStorage';
  
  /** Storage key */
  key?: string;
  
  /** Expiry days */
  expiryDays?: number;
  
  /** Domain */
  domain?: string;
  
  /** Path */
  path?: string;
  
  /** Secure flag */
  secure?: boolean;
  
  /** SameSite attribute */
  sameSite?: 'strict' | 'lax' | 'none';
}

/**
 * Compliance configuration
 */
export interface ComplianceConfig {
  /** GDPR compliance */
  gdpr?: boolean;
  
  /** CCPA compliance */
  ccpa?: boolean;
  
  /** Required consent before loading scripts */
  requireConsent?: boolean;
  
  /** Auto-accept after delay */
  autoAccept?: {
    enabled: boolean;
    delay?: number;
  };
  
  /** Geo-targeting */
  geoTargeting?: {
    enabled: boolean;
    regions?: string[];
    defaultBehavior?: 'show' | 'hide' | 'auto-accept';
  };
}

/**
 * Cookie Consent Banner component properties
 */
export interface CookieConsentProps extends BaseComponentProps {
  /** Banner title */
  title?: string;
  
  /** Banner description */
  description?: string;
  
  /** Cookie categories */
  categories?: CookieCategory[];
  
  /** Position configuration */
  position?: BannerPosition;
  
  /** Style configuration */
  style?: BannerStyle;
  
  /** Button configurations */
  buttons?: {
    acceptAll?: ButtonConfig;
    rejectAll?: ButtonConfig;
    acceptSelected?: ButtonConfig;
    manage?: ButtonConfig;
    close?: ButtonConfig;
  };
  
  /** Legal links */
  legalLinks?: LegalLinks;
  
  /** Analytics configuration */
  analytics?: AnalyticsConfig;
  
  /** Storage configuration */
  storage?: StorageConfig;
  
  /** Compliance configuration */
  compliance?: ComplianceConfig;
  
  /** Show cookie details */
  showDetails?: boolean;
  
  /** Show cookie count */
  showCookieCount?: boolean;
  
  /** Show last updated date */
  showLastUpdated?: boolean;
  
  /** Last updated date */
  lastUpdated?: Date | string;
  
  /** Logo */
  logo?: {
    src: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  
  /** Custom icon */
  icon?: string;
  
  /** Dismissible */
  dismissible?: boolean;
  
  /** Block page scroll */
  blockScroll?: boolean;
  
  /** Show backdrop */
  showBackdrop?: boolean;
  
  /** Backdrop blur */
  backdropBlur?: boolean;
  
  /** Container classes */
  containerClassName?: string;
  
  /** Banner ID */
  bannerId?: string;
  
  /** Event handlers */
  onAcceptAll?: (preferences: ConsentPreferences) => void;
  onRejectAll?: (preferences: ConsentPreferences) => void;
  onSavePreferences?: (preferences: ConsentPreferences) => void;
  onManagePreferences?: () => void;
  onClose?: () => void;
  onChange?: (category: string, enabled: boolean) => void;
  onShow?: () => void;
  onHide?: () => void;
  
  /** Custom render functions */
  renderCustomContent?: () => string;
  renderCustomButtons?: () => string;
}

/**
 * Cookie consent preset configuration
 */
export interface ConsentPreset {
  name: string;
  description: string;
  config: {
    categories: CookieCategory[];
    position: BannerPosition;
    style: BannerStyle;
    buttons: CookieConsentProps['buttons'];
  };
}

/**
 * Cookie consent state
 */
export interface ConsentState {
  /** Is banner visible */
  isVisible: boolean;
  
  /** Is preferences modal open */
  isModalOpen: boolean;
  
  /** Current preferences */
  preferences: ConsentPreferences;
  
  /** Has user interacted */
  hasInteracted: boolean;
  
  /** Is loading */
  isLoading: boolean;
}