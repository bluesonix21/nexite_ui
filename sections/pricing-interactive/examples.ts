/**
 * @fileoverview Interactive Pricing Tables component usage examples
 */

import { pricingInteractiveComponent } from './index';

// Example 1: SaaS Pricing with Toggle
export const saasPricingToggle = pricingInteractiveComponent.template({
  title: 'Choose Your Plan',
  subtitle: 'Start free and scale as you grow',
  tagline: 'Pricing',
  layout: {
    type: 'cards',
    columns: { mobile: 1, tablet: 2, desktop: 3 },
    gap: 'lg'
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
      { id: 'yearly', label: 'Yearly', discount: 'Save 20%', badge: '2 months free' }
    ],
    style: 'switch',
    showSavings: true
  },
  animation: {
    enabled: true,
    type: 'fade',
    stagger: 100,
    hover: true,
    counter: true
  },
  theme: 'gradient',
  showFeatures: true,
  featuresStyle: 'list',
  showGuarantee: true,
  guaranteeText: '14-day free trial, no credit card required',
  plans: [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for individuals and small projects',
      price: 0,
      currency: 'USD',
      period: 'monthly',
      features: [
        'Up to 3 projects',
        '1 GB storage',
        'Basic analytics',
        'Email support',
        'Mobile app access'
      ],
      ctaText: 'Start Free',
      ctaStyle: 'outline',
      gradient: ['#4facfe', '#00f2fe']
    },
    {
      id: 'pro',
      name: 'Professional',
      description: 'For growing teams and businesses',
      badge: 'Most Popular',
      badgeColor: 'popular',
      price: 29,
      originalPrice: 39,
      currency: 'USD',
      period: 'monthly',
      savings: 'Save $10/month',
      featured: true,
      features: [
        'Unlimited projects',
        '100 GB storage',
        'Advanced analytics',
        'Priority support',
        'API access',
        'Custom integrations',
        'Team collaboration',
        'Advanced security'
      ],
      ctaText: 'Start Free Trial',
      ctaStyle: 'primary',
      gradient: ['#667eea', '#764ba2']
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Custom solutions for large organizations',
      price: 'Custom',
      period: 'monthly',
      features: [
        'Everything in Pro',
        'Unlimited storage',
        'Custom analytics',
        'Dedicated support',
        'SLA guarantee',
        'On-premise option',
        'Custom training',
        'White-label options'
      ],
      ctaText: 'Contact Sales',
      ctaStyle: 'gradient',
      gradient: ['#f093fb', '#f5576c']
    }
  ]
});

// Example 2: Comparison Table Layout
export const comparisonPricing = pricingInteractiveComponent.template({
  title: 'Compare Plans',
  subtitle: 'Find the perfect plan for your needs',
  layout: {
    type: 'comparison',
    gap: 'sm'
  },
  cardStyle: {
    variant: 'minimal',
    radius: 'md',
    shadow: 'none',
    border: 'solid'
  },
  comparison: {
    enabled: true,
    showAllFeatures: true,
    stickyHeader: true,
    highlightDifferences: true,
    showTooltips: true,
    categories: ['Core Features', 'Advanced Features', 'Support']
  },
  theme: 'light',
  plans: [
    {
      id: 'basic',
      name: 'Basic',
      price: 9,
      currency: 'USD',
      period: 'monthly',
      featureDetails: [
        { 
          name: 'Projects', 
          availability: { basic: '5', pro: '50', business: 'Unlimited' },
          category: 'Core Features'
        },
        { 
          name: 'Storage', 
          availability: { basic: '10 GB', pro: '100 GB', business: '1 TB' },
          category: 'Core Features'
        },
        { 
          name: 'Users', 
          availability: { basic: '1', pro: '10', business: 'Unlimited' },
          category: 'Core Features'
        },
        { 
          name: 'API Access', 
          availability: { basic: false, pro: true, business: true },
          category: 'Advanced Features',
          tooltip: 'Programmatic access to your data'
        },
        { 
          name: 'Custom Domain', 
          availability: { basic: false, pro: true, business: true },
          category: 'Advanced Features'
        },
        { 
          name: 'Support', 
          availability: { basic: 'Email', pro: 'Priority', business: '24/7 Phone' },
          category: 'Support'
        }
      ],
      ctaText: 'Choose Basic'
    },
    {
      id: 'pro',
      name: 'Pro',
      badge: 'Popular',
      price: 29,
      currency: 'USD',
      period: 'monthly',
      featured: true,
      ctaText: 'Choose Pro'
    },
    {
      id: 'business',
      name: 'Business',
      price: 99,
      currency: 'USD',
      period: 'monthly',
      ctaText: 'Choose Business'
    }
  ]
});

// Example 3: Gradient Cards with Animation
export const gradientAnimatedPricing = pricingInteractiveComponent.template({
  title: '✨ Pricing Plans',
  subtitle: 'Choose the perfect plan for your creative journey',
  layout: {
    type: 'cards',
    columns: { mobile: 1, tablet: 2, desktop: 4 },
    gap: 'xl'
  },
  cardStyle: {
    variant: 'gradient',
    radius: 'xl',
    shadow: 'colored',
    hoverEffect: 'scale'
  },
  animation: {
    enabled: true,
    type: 'bounce',
    stagger: 150,
    hover: true,
    tilt: true,
    float: true
  },
  theme: 'cosmic',
  backgroundPattern: 'mesh',
  plans: [
    {
      id: 'hobby',
      name: 'Hobby',
      icon: '🎨',
      description: 'For creative individuals',
      price: 0,
      period: 'forever',
      gradient: ['#43e97b', '#38f9d7'],
      features: [
        '3 active projects',
        'Basic tools',
        'Community support'
      ],
      ctaText: 'Start Creating',
      ctaStyle: 'outline'
    },
    {
      id: 'creator',
      name: 'Creator',
      icon: '🚀',
      description: 'For content creators',
      badge: 'Best Value',
      badgeColor: 'bestValue',
      price: 19,
      period: 'monthly',
      gradient: ['#fa709a', '#fee140'],
      featured: true,
      features: [
        '20 active projects',
        'Pro tools & effects',
        'Priority rendering',
        'Cloud storage 50GB',
        'Priority support'
      ],
      ctaText: 'Go Pro',
      ctaStyle: 'gradient'
    },
    {
      id: 'studio',
      name: 'Studio',
      icon: '💎',
      description: 'For creative teams',
      price: 49,
      period: 'monthly',
      gradient: ['#30cfd0', '#330867'],
      features: [
        'Unlimited projects',
        'All pro features',
        'Team collaboration',
        'Cloud storage 500GB',
        'Custom branding',
        'API access'
      ],
      ctaText: 'Scale Up',
      ctaStyle: 'primary'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      icon: '🏢',
      description: 'For large organizations',
      price: 'Custom',
      gradient: ['#a8edea', '#fed6e3'],
      features: [
        'Everything unlimited',
        'Dedicated infrastructure',
        'Custom integrations',
        'SLA & compliance',
        'Dedicated support',
        'Training included'
      ],
      ctaText: 'Contact Us',
      ctaStyle: 'outline'
    }
  ]
});

// Example 4: Neumorphic Design
export const neumorphicPricing = pricingInteractiveComponent.template({
  title: 'Simple Pricing',
  subtitle: 'No hidden fees, cancel anytime',
  layout: {
    type: 'cards',
    columns: { mobile: 1, tablet: 3, desktop: 3 },
    gap: 'xl'
  },
  cardStyle: {
    variant: 'neumorphic',
    radius: 'xl',
    depth: 'medium',
    hoverEffect: 'none'
  },
  animation: {
    enabled: true,
    type: 'scale',
    stagger: 100
  },
  theme: 'light',
  backgroundPattern: 'dots',
  plans: [
    {
      id: 'personal',
      name: 'Personal',
      description: 'Everything you need to get started',
      price: 15,
      currency: 'EUR',
      period: 'monthly',
      features: [
        '10 projects',
        '5 GB storage',
        'Basic support',
        'Mobile app'
      ],
      ctaText: 'Choose Personal',
      ctaStyle: 'secondary'
    },
    {
      id: 'team',
      name: 'Team',
      description: 'Perfect for small teams',
      badge: 'Recommended',
      price: 39,
      currency: 'EUR',
      period: 'monthly',
      featured: true,
      features: [
        '50 projects',
        '50 GB storage',
        'Priority support',
        'Team features',
        'Advanced analytics',
        'API access'
      ],
      ctaText: 'Choose Team',
      ctaStyle: 'primary'
    },
    {
      id: 'business',
      name: 'Business',
      description: 'For growing businesses',
      price: 79,
      currency: 'EUR',
      period: 'monthly',
      features: [
        'Unlimited projects',
        '500 GB storage',
        '24/7 support',
        'All features',
        'Custom reports',
        'SSO & SAML'
      ],
      ctaText: 'Choose Business',
      ctaStyle: 'secondary'
    }
  ]
});

// Example 5: Slider/Carousel Layout
export const sliderPricing = pricingInteractiveComponent.template({
  title: 'Flexible Plans',
  subtitle: 'Swipe to explore all options',
  layout: {
    type: 'slider',
    cardWidth: '300px',
    gap: 'md'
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
    type: 'slide',
    stagger: 50,
    hover: true
  },
  theme: 'dark',
  plans: [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      features: ['1 user', '1 GB', 'Basic features'],
      ctaText: 'Get Started'
    },
    {
      id: 'starter',
      name: 'Starter',
      price: 9,
      features: ['5 users', '10 GB', 'All basic features', 'Email support'],
      ctaText: 'Upgrade'
    },
    {
      id: 'growth',
      name: 'Growth',
      badge: 'Popular',
      price: 29,
      featured: true,
      features: ['20 users', '100 GB', 'Advanced features', 'Priority support', 'API access'],
      ctaText: 'Upgrade'
    },
    {
      id: 'scale',
      name: 'Scale',
      price: 79,
      features: ['100 users', '1 TB', 'All features', '24/7 support', 'Custom integrations'],
      ctaText: 'Upgrade'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      features: ['Unlimited users', 'Unlimited storage', 'Enterprise features', 'Dedicated support'],
      ctaText: 'Contact'
    }
  ]
});

// Example 6: Minimal Design with FAQ
export const minimalWithFAQ = pricingInteractiveComponent.template({
  title: 'Transparent Pricing',
  subtitle: 'Simple, fair pricing for everyone',
  layout: {
    type: 'minimal',
    columns: { mobile: 1, tablet: 2, desktop: 2 },
    gap: 'lg',
    alignment: 'center'
  },
  cardStyle: {
    variant: 'minimal',
    radius: 'none',
    shadow: 'none',
    border: 'solid'
  },
  theme: 'auto',
  showTestimonial: true,
  testimonial: {
    quote: 'The best pricing model we\'ve seen. Simple, transparent, and fair.',
    author: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechCorp',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'
  },
  showFAQ: true,
  faqItems: [
    {
      question: 'Can I change my plan later?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and wire transfers for enterprise plans.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes, all paid plans come with a 14-day free trial. No credit card required.'
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Absolutely. You can cancel your subscription at any time with no cancellation fees.'
    }
  ],
  plans: [
    {
      id: 'monthly',
      name: 'Monthly',
      description: 'Pay as you go',
      price: 29,
      period: 'monthly',
      features: [
        'All features included',
        'Unlimited projects',
        'Priority support',
        'Cancel anytime'
      ],
      ctaText: 'Start Monthly',
      ctaStyle: 'outline'
    },
    {
      id: 'annual',
      name: 'Annual',
      description: 'Best value',
      badge: 'Save 20%',
      badgeColor: 'bestValue',
      price: 279,
      originalPrice: 348,
      period: 'yearly',
      savings: 'Save $69 per year',
      featured: true,
      features: [
        'Everything in Monthly',
        '2 months free',
        'Priority onboarding',
        'Annual business review'
      ],
      ctaText: 'Start Annual',
      ctaStyle: 'primary'
    }
  ]
});

// AI Usage Examples
export const aiExamples = {
  'I need pricing tables with toggle': saasPricingToggle,
  'Create comparison pricing table': comparisonPricing,
  'Add gradient animated pricing': gradientAnimatedPricing,
  'Build neumorphic pricing cards': neumorphicPricing,
  'Make slider pricing layout': sliderPricing,
  'Show minimal pricing with FAQ': minimalWithFAQ
};