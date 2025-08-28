/**
 * @component Advanced Contact Form
 * @description Comprehensive contact form with multi-step support, validation, and integrations
 * @category forms
 * @usage contact, forms, multi-step, validation, captcha, file-upload
 * @style default, outlined, filled, underlined, ghost, glass, neumorphic
 * @responsive mobile-first design, responsive grid, adaptive layouts
 * @dependencies tailwindcss, form-validation, captcha, file-upload
 * @keywords contact, form, multi-step, validation, captcha, file-upload, integration
 * @difficulty advanced
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { contactFormTemplate } from './template';
import { ContactFormProps } from './types';
import { contactFormVariants } from './variants';

export const contactFormComponent: NexiteComponent<ContactFormProps> = {
  // Basic Information
  id: 'nx-forms-contact-advanced',
  label: 'Advanced Contact Form',
  category: 'forms',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>`,
  description: 'Advanced contact form with validation and features',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive contact form component featuring multiple field types (text, email, phone, textarea, select, radio, checkbox, file, date, time, toggle, rating), advanced validation rules, multi-step form support, conditional fields, file uploads with drag-and-drop, multiple captcha options (reCAPTCHA, hCAPTCHA, math, custom), form layouts (single, multi-column, stepped, tabs, floating), style variants (default, outlined, filled, underlined, ghost, glass, neumorphic), auto-save functionality, integration support (email, API, webhook, database), notification systems, analytics tracking, and full accessibility compliance. Perfect for contact pages, lead generation, support tickets, job applications, event registration, and any form-based data collection.',
    
    keywords: [
      // Primary keywords
      'contact-form', 'form', 'contact', 'inquiry', 'message',
      'feedback', 'support', 'application', 'registration',
      
      // Form types
      'multi-step-form', 'wizard-form', 'stepped-form', 'tabbed-form',
      'single-page-form', 'ajax-form', 'dynamic-form', 'conditional-form',
      
      // Field types
      'input-fields', 'text-input', 'email-field', 'phone-field',
      'textarea', 'select-dropdown', 'radio-buttons', 'checkboxes',
      'file-upload', 'date-picker', 'time-picker', 'toggle-switch',
      'rating-stars', 'number-input', 'url-field',
      
      // Features
      'form-validation', 'field-validation', 'real-time-validation',
      'captcha', 'recaptcha', 'spam-protection', 'file-upload',
      'drag-drop-upload', 'multi-file-upload', 'auto-save',
      'progress-indicator', 'form-analytics', 'form-tracking',
      
      // Layouts
      'responsive-form', 'mobile-form', 'grid-layout', 'column-layout',
      'floating-labels', 'inline-labels', 'stacked-form',
      
      // Use cases
      'contact-us', 'get-in-touch', 'send-message', 'inquiry-form',
      'quote-request', 'demo-request', 'callback-form', 'support-ticket',
      'bug-report', 'feature-request', 'job-application', 'event-registration',
      'newsletter-signup', 'subscription-form', 'survey-form', 'feedback-form',
      
      // Business
      'lead-generation', 'lead-capture', 'sales-inquiry', 'b2b-form',
      'enterprise-contact', 'partnership-inquiry', 'vendor-application'
    ],
    
    useCases: [
      'contact-form', 'inquiry-form', 'support-ticket', 'feedback-form',
      'application-form', 'registration-form', 'newsletter-signup',
      'quote-request', 'demo-request', 'survey-form', 'booking-form',
      'appointment-form', 'lead-capture', 'subscription-form'
    ],
    
    styles: [
      'default', 'outlined', 'filled', 'underlined', 'ghost',
      'glass', 'neumorphic', 'minimal', 'modern', 'professional'
    ],
    
    variants: [
      'simple', 'business', 'support', 'newsletter', 'appointment',
      'multi-step', 'wizard', 'tabbed', 'floating-label', 'inline'
    ],
    
    difficulty: 'advanced',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'I need a contact form',
      'Create contact form',
      'Build inquiry form',
      'Make support form',
      'Add feedback form',
      'Create application form',
      'Build registration form',
      'Make multi-step form',
      'Add form with validation',
      'Create form with file upload',
      'Build form with captcha',
      'Make newsletter signup',
      'Add quote request form',
      'Create demo request form',
      'Build survey form',
      'Make appointment booking',
      'Add lead capture form',
      'Create job application',
      'Build event registration',
      'Make subscription form'
    ],
    
    industries: [
      'technology', 'saas', 'e-commerce', 'healthcare',
      'education', 'finance', 'real-estate', 'consulting',
      'marketing', 'legal', 'non-profit', 'government',
      'hospitality', 'retail', 'manufacturing', 'services'
    ]
  },

  // Template & Rendering
  template: contactFormTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Contact Us',
    subtitle: 'Get in touch with our team',
    fields: [
      {
        id: 'name',
        name: 'name',
        label: 'Full Name',
        type: 'text',
        placeholder: 'John Doe',
        required: true
      },
      {
        id: 'email',
        name: 'email',
        label: 'Email Address',
        type: 'email',
        placeholder: 'john@example.com',
        required: true
      },
      {
        id: 'subject',
        name: 'subject',
        label: 'Subject',
        type: 'select',
        placeholder: 'Select a topic',
        options: [
          { value: 'general', label: 'General Inquiry' },
          { value: 'support', label: 'Technical Support' },
          { value: 'sales', label: 'Sales Question' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'message',
        name: 'message',
        label: 'Message',
        type: 'textarea',
        placeholder: 'Tell us more about your inquiry...',
        rows: 5,
        required: true
      }
    ],
    layout: {
      type: 'single',
      columns: 1,
      gap: 'lg',
      labelPosition: 'top',
      alignment: 'left',
      responsive: true
    },
    style: {
      variant: 'default',
      colorScheme: 'light',
      size: 'md',
      radius: 'md',
      shadow: 'sm',
      border: 'solid',
      focusStyle: 'ring',
      errorStyle: 'border',
      successStyle: 'border'
    },
    submitText: 'Send Message',
    submitIcon: '📧',
    showProgress: false,
    resetOnSuccess: true
  },

  // Variants Configuration
  variants: contactFormVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    fields: true,
    validation: true,
    styling: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['fields'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: '📬 Get in Touch',
      subtitle: 'We\'d love to hear from you',
      description: 'Fill out the form below and we\'ll get back to you within 24 hours',
      fields: [
        {
          id: 'firstName',
          name: 'firstName',
          label: 'First Name',
          type: 'text',
          placeholder: 'John',
          required: true,
          width: 'half',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>`
        },
        {
          id: 'lastName',
          name: 'lastName',
          label: 'Last Name',
          type: 'text',
          placeholder: 'Doe',
          required: true,
          width: 'half'
        },
        {
          id: 'email',
          name: 'email',
          label: 'Email Address',
          type: 'email',
          placeholder: 'john@example.com',
          required: true,
          width: 'half',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>`,
          validation: {
            required: { value: true, message: 'Email is required' },
            email: { value: true, message: 'Please enter a valid email address' }
          }
        },
        {
          id: 'phone',
          name: 'phone',
          label: 'Phone Number',
          type: 'tel',
          placeholder: '+1 (555) 123-4567',
          width: 'half',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
          </svg>`
        },
        {
          id: 'company',
          name: 'company',
          label: 'Company',
          type: 'text',
          placeholder: 'Acme Inc.',
          width: 'half',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
          </svg>`
        },
        {
          id: 'subject',
          name: 'subject',
          label: 'How can we help?',
          type: 'select',
          placeholder: 'Select a topic',
          required: true,
          width: 'half',
          options: [
            { value: 'general', label: 'General Inquiry' },
            { value: 'support', label: 'Technical Support' },
            { value: 'sales', label: 'Sales & Pricing' },
            { value: 'partnership', label: 'Partnership Opportunity' },
            { value: 'media', label: 'Media & Press' },
            { value: 'other', label: 'Other' }
          ]
        },
        {
          id: 'priority',
          name: 'priority',
          label: 'Priority',
          type: 'radio',
          options: [
            { value: 'low', label: 'Low', description: 'Response within 72 hours' },
            { value: 'normal', label: 'Normal', description: 'Response within 24-48 hours' },
            { value: 'high', label: 'High', description: 'Response within 24 hours' },
            { value: 'urgent', label: 'Urgent', description: 'Response ASAP' }
          ],
          defaultValue: 'normal'
        },
        {
          id: 'message',
          name: 'message',
          label: 'Your Message',
          type: 'textarea',
          placeholder: 'Please provide as much detail as possible about your inquiry...',
          rows: 6,
          required: true,
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
          </svg>`,
          validation: {
            required: { value: true, message: 'Message is required' },
            minLength: { value: 20, message: 'Please provide at least 20 characters' },
            maxLength: { value: 1000, message: 'Message must be less than 1000 characters' }
          }
        },
        {
          id: 'attachments',
          name: 'attachments',
          label: 'Attachments (optional)',
          type: 'file',
          accept: '.pdf,.doc,.docx,.jpg,.png',
          multiple: true,
          maxFileSize: 5242880, // 5MB
          helpText: 'You can attach up to 3 files (PDF, DOC, DOCX, JPG, PNG). Max 5MB per file.'
        },
        {
          id: 'newsletter',
          name: 'newsletter',
          label: 'Keep me updated with news and offers',
          type: 'toggle',
          defaultValue: false,
          helpText: 'We\'ll send you occasional updates. You can unsubscribe anytime.'
        }
      ],
      layout: {
        type: 'multi-column',
        columns: 2,
        gap: 'lg',
        labelPosition: 'top',
        alignment: 'left',
        responsive: true
      },
      style: {
        variant: 'outlined',
        colorScheme: 'light',
        size: 'lg',
        radius: 'lg',
        shadow: 'md',
        border: 'solid',
        focusStyle: 'ring',
        errorStyle: 'all',
        successStyle: 'border'
      },
      captcha: {
        enabled: true,
        type: 'math'
      },
      submitText: 'Send Message',
      submitIcon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
      </svg>`,
      successMessage: '✅ Thank you for contacting us! We\'ll get back to you soon.',
      errorMessage: '❌ Oops! Something went wrong. Please try again or email us directly.',
      termsAndConditions: {
        enabled: true,
        required: true,
        text: 'I agree to the',
        link: '/terms'
      },
      privacyPolicy: {
        enabled: true,
        text: 'I have read and accept the',
        link: '/privacy'
      }
    },
    containerClasses: 'max-w-4xl mx-auto p-8 bg-white rounded-xl shadow-lg',
    description: 'Advanced contact form with validation, file upload, and captcha protection'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['contact', 'form', 'validation', 'multi-step', 'captcha', 'file-upload']
};

export default contactFormComponent;

// Export types for external use
export type { 
  ContactFormProps,
  ContactFormField,
  FieldOption,
  FieldValidation,
  FormLayout,
  FormStyle,
  FormStep,
  CaptchaConfig,
  FileUploadConfig,
  FormIntegration,
  NotificationConfig,
  AutoSaveConfig,
  AnalyticsConfig,
  FormPreset
} from './types';
export { contactFormVariants } from './variants';
export { contactFormTemplate } from './template';
export { contactFormExamples } from './examples';