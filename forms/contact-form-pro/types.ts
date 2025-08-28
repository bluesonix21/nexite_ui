/**
 * @fileoverview TypeScript interfaces for Contact Form Pro component
 * Advanced contact forms with multiple field types and features
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Form field configuration
 */
export interface ContactField {
  /** Field type */
  type: 'text' | 'email' | 'phone' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'file' | 'date' | 'time' | 'number' | 'url' | 'range';
  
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
    min?: number;
    max?: number;
    fileTypes?: string[];
    maxFileSize?: number; // MB
    custom?: string; // Function name
  };
  
  /** Field options (for select/radio) */
  options?: {
    value: string;
    label: string;
    disabled?: boolean;
  }[];
  
  /** Default value */
  defaultValue?: string | string[];
  
  /** Field description/help text */
  description?: string;
  
  /** Field width */
  width?: 'full' | 'half' | 'third' | 'quarter' | 'two-thirds';
  
  /** Icon */
  icon?: string;
  
  /** Field section */
  section?: string;
  
  /** Show character count */
  showCharCount?: boolean;
  
  /** Conditional logic */
  conditional?: {
    field: string;
    operator: 'equals' | 'not-equals' | 'contains' | 'not-contains';
    value: string;
  };
  
  /** Custom CSS class */
  className?: string;
  
  /** Field attributes */
  attributes?: Record<string, string>;
  
  /** Auto-complete */
  autoComplete?: string;
  
  /** Field group */
  group?: string;
}

/**
 * Form section configuration
 */
export interface FormSection {
  /** Section ID */
  id: string;
  
  /** Section title */
  title: string;
  
  /** Section description */
  description?: string;
  
  /** Section icon */
  icon?: string;
  
  /** Section fields */
  fields: string[]; // Field names
  
  /** Section is collapsible */
  collapsible?: boolean;
  
  /** Section is collapsed by default */
  collapsed?: boolean;
  
  /** Section order */
  order?: number;
  
  /** Custom CSS class */
  className?: string;
}

/**
 * Contact form layout variants
 */
export type ContactLayout = 
  | 'single-column'    // Single column layout
  | 'two-column'       // Two column layout
  | 'multi-step'       // Multi-step wizard
  | 'accordion'        // Accordion sections
  | 'tabs'             // Tabbed sections
  | 'card'             // Card-based layout
  | 'minimal'          // Minimal inline layout
  | 'sidebar';         // Sidebar layout

/**
 * Contact form style variants
 */
export type ContactStyle = 
  | 'modern'           // Clean modern design
  | 'minimal'          // Minimalistic
  | 'bordered'         // With borders
  | 'filled'           // Filled background
  | 'floating'         // Floating labels
  | 'rounded'          // Rounded corners
  | 'shadowed'         // With shadows
  | 'glassmorphic';    // Glass morphism

/**
 * Contact form size variants
 */
export type ContactSize = 
  | 'sm'               // Small form
  | 'md'               // Medium form
  | 'lg'               // Large form
  | 'xl';              // Extra large form

/**
 * Form submission configuration
 */
export interface SubmissionConfig {
  /** Form action URL */
  action?: string;
  
  /** HTTP method */
  method?: 'GET' | 'POST';
  
  /** Enable AJAX submission */
  ajax?: boolean;
  
  /** Submit handler function */
  onSubmit?: string; // Function name
  
  /** Success handler function */
  onSuccess?: string; // Function name
  
  /** Error handler function */
  onError?: string; // Function name
  
  /** File upload configuration */
  fileUpload?: {
    endpoint?: string;
    maxFiles?: number;
    maxTotalSize?: number; // MB
    allowedTypes?: string[];
    uploadOnSelect?: boolean;
  };
  
  /** Form data processing */
  dataProcessing?: {
    sanitize?: boolean;
    encrypt?: boolean;
    format?: 'json' | 'formdata' | 'urlencoded';
  };
  
  /** Anti-spam configuration */
  antiSpam?: {
    captcha?: boolean;
    honeypot?: boolean;
    rateLimit?: number; // requests per minute
  };
}

/**
 * Notification configuration
 */
export interface NotificationConfig {
  /** Email notifications */
  email?: {
    to: string[];
    cc?: string[];
    bcc?: string[];
    subject?: string;
    template?: string;
    replyTo?: string;
  };
  
  /** Auto-responder */
  autoResponder?: {
    enabled: boolean;
    subject?: string;
    template?: string;
    delay?: number; // minutes
  };
  
  /** Webhook notifications */
  webhook?: {
    url: string;
    headers?: Record<string, string>;
    retries?: number;
  };
  
  /** SMS notifications */
  sms?: {
    to: string[];
    template?: string;
  };
}

/**
 * Success configuration
 */
export interface ContactSuccessConfig {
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
  
  /** Show form again */
  showFormAgain?: boolean;
}

/**
 * Contact Form Pro component props
 */
export interface ContactFormProProps extends BaseComponentProps {
  /** Form fields configuration */
  fields?: ContactField[];
  
  /** Form sections configuration */
  sections?: FormSection[];
  
  /** Layout variant */
  layout?: ContactLayout;
  
  /** Visual style */
  style?: ContactStyle;
  
  /** Form size */
  size?: ContactSize;
  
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
  
  /** Reset button text */
  resetText?: string;
  
  /** Save draft button text */
  saveDraftText?: string;
  
  /** Submit button icon */
  submitIcon?: string;
  
  /** Form submission configuration */
  submission?: SubmissionConfig;
  
  /** Notification configuration */
  notifications?: NotificationConfig;
  
  /** Success configuration */
  successConfig?: ContactSuccessConfig;
  
  /** Form validation */
  validation?: {
    /** Enable real-time validation */
    realtime?: boolean;
    
    /** Show error messages */
    showErrors?: boolean;
    
    /** Custom validation function */
    customValidator?: string; // Function name
    
    /** Required field indicator */
    requiredIndicator?: string;
    
    /** Show required fields */
    showRequired?: boolean;
  };
  
  /** Enable form sections */
  enableSections?: boolean;
  
  /** Enable multi-step */
  enableMultiStep?: boolean;
  
  /** Step navigation */
  stepNavigation?: {
    showProgress?: boolean;
    showStepNumbers?: boolean;
    allowSkip?: boolean;
    saveProgress?: boolean;
  };
  
  /** Enable file uploads */
  enableFileUploads?: boolean;
  
  /** Show progress bar */
  showProgress?: boolean;
  
  /** Enable draft saving */
  enableDraftSave?: boolean;
  
  /** Auto-save drafts */
  autoSaveDrafts?: boolean;
  
  /** Auto-save interval (ms) */
  autoSaveInterval?: number;
  
  /** Enable form analytics */
  enableAnalytics?: boolean;
  
  /** Form alignment */
  alignment?: 'left' | 'center' | 'right';
  
  /** Enable animations */
  enableAnimations?: boolean;
  
  /** Auto-focus first field */
  autoFocus?: boolean;
  
  /** Show form footer */
  showFooter?: boolean;
  
  /** Footer content */
  footerContent?: string;
  
  /** Privacy policy text/link */
  privacyText?: string;
  
  /** Privacy policy URL */
  privacyUrl?: string;
  
  /** Terms of service text/link */
  termsText?: string;
  
  /** Terms of service URL */
  termsUrl?: string;
  
  /** GDPR compliance */
  gdpr?: {
    enabled: boolean;
    consentText: string;
    required: boolean;
  };
  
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
  
  /** Form state */
  loading?: boolean;
  error?: string;
  success?: boolean;
  
  /** Custom CSS classes */
  containerClassName?: string;
  formClassName?: string;
  fieldClassName?: string;
  buttonClassName?: string;
  sectionClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onFieldChange?: string; // Function name
  onFieldFocus?: string; // Function name
  onFieldBlur?: string; // Function name
  onSectionChange?: string; // Function name
  onStepChange?: string; // Function name
  onValidationError?: string; // Function name
  onFormReset?: string; // Function name
  onDraftSave?: string; // Function name
  onDraftLoad?: string; // Function name
  onFileUpload?: string; // Function name
}

/**
 * Complete contact form pro variants
 */
export interface ContactFormProVariants {
  layout: Record<ContactLayout, any>;
  style: Record<ContactStyle, any>;
  size: Record<ContactSize, any>;
}