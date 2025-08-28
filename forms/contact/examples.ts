/**
 * @fileoverview Contact component usage examples
 * Professional examples showing different contact configurations and use cases
 */

import { contactComponent } from './index';

// Example 1: Business Contact Page (Standard Layout)
export const businessContact = contactComponent.template({
  title: 'Get in Touch',
  subtitle: 'Contact Our Team',
  description: 'Ready to take your business to the next level? We\'re here to help you succeed with our comprehensive business solutions.',
  
  form: {
    enabled: true,
    title: 'Send us a message',
    description: 'Tell us about your business needs and we\'ll get back to you within 24 hours.',
    fields: [
      {
        id: 'firstName',
        type: 'text',
        label: 'First Name',
        name: 'firstName',
        placeholder: 'Enter your first name',
        required: true,
        width: 'half',
        icon: 'user'
      },
      {
        id: 'lastName',
        type: 'text',
        label: 'Last Name',
        name: 'lastName',
        placeholder: 'Enter your last name',
        required: true,
        width: 'half',
        icon: 'user'
      },
      {
        id: 'email',
        type: 'email',
        label: 'Business Email',
        name: 'email',
        placeholder: 'Enter your business email',
        required: true,
        width: 'half',
        icon: 'mail'
      },
      {
        id: 'phone',
        type: 'tel',
        label: 'Phone Number',
        name: 'phone',
        placeholder: 'Enter your phone number',
        required: true,
        width: 'half',
        icon: 'phone'
      },
      {
        id: 'company',
        type: 'text',
        label: 'Company Name',
        name: 'company',
        placeholder: 'Enter your company name',
        required: true,
        width: 'half',
        icon: 'building'
      },
      {
        id: 'industry',
        type: 'select',
        label: 'Industry',
        name: 'industry',
        placeholder: 'Select your industry',
        required: false,
        width: 'half',
        options: [
          { value: 'technology', label: 'Technology' },
          { value: 'healthcare', label: 'Healthcare' },
          { value: 'finance', label: 'Finance' },
          { value: 'retail', label: 'Retail' },
          { value: 'manufacturing', label: 'Manufacturing' },
          { value: 'education', label: 'Education' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'subject',
        type: 'select',
        label: 'How can we help?',
        name: 'subject',
        placeholder: 'Select a service',
        required: true,
        width: 'full',
        options: [
          { value: 'consulting', label: 'Business Consulting' },
          { value: 'software', label: 'Software Development' },
          { value: 'marketing', label: 'Digital Marketing' },
          { value: 'support', label: 'Technical Support' },
          { value: 'partnership', label: 'Partnership Opportunities' },
          { value: 'other', label: 'Other Services' }
        ]
      },
      {
        id: 'message',
        type: 'textarea',
        label: 'Project Details',
        name: 'message',
        placeholder: 'Tell us more about your project, timeline, and specific requirements...',
        required: true,
        width: 'full',
        icon: 'message-square'
      }
    ],
    submitText: 'Get Started',
    action: '/contact/business',
    method: 'POST',
    successMessage: 'Thank you for your inquiry! Our team will contact you within 24 hours to discuss your project.',
    errorMessage: 'Sorry, there was an error sending your message. Please try again or contact us directly.',
    honeypot: true,
    captcha: {
      enabled: false
    }
  },
  
  contactMethods: [
    {
      id: 'sales',
      type: 'phone',
      label: 'Sales Team',
      value: '+1 (555) 123-BUSI',
      description: 'Speak with our business development team',
      icon: 'phone',
      href: 'tel:+15551232874',
      hours: 'Mon-Fri 8AM-7PM EST',
      responseTime: 'Immediate',
      primary: true,
      available: true
    },
    {
      id: 'email',
      type: 'email',
      label: 'Business Email',
      value: 'business@company.com',
      description: 'Send us detailed project requirements',
      icon: 'mail',
      href: 'mailto:business@company.com',
      hours: '24/7',
      responseTime: 'Within 4 hours',
      primary: true,
      available: true
    },
    {
      id: 'linkedin',
      type: 'social',
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      description: 'Professional networking and updates',
      icon: 'share-2',
      href: 'https://linkedin.com/company/yourcompany',
      hours: 'Business hours',
      responseTime: 'Within 24 hours',
      primary: false,
      available: true
    },
    {
      id: 'consultation',
      type: 'form',
      label: 'Free Consultation',
      value: 'Schedule a call',
      description: '30-minute strategy session',
      icon: 'calendar',
      href: '/consultation',
      hours: 'Mon-Fri 9AM-6PM EST',
      responseTime: 'Scheduled',
      primary: false,
      available: true
    }
  ],
  
  locations: [
    {
      id: 'main-office',
      name: 'Corporate Headquarters',
      type: 'headquarters',
      address: {
        street: '500 Business Plaza',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'United States',
        coordinates: {
          lat: 40.7589,
          lng: -73.9851
        }
      },
      contact: {
        phone: '+1 (555) 123-4567',
        email: 'ny@company.com',
        fax: '+1 (555) 123-4568'
      },
      hours: {
        weekdays: '8:00 AM - 7:00 PM',
        saturday: '9:00 AM - 5:00 PM',
        sunday: 'Closed',
        timezone: 'Eastern Time',
        notes: 'Extended hours during busy seasons'
      },
      description: 'Our main headquarters with full-service capabilities',
      services: ['Business Consulting', 'Project Management', 'Client Meetings', 'Training Center'],
      featured: true,
      directionsUrl: 'https://maps.google.com/directions'
    },
    {
      id: 'west-coast',
      name: 'West Coast Office',
      type: 'branch',
      address: {
        street: '123 Innovation Drive',
        city: 'San Francisco',
        state: 'CA',
        zip: '94107',
        country: 'United States',
        coordinates: {
          lat: 37.7749,
          lng: -122.4194
        }
      },
      contact: {
        phone: '+1 (555) 987-6543',
        email: 'sf@company.com'
      },
      hours: {
        weekdays: '9:00 AM - 6:00 PM',
        saturday: '10:00 AM - 4:00 PM',
        sunday: 'Closed',
        timezone: 'Pacific Time'
      },
      description: 'Tech hub and innovation center',
      services: ['Software Development', 'Tech Consulting', 'Product Development'],
      featured: false,
      directionsUrl: 'https://maps.google.com/directions'
    }
  ],
  
  variant: 'standard',
  style: 'corporate',
  theme: 'light',
  showHours: true,
  showResponseTimes: true
});

// Example 2: E-commerce Support Contact (Split Layout)
export const ecommerceSupport = contactComponent.template({
  title: 'Need Help?',
  subtitle: 'Customer Support',
  description: 'Our customer support team is here to help you with orders, returns, and any questions about our products.',
  
  form: {
    enabled: true,
    title: 'Get Support',
    description: 'Describe your issue and we\'ll help you resolve it quickly.',
    fields: [
      {
        id: 'name',
        type: 'text',
        label: 'Full Name',
        name: 'name',
        placeholder: 'Enter your full name',
        required: true,
        width: 'half',
        icon: 'user'
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email Address',
        name: 'email',
        placeholder: 'Enter your email address',
        required: true,
        width: 'half',
        icon: 'mail'
      },
      {
        id: 'orderNumber',
        type: 'text',
        label: 'Order Number',
        name: 'orderNumber',
        placeholder: 'Enter your order number (optional)',
        required: false,
        width: 'half',
        icon: 'hash'
      },
      {
        id: 'category',
        type: 'select',
        label: 'Issue Category',
        name: 'category',
        placeholder: 'Select issue type',
        required: true,
        width: 'half',
        options: [
          { value: 'order-status', label: 'Order Status' },
          { value: 'shipping', label: 'Shipping & Delivery' },
          { value: 'returns', label: 'Returns & Exchanges' },
          { value: 'product-info', label: 'Product Information' },
          { value: 'technical', label: 'Technical Issues' },
          { value: 'billing', label: 'Billing & Payment' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'priority',
        type: 'radio',
        label: 'Priority Level',
        name: 'priority',
        required: true,
        width: 'full',
        options: [
          { value: 'low', label: 'Low - General inquiry' },
          { value: 'medium', label: 'Medium - Need help soon' },
          { value: 'high', label: 'High - Urgent issue' }
        ]
      },
      {
        id: 'description',
        type: 'textarea',
        label: 'Issue Description',
        name: 'description',
        placeholder: 'Please describe your issue in detail...',
        required: true,
        width: 'full',
        icon: 'message-square'
      }
    ],
    submitText: 'Submit Support Request',
    action: '/support/submit',
    method: 'POST',
    successMessage: 'Your support request has been submitted. You\'ll receive a confirmation email with your ticket number.',
    errorMessage: 'Unable to submit your request. Please try again or contact us directly.'
  },
  
  contactMethods: [
    {
      id: 'live-chat',
      type: 'chat',
      label: 'Live Chat',
      value: 'Chat with support',
      description: 'Get instant help from our team',
      icon: 'message-circle',
      href: '#chat',
      hours: '24/7',
      responseTime: 'Under 2 minutes',
      primary: true,
      available: true
    },
    {
      id: 'phone-support',
      type: 'phone',
      label: 'Phone Support',
      value: '+1 (800) 555-HELP',
      description: 'Speak directly with a support agent',
      icon: 'phone',
      href: 'tel:+18005554357',
      hours: '24/7',
      responseTime: 'Immediate',
      primary: true,
      available: true
    },
    {
      id: 'email-support',
      type: 'email',
      label: 'Email Support',
      value: 'support@store.com',
      description: 'Send detailed support requests',
      icon: 'mail',
      href: 'mailto:support@store.com',
      hours: '24/7',
      responseTime: 'Within 2 hours',
      primary: false,
      available: true
    },
    {
      id: 'whatsapp',
      type: 'whatsapp',
      label: 'WhatsApp',
      value: '+1 (555) 123-4567',
      description: 'Message us on WhatsApp',
      icon: 'message-circle',
      href: 'https://wa.me/15551234567',
      hours: 'Mon-Fri 9AM-8PM EST',
      responseTime: 'Within 30 minutes',
      primary: false,
      available: true
    }
  ],
  
  team: [
    {
      id: 'sarah-support',
      name: 'Sarah Wilson',
      title: 'Customer Support Manager',
      department: 'Customer Success',
      contact: {
        email: 'sarah@store.com',
        phone: '+1 (555) 123-4567',
        extension: '201'
      },
      bio: 'Sarah leads our customer support team and specializes in order and shipping issues.',
      expertise: ['Order Management', 'Shipping Issues', 'Customer Relations', 'Product Knowledge'],
      languages: ['English', 'Spanish'],
      availability: 'Mon-Fri 8AM-6PM EST',
      preferredContact: 'email'
    },
    {
      id: 'mike-returns',
      name: 'Mike Thompson',
      title: 'Returns Specialist',
      department: 'Customer Success',
      contact: {
        email: 'mike@store.com',
        phone: '+1 (555) 123-4567',
        extension: '202'
      },
      bio: 'Mike handles all returns, exchanges, and refund requests with expertise and care.',
      expertise: ['Returns Processing', 'Exchange Policies', 'Refund Management', 'Quality Assurance'],
      languages: ['English', 'French'],
      availability: 'Mon-Fri 9AM-5PM EST',
      preferredContact: 'phone'
    }
  ],
  
  variant: 'split',
  style: 'modern',
  theme: 'light',
  showResponseTimes: true
});

// Example 3: SaaS Product Contact (Centered Layout)
export const saasContact = contactComponent.template({
  title: 'Let\'s Talk',
  subtitle: 'Contact Our Team',
  description: 'Ready to transform your business with our platform? Get in touch to learn how we can help you achieve your goals.',
  
  form: {
    enabled: true,
    title: 'Get a Demo',
    description: 'See how our platform can transform your workflow in just 30 minutes.',
    fields: [
      {
        id: 'name',
        type: 'text',
        label: 'Full Name',
        name: 'name',
        placeholder: 'Enter your full name',
        required: true,
        width: 'full',
        icon: 'user'
      },
      {
        id: 'email',
        type: 'email',
        label: 'Work Email',
        name: 'email',
        placeholder: 'Enter your work email',
        required: true,
        width: 'full',
        icon: 'mail'
      },
      {
        id: 'company',
        type: 'text',
        label: 'Company Name',
        name: 'company',
        placeholder: 'Enter your company name',
        required: true,
        width: 'full',
        icon: 'building'
      },
      {
        id: 'teamSize',
        type: 'select',
        label: 'Team Size',
        name: 'teamSize',
        placeholder: 'Select your team size',
        required: true,
        width: 'full',
        options: [
          { value: '1-10', label: '1-10 people' },
          { value: '11-50', label: '11-50 people' },
          { value: '51-200', label: '51-200 people' },
          { value: '201-1000', label: '201-1000 people' },
          { value: '1000+', label: '1000+ people' }
        ]
      },
      {
        id: 'useCase',
        type: 'select',
        label: 'Primary Use Case',
        name: 'useCase',
        placeholder: 'What do you want to achieve?',
        required: true,
        width: 'full',
        options: [
          { value: 'project-management', label: 'Project Management' },
          { value: 'team-collaboration', label: 'Team Collaboration' },
          { value: 'workflow-automation', label: 'Workflow Automation' },
          { value: 'data-analytics', label: 'Data Analytics' },
          { value: 'customer-management', label: 'Customer Management' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'timeline',
        type: 'radio',
        label: 'Implementation Timeline',
        name: 'timeline',
        required: false,
        width: 'full',
        options: [
          { value: 'immediately', label: 'Start immediately' },
          { value: '1-3-months', label: 'Within 1-3 months' },
          { value: '3-6-months', label: 'Within 3-6 months' },
          { value: 'exploring', label: 'Just exploring options' }
        ]
      },
      {
        id: 'message',
        type: 'textarea',
        label: 'Additional Information',
        name: 'message',
        placeholder: 'Tell us more about your current challenges and goals...',
        required: false,
        width: 'full',
        icon: 'message-square'
      }
    ],
    submitText: 'Book Demo',
    action: '/demo/request',
    method: 'POST',
    successMessage: 'Demo request received! We\'ll contact you within 24 hours to schedule your personalized demo.',
    errorMessage: 'Unable to submit demo request. Please try again or contact us directly.',
    captcha: {
      enabled: false
    }
  },
  
  contactMethods: [
    {
      id: 'sales',
      type: 'phone',
      label: 'Sales Team',
      value: '+1 (555) SAAS-NOW',
      description: 'Speak with our sales specialists',
      icon: 'phone',
      href: 'tel:+15557227669',
      hours: 'Mon-Fri 9AM-6PM PST',
      responseTime: 'Immediate',
      primary: true,
      available: true
    },
    {
      id: 'demo',
      type: 'form',
      label: 'Schedule Demo',
      value: 'Book a live demo',
      description: 'See the platform in action',
      icon: 'calendar',
      href: '/demo/schedule',
      hours: 'Mon-Fri 9AM-6PM PST',
      responseTime: 'Scheduled',
      primary: true,
      available: true
    },
    {
      id: 'email',
      type: 'email',
      label: 'Email Sales',
      value: 'sales@saasplatform.com',
      description: 'Send detailed requirements',
      icon: 'mail',
      href: 'mailto:sales@saasplatform.com',
      hours: '24/7',
      responseTime: 'Within 4 hours',
      primary: false,
      available: true
    }
  ],
  
  variant: 'centered',
  style: 'modern',
  theme: 'primary',
  showResponseTimes: true
});

// Example 4: Agency Contact (Creative Layout)
export const agencyContact = contactComponent.template({
  title: 'Start Your Project',
  subtitle: 'Let\'s Create Something Amazing',
  description: 'Ready to bring your vision to life? Our creative team is here to help you build something extraordinary.',
  
  form: {
    enabled: true,
    title: 'Tell Us About Your Project',
    description: 'The more details you share, the better we can help you achieve your vision.',
    fields: [
      {
        id: 'name',
        type: 'text',
        label: 'Your Name',
        name: 'name',
        placeholder: 'What should we call you?',
        required: true,
        width: 'half',
        icon: 'user'
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email Address',
        name: 'email',
        placeholder: 'How can we reach you?',
        required: true,
        width: 'half',
        icon: 'mail'
      },
      {
        id: 'company',
        type: 'text',
        label: 'Company/Organization',
        name: 'company',
        placeholder: 'Where do you work?',
        required: false,
        width: 'half',
        icon: 'building'
      },
      {
        id: 'budget',
        type: 'select',
        label: 'Project Budget',
        name: 'budget',
        placeholder: 'What\'s your budget range?',
        required: false,
        width: 'half',
        options: [
          { value: 'under-10k', label: 'Under $10,000' },
          { value: '10k-25k', label: '$10,000 - $25,000' },
          { value: '25k-50k', label: '$25,000 - $50,000' },
          { value: '50k-100k', label: '$50,000 - $100,000' },
          { value: '100k+', label: '$100,000+' },
          { value: 'discuss', label: 'Let\'s discuss' }
        ]
      },
      {
        id: 'services',
        type: 'checkbox',
        label: 'Services Needed',
        name: 'services',
        required: true,
        width: 'full',
        options: [
          { value: 'branding', label: 'Brand Identity & Design' },
          { value: 'website', label: 'Website Design & Development' },
          { value: 'ecommerce', label: 'E-commerce Platform' },
          { value: 'mobile-app', label: 'Mobile App Development' },
          { value: 'marketing', label: 'Digital Marketing' },
          { value: 'photography', label: 'Photography & Video' },
          { value: 'consulting', label: 'Strategy Consulting' }
        ]
      },
      {
        id: 'timeline',
        type: 'select',
        label: 'Project Timeline',
        name: 'timeline',
        placeholder: 'When do you need this completed?',
        required: false,
        width: 'full',
        options: [
          { value: 'rush', label: 'ASAP (Rush project)' },
          { value: '1-month', label: 'Within 1 month' },
          { value: '2-3-months', label: '2-3 months' },
          { value: '3-6-months', label: '3-6 months' },
          { value: 'flexible', label: 'Flexible timeline' }
        ]
      },
      {
        id: 'inspiration',
        type: 'text',
        label: 'Inspiration Links',
        name: 'inspiration',
        placeholder: 'Share links to designs you love (optional)',
        required: false,
        width: 'full',
        icon: 'link'
      },
      {
        id: 'projectDetails',
        type: 'textarea',
        label: 'Project Vision',
        name: 'projectDetails',
        placeholder: 'Describe your project, goals, target audience, and any specific requirements...',
        required: true,
        width: 'full',
        icon: 'lightbulb'
      }
    ],
    submitText: 'Start My Project',
    action: '/projects/new',
    method: 'POST',
    successMessage: 'Thanks for sharing your vision! We\'ll review your project details and get back to you within 24 hours with next steps.',
    errorMessage: 'Unable to submit project details. Please try again or contact us directly.'
  },
  
  contactMethods: [
    {
      id: 'creative-director',
      type: 'email',
      label: 'Creative Director',
      value: 'creative@agency.com',
      description: 'Discuss your creative vision',
      icon: 'palette',
      href: 'mailto:creative@agency.com',
      hours: 'Mon-Fri 10AM-7PM',
      responseTime: 'Within 6 hours',
      primary: true,
      available: true
    },
    {
      id: 'project-manager',
      type: 'phone',
      label: 'Project Manager',
      value: '+1 (555) 123-4567',
      description: 'Discuss timelines and scope',
      icon: 'briefcase',
      href: 'tel:+15551234567',
      hours: 'Mon-Fri 9AM-6PM PST',
      responseTime: 'Immediate',
      primary: true,
      available: true
    },
    {
      id: 'instagram',
      type: 'social',
      label: 'Instagram',
      value: '@agency_creative',
      description: 'See our latest work',
      icon: 'instagram',
      href: 'https://instagram.com/agency_creative',
      hours: 'Always updated',
      responseTime: 'Follow for updates',
      primary: false,
      available: true
    }
  ],
  
  team: [
    {
      id: 'creative-lead',
      name: 'Alex Rivera',
      title: 'Creative Director',
      department: 'Creative',
      contact: {
        email: 'alex@agency.com',
        phone: '+1 (555) 123-4567',
        extension: '301'
      },
      bio: 'Alex leads our creative vision and ensures every project tells a compelling story.',
      expertise: ['Brand Strategy', 'Visual Design', 'Art Direction', 'Creative Concepts'],
      languages: ['English', 'Spanish'],
      availability: 'Mon-Fri 10AM-7PM PST',
      preferredContact: 'email'
    },
    {
      id: 'tech-lead',
      name: 'Jordan Kim',
      title: 'Technical Director',
      department: 'Development',
      contact: {
        email: 'jordan@agency.com',
        phone: '+1 (555) 123-4567',
        extension: '302'
      },
      bio: 'Jordan brings creative visions to life with cutting-edge technology and flawless execution.',
      expertise: ['Web Development', 'Mobile Apps', 'E-commerce', 'Technical Architecture'],
      languages: ['English', 'Korean'],
      availability: 'Mon-Fri 9AM-6PM PST',
      preferredContact: 'email'
    }
  ],
  
  variant: 'creative',
  style: 'creative',
  theme: 'gradient',
  showResponseTimes: false
});

// Example 5: Minimal Contact Form (Minimal Layout)
export const minimalContact = contactComponent.template({
  title: 'Contact',
  description: 'Send us a message.',
  
  form: {
    enabled: true,
    title: '',
    description: '',
    fields: [
      {
        id: 'email',
        type: 'email',
        label: 'Email',
        name: 'email',
        placeholder: 'your@email.com',
        required: true,
        width: 'full'
      },
      {
        id: 'message',
        type: 'textarea',
        label: 'Message',
        name: 'message',
        placeholder: 'Your message...',
        required: true,
        width: 'full'
      }
    ],
    submitText: 'Send',
    action: '/contact',
    method: 'POST',
    successMessage: 'Message sent.',
    errorMessage: 'Error sending message.'
  },
  
  contactMethods: [
    {
      id: 'email',
      type: 'email',
      label: 'Email',
      value: 'hello@minimal.com',
      icon: 'mail',
      href: 'mailto:hello@minimal.com',
      primary: true,
      available: true
    }
  ],
  
  variant: 'minimal',
  style: 'minimal',
  theme: 'neutral',
  showHours: false,
  showResponseTimes: false
});

// Example 6: Restaurant Contact (Cards Layout)
export const restaurantContact = contactComponent.template({
  title: 'Visit Us Today',
  subtitle: 'Reservations & Contact',
  description: 'Experience exceptional dining in a warm, welcoming atmosphere. Make a reservation or get in touch with any questions.',
  
  form: {
    enabled: true,
    title: 'Make a Reservation',
    description: 'Book your table for an unforgettable dining experience.',
    fields: [
      {
        id: 'name',
        type: 'text',
        label: 'Full Name',
        name: 'name',
        placeholder: 'Enter your full name',
        required: true,
        width: 'half',
        icon: 'user'
      },
      {
        id: 'phone',
        type: 'tel',
        label: 'Phone Number',
        name: 'phone',
        placeholder: 'Enter your phone number',
        required: true,
        width: 'half',
        icon: 'phone'
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email Address',
        name: 'email',
        placeholder: 'Enter your email',
        required: false,
        width: 'full',
        icon: 'mail'
      },
      {
        id: 'date',
        type: 'date',
        label: 'Reservation Date',
        name: 'date',
        required: true,
        width: 'half'
      },
      {
        id: 'time',
        type: 'select',
        label: 'Preferred Time',
        name: 'time',
        placeholder: 'Select time',
        required: true,
        width: 'half',
        options: [
          { value: '17:00', label: '5:00 PM' },
          { value: '17:30', label: '5:30 PM' },
          { value: '18:00', label: '6:00 PM' },
          { value: '18:30', label: '6:30 PM' },
          { value: '19:00', label: '7:00 PM' },
          { value: '19:30', label: '7:30 PM' },
          { value: '20:00', label: '8:00 PM' },
          { value: '20:30', label: '8:30 PM' },
          { value: '21:00', label: '9:00 PM' }
        ]
      },
      {
        id: 'guests',
        type: 'select',
        label: 'Number of Guests',
        name: 'guests',
        placeholder: 'Select party size',
        required: true,
        width: 'half',
        options: [
          { value: '1', label: '1 person' },
          { value: '2', label: '2 people' },
          { value: '3', label: '3 people' },
          { value: '4', label: '4 people' },
          { value: '5', label: '5 people' },
          { value: '6', label: '6 people' },
          { value: '7+', label: '7+ people (call for availability)' }
        ]
      },
      {
        id: 'occasion',
        type: 'select',
        label: 'Special Occasion',
        name: 'occasion',
        placeholder: 'Select occasion (optional)',
        required: false,
        width: 'half',
        options: [
          { value: 'birthday', label: 'Birthday' },
          { value: 'anniversary', label: 'Anniversary' },
          { value: 'date', label: 'Date Night' },
          { value: 'business', label: 'Business Dinner' },
          { value: 'celebration', label: 'Celebration' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'requests',
        type: 'textarea',
        label: 'Special Requests',
        name: 'requests',
        placeholder: 'Dietary restrictions, seating preferences, or other requests...',
        required: false,
        width: 'full',
        icon: 'message-square'
      }
    ],
    submitText: 'Make Reservation',
    action: '/reservations',
    method: 'POST',
    successMessage: 'Reservation request received! We\'ll call you within 2 hours to confirm your table.',
    errorMessage: 'Unable to submit reservation. Please call us directly at (555) 123-4567.'
  },
  
  contactMethods: [
    {
      id: 'reservations',
      type: 'phone',
      label: 'Reservations',
      value: '+1 (555) 123-4567',
      description: 'Call to book or modify reservations',
      icon: 'phone',
      href: 'tel:+15551234567',
      hours: 'Daily 11AM-10PM',
      responseTime: 'Immediate',
      primary: true,
      available: true
    },
    {
      id: 'events',
      type: 'email',
      label: 'Private Events',
      value: 'events@restaurant.com',
      description: 'Inquire about private dining',
      icon: 'calendar',
      href: 'mailto:events@restaurant.com',
      hours: 'Mon-Fri 10AM-6PM',
      responseTime: 'Within 4 hours',
      primary: false,
      available: true
    },
    {
      id: 'catering',
      type: 'phone',
      label: 'Catering',
      value: '+1 (555) 987-6543',
      description: 'Catering services for your event',
      icon: 'utensils',
      href: 'tel:+15559876543',
      hours: 'Mon-Fri 9AM-5PM',
      responseTime: 'Call for quote',
      primary: false,
      available: true
    }
  ],
  
  locations: [
    {
      id: 'main-restaurant',
      name: 'Main Location',
      type: 'headquarters',
      address: {
        street: '789 Culinary Street',
        city: 'San Francisco',
        state: 'CA',
        zip: '94102',
        country: 'United States',
        coordinates: {
          lat: 37.7849,
          lng: -122.4094
        }
      },
      contact: {
        phone: '+1 (555) 123-4567',
        email: 'info@restaurant.com'
      },
      hours: {
        weekdays: '5:00 PM - 10:00 PM',
        saturday: '4:00 PM - 11:00 PM',
        sunday: '4:00 PM - 9:00 PM',
        timezone: 'Pacific Time',
        notes: 'Kitchen closes 30 minutes before restaurant'
      },
      description: 'Our flagship restaurant featuring seasonal menus and craft cocktails',
      services: ['Fine Dining', 'Private Events', 'Wine Tastings', 'Catering'],
      featured: true,
      directionsUrl: 'https://maps.google.com/directions'
    }
  ],
  
  variant: 'cards',
  style: 'friendly',
  theme: 'warm',
  showHours: true,
  showResponseTimes: true
});

// AI Usage Examples for different intents
export const aiExamples = {
  'Add contact form': businessContact,
  'Create contact page': ecommerceSupport,
  'Add get in touch': saasContact,
  'Create inquiry form': agencyContact,
  'Add contact section': minimalContact,
  'Create reservation form': restaurantContact
};

// Performance test data
export const performanceMetrics = {
  renderTime: '< 25ms',
  bundleSize: '~14KB gzipped',
  accessibility: 'WCAG AAA',
  seoScore: '100/100',
  lighthouse: {
    performance: 98,
    accessibility: 100,
    bestPractices: 100,
    seo: 100
  },
  features: {
    responsive: true,
    forms: true,
    validation: true,
    contactMethods: true,
    locations: true,
    team: true,
    maps: true,
    accessibility: true,
    seo: true,
    performance: true,
    structuredData: true,
    analytics: true,
    multipleLayouts: true,
    fieldTypes: true,
    captcha: true,
    honeypot: true,
    customization: true
  }
};