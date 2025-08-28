/**
 * @component CTA Section
 * @description Professional call-to-action sections for driving conversions with multiple layouts, button variations, and social proof elements
 * @category sections
 * @usage homepage, landing-page, product-page, sales-page, marketing, conversion
 * @style modern, classic, minimal, corporate, creative, gradient, glassmorphism, neumorphism
 * @responsive mobile-first design, adaptive layouts, touch-friendly buttons, scalable content
 * @dependencies tailwindcss, button-variants, analytics-tracking, icon-support
 * @keywords cta, call-to-action, conversion, buttons, banner, hero, marketing, sales, lead-generation
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { ctaTemplate } from './template';
import { CTAProps } from './types';
import { ctaVariants } from './variants';

export const ctaComponent: NexiteComponent<CTAProps> = {
  // Basic Information
  id: 'nx-sections-cta',
  label: 'CTA Section',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="14" height="8" x="5" y="2" rx="2"/>
    <rect width="20" height="8" x="2" y="14" rx="2"/>
    <path d="M12 2v12"/>
    <path d="m8 18 4-4 4 4"/>
  </svg>`,
  description: 'Professional call-to-action sections with multiple layouts, button variations, and conversion features',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive call-to-action (CTA) section component designed for maximum conversion rates. Features multiple layout variants (banner, hero, card, minimal, split, centered, sidebar, sticky, inline, overlay), extensive button customization, social proof elements, urgency indicators, background options, and analytics tracking. Perfect for landing pages, product pages, and marketing campaigns.',
    
    keywords: [
      // Primary keywords
      'cta', 'call-to-action', 'conversion', 'action', 'button', 'banner',
      
      // Conversion keywords
      'conversion-rate', 'lead-generation', 'sign-up', 'buy-now', 'get-started',
      'subscribe', 'download', 'free-trial', 'contact-us', 'learn-more',
      
      // Layout keywords  
      'banner', 'hero', 'card', 'minimal', 'split', 'centered',
      'sidebar', 'sticky', 'inline', 'overlay', 'modal', 'popup',
      
      // Button keywords
      'primary-button', 'secondary-button', 'outline-button', 'ghost-button',
      'link-button', 'icon-button', 'loading-button', 'disabled-button',
      
      // Marketing keywords
      'marketing', 'sales', 'promotion', 'offer', 'deal', 'discount',
      'limited-time', 'urgency', 'scarcity', 'deadline', 'countdown',
      
      // Social proof keywords
      'social-proof', 'testimonials', 'reviews', 'customers', 'users',
      'companies', 'logos', 'ratings', 'trust-indicators', 'badges',
      
      // Style keywords
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'gradient', 'glassmorphism', 'neumorphism', 'professional',
      
      // Background keywords
      'background-image', 'background-gradient', 'background-video',
      'background-pattern', 'overlay', 'backdrop', 'hero-background',
      
      // Analytics keywords
      'analytics', 'tracking', 'google-analytics', 'conversion-tracking',
      'click-tracking', 'event-tracking', 'goal-tracking', 'metrics',
      
      // Feature keywords
      'responsive', 'mobile-friendly', 'accessibility', 'animations',
      'hover-effects', 'transitions', 'loading-states', 'form-integration'
    ],
    
    useCases: [
      'landing-page', 'homepage', 'product-page', 'service-page',
      'sales-page', 'pricing-page', 'contact-page', 'about-page',
      'marketing', 'lead-generation', 'email-signup', 'newsletter',
      'free-trial', 'demo-request', 'download', 'purchase'
    ],
    
    styles: [
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'gradient', 'glassmorphism', 'neumorphism', 'professional'
    ],
    
    variants: [
      // Layout variants
      'banner', 'hero', 'card', 'minimal', 'split', 'centered',
      'sidebar', 'sticky', 'inline', 'overlay',
      
      // Size variants
      'small', 'medium', 'large', 'extra-large',
      
      // Style variants
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'gradient', 'glassmorphism', 'neumorphism',
      
      // Theme variants
      'light', 'dark', 'neutral', 'primary', 'secondary',
      'success', 'warning', 'danger',
      
      // Button variants
      'primary-button', 'secondary-button', 'outline-button',
      'ghost-button', 'link-button'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-hero',
      'nx-sections-features',
      'nx-sections-testimonials',
      'nx-sections-pricing',
      'nx-forms-newsletter'
    ],
    
    intents: [
      'I need a CTA',
      'Add call to action',
      'Create action button',
      'Add conversion section',
      'Create CTA banner',
      'Add sign up button',
      'Create download section',
      'Add get started button',
      'Create contact CTA',
      'Add trial section',
      'Create conversion banner',
      'Add action area',
      'Create lead magnet',
      'Add subscription CTA',
      'Create sales section',
      'Add buy now button',
      'Create promotional banner',
      'Add marketing CTA',
      'Create sticky CTA',
      'Add floating action',
      'Create popup CTA',
      'Add modal action',
      'Create split CTA',
      'Add hero action',
      'Create card CTA',
      'Add inline action',
      'Create minimal CTA',
      'Add centered action',
      'Create sidebar CTA',
      'Add bottom banner',
      'Create action overlay',
      'Add conversion popup',
      'Create urgency banner',
      'Add limited offer',
      'Create deadline CTA',
      'Add countdown section',
      'Create social proof CTA',
      'Add trust indicators',
      'Create testimonial CTA',
      'Add review section'
    ],
    
    industries: [
      'saas', 'startup', 'technology', 'corporate', 'consulting',
      'ecommerce', 'marketing', 'design', 'development', 'business',
      'finance', 'healthcare', 'education', 'nonprofit', 'personal',
      'manufacturing', 'retail', 'hospitality', 'automotive', 'agency',
      'real-estate', 'legal', 'fitness', 'food', 'entertainment'
    ],
    
    contentTypes: [
      'lead-generation', 'email-signup', 'newsletter-subscription',
      'free-trial', 'demo-request', 'contact-form', 'download',
      'purchase', 'booking', 'consultation', 'quote-request',
      'product-demo', 'service-inquiry', 'support-ticket'
    ]
  },

  // Template & Rendering
  template: ctaTemplate,
  
  // Default Props - Conversion optimized defaults
  defaultProps: {
    title: 'Ready to get started?',
    subtitle: 'Join thousands of satisfied customers',
    description: 'Start your free trial today and see the difference our platform can make for your business.',
    primaryButton: {
      text: 'Get Started Free',
      href: '#signup',
      variant: 'primary',
      size: 'lg',
      icon: 'arrow-right',
      iconPosition: 'right'
    },
    secondaryButton: {
      text: 'Learn More',
      href: '#features',
      variant: 'outline',
      size: 'lg'
    },
    variant: 'banner',
    style: 'modern',
    theme: 'primary',
    size: 'md',
    textAlign: 'center',
    maxWidth: 'lg',
    animated: true,
    enableHover: true,
    spacing: {
      section: 'normal',
      content: 'normal'
    },
    socialProof: {
      type: 'customers',
      value: '10,000+',
      text: 'happy customers',
      icon: 'users'
    },
    sectionId: 'cta'
  },

  // Variants Configuration
  variants: ctaVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    buttons: true,
    animations: true,
    responsive: true,
    background: true,
    socialProof: true,
    urgency: true,
    analytics: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'icons', 'analytics'],
  responsive: true,
  requiredProps: ['primaryButton'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Transform Your Business Today',
      subtitle: 'Join over 50,000+ companies already growing with our platform',
      description: 'Get started with our powerful tools and see results in just 30 days. No setup fees, no long-term contracts, cancel anytime.',
      primaryButton: {
        text: 'Start Free Trial',
        href: '#trial',
        variant: 'primary',
        size: 'lg',
        icon: 'rocket',
        iconPosition: 'left',
        analytics: {
          event: 'cta_click',
          category: 'conversion',
          label: 'free_trial',
          value: 1
        }
      },
      secondaryButton: {
        text: 'Watch Demo',
        href: '#demo',
        variant: 'outline',
        size: 'lg',
        icon: 'play',
        iconPosition: 'left'
      },
      variant: 'hero',
      style: 'modern',
      theme: 'primary',
      size: 'lg',
      textAlign: 'center',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
        opacity: 1
      },
      badge: {
        text: '30-Day Free Trial',
        variant: 'success',
        size: 'md',
        icon: 'gift',
        position: 'top'
      },
      socialProof: {
        type: 'customers',
        value: '50,000+',
        text: 'companies trust us',
        icon: 'users'
      },
      urgency: {
        type: 'limited',
        value: '48 hours',
        text: 'Limited time offer expires in'
      },
      animated: true,
      enableHover: true,
      spacing: {
        section: 'relaxed',
        content: 'normal'
      }
    },
    containerClasses: 'bg-background',
    description: 'Hero CTA section with gradient background, badges, social proof, and urgency indicators'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['cta', 'call-to-action', 'conversion', 'buttons', 'marketing', 'sales', 'lead-generation', 'professional']
};

export default ctaComponent;

// Export types for external use
export type { 
  CTAProps, 
  CTAButton,
  CTAVariant, 
  CTAStyle, 
  CTATheme,
  CTASize,
  CTABackground
} from './types';
export { ctaVariants } from './variants';
export { ctaTemplate } from './template';