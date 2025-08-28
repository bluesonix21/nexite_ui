/**
 * @component Feature Comparison
 * @description Interactive feature comparison tables and grids
 * @category interactive
 * @usage comparison, features, pricing, plans, products
 * @style modern, minimal, bordered, shadowed, filled, striped, gradient, glassmorphic
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for interactions
 * @keywords feature-comparison, comparison-table, pricing-table, product-comparison
 * @difficulty intermediate
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { featureComparisonTemplate } from './template';
import { FeatureComparisonProps } from './types';
import { featureComparisonVariants } from './variants';

export const featureComparisonComponent: NexiteComponent<FeatureComparisonProps> = {
  // Basic Information
  id: 'nx-interactive-feature-comparison',
  label: 'Feature Comparison',
  category: 'interactive',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="18" x="3" y="3" rx="2"/>
    <path d="M9 8h6"/>
    <path d="M9 12h6"/>
    <path d="M9 16h6"/>
  </svg>`,
  description: 'Interactive feature comparison tables and grids',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive feature comparison component for displaying product, service, or plan comparisons. Features multiple layouts including table, cards, accordion, tabs, sidebar, modal, split screen, and grid. Supports various data types, filtering, search, tooltips, highlighting differences, plan selection, and interactive features. Perfect for pricing pages, product comparisons, service tiers, subscription plans, and feature matrices.',
    keywords: [
      // Primary keywords
      'feature-comparison', 'comparison-table', 'product-comparison', 'pricing-comparison',
      'plan-comparison', 'service-comparison', 'feature-matrix', 'comparison-chart',
      
      // Specific comparison types
      'pricing-table', 'subscription-plans', 'service-tiers', 'product-features',
      'plan-features', 'feature-grid', 'comparison-grid', 'feature-list',
      
      // Interactive features
      'interactive-comparison', 'filterable-comparison', 'searchable-features',
      'comparison-filters', 'feature-search', 'plan-selector', 'feature-highlighter',
      
      // Layout variations
      'table-comparison', 'card-comparison', 'side-by-side', 'split-comparison',
      'accordion-comparison', 'tabbed-comparison', 'grid-comparison', 'modal-comparison',
      
      // Feature types
      'boolean-features', 'numeric-features', 'text-features', 'unlimited-features',
      'feature-icons', 'feature-tooltips', 'feature-descriptions', 'feature-categories',
      
      // Plan features
      'plan-pricing', 'plan-badges', 'popular-plan', 'recommended-plan',
      'plan-details', 'cta-buttons', 'plan-highlights', 'plan-colors',
      
      // Data visualization
      'feature-matrix', 'comparison-matrix', 'feature-availability', 'plan-benefits',
      'feature-support', 'capability-matrix', 'service-levels', 'tier-comparison',
      
      // User interactions
      'plan-selection', 'feature-filtering', 'difference-highlighting', 'tooltip-help',
      'compare-plans', 'select-features', 'filter-features', 'search-features',
      
      // Business use cases
      'saas-pricing', 'subscription-tiers', 'software-plans', 'hosting-plans',
      'service-packages', 'membership-levels', 'product-editions', 'license-tiers',
      
      // Design patterns
      'responsive-comparison', 'mobile-comparison', 'sticky-headers', 'scrollable-table',
      'highlight-differences', 'visual-comparison', 'clean-comparison', 'modern-comparison'
    ],
    
    useCases: [
      'pricing-page', 'product-comparison', 'service-tiers', 'subscription-plans',
      'feature-matrix', 'plan-comparison', 'software-editions', 'membership-levels',
      'hosting-plans', 'saas-pricing', 'product-features', 'service-comparison'
    ],
    
    styles: [
      'modern', 'minimal', 'bordered', 'shadowed', 'filled',
      'striped', 'gradient', 'glassmorphic'
    ],
    
    variants: [
      'table', 'cards', 'accordion', 'tabs', 'sidebar',
      'modal', 'split', 'grid'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-pricing-tables',
      'nx-interactive-data-table'
    ],
    
    intents: [
      'Add feature comparison',
      'Create comparison table',
      'Add pricing comparison',
      'Create plan comparison',
      'Add product comparison',
      'Create feature matrix',
      'Add subscription tiers',
      'Create service comparison',
      'Add plan selector',
      'Create feature grid',
      'Add comparison chart',
      'Create tier comparison'
    ],
    
    industries: [
      'saas', 'software', 'hosting', 'cloud-services', 'subscription',
      'e-commerce', 'finance', 'healthcare', 'education', 'enterprise'
    ]
  },

  // Template & Rendering
  template: featureComparisonTemplate,
  
  // Default Props
  defaultProps: {
    features: [
      {
        id: 'users',
        name: 'Users',
        description: 'Number of team members that can access the platform',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
        </svg>`,
        category: 'Access',
        importance: 'high'
      },
      {
        id: 'storage',
        name: 'Storage',
        description: 'Amount of file storage space included',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-9 0a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2"/>
        </svg>`,
        category: 'Resources',
        importance: 'medium'
      },
      {
        id: 'support',
        name: 'Support',
        description: 'Level of customer support provided',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
        </svg>`,
        category: 'Support',
        importance: 'high'
      },
      {
        id: 'api',
        name: 'API Access',
        description: 'Access to REST API for integrations',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>`,
        category: 'Features',
        importance: 'medium'
      },
      {
        id: 'analytics',
        name: 'Analytics',
        description: 'Advanced reporting and analytics dashboard',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
        </svg>`,
        category: 'Features',
        importance: 'medium'
      },
      {
        id: 'customization',
        name: 'Customization',
        description: 'Ability to customize branding and interface',
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"/>
        </svg>`,
        category: 'Features',
        importance: 'low'
      }
    ],
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        description: 'Perfect for individuals and small teams',
        price: {
          amount: 9,
          currency: '$',
          period: 'month'
        },
        features: {
          users: '5',
          storage: '10 GB',
          support: 'Email',
          api: false,
          analytics: false,
          customization: false
        },
        cta: {
          text: 'Get Started',
          style: 'secondary'
        },
        color: 'gray'
      },
      {
        id: 'professional',
        name: 'Professional',
        description: 'Ideal for growing businesses',
        price: {
          amount: 29,
          currency: '$',
          period: 'month',
          originalAmount: 39
        },
        features: {
          users: '25',
          storage: '100 GB',
          support: 'Priority Email',
          api: true,
          analytics: true,
          customization: false
        },
        popular: true,
        badge: 'Most Popular',
        cta: {
          text: 'Start Free Trial',
          style: 'primary'
        },
        color: 'blue'
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        description: 'Advanced features for large organizations',
        price: {
          amount: 99,
          currency: '$',
          period: 'month'
        },
        features: {
          users: 'Unlimited',
          storage: '1 TB',
          support: '24/7 Phone & Email',
          api: true,
          analytics: true,
          customization: true
        },
        cta: {
          text: 'Contact Sales',
          style: 'primary'
        },
        color: 'purple',
        details: [
          'Dedicated account manager',
          'Custom integrations',
          'SLA guarantee',
          'Advanced security features'
        ]
      }
    ],
    layout: 'table',
    style: 'modern',
    size: 'md',
    title: 'Choose Your Plan',
    description: 'Select the perfect plan for your needs. Upgrade or downgrade at any time.',
    enableFiltering: true,
    enableSearch: true,
    showDescriptions: true,
    showTooltips: true,
    showIcons: true,
    showPrices: true,
    showBadges: true,
    showCTA: true,
    enableAnimations: true,
    stickyHeaders: true,
    padding: 'lg',
    maxWidth: 'xl'
  },

  // Variants Configuration
  variants: featureComparisonVariants,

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
  requiredProps: ['features', 'plans'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'SaaS Platform Comparison',
      subtitle: 'Pricing Plans',
      description: 'Compare our plans and find the perfect fit for your business needs. All plans include a 14-day free trial.',
      features: [
        {
          id: 'monthly-requests',
          name: 'Monthly Requests',
          description: 'Number of API requests per month',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
          </svg>`,
          category: 'Usage',
          importance: 'high',
          tooltip: 'Monthly API request limit. Unused requests don\'t roll over.'
        },
        {
          id: 'team-members',
          name: 'Team Members',
          description: 'Number of team members with access',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>`,
          category: 'Access',
          importance: 'high',
          tooltip: 'Number of team members who can access the platform.'
        },
        {
          id: 'data-retention',
          name: 'Data Retention',
          description: 'How long your data is stored',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/>
          </svg>`,
          category: 'Storage',
          importance: 'medium',
          tooltip: 'How long we keep your historical data and analytics.'
        },
        {
          id: 'support-channels',
          name: 'Support Channels',
          description: 'Available support options',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
          </svg>`,
          category: 'Support',
          importance: 'high',
          tooltip: 'Different ways to get help and support from our team.'
        },
        {
          id: 'webhooks',
          name: 'Webhooks',
          description: 'Real-time event notifications',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM4.828 7l2.828 2.828L9.172 8.414 6.343 5.586A2 2 0 004.828 7zM14.828 14l2.828 2.828-1.414 1.414L13.414 15.414a2 2 0 011.414-1.414z"/>
          </svg>`,
          category: 'Integration',
          importance: 'medium',
          tooltip: 'Receive real-time notifications when events occur in your account.'
        },
        {
          id: 'custom-domains',
          name: 'Custom Domains',
          description: 'Use your own domain for branding',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"/>
          </svg>`,
          category: 'Branding',
          importance: 'low',
          tooltip: 'Use your own domain name for a fully branded experience.'
        },
        {
          id: 'sso',
          name: 'Single Sign-On',
          description: 'Enterprise authentication',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>`,
          category: 'Security',
          importance: 'medium',
          tooltip: 'Integrate with your company\'s authentication system.'
        },
        {
          id: 'white-label',
          name: 'White Label',
          description: 'Remove all branding',
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"/>
          </svg>`,
          category: 'Branding',
          importance: 'low',
          tooltip: 'Complete white-label solution with no visible branding.'
        }
      ],
      plans: [
        {
          id: 'hobby',
          name: 'Hobby',
          description: 'Perfect for personal projects',
          price: {
            amount: 0,
            currency: '$',
            period: 'month'
          },
          features: {
            'monthly-requests': '1,000',
            'team-members': '1',
            'data-retention': '7 days',
            'support-channels': 'Community',
            'webhooks': false,
            'custom-domains': false,
            'sso': false,
            'white-label': false
          },
          cta: {
            text: 'Get Started Free',
            style: 'secondary'
          },
          color: 'gray',
          details: [
            'Community support',
            'Basic documentation',
            '99% uptime SLA'
          ]
        },
        {
          id: 'pro',
          name: 'Professional',
          description: 'Great for growing businesses',
          price: {
            amount: 49,
            currency: '$',
            period: 'month',
            originalAmount: 69
          },
          features: {
            'monthly-requests': '50,000',
            'team-members': '5',
            'data-retention': '90 days',
            'support-channels': 'Email + Chat',
            'webhooks': true,
            'custom-domains': '3',
            'sso': false,
            'white-label': false
          },
          popular: true,
          badge: 'Most Popular',
          cta: {
            text: 'Start 14-Day Trial',
            style: 'primary'
          },
          color: 'blue',
          details: [
            'Priority email support',
            'Advanced analytics',
            '99.9% uptime SLA',
            'Custom integrations'
          ]
        },
        {
          id: 'business',
          name: 'Business',
          description: 'Advanced features for teams',
          price: {
            amount: 149,
            currency: '$',
            period: 'month'
          },
          features: {
            'monthly-requests': '500,000',
            'team-members': '25',
            'data-retention': '1 year',
            'support-channels': 'Phone + Email + Chat',
            'webhooks': true,
            'custom-domains': 'Unlimited',
            'sso': true,
            'white-label': false
          },
          cta: {
            text: 'Start Free Trial',
            style: 'primary'
          },
          color: 'purple',
          details: [
            'Phone & email support',
            'Custom onboarding',
            '99.95% uptime SLA',
            'Advanced security',
            'Priority feature requests'
          ]
        },
        {
          id: 'enterprise',
          name: 'Enterprise',
          description: 'Custom solutions for large organizations',
          price: {
            amount: 'Custom',
            currency: '',
            period: ''
          },
          features: {
            'monthly-requests': 'Unlimited',
            'team-members': 'Unlimited',
            'data-retention': 'Unlimited',
            'support-channels': 'Dedicated Manager',
            'webhooks': true,
            'custom-domains': 'Unlimited',
            'sso': true,
            'white-label': true
          },
          cta: {
            text: 'Contact Sales',
            style: 'primary'
          },
          color: 'green',
          details: [
            'Dedicated account manager',
            'Custom SLA',
            'On-premise deployment',
            'Custom integrations',
            'Training & consulting',
            '24/7 priority support'
          ]
        }
      ],
      layout: 'table',
      style: 'shadowed',
      size: 'lg',
      enableFiltering: true,
      enableSearch: true,
      enableComparison: true,
      maxComparisons: 3,
      showOnlyDifferences: true,
      highlightDifferences: true,
      showDescriptions: true,
      showTooltips: true,
      showIcons: true,
      showPrices: true,
      showBadges: true,
      showDetails: true,
      showCTA: true,
      stickyHeaders: true,
      enableAnimations: true,
      filters: [
        {
          type: 'category',
          key: 'category',
          label: 'Category',
          options: [
            { value: 'Usage', label: 'Usage & Limits' },
            { value: 'Access', label: 'Access & Users' },
            { value: 'Storage', label: 'Storage & Data' },
            { value: 'Support', label: 'Support & Help' },
            { value: 'Integration', label: 'Integration' },
            { value: 'Branding', label: 'Branding' },
            { value: 'Security', label: 'Security' }
          ]
        },
        {
          type: 'importance',
          key: 'importance',
          label: 'Importance',
          options: [
            { value: 'high', label: 'High Priority' },
            { value: 'medium', label: 'Medium Priority' },
            { value: 'low', label: 'Low Priority' }
          ]
        }
      ],
      padding: 'xl',
      maxWidth: '2xl'
    },
    containerClasses: '',
    description: 'Interactive feature comparison table with filtering, search, and plan selection'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['comparison', 'features', 'pricing', 'plans', 'table', 'interactive', 'filtering']
};

export default featureComparisonComponent;

// Export types for external use
export type { 
  FeatureComparisonProps, 
  Feature,
  ComparisonPlan,
  FeatureValue,
  ComparisonLayout,
  ComparisonStyle,
  ComparisonSize,
  ComparisonFilter
} from './types';
export { featureComparisonVariants } from './variants';
export { featureComparisonTemplate } from './template';