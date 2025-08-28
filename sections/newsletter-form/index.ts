/**
 * @component Dynamic Newsletter Form
 * @description Advanced newsletter signup form with multiple layouts, validation, and integrations
 * @category sections
 * @usage newsletter, signup, email-capture, lead-generation, subscription, opt-in
 * @style solid, outline, ghost, gradient, glass, neumorphic, floating
 * @responsive mobile-first design, adaptive layouts, touch-friendly
 * @dependencies tailwindcss, form-validation, animations, integrations
 * @keywords newsletter, form, email, signup, subscription, lead, capture, opt-in
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { newsletterFormTemplate } from './template';
import { NewsletterFormProps } from './types';
import { newsletterFormVariants } from './variants';

export const newsletterFormComponent: NexiteComponent<NewsletterFormProps> = {
  // Basic Information
  id: 'nx-sections-newsletter-form',
  label: 'Dynamic Newsletter Form',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>`,
  description: 'Advanced newsletter signup form with validation',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A feature-rich newsletter form component with multiple layout options (inline, stacked, split, floating, modal, sidebar, hero), advanced validation, integration support for popular email services (Mailchimp, ConvertKit, etc.), incentive management (ebook, discount, guide), social proof elements (subscriber count, testimonials, badges), GDPR compliance features, success animations (confetti, checkmark, fireworks), and various styling options including glassmorphism and neumorphism.',
    
    keywords: [
      // Primary keywords
      'newsletter', 'form', 'email', 'signup', 'subscription',
      'lead-generation', 'capture', 'opt-in', 'mailing-list', 'subscribe',
      
      // Layout keywords
      'inline', 'stacked', 'split', 'floating', 'modal',
      'popup', 'sidebar', 'hero', 'widget', 'bar',
      
      // Feature keywords
      'validation', 'integration', 'mailchimp', 'convertkit',
      'klaviyo', 'incentive', 'ebook', 'discount', 'lead-magnet',
      
      // Style keywords
      'glassmorphism', 'neumorphic', 'gradient', 'floating',
      'animated', 'modern', 'minimal', 'professional',
      
      // Compliance keywords
      'gdpr', 'privacy', 'consent', 'double-opt-in',
      'unsubscribe', 'data-protection', 'terms',
      
      // Use case keywords
      'marketing', 'email-marketing', 'growth', 'conversion',
      'landing-page', 'blog', 'website', 'saas', 'ecommerce'
    ],
    
    useCases: [
      'newsletter', 'email-capture', 'lead-generation', 'subscription',
      'opt-in', 'marketing', 'growth', 'conversion', 'landing-page',
      'blog', 'sidebar', 'popup', 'footer', 'hero'
    ],
    
    styles: [
      'solid', 'outline', 'ghost', 'gradient', 'glass',
      'neumorphic', 'floating', 'minimal', 'modern', 'professional'
    ],
    
    variants: [
      'inline', 'stacked', 'split', 'floating', 'modal',
      'sidebar', 'hero', 'simple', 'multi-field', 'incentive',
      'social-proof', 'validated', 'integrated'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-forms-contact',
      'nx-sections-cta'
    ],
    
    intents: [
      'I need a newsletter form',
      'Create email signup',
      'Add subscription form',
      'Build lead capture',
      'Make opt-in form',
      'Add email collector',
      'Create mailing list signup',
      'Build newsletter widget',
      'Add floating newsletter bar',
      'Create modal newsletter popup',
      'Make sidebar newsletter',
      'Add hero newsletter section',
      'Build lead generation form',
      'Create email capture with incentive'
    ],
    
    industries: [
      'marketing', 'media', 'publishing', 'blogging', 'saas',
      'ecommerce', 'education', 'nonprofit', 'technology',
      'consulting', 'agency', 'startup', 'enterprise'
    ]
  },

  // Template & Rendering
  template: newsletterFormTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Stay in the Loop',
    subtitle: 'Get the latest updates delivered to your inbox',
    fields: [
      {
        name: 'email',
        type: 'email',
        placeholder: 'Enter your email',
        required: true,
        icon: 'email'
      }
    ],
    layout: {
      type: 'inline',
      alignment: 'center',
      compact: true
    },
    style: {
      variant: 'solid',
      inputStyle: 'default',
      buttonStyle: 'primary',
      radius: 'lg',
      shadow: 'md',
      size: 'md'
    },
    validation: {
      enabled: true,
      trigger: 'submit',
      showErrors: true,
      validateEmail: true
    },
    animation: {
      enabled: true,
      entryAnimation: 'fade',
      buttonAnimation: 'none',
      loadingAnimation: 'spinner',
      hoverEffects: true
    },
    socialProof: {
      enabled: false
    },
    privacy: {
      showConsent: false
    },
    theme: 'light',
    submitText: 'Subscribe',
    loadingText: 'Subscribing...',
    showIcons: true,
    autoFocus: false
  },

  // Variants Configuration
  variants: newsletterFormVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    validation: true,
    integrations: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      title: '🚀 Join 50,000+ Subscribers',
      subtitle: 'Weekly insights on growth, design, and development',
      description: 'No spam, unsubscribe anytime',
      fields: [
        {
          name: 'firstName',
          type: 'text',
          label: 'First Name',
          placeholder: 'John',
          icon: 'name',
          width: 'half'
        },
        {
          name: 'lastName',
          type: 'text',
          label: 'Last Name',
          placeholder: 'Doe',
          icon: 'name',
          width: 'half'
        },
        {
          name: 'email',
          type: 'email',
          label: 'Email Address',
          placeholder: 'john@example.com',
          required: true,
          icon: 'email'
        }
      ],
      layout: {
        type: 'stacked',
        alignment: 'center',
        gap: 'md'
      },
      style: {
        variant: 'glass',
        inputStyle: 'outlined',
        buttonStyle: 'gradient',
        radius: 'xl',
        shadow: 'xl',
        glassIntensity: 'medium',
        size: 'lg'
      },
      incentive: {
        type: 'ebook',
        title: 'Free Growth Guide',
        description: '50 pages of actionable strategies',
        value: '$29 Value'
      },
      socialProof: {
        enabled: true,
        subscriberCount: '50,000',
        badges: [
          { icon: '🔒', text: 'SSL Secured' },
          { icon: '📧', text: 'No Spam' },
          { icon: '✨', text: 'Quality Content' }
        ],
        testimonials: [
          {
            text: 'The best newsletter for growth marketers!',
            author: 'Jane Smith, Growth Lead',
            rating: 5
          }
        ],
        recentSubscribers: [
          {
            name: 'Michael',
            location: 'San Francisco',
            time: '5 min ago'
          }
        ],
        showRecent: true
      },
      validation: {
        enabled: true,
        trigger: 'blur',
        showErrors: true,
        errorStyle: 'inline',
        showSuccess: true,
        validateEmail: true
      },
      successState: {
        message: '🎉 Welcome to the community!',
        animation: 'confetti',
        content: 'Check your email to confirm your subscription and get your free guide.',
        showShare: true
      },
      privacy: {
        showConsent: true,
        consentText: 'I agree to receive weekly emails. I can unsubscribe anytime.',
        privacyUrl: '/privacy',
        requireConsent: true,
        showUnsubscribe: true
      },
      animation: {
        enabled: true,
        entryAnimation: 'scale',
        formAnimation: 'float',
        buttonAnimation: 'gradient',
        successAnimation: 'confetti',
        loadingAnimation: 'dots',
        hoverEffects: true
      },
      background: {
        type: 'gradient',
        opacity: 0.1,
        blur: true
      },
      theme: 'gradient',
      submitText: 'Get Free Guide',
      submitIcon: '→',
      loadingText: 'Processing...',
      showLabels: true,
      showIcons: true,
      floatingLabels: false,
      autoFocus: true
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-8',
    description: 'Dynamic newsletter form with validation, incentives, and social proof'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['newsletter', 'form', 'email', 'signup', 'subscription', 'lead', 'capture']
};

export default newsletterFormComponent;

// Export types for external use
export type { 
  NewsletterFormProps, 
  FormField,
  NewsletterLayout,
  FormStyle,
  FormValidation,
  FormIntegration,
  SuccessState,
  SocialProof,
  FormIncentive,
  PrivacyConfig,
  FormAnimation
} from './types';
export { newsletterFormVariants } from './variants';
export { newsletterFormTemplate } from './template';