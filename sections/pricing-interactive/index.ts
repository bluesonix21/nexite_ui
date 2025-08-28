/**
 * @component Interactive Pricing Tables
 * @description Modern pricing tables with billing toggle, comparison views, and rich animations
 * @category sections
 * @usage pricing, plans, subscription, saas, membership, packages, tiers
 * @style glass, gradient, neumorphic, minimal, solid, modern
 * @responsive mobile-first design, adaptive layouts, touch-friendly controls
 * @dependencies tailwindcss, animations, comparison-table, billing-toggle
 * @keywords pricing, plans, subscription, toggle, comparison, billing, tiers
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { pricingInteractiveTemplate } from './template';
import { PricingInteractiveProps } from './types';
import { pricingInteractiveVariants } from './variants';

export const pricingInteractiveComponent: NexiteComponent<PricingInteractiveProps> = {
  // Basic Information
  id: 'nx-sections-pricing-interactive',
  label: 'Interactive Pricing Tables',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="4" rx="2" ry="2"/>
    <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7"/>
    <path d="M8 12h8"/>
    <path d="M8 16h4"/>
  </svg>`,
  description: 'Modern pricing tables with interactive features',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive pricing table component with multiple layouts (cards, comparison, slider, stacked, minimal), billing toggle (monthly/yearly), feature comparison tables, glassmorphism and gradient styles, pricing animations with counter effects, testimonials and FAQ sections, guarantee badges, and responsive design. Perfect for SaaS, subscriptions, and membership sites.',
    
    keywords: [
      // Primary keywords
      'pricing', 'plans', 'subscription', 'billing', 'tiers',
      'packages', 'membership', 'saas', 'toggle', 'comparison',
      
      // Layout keywords
      'cards', 'table', 'comparison-table', 'slider', 'carousel',
      'stacked', 'minimal', 'grid', 'responsive',
      
      // Feature keywords
      'monthly-yearly', 'billing-toggle', 'feature-list', 'comparison',
      'testimonial', 'faq', 'guarantee', 'trial', 'discount',
      
      // Style keywords
      'glass', 'glassmorphism', 'gradient', 'neumorphic', 'minimal',
      'modern', 'animated', 'interactive', 'hover-effects',
      
      // Business keywords
      'subscription-plans', 'pricing-tiers', 'membership-levels',
      'product-pricing', 'service-packages', 'enterprise-pricing'
    ],
    
    useCases: [
      'pricing', 'plans', 'subscription', 'saas', 'membership',
      'packages', 'tiers', 'billing', 'comparison', 'products',
      'services', 'courses', 'software', 'apps'
    ],
    
    styles: [
      'glass', 'gradient', 'neumorphic', 'minimal', 'solid',
      'modern', 'animated', 'interactive', 'professional'
    ],
    
    variants: [
      'cards', 'comparison', 'slider', 'stacked', 'minimal',
      'glass', 'gradient', 'neumorphic', 'with-toggle', 'with-faq'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-pricing',
      'nx-sections-features',
      'nx-sections-faq'
    ],
    
    intents: [
      'I need pricing tables with toggle',
      'Create subscription pricing',
      'Add pricing comparison table',
      'Build SaaS pricing cards',
      'Make membership pricing',
      'Show product pricing',
      'Display service packages',
      'Create billing plans',
      'Add monthly yearly toggle',
      'Build pricing with features',
      'Show price comparison',
      'Add interactive pricing'
    ],
    
    industries: [
      'saas', 'software', 'technology', 'subscription', 'media',
      'education', 'fitness', 'consulting', 'agency', 'ecommerce',
      'finance', 'healthcare', 'professional-services'
    ]
  },

  // Template & Rendering
  template: pricingInteractiveTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Choose Your Plan',
    subtitle: 'Select the perfect plan for your needs',
    layout: {
      type: 'cards',
      columns: { mobile: 1, tablet: 2, desktop: 3 },
      gap: 'lg'
    },
    cardStyle: {
      variant: 'solid',
      radius: 'lg',
      shadow: 'lg',
      border: 'solid',
      hoverEffect: 'lift'
    },
    animation: {
      enabled: true,
      type: 'fade',
      stagger: 100,
      hover: true
    },
    theme: 'light',
    currencyPosition: 'before',
    showFeatures: true,
    featuresStyle: 'list',
    plans: [
      {
        id: 'basic',
        name: 'Basic',
        description: 'Essential features for individuals',
        price: 9,
        currency: 'USD',
        period: 'monthly',
        features: [
          '1 user account',
          '10 GB storage',
          'Basic support',
          'Mobile app access'
        ],
        ctaText: 'Start Free Trial',
        ctaStyle: 'outline'
      },
      {
        id: 'pro',
        name: 'Professional',
        description: 'Advanced features for professionals',
        badge: 'Popular',
        price: 29,
        currency: 'USD',
        period: 'monthly',
        featured: true,
        features: [
          '5 user accounts',
          '100 GB storage',
          'Priority support',
          'Advanced features',
          'API access',
          'Custom integrations'
        ],
        ctaText: 'Start Free Trial',
        ctaStyle: 'primary'
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        description: 'Custom solutions for organizations',
        price: 'Custom',
        period: 'monthly',
        features: [
          'Unlimited users',
          'Unlimited storage',
          'Dedicated support',
          'All features',
          'Custom development',
          'SLA guarantee'
        ],
        ctaText: 'Contact Sales',
        ctaStyle: 'gradient'
      }
    ]
  },

  // Variants Configuration
  variants: pricingInteractiveVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    pricing: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['plans'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: '💎 Premium Plans',
      subtitle: 'Unlock your full potential with our flexible pricing',
      tagline: 'Pricing',
      layout: {
        type: 'cards',
        columns: { mobile: 1, tablet: 2, desktop: 3 },
        gap: 'xl'
      },
      cardStyle: {
        variant: 'glass',
        radius: 'xl',
        shadow: 'xl',
        border: 'gradient',
        hoverEffect: 'lift',
        glassIntensity: 'medium'
      },
      billingToggle: {
        enabled: true,
        options: [
          { id: 'monthly', label: 'Monthly', default: true },
          { id: 'yearly', label: 'Yearly', discount: 'Save 20%' }
        ],
        style: 'switch',
        showSavings: true
      },
      animation: {
        enabled: true,
        type: 'fade',
        stagger: 150,
        hover: true,
        counter: true,
        tilt: true
      },
      theme: 'gradient',
      backgroundPattern: 'dots',
      showGuarantee: true,
      guaranteeText: '30-day money-back guarantee',
      plans: [
        {
          id: 'starter',
          name: 'Starter',
          description: 'Perfect to get started',
          price: 19,
          currency: 'USD',
          period: 'monthly',
          gradient: ['#4facfe', '#00f2fe'],
          features: [
            'Up to 10 projects',
            '10 GB storage',
            'Basic analytics',
            'Community support',
            'Mobile app'
          ],
          ctaText: 'Start Free',
          ctaStyle: 'outline'
        },
        {
          id: 'growth',
          name: 'Growth',
          description: 'For growing businesses',
          badge: 'Most Popular',
          badgeColor: 'popular',
          price: 49,
          originalPrice: 59,
          currency: 'USD',
          period: 'monthly',
          savings: 'Save $10/month',
          featured: true,
          gradient: ['#667eea', '#764ba2'],
          features: [
            'Unlimited projects',
            '100 GB storage',
            'Advanced analytics',
            'Priority support',
            'API access',
            'Team collaboration',
            'Custom domains',
            'Advanced security'
          ],
          ctaText: 'Start Free Trial',
          ctaStyle: 'primary'
        },
        {
          id: 'scale',
          name: 'Scale',
          description: 'Enterprise solutions',
          price: 149,
          currency: 'USD',
          period: 'monthly',
          gradient: ['#f093fb', '#f5576c'],
          features: [
            'Everything in Growth',
            'Unlimited storage',
            'White-label options',
            'Dedicated support',
            'Custom integrations',
            'SLA guarantee',
            'Training included',
            'Priority features'
          ],
          ctaText: 'Contact Sales',
          ctaStyle: 'gradient'
        }
      ]
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50',
    description: 'Interactive pricing tables with glassmorphism effects and billing toggle'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['pricing', 'plans', 'subscription', 'billing', 'interactive', 'comparison', 'modern']
};

export default pricingInteractiveComponent;

// Export types for external use
export type { 
  PricingInteractiveProps, 
  PricingPlan, 
  PricingFeature,
  BillingToggle,
  ComparisonTable,
  PricingAnimation,
  PricingLayout,
  PricingCardStyle
} from './types';
export { pricingInteractiveVariants } from './variants';
export { pricingInteractiveTemplate } from './template';