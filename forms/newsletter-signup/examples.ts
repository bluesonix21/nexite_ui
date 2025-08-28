/**
 * @fileoverview Newsletter Signup example configurations
 * Ready-to-use newsletter signup examples for different use cases
 */

import { NewsletterSignupProps } from './types';

/**
 * Simple inline newsletter signup
 */
export const simpleInlineExample: NewsletterSignupProps = {
  title: 'Stay in the loop',
  description: 'Get updates delivered to your inbox.',
  layout: 'inline',
  style: 'modern',
  size: 'md',
  fields: [
    {
      type: 'email',
      name: 'email',
      label: 'Email',
      placeholder: 'Enter your email',
      required: true
    }
  ],
  submitText: 'Subscribe',
  alignment: 'center',
  maxWidth: 'lg',
  enableAnimations: true
};

/**
 * Marketing newsletter with benefits
 */
export const marketingNewsletterExample: NewsletterSignupProps = {
  title: 'Join 25,000+ Marketers',
  subtitle: 'Weekly Marketing Insights',
  description: 'Get the latest marketing strategies, case studies, and industry insights delivered to your inbox every Tuesday.',
  layout: 'card',
  style: 'gradient',
  size: 'lg',
  fields: [
    {
      type: 'name',
      name: 'firstName',
      label: 'First Name',
      placeholder: 'Your first name',
      required: true,
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
      </svg>`
    },
    {
      type: 'email',
      name: 'email',
      label: 'Email Address',
      placeholder: 'your@email.com',
      required: true,
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
      </svg>`
    },
    {
      type: 'select',
      name: 'role',
      label: 'Role',
      placeholder: 'Select your role',
      options: [
        { value: 'marketer', label: 'Marketing Professional' },
        { value: 'founder', label: 'Founder/CEO' },
        { value: 'freelancer', label: 'Freelancer' },
        { value: 'agency', label: 'Agency Owner' },
        { value: 'other', label: 'Other' }
      ]
    }
  ],
  submitText: 'Get Weekly Insights',
  showSocialProof: true,
  subscriberCount: 25000,
  socialProofText: 'Join 25,000+ marketing professionals',
  showBenefits: true,
  benefits: [
    'Weekly marketing strategy breakdowns',
    'Exclusive case studies and templates',
    'Early access to marketing tools',
    'Community access and networking',
    'No spam, unsubscribe anytime'
  ],
  successConfig: {
    message: 'Welcome to the community! Check your email for your first marketing insight.',
    buttons: [
      {
        label: 'Browse Resources',
        action: 'navigateToResources',
        style: 'primary'
      }
    ]
  },
  gdpr: {
    enabled: true,
    consentText: 'I agree to receive marketing emails and understand I can unsubscribe at any time.',
    required: true
  },
  privacyText: 'Privacy Policy',
  termsText: 'Terms of Service',
  enableAnimations: true,
  padding: 'xl',
  maxWidth: 'xl'
};

/**
 * Blog newsletter signup
 */
export const blogNewsletterExample: NewsletterSignupProps = {
  title: 'Never Miss a Post',
  description: 'Get notified when we publish new articles on technology, design, and innovation.',
  layout: 'stacked',
  style: 'minimal',
  size: 'md',
  fields: [
    {
      type: 'email',
      name: 'email',
      label: 'Email Address',
      placeholder: 'Enter your email address',
      required: true
    }
  ],
  submitText: 'Subscribe to Blog',
  showSocialProof: true,
  socialProofText: 'Join 5,000+ readers',
  successConfig: {
    message: 'Thanks for subscribing! You\'ll receive an email confirmation shortly.',
    autoHide: 3000
  },
  privacyText: 'We respect your privacy',
  privacyUrl: '/privacy',
  alignment: 'center',
  enableAnimations: true,
  validation: {
    realtime: true,
    showErrors: true
  },
  maxWidth: 'md'
};

/**
 * Product updates newsletter
 */
export const productUpdatesExample: NewsletterSignupProps = {
  title: 'Product Updates',
  subtitle: 'Stay Updated',
  description: 'Be the first to know about new features, improvements, and product announcements.',
  layout: 'card',
  style: 'modern',
  size: 'md',
  fields: [
    {
      type: 'name',
      name: 'name',
      label: 'Name',
      placeholder: 'Your name',
      required: false
    },
    {
      type: 'email',
      name: 'email',
      label: 'Email',
      placeholder: 'your@company.com',
      required: true
    },
    {
      type: 'select',
      name: 'userType',
      label: 'I am a...',
      placeholder: 'Select your role',
      options: [
        { value: 'developer', label: 'Developer' },
        { value: 'designer', label: 'Designer' },
        { value: 'product-manager', label: 'Product Manager' },
        { value: 'founder', label: 'Founder' },
        { value: 'other', label: 'Other' }
      ]
    }
  ],
  submitText: 'Get Updates',
  showBenefits: true,
  benefits: [
    'Early access to new features',
    'Product roadmap insights',
    'Beta testing opportunities',
    'Monthly product newsletters'
  ],
  successConfig: {
    message: 'You\'re all set! Expect your first update soon.',
    autoHide: 4000
  },
  enableAnimations: true,
  maxWidth: 'lg'
};

/**
 * Footer newsletter signup
 */
export const footerNewsletterExample: NewsletterSignupProps = {
  title: 'Subscribe to Our Newsletter',
  description: 'Stay updated with our latest news and offers.',
  layout: 'footer',
  style: 'minimal',
  size: 'md',
  fields: [
    {
      type: 'email',
      name: 'email',
      label: 'Email',
      placeholder: 'Enter your email',
      required: true
    }
  ],
  submitText: 'Subscribe',
  alignment: 'left',
  privacyText: 'Privacy Policy',
  enableAnimations: false,
  maxWidth: 'full'
};

/**
 * Modal newsletter signup
 */
export const modalNewsletterExample: NewsletterSignupProps = {
  title: 'Don\'t Miss Out!',
  subtitle: 'Special Offer',
  description: 'Subscribe now and get 20% off your first order plus exclusive access to sales and new products.',
  layout: 'modal',
  style: 'gradient',
  size: 'lg',
  fields: [
    {
      type: 'email',
      name: 'email',
      label: 'Email Address',
      placeholder: 'Enter your email for 20% off',
      required: true,
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
      </svg>`
    }
  ],
  submitText: 'Get 20% Off Now',
  showBenefits: true,
  benefits: [
    '20% off your first order',
    'Exclusive sales and promotions',
    'New product announcements',
    'Style guides and tips'
  ],
  successConfig: {
    message: 'Success! Check your email for your 20% discount code.',
    buttons: [
      {
        label: 'Start Shopping',
        action: 'navigateToShop',
        style: 'primary'
      }
    ]
  },
  enableAnimations: true,
  maxWidth: 'md'
};

/**
 * Popup newsletter signup
 */
export const popupNewsletterExample: NewsletterSignupProps = {
  title: 'Before You Go...',
  description: 'Join our community and get exclusive tips delivered to your inbox.',
  layout: 'popup',
  style: 'modern',
  size: 'sm',
  fields: [
    {
      type: 'email',
      name: 'email',
      label: 'Email',
      placeholder: 'Your email address',
      required: true
    }
  ],
  submitText: 'Join Now',
  showSocialProof: true,
  socialProofText: 'Join 10,000+ subscribers',
  successConfig: {
    message: 'Thanks for joining! Welcome email coming your way.',
    autoHide: 3000
  },
  enableAnimations: true,
  maxWidth: 'sm'
};

/**
 * Newsletter with floating labels
 */
export const floatingLabelsExample: NewsletterSignupProps = {
  title: 'Stay Connected',
  subtitle: 'Weekly Newsletter',
  description: 'Get our weekly digest of the most important news and insights in your industry.',
  layout: 'stacked',
  style: 'floating',
  size: 'lg',
  fields: [
    {
      type: 'name',
      name: 'fullName',
      label: 'Full Name',
      placeholder: ' ',
      required: true
    },
    {
      type: 'email',
      name: 'email',
      label: 'Email Address',
      placeholder: ' ',
      required: true
    },
    {
      type: 'text',
      name: 'company',
      label: 'Company (Optional)',
      placeholder: ' ',
      required: false
    }
  ],
  submitText: 'Subscribe Now',
  successConfig: {
    message: 'Perfect! You\'re now subscribed to our weekly newsletter.',
    autoHide: 5000
  },
  privacyText: 'Privacy Policy',
  enableAnimations: true,
  validation: {
    realtime: true,
    showErrors: true
  },
  maxWidth: 'md'
};

/**
 * GDPR compliant newsletter
 */
export const gdprCompliantExample: NewsletterSignupProps = {
  title: 'Subscribe to Updates',
  description: 'Get the latest news and updates from our team. We respect your privacy and will never share your data.',
  layout: 'card',
  style: 'bordered',
  size: 'md',
  fields: [
    {
      type: 'name',
      name: 'firstName',
      label: 'First Name',
      placeholder: 'Enter your first name',
      required: true
    },
    {
      type: 'name',
      name: 'lastName',
      label: 'Last Name',
      placeholder: 'Enter your last name',
      required: true
    },
    {
      type: 'email',
      name: 'email',
      label: 'Email Address',
      placeholder: 'Enter your email',
      required: true
    },
    {
      type: 'checkbox',
      name: 'newsletter',
      label: 'I want to receive the weekly newsletter',
      required: false
    },
    {
      type: 'checkbox',
      name: 'promotions',
      label: 'I want to receive promotional emails',
      required: false
    }
  ],
  submitText: 'Subscribe',
  gdpr: {
    enabled: true,
    consentText: 'I consent to the processing of my personal data in accordance with the Privacy Policy.',
    required: true
  },
  successConfig: {
    message: 'Thank you for subscribing! Please check your email to confirm your subscription.',
    autoHide: 6000
  },
  privacyText: 'Privacy Policy',
  privacyUrl: '/privacy',
  termsText: 'Terms & Conditions',
  termsUrl: '/terms',
  enableAnimations: true,
  validation: {
    realtime: true,
    showErrors: true
  },
  maxWidth: 'lg'
};

/**
 * All examples export
 */
export const newsletterSignupExamples = {
  simpleInline: simpleInlineExample,
  marketing: marketingNewsletterExample,
  blog: blogNewsletterExample,
  productUpdates: productUpdatesExample,
  footer: footerNewsletterExample,
  modal: modalNewsletterExample,
  popup: popupNewsletterExample,
  floatingLabels: floatingLabelsExample,
  gdprCompliant: gdprCompliantExample
};