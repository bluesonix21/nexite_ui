/**
 * @component Pricing Tables
 * @description Professional pricing plans comparison tables
 * @category sections
 * @usage pricing, plans, subscription, comparison, tables
 * @style modern, minimal, bordered, shadowed, gradient, glassmorphic, neon, brutalist
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for interactions
 * @keywords pricing, plans, subscription, comparison, tables, cost, payment
 * @difficulty intermediate
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { pricingTablesTemplate } from './template';
import { PricingTablesProps } from './types';
import { pricingTablesVariants } from './variants';

export const pricingTablesComponent: NexiteComponent<PricingTablesProps> = {
  // Basic Information
  id: 'nx-sections-pricing-tables',
  label: 'Pricing Tables',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="4" width="18" height="16" rx="2"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
    <line x1="9" y1="4" x2="9" y2="20"/>
    <line x1="15" y1="4" x2="15" y2="20"/>
  </svg>`,
  description: 'Professional pricing plans comparison tables',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive pricing tables component for displaying subscription plans, product pricing, and service packages. Features multiple layouts including cards, comparison tables, featured plans, and horizontal layouts. Includes billing toggle, feature comparison, trust badges, testimonials, and interactive elements.',
    keywords: [
      // Primary keywords
      'pricing', 'plans', 'subscription', 'comparison', 'tables', 
      'cost', 'payment', 'billing', 'packages', 'tiers',
      
      // Feature keywords
      'pricing-cards', 'pricing-table', 'comparison-table', 'feature-comparison',
      'billing-toggle', 'monthly-yearly', 'discount-badge', 'popular-plan',
      'recommended', 'featured-plan', 'free-trial', 'guarantee',
      
      // Layout keywords
      'card-layout', 'table-layout', 'horizontal-cards', 'stacked-cards',
      'gradient-cards', 'minimal-pricing', 'comparison-grid', 'featured-center',
      
      // Business keywords
      'saas-pricing', 'software-pricing', 'service-plans', 'membership-tiers',
      'product-packages', 'enterprise-pricing', 'startup-pricing', 'team-plans',
      
      // Style keywords
      'modern-pricing', 'minimal-pricing', 'glassmorphic-pricing', 'neon-pricing',
      'gradient-pricing', 'shadowed-cards', 'bordered-tables', 'brutalist-pricing'
    ],
    
    useCases: [
      'pricing', 'plans', 'subscription', 'comparison', 'tables',
      'saas-pricing', 'software-plans', 'service-packages', 'membership-tiers',
      'product-pricing', 'cost-comparison', 'billing-options'
    ],
    
    styles: [
      'modern', 'minimal', 'bordered', 'shadowed', 'gradient',
      'glassmorphic', 'neon', 'brutalist'
    ],
    
    variants: [
      'cards', 'table', 'comparison', 'minimal', 'featured',
      'horizontal', 'stacked', 'gradient'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-cta',
      'nx-forms-contact'
    ],
    
    intents: [
      'Add pricing section',
      'Create pricing table',
      'Add subscription plans',
      'Create comparison table',
      'Add billing options',
      'Create pricing cards',
      'Add membership tiers',
      'Create service packages',
      'Add product pricing',
      'Create cost comparison',
      'Add payment plans',
      'Create pricing grid'
    ],
    
    industries: [
      'saas', 'software', 'technology', 'startup', 'agency',
      'consulting', 'education', 'healthcare', 'finance', 'e-commerce'
    ]
  },

  // Template & Rendering
  template: pricingTablesTemplate,
  
  // Default Props
  defaultProps: {
    plans: [
      {
        id: 'free',
        name: 'Free',
        description: 'Perfect for trying out our service',
        price: 0,
        currency: '$',
        period: 'month',
        features: [
          { text: 'Up to 3 users', included: true },
          { text: '20 projects', included: true },
          { text: 'Basic support', included: true },
          { text: '2GB storage', included: true },
          { text: 'Advanced analytics', included: false },
          { text: 'Custom domain', included: false },
          { text: 'Priority support', included: false }
        ],
        buttonText: 'Get Started',
        buttonUrl: '/signup'
      },
      {
        id: 'pro',
        name: 'Pro',
        description: 'Best for growing teams',
        price: 29,
        originalPrice: 39,
        currency: '$',
        period: 'month',
        isPopular: true,
        badge: {
          text: 'MOST POPULAR',
          color: ''
        },
        features: [
          { text: 'Up to 20 users', included: true },
          { text: 'Unlimited projects', included: true },
          { text: 'Priority support', included: true, highlight: true },
          { text: '100GB storage', included: true },
          { text: 'Advanced analytics', included: true, badge: 'new' },
          { text: 'Custom domain', included: true },
          { text: 'API access', included: true }
        ],
        buttonText: 'Start Free Trial',
        buttonUrl: '/signup?plan=pro',
        buttonVariant: 'primary'
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        description: 'For large organizations',
        price: 'Custom',
        currency: '',
        period: '',
        features: [
          { text: 'Unlimited users', included: true },
          { text: 'Unlimited projects', included: true },
          { text: 'Dedicated support', included: true, highlight: true },
          { text: 'Unlimited storage', included: true },
          { text: 'Advanced analytics', included: true },
          { text: 'Custom domain', included: true },
          { text: 'API access', included: true },
          { text: 'SLA guarantee', included: true, badge: 'pro' },
          { text: 'Custom integrations', included: true }
        ],
        buttonText: 'Contact Sales',
        buttonUrl: '/contact-sales',
        buttonVariant: 'outline'
      }
    ],
    layout: 'cards',
    style: 'modern',
    title: 'Choose Your Plan',
    subtitle: 'Pricing',
    description: 'Select the perfect plan for your needs. Always flexible to scale.',
    showBillingToggle: true,
    billingToggle: {
      monthly: {
        label: 'Monthly',
        discount: ''
      },
      yearly: {
        label: 'Yearly',
        discount: 'Save 20%'
      }
    },
    defaultBilling: 'monthly',
    showFeatureIcons: true,
    showGuarantee: true,
    guaranteeText: '30-day money-back guarantee',
    showTrustBadges: true,
    trustBadges: [
      { icon: '🔒', text: 'SSL Secured' },
      { icon: '✅', text: 'GDPR Compliant' },
      { icon: '⭐', text: '4.9/5 Rating' },
      { icon: '🛡️', text: 'SOC 2 Certified' }
    ],
    padding: 'lg',
    maxWidth: 'xl',
    gap: 'normal',
    hoverEffect: 'lift',
    enableAnimations: true
  },

  // Variants Configuration
  variants: pricingTablesVariants,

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
  requiredProps: ['plans'],

  // Preview Configuration
  preview: {
    demoProps: {
      plans: [
        {
          id: 'starter',
          name: 'Starter',
          description: 'For individuals and small teams',
          price: 19,
          currency: '$',
          period: 'month',
          periodLabel: 'per month',
          features: [
            { text: 'Up to 5 team members', included: true },
            { text: '50 projects', included: true },
            { text: 'Basic analytics', included: true },
            { text: '10GB storage', included: true },
            { text: 'Email support', included: true },
            { text: 'API access', included: false },
            { text: 'Custom branding', included: false },
            { text: 'Advanced security', included: false }
          ],
          buttonText: 'Start Free Trial',
          buttonUrl: '#'
        },
        {
          id: 'professional',
          name: 'Professional',
          description: 'For growing businesses',
          price: 49,
          originalPrice: 69,
          currency: '$',
          period: 'month',
          periodLabel: 'per month',
          isPopular: true,
          badge: {
            text: 'BEST VALUE'
          },
          features: [
            { text: 'Up to 50 team members', included: true },
            { text: 'Unlimited projects', included: true },
            { text: 'Advanced analytics', included: true, badge: 'hot' },
            { text: '500GB storage', included: true },
            { text: 'Priority email & chat support', included: true },
            { text: 'Full API access', included: true },
            { text: 'Custom branding', included: true },
            { text: 'Advanced security features', included: true },
            { text: 'Team collaboration tools', included: true, badge: 'new' }
          ],
          buttonText: 'Start Free Trial',
          buttonUrl: '#',
          buttonVariant: 'primary'
        },
        {
          id: 'business',
          name: 'Business',
          description: 'For large teams and enterprises',
          price: 149,
          currency: '$',
          period: 'month',
          periodLabel: 'per month',
          features: [
            { text: 'Unlimited team members', included: true },
            { text: 'Unlimited projects', included: true },
            { text: 'Custom analytics & reporting', included: true },
            { text: '2TB storage', included: true },
            { text: '24/7 phone & email support', included: true },
            { text: 'Full API access', included: true },
            { text: 'White-label branding', included: true },
            { text: 'Enterprise security & SSO', included: true },
            { text: 'Advanced team management', included: true },
            { text: 'Custom integrations', included: true, badge: 'pro' },
            { text: 'Dedicated account manager', included: true }
          ],
          buttonText: 'Contact Sales',
          buttonUrl: '#',
          buttonVariant: 'secondary'
        }
      ],
      layout: 'cards',
      style: 'shadowed',
      title: 'Simple, Transparent Pricing',
      subtitle: 'Choose Your Plan',
      description: 'No hidden fees. Change or cancel your plan anytime.',
      showBillingToggle: true,
      billingToggle: {
        monthly: {
          label: 'Monthly billing'
        },
        yearly: {
          label: 'Annual billing',
          discount: 'Save 25%'
        }
      },
      defaultBilling: 'yearly',
      showGuarantee: true,
      guaranteeText: '14-day free trial • No credit card required • Cancel anytime',
      showTrustBadges: true,
      trustBadges: [
        { icon: '🏆', text: 'Industry Leader' },
        { icon: '👥', text: '50K+ Users' },
        { icon: '🌍', text: 'Available Worldwide' },
        { icon: '⚡', text: '99.9% Uptime' }
      ],
      showTestimonial: true,
      testimonial: {
        text: 'This platform has transformed how our team collaborates. The pricing is transparent and the value is unmatched.',
        author: 'Sarah Johnson',
        role: 'CEO',
        company: 'TechCorp',
        avatar: 'https://i.pravatar.cc/150?img=1'
      },
      padding: 'xl',
      maxWidth: '2xl',
      gap: 'normal',
      hoverEffect: 'scale',
      enableAnimations: true,
      showFeatureIcons: true,
      columns: {
        mobile: 1,
        tablet: 2,
        desktop: 3
      }
    },
    containerClasses: '',
    description: 'Professional pricing tables with comparison features and interactive billing toggle'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['pricing', 'plans', 'subscription', 'comparison', 'tables', 'sections']
};

export default pricingTablesComponent;

// Export types for external use
export type { 
  PricingTablesProps, 
  PricingPlan,
  PricingFeature,
  PricingLayout,
  PricingStyle,
  BillingToggle
} from './types';
export { pricingTablesVariants } from './variants';
export { pricingTablesTemplate } from './template';