/**
 * @fileoverview TypeScript interfaces for Dynamic Newsletter Form component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Form field configuration
 */
export interface FormField {
  /** Field name */
  name: string;
  
  /** Field type */
  type: 'email' | 'text' | 'tel' | 'select' | 'checkbox' | 'radio' | 'hidden';
  
  /** Field label */
  label?: string;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Field value */
  value?: string;
  
  /** Required field */
  required?: boolean;
  
  /** Validation pattern */
  pattern?: string;
  
  /** Error message */
  errorMessage?: string;
  
  /** Field options (for select/radio) */
  options?: {
    value: string;
    label: string;
  }[];
  
  /** Field icon */
  icon?: string;
  
  /** Auto-complete */
  autoComplete?: string;
  
  /** Field width */
  width?: 'full' | 'half' | 'third' | 'quarter';
}

/**
 * Form layout configuration
 */
export interface NewsletterLayout {
  /** Layout type */
  type: 'inline' | 'stacked' | 'split' | 'floating' | 'modal' | 'sidebar' | 'hero';
  
  /** Form position */
  position?: 'top' | 'bottom' | 'left' | 'right' | 'center';
  
  /** Form alignment */
  alignment?: 'left' | 'center' | 'right';
  
  /** Compact mode */
  compact?: boolean;
  
  /** Multi-step form */
  multiStep?: boolean;
  
  /** Number of columns */
  columns?: 1 | 2 | 3;
  
  /** Gap between fields */
  gap?: 'none' | 'sm' | 'md' | 'lg';
}

/**
 * Form style configuration
 */
export interface FormStyle {
  /** Style variant */
  variant: 'solid' | 'outline' | 'ghost' | 'gradient' | 'glass' | 'neumorphic' | 'floating';
  
  /** Input style */
  inputStyle?: 'default' | 'underline' | 'filled' | 'outlined' | 'rounded';
  
  /** Button style */
  buttonStyle?: 'primary' | 'secondary' | 'gradient' | 'outline' | 'ghost';
  
  /** Corner radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /** Shadow style */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'colored';
  
  /** Border style */
  border?: 'none' | 'solid' | 'gradient' | 'animated';
  
  /** Glass intensity */
  glassIntensity?: 'light' | 'medium' | 'strong';
  
  /** Size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Form validation configuration
 */
export interface FormValidation {
  /** Enable validation */
  enabled: boolean;
  
  /** Validation trigger */
  trigger?: 'blur' | 'change' | 'submit';
  
  /** Show error messages */
  showErrors?: boolean;
  
  /** Error style */
  errorStyle?: 'inline' | 'tooltip' | 'toast';
  
  /** Success feedback */
  showSuccess?: boolean;
  
  /** Email validation */
  validateEmail?: boolean;
  
  /** Phone validation */
  validatePhone?: boolean;
  
  /** Custom validation rules */
  customRules?: {
    field: string;
    rule: (value: string) => boolean;
    message: string;
  }[];
}

/**
 * Integration configuration
 */
export interface FormIntegration {
  /** Integration provider */
  provider?: 'mailchimp' | 'convertkit' | 'klaviyo' | 'sendinblue' | 'activecampaign' | 'custom';
  
  /** API endpoint */
  endpoint?: string;
  
  /** API key */
  apiKey?: string;
  
  /** List/Audience ID */
  listId?: string;
  
  /** Tags */
  tags?: string[];
  
  /** Custom fields mapping */
  fieldMapping?: Record<string, string>;
  
  /** Double opt-in */
  doubleOptIn?: boolean;
  
  /** Welcome email */
  sendWelcomeEmail?: boolean;
}

/**
 * Success state configuration
 */
export interface SuccessState {
  /** Success message */
  message?: string;
  
  /** Success icon */
  icon?: string;
  
  /** Success animation */
  animation?: 'confetti' | 'checkmark' | 'fade' | 'slide' | 'bounce';
  
  /** Redirect URL */
  redirectUrl?: string;
  
  /** Redirect delay */
  redirectDelay?: number;
  
  /** Show social share */
  showShare?: boolean;
  
  /** Download link */
  downloadLink?: string;
  
  /** Additional content */
  content?: string;
}

/**
 * Social proof configuration
 */
export interface SocialProof {
  /** Enable social proof */
  enabled: boolean;
  
  /** Subscriber count */
  subscriberCount?: number | string;
  
  /** Show recent subscribers */
  showRecent?: boolean;
  
  /** Recent subscribers */
  recentSubscribers?: {
    name?: string;
    avatar?: string;
    location?: string;
    time?: string;
  }[];
  
  /** Testimonials */
  testimonials?: {
    text: string;
    author: string;
    avatar?: string;
    rating?: number;
  }[];
  
  /** Trust badges */
  badges?: {
    icon: string;
    text: string;
  }[];
  
  /** Statistics */
  stats?: {
    label: string;
    value: string | number;
  }[];
}

/**
 * Incentive configuration
 */
export interface FormIncentive {
  /** Incentive type */
  type?: 'ebook' | 'discount' | 'guide' | 'checklist' | 'template' | 'course' | 'none';
  
  /** Incentive title */
  title?: string;
  
  /** Incentive description */
  description?: string;
  
  /** Incentive image */
  image?: string;
  
  /** Incentive value */
  value?: string;
  
  /** Download link */
  downloadUrl?: string;
  
  /** Discount code */
  discountCode?: string;
  
  /** Show preview */
  showPreview?: boolean;
}

/**
 * GDPR/Privacy configuration
 */
export interface PrivacyConfig {
  /** Show privacy checkbox */
  showConsent?: boolean;
  
  /** Consent text */
  consentText?: string;
  
  /** Privacy policy link */
  privacyUrl?: string;
  
  /** Terms link */
  termsUrl?: string;
  
  /** Required consent */
  requireConsent?: boolean;
  
  /** Show data usage */
  showDataUsage?: boolean;
  
  /** Unsubscribe link */
  showUnsubscribe?: boolean;
}

/**
 * Animation configuration
 */
export interface FormAnimation {
  /** Enable animations */
  enabled: boolean;
  
  /** Entry animation */
  entryAnimation?: 'fade' | 'slide' | 'scale' | 'bounce' | 'flip';
  
  /** Form animation */
  formAnimation?: 'none' | 'float' | 'pulse' | 'glow';
  
  /** Button animation */
  buttonAnimation?: 'none' | 'pulse' | 'slide' | 'gradient';
  
  /** Success animation */
  successAnimation?: 'confetti' | 'checkmark' | 'fireworks' | 'hearts';
  
  /** Loading animation */
  loadingAnimation?: 'spinner' | 'dots' | 'pulse' | 'progress';
  
  /** Hover effects */
  hoverEffects?: boolean;
}

/**
 * Dynamic Newsletter Form component properties
 */
export interface NewsletterFormProps extends BaseComponentProps {
  /** Form title */
  title?: string;
  
  /** Form subtitle */
  subtitle?: string;
  
  /** Form description */
  description?: string;
  
  /** Form fields */
  fields?: FormField[];
  
  /** Layout configuration */
  layout?: NewsletterLayout;
  
  /** Style configuration */
  style?: FormStyle;
  
  /** Validation configuration */
  validation?: FormValidation;
  
  /** Integration configuration */
  integration?: FormIntegration;
  
  /** Success state */
  successState?: SuccessState;
  
  /** Social proof */
  socialProof?: SocialProof;
  
  /** Form incentive */
  incentive?: FormIncentive;
  
  /** Privacy configuration */
  privacy?: PrivacyConfig;
  
  /** Animation configuration */
  animation?: FormAnimation;
  
  /** Background */
  background?: {
    type?: 'solid' | 'gradient' | 'pattern' | 'image' | 'video';
    value?: string;
    opacity?: number;
    blur?: boolean;
  };
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'gradient' | 'brand';
  
  /** Submit button text */
  submitText?: string;
  
  /** Submit button icon */
  submitIcon?: string;
  
  /** Loading text */
  loadingText?: string;
  
  /** Error message */
  errorMessage?: string;
  
  /** Show field labels */
  showLabels?: boolean;
  
  /** Show field icons */
  showIcons?: boolean;
  
  /** Floating labels */
  floatingLabels?: boolean;
  
  /** Auto-focus first field */
  autoFocus?: boolean;
  
  /** Sticky form */
  sticky?: boolean;
  
  /** Form ID */
  formId?: string;
  
  /** Container classes */
  containerClassName?: string;
  
  /** Event handlers */
  onSubmit?: (data: Record<string, any>) => void | Promise<void>;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  onChange?: (field: string, value: any) => void;
  onValidation?: (errors: Record<string, string>) => void;
}

/**
 * Newsletter form preset configuration
 */
export interface NewsletterPreset {
  name: string;
  description: string;
  config: {
    layout: NewsletterLayout;
    style: FormStyle;
    animation: FormAnimation;
  };
}