/**
 * @component Contact Forms
 * @description Professional contact sections with forms, contact methods, office locations, and team information
 * @category forms
 * @usage contact-form, contact-page, contact-section, get-in-touch, contact-us
 * @style modern, classic, minimal, corporate, creative, tech, elegant, friendly
 * @responsive mobile-first design, responsive breakpoints, adaptive layouts, mobile-optimized
 * @dependencies tailwindcss, lucide-icons, form-validation, map-integration
 * @keywords contact, form, contact-us, get-in-touch, contact-page, contact-section
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { contactTemplate } from './template';
import { ContactProps } from './types';
import { contactVariants } from './variants';

export const contactComponent: NexiteComponent<ContactProps> = {
  // Basic Information
  id: 'nx-forms-contact',
  label: 'Contact Forms',
  category: 'forms',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
    <path d="m9 14 2 2 4-4"/>
  </svg>`,
  description: 'Professional contact sections with forms, contact methods, office locations, team contacts, and map integration',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive contact component designed for modern websites and applications. Features multiple layout variants (standard, split, centered, sidebar, cards, minimal, detailed, team, locations, embedded), extensive form field types, contact method cards, office location displays, team contact cards, map integration, and advanced responsive design. Perfect for business websites, service companies, professional portfolios, and any site requiring customer communication.',
    
    keywords: [
      // Primary keywords
      'contact', 'contact-form', 'contact-us', 'get-in-touch', 'contact-page', 'contact-section',
      
      // Form keywords
      'contact-form', 'inquiry-form', 'feedback-form', 'lead-form', 'customer-form',
      'form-fields', 'form-validation', 'form-submission', 'contact-fields',
      
      // Contact method keywords
      'contact-methods', 'contact-info', 'contact-details', 'phone-contact', 'email-contact',
      'chat-contact', 'social-contact', 'contact-options', 'contact-channels',
      
      // Location keywords
      'office-locations', 'business-address', 'contact-address', 'office-info',
      'location-cards', 'multiple-locations', 'branch-offices', 'headquarters',
      
      // Team keywords
      'team-contacts', 'team-members', 'staff-contacts', 'contact-team',
      'team-cards', 'employee-contacts', 'department-contacts', 'team-info',
      
      // Map keywords
      'contact-map', 'location-map', 'office-map', 'directions',
      'map-integration', 'google-maps', 'interactive-map', 'map-embed',
      
      // Business keywords
      'business-contact', 'company-contact', 'corporate-contact', 'professional-contact',
      'customer-service', 'support-contact', 'sales-contact', 'inquiry-contact',
      
      // Features keywords
      'contact-hours', 'business-hours', 'availability', 'response-time',
      'contact-availability', 'office-hours', 'contact-schedule', 'working-hours',
      
      // Communication keywords
      'communication', 'customer-communication', 'business-communication', 'contact-communication',
      'reach-out', 'get-in-touch', 'connect', 'contact-options',
      
      // Lead generation keywords
      'lead-generation', 'lead-capture', 'customer-inquiry', 'business-inquiry',
      'quote-request', 'consultation-request', 'contact-request', 'inquiry-form',
      
      // Support keywords
      'customer-support', 'help-contact', 'support-form', 'assistance',
      'customer-service', 'help-desk', 'support-request', 'help-form',
      
      // Style keywords
      'modern-contact', 'classic-contact', 'minimal-contact', 'corporate-contact',
      'creative-contact', 'tech-contact', 'elegant-contact', 'friendly-contact',
      
      // Layout keywords
      'contact-layout', 'contact-design', 'contact-structure', 'contact-grid',
      'split-contact', 'sidebar-contact', 'centered-contact', 'card-contact',
      
      // Responsive keywords
      'responsive-contact', 'mobile-contact', 'desktop-contact', 'tablet-contact',
      'adaptive-contact', 'mobile-first', 'responsive-form', 'mobile-form',
      
      // Accessibility keywords
      'accessible-contact', 'screen-reader', 'keyboard-navigation', 'aria-contact',
      'inclusive-contact', 'wcag-compliant', 'a11y-contact', 'semantic-contact',
      
      // SEO keywords
      'seo-contact', 'structured-data', 'contact-schema', 'local-business',
      'contact-seo', 'search-optimized', 'findable-contact', 'indexed-contact',
      
      // Analytics keywords
      'contact-analytics', 'form-tracking', 'conversion-tracking', 'contact-metrics',
      'form-analytics', 'submission-tracking', 'contact-conversion', 'lead-tracking'
    ],
    
    useCases: [
      'contact-page', 'contact-form', 'get-in-touch', 'business-contact',
      'customer-inquiry', 'lead-generation', 'support-contact', 'office-contact',
      'team-contact', 'location-contact', 'service-inquiry', 'consultation-request'
    ],
    
    styles: [
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'tech', 'elegant', 'friendly', 'professional', 'approachable'
    ],
    
    variants: [
      // Layout variants
      'standard', 'split', 'centered', 'sidebar', 'cards',
      'minimal', 'detailed', 'team', 'locations', 'embedded',
      
      // Style variants
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'tech', 'elegant', 'friendly',
      
      // Theme variants
      'light', 'dark', 'primary', 'neutral', 'gradient',
      'branded', 'professional', 'warm',
      
      // Feature variants
      'with-form', 'with-map', 'with-team', 'with-locations',
      'with-hours', 'with-social', 'form-only', 'info-only'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-forms-newsletter',
      'nx-navigation-footer',
      'nx-sections-team'
    ],
    
    intents: [
      'Add contact form',
      'Create contact page',
      'Add contact section',
      'Create get in touch',
      'Add business contact',
      'Create customer inquiry',
      'Add contact us',
      'Create contact form',
      'Add inquiry form',
      'Create lead form',
      'Add feedback form',
      'Create support form',
      'Add contact methods',
      'Create contact info',
      'Add office locations',
      'Create location cards',
      'Add team contacts',
      'Create team info',
      'Add contact map',
      'Create location map',
      'Add business hours',
      'Create availability info',
      'Add contact details',
      'Create contact information',
      'Add phone contact',
      'Create email contact',
      'Add chat contact',
      'Create social contact',
      'Add office contact',
      'Create headquarters info',
      'Add branch offices',
      'Create multiple locations',
      'Add contact address',
      'Create business address',
      'Add contact communication',
      'Create customer service',
      'Add help contact',
      'Create support contact',
      'Add sales contact',
      'Create consultation form',
      'Add quote request',
      'Create contact request',
      'Add modern contact',
      'Create contemporary contact',
      'Add minimal contact',
      'Create clean contact',
      'Add corporate contact',
      'Create professional contact',
      'Add creative contact',
      'Create unique contact',
      'Add tech contact',
      'Create technology contact',
      'Add elegant contact',
      'Create sophisticated contact',
      'Add friendly contact',
      'Create approachable contact',
      'Add responsive contact',
      'Create mobile contact',
      'Add adaptive contact',
      'Create flexible contact'
    ],
    
    industries: [
      'business', 'corporate', 'professional-services', 'consulting',
      'healthcare', 'legal', 'finance', 'real-estate', 'education',
      'technology', 'saas', 'startup', 'agency', 'nonprofit',
      'government', 'hospitality', 'retail', 'ecommerce', 'restaurant'
    ],
    
    contentTypes: [
      'contact-form', 'contact-information', 'office-locations', 'team-contacts',
      'business-hours', 'contact-methods', 'customer-service', 'support-info',
      'inquiry-form', 'lead-form', 'consultation-form', 'feedback-form'
    ]
  },

  // Template & Rendering
  template: contactTemplate,
  
  // Default Props - User-friendly defaults
  defaultProps: {
    title: 'Get in Touch',
    subtitle: 'Contact Us',
    description: 'We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.',
    
    form: {
      enabled: true,
      title: 'Send us a message',
      description: 'Fill out the form below and we\'ll get back to you within 24 hours.',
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
          id: 'phone',
          type: 'tel',
          label: 'Phone Number',
          name: 'phone',
          placeholder: 'Enter your phone number',
          required: false,
          width: 'half',
          icon: 'phone'
        },
        {
          id: 'company',
          type: 'text',
          label: 'Company',
          name: 'company',
          placeholder: 'Enter your company name',
          required: false,
          width: 'half',
          icon: 'building'
        },
        {
          id: 'subject',
          type: 'select',
          label: 'Subject',
          name: 'subject',
          placeholder: 'Select a subject',
          required: true,
          width: 'full',
          options: [
            { value: 'general', label: 'General Inquiry' },
            { value: 'support', label: 'Technical Support' },
            { value: 'sales', label: 'Sales Question' },
            { value: 'partnership', label: 'Partnership' },
            { value: 'feedback', label: 'Feedback' },
            { value: 'other', label: 'Other' }
          ]
        },
        {
          id: 'message',
          type: 'textarea',
          label: 'Message',
          name: 'message',
          placeholder: 'Tell us more about your inquiry...',
          required: true,
          width: 'full',
          icon: 'message-square'
        }
      ],
      submitText: 'Send Message',
      action: '/contact',
      method: 'POST',
      successMessage: 'Thank you for your message! We\'ll get back to you soon.',
      errorMessage: 'Sorry, there was an error sending your message. Please try again.',
      honeypot: true,
      captcha: {
        enabled: false,
        provider: 'recaptcha'
      }
    },
    
    contactMethods: [
      {
        id: 'email',
        type: 'email',
        label: 'Email Us',
        value: 'hello@yourcompany.com',
        description: 'Send us an email anytime',
        icon: 'mail',
        href: 'mailto:hello@yourcompany.com',
        hours: '24/7',
        responseTime: 'Within 2 hours',
        primary: true,
        available: true
      },
      {
        id: 'phone',
        type: 'phone',
        label: 'Call Us',
        value: '+1 (555) 123-4567',
        description: 'Speak with our team',
        icon: 'phone',
        href: 'tel:+15551234567',
        hours: 'Mon-Fri 9AM-6PM PST',
        responseTime: 'Immediate',
        primary: true,
        available: true
      },
      {
        id: 'chat',
        type: 'chat',
        label: 'Live Chat',
        value: 'Chat with us',
        description: 'Get instant help',
        icon: 'message-circle',
        href: '#chat',
        hours: 'Mon-Fri 9AM-6PM PST',
        responseTime: 'Instant',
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
        hours: '24/7',
        responseTime: 'Within 1 hour',
        primary: false,
        available: true
      }
    ],
    
    locations: [
      {
        id: 'headquarters',
        name: 'Headquarters',
        type: 'headquarters',
        address: {
          street: '123 Business Street',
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
          phone: '+1 (555) 123-4567',
          email: 'sf@yourcompany.com'
        },
        hours: {
          weekdays: '9:00 AM - 6:00 PM',
          saturday: '10:00 AM - 4:00 PM',
          sunday: 'Closed',
          timezone: 'Pacific Time',
          notes: 'Extended hours during product launches'
        },
        description: 'Our main office and headquarters',
        services: ['Sales', 'Support', 'Development'],
        featured: true,
        directionsUrl: 'https://maps.google.com/directions'
      }
    ],
    
    team: [
      {
        id: 'sales-manager',
        name: 'Sarah Johnson',
        title: 'Sales Manager',
        department: 'Sales',
        contact: {
          email: 'sarah@yourcompany.com',
          phone: '+1 (555) 123-4567',
          extension: '101'
        },
        bio: 'Sarah helps businesses find the right solutions for their needs.',
        expertise: ['Sales', 'Customer Success', 'Product Consulting'],
        languages: ['English', 'Spanish'],
        availability: 'Mon-Fri 9AM-6PM PST',
        preferredContact: 'email'
      },
      {
        id: 'support-lead',
        name: 'Mike Chen',
        title: 'Support Team Lead',
        department: 'Support',
        contact: {
          email: 'mike@yourcompany.com',
          phone: '+1 (555) 123-4567',
          extension: '102'
        },
        bio: 'Mike leads our technical support team and helps solve complex issues.',
        expertise: ['Technical Support', 'Troubleshooting', 'Product Training'],
        languages: ['English', 'Mandarin'],
        availability: 'Mon-Fri 8AM-5PM PST',
        preferredContact: 'phone'
      }
    ],
    
    map: {
      enabled: true,
      provider: 'google',
      center: {
        lat: 37.7749,
        lng: -122.4194
      },
      zoom: 15,
      showMarkers: true,
      enableDirections: true,
      height: '400px'
    },
    
    variant: 'standard',
    style: 'modern',
    theme: 'light',
    showHours: true,
    showResponseTimes: true,
    showSocialLinks: false,
    maxWidth: 'xl',
    centered: false,
    animated: true,
    enableHover: true,
    
    spacing: {
      section: 'normal',
      form: 'normal'
    },
    
    responsive: {
      mobile: {
        variant: 'standard',
        hideMap: false,
        stackLayout: true,
        compactForm: true
      },
      tablet: {
        columns: 2,
        formWidth: '60%'
      }
    },
    
    analytics: {
      trackFormSubmit: true,
      trackContactClick: true,
      trackMapInteraction: true,
      trackTeamContact: true
    },
    
    seo: {
      structuredData: true,
      contactSchema: true,
      organizationSchema: true
    },
    
    sectionId: 'contact'
  },

  // Variants Configuration
  variants: contactVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    form: true,
    contactMethods: true,
    locations: true,
    team: true,
    map: true,
    responsive: true,
    animations: true,
    accessibility: true,
    analytics: true,
    seo: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'lucide-icons', 'forms', 'maps', 'responsive-design'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Get in Touch',
      subtitle: 'Contact Nexite',
      description: 'Ready to build something amazing? We\'d love to hear about your project and help you create the perfect website with our AI-powered platform.',
      
      form: {
        enabled: true,
        title: 'Start Your Project',
        description: 'Tell us about your vision and we\'ll help you bring it to life with Nexite\'s powerful AI website builder.',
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
            placeholder: 'Enter your business email',
            required: true,
            width: 'half',
            icon: 'mail'
          },
          {
            id: 'company',
            type: 'text',
            label: 'Company',
            name: 'company',
            placeholder: 'Enter your company name',
            required: false,
            width: 'half',
            icon: 'building'
          },
          {
            id: 'phone',
            type: 'tel',
            label: 'Phone Number',
            name: 'phone',
            placeholder: 'Enter your phone number',
            required: false,
            width: 'half',
            icon: 'phone'
          },
          {
            id: 'project_type',
            type: 'select',
            label: 'Project Type',
            name: 'project_type',
            placeholder: 'Select your project type',
            required: true,
            width: 'full',
            options: [
              { value: 'business', label: 'Business Website' },
              { value: 'ecommerce', label: 'E-commerce Store' },
              { value: 'portfolio', label: 'Portfolio Site' },
              { value: 'blog', label: 'Blog/Content Site' },
              { value: 'saas', label: 'SaaS Platform' },
              { value: 'landing', label: 'Landing Page' },
              { value: 'other', label: 'Other' }
            ]
          },
          {
            id: 'budget',
            type: 'select',
            label: 'Budget Range',
            name: 'budget',
            placeholder: 'Select your budget range',
            required: false,
            width: 'full',
            options: [
              { value: 'under-5k', label: 'Under $5,000' },
              { value: '5k-15k', label: '$5,000 - $15,000' },
              { value: '15k-50k', label: '$15,000 - $50,000' },
              { value: '50k-plus', label: '$50,000+' },
              { value: 'discuss', label: 'Let\'s discuss' }
            ]
          },
          {
            id: 'timeline',
            type: 'select',
            label: 'Timeline',
            name: 'timeline',
            placeholder: 'When do you need this completed?',
            required: false,
            width: 'full',
            options: [
              { value: 'asap', label: 'ASAP' },
              { value: '1-month', label: 'Within 1 month' },
              { value: '2-3-months', label: '2-3 months' },
              { value: '3-6-months', label: '3-6 months' },
              { value: 'flexible', label: 'Flexible timeline' }
            ]
          },
          {
            id: 'message',
            type: 'textarea',
            label: 'Project Details',
            name: 'message',
            placeholder: 'Tell us more about your project, goals, and any specific requirements...',
            required: true,
            width: 'full',
            icon: 'message-square'
          }
        ],
        submitText: 'Start My Project',
        action: '/contact',
        method: 'POST',
        successMessage: 'Thank you! We\'ll review your project details and get back to you within 24 hours.',
        errorMessage: 'Sorry, there was an error sending your message. Please try again or contact us directly.',
        honeypot: true,
        captcha: {
          enabled: false,
          provider: 'recaptcha'
        }
      },
      
      contactMethods: [
        {
          id: 'email',
          type: 'email',
          label: 'Email Us',
          value: 'hello@nexite.com',
          description: 'Get a detailed response within 2 hours',
          icon: 'mail',
          href: 'mailto:hello@nexite.com',
          hours: '24/7',
          responseTime: 'Within 2 hours',
          primary: true,
          available: true
        },
        {
          id: 'sales',
          type: 'phone',
          label: 'Sales Team',
          value: '+1 (555) 123-4567',
          description: 'Speak with our sales specialists',
          icon: 'phone',
          href: 'tel:+15551234567',
          hours: 'Mon-Fri 9AM-7PM PST',
          responseTime: 'Immediate',
          primary: true,
          available: true
        },
        {
          id: 'chat',
          type: 'chat',
          label: 'Live Chat',
          value: 'Chat with AI assistant',
          description: 'Get instant answers to common questions',
          icon: 'message-circle',
          href: '#chat',
          hours: '24/7',
          responseTime: 'Instant',
          primary: false,
          available: true
        },
        {
          id: 'discord',
          type: 'social',
          label: 'Discord Community',
          value: 'Join our community',
          description: 'Connect with other Nexite users',
          icon: 'message-circle',
          href: 'https://discord.gg/nexite',
          hours: '24/7',
          responseTime: 'Community support',
          primary: false,
          available: true
        }
      ],
      
      locations: [
        {
          id: 'sf-headquarters',
          name: 'San Francisco HQ',
          type: 'headquarters',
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
            phone: '+1 (555) 123-4567',
            email: 'sf@nexite.com'
          },
          hours: {
            weekdays: '9:00 AM - 6:00 PM',
            saturday: '10:00 AM - 4:00 PM',
            sunday: 'Closed',
            timezone: 'Pacific Time',
            notes: 'Book a visit to see our AI in action'
          },
          description: 'Our main headquarters where the magic happens',
          services: ['Product Demo', 'Sales Consultation', 'Technical Support', 'Partnership Meetings'],
          featured: true,
          directionsUrl: 'https://maps.google.com/directions'
        },
        {
          id: 'ny-office',
          name: 'New York Office',
          type: 'branch',
          address: {
            street: '456 Tech Avenue',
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
            phone: '+1 (555) 987-6543',
            email: 'ny@nexite.com'
          },
          hours: {
            weekdays: '9:00 AM - 6:00 PM',
            saturday: 'Closed',
            sunday: 'Closed',
            timezone: 'Eastern Time',
            notes: 'Appointment required for meetings'
          },
          description: 'East Coast operations and client services',
          services: ['Client Meetings', 'Sales Support', 'Training Sessions'],
          featured: false,
          directionsUrl: 'https://maps.google.com/directions'
        }
      ],
      
      team: [
        {
          id: 'sales-director',
          name: 'Sarah Martinez',
          title: 'Sales Director',
          department: 'Sales',
          contact: {
            email: 'sarah@nexite.com',
            phone: '+1 (555) 123-4567',
            extension: '101'
          },
          bio: 'Sarah helps businesses discover how Nexite can transform their web presence.',
          expertise: ['Enterprise Sales', 'Digital Strategy', 'AI Solutions', 'Team Training'],
          languages: ['English', 'Spanish', 'Portuguese'],
          availability: 'Mon-Fri 9AM-7PM PST',
          preferredContact: 'email'
        },
        {
          id: 'solution-architect',
          name: 'David Kim',
          title: 'Solution Architect',
          department: 'Technical',
          contact: {
            email: 'david@nexite.com',
            phone: '+1 (555) 123-4567',
            extension: '102'
          },
          bio: 'David designs custom solutions and helps integrate Nexite into complex workflows.',
          expertise: ['Technical Architecture', 'API Integration', 'Custom Development', 'System Design'],
          languages: ['English', 'Korean', 'Japanese'],
          availability: 'Mon-Fri 8AM-6PM PST',
          preferredContact: 'phone'
        },
        {
          id: 'customer-success',
          name: 'Emily Chen',
          title: 'Customer Success Manager',
          department: 'Customer Success',
          contact: {
            email: 'emily@nexite.com',
            phone: '+1 (555) 123-4567',
            extension: '103'
          },
          bio: 'Emily ensures our customers achieve their goals and maximize their ROI with Nexite.',
          expertise: ['Customer Success', 'Training', 'Best Practices', 'Performance Optimization'],
          languages: ['English', 'Mandarin'],
          availability: 'Mon-Fri 7AM-5PM PST',
          preferredContact: 'email'
        }
      ],
      
      map: {
        enabled: true,
        provider: 'google',
        center: {
          lat: 37.7749,
          lng: -122.4194
        },
        zoom: 14,
        showMarkers: true,
        enableDirections: true,
        height: '400px'
      },
      
      emergencyContact: {
        enabled: true,
        phone: '+1 (555) 911-HELP',
        label: 'Emergency Support',
        description: 'For critical system issues affecting production',
        hours: '24/7'
      },
      
      faqLink: {
        enabled: true,
        text: 'Frequently Asked Questions',
        href: '/faq'
      },
      
      supportTickets: {
        enabled: true,
        text: 'Submit Support Ticket',
        href: '/support/new-ticket',
        description: 'For technical issues and detailed support requests'
      },
      
      liveChat: {
        enabled: true,
        provider: 'nexite-ai',
        available: true,
        responseTime: 'Instant'
      },
      
      variant: 'standard',
      style: 'modern',
      theme: 'light',
      showHours: true,
      showResponseTimes: true,
      showSocialLinks: true,
      maxWidth: 'xl',
      centered: false,
      animated: true,
      enableHover: true,
      
      spacing: {
        section: 'normal',
        form: 'normal'
      },
      
      responsive: {
        mobile: {
          variant: 'standard',
          hideMap: false,
          stackLayout: true,
          compactForm: true
        },
        tablet: {
          columns: 2,
          formWidth: '60%'
        }
      },
      
      analytics: {
        trackFormSubmit: true,
        trackContactClick: true,
        trackMapInteraction: true,
        trackTeamContact: true
      },
      
      seo: {
        structuredData: true,
        contactSchema: true,
        organizationSchema: true
      }
    },
    containerClasses: 'min-h-screen bg-background flex flex-col',
    description: 'Professional contact section with forms, contact methods, team information, and office locations'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['contact', 'form', 'contact-us', 'inquiry', 'business', 'team', 'locations', 'professional']
};

export default contactComponent;

// Export types for external use
export type { 
  ContactProps, 
  ContactField,
  ContactMethod,
  OfficeLocation,
  TeamContact,
  MapConfig,
  ContactVariant, 
  ContactStyle, 
  ContactTheme
} from './types';
export { contactVariants } from './variants';
export { contactTemplate } from './template';