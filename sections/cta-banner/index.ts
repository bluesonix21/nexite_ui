/**
 * @component CTA Banner
 * @description Professional call-to-action banners for conversions and user engagement
 * @category sections
 * @usage cta, conversion, marketing, engagement, call-to-action
 * @style modern, minimal, bold, gradient, outlined, filled, glassmorphic, neumorphic
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for interactions
 * @keywords cta-banner, call-to-action, conversion, marketing-banner, engagement
 * @difficulty intermediate
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { ctaBannerTemplate } from './template';
import { CTABannerProps } from './types';
import { ctaBannerVariants } from './variants';

export const ctaBannerComponent: NexiteComponent<CTABannerProps> = {
  // Basic Information
  id: 'nx-sections-cta-banner',
  label: 'CTA Banner',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
    <circle cx="12" cy="5" r="2"/>
    <path d="m12 7-2 5"/>
    <path d="m12 7 2 5"/>
    <path d="M12 7V2"/>
  </svg>`,
  description: 'Professional call-to-action banners for conversions and user engagement',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive call-to-action banner component for driving conversions and user engagement. Features multiple layouts including horizontal, vertical, centered, split, overlay, minimal, card, and full-width designs. Supports advanced features like social proof, urgency elements, inline forms, media integration, animations, sticky positioning, exit intent, dismissible banners, A/B testing, and comprehensive analytics tracking. Perfect for landing pages, marketing campaigns, product launches, lead generation, and conversion optimization.',
    keywords: [
      // Primary keywords
      'cta-banner', 'call-to-action', 'conversion-banner', 'marketing-banner', 'action-banner',
      'conversion-optimization', 'lead-generation', 'user-engagement', 'marketing-cta', 'promotional-banner',
      
      // Layout variations
      'horizontal-cta', 'vertical-cta', 'centered-cta', 'split-cta', 'overlay-cta',
      'minimal-cta', 'card-cta', 'full-width-cta', 'banner-layout', 'cta-layout',
      
      // Button and action types
      'cta-button', 'action-button', 'conversion-button', 'primary-cta', 'secondary-cta',
      'button-group', 'multiple-cta', 'cta-actions', 'call-to-action-buttons', 'conversion-actions',
      
      // Social proof elements
      'social-proof', 'testimonials', 'user-ratings', 'customer-logos', 'trust-signals',
      'credibility-indicators', 'user-count', 'social-validation', 'trust-badges', 'company-logos',
      
      // Urgency and scarcity
      'urgency-timer', 'countdown-timer', 'limited-time', 'scarcity-marketing', 'urgency-elements',
      'limited-spots', 'stock-counter', 'time-sensitive', 'urgency-indicators', 'scarcity-signals',
      
      // Marketing features
      'lead-capture', 'email-signup', 'newsletter-signup', 'form-integration', 'inline-forms',
      'conversion-forms', 'lead-forms', 'marketing-forms', 'signup-forms', 'contact-forms',
      
      // Personalization and targeting
      'personalized-cta', 'targeted-messaging', 'dynamic-content', 'user-segmentation', 'ab-testing',
      'conversion-testing', 'cta-testing', 'marketing-optimization', 'user-targeting', 'behavioral-targeting',
      
      // Analytics and tracking
      'conversion-tracking', 'cta-analytics', 'engagement-tracking', 'click-tracking', 'performance-metrics',
      'conversion-metrics', 'marketing-analytics', 'user-behavior', 'conversion-data', 'cta-performance',
      
      // Visual design
      'gradient-cta', 'glassmorphic-cta', 'neumorphic-cta', 'modern-cta', 'minimal-cta',
      'bold-cta', 'outlined-cta', 'filled-cta', 'branded-cta', 'custom-styling',
      
      // Media integration
      'media-cta', 'video-cta', 'image-cta', 'visual-cta', 'multimedia-banner',
      'hero-cta', 'background-video', 'overlay-cta', 'media-overlay', 'visual-banner',
      
      // User experience
      'sticky-cta', 'floating-cta', 'exit-intent', 'dismissible-banner', 'popup-cta',
      'slide-in-cta', 'animated-cta', 'interactive-cta', 'engaging-cta', 'user-friendly-cta',
      
      // Business types
      'saas-cta', 'ecommerce-cta', 'landing-page-cta', 'product-cta', 'service-cta',
      'subscription-cta', 'trial-cta', 'demo-cta', 'download-cta', 'purchase-cta',
      
      // Marketing campaigns
      'campaign-banner', 'promotional-cta', 'product-launch', 'sales-banner', 'offer-banner',
      'discount-banner', 'special-offer', 'limited-offer', 'exclusive-offer', 'seasonal-campaign',
      
      // Conversion optimization
      'conversion-rate-optimization', 'cro-banner', 'landing-page-optimization', 'funnel-optimization',
      'user-conversion', 'lead-conversion', 'sales-conversion', 'engagement-optimization', 'click-optimization',
      
      // Responsive design
      'responsive-cta', 'mobile-cta', 'tablet-cta', 'desktop-cta', 'adaptive-banner',
      'mobile-first-cta', 'cross-device-cta', 'responsive-banner', 'mobile-optimization', 'device-targeting',
      
      // Accessibility
      'accessible-cta', 'wcag-compliant', 'screen-reader-friendly', 'keyboard-navigation', 'inclusive-design',
      'accessibility-optimized', 'universal-design', 'barrier-free', 'assistive-technology', 'a11y-banner'
    ],
    
    useCases: [
      'landing-page', 'product-page', 'homepage', 'pricing-page', 'checkout-page',
      'blog-sidebar', 'email-campaign', 'popup-overlay', 'sticky-header', 'footer-cta',
      'lead-generation', 'newsletter-signup', 'trial-signup', 'demo-request', 'contact-form'
    ],
    
    styles: [
      'modern', 'minimal', 'bold', 'gradient', 'outlined',
      'filled', 'glassmorphic', 'neumorphic'
    ],
    
    variants: [
      'horizontal', 'vertical', 'centered', 'split', 'overlay',
      'minimal', 'card', 'full-width'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [
      'nx-forms-newsletter-signup',
      'nx-forms-contact-form-pro',
      'nx-sections-hero'
    ],
    
    intents: [
      'Add CTA banner',
      'Create call-to-action',
      'Add conversion banner',
      'Create marketing banner',
      'Add action banner',
      'Create lead capture',
      'Add signup banner',
      'Create promotional banner',
      'Add engagement banner',
      'Create conversion section',
      'Add CTA section',
      'Create action section',
      'Add marketing section',
      'Create conversion area',
      'Add call to action'
    ],
    
    industries: [
      'saas', 'ecommerce', 'marketing', 'lead-generation', 'subscription',
      'digital-marketing', 'conversion-optimization', 'sales', 'growth-hacking', 'startups'
    ]
  },

  // Template & Rendering
  template: ctaBannerTemplate,
  
  // Default Props
  defaultProps: {
    layout: 'horizontal',
    style: 'modern',
    size: 'md',
    headline: 'Ready to Get Started?',
    subheading: 'Join thousands of satisfied customers',
    description: 'Transform your business with our powerful platform. Start your free trial today and see the difference.',
    primaryButton: {
      text: 'Start Free Trial',
      style: 'primary',
      size: 'md',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
      </svg>`,
      iconPosition: 'right',
      url: '/signup',
      trackingId: 'primary-cta'
    },
    secondaryButton: {
      text: 'Learn More',
      style: 'secondary',
      size: 'md',
      url: '/learn-more',
      trackingId: 'secondary-cta'
    },
    socialProof: [
      {
        type: 'users',
        value: 50000,
        label: 'happy customers',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>`
      },
      {
        type: 'rating',
        rating: 4.8,
        maxRating: 5,
        value: '4.8/5',
        label: 'customer rating'
      }
    ],
    textAlign: 'center',
    padding: 'lg',
    maxWidth: 'xl',
    animations: {
      enabled: true,
      type: 'fade',
      duration: 600
    },
    tracking: {
      category: 'CTA',
      action: 'click',
      label: 'Banner Interaction'
    }
  },

  // Variants Configuration
  variants: ctaBannerVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: true,
    animations: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      headline: 'Transform Your Business Today',
      subheading: 'Limited Time Offer',
      description: 'Join over 100,000 businesses that trust our platform to drive growth and increase efficiency. Start your journey to success with our comprehensive solution.',
      layout: 'split',
      style: 'gradient',
      size: 'lg',
      primaryButton: {
        text: 'Get Started Now',
        style: 'primary',
        size: 'lg',
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
        </svg>`,
        iconPosition: 'right',
        url: '/signup',
        trackingId: 'hero-cta-primary'
      },
      secondaryButton: {
        text: 'Watch Demo',
        style: 'outline',
        size: 'lg',
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-10 5h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>`,
        iconPosition: 'left',
        url: '/demo',
        trackingId: 'hero-cta-secondary'
      },
      media: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
        alt: 'Business growth visualization',
        aspectRatio: '16:9',
        objectFit: 'cover'
      },
      socialProof: [
        {
          type: 'users',
          value: 100000,
          label: 'satisfied customers',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>`
        },
        {
          type: 'rating',
          rating: 4.9,
          maxRating: 5,
          value: '4.9/5',
          label: 'average rating'
        },
        {
          type: 'companies',
          label: 'Trusted by leading companies',
          logos: [
            { src: 'https://via.placeholder.com/120x40/6B7280/FFFFFF?text=Company1', alt: 'Company 1' },
            { src: 'https://via.placeholder.com/120x40/6B7280/FFFFFF?text=Company2', alt: 'Company 2' },
            { src: 'https://via.placeholder.com/120x40/6B7280/FFFFFF?text=Company3', alt: 'Company 3' },
            { src: 'https://via.placeholder.com/120x40/6B7280/FFFFFF?text=Company4', alt: 'Company 4' }
          ]
        }
      ],
      urgency: {
        type: 'limited-time',
        text: '50% OFF - Limited Time Offer!'
      },
      animations: {
        enabled: true,
        type: 'slide',
        duration: 800,
        delay: 200
      },
      padding: 'xl',
      maxWidth: '2xl',
      tracking: {
        category: 'CTA',
        action: 'view',
        label: 'Hero Banner'
      }
    },
    containerClasses: '',
    description: 'Professional call-to-action banner with social proof, urgency elements, and conversion optimization'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['cta', 'conversion', 'marketing', 'banner', 'call-to-action', 'engagement', 'lead-generation']
};

export default ctaBannerComponent;

// Export types for external use
export type { 
  CTABannerProps, 
  CTAButton,
  SocialProof,
  CTAMedia,
  UrgencyElement,
  CTALayout,
  CTAStyle,
  CTASize
} from './types';
export { ctaBannerVariants } from './variants';
export { ctaBannerTemplate } from './template';