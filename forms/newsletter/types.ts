/**
 * @fileoverview TypeScript interfaces for Newsletter component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Newsletter component properties
 */
export interface NewsletterProps extends BaseComponentProps {
  /** Newsletter title/heading */
  title: string;
  
  /** Description text below title */
  description?: string;
  
  /** Email input placeholder text */
  placeholder?: string;
  
  /** Subscribe button text */
  buttonText?: string;
  
  /** Layout variant */
  variant?: 'inline' | 'stacked' | 'centered' | 'card' | 'minimal' | 'gradient';
  
  /** Component size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'branded';
  
  /** Show mail icon */
  showIcon?: boolean;
  
  /** Email input required */
  required?: boolean;
  
  /** Privacy policy text */
  privacyText?: string;
  
  /** Show privacy text */
  showPrivacy?: boolean;
  
  /** 
   * Custom CSS classes for container. 
   * Note: `containerClassName` is a prop for providing a custom CSS class to the container, 
   * whereas `containerClasses` is used internally to assemble a list of CSS classes. 
   * This is not an issue, but it is important to clarify in the documentation. 
   */
  containerClassName?: string;
  
  /** Custom CSS classes for title */
  titleClassName?: string;
  
  /** Custom CSS classes for description */
  descriptionClassName?: string;
  
  /** Custom CSS classes for input */
  inputClassName?: string;
  
  /** Custom CSS classes for button */
  buttonClassName?: string;
  
  /** Form action URL */
  action?: string;
  
  /** Form method */
  method?: 'POST' | 'GET';
  
  /** Input name attribute */
  inputName?: string;
  
  /** Form ID */
  formId?: string;
  
  /** Success message */
  successMessage?: string;
  
  /** Error message */
  errorMessage?: string;
  
  /** Loading state */
  loading?: boolean;
  
  /** Success state */
  success?: boolean;
  
  /** Error state */
  error?: boolean;
}

/**
 * Newsletter variant configurations
 */
export interface NewsletterVariantConfig {
  container: string;
  title: string;
  description: string;
  form: string;
  input: string;
  button: string;
  privacy: string;
}

/**
 * Newsletter size configurations
 */
export interface NewsletterSizeConfig {
  container: string;
  title: string;
  description: string;
  input: string;
  button: string;
  spacing: string;
}

/**
 * Newsletter theme configurations
 */
export interface NewsletterThemeConfig {
  container: string;
  title: string;
  description: string;
  input: string;
  button: string;
  privacy: string;
}