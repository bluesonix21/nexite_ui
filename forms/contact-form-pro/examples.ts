/**
 * @fileoverview Contact Form Pro example configurations
 * Ready-to-use contact form examples for different use cases
 */

import { ContactFormProProps } from './types';

/**
 * Simple contact form
 */
export const simpleContactExample: ContactFormProProps = {
  title: 'Contact Us',
  description: 'Send us a message and we\'ll get back to you as soon as possible.',
  layout: 'single-column',
  style: 'modern',
  size: 'md',
  fields: [
    {
      type: 'text',
      name: 'name',
      label: 'Full Name',
      placeholder: 'Enter your full name',
      required: true
    },
    {
      type: 'email',
      name: 'email',
      label: 'Email Address',
      placeholder: 'Enter your email address',
      required: true
    },
    {
      type: 'textarea',
      name: 'message',
      label: 'Message',
      placeholder: 'Enter your message',
      required: true,
      validation: {
        minLength: 10,
        maxLength: 500
      }
    }
  ],
  submitText: 'Send Message',
  successConfig: {
    message: 'Thank you! We\'ll get back to you soon.',
    autoHide: 3000
  },
  maxWidth: 'md'
};

/**
 * Business inquiry form
 */
export const businessInquiryExample: ContactFormProProps = {
  title: 'Business Inquiry',
  subtitle: 'Partnership Opportunities',
  description: 'Interested in partnering with us? Fill out this form and our business development team will contact you.',
  layout: 'two-column',
  style: 'bordered',
  size: 'lg',
  fields: [
    {
      type: 'text',
      name: 'firstName',
      label: 'First Name',
      placeholder: 'John',
      required: true,
      width: 'half'
    },
    {
      type: 'text',
      name: 'lastName',
      label: 'Last Name',
      placeholder: 'Doe',
      required: true,
      width: 'half'
    },
    {
      type: 'email',
      name: 'email',
      label: 'Business Email',
      placeholder: 'john@company.com',
      required: true,
      width: 'half'
    },
    {
      type: 'phone',
      name: 'phone',
      label: 'Phone Number',
      placeholder: '+1 (555) 123-4567',
      required: true,
      width: 'half'
    },
    {
      type: 'text',
      name: 'company',
      label: 'Company Name',
      placeholder: 'Acme Corporation',
      required: true,
      width: 'half'
    },
    {
      type: 'text',
      name: 'title',
      label: 'Job Title',
      placeholder: 'CEO, Marketing Director, etc.',
      required: true,
      width: 'half'
    },
    {
      type: 'select',
      name: 'companySize',
      label: 'Company Size',
      placeholder: 'Select company size',
      required: true,
      width: 'half',
      options: [
        { value: 'startup', label: 'Startup (1-10 employees)' },
        { value: 'small', label: 'Small Business (11-50 employees)' },
        { value: 'medium', label: 'Medium Business (51-200 employees)' },
        { value: 'large', label: 'Large Enterprise (200+ employees)' }
      ]
    },
    {
      type: 'select',
      name: 'industry',
      label: 'Industry',
      placeholder: 'Select your industry',
      required: true,
      width: 'half',
      options: [
        { value: 'technology', label: 'Technology' },
        { value: 'healthcare', label: 'Healthcare' },
        { value: 'finance', label: 'Finance' },
        { value: 'education', label: 'Education' },
        { value: 'retail', label: 'Retail' },
        { value: 'manufacturing', label: 'Manufacturing' },
        { value: 'other', label: 'Other' }
      ]
    },
    {
      type: 'radio',
      name: 'partnershipType',
      label: 'Partnership Type',
      required: true,
      width: 'full',
      options: [
        { value: 'reseller', label: 'Reseller Partnership' },
        { value: 'integration', label: 'Technology Integration' },
        { value: 'referral', label: 'Referral Program' },
        { value: 'strategic', label: 'Strategic Alliance' },
        { value: 'other', label: 'Other Partnership' }
      ]
    },
    {
      type: 'textarea',
      name: 'description',
      label: 'Partnership Description',
      placeholder: 'Please describe your partnership proposal and goals...',
      required: true,
      width: 'full',
      validation: {
        minLength: 50,
        maxLength: 1500
      },
      showCharCount: true
    }
  ],
  submitText: 'Submit Inquiry',
  successConfig: {
    message: 'Thank you for your partnership inquiry! Our business development team will review your proposal and contact you within 2-3 business days.',
    buttons: [
      {
        label: 'View Partnership Benefits',
        action: 'openPartnershipPage',
        style: 'primary'
      }
    ]
  },
  validation: {
    realtime: true,
    showErrors: true,
    showRequired: true,
    requiredIndicator: '*'
  },
  maxWidth: 'xl'
};

/**
 * Multi-step application form
 */
export const multiStepApplicationExample: ContactFormProProps = {
  title: 'Job Application',
  subtitle: 'Join Our Team',
  description: 'Complete this application to be considered for open positions at our company.',
  layout: 'multi-step',
  style: 'shadowed',
  size: 'lg',
  enableSections: true,
  sections: [
    {
      id: 'personal-info',
      title: 'Personal Information',
      description: 'Tell us about yourself',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
      </svg>`,
      fields: ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode']
    },
    {
      id: 'professional-info',
      title: 'Professional Background',
      description: 'Your work experience and skills',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V8a2 2 0 002 2h2a2 2 0 002-2V6zM4 18v-6a2 2 0 012-2h2a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2z"/>
      </svg>`,
      fields: ['position', 'experience', 'education', 'skills', 'salary', 'startDate']
    },
    {
      id: 'additional-info',
      title: 'Additional Information',
      description: 'Cover letter and references',
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>`,
      fields: ['coverLetter', 'resume', 'portfolio', 'references', 'availability']
    }
  ],
  fields: [
    // Personal Information
    {
      type: 'text',
      name: 'firstName',
      label: 'First Name',
      placeholder: 'Enter your first name',
      required: true,
      width: 'half',
      section: 'personal-info'
    },
    {
      type: 'text',
      name: 'lastName',
      label: 'Last Name',
      placeholder: 'Enter your last name',
      required: true,
      width: 'half',
      section: 'personal-info'
    },
    {
      type: 'email',
      name: 'email',
      label: 'Email Address',
      placeholder: 'your@email.com',
      required: true,
      width: 'half',
      section: 'personal-info'
    },
    {
      type: 'phone',
      name: 'phone',
      label: 'Phone Number',
      placeholder: '+1 (555) 123-4567',
      required: true,
      width: 'half',
      section: 'personal-info'
    },
    {
      type: 'text',
      name: 'address',
      label: 'Street Address',
      placeholder: '123 Main Street',
      required: true,
      width: 'full',
      section: 'personal-info'
    },
    {
      type: 'text',
      name: 'city',
      label: 'City',
      placeholder: 'New York',
      required: true,
      width: 'third',
      section: 'personal-info'
    },
    {
      type: 'text',
      name: 'state',
      label: 'State',
      placeholder: 'NY',
      required: true,
      width: 'third',
      section: 'personal-info'
    },
    {
      type: 'text',
      name: 'zipCode',
      label: 'ZIP Code',
      placeholder: '10001',
      required: true,
      width: 'third',
      section: 'personal-info'
    },
    
    // Professional Information
    {
      type: 'select',
      name: 'position',
      label: 'Position Applied For',
      placeholder: 'Select position',
      required: true,
      width: 'full',
      section: 'professional-info',
      options: [
        { value: 'frontend-developer', label: 'Frontend Developer' },
        { value: 'backend-developer', label: 'Backend Developer' },
        { value: 'fullstack-developer', label: 'Full Stack Developer' },
        { value: 'designer', label: 'UI/UX Designer' },
        { value: 'product-manager', label: 'Product Manager' },
        { value: 'marketing-manager', label: 'Marketing Manager' }
      ]
    },
    {
      type: 'select',
      name: 'experience',
      label: 'Years of Experience',
      placeholder: 'Select experience level',
      required: true,
      width: 'half',
      section: 'professional-info',
      options: [
        { value: '0-1', label: '0-1 years' },
        { value: '2-3', label: '2-3 years' },
        { value: '4-6', label: '4-6 years' },
        { value: '7-10', label: '7-10 years' },
        { value: '10+', label: '10+ years' }
      ]
    },
    {
      type: 'select',
      name: 'education',
      label: 'Education Level',
      placeholder: 'Select education',
      required: true,
      width: 'half',
      section: 'professional-info',
      options: [
        { value: 'high-school', label: 'High School' },
        { value: 'associates', label: 'Associate Degree' },
        { value: 'bachelors', label: 'Bachelor\'s Degree' },
        { value: 'masters', label: 'Master\'s Degree' },
        { value: 'phd', label: 'PhD' }
      ]
    },
    {
      type: 'textarea',
      name: 'skills',
      label: 'Key Skills',
      placeholder: 'List your relevant skills and technologies...',
      required: true,
      width: 'full',
      section: 'professional-info',
      validation: {
        minLength: 20,
        maxLength: 500
      }
    },
    {
      type: 'range',
      name: 'salary',
      label: 'Expected Salary (USD)',
      width: 'half',
      section: 'professional-info',
      validation: {
        min: 30000,
        max: 200000
      },
      defaultValue: '75000'
    },
    {
      type: 'date',
      name: 'startDate',
      label: 'Available Start Date',
      required: true,
      width: 'half',
      section: 'professional-info'
    },
    
    // Additional Information
    {
      type: 'textarea',
      name: 'coverLetter',
      label: 'Cover Letter',
      placeholder: 'Tell us why you\'re interested in this position...',
      required: true,
      width: 'full',
      section: 'additional-info',
      validation: {
        minLength: 100,
        maxLength: 2000
      },
      showCharCount: true
    },
    {
      type: 'file',
      name: 'resume',
      label: 'Resume (PDF)',
      required: true,
      width: 'half',
      section: 'additional-info',
      validation: {
        fileTypes: ['.pdf'],
        maxFileSize: 5
      }
    },
    {
      type: 'file',
      name: 'portfolio',
      label: 'Portfolio (Optional)',
      required: false,
      width: 'half',
      section: 'additional-info',
      validation: {
        fileTypes: ['.pdf', '.zip'],
        maxFileSize: 10
      }
    },
    {
      type: 'textarea',
      name: 'references',
      label: 'References',
      placeholder: 'Please provide 2-3 professional references...',
      required: false,
      width: 'full',
      section: 'additional-info',
      validation: {
        maxLength: 1000
      }
    },
    {
      type: 'checkbox',
      name: 'availability',
      label: 'I am available for a phone/video interview within the next two weeks',
      required: true,
      width: 'full',
      section: 'additional-info'
    }
  ],
  stepNavigation: {
    showProgress: true,
    showStepNumbers: true,
    allowSkip: false,
    saveProgress: true
  },
  enableFileUploads: true,
  enableDraftSave: true,
  autoSaveDrafts: true,
  submitText: 'Submit Application',
  successConfig: {
    message: 'Your application has been submitted successfully! We\'ll review your application and contact you within 5-7 business days.',
    buttons: [
      {
        label: 'View Job Openings',
        action: 'viewJobs',
        style: 'secondary'
      }
    ]
  },
  maxWidth: 'xl'
};

/**
 * Support ticket form
 */
export const supportTicketExample: ContactFormProProps = {
  title: 'Technical Support',
  subtitle: 'Need Help?',
  description: 'Submit a support ticket and our technical team will assist you.',
  layout: 'single-column',
  style: 'filled',
  size: 'md',
  fields: [
    {
      type: 'text',
      name: 'name',
      label: 'Full Name',
      placeholder: 'Enter your full name',
      required: true,
      width: 'half'
    },
    {
      type: 'email',
      name: 'email',
      label: 'Email Address',
      placeholder: 'Enter your email address',
      required: true,
      width: 'half'
    },
    {
      type: 'select',
      name: 'priority',
      label: 'Priority Level',
      placeholder: 'Select priority',
      required: true,
      width: 'half',
      options: [
        { value: 'low', label: 'Low - General question' },
        { value: 'medium', label: 'Medium - Feature request' },
        { value: 'high', label: 'High - System issue' },
        { value: 'critical', label: 'Critical - Service down' }
      ]
    },
    {
      type: 'select',
      name: 'category',
      label: 'Issue Category',
      placeholder: 'Select category',
      required: true,
      width: 'half',
      options: [
        { value: 'account', label: 'Account & Billing' },
        { value: 'technical', label: 'Technical Issue' },
        { value: 'feature', label: 'Feature Request' },
        { value: 'bug', label: 'Bug Report' },
        { value: 'integration', label: 'Integration Support' },
        { value: 'other', label: 'Other' }
      ]
    },
    {
      type: 'text',
      name: 'subject',
      label: 'Subject',
      placeholder: 'Brief description of the issue',
      required: true,
      width: 'full'
    },
    {
      type: 'textarea',
      name: 'description',
      label: 'Issue Description',
      placeholder: 'Please provide detailed information about the issue, including steps to reproduce...',
      required: true,
      width: 'full',
      validation: {
        minLength: 20,
        maxLength: 2000
      },
      showCharCount: true
    },
    {
      type: 'textarea',
      name: 'environment',
      label: 'Environment Details',
      placeholder: 'Operating system, browser, version, etc.',
      required: false,
      width: 'full',
      conditional: {
        field: 'category',
        operator: 'equals',
        value: 'technical'
      }
    },
    {
      type: 'file',
      name: 'attachments',
      label: 'Screenshots/Files',
      required: false,
      width: 'full',
      validation: {
        fileTypes: ['.png', '.jpg', '.jpeg', '.gif', '.pdf', '.txt', '.log'],
        maxFileSize: 10
      },
      description: 'Upload screenshots, error logs, or relevant files (max 10MB)',
      attributes: {
        multiple: 'true'
      }
    },
    {
      type: 'checkbox',
      name: 'urgentNotification',
      label: 'Send me SMS notifications for updates on this ticket',
      required: false,
      width: 'full',
      conditional: {
        field: 'priority',
        operator: 'equals',
        value: 'critical'
      }
    }
  ],
  enableFileUploads: true,
  submitText: 'Submit Ticket',
  successConfig: {
    message: 'Your support ticket has been created successfully! You\'ll receive a confirmation email with your ticket number shortly.',
    buttons: [
      {
        label: 'View Ticket Status',
        action: 'openTicketPortal',
        style: 'primary'
      }
    ]
  },
  validation: {
    realtime: true,
    showErrors: true,
    showRequired: true
  },
  maxWidth: 'lg'
};

/**
 * Consultation booking form
 */
export const consultationBookingExample: ContactFormProProps = {
  title: 'Book a Consultation',
  subtitle: 'Free Strategy Session',
  description: 'Schedule a complimentary 30-minute consultation with our experts to discuss your project needs.',
  layout: 'card',
  style: 'glassmorphic',
  size: 'lg',
  fields: [
    {
      type: 'text',
      name: 'firstName',
      label: 'First Name',
      placeholder: 'Enter your first name',
      required: true,
      width: 'half'
    },
    {
      type: 'text',
      name: 'lastName',
      label: 'Last Name',
      placeholder: 'Enter your last name',
      required: true,
      width: 'half'
    },
    {
      type: 'email',
      name: 'email',
      label: 'Email Address',
      placeholder: 'your@company.com',
      required: true,
      width: 'half'
    },
    {
      type: 'phone',
      name: 'phone',
      label: 'Phone Number',
      placeholder: '+1 (555) 123-4567',
      required: true,
      width: 'half'
    },
    {
      type: 'text',
      name: 'company',
      label: 'Company Name',
      placeholder: 'Your company name',
      required: false,
      width: 'half'
    },
    {
      type: 'text',
      name: 'website',
      label: 'Website',
      placeholder: 'https://yourwebsite.com',
      required: false,
      width: 'half'
    },
    {
      type: 'select',
      name: 'serviceType',
      label: 'Service Interest',
      placeholder: 'Select service type',
      required: true,
      width: 'half',
      options: [
        { value: 'web-development', label: 'Web Development' },
        { value: 'mobile-app', label: 'Mobile App Development' },
        { value: 'ecommerce', label: 'E-commerce Solutions' },
        { value: 'digital-marketing', label: 'Digital Marketing' },
        { value: 'consulting', label: 'Technology Consulting' },
        { value: 'other', label: 'Other Services' }
      ]
    },
    {
      type: 'select',
      name: 'budget',
      label: 'Project Budget',
      placeholder: 'Select budget range',
      required: true,
      width: 'half',
      options: [
        { value: '5k-15k', label: '$5,000 - $15,000' },
        { value: '15k-30k', label: '$15,000 - $30,000' },
        { value: '30k-50k', label: '$30,000 - $50,000' },
        { value: '50k-100k', label: '$50,000 - $100,000' },
        { value: '100k+', label: '$100,000+' }
      ]
    },
    {
      type: 'select',
      name: 'timeline',
      label: 'Project Timeline',
      placeholder: 'Select timeline',
      required: true,
      width: 'half',
      options: [
        { value: 'asap', label: 'ASAP' },
        { value: '1-3months', label: '1-3 months' },
        { value: '3-6months', label: '3-6 months' },
        { value: '6-12months', label: '6-12 months' },
        { value: 'flexible', label: 'Flexible' }
      ]
    },
    {
      type: 'radio',
      name: 'preferredTime',
      label: 'Preferred Meeting Time',
      required: true,
      width: 'half',
      options: [
        { value: 'morning', label: 'Morning (9AM - 12PM)' },
        { value: 'afternoon', label: 'Afternoon (12PM - 5PM)' },
        { value: 'evening', label: 'Evening (5PM - 8PM)' }
      ]
    },
    {
      type: 'textarea',
      name: 'projectDetails',
      label: 'Project Details',
      placeholder: 'Tell us about your project goals, challenges, and requirements...',
      required: true,
      width: 'full',
      validation: {
        minLength: 50,
        maxLength: 1500
      },
      showCharCount: true
    },
    {
      type: 'checkbox',
      name: 'newsletters',
      label: 'I\'d like to receive updates about industry insights and company news',
      required: false,
      width: 'full'
    }
  ],
  submitText: 'Book Consultation',
  successConfig: {
    message: 'Thank you for booking a consultation! We\'ll contact you within 24 hours to schedule your free strategy session.',
    buttons: [
      {
        label: 'View Our Portfolio',
        action: 'openPortfolio',
        style: 'primary'
      },
      {
        label: 'Download Our Guide',
        action: 'downloadGuide',
        style: 'secondary'
      }
    ]
  },
  validation: {
    realtime: true,
    showErrors: true,
    showRequired: true,
    requiredIndicator: '*'
  },
  maxWidth: 'xl'
};

/**
 * All examples export
 */
export const contactFormProExamples = {
  simpleContact: simpleContactExample,
  businessInquiry: businessInquiryExample,
  multiStepApplication: multiStepApplicationExample,
  supportTicket: supportTicketExample,
  consultationBooking: consultationBookingExample
};