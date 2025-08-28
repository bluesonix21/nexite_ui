/**
 * @fileoverview Advanced Contact Form component usage examples
 */

import { ContactFormProps } from './types';
import { formPresets } from './variants';

// Example 1: Simple Contact Form
export const simpleContactForm: ContactFormProps = {
  title: 'Get in Touch',
  subtitle: 'We\'d love to hear from you',
  fields: [
    {
      id: 'name',
      name: 'name',
      label: 'Full Name',
      type: 'text',
      placeholder: 'John Doe',
      required: true,
      validation: {
        required: { value: true, message: 'Name is required' },
        minLength: { value: 2, message: 'Name must be at least 2 characters' }
      }
    },
    {
      id: 'email',
      name: 'email',
      label: 'Email Address',
      type: 'email',
      placeholder: 'john@example.com',
      required: true,
      validation: {
        required: { value: true, message: 'Email is required' },
        email: { value: true, message: 'Please enter a valid email' }
      }
    },
    {
      id: 'message',
      name: 'message',
      label: 'Message',
      type: 'textarea',
      placeholder: 'Tell us more...',
      rows: 5,
      required: true,
      validation: {
        required: { value: true, message: 'Message is required' },
        minLength: { value: 10, message: 'Message must be at least 10 characters' }
      }
    }
  ],
  submitText: 'Send Message',
  layout: {
    type: 'single',
    columns: 1,
    gap: 'lg',
    labelPosition: 'top'
  },
  style: {
    variant: 'default',
    colorScheme: 'light',
    size: 'md'
  }
};

// Example 2: Business Contact Form
export const businessContactForm: ContactFormProps = {
  title: 'Business Inquiry',
  subtitle: 'Let\'s discuss your project',
  description: 'Fill out the form below and we\'ll get back to you within 24 hours',
  fields: [
    {
      id: 'firstName',
      name: 'firstName',
      label: 'First Name',
      type: 'text',
      required: true,
      width: 'half'
    },
    {
      id: 'lastName',
      name: 'lastName',
      label: 'Last Name',
      type: 'text',
      required: true,
      width: 'half'
    },
    {
      id: 'email',
      name: 'email',
      label: 'Work Email',
      type: 'email',
      required: true,
      width: 'half'
    },
    {
      id: 'phone',
      name: 'phone',
      label: 'Phone Number',
      type: 'tel',
      placeholder: '+1 (555) 123-4567',
      width: 'half'
    },
    {
      id: 'company',
      name: 'company',
      label: 'Company Name',
      type: 'text',
      required: true,
      width: 'half'
    },
    {
      id: 'jobTitle',
      name: 'jobTitle',
      label: 'Job Title',
      type: 'text',
      width: 'half'
    },
    {
      id: 'industry',
      name: 'industry',
      label: 'Industry',
      type: 'select',
      required: true,
      options: [
        { value: 'technology', label: 'Technology' },
        { value: 'finance', label: 'Finance' },
        { value: 'healthcare', label: 'Healthcare' },
        { value: 'retail', label: 'Retail' },
        { value: 'manufacturing', label: 'Manufacturing' },
        { value: 'other', label: 'Other' }
      ],
      width: 'half'
    },
    {
      id: 'budget',
      name: 'budget',
      label: 'Project Budget',
      type: 'select',
      options: [
        { value: '<10k', label: 'Less than $10,000' },
        { value: '10k-50k', label: '$10,000 - $50,000' },
        { value: '50k-100k', label: '$50,000 - $100,000' },
        { value: '100k+', label: 'More than $100,000' }
      ],
      width: 'half'
    },
    {
      id: 'services',
      name: 'services',
      label: 'Services Interested In',
      type: 'checkbox',
      options: [
        { value: 'web-development', label: 'Web Development' },
        { value: 'mobile-app', label: 'Mobile App Development' },
        { value: 'ui-ux', label: 'UI/UX Design' },
        { value: 'consulting', label: 'Consulting' },
        { value: 'maintenance', label: 'Maintenance & Support' }
      ]
    },
    {
      id: 'projectDetails',
      name: 'projectDetails',
      label: 'Project Details',
      type: 'textarea',
      placeholder: 'Please describe your project requirements...',
      rows: 6,
      required: true
    }
  ],
  layout: {
    type: 'multi-column',
    columns: 2,
    gap: 'lg',
    labelPosition: 'top'
  },
  style: {
    variant: 'outlined',
    colorScheme: 'light',
    size: 'lg'
  },
  submitText: 'Submit Inquiry',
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
};

// Example 3: Multi-Step Application Form
export const multiStepApplicationForm: ContactFormProps = {
  title: 'Job Application',
  subtitle: 'Join our amazing team',
  steps: [
    {
      id: 'personal',
      title: 'Personal Information',
      subtitle: 'Tell us about yourself',
      icon: '👤',
      fields: [
        {
          id: 'firstName',
          name: 'firstName',
          label: 'First Name',
          type: 'text',
          required: true,
          width: 'half'
        },
        {
          id: 'lastName',
          name: 'lastName',
          label: 'Last Name',
          type: 'text',
          required: true,
          width: 'half'
        },
        {
          id: 'email',
          name: 'email',
          label: 'Email Address',
          type: 'email',
          required: true,
          width: 'half'
        },
        {
          id: 'phone',
          name: 'phone',
          label: 'Phone Number',
          type: 'tel',
          required: true,
          width: 'half'
        },
        {
          id: 'address',
          name: 'address',
          label: 'Address',
          type: 'text',
          placeholder: 'Street address',
          required: true
        },
        {
          id: 'city',
          name: 'city',
          label: 'City',
          type: 'text',
          required: true,
          width: 'third'
        },
        {
          id: 'state',
          name: 'state',
          label: 'State/Province',
          type: 'text',
          required: true,
          width: 'third'
        },
        {
          id: 'zipCode',
          name: 'zipCode',
          label: 'ZIP/Postal Code',
          type: 'text',
          required: true,
          width: 'third'
        }
      ]
    },
    {
      id: 'experience',
      title: 'Professional Experience',
      subtitle: 'Your work history',
      icon: '💼',
      fields: [
        {
          id: 'currentJobTitle',
          name: 'currentJobTitle',
          label: 'Current Job Title',
          type: 'text',
          required: true
        },
        {
          id: 'currentCompany',
          name: 'currentCompany',
          label: 'Current Company',
          type: 'text',
          required: true
        },
        {
          id: 'yearsExperience',
          name: 'yearsExperience',
          label: 'Years of Experience',
          type: 'select',
          required: true,
          options: [
            { value: '0-2', label: '0-2 years' },
            { value: '3-5', label: '3-5 years' },
            { value: '6-10', label: '6-10 years' },
            { value: '10+', label: 'More than 10 years' }
          ]
        },
        {
          id: 'skills',
          name: 'skills',
          label: 'Key Skills',
          type: 'text',
          placeholder: 'e.g., JavaScript, React, Node.js',
          helpText: 'Separate skills with commas',
          required: true
        },
        {
          id: 'education',
          name: 'education',
          label: 'Highest Education',
          type: 'select',
          required: true,
          options: [
            { value: 'high-school', label: 'High School' },
            { value: 'associate', label: 'Associate Degree' },
            { value: 'bachelor', label: 'Bachelor\'s Degree' },
            { value: 'master', label: 'Master\'s Degree' },
            { value: 'phd', label: 'PhD' }
          ]
        },
        {
          id: 'resume',
          name: 'resume',
          label: 'Upload Resume',
          type: 'file',
          accept: '.pdf,.doc,.docx',
          required: true,
          helpText: 'PDF or Word document (max 5MB)'
        }
      ]
    },
    {
      id: 'position',
      title: 'Position Details',
      subtitle: 'What role are you applying for?',
      icon: '🎯',
      fields: [
        {
          id: 'position',
          name: 'position',
          label: 'Position Applying For',
          type: 'select',
          required: true,
          options: [
            { value: 'frontend', label: 'Frontend Developer' },
            { value: 'backend', label: 'Backend Developer' },
            { value: 'fullstack', label: 'Full Stack Developer' },
            { value: 'designer', label: 'UI/UX Designer' },
            { value: 'pm', label: 'Product Manager' }
          ]
        },
        {
          id: 'availability',
          name: 'availability',
          label: 'Availability',
          type: 'radio',
          required: true,
          options: [
            { value: 'immediate', label: 'Immediately' },
            { value: '2-weeks', label: 'In 2 weeks' },
            { value: '1-month', label: 'In 1 month' },
            { value: 'other', label: 'Other' }
          ]
        },
        {
          id: 'workType',
          name: 'workType',
          label: 'Preferred Work Type',
          type: 'radio',
          required: true,
          options: [
            { value: 'full-time', label: 'Full Time' },
            { value: 'part-time', label: 'Part Time' },
            { value: 'contract', label: 'Contract' },
            { value: 'freelance', label: 'Freelance' }
          ]
        },
        {
          id: 'salary',
          name: 'salary',
          label: 'Expected Salary Range',
          type: 'select',
          required: true,
          options: [
            { value: '50k-70k', label: '$50,000 - $70,000' },
            { value: '70k-90k', label: '$70,000 - $90,000' },
            { value: '90k-120k', label: '$90,000 - $120,000' },
            { value: '120k+', label: 'More than $120,000' }
          ]
        },
        {
          id: 'coverLetter',
          name: 'coverLetter',
          label: 'Cover Letter',
          type: 'textarea',
          placeholder: 'Tell us why you\'re interested in this position...',
          rows: 8,
          required: true
        }
      ]
    }
  ],
  layout: {
    type: 'single',
    columns: 1,
    gap: 'lg',
    labelPosition: 'top'
  },
  style: {
    variant: 'filled',
    colorScheme: 'light',
    size: 'lg'
  },
  showProgress: true,
  showStepNumbers: true,
  allowStepNavigation: true,
  submitText: 'Submit Application',
  submitIcon: '📨'
};

// Example 4: Support Ticket Form
export const supportTicketForm: ContactFormProps = {
  title: 'Submit Support Ticket',
  subtitle: 'We\'re here to help',
  fields: [
    {
      id: 'ticketType',
      name: 'ticketType',
      label: 'Issue Type',
      type: 'select',
      required: true,
      options: [
        { value: 'bug', label: '🐛 Bug Report' },
        { value: 'feature', label: '✨ Feature Request' },
        { value: 'support', label: '🛠️ Technical Support' },
        { value: 'billing', label: '💳 Billing Issue' },
        { value: 'other', label: '📝 Other' }
      ]
    },
    {
      id: 'priority',
      name: 'priority',
      label: 'Priority Level',
      type: 'radio',
      required: true,
      options: [
        { 
          value: 'low', 
          label: 'Low', 
          description: 'Can wait - Response within 48 hours',
          icon: '🟢'
        },
        { 
          value: 'medium', 
          label: 'Medium', 
          description: 'Should be fixed soon - Response within 24 hours',
          icon: '🟡'
        },
        { 
          value: 'high', 
          label: 'High', 
          description: 'Urgent issue - Response within 4 hours',
          icon: '🟠'
        },
        { 
          value: 'critical', 
          label: 'Critical', 
          description: 'System down - Immediate response',
          icon: '🔴'
        }
      ]
    },
    {
      id: 'subject',
      name: 'subject',
      label: 'Subject',
      type: 'text',
      placeholder: 'Brief description of the issue',
      required: true
    },
    {
      id: 'description',
      name: 'description',
      label: 'Detailed Description',
      type: 'textarea',
      placeholder: 'Please provide as much detail as possible...',
      rows: 8,
      required: true
    },
    {
      id: 'steps',
      name: 'steps',
      label: 'Steps to Reproduce (if applicable)',
      type: 'textarea',
      placeholder: '1. Go to...\n2. Click on...\n3. See error',
      rows: 5
    },
    {
      id: 'attachments',
      name: 'attachments',
      label: 'Attachments',
      type: 'file',
      accept: 'image/*,.pdf,.doc,.docx,.txt,.log',
      multiple: true,
      helpText: 'Screenshots or relevant files (max 10MB total)'
    },
    {
      id: 'email',
      name: 'email',
      label: 'Your Email',
      type: 'email',
      required: true,
      width: 'half'
    },
    {
      id: 'accountId',
      name: 'accountId',
      label: 'Account ID (optional)',
      type: 'text',
      width: 'half'
    }
  ],
  layout: {
    type: 'single',
    columns: 1,
    gap: 'lg',
    labelPosition: 'top'
  },
  style: {
    variant: 'default',
    colorScheme: 'light'
  },
  submitText: 'Submit Ticket',
  successMessage: 'Your ticket has been submitted successfully. We\'ll get back to you soon!',
  errorMessage: 'Failed to submit ticket. Please try again or contact support directly.'
};

// Example 5: Newsletter Subscription with Preferences
export const newsletterForm: ContactFormProps = {
  title: '📧 Stay Updated',
  subtitle: 'Subscribe to our newsletter',
  description: 'Get the latest news, updates, and exclusive offers delivered to your inbox',
  fields: [
    {
      id: 'email',
      name: 'email',
      label: 'Email Address',
      type: 'email',
      placeholder: 'your@email.com',
      required: true,
      validation: {
        required: { value: true, message: 'Email is required' },
        email: { value: true, message: 'Please enter a valid email' }
      }
    },
    {
      id: 'firstName',
      name: 'firstName',
      label: 'First Name (optional)',
      type: 'text',
      placeholder: 'John'
    },
    {
      id: 'interests',
      name: 'interests',
      label: 'I\'m interested in:',
      type: 'checkbox',
      options: [
        { value: 'news', label: '📰 Company News & Updates' },
        { value: 'products', label: '🎉 New Product Announcements' },
        { value: 'tutorials', label: '📚 Tutorials & How-To Guides' },
        { value: 'events', label: '📅 Events & Webinars' },
        { value: 'offers', label: '💰 Special Offers & Discounts' }
      ]
    },
    {
      id: 'frequency',
      name: 'frequency',
      label: 'Email Frequency',
      type: 'radio',
      options: [
        { value: 'daily', label: 'Daily Digest' },
        { value: 'weekly', label: 'Weekly Summary' },
        { value: 'monthly', label: 'Monthly Newsletter' }
      ],
      defaultValue: 'weekly'
    }
  ],
  layout: {
    type: 'single',
    columns: 1,
    gap: 'md',
    labelPosition: 'top'
  },
  style: {
    variant: 'glass',
    colorScheme: 'dark',
    size: 'lg'
  },
  submitText: 'Subscribe Now',
  submitIcon: '🚀',
  privacyPolicy: {
    enabled: true,
    text: 'By subscribing, you agree to our',
    link: '/privacy'
  }
};

// Example 6: Event Registration Form
export const eventRegistrationForm: ContactFormProps = {
  title: '🎊 Event Registration',
  subtitle: 'Annual Tech Conference 2024',
  description: 'March 15-17, 2024 | San Francisco, CA',
  fields: [
    {
      id: 'attendeeType',
      name: 'attendeeType',
      label: 'Registration Type',
      type: 'radio',
      required: true,
      options: [
        { 
          value: 'individual', 
          label: 'Individual - $299',
          description: 'Single attendee registration'
        },
        { 
          value: 'team', 
          label: 'Team (3-5 people) - $999',
          description: 'Group discount available'
        },
        { 
          value: 'corporate', 
          label: 'Corporate (6+ people) - Custom',
          description: 'Contact us for pricing'
        },
        { 
          value: 'student', 
          label: 'Student - $99',
          description: 'Valid student ID required'
        }
      ]
    },
    {
      id: 'name',
      name: 'name',
      label: 'Full Name',
      type: 'text',
      required: true,
      width: 'half'
    },
    {
      id: 'email',
      name: 'email',
      label: 'Email Address',
      type: 'email',
      required: true,
      width: 'half'
    },
    {
      id: 'company',
      name: 'company',
      label: 'Company/Organization',
      type: 'text',
      width: 'half'
    },
    {
      id: 'jobTitle',
      name: 'jobTitle',
      label: 'Job Title',
      type: 'text',
      width: 'half'
    },
    {
      id: 'workshops',
      name: 'workshops',
      label: 'Workshop Preferences (Select up to 3)',
      type: 'checkbox',
      options: [
        { value: 'ai-ml', label: '🤖 AI & Machine Learning' },
        { value: 'cloud', label: '☁️ Cloud Architecture' },
        { value: 'security', label: '🔐 Cybersecurity' },
        { value: 'devops', label: '⚙️ DevOps Best Practices' },
        { value: 'frontend', label: '🎨 Modern Frontend Development' },
        { value: 'mobile', label: '📱 Mobile App Development' }
      ]
    },
    {
      id: 'dietary',
      name: 'dietary',
      label: 'Dietary Restrictions',
      type: 'select',
      options: [
        { value: 'none', label: 'No restrictions' },
        { value: 'vegetarian', label: 'Vegetarian' },
        { value: 'vegan', label: 'Vegan' },
        { value: 'gluten-free', label: 'Gluten-free' },
        { value: 'halal', label: 'Halal' },
        { value: 'kosher', label: 'Kosher' },
        { value: 'other', label: 'Other (specify in notes)' }
      ]
    },
    {
      id: 'specialNeeds',
      name: 'specialNeeds',
      label: 'Special Accommodations',
      type: 'textarea',
      placeholder: 'Let us know if you need any special accommodations...',
      rows: 3
    },
    {
      id: 'networking',
      name: 'networking',
      label: 'Interested in networking events?',
      type: 'toggle',
      defaultValue: true
    }
  ],
  layout: {
    type: 'multi-column',
    columns: 2,
    gap: 'lg',
    labelPosition: 'top'
  },
  style: {
    variant: 'default',
    colorScheme: 'light',
    size: 'lg'
  },
  submitText: 'Complete Registration',
  submitIcon: '✅',
  termsAndConditions: {
    enabled: true,
    required: true,
    text: 'I agree to the event',
    link: '/event-terms'
  }
};

// Example 7: Feedback Form with Rating
export const feedbackForm: ContactFormProps = {
  title: '💭 We Value Your Feedback',
  subtitle: 'Help us improve our service',
  fields: [
    {
      id: 'overallRating',
      name: 'overallRating',
      label: 'Overall Experience',
      type: 'rating',
      max: 5,
      required: true
    },
    {
      id: 'aspects',
      name: 'aspects',
      label: 'Rate specific aspects:',
      type: 'radio',
      options: [
        { value: 'excellent', label: '😊 Excellent' },
        { value: 'good', label: '🙂 Good' },
        { value: 'average', label: '😐 Average' },
        { value: 'poor', label: '😕 Poor' }
      ]
    },
    {
      id: 'improvements',
      name: 'improvements',
      label: 'What can we improve?',
      type: 'checkbox',
      options: [
        { value: 'speed', label: 'Response Speed' },
        { value: 'ui', label: 'User Interface' },
        { value: 'features', label: 'Features' },
        { value: 'support', label: 'Customer Support' },
        { value: 'documentation', label: 'Documentation' }
      ]
    },
    {
      id: 'comments',
      name: 'comments',
      label: 'Additional Comments',
      type: 'textarea',
      placeholder: 'Share your thoughts...',
      rows: 5
    },
    {
      id: 'recommend',
      name: 'recommend',
      label: 'Would you recommend us to others?',
      type: 'toggle'
    },
    {
      id: 'email',
      name: 'email',
      label: 'Email (optional)',
      type: 'email',
      placeholder: 'If you\'d like us to follow up',
      helpText: 'We\'ll only use this to respond to your feedback'
    }
  ],
  layout: {
    type: 'single',
    columns: 1,
    gap: 'lg',
    labelPosition: 'top'
  },
  style: {
    variant: 'neumorphic',
    colorScheme: 'light',
    size: 'lg'
  },
  submitText: 'Submit Feedback',
  successMessage: 'Thank you for your feedback! We really appreciate it.',
  captcha: {
    enabled: true,
    type: 'math'
  }
};

// Export all examples
export const contactFormExamples = {
  simple: simpleContactForm,
  business: businessContactForm,
  multiStep: multiStepApplicationForm,
  support: supportTicketForm,
  newsletter: newsletterForm,
  event: eventRegistrationForm,
  feedback: feedbackForm,
  // Using presets from variants
  presetSimple: formPresets.simple.config,
  presetBusiness: formPresets.business.config,
  presetSupport: formPresets.support.config,
  presetNewsletter: formPresets.newsletter.config,
  presetAppointment: formPresets.appointment.config
};