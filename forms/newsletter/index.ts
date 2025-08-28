/**
 * @component Newsletter Signup Form
 * @description Email subscription form with heading, description, input and CTA button
 * @category forms
 * @usage blog, saas, ecommerce, landing-page, newsletter-signup, email-marketing
 * @style minimal, centered, gradient-button, clean-form, modern-input
 * @responsive full-width on mobile, max-width on desktop, centered layout
 * @dependencies lucide-react (mail icon), email validation, form handling
 * @keywords newsletter, email, signup, subscription, mailing-list, form, cta, subscribe
 * @difficulty beginner
 * @performance optimized
 * @accessibility AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { newsletterTemplate } from './template';
import { NewsletterProps } from './types';
import { newsletterVariants } from './variants';

export const newsletterComponent: NexiteComponent<NewsletterProps> = {
  // Basic Information
  id: 'nx-forms-newsletter',
  label: 'Newsletter Signup',
  category: 'forms',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>`,
  description: 'Email subscription form for newsletter signups',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A newsletter subscription form component with customizable title, description, email input field, and subscribe button. Perfect for capturing email leads and building mailing lists.',
    keywords: [
      // Primary keywords
      'newsletter', 'email', 'signup', 'subscription', 'mailing-list', 
      'form', 'cta', 'subscribe', 'email-capture', 'lead-generation',
      'marketing', 'communication', 'updates', 'notifications',
      
      // Functional keywords
      'email-form', 'subscription-box', 'newsletter-widget', 'signup-form',
      'email-collection', 'subscriber-form', 'opt-in-form', 'email-list',
      'mailing-list-form', 'newsletter-box', 'subscription-widget', 'email-signup',
      
      // Visual/Style keywords
      'minimal-form', 'modern-signup', 'gradient-button', 'clean-form',
      'centered-layout', 'responsive-form', 'mobile-friendly', 'accessible-form',
      
      // Business keywords
      'conversion', 'engagement', 'retention', 'growth-marketing', 'email-marketing',
      'content-marketing', 'digital-marketing', 'inbound-marketing', 'lead-nurturing',
      
      // Technical keywords
      'form-validation', 'email-validation', 'gdpr-compliant', 'privacy-friendly',
      'spam-protection', 'double-opt-in', 'unsubscribe', 'email-verification'
    ],
    useCases: [
      'blog', 'saas', 'ecommerce', 'landing-page', 'corporate',
      'personal', 'documentation', 'homepage'
    ],
    styles: [
      'minimal', 'modern', 'clean', 'professional', 'friendly'
    ],
    variants: [
      'inline', 'stacked', 'centered', 'left-aligned', 'card-style',
      'minimal', 'gradient', 'bordered'
    ],
    difficulty: 'beginner',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    related: [
      'nx-sections-cta'
    ],
    intents: [
      'I need a newsletter signup',
      'Add email subscription',
      'Create a mailing list form',
      'Add newsletter subscription',
      'Email capture form',
      'Newsletter widget',
      'Email signup form',
      'Build subscriber list',
      'Grow email list',
      'Add opt-in form',
      'Create email collector',
      'Setup newsletter box',
      'Add subscription widget',
      'Create signup box',
      'Email marketing form',
      'Add email opt-in',
      'Create subscriber form',
      'Newsletter registration',
      'Email list builder',
      'Add mailing list signup'
    ],
    industries: [
      'marketing', 'blogging', 'saas', 'ecommerce', 'media',
      'education', 'nonprofit', 'corporate', 'fintech', 'healthcare',
      'travel', 'agency', 'technology', 'publishing', 'retail'
    ],
    contentTypes: [
      'blog-posts', 'product-updates', 'industry-news', 'tips-and-tricks',
      'case-studies', 'webinar-invites', 'promotional-offers', 'company-news'
    ]
  },

  // Template & Rendering
  template: newsletterTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Subscribe to our newsletter',
    description: 'Get the latest updates and insights delivered to your inbox.',
    placeholder: 'Enter your email address',
    buttonText: 'Subscribe',
    variant: 'stacked',
    size: 'md',
    theme: 'light',
    showIcon: true,
    required: true,
    privacyText: 'We respect your privacy. Unsubscribe at any time.',
    showPrivacy: true
  },

  // Variants Configuration
  variants: newsletterVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: true,
    animations: false
  },

  // Technical Specifications
  dependencies: ['lucide-react'],
  responsive: true,
  requiredProps: ['title'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Stay in the loop',
      description: 'Subscribe to our newsletter for weekly updates and exclusive content.',
      placeholder: 'your.email@example.com',
      buttonText: 'Get Updates',
      variant: 'gradient',
      size: 'lg',
      theme: 'light'
    },
    containerClasses: 'p-8 bg-gray-50 rounded-lg',
    description: 'A beautiful newsletter signup form with customizable styling'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['email', 'marketing', 'subscription', 'lead-generation']
};

export default newsletterComponent;

// Export types for external use
export type { NewsletterProps } from './types';
export { newsletterVariants } from './variants';