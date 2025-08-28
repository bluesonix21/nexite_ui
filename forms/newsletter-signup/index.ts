/**
 * @component Newsletter Signup
 * @description Professional newsletter subscription forms
 * @category forms
 * @usage newsletter, subscription, email signup, forms
 * @style modern, minimal, bordered, filled, floating, rounded, gradient, glassmorphic
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for interactions
 * @keywords newsletter, signup, subscription, email, forms
 * @difficulty beginner
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { newsletterSignupTemplate } from './template';
import { NewsletterSignupProps } from './types';
import { newsletterSignupVariants } from './variants';

export const newsletterSignupComponent: NexiteComponent<NewsletterSignupProps> = {
  // Basic Information
  id: 'nx-forms-newsletter-signup',
  label: 'Newsletter Signup',
  category: 'forms',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>`,
  description: 'Professional newsletter subscription forms',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive newsletter signup component for collecting email subscriptions. Features multiple layouts including inline, stacked, card, modal, and popup forms. Includes field validation, GDPR compliance, social proof, benefits listing, and success states. Perfect for building email lists, marketing campaigns, and user engagement.',
    keywords: [
      // Primary keywords
      'newsletter', 'signup', 'subscription', 'email', 'forms', 'mailing-list',
      'email-signup', 'subscribe', 'newsletter-form', 'email-form',
      
      // Feature keywords
      'newsletter-signup', 'email-subscription', 'mailing-list-signup', 'subscribe-form',
      'newsletter-widget', 'email-capture', 'lead-generation', 'email-collection',
      'subscription-form', 'newsletter-box', 'signup-widget', 'email-opt-in',
      
      // Layout keywords
      'inline-form', 'modal-signup', 'popup-newsletter', 'footer-signup',
      'sidebar-newsletter', 'embedded-form', 'card-signup', 'stacked-form',
      
      // Style keywords
      'modern-form', 'minimal-signup', 'floating-labels', 'gradient-form',
      'glassmorphic-form', 'rounded-form', 'bordered-signup', 'filled-form',
      
      // Feature keywords
      'form-validation', 'real-time-validation', 'gdpr-compliant', 'privacy-policy',
      'social-proof', 'subscriber-count', 'benefits-list', 'success-message',
      
      // Field keywords
      'email-field', 'name-field', 'phone-field', 'multi-field', 'custom-fields',
      'required-fields', 'field-icons', 'field-descriptions', 'field-validation',
      
      // Interaction keywords
      'ajax-submission', 'form-submission', 'auto-focus', 'keyboard-shortcuts',
      'loading-states', 'error-handling', 'success-states', 'form-reset',
      
      // Use case keywords
      'marketing-form', 'lead-capture', 'email-marketing', 'growth-hacking',
      'conversion-optimization', 'user-engagement', 'content-marketing'
    ],
    
    useCases: [
      'newsletter', 'email-signup', 'subscription', 'lead-generation',
      'marketing-form', 'mailing-list', 'content-marketing', 'user-engagement'
    ],
    
    styles: [
      'modern', 'minimal', 'bordered', 'filled', 'floating',
      'rounded', 'gradient', 'glassmorphic'
    ],
    
    variants: [
      'inline', 'stacked', 'card', 'modal', 'sidebar',
      'footer', 'popup', 'embedded'
    ],
    
    difficulty: 'beginner',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [
      'nx-forms-contact',
      'nx-sections-cta'
    ],
    
    intents: [
      'Add newsletter signup',
      'Create subscription form',
      'Add email signup',
      'Create mailing list form',
      'Add newsletter widget',
      'Create email capture',
      'Add subscription box',
      'Create signup modal',
      'Add newsletter popup',
      'Create email form',
      'Add subscribe button',
      'Create opt-in form',
      'Build email list',
      'Add GDPR-compliant form',
      'Create multi-field signup',
      'Add footer newsletter',
      'Create sidebar subscription',
      'Add email collector widget',
      'Create conversion-optimized form',
      'Add lead capture form'
    ],
    
    industries: [
      'marketing', 'publishing', 'e-commerce', 'saas', 'blog',
      'media', 'education', 'nonprofit', 'startup', 'agency'
    ]
  },

  // Template & Rendering
  template: newsletterSignupTemplate,
  
  // Default Props
  defaultProps: {
    fields: [
      {
        type: 'email',
        name: 'email',
        label: 'Email Address',
        placeholder: 'Enter your email address',
        required: true,
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
        </svg>`
      }
    ],
    layout: 'stacked',
    style: 'modern',
    size: 'md',
    title: 'Stay Updated',
    description: 'Get the latest news and updates delivered to your inbox.',
    submitText: 'Subscribe',
    loadingText: 'Subscribing...',
    alignment: 'center',
    showRequired: true,
    requiredIndicator: '*',
    autoFocus: true,
    enableAnimations: true,
    validation: {
      realtime: true,
      showErrors: true
    },
    submission: {
      method: 'POST',
      ajax: true
    },
    successConfig: {
      message: 'Thank you for subscribing! Check your email to confirm your subscription.',
      icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
      </svg>`,
      autoHide: 5000
    },
    privacyText: 'Privacy Policy',
    padding: 'lg',
    maxWidth: 'md'
  },

  // Variants Configuration
  variants: newsletterSignupVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: false,
    animations: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Join Our Newsletter',
      subtitle: 'Weekly Updates',
      description: 'Get weekly insights, tips, and exclusive content delivered straight to your inbox. No spam, unsubscribe at any time.',
      fields: [
        {
          type: 'name',
          name: 'name',
          label: 'Full Name',
          placeholder: 'Enter your full name',
          required: true,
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
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
          </svg>`
        },
        {
          type: 'select',
          name: 'interest',
          label: 'Primary Interest',
          required: false,
          options: [
            { value: 'technology', label: 'Technology' },
            { value: 'business', label: 'Business' },
            { value: 'design', label: 'Design' },
            { value: 'marketing', label: 'Marketing' }
          ]
        }
      ],
      layout: 'card',
      style: 'gradient',
      size: 'lg',
      submitText: 'Join Newsletter',
      showSocialProof: true,
      subscriberCount: 12500,
      showBenefits: true,
      benefits: [
        'Weekly industry insights and trends',
        'Exclusive content and resources',
        'Early access to new features',
        'No spam, unsubscribe anytime'
      ],
      successConfig: {
        message: 'Welcome aboard! Check your email to confirm your subscription and get your welcome bonus.',
        buttons: [
          {
            label: 'Browse Content',
            action: 'navigateToContent',
            style: 'primary'
          }
        ]
      },
      gdpr: {
        enabled: true,
        consentText: 'I consent to receive marketing emails and agree to the privacy policy.',
        required: true
      },
      privacyText: 'Privacy Policy',
      privacyUrl: '/privacy',
      termsText: 'Terms of Service',
      termsUrl: '/terms',
      enableAnimations: true,
      validation: {
        realtime: true,
        showErrors: true
      },
      submission: {
        ajax: true,
        onSubmit: 'handleNewsletterSubmit',
        onSuccess: 'trackNewsletterSignup'
      },
      padding: 'xl',
      maxWidth: 'lg'
    },
    containerClasses: '',
    description: 'Professional newsletter signup form with validation, GDPR compliance, and social proof'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['newsletter', 'signup', 'email', 'subscription', 'forms', 'marketing', 'lead-generation']
};

export default newsletterSignupComponent;

// Export types for external use
export type { 
  NewsletterSignupProps, 
  NewsletterField,
  NewsletterLayout,
  NewsletterStyle,
  NewsletterSize,
  SuccessConfig
} from './types';
export { newsletterSignupVariants } from './variants';
export { newsletterSignupTemplate } from './template';