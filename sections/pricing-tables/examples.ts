/**
 * @fileoverview Pricing Tables example configurations
 * Ready-to-use pricing table examples for different use cases
 */

import { PricingTablesProps } from './types';

/**
 * SaaS startup pricing
 */
export const saasStartupExample: PricingTablesProps = {
  title: 'Start Building Today',
  subtitle: 'Simple Pricing',
  description: 'Choose the plan that fits your needs. Upgrade or downgrade anytime.',
  plans: [
    {
      id: 'hobby',
      name: 'Hobby',
      description: 'For side projects',
      price: 0,
      currency: '$',
      period: 'month',
      features: [
        { text: '1 user', included: true },
        { text: '3 projects', included: true },
        { text: 'Community support', included: true },
        { text: '1GB storage', included: true },
        { text: 'Basic integrations', included: true },
        { text: 'SSL certificate', included: false },
        { text: 'Custom domain', included: false },
        { text: 'Analytics', included: false }
      ],
      buttonText: 'Start Free',
      buttonUrl: '/signup'
    },
    {
      id: 'growth',
      name: 'Growth',
      description: 'For growing startups',
      price: 49,
      originalPrice: 69,
      currency: '$',
      period: 'month',
      isPopular: true,
      badge: {
        text: 'RECOMMENDED'
      },
      features: [
        { text: 'Up to 10 users', included: true },
        { text: 'Unlimited projects', included: true },
        { text: 'Priority support', included: true, highlight: true },
        { text: '50GB storage', included: true },
        { text: 'All integrations', included: true },
        { text: 'SSL certificate', included: true },
        { text: 'Custom domain', included: true },
        { text: 'Advanced analytics', included: true, badge: 'new' },
        { text: 'A/B testing', included: true },
        { text: 'API access', included: true }
      ],
      buttonText: 'Start 14-day Trial',
      buttonUrl: '/trial',
      buttonVariant: 'primary'
    },
    {
      id: 'scale',
      name: 'Scale',
      description: 'For established companies',
      price: 199,
      currency: '$',
      period: 'month',
      features: [
        { text: 'Unlimited users', included: true },
        { text: 'Unlimited projects', included: true },
        { text: 'Dedicated support', included: true, highlight: true },
        { text: '500GB storage', included: true },
        { text: 'All integrations', included: true },
        { text: 'Multiple SSL certificates', included: true },
        { text: 'Unlimited domains', included: true },
        { text: 'Custom analytics', included: true },
        { text: 'Advanced A/B testing', included: true },
        { text: 'Full API access', included: true },
        { text: 'White-label option', included: true, badge: 'pro' },
        { text: 'SLA guarantee', included: true }
      ],
      buttonText: 'Contact Sales',
      buttonUrl: '/enterprise'
    }
  ],
  layout: 'cards',
  style: 'gradient',
  showBillingToggle: true,
  billingToggle: {
    monthly: { label: 'Monthly' },
    yearly: { label: 'Yearly', discount: '2 months free' }
  },
  defaultBilling: 'yearly',
  hoverEffect: 'lift',
  showGuarantee: true,
  guaranteeText: 'No credit card required • Cancel anytime',
  gap: 'normal'
};

/**
 * Agency service pricing
 */
export const agencyPricingExample: PricingTablesProps = {
  title: 'Our Service Packages',
  subtitle: 'Transparent Pricing',
  description: 'All packages include consultation, revisions, and project management',
  plans: [
    {
      id: 'essential',
      name: 'Essential',
      description: 'Quick turnaround projects',
      price: 2500,
      currency: '$',
      period: 'one-time',
      periodLabel: 'per project',
      icon: '🚀',
      features: [
        { text: 'Up to 5 pages', included: true },
        { text: 'Responsive design', included: true },
        { text: '2 revision rounds', included: true },
        { text: 'Basic SEO', included: true },
        { text: '30-day delivery', included: true },
        { text: 'Custom animations', included: false },
        { text: 'E-commerce', included: false },
        { text: 'CMS integration', included: false }
      ],
      buttonText: 'Get Quote',
      buttonUrl: '/contact'
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Complete digital solutions',
      price: 7500,
      currency: '$',
      period: 'one-time',
      periodLabel: 'per project',
      icon: '💎',
      isPopular: true,
      features: [
        { text: 'Up to 20 pages', included: true },
        { text: 'Responsive design', included: true },
        { text: '5 revision rounds', included: true },
        { text: 'Advanced SEO', included: true },
        { text: '45-day delivery', included: true },
        { text: 'Custom animations', included: true, badge: 'hot' },
        { text: 'E-commerce ready', included: true },
        { text: 'CMS integration', included: true },
        { text: 'Performance optimization', included: true }
      ],
      buttonText: 'Schedule Call',
      buttonUrl: '/schedule',
      buttonVariant: 'primary'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Full-scale digital transformation',
      price: 'Custom',
      currency: '',
      icon: '🏢',
      features: [
        { text: 'Unlimited pages', included: true },
        { text: 'Custom design system', included: true },
        { text: 'Unlimited revisions', included: true },
        { text: 'Enterprise SEO', included: true },
        { text: 'Priority delivery', included: true },
        { text: 'Custom animations', included: true },
        { text: 'Advanced e-commerce', included: true },
        { text: 'Headless CMS', included: true },
        { text: 'Performance guarantee', included: true },
        { text: 'Dedicated team', included: true, highlight: true },
        { text: 'Ongoing support', included: true }
      ],
      buttonText: 'Contact Us',
      buttonUrl: '/enterprise-contact'
    }
  ],
  layout: 'featured',
  style: 'shadowed',
  showTrustBadges: true,
  trustBadges: [
    { icon: '🏆', text: 'Award Winning' },
    { icon: '⭐', text: '5.0 Client Rating' },
    { icon: '🎨', text: '500+ Projects' },
    { icon: '🤝', text: '10+ Years Experience' }
  ],
  padding: 'xl',
  maxWidth: 'xl'
};

/**
 * Membership/subscription tiers
 */
export const membershipExample: PricingTablesProps = {
  title: 'Join Our Community',
  subtitle: 'Membership Plans',
  description: 'Get exclusive access to premium content and features',
  plans: [
    {
      id: 'basic',
      name: 'Basic',
      description: 'Essential features',
      price: 9,
      currency: '$',
      period: 'month',
      features: [
        { text: 'Access to basic content', included: true },
        { text: 'Community forum', included: true },
        { text: 'Monthly newsletter', included: true },
        { text: 'Mobile app access', included: true },
        { text: 'Live events', included: false },
        { text: 'Downloadable resources', included: false }
      ],
      buttonText: 'Join Basic'
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'Most popular choice',
      price: 29,
      currency: '$',
      period: 'month',
      isPopular: true,
      features: [
        { text: 'All basic features', included: true },
        { text: 'Premium content library', included: true },
        { text: 'Weekly workshops', included: true },
        { text: 'Priority support', included: true },
        { text: 'Live virtual events', included: true, badge: 'new' },
        { text: 'Downloadable resources', included: true }
      ],
      buttonText: 'Go Premium',
      buttonVariant: 'primary'
    },
    {
      id: 'vip',
      name: 'VIP',
      description: 'Exclusive access',
      price: 99,
      currency: '$',
      period: 'month',
      badge: {
        text: 'LIMITED',
        color: '#FFD700'
      },
      features: [
        { text: 'Everything in Premium', included: true },
        { text: '1-on-1 mentoring', included: true, highlight: true },
        { text: 'VIP events access', included: true },
        { text: 'Custom content requests', included: true },
        { text: 'Early access to features', included: true },
        { text: 'Lifetime recordings', included: true }
      ],
      buttonText: 'Become VIP'
    }
  ],
  layout: 'cards',
  style: 'glassmorphic',
  showBillingToggle: true,
  billingToggle: {
    monthly: { label: 'Monthly' },
    yearly: { label: 'Annual', discount: 'Save 15%' }
  },
  enableAnimations: true,
  hoverEffect: 'scale'
};

/**
 * E-commerce product tiers
 */
export const ecommercePricingExample: PricingTablesProps = {
  title: 'Choose Your Package',
  plans: [
    {
      id: 'starter',
      name: 'Starter Kit',
      price: 49,
      currency: '$',
      features: [
        { text: '10 products', included: true },
        { text: 'Basic tools', included: true },
        { text: 'Email support', included: true },
        { text: 'Tutorial videos', included: true },
        { text: 'Premium materials', included: false }
      ],
      buttonText: 'Add to Cart'
    },
    {
      id: 'pro',
      name: 'Professional Set',
      price: 149,
      originalPrice: 199,
      currency: '$',
      isPopular: true,
      badge: { text: 'BEST SELLER' },
      features: [
        { text: '50 products', included: true },
        { text: 'Professional tools', included: true },
        { text: 'Priority support', included: true },
        { text: 'All video courses', included: true },
        { text: 'Premium materials', included: true }
      ],
      buttonText: 'Add to Cart',
      buttonVariant: 'primary'
    },
    {
      id: 'master',
      name: 'Master Collection',
      price: 299,
      currency: '$',
      features: [
        { text: 'Unlimited products', included: true },
        { text: 'All tools included', included: true },
        { text: 'VIP support', included: true },
        { text: 'Exclusive content', included: true },
        { text: 'Premium materials', included: true },
        { text: 'Free shipping', included: true, badge: 'hot' }
      ],
      buttonText: 'Add to Cart'
    }
  ],
  layout: 'minimal',
  style: 'minimal',
  showGuarantee: true,
  guaranteeText: '60-day money-back guarantee • Free shipping on orders over $100'
};

/**
 * Comparison table style
 */
export const comparisonTableExample: PricingTablesProps = {
  title: 'Compare Plans',
  description: 'Find the perfect plan for your business needs',
  plans: [
    {
      id: 'basic',
      name: 'Basic',
      price: 19,
      currency: '$',
      period: 'month',
      features: [
        { text: 'Users', included: true },
        { text: 'Projects', included: true },
        { text: 'Storage', included: true },
        { text: 'Support', included: true },
        { text: 'API Access', included: false },
        { text: 'Analytics', included: false },
        { text: 'White Label', included: false }
      ]
    },
    {
      id: 'pro',
      name: 'Professional',
      price: 79,
      currency: '$',
      period: 'month',
      isPopular: true,
      features: [
        { text: 'Users', included: true },
        { text: 'Projects', included: true },
        { text: 'Storage', included: true },
        { text: 'Support', included: true },
        { text: 'API Access', included: true },
        { text: 'Analytics', included: true },
        { text: 'White Label', included: false }
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 299,
      currency: '$',
      period: 'month',
      features: [
        { text: 'Users', included: true },
        { text: 'Projects', included: true },
        { text: 'Storage', included: true },
        { text: 'Support', included: true },
        { text: 'API Access', included: true },
        { text: 'Analytics', included: true },
        { text: 'White Label', included: true }
      ]
    }
  ],
  layout: 'comparison',
  style: 'bordered',
  showComparison: true,
  featureCategories: [
    {
      name: 'Core Features',
      features: ['Users', 'Projects', 'Storage', 'Support']
    },
    {
      name: 'Advanced Features',
      features: ['API Access', 'Analytics', 'White Label']
    }
  ]
};

/**
 * Horizontal layout example
 */
export const horizontalPricingExample: PricingTablesProps = {
  title: 'Flexible Plans for Every Team',
  plans: [
    {
      id: 'team',
      name: 'Team',
      description: 'Perfect for small teams',
      price: 25,
      currency: '$',
      period: 'month',
      periodLabel: 'per user/month',
      features: [
        { text: 'Collaborative workspace', included: true },
        { text: 'Unlimited projects', included: true },
        { text: 'Team chat', included: true },
        { text: 'File sharing', included: true },
        { text: 'Basic reporting', included: true }
      ],
      buttonText: 'Start Team Trial'
    },
    {
      id: 'business',
      name: 'Business',
      description: 'For growing organizations',
      price: 45,
      currency: '$',
      period: 'month',
      periodLabel: 'per user/month',
      isPopular: true,
      features: [
        { text: 'Everything in Team', included: true },
        { text: 'Advanced permissions', included: true },
        { text: 'Custom workflows', included: true },
        { text: 'Advanced analytics', included: true },
        { text: 'Priority support', included: true },
        { text: 'SSO integration', included: true }
      ],
      buttonText: 'Start Business Trial',
      buttonVariant: 'primary'
    }
  ],
  layout: 'horizontal',
  style: 'modern',
  maxWidth: 'lg'
};

/**
 * All examples export
 */
export const pricingTablesExamples = {
  saasStartup: saasStartupExample,
  agency: agencyPricingExample,
  membership: membershipExample,
  ecommerce: ecommercePricingExample,
  comparison: comparisonTableExample,
  horizontal: horizontalPricingExample
};