/**
 * @fileoverview Advanced Contact Form component variants and styling configurations
 */

import { FormPreset, FormStyle, FormLayout } from './types';

/**
 * Form layout presets
 */
export const layoutPresets: Record<string, FormLayout> = {
  single: {
    type: 'single',
    columns: 1,
    gap: 'lg',
    labelPosition: 'top',
    alignment: 'left',
    responsive: true
  },
  
  twoColumn: {
    type: 'multi-column',
    columns: 2,
    gap: 'lg',
    labelPosition: 'top',
    alignment: 'left',
    responsive: true
  },
  
  threeColumn: {
    type: 'multi-column',
    columns: 3,
    gap: 'md',
    labelPosition: 'top',
    alignment: 'left',
    responsive: true
  },
  
  stepped: {
    type: 'stepped',
    columns: 1,
    gap: 'lg',
    labelPosition: 'top',
    alignment: 'left',
    responsive: true
  },
  
  tabs: {
    type: 'tabs',
    columns: 1,
    gap: 'lg',
    labelPosition: 'top',
    alignment: 'left',
    responsive: true
  },
  
  floating: {
    type: 'floating',
    columns: 1,
    gap: 'lg',
    labelPosition: 'floating',
    alignment: 'left',
    responsive: true
  },
  
  inline: {
    type: 'single',
    columns: 1,
    gap: 'md',
    labelPosition: 'inline',
    alignment: 'left',
    responsive: true
  }
};

/**
 * Form style presets
 */
export const stylePresets: Record<string, FormStyle> = {
  default: {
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
  
  outlined: {
    variant: 'outlined',
    colorScheme: 'light',
    size: 'md',
    radius: 'lg',
    shadow: 'none',
    border: 'solid',
    focusStyle: 'border',
    errorStyle: 'all',
    successStyle: 'border'
  },
  
  filled: {
    variant: 'filled',
    colorScheme: 'light',
    size: 'lg',
    radius: 'lg',
    shadow: 'none',
    border: 'none',
    focusStyle: 'border',
    errorStyle: 'background',
    successStyle: 'background'
  },
  
  underlined: {
    variant: 'underlined',
    colorScheme: 'light',
    size: 'md',
    radius: 'none',
    shadow: 'none',
    border: 'none',
    focusStyle: 'border',
    errorStyle: 'border',
    successStyle: 'border'
  },
  
  ghost: {
    variant: 'ghost',
    colorScheme: 'light',
    size: 'md',
    radius: 'md',
    shadow: 'none',
    border: 'none',
    focusStyle: 'shadow',
    errorStyle: 'text',
    successStyle: 'text'
  },
  
  glass: {
    variant: 'glass',
    colorScheme: 'dark',
    size: 'lg',
    radius: 'xl',
    shadow: 'xl',
    border: 'none',
    focusStyle: 'glow',
    errorStyle: 'all',
    successStyle: 'all'
  },
  
  neumorphic: {
    variant: 'neumorphic',
    colorScheme: 'light',
    size: 'lg',
    radius: 'xl',
    shadow: 'none',
    border: 'none',
    focusStyle: 'shadow',
    errorStyle: 'all',
    successStyle: 'all'
  }
};

/**
 * Input field styles
 */
export const inputStyles = {
  default: `
    border border-gray-300 dark:border-gray-600
    bg-white dark:bg-gray-800
    px-4 py-2
    focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
    transition-all duration-200
  `,
  
  outlined: `
    border-2 border-gray-300 dark:border-gray-600
    bg-transparent
    px-4 py-2
    focus:outline-none focus:border-primary
    transition-all duration-200
  `,
  
  filled: `
    bg-gray-100 dark:bg-gray-700
    border-2 border-transparent
    px-4 py-3
    focus:outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800
    transition-all duration-200
  `,
  
  underlined: `
    border-b-2 border-gray-300 dark:border-gray-600
    bg-transparent
    px-0 py-2
    focus:outline-none focus:border-primary
    transition-all duration-200
  `,
  
  ghost: `
    bg-transparent
    px-4 py-2
    hover:bg-gray-50 dark:hover:bg-gray-800
    focus:outline-none focus:bg-gray-50 dark:focus:bg-gray-800
    transition-all duration-200
  `,
  
  glass: `
    bg-white/10 dark:bg-black/10
    backdrop-blur-md
    border border-white/20 dark:border-white/10
    px-4 py-3
    focus:outline-none focus:ring-2 focus:ring-white/50
    transition-all duration-200
  `,
  
  neumorphic: `
    bg-gray-100 dark:bg-gray-800
    px-4 py-3
    shadow-[inset_4px_4px_8px_#bebebe,inset_-4px_-4px_8px_#ffffff]
    dark:shadow-[inset_4px_4px_8px_#1a1a1a,inset_-4px_-4px_8px_#2e2e2e]
    focus:outline-none focus:shadow-[inset_2px_2px_4px_#bebebe,inset_-2px_-2px_4px_#ffffff]
    transition-all duration-200
  `
};

/**
 * Label styles
 */
export const labelStyles = {
  default: `
    block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1
  `,
  
  floating: `
    absolute left-4 top-2 text-gray-500 dark:text-gray-400
    transition-all duration-200 pointer-events-none
    peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2
    peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary
  `,
  
  inline: `
    inline-block text-sm font-medium text-gray-700 dark:text-gray-300 mr-4 min-w-[120px]
  `,
  
  left: `
    text-sm font-medium text-gray-700 dark:text-gray-300 mr-4 min-w-[150px]
  `
};

/**
 * Button styles
 */
export const buttonStyles = {
  primary: `
    bg-primary text-primary-foreground
    hover:bg-primary/90
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
    shadow-md hover:shadow-lg
  `,
  
  secondary: `
    bg-secondary text-secondary-foreground
    hover:bg-secondary/90
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
  `,
  
  gradient: `
    bg-gradient-to-r from-primary to-secondary
    text-white
    hover:opacity-90
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
    shadow-md hover:shadow-lg
  `,
  
  outline: `
    border-2 border-primary text-primary
    hover:bg-primary hover:text-primary-foreground
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
  `,
  
  ghost: `
    text-primary
    hover:bg-primary/10
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
  `,
  
  glass: `
    bg-white/20 backdrop-blur-md
    border border-white/30
    text-white
    hover:bg-white/30
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
    shadow-lg
  `
};

/**
 * Error styles
 */
export const errorStyles = {
  border: `
    border-red-500 focus:border-red-500 focus:ring-red-500
  `,
  
  background: `
    bg-red-50 dark:bg-red-900/20
  `,
  
  text: `
    text-red-600 dark:text-red-400
  `,
  
  all: `
    border-red-500 bg-red-50 dark:bg-red-900/20
    focus:border-red-500 focus:ring-red-500
  `
};

/**
 * Success styles
 */
export const successStyles = {
  border: `
    border-green-500 focus:border-green-500 focus:ring-green-500
  `,
  
  background: `
    bg-green-50 dark:bg-green-900/20
  `,
  
  text: `
    text-green-600 dark:text-green-400
  `,
  
  all: `
    border-green-500 bg-green-50 dark:bg-green-900/20
    focus:border-green-500 focus:ring-green-500
  `
};

/**
 * Field icons
 */
export const fieldIcons = {
  text: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
  </svg>`,
  
  email: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
  </svg>`,
  
  phone: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
  </svg>`,
  
  user: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
  </svg>`,
  
  company: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
  </svg>`,
  
  message: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
  </svg>`,
  
  location: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
  </svg>`,
  
  calendar: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
  </svg>`,
  
  file: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
  </svg>`,
  
  upload: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
  </svg>`
};

/**
 * Step indicator styles
 */
export const stepStyles = {
  default: `
    flex items-center justify-center
    w-10 h-10
    rounded-full
    border-2 border-gray-300
    bg-white dark:bg-gray-800
    text-gray-500
    transition-all duration-200
  `,
  
  active: `
    border-primary
    bg-primary
    text-white
  `,
  
  completed: `
    border-green-500
    bg-green-500
    text-white
  `,
  
  error: `
    border-red-500
    bg-red-500
    text-white
  `
};

/**
 * Progress bar styles
 */
export const progressBarStyles = {
  default: `
    h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden
  `,
  
  fill: `
    h-full bg-primary transition-all duration-500 ease-out
  `
};

/**
 * Validation messages
 */
export const validationMessages = {
  required: 'This field is required',
  email: 'Please enter a valid email address',
  phone: 'Please enter a valid phone number',
  url: 'Please enter a valid URL',
  minLength: 'Must be at least {min} characters',
  maxLength: 'Must be no more than {max} characters',
  min: 'Must be at least {min}',
  max: 'Must be no more than {max}',
  pattern: 'Please match the requested format',
  fileSize: 'File size must be less than {max}MB',
  fileType: 'File type not allowed'
};

/**
 * Common field configurations
 */
export const commonFields = {
  name: {
    id: 'name',
    name: 'name',
    label: 'Full Name',
    type: 'text' as const,
    placeholder: 'John Doe',
    required: true,
    icon: fieldIcons.user,
    validation: {
      required: { value: true, message: 'Name is required' },
      minLength: { value: 2, message: 'Name must be at least 2 characters' }
    }
  },
  
  email: {
    id: 'email',
    name: 'email',
    label: 'Email Address',
    type: 'email' as const,
    placeholder: 'john@example.com',
    required: true,
    icon: fieldIcons.email,
    validation: {
      required: { value: true, message: 'Email is required' },
      email: { value: true, message: 'Please enter a valid email' }
    }
  },
  
  phone: {
    id: 'phone',
    name: 'phone',
    label: 'Phone Number',
    type: 'tel' as const,
    placeholder: '+1 (555) 123-4567',
    icon: fieldIcons.phone,
    validation: {
      phone: { value: true, message: 'Please enter a valid phone number' }
    }
  },
  
  company: {
    id: 'company',
    name: 'company',
    label: 'Company',
    type: 'text' as const,
    placeholder: 'Acme Inc.',
    icon: fieldIcons.company
  },
  
  message: {
    id: 'message',
    name: 'message',
    label: 'Message',
    type: 'textarea' as const,
    placeholder: 'Tell us more about your inquiry...',
    required: true,
    rows: 5,
    icon: fieldIcons.message,
    validation: {
      required: { value: true, message: 'Message is required' },
      minLength: { value: 10, message: 'Message must be at least 10 characters' }
    }
  },
  
  subject: {
    id: 'subject',
    name: 'subject',
    label: 'Subject',
    type: 'select' as const,
    placeholder: 'Select a subject',
    required: true,
    options: [
      { value: 'general', label: 'General Inquiry' },
      { value: 'support', label: 'Technical Support' },
      { value: 'sales', label: 'Sales Question' },
      { value: 'partnership', label: 'Partnership Opportunity' },
      { value: 'other', label: 'Other' }
    ]
  }
};

/**
 * Complete form presets
 */
export const formPresets: Record<string, FormPreset> = {
  simple: {
    name: 'Simple Contact',
    description: 'Basic contact form with essential fields',
    config: {
      layout: layoutPresets.single,
      style: stylePresets.default,
      fields: [
        commonFields.name,
        commonFields.email,
        commonFields.message
      ]
    }
  },
  
  business: {
    name: 'Business Contact',
    description: 'Professional contact form with company details',
    config: {
      layout: layoutPresets.twoColumn,
      style: stylePresets.outlined,
      fields: [
        { ...commonFields.name, width: 'half' },
        { ...commonFields.email, width: 'half' },
        { ...commonFields.phone, width: 'half' },
        { ...commonFields.company, width: 'half' },
        commonFields.subject,
        commonFields.message
      ]
    }
  },
  
  support: {
    name: 'Support Request',
    description: 'Technical support form with priority and attachments',
    config: {
      layout: layoutPresets.single,
      style: stylePresets.filled,
      fields: [
        commonFields.name,
        commonFields.email,
        {
          id: 'priority',
          name: 'priority',
          label: 'Priority',
          type: 'radio' as const,
          required: true,
          options: [
            { value: 'low', label: 'Low', description: 'Response within 48 hours' },
            { value: 'medium', label: 'Medium', description: 'Response within 24 hours' },
            { value: 'high', label: 'High', description: 'Response within 4 hours' },
            { value: 'urgent', label: 'Urgent', description: 'Immediate response' }
          ]
        },
        commonFields.subject,
        commonFields.message,
        {
          id: 'attachment',
          name: 'attachment',
          label: 'Attachments',
          type: 'file' as const,
          accept: '.pdf,.doc,.docx,.jpg,.png',
          maxFileSize: 5242880, // 5MB
          multiple: true,
          helpText: 'Max 5MB per file. Allowed: PDF, DOC, DOCX, JPG, PNG'
        }
      ]
    }
  },
  
  newsletter: {
    name: 'Newsletter Signup',
    description: 'Email subscription with preferences',
    config: {
      layout: layoutPresets.single,
      style: stylePresets.glass,
      fields: [
        commonFields.email,
        {
          id: 'preferences',
          name: 'preferences',
          label: 'I\'m interested in:',
          type: 'checkbox' as const,
          options: [
            { value: 'news', label: 'Company News' },
            { value: 'products', label: 'Product Updates' },
            { value: 'events', label: 'Events & Webinars' },
            { value: 'resources', label: 'Resources & Guides' }
          ]
        }
      ]
    }
  },
  
  appointment: {
    name: 'Appointment Booking',
    description: 'Schedule appointment with date and time selection',
    config: {
      layout: layoutPresets.twoColumn,
      style: stylePresets.default,
      fields: [
        { ...commonFields.name, width: 'half' },
        { ...commonFields.email, width: 'half' },
        { ...commonFields.phone, width: 'half' },
        {
          id: 'date',
          name: 'date',
          label: 'Preferred Date',
          type: 'date' as const,
          required: true,
          width: 'half',
          icon: fieldIcons.calendar
        },
        {
          id: 'time',
          name: 'time',
          label: 'Preferred Time',
          type: 'select' as const,
          required: true,
          width: 'half',
          options: [
            { value: '09:00', label: '9:00 AM' },
            { value: '10:00', label: '10:00 AM' },
            { value: '11:00', label: '11:00 AM' },
            { value: '14:00', label: '2:00 PM' },
            { value: '15:00', label: '3:00 PM' },
            { value: '16:00', label: '4:00 PM' }
          ]
        },
        {
          id: 'service',
          name: 'service',
          label: 'Service Type',
          type: 'select' as const,
          required: true,
          width: 'half',
          options: [
            { value: 'consultation', label: 'Consultation' },
            { value: 'demo', label: 'Product Demo' },
            { value: 'training', label: 'Training Session' },
            { value: 'support', label: 'Technical Support' }
          ]
        },
        commonFields.message
      ]
    }
  }
};

export const contactFormVariants = {
  layouts: layoutPresets,
  styles: stylePresets,
  presets: formPresets,
  components: {
    inputs: inputStyles,
    labels: labelStyles,
    buttons: buttonStyles,
    errors: errorStyles,
    success: successStyles,
    steps: stepStyles,
    progress: progressBarStyles,
    icons: fieldIcons,
    messages: validationMessages,
    fields: commonFields
  }
};