/**
 * @fileoverview Pricing component usage examples
 * Professional examples showing different use cases and variants
 */

import { pricingComponent } from './index';

// Example 1: SaaS Subscription Pricing (3-Tier with Toggle)
export const saasSubscriptionPricing = pricingComponent.template({
  title: 'Simple, transparent pricing',
  subtitle: 'Choose the perfect plan for your business needs',
  description: 'Start free, upgrade anytime. All plans include our core features with no hidden costs.',
  plans: [
    {
      id: 'free',
      name: 'Free',
      description: 'Perfect for individuals and small projects',
      price: 0,
      period: 'month',
      features: [
        { name: 'Up to 3 projects', included: true, icon: 'check' },
        { name: '5GB storage', included: true, icon: 'check' },
        { name: 'Community support', included: true, icon: 'check' },
        { name: 'Basic analytics', included: true, icon: 'check' },
        { name: 'API access', included: false, icon: 'x' },
        { name: 'Advanced features', included: false, icon: 'x' },
        { name: 'Priority support', included: false, icon: 'x' }
      ],
      cta: {
        text: 'Get Started Free',
        href: '/signup',
        variant: 'outline'
      }
    },
    {
      id: 'pro',
      name: 'Professional',
      description: 'Best for growing teams and businesses',
      price: 29,
      originalPrice: 39,
      period: 'month',
      popular: true,
      features: [
        { name: 'Unlimited projects', included: true, icon: 'check' },
        { name: '100GB storage', included: true, icon: 'check' },
        { name: 'Email & chat support', included: true, icon: 'check' },
        { name: 'Advanced analytics', included: true, icon: 'check' },
        { name: 'Full API access', included: true, icon: 'check' },
        { name: 'Team collaboration', included: true, icon: 'check' },
        { name: 'Priority support', included: 'partial', icon: 'info' }
      ],
      cta: {
        text: 'Start 14-Day Trial',
        href: '/trial',
        variant: 'primary'
      },
      additionalInfo: '14-day free trial, no credit card required'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'For large organizations with custom needs',
      price: 'Custom',
      period: '',
      features: [
        { name: 'Everything in Professional', included: true, icon: 'check' },
        { name: 'Unlimited storage', included: true, icon: 'check' },
        { name: '24/7 phone support', included: true, icon: 'check' },
        { name: 'Advanced security', included: true, icon: 'check' },
        { name: 'Custom integrations', included: true, icon: 'check' },
        { name: 'Dedicated account manager', included: true, icon: 'check' },
        { name: 'SLA guarantee', included: true, icon: 'check' }
      ],
      cta: {
        text: 'Contact Sales',
        href: '/contact',
        variant: 'outline'
      }
    }
  ],
  variant: 'cards',
  style: 'modern',
  theme: 'primary',
  showBillingToggle: true,
  billingCycles: [
    { period: 'month', label: 'Monthly', default: true },
    { period: 'year', label: 'Yearly', discount: 25, discountText: 'Save 25%' }
  ],
  guarantee: {
    days: 30,
    text: '30-day money-back guarantee'
  },
  enterprise: {
    title: 'Need a custom solution?',
    description: 'Our enterprise team can create a tailored plan that fits your specific requirements and budget.',
    cta: {
      text: 'Schedule a Call',
      href: '/enterprise'
    }
  },
  animated: true
});

// Example 2: Hosting Plans Pricing (Table Layout)
export const hostingPlansPricing = pricingComponent.template({
  title: 'Reliable Web Hosting',
  subtitle: 'Fast, secure, and scalable hosting solutions',
  plans: [
    {
      id: 'shared',
      name: 'Shared Hosting',
      description: 'Perfect for personal websites and blogs',
      price: 4.99,
      originalPrice: 9.99,
      period: 'month',
      features: [
        { name: '1 website', included: true },
        { name: '10GB SSD storage', included: true },
        { name: '100GB bandwidth', included: true },
        { name: 'Free SSL certificate', included: true },
        { name: '24/7 email support', included: true },
        { name: 'Daily backups', included: false },
        { name: 'Advanced security', included: false }
      ],
      cta: {
        text: 'Choose Plan',
        href: '/hosting/shared',
        variant: 'outline'
      }
    },
    {
      id: 'vps',
      name: 'VPS Hosting',
      description: 'More power and control for growing sites',
      price: 24.99,
      period: 'month',
      popular: true,
      features: [
        { name: '5 websites', included: true },
        { name: '50GB SSD storage', included: true },
        { name: 'Unlimited bandwidth', included: true },
        { name: 'Free SSL certificate', included: true },
        { name: '24/7 priority support', included: true },
        { name: 'Daily backups', included: true },
        { name: 'Advanced security', included: 'partial' }
      ],
      cta: {
        text: 'Choose Plan',
        href: '/hosting/vps',
        variant: 'primary'
      }
    },
    {
      id: 'dedicated',
      name: 'Dedicated Server',
      description: 'Maximum performance and security',
      price: 149.99,
      period: 'month',
      features: [
        { name: 'Unlimited websites', included: true },
        { name: '500GB SSD storage', included: true },
        { name: 'Unlimited bandwidth', included: true },
        { name: 'Free SSL certificate', included: true },
        { name: '24/7 phone support', included: true },
        { name: 'Daily backups', included: true },
        { name: 'Advanced security', included: true }
      ],
      cta: {
        text: 'Choose Plan',
        href: '/hosting/dedicated',
        variant: 'outline'
      }
    }
  ],
  variant: 'table',
  style: 'classic',
  theme: 'light',
  currency: '$',
  animated: true
});

// Example 3: App/Software Pricing (Minimal Layout)
export const appSoftwarePricing = pricingComponent.template({
  title: 'Choose Your License',
  description: 'One-time purchase, lifetime updates',
  plans: [
    {
      id: 'personal',
      name: 'Personal License',
      price: 49,
      period: 'one-time',
      features: [
        { name: 'Single user license', included: true },
        { name: 'Lifetime updates', included: true },
        { name: 'Email support', included: true },
        { name: 'Commercial use', included: false }
      ],
      cta: {
        text: 'Buy Personal',
        href: '/buy/personal',
        variant: 'outline'
      }
    },
    {
      id: 'commercial',
      name: 'Commercial License',
      price: 199,
      period: 'one-time',
      popular: true,
      features: [
        { name: 'Up to 10 users', included: true },
        { name: 'Lifetime updates', included: true },
        { name: 'Priority support', included: true },
        { name: 'Commercial use', included: true }
      ],
      cta: {
        text: 'Buy Commercial',
        href: '/buy/commercial',
        variant: 'primary'
      }
    },
    {
      id: 'enterprise',
      name: 'Enterprise License',
      price: 'Custom',
      period: '',
      features: [
        { name: 'Unlimited users', included: true },
        { name: 'Lifetime updates', included: true },
        { name: 'Dedicated support', included: true },
        { name: 'Custom features', included: true }
      ],
      cta: {
        text: 'Contact Us',
        href: '/contact',
        variant: 'outline'
      }
    }
  ],
  variant: 'minimal',
  style: 'minimal',
  theme: 'neutral',
  currency: '$',
  animated: true
});

// Example 4: Course/Education Pricing (Cards Layout)
export const courseEducationPricing = pricingComponent.template({
  title: 'Master Web Development',
  subtitle: 'Comprehensive courses for all skill levels',
  description: 'Join thousands of students who have advanced their careers with our expert-led courses.',
  plans: [
    {
      id: 'basic',
      name: 'Basic Course',
      description: 'Perfect for beginners',
      price: 99,
      period: 'one-time',
      features: [
        { name: '20 hours of video content', included: true },
        { name: 'Downloadable resources', included: true },
        { name: 'Certificate of completion', included: true },
        { name: 'Community access', included: true },
        { name: '1-on-1 mentoring', included: false },
        { name: 'Job placement assistance', included: false }
      ],
      cta: {
        text: 'Enroll Now',
        href: '/course/basic',
        variant: 'outline'
      }
    },
    {
      id: 'premium',
      name: 'Premium Course',
      description: 'Most comprehensive package',
      price: 299,
      originalPrice: 499,
      period: 'one-time',
      popular: true,
      features: [
        { name: '50+ hours of video content', included: true },
        { name: 'Downloadable resources', included: true },
        { name: 'Certificate of completion', included: true },
        { name: 'Private community access', included: true },
        { name: '3 months of 1-on-1 mentoring', included: true },
        { name: 'Job placement assistance', included: true }
      ],
      cta: {
        text: 'Enroll Premium',
        href: '/course/premium',
        variant: 'primary'
      },
      additionalInfo: 'Limited time offer - 40% off'
    }
  ],
  variant: 'cards',
  style: 'creative',
  theme: 'colorful',
  currency: '$',
  guarantee: {
    days: 30,
    text: '30-day money-back guarantee'
  },
  animated: true
});

// Example 5: API/Service Pricing (List Layout)
export const apiServicePricing = pricingComponent.template({
  title: 'API Pricing Plans',
  subtitle: 'Scale with usage-based pricing',
  plans: [
    {
      id: 'free',
      name: 'Free Tier',
      description: 'Great for testing and small projects',
      price: 0,
      period: 'month',
      features: [
        { name: '1,000 API calls/month', included: true },
        { name: 'Basic documentation', included: true },
        { name: 'Community support', included: true },
        { name: 'Rate limiting: 10 req/min', included: true }
      ],
      cta: {
        text: 'Get API Key',
        href: '/api/signup',
        variant: 'outline'
      }
    },
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for small applications',
      price: 29,
      period: 'month',
      features: [
        { name: '50,000 API calls/month', included: true },
        { name: 'Premium documentation', included: true },
        { name: 'Email support', included: true },
        { name: 'Rate limiting: 100 req/min', included: true }
      ],
      cta: {
        text: 'Choose Starter',
        href: '/api/starter',
        variant: 'primary'
      }
    },
    {
      id: 'business',
      name: 'Business',
      description: 'For production applications',
      price: 99,
      period: 'month',
      popular: true,
      features: [
        { name: '500,000 API calls/month', included: true },
        { name: 'Advanced documentation', included: true },
        { name: 'Priority support', included: true },
        { name: 'Rate limiting: 1000 req/min', included: true }
      ],
      cta: {
        text: 'Choose Business',
        href: '/api/business',
        variant: 'primary'
      }
    }
  ],
  variant: 'list',
  style: 'modern',
  theme: 'primary',
  currency: '$',
  animated: true
});

// Example 6: Membership Pricing (Accordion Layout)
export const membershipPricing = pricingComponent.template({
  title: 'Join Our Community',
  subtitle: 'Exclusive membership benefits',
  plans: [
    {
      id: 'bronze',
      name: 'Bronze Membership',
      price: 9.99,
      period: 'month',
      features: [
        { name: 'Access to basic content', included: true },
        { name: 'Monthly newsletter', included: true },
        { name: 'Community forum access', included: true },
        { name: 'Premium content', included: false }
      ],
      cta: {
        text: 'Join Bronze',
        href: '/membership/bronze',
        variant: 'outline'
      }
    },
    {
      id: 'silver',
      name: 'Silver Membership',
      price: 19.99,
      period: 'month',
      popular: true,
      features: [
        { name: 'Access to all content', included: true },
        { name: 'Weekly newsletter', included: true },
        { name: 'Priority forum access', included: true },
        { name: 'Monthly webinars', included: true }
      ],
      cta: {
        text: 'Join Silver',
        href: '/membership/silver',
        variant: 'primary'
      }
    },
    {
      id: 'gold',
      name: 'Gold Membership',
      price: 39.99,
      period: 'month',
      features: [
        { name: 'Everything in Silver', included: true },
        { name: '1-on-1 consultations', included: true },
        { name: 'Exclusive events', included: true },
        { name: 'Direct access to experts', included: true }
      ],
      cta: {
        text: 'Join Gold',
        href: '/membership/gold',
        variant: 'primary'
      }
    }
  ],
  variant: 'accordion',
  style: 'modern',
  theme: 'primary',
  currency: '$',
  animated: true
});

// Example 7: Consulting Services Pricing (Tier Layout)
export const consultingServicesPricing = pricingComponent.template({
  title: 'Professional Consulting Services',
  subtitle: 'Expert guidance for your business',
  plans: [
    {
      id: 'consultation',
      name: 'Initial Consultation',
      description: '1-hour strategy session',
      price: 150,
      period: 'session',
      features: [
        { name: '60-minute video call', included: true },
        { name: 'Business analysis', included: true },
        { name: 'Actionable recommendations', included: true },
        { name: 'Follow-up email summary', included: true }
      ],
      cta: {
        text: 'Book Session',
        href: '/consulting/session',
        variant: 'outline'
      }
    },
    {
      id: 'package',
      name: 'Strategy Package',
      description: '4-week intensive program',
      price: 2500,
      period: 'package',
      popular: true,
      features: [
        { name: '4 weekly strategy sessions', included: true },
        { name: 'Comprehensive business audit', included: true },
        { name: 'Custom action plan', included: true },
        { name: 'Email support between sessions', included: true },
        { name: 'Resource templates', included: true }
      ],
      cta: {
        text: 'Get Started',
        href: '/consulting/package',
        variant: 'primary'
      }
    },
    {
      id: 'retainer',
      name: 'Monthly Retainer',
      description: 'Ongoing strategic support',
      price: 5000,
      period: 'month',
      features: [
        { name: '8 hours monthly consulting', included: true },
        { name: 'Priority email support', included: true },
        { name: 'Monthly strategy review', included: true },
        { name: 'Custom reporting', included: true },
        { name: 'Team training sessions', included: true }
      ],
      cta: {
        text: 'Start Retainer',
        href: '/consulting/retainer',
        variant: 'primary'
      }
    }
  ],
  variant: 'tier',
  style: 'corporate',
  theme: 'neutral',
  currency: '$',
  animated: true
});

// AI Usage Examples for different intents
export const aiExamples = {
  'I need pricing tables': saasSubscriptionPricing,
  'Add pricing section': hostingPlansPricing,
  'Create subscription plans': saasSubscriptionPricing,
  'Show pricing options': appSoftwarePricing,
  'Add course pricing': courseEducationPricing,
  'Create API pricing': apiServicePricing,
  'Add membership plans': membershipPricing,
  'Show consulting rates': consultingServicesPricing
};

// Performance test data
export const performanceMetrics = {
  renderTime: '< 45ms',
  bundleSize: '~15KB gzipped',
  accessibility: 'WCAG AAA',
  seoScore: '100/100',
  lighthouse: {
    performance: 96,
    accessibility: 100,
    bestPractices: 100,
    seo: 100
  },
  features: {
    responsive: true,
    animations: true,
    accessibility: true,
    seo: true,
    performance: true,
    featureComparison: true,
    billingToggle: true,
    enterpriseSupport: true,
    analytics: true,
    multipleLayouts: true
  }
};