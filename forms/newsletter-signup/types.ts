/**
 * @fileoverview TypeScript interfaces for Newsletter Signup component
 * Professional newsletter subscription forms
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Form field configuration
 */
export interface NewsletterField {
  /** Field type */
  type: 'email' | 'name' | 'phone' | 'text' | 'select' | 'checkbox';
  
  /** Field name/id */
  name: string;
  
  /** Field label */
  label: string;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Is field required */
  required?: boolean;
  
  /** Field validation */
  validation?: {
    pattern?: string;
    minLength?: number;
    maxLength?: number;
    custom?: string; // Function name
  };
  
  /** Field options (for select) */
  options?: {
    value: string;
    label: string;
  }[];
  
  /** Default value */
  defaultValue?: string;
  
  /** Field description/help text */
  description?: string;
  
  /** Field width */
  width?: 'full' | 'half' | 'third' | 'quarter';
  
  /** Icon */
  icon?: string;
  
  /** Custom CSS class */
  className?: string;
}

/**
 * Newsletter signup layout variants
 */
export type NewsletterLayout = 
  | 'inline'           // Horizontal inline form
  | 'stacked'          // Vertical stacked form
  | 'card'             // Card container
  | 'modal'            // Modal popup
  | 'sidebar'          // Sidebar form
  | 'footer'           // Footer form
  | 'popup'            // Popup/toast form
  | 'embedded';        // Embedded form

/**
 * Newsletter signup style variants
 */
export type NewsletterStyle = 
  | 'modern'           // Clean modern design
  | 'minimal'          // Minimalistic
  | 'bordered'         // With borders
  | 'filled'           // Filled background
  | 'floating'         // Floating labels
  | 'rounded'          // Rounded corners
  | 'gradient'         // Gradient background
  | 'glassmorphic';    // Glass morphism

/**
 * Newsletter signup size variants
 */
export type NewsletterSize = 
  | 'sm'               // Small form
  | 'md'               // Medium form
  | 'lg'               // Large form
  | 'xl';              // Extra large form

/**
 * Success/confirmation configuration
 */
export interface SuccessConfig {
  /** Success message */
  message: string;
  
  /** Success action type */
  action?: 'redirect' | 'download' | 'modal' | 'inline';
  
  /** Action target URL/file */
  actionTarget?: string;
  
  /** Success icon */
  icon?: string;
  
  /** Auto hide duration (ms) */
  autoHide?: number;
  
  /** Additional buttons */
  buttons?: {
    label: string;
    action: string; // Function name
    style?: 'primary' | 'secondary';
  }[];
}

/**
 * Newsletter signup component props
 */
export interface NewsletterSignupProps extends BaseComponentProps {
  /** Form fields configuration */
  fields?: NewsletterField[];
  
  /** Layout variant */
  layout?: NewsletterLayout;
  
  /** Visual style */
  style?: NewsletterStyle;
  
  /** Form size */
  size?: NewsletterSize;
  
  /** Form title */
  title?: string;
  
  /** Form subtitle */
  subtitle?: string;
  
  /** Form description */
  description?: string;
  
  /** Submit button text */
  submitText?: string;
  
  /** Loading text */
  loadingText?: string;
  
  /** Submit button icon */
  submitIcon?: string;
  
  /** Privacy policy text/link */
  privacyText?: string;
  
  /** Privacy policy URL */
  privacyUrl?: string;
  
  /** Terms of service text/link */
  termsText?: string;
  
  /** Terms of service URL */
  termsUrl?: string;
  
  /** Show social proof */
  showSocialProof?: boolean;
  
  /** Social proof text */
  socialProofText?: string;
  
  /** Subscriber count */
  subscriberCount?: number;
  
  /** Show benefits list */
  showBenefits?: boolean;
  
  /** Benefits/features list */
  benefits?: string[];
  
  /** Success configuration */
  successConfig?: SuccessConfig;
  
  /** Form validation */
  validation?: {
    /** Enable real-time validation */
    realtime?: boolean;
    
    /** Show error messages */
    showErrors?: boolean;
    
    /** Custom validation function */
    customValidator?: string; // Function name
  };
  
  /** Form submission */
  submission?: {
    /** Form action URL */
    action?: string;
    
    /** HTTP method */
    method?: 'GET' | 'POST';
    
    /** Submit handler function */
    onSubmit?: string; // Function name
    
    /** Success handler function */
    onSuccess?: string; // Function name
    
    /** Error handler function */
    onError?: string; // Function name
    
    /** Enable AJAX submission */
    ajax?: boolean;
  };
  
  /** Auto-focus first field */
  autoFocus?: boolean;
  
  /** Show required indicators */
  showRequired?: boolean;
  
  /** Required indicator */
  requiredIndicator?: string;
  
  /** Form alignment */
  alignment?: 'left' | 'center' | 'right';
  
  /** Enable animations */
  enableAnimations?: boolean;
  
  /** Background configuration */
  background?: {
    type: 'color' | 'gradient' | 'image' | 'pattern';
    value: string;
  };
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Enable keyboard shortcuts */
  keyboardShortcuts?: boolean;
  
  /** Show progress indicator */
  showProgress?: boolean;
  
  /** Multi-step configuration */
  multiStep?: {
    enabled: boolean;
    steps: {
      title: string;
      fields: string[]; // Field names
    }[];
  };
  
  /** GDPR compliance */
  gdpr?: {
    enabled: boolean;
    consentText: string;
    required: boolean;
  };
  
  /** A/B testing */
  variant?: string;
  
  /** Loading state */
  loading?: boolean;
  
  /** Error state */
  error?: string;
  
  /** Success state */
  success?: boolean;
  
  /** Custom CSS classes */
  containerClassName?: string;
  formClassName?: string;
  fieldClassName?: string;
  buttonClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onFieldChange?: string; // Function name
  onFieldFocus?: string; // Function name
  onFieldBlur?: string; // Function name
  onValidationError?: string; // Function name
  onFormReset?: string; // Function name
}

/**
 * Complete newsletter signup variants
 */
export interface NewsletterSignupVariants {
  layout: Record<NewsletterLayout, any>;
  style: Record<NewsletterStyle, any>;
  size: Record<NewsletterSize, any>;
}