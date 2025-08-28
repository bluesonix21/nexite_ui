/**
 * @component Contact Form Pro
 * @description Advanced contact forms with multiple field types and features
 * @category forms
 * @usage contact, forms, multi-step, validation, file upload
 * @style modern, minimal, bordered, filled, floating, rounded, shadowed, glassmorphic
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for interactions
 * @keywords contact, forms, multi-step, validation, advanced
 * @difficulty intermediate
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { contactFormProTemplate } from './template';
import { ContactFormProProps } from './types';
import { contactFormProVariants } from './variants';

export const contactFormProComponent: NexiteComponent<ContactFormProProps> = {
  // Basic Information
  id: 'nx-forms-contact-form-pro',
  label: 'Contact Form Pro',
  category: 'forms',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"/>
    <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>
  </svg>`,
  description: 'Advanced contact forms with multiple field types and features',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive advanced contact form component with extensive customization options. Features multiple layouts including single-column, two-column, multi-step wizard, accordion sections, and tabs. Supports various field types including text, email, phone, textarea, select, radio, checkbox, file upload, date, time, number, URL, and range inputs. Includes form validation, conditional fields, draft saving, file upload, GDPR compliance, and success states. Perfect for complex contact forms, surveys, application forms, and data collection.',
    keywords: [
      // Primary keywords
      'contact-form', 'advanced-form', 'multi-step-form', 'form-wizard', 'contact', 'forms',
      'form-builder', 'contact-form-pro', 'professional-form', 'complex-form',
      
      // Feature keywords
      'multi-step', 'wizard-form', 'step-by-step', 'progressive-form', 'conditional-fields',
      'dynamic-form', 'smart-form', 'interactive-form', 'adaptive-form', 'responsive-form',
      
      // Field type keywords
      'text-input', 'email-input', 'phone-input', 'textarea', 'select-dropdown',
      'radio-buttons', 'checkboxes', 'file-upload', 'date-picker', 'time-picker',
      'number-input', 'url-input', 'range-slider', 'multiple-choice', 'form-fields',
      
      // Layout keywords
      'single-column-form', 'two-column-form', 'multi-column-form', 'accordion-form',
      'tabbed-form', 'sectioned-form', 'card-form', 'minimal-form', 'sidebar-form',
      
      // Validation keywords
      'form-validation', 'real-time-validation', 'field-validation', 'custom-validation',
      'error-handling', 'validation-messages', 'required-fields', 'pattern-matching',
      
      // Feature keywords
      'draft-saving', 'auto-save', 'progress-tracking', 'form-progress', 'step-navigation',
      'conditional-logic', 'dependent-fields', 'file-upload', 'drag-drop-upload',
      
      // Submission keywords
      'ajax-submission', 'form-submission', 'email-notifications', 'webhook-integration',
      'auto-responder', 'success-message', 'form-processing', 'data-collection',
      
      // Compliance keywords
      'gdpr-compliant', 'privacy-policy', 'data-consent', 'terms-conditions',
      'accessibility', 'wcag-compliant', 'keyboard-navigation', 'screen-reader',
      
      // Use case keywords
      'contact-us', 'inquiry-form', 'application-form', 'registration-form',
      'survey-form', 'feedback-form', 'support-form', 'quote-request',
      
      // Business keywords
      'lead-generation', 'customer-contact', 'business-form', 'professional-contact',
      'enterprise-form', 'corporate-contact', 'client-intake', 'consultation-form'
    ],
    
    useCases: [
      'contact-form', 'inquiry-form', 'application-form', 'registration-form',
      'survey-form', 'feedback-form', 'support-form', 'quote-request',
      'consultation-form', 'lead-generation', 'data-collection'
    ],
    
    styles: [
      'modern', 'minimal', 'bordered', 'filled', 'floating',
      'rounded', 'shadowed', 'glassmorphic'
    ],
    
    variants: [
      'single-column', 'two-column', 'multi-step', 'accordion',
      'tabs', 'card', 'minimal', 'sidebar'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [
      'nx-forms-newsletter-signup',
      'nx-sections-cta'
    ],
    
    intents: [
      'Add contact form',
      'Create inquiry form',
      'Add application form',
      'Create multi-step form',
      'Add form wizard',
      'Create registration form',
      'Add feedback form',
      'Create survey form',
      'Add support form',
      'Create consultation form',
      'Add quote request form',
      'Create lead generation form'
    ],
    
    industries: [
      'business', 'professional-services', 'healthcare', 'education', 'legal',
      'real-estate', 'consulting', 'finance', 'technology', 'agency'
    ]
  },

  // Template & Rendering
  template: contactFormProTemplate,
  
  // Default Props
  defaultProps: {
    fields: [
      {
        type: 'text',
        name: 'name',
        label: 'Full Name',
        placeholder: 'Enter your full name',
        required: true,
        width: 'half',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
        </svg>`
      },
      {
        type: 'email',
        name: 'email',
        label: 'Email Address',
        placeholder: 'Enter your email address',
        required: true,
        width: 'half',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
        </svg>`
      },
      {
        type: 'phone',
        name: 'phone',
        label: 'Phone Number',
        placeholder: 'Enter your phone number',
        required: false,
        width: 'half',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
        </svg>`
      },
      {
        type: 'select',
        name: 'subject',
        label: 'Subject',
        placeholder: 'Select a subject',
        required: true,
        width: 'half',
        options: [
          { value: 'general', label: 'General Inquiry' },
          { value: 'support', label: 'Technical Support' },
          { value: 'sales', label: 'Sales Question' },
          { value: 'partnership', label: 'Partnership Opportunity' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        type: 'textarea',
        name: 'message',
        label: 'Message',
        placeholder: 'Please describe your inquiry in detail...',
        required: true,
        width: 'full',
        showCharCount: true,
        validation: {
          minLength: 10,
          maxLength: 1000
        },
        description: 'Please provide as much detail as possible to help us assist you better.'
      }
    ],
    layout: 'two-column',
    style: 'modern',
    size: 'md',
    title: 'Get in Touch',
    subtitle: 'Contact Us',
    description: 'We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.',
    submitText: 'Send Message',
    loadingText: 'Sending...',
    resetText: 'Reset Form',
    autoFocus: true,
    enableAnimations: true,
    validation: {
      realtime: true,
      showErrors: true,
      showRequired: true,
      requiredIndicator: '*'
    },
    submission: {
      method: 'POST',
      ajax: true
    },
    successConfig: {
      message: 'Thank you for your message! We\'ll get back to you within 24 hours.',
      icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
      </svg>`,
      autoHide: 5000,
      showFormAgain: true
    },
    privacyText: 'Privacy Policy',
    padding: 'lg',
    maxWidth: 'lg'
  },

  // Variants Configuration
  variants: contactFormProVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: true,
    animations: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Professional Contact Form',
      subtitle: 'Get in Touch',
      description: 'Complete the form below and our team will get back to you within 24 hours. All fields marked with an asterisk (*) are required.',
      fields: [
        {
          type: 'text',
          name: 'firstName',
          label: 'First Name',
          placeholder: 'Enter your first name',
          required: true,
          width: 'half',
          autoComplete: 'given-name'
        },
        {
          type: 'text',
          name: 'lastName',
          label: 'Last Name',
          placeholder: 'Enter your last name',
          required: true,
          width: 'half',
          autoComplete: 'family-name'
        },
        {
          type: 'email',
          name: 'email',
          label: 'Email Address',
          placeholder: 'your@company.com',
          required: true,
          width: 'half',
          autoComplete: 'email'
        },
        {
          type: 'phone',
          name: 'phone',
          label: 'Phone Number',
          placeholder: '+1 (555) 123-4567',
          required: false,
          width: 'half',
          autoComplete: 'tel'
        },
        {
          type: 'text',
          name: 'company',
          label: 'Company',
          placeholder: 'Enter your company name',
          required: false,
          width: 'half',
          autoComplete: 'organization'
        },
        {
          type: 'select',
          name: 'businessSize',
          label: 'Company Size',
          placeholder: 'Select company size',
          required: false,
          width: 'half',
          options: [
            { value: '1-10', label: '1-10 employees' },
            { value: '11-50', label: '11-50 employees' },
            { value: '51-200', label: '51-200 employees' },
            { value: '201-1000', label: '201-1000 employees' },
            { value: '1000+', label: '1000+ employees' }
          ]
        },
        {
          type: 'select',
          name: 'inquiryType',
          label: 'Inquiry Type',
          placeholder: 'Select inquiry type',
          required: true,
          width: 'half',
          options: [
            { value: 'sales', label: 'Sales Inquiry' },
            { value: 'support', label: 'Technical Support' },
            { value: 'partnership', label: 'Partnership' },
            { value: 'demo', label: 'Request Demo' },
            { value: 'other', label: 'Other' }
          ]
        },
        {
          type: 'range',
          name: 'budget',
          label: 'Budget Range',
          width: 'half',
          validation: {
            min: 1000,
            max: 100000
          },
          defaultValue: '10000',
          conditional: {
            field: 'inquiryType',
            operator: 'equals',
            value: 'sales'
          }
        },
        {
          type: 'textarea',
          name: 'message',
          label: 'Message',
          placeholder: 'Please provide details about your inquiry...',
          required: true,
          width: 'full',
          showCharCount: true,
          validation: {
            minLength: 20,
            maxLength: 2000
          },
          description: 'The more details you provide, the better we can assist you.'
        },
        {
          type: 'checkbox',
          name: 'newsletter',
          label: 'Subscribe to our newsletter for updates and insights',
          required: false,
          width: 'full'
        },
        {
          type: 'file',
          name: 'attachments',
          label: 'Attachments (Optional)',
          width: 'full',
          validation: {
            fileTypes: ['.pdf', '.doc', '.docx', '.txt', '.jpg', '.png'],
            maxFileSize: 5
          },
          description: 'Upload any relevant documents (PDF, DOC, images). Max 5MB per file.',
          attributes: {
            multiple: 'true'
          }
        }
      ],
      layout: 'two-column',
      style: 'shadowed',
      size: 'lg',
      submitText: 'Send Inquiry',
      loadingText: 'Processing...',
      resetText: 'Clear Form',
      enableFileUploads: true,
      validation: {
        realtime: true,
        showErrors: true,
        showRequired: true,
        requiredIndicator: '*'
      },
      submission: {
        ajax: true,
        onSubmit: 'handleContactSubmit',
        onSuccess: 'trackContactSubmission'
      },
      successConfig: {
        message: 'Thank you for your inquiry! We\'ve received your message and will respond within 1 business day.',
        buttons: [
          {
            label: 'View Our Services',
            action: 'navigateToServices',
            style: 'primary'
          },
          {
            label: 'Schedule a Call',
            action: 'openCalendar',
            style: 'secondary'
          }
        ],
        showFormAgain: true
      },
      notifications: {
        email: {
          to: ['contact@company.com'],
          subject: 'New Contact Form Submission',
          replyTo: 'noreply@company.com'
        },
        autoResponder: {
          enabled: true,
          subject: 'Thank you for contacting us'
        }
      },
      gdpr: {
        enabled: true,
        consentText: 'I consent to the processing of my personal data for the purpose of this inquiry and agree to the privacy policy.',
        required: true
      },
      privacyText: 'Privacy Policy',
      privacyUrl: '/privacy',
      termsText: 'Terms of Service',
      termsUrl: '/terms',
      enableAnimations: true,
      enableDraftSave: true,
      autoSaveDrafts: true,
      autoSaveInterval: 30000,
      keyboardShortcuts: true,
      padding: 'xl',
      maxWidth: 'xl'
    },
    containerClasses: '',
    description: 'Advanced contact form with multi-step wizard, file uploads, conditional fields, and comprehensive validation'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['contact', 'forms', 'multi-step', 'validation', 'professional', 'advanced', 'wizard']
};

export default contactFormProComponent;

// Export types for external use
export type { 
  ContactFormProProps, 
  ContactField,
  FormSection,
  ContactLayout,
  ContactStyle,
  ContactSize,
  SubmissionConfig,
  NotificationConfig,
  ContactSuccessConfig
} from './types';
export { contactFormProVariants } from './variants';
export { contactFormProTemplate } from './template';