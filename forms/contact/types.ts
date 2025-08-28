/**
 * @fileoverview TypeScript interfaces for Contact component
 * Comprehensive type definitions for contact sections with forms and contact information
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Contact form field interface
 */
export interface ContactField {
  /** Field identifier */
  id: string;
  
  /** Field type */
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'file' | 'date' | 'number';
  
  /** Field label */
  label: string;
  
  /** Field name attribute */
  name: string;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Field is required */
  required?: boolean;
  
  /** Field validation pattern */
  pattern?: string;
  
  /** Minimum length */
  minLength?: number;
  
  /** Maximum length */
  maxLength?: number;
  
  /** Field description/help text */
  description?: string;
  
  /** Select options (for select/radio fields) */
  options?: Array<{
    value: string;
    label: string;
    disabled?: boolean;
  }>;
  
  /** Default value */
  defaultValue?: string;
  
  /** Field width (for layout) */
  width?: 'full' | 'half' | 'third' | 'quarter';
  
  /** Field icon */
  icon?: string;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Field validation rules */
  validation?: {
    required?: boolean;
    email?: boolean;
    phone?: boolean;
    url?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    custom?: string;
  };
}

/**
 * Contact method interface
 */
export interface ContactMethod {
  /** Method identifier */
  id: string;
  
  /** Method type */
  type: 'phone' | 'email' | 'chat' | 'form' | 'address' | 'social' | 'whatsapp' | 'telegram' | 'skype';
  
  /** Method label */
  label: string;
  
  /** Contact value (phone, email, etc.) */
  value: string;
  
  /** Method description */
  description?: string;
  
  /** Method icon */
  icon?: string;
  
  /** Link URL */
  href?: string;
  
  /** Available hours */
  hours?: string;
  
  /** Response time */
  responseTime?: string;
  
  /** Method is primary */
  primary?: boolean;
  
  /** Method is available */
  available?: boolean;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Office location interface
 */
export interface OfficeLocation {
  /** Location identifier */
  id: string;
  
  /** Office name */
  name: string;
  
  /** Office type */
  type?: 'headquarters' | 'branch' | 'remote' | 'coworking' | 'warehouse';
  
  /** Office address */
  address: {
    street: string;
    city: string;
    state?: string;
    zip?: string;
    country: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  
  /** Contact information */
  contact: {
    phone?: string;
    email?: string;
    fax?: string;
  };
  
  /** Business hours */
  hours: {
    weekdays?: string;
    saturday?: string;
    sunday?: string;
    timezone?: string;
    notes?: string;
  };
  
  /** Office image */
  image?: string;
  
  /** Office description */
  description?: string;
  
  /** Office services */
  services?: string[];
  
  /** Featured location */
  featured?: boolean;
  
  /** Directions link */
  directionsUrl?: string;
}

/**
 * Team member contact interface
 */
export interface TeamContact {
  /** Member identifier */
  id: string;
  
  /** Member name */
  name: string;
  
  /** Job title */
  title: string;
  
  /** Department */
  department?: string;
  
  /** Profile photo */
  photo?: string;
  
  /** Contact methods */
  contact: {
    email?: string;
    phone?: string;
    extension?: string;
    mobile?: string;
  };
  
  /** Bio/description */
  bio?: string;
  
  /** Expertise areas */
  expertise?: string[];
  
  /** Languages spoken */
  languages?: string[];
  
  /** Social links */
  social?: Array<{
    platform: string;
    url: string;
  }>;
  
  /** Available hours */
  availability?: string;
  
  /** Preferred contact method */
  preferredContact?: string;
}

/**
 * Map configuration interface
 */
export interface MapConfig {
  /** Enable map display */
  enabled: boolean;
  
  /** Map provider */
  provider?: 'google' | 'mapbox' | 'openstreetmap' | 'apple';
  
  /** API key */
  apiKey?: string;
  
  /** Map center coordinates */
  center?: {
    lat: number;
    lng: number;
  };
  
  /** Zoom level */
  zoom?: number;
  
  /** Map style */
  style?: string;
  
  /** Show markers */
  showMarkers?: boolean;
  
  /** Custom marker icon */
  markerIcon?: string;
  
  /** Enable directions */
  enableDirections?: boolean;
  
  /** Map height */
  height?: string;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Contact layout variants
 */
export type ContactVariant = 
  | 'standard'      // Standard contact layout
  | 'split'         // Split form and info
  | 'centered'      // Centered single column
  | 'sidebar'       // Sidebar layout
  | 'cards'         // Card-based layout
  | 'minimal'       // Minimal contact form
  | 'detailed'      // Detailed with map/locations
  | 'team'          // Team contact cards
  | 'locations'     // Multiple office locations
  | 'embedded';     // Embedded contact widget

/**
 * Contact style variants
 */
export type ContactStyle = 
  | 'modern'        // Contemporary design
  | 'classic'       // Traditional style
  | 'minimal'       // Clean and simple
  | 'corporate'     // Professional business
  | 'creative'      // Artistic and unique
  | 'tech'          // Technology focused
  | 'elegant'       // Sophisticated design
  | 'friendly';     // Approachable design

/**
 * Contact theme variants
 */
export type ContactTheme = 
  | 'light'         // Light background
  | 'dark'          // Dark background
  | 'primary'       // Primary brand colors
  | 'neutral'       // Neutral colors
  | 'gradient'      // Gradient background
  | 'branded'       // Brand-specific colors
  | 'professional'  // Professional theme
  | 'warm';         // Warm, welcoming colors

/**
 * Contact component props interface
 */
export interface ContactProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Contact form configuration */
  form?: {
    enabled: boolean;
    title?: string;
    description?: string;
    fields: ContactField[];
    submitText?: string;
    action?: string;
    method?: 'GET' | 'POST';
    enctype?: string;
    successMessage?: string;
    errorMessage?: string;
    redirectUrl?: string;
    honeypot?: boolean;
    captcha?: {
      enabled: boolean;
      provider?: 'recaptcha' | 'hcaptcha' | 'turnstile';
      siteKey?: string;
    };
  };
  
  /** Contact methods */
  contactMethods?: ContactMethod[];
  
  /** Office locations */
  locations?: OfficeLocation[];
  
  /** Team contacts */
  team?: TeamContact[];
  
  /** Map configuration */
  map?: MapConfig;
  
  /** Layout variant */
  variant?: ContactVariant;
  
  /** Style variant */
  style?: ContactStyle;
  
  /** Theme variant */
  theme?: ContactTheme;
  
  /** Show contact hours */
  showHours?: boolean;
  
  /** Show response times */
  showResponseTimes?: boolean;
  
  /** Show social links */
  showSocialLinks?: boolean;
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Center content */
  centered?: boolean;
  
  /** Enable animations */
  animated?: boolean;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Emergency contact */
  emergencyContact?: {
    enabled: boolean;
    phone: string;
    label: string;
    description: string;
    hours: string;
  };
  
  /** FAQ link */
  faqLink?: {
    enabled: boolean;
    text: string;
    href: string;
  };
  
  /** Support tickets */
  supportTickets?: {
    enabled: boolean;
    text: string;
    href: string;
    description: string;
  };
  
  /** Live chat */
  liveChat?: {
    enabled: boolean;
    provider?: string;
    available: boolean;
    responseTime?: string;
  };
  
  /** Custom spacing */
  spacing?: {
    section?: 'tight' | 'normal' | 'relaxed' | 'loose';
    form?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      variant?: ContactVariant;
      hideMap?: boolean;
      stackLayout?: boolean;
      compactForm?: boolean;
    };
    tablet?: {
      columns?: number;
      formWidth?: string;
    };
  };
  
  /** Analytics tracking */
  analytics?: {
    trackFormSubmit?: boolean;
    trackContactClick?: boolean;
    trackMapInteraction?: boolean;
    trackTeamContact?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  formClassName?: string;
  contactMethodClassName?: string;
  locationClassName?: string;
  teamClassName?: string;
  mapClassName?: string;
  
  /** SEO optimization */
  seo?: {
    structuredData?: boolean;
    contactSchema?: boolean;
    organizationSchema?: boolean;
  };
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** Accessibility options */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Contact variant configuration
 */
export interface ContactVariantConfig {
  container: string;
  layout: string;
  form: string;
  info: string;
  map: string;
}

/**
 * Contact style configuration
 */
export interface ContactStyleConfig {
  container: string;
  form: string;
  field: string;
  button: string;
  contactMethod: string;
  location: string;
  team: string;
}

/**
 * Contact theme configuration
 */
export interface ContactThemeConfig {
  container: string;
  background: string;
  text: string;
  accent: string;
  border: string;
  form: string;
}

/**
 * Complete contact variants configuration
 */
export interface ContactVariants {
  layout: Record<ContactVariant, ContactVariantConfig>;
  style: Record<ContactStyle, ContactStyleConfig>;
  theme: Record<ContactTheme, ContactThemeConfig>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', any>;
}