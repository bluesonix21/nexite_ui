/**
 * @component Pricing Section
 * @description Professional pricing tables and sections for showcasing plans, features, and driving subscription conversions
 * @category sections
 * @usage pricing-page, homepage, landing-page, saas, subscription, product-page
 * @style modern, classic, minimal, corporate, creative, gradient, glass, flat
 * @responsive mobile-first design, adaptive layouts, touch-friendly interactions, scalable pricing tables
 * @dependencies tailwindcss, pricing-tables, feature-comparison, billing-cycles
 * @keywords pricing, plans, subscription, features, comparison, billing, saas, enterprise, free-trial
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { pricingTemplate } from './template';
import { PricingProps } from './types';
import { pricingVariants } from './variants';

export const pricingComponent: NexiteComponent<PricingProps> = {
  // Basic Information
  id: 'nx-sections-pricing',
  label: 'Pricing Section',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`,
  description: 'Professional pricing sections with feature comparison, billing cycles, and conversion optimization',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive pricing section component designed for maximum conversion rates. Features multiple layout variants (table, cards, comparison, minimal, list, toggle, slider, masonry, accordion, tier), extensive customization options, feature comparison tables, billing cycle toggles, enterprise sections, money-back guarantees, and analytics tracking. Perfect for SaaS platforms, subscription services, and product pricing pages.',
    
    keywords: [
      // Primary keywords
      'pricing', 'plans', 'subscription', 'billing', 'features', 'comparison',
      
      // Pricing model keywords
      'monthly', 'yearly', 'free-trial', 'freemium', 'enterprise', 'pay-as-you-go',
      'tiered-pricing', 'usage-based', 'per-user', 'per-seat', 'unlimited',
      
      // Layout keywords  
      'pricing-table', 'pricing-cards', 'feature-comparison', 'plan-comparison',
      'billing-toggle', 'monthly-yearly', 'pricing-grid', 'pricing-list',
      
      // Feature keywords
      'feature-list', 'included-features', 'plan-features', 'feature-comparison',
      'checkmarks', 'feature-icons', 'feature-tooltips', 'feature-categories',
      
      // Business keywords
      'saas', 'subscription', 'recurring-billing', 'payment-plans', 'pricing-strategy',
      'conversion-optimization', 'revenue', 'monetization', 'business-model',
      
      // Plan types
      'basic-plan', 'premium-plan', 'enterprise-plan', 'starter-plan',
      'professional-plan', 'business-plan', 'free-plan', 'trial-plan',
      
      // Conversion keywords
      'most-popular', 'recommended', 'best-value', 'featured-plan',
      'money-back-guarantee', 'free-trial', 'no-credit-card', 'cancel-anytime',
      
      // Visual keywords
      'badges', 'highlights', 'popular-badge', 'recommended-badge',
      'pricing-badge', 'discount-badge', 'save-percentage', 'original-price',
      
      // Interactive keywords
      'cta-buttons', 'sign-up', 'get-started', 'choose-plan', 'upgrade',
      'contact-sales', 'custom-pricing', 'request-demo', 'start-trial',
      
      // Style keywords
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'gradient', 'glass', 'flat', 'professional', 'elegant'
    ],
    
    useCases: [
      'pricing-page', 'homepage', 'landing-page', 'product-page',
      'saas-pricing', 'subscription-plans', 'membership-plans', 'service-packages',
      'software-licensing', 'api-pricing', 'hosting-plans', 'consulting-packages'
    ],
    
    styles: [
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'gradient', 'glass', 'flat', 'professional', 'elegant'
    ],
    
    variants: [
      // Layout variants
      'table', 'cards', 'comparison', 'minimal', 'list',
      'toggle', 'slider', 'masonry', 'accordion', 'tier',
      
      // Style variants
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'gradient', 'glass', 'flat',
      
      // Theme variants
      'light', 'dark', 'neutral', 'primary', 'colorful',
      'monochrome', 'branded',
      
      // Feature variants
      'feature-comparison', 'simple-features', 'detailed-features',
      'categorized-features', 'icon-features'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-hero',
      'nx-sections-features',
      'nx-sections-testimonials',
      'nx-sections-cta',
      'nx-sections-faq'
    ],
    
    intents: [
      'I need pricing tables',
      'Add pricing section',
      'Create pricing plans',
      'Show subscription plans',
      'Add pricing comparison',
      'Create plan comparison',
      'Show pricing options',
      'Add billing plans',
      'Create subscription pricing',
      'Show membership plans',
      'Add pricing tiers',
      'Create feature comparison',
      'Show plan features',
      'Add pricing cards',
      'Create pricing table',
      'Show pricing packages',
      'Add enterprise pricing',
      'Create custom pricing',
      'Show pricing calculator',
      'Add pricing toggle',
      'Create monthly yearly pricing',
      'Show billing options',
      'Add payment plans',
      'Create subscription tiers',
      'Show pricing structure',
      'Add plan selector',
      'Create pricing grid',
      'Show service packages',
      'Add membership pricing',
      'Create software pricing',
      'Show api pricing',
      'Add hosting plans',
      'Create consulting packages',
      'Show freemium plans',
      'Add trial pricing',
      'Create usage pricing',
      'Show per user pricing',
      'Add seat pricing',
      'Create volume pricing',
      'Show discount pricing'
    ],
    
    industries: [
      'saas', 'startup', 'technology', 'software', 'consulting',
      'marketing', 'design', 'development', 'business', 'enterprise',
      'finance', 'healthcare', 'education', 'nonprofit', 'ecommerce',
      'hosting', 'cloud', 'api', 'membership', 'subscription',
      'media', 'content', 'platform', 'service', 'agency'
    ],
    
    contentTypes: [
      'subscription-plans', 'membership-tiers', 'service-packages',
      'software-licenses', 'api-pricing', 'hosting-plans', 'consulting-rates',
      'course-pricing', 'product-tiers', 'feature-comparison'
    ]
  },

  // Template & Rendering
  template: pricingTemplate,
  
  // Default Props - Conversion optimized defaults
  defaultProps: {
    title: 'Simple, transparent pricing',
    subtitle: 'Choose the perfect plan for your needs',
    description: 'Start free and scale as you grow. No hidden fees, cancel anytime.',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        description: 'Perfect for individuals and small teams',
        price: 0,
        period: 'month',
        features: [
          { name: 'Up to 5 projects', included: true },
          { name: '10GB storage', included: true },
          { name: 'Basic support', included: true },
          { name: 'API access', included: false },
          { name: 'Advanced analytics', included: false },
          { name: 'Custom integrations', included: false }
        ],
        cta: {
          text: 'Get Started Free',
          href: '/signup',
          variant: 'outline'
        }
      },
      {
        id: 'professional',
        name: 'Professional',
        description: 'Best for growing businesses',
        price: 29,
        period: 'month',
        popular: true,
        features: [
          { name: 'Unlimited projects', included: true },
          { name: '100GB storage', included: true },
          { name: 'Priority support', included: true },
          { name: 'API access', included: true },
          { name: 'Advanced analytics', included: true },
          { name: 'Custom integrations', included: false }
        ],
        cta: {
          text: 'Start Free Trial',
          href: '/trial',
          variant: 'primary'
        }
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        description: 'For large organizations',
        price: 99,
        period: 'month',
        features: [
          { name: 'Unlimited everything', included: true },
          { name: 'Unlimited storage', included: true },
          { name: '24/7 phone support', included: true },
          { name: 'Full API access', included: true },
          { name: 'Advanced analytics', included: true },
          { name: 'Custom integrations', included: true }
        ],
        cta: {
          text: 'Contact Sales',
          href: '/contact',
          variant: 'primary'
        }
      }
    ],
    variant: 'cards',
    style: 'modern',
    theme: 'light',
    textAlign: 'center',
    maxWidth: 'lg',
    currency: '$',
    showBillingToggle: false,
    comparisonMode: 'all',
    animated: true,
    enableHover: true,
    spacing: {
      section: 'normal',
      plans: 'normal'
    },
    guarantee: {
      days: 30,
      text: '30-day money-back guarantee'
    },
    sectionId: 'pricing'
  },

  // Variants Configuration
  variants: pricingVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    features: true,
    animations: true,
    responsive: true,
    billing: true,
    enterprise: true,
    guarantee: true,
    analytics: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'pricing-tables', 'feature-comparison'],
  responsive: true,
  requiredProps: ['plans'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Choose Your Perfect Plan',
      subtitle: 'Transparent pricing that scales with your business',
      description: 'Join thousands of companies already growing with our platform. Start free, upgrade anytime.',
      plans: [
        {
          id: 'basic',
          name: 'Basic',
          description: 'Perfect for startups and small teams',
          price: 0,
          period: 'month',
          badge: 'Free Forever',
          features: [
            { name: 'Up to 3 team members', included: true, icon: 'check' },
            { name: '5 projects', included: true, icon: 'check' },
            { name: '10GB storage', included: true, icon: 'check' },
            { name: 'Email support', included: true, icon: 'check' },
            { name: 'API access', included: false, icon: 'x' },
            { name: 'Advanced analytics', included: false, icon: 'x' },
            { name: 'Priority support', included: false, icon: 'x' },
            { name: 'Custom integrations', included: false, icon: 'x' }
          ],
          cta: {
            text: 'Start Free',
            href: '/signup',
            variant: 'outline'
          }
        },
        {
          id: 'pro',
          name: 'Professional',
          description: 'Best for growing businesses',
          price: 29,
          originalPrice: 39,
          period: 'month',
          popular: true,
          features: [
            { name: 'Up to 15 team members', included: true, icon: 'check' },
            { name: 'Unlimited projects', included: true, icon: 'check' },
            { name: '100GB storage', included: true, icon: 'check' },
            { name: 'Priority email support', included: true, icon: 'check' },
            { name: 'Full API access', included: true, icon: 'check' },
            { name: 'Advanced analytics', included: true, icon: 'check' },
            { name: 'Chat support', included: 'partial', icon: 'info' },
            { name: 'Custom integrations', included: false, icon: 'x' }
          ],
          cta: {
            text: 'Start 14-Day Trial',
            href: '/trial',
            variant: 'primary'
          },
          additionalInfo: 'Most popular choice'
        },
        {
          id: 'enterprise',
          name: 'Enterprise',
          description: 'For large organizations with custom needs',
          price: 'Custom',
          period: '',
          features: [
            { name: 'Unlimited team members', included: true, icon: 'check' },
            { name: 'Unlimited projects', included: true, icon: 'check' },
            { name: 'Unlimited storage', included: true, icon: 'check' },
            { name: '24/7 phone & chat support', included: true, icon: 'check' },
            { name: 'Full API access', included: true, icon: 'check' },
            { name: 'Advanced analytics', included: true, icon: 'check' },
            { name: 'Dedicated account manager', included: true, icon: 'check' },
            { name: 'Custom integrations', included: true, icon: 'check' }
          ],
          cta: {
            text: 'Contact Sales',
            href: '/contact',
            variant: 'outline'
          },
          additionalInfo: 'Custom pricing available'
        }
      ],
      variant: 'cards',
      style: 'modern',
      theme: 'primary',
      textAlign: 'center',
      currency: '$',
      showBillingToggle: true,
      billingCycles: [
        { period: 'month', label: 'Monthly', default: true },
        { period: 'year', label: 'Yearly', discount: 20, discountText: 'Save 20%' }
      ],
      defaultBillingCycle: 'month',
      animated: true,
      enableHover: true,
      enterprise: {
        title: 'Need something custom?',
        description: 'Get in touch with our sales team for custom pricing and enterprise features.',
        cta: {
          text: 'Contact Sales Team',
          href: '/enterprise'
        }
      },
      guarantee: {
        days: 30,
        text: '30-day money-back guarantee'
      },
      spacing: {
        section: 'normal',
        plans: 'normal'
      }
    },
    containerClasses: 'bg-background',
    description: 'Modern pricing section with three-tier plans, billing toggle, and enterprise options'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['pricing', 'plans', 'subscription', 'billing', 'features', 'comparison', 'saas', 'professional']
};

export default pricingComponent;

// Export types for external use
export type { 
  PricingProps, 
  PricingPlan,
  PricingFeature,
  PricingVariant, 
  PricingStyle, 
  PricingTheme,
  BillingCycle
} from './types';
export { pricingVariants } from './variants';
export { pricingTemplate } from './template';