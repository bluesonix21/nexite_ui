/**
 * @fileoverview TypeScript interfaces for Advanced Contact Form component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Form field configuration
 */
export interface ContactFormField {
  /** Field ID */
  id: string;
  
  /** Field name */
  name: string;
  
  /** Field label */
  label: string;
  
  /** Field type */
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'file' | 'date' | 'time' | 'number' | 'url' | 'rating' | 'toggle';
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Field value */
  value?: any;
  
  /** Default value */
  defaultValue?: any;
  
  /** Required field */
  required?: boolean;
  
  /** Field validation rules */
  validation?: FieldValidation;
  
  /** Field icon */
  icon?: string;
  
  /** Help text */
  helpText?: string;
  
  /** Error message */
  errorMessage?: string;
  
  /** Success message */
  successMessage?: string;
  
  /** Field options (for select, radio, checkbox) */
  options?: FieldOption[];
  
  /** Multiple selection */
  multiple?: boolean;
  
  /** Min value/length */
  min?: number;
  
  /** Max value/length */
  max?: number;
  
  /** Step value (for number) */
  step?: number;
  
  /** Pattern (regex) */
  pattern?: string;
  
  /** Auto-complete */
  autoComplete?: string;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Read-only state */
  readonly?: boolean;
  
  /** Field width */
  width?: 'full' | 'half' | 'third' | 'quarter' | 'auto';
  
  /** Rows (for textarea) */
  rows?: number;
  
  /** Accept file types (for file) */
  accept?: string;
  
  /** Max file size (bytes) */
  maxFileSize?: number;
  
  /** Conditional display */
  conditional?: {
    field: string;
    operator: 'equals' | 'not_equals' | 'contains' | 'greater_than' | 'less_than';
    value: any;
  };
}

/**
 * Field option
 */
export interface FieldOption {
  /** Option value */
  value: string | number;
  
  /** Option label */
  label: string;
  
  /** Option icon */
  icon?: string;
  
  /** Option description */
  description?: string;
  
  /** Disabled state */
  disabled?: boolean;
}

/**
 * Field validation rules
 */
export interface FieldValidation {
  /** Required validation */
  required?: {
    value: boolean;
    message?: string;
  };
  
  /** Min length validation */
  minLength?: {
    value: number;
    message?: string;
  };
  
  /** Max length validation */
  maxLength?: {
    value: number;
    message?: string;
  };
  
  /** Min value validation */
  min?: {
    value: number;
    message?: string;
  };
  
  /** Max value validation */
  max?: {
    value: number;
    message?: string;
  };
  
  /** Pattern validation */
  pattern?: {
    value: string | RegExp;
    message?: string;
  };
  
  /** Email validation */
  email?: {
    value: boolean;
    message?: string;
  };
  
  /** URL validation */
  url?: {
    value: boolean;
    message?: string;
  };
  
  /** Phone validation */
  phone?: {
    value: boolean;
    message?: string;
  };
  
  /** Custom validation */
  custom?: {
    validator: (value: any, formData?: any) => boolean | string;
    message?: string;
  };
}

/**
 * Form layout configuration
 */
export interface FormLayout {
  /** Layout type */
  type: 'single' | 'multi-column' | 'stepped' | 'tabs' | 'accordion' | 'floating';
  
  /** Number of columns */
  columns?: 1 | 2 | 3 | 4;
  
  /** Gap between fields */
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Label position */
  labelPosition?: 'top' | 'left' | 'floating' | 'inline';
  
  /** Field alignment */
  alignment?: 'left' | 'center' | 'right';
  
  /** Responsive breakpoints */
  responsive?: boolean;
}

/**
 * Form style configuration
 */
export interface FormStyle {
  /** Style variant */
  variant: 'default' | 'outlined' | 'filled' | 'underlined' | 'ghost' | 'glass' | 'neumorphic';
  
  /** Color scheme */
  colorScheme?: 'light' | 'dark' | 'auto';
  
  /** Size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Corner radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /** Shadow */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Border style */
  border?: 'none' | 'solid' | 'dashed' | 'gradient';
  
  /** Focus style */
  focusStyle?: 'ring' | 'border' | 'shadow' | 'glow';
  
  /** Error style */
  errorStyle?: 'border' | 'background' | 'text' | 'all';
  
  /** Success style */
  successStyle?: 'border' | 'background' | 'text' | 'all';
}

/**
 * Form step (for multi-step forms)
 */
export interface FormStep {
  /** Step ID */
  id: string;
  
  /** Step title */
  title: string;
  
  /** Step subtitle */
  subtitle?: string;
  
  /** Step description */
  description?: string;
  
  /** Step icon */
  icon?: string;
  
  /** Step fields */
  fields: ContactFormField[];
  
  /** Step validation */
  validation?: () => boolean | Promise<boolean>;
  
  /** Optional step */
  optional?: boolean;
}

/**
 * Captcha configuration
 */
export interface CaptchaConfig {
  /** Enable captcha */
  enabled: boolean;
  
  /** Captcha type */
  type?: 'recaptcha' | 'hcaptcha' | 'custom' | 'math' | 'image';
  
  /** Site key */
  siteKey?: string;
  
  /** Theme */
  theme?: 'light' | 'dark';
  
  /** Size */
  size?: 'normal' | 'compact' | 'invisible';
  
  /** Custom challenge */
  customChallenge?: () => { question: string; answer: string };
}

/**
 * File upload configuration
 */
export interface FileUploadConfig {
  /** Enable file upload */
  enabled: boolean;
  
  /** Max file size (MB) */
  maxSize?: number;
  
  /** Max files */
  maxFiles?: number;
  
  /** Accepted file types */
  acceptedTypes?: string[];
  
  /** Upload endpoint */
  endpoint?: string;
  
  /** Show preview */
  showPreview?: boolean;
  
  /** Drag and drop */
  dragDrop?: boolean;
  
  /** Multiple files */
  multiple?: boolean;
}

/**
 * Integration configuration
 */
export interface FormIntegration {
  /** Integration type */
  type?: 'email' | 'api' | 'webhook' | 'database' | 'custom';
  
  /** Endpoint URL */
  endpoint?: string;
  
  /** HTTP method */
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH';
  
  /** Headers */
  headers?: Record<string, string>;
  
  /** API key */
  apiKey?: string;
  
  /** Success redirect */
  successRedirect?: string;
  
  /** Error redirect */
  errorRedirect?: string;
  
  /** Custom handler */
  customHandler?: (data: any) => Promise<any>;
}

/**
 * Notification configuration
 */
export interface NotificationConfig {
  /** Email notifications */
  email?: {
    enabled: boolean;
    to?: string[];
    cc?: string[];
    bcc?: string[];
    subject?: string;
    template?: string;
  };
  
  /** SMS notifications */
  sms?: {
    enabled: boolean;
    to?: string[];
    template?: string;
  };
  
  /** Push notifications */
  push?: {
    enabled: boolean;
    title?: string;
    body?: string;
  };
  
  /** Slack notifications */
  slack?: {
    enabled: boolean;
    webhook?: string;
    channel?: string;
  };
}

/**
 * Auto-save configuration
 */
export interface AutoSaveConfig {
  /** Enable auto-save */
  enabled: boolean;
  
  /** Save interval (ms) */
  interval?: number;
  
  /** Save to */
  storage?: 'local' | 'session' | 'api';
  
  /** Storage key */
  key?: string;
  
  /** API endpoint */
  endpoint?: string;
}

/**
 * Analytics configuration
 */
export interface AnalyticsConfig {
  /** Enable analytics */
  enabled: boolean;
  
  /** Track events */
  trackEvents?: boolean;
  
  /** Track errors */
  trackErrors?: boolean;
  
  /** Track abandonment */
  trackAbandonment?: boolean;
  
  /** Google Analytics ID */
  gaId?: string;
  
  /** Custom events */
  customEvents?: {
    onStart?: () => void;
    onComplete?: () => void;
    onError?: () => void;
    onFieldChange?: (field: string) => void;
  };
}

/**
 * Advanced Contact Form component properties
 */
export interface ContactFormProps extends BaseComponentProps {
  /** Form title */
  title?: string;
  
  /** Form subtitle */
  subtitle?: string;
  
  /** Form description */
  description?: string;
  
  /** Form fields */
  fields: ContactFormField[];
  
  /** Form steps (for multi-step) */
  steps?: FormStep[];
  
  /** Layout configuration */
  layout?: FormLayout;
  
  /** Style configuration */
  style?: FormStyle;
  
  /** Captcha configuration */
  captcha?: CaptchaConfig;
  
  /** File upload configuration */
  fileUpload?: FileUploadConfig;
  
  /** Integration configuration */
  integration?: FormIntegration;
  
  /** Notification configuration */
  notifications?: NotificationConfig;
  
  /** Auto-save configuration */
  autoSave?: AutoSaveConfig;
  
  /** Analytics configuration */
  analytics?: AnalyticsConfig;
  
  /** Submit button text */
  submitText?: string;
  
  /** Submit button icon */
  submitIcon?: string;
  
  /** Loading text */
  loadingText?: string;
  
  /** Success message */
  successMessage?: string;
  
  /** Error message */
  errorMessage?: string;
  
  /** Show progress bar (for multi-step) */
  showProgress?: boolean;
  
  /** Show step numbers */
  showStepNumbers?: boolean;
  
  /** Allow navigation between steps */
  allowStepNavigation?: boolean;
  
  /** Reset on success */
  resetOnSuccess?: boolean;
  
  /** Show confirmation */
  showConfirmation?: boolean;
  
  /** Terms and conditions */
  termsAndConditions?: {
    enabled: boolean;
    text?: string;
    link?: string;
    required?: boolean;
  };
  
  /** Privacy policy */
  privacyPolicy?: {
    enabled: boolean;
    text?: string;
    link?: string;
  };
  
  /** Container classes */
  containerClassName?: string;
  
  /** Form ID */
  formId?: string;
  
  /** Event handlers */
  onSubmit?: (data: any) => void | Promise<void>;
  onSuccess?: (response: any) => void;
  onError?: (error: any) => void;
  onChange?: (field: string, value: any) => void;
  onValidation?: (errors: any) => void;
  onStepChange?: (step: number) => void;
  onFileUpload?: (files: File[]) => void;
}

/**
 * Form preset configuration
 */
export interface FormPreset {
  name: string;
  description: string;
  config: {
    layout: FormLayout;
    style: FormStyle;
    fields: ContactFormField[];
  };
}