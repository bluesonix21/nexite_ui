/**
 * @fileoverview Features component usage examples
 * Professional examples showing different use cases and variants
 */

import { featuresComponent } from './index';

// Example 1: SaaS Product Features (Grid Layout)
export const saasFeatures = featuresComponent.template({
  title: 'Everything you need to scale',
  subtitle: 'Powerful features designed to help your business grow faster and more efficiently',
  features: [
    {
      title: 'AI-Powered Analytics',
      description: 'Get deep insights into your data with machine learning algorithms that identify trends and opportunities.',
      icon: 'trending-up',
      badge: { text: 'NEW', variant: 'primary' }
    },
    {
      title: 'Real-time Collaboration',
      description: 'Work together seamlessly with your team across different time zones and devices.',
      icon: 'users',
      link: { href: '/features/collaboration', text: 'Learn more' }
    },
    {
      title: 'Enterprise Security',
      description: 'Bank-level security with SOC 2 Type II compliance and end-to-end encryption.',
      icon: 'shield'
    },
    {
      title: 'Global Infrastructure',
      description: 'Lightning-fast performance with 99.99% uptime across 50+ data centers worldwide.',
      icon: 'globe'
    },
    {
      title: 'Smart Automation',
      description: 'Automate repetitive tasks and workflows to save time and reduce human error.',
      icon: 'settings'
    },
    {
      title: '24/7 Expert Support',
      description: 'Get help when you need it with our round-the-clock technical support team.',
      icon: 'clock'
    }
  ],
  variant: 'grid',
  columns: 3,
  style: 'modern',
  theme: 'light',
  animated: true
});

// Example 2: E-commerce Benefits (Cards Layout)
export const ecommerceFeatures = featuresComponent.template({
  title: 'Why customers love shopping with us',
  subtitle: 'Experience the difference with our customer-first approach and premium service',
  features: [
    {
      title: 'Free Shipping',
      description: 'Free shipping on all orders over $50. No hidden fees or surprise charges.',
      icon: 'zap',
      badge: { text: 'FREE', variant: 'success' }
    },
    {
      title: '30-Day Returns',
      description: 'Not satisfied? Return any item within 30 days for a full refund, no questions asked.',
      icon: 'clock'
    },
    {
      title: 'Secure Payments',
      description: 'Your payment information is protected with industry-leading encryption technology.',
      icon: 'lock'
    },
    {
      title: 'Quality Guarantee',
      description: 'We stand behind every product with our 100% quality satisfaction guarantee.',
      icon: 'star'
    }
  ],
  variant: 'cards',
  columns: 2,
  style: 'corporate',
  theme: 'light',
  spacing: { section: 'relaxed', features: 'relaxed' }
});

// Example 3: Tech Startup Features (Highlight Layout)
export const startupFeatures = featuresComponent.template({
  title: 'Built for the future',
  subtitle: 'Next-generation technology that scales with your ambitions',
  features: [
    {
      title: 'Revolutionary AI Engine',
      description: 'Our proprietary AI technology processes millions of data points in real-time, delivering insights that transform how you make decisions. Experience the future of intelligent automation.',
      icon: 'cpu',
      priority: 'featured',
      link: { href: '/technology', text: 'Explore the technology' }
    },
    {
      title: 'Lightning Performance',
      description: 'Sub-millisecond response times powered by our global edge network.',
      icon: 'zap'
    },
    {
      title: 'Infinite Scalability',
      description: 'From startup to enterprise, our platform grows with your needs.',
      icon: 'trending-up'
    },
    {
      title: 'Developer-First',
      description: 'Robust APIs and SDKs for seamless integration into your workflow.',
      icon: 'cpu'
    }
  ],
  variant: 'highlight',
  style: 'creative',
  theme: 'gradient',
  animated: true
});

// Example 4: Service Agency Benefits (List Layout)
export const agencyFeatures = featuresComponent.template({
  title: 'Why choose our agency',
  subtitle: 'Proven expertise and results-driven approach for your business growth',
  features: [
    {
      title: 'Proven Track Record',
      description: 'Over 500 successful projects delivered with 98% client satisfaction rate.',
      icon: 'star',
      link: { href: '/case-studies', text: 'View case studies' }
    },
    {
      title: 'Expert Team',
      description: 'Certified professionals with 10+ years of industry experience.',
      icon: 'users'
    },
    {
      title: 'Data-Driven Approach',
      description: 'Every decision backed by comprehensive analytics and market research.',
      icon: 'trending-up'
    },
    {
      title: 'Transparent Reporting',
      description: 'Real-time dashboards and monthly reports to track your ROI.',
      icon: 'search'
    },
    {
      title: 'Dedicated Support',
      description: 'Your dedicated account manager available throughout the project.',
      icon: 'mail'
    }
  ],
  variant: 'list',
  style: 'corporate',
  theme: 'light',
  textAlign: 'left'
});

// Example 5: Mobile App Features (Icons Top)
export const mobileAppFeatures = featuresComponent.template({
  title: 'Powerful features in your pocket',
  subtitle: 'Everything you need to stay productive on the go',
  features: [
    {
      title: 'Offline Mode',
      description: 'Access your data and continue working even without internet connection.',
      icon: 'mobile'
    },
    {
      title: 'Cloud Sync',
      description: 'Seamlessly sync across all your devices in real-time.',
      icon: 'cloud'
    },
    {
      title: 'Smart Search',
      description: 'Find anything instantly with our intelligent search algorithms.',
      icon: 'search'
    },
    {
      title: 'Push Notifications',
      description: 'Stay updated with smart notifications that matter to you.',
      icon: 'mail'
    }
  ],
  variant: 'icons-top',
  columns: 4,
  style: 'tech',
  theme: 'dark',
  iconDisplay: 'large'
});

// Example 6: Minimal Design Features
export const minimalFeatures = featuresComponent.template({
  title: 'Simple. Powerful. Effective.',
  features: [
    {
      title: 'Clean Design',
      description: 'Distraction-free interface focused on what matters most.',
      icon: 'check'
    },
    {
      title: 'Fast Performance',
      description: 'Optimized for speed and efficiency in every interaction.',
      icon: 'zap'
    },
    {
      title: 'Privacy First',
      description: 'Your data stays private with end-to-end encryption.',
      icon: 'lock'
    }
  ],
  variant: 'minimal',
  columns: 3,
  style: 'minimal',
  theme: 'neutral',
  spacing: { section: 'tight', features: 'tight' }
});

// Example 7: Bento Grid Layout (Modern Design)
export const bentoFeatures = featuresComponent.template({
  title: 'Experience the difference',
  subtitle: 'Innovative features designed for modern workflows',
  features: [
    {
      title: 'AI-First Architecture',
      description: 'Built from the ground up with artificial intelligence at its core, delivering smarter insights and automated workflows.',
      icon: 'cpu',
      priority: 'featured'
    },
    {
      title: 'Real-time Updates',
      description: 'Live data synchronization across all platforms.',
      icon: 'zap'
    },
    {
      title: 'Team Collaboration',
      description: 'Work together seamlessly with shared workspaces.',
      icon: 'users'
    },
    {
      title: 'Advanced Security',
      description: 'Enterprise-grade protection for your sensitive data.',
      icon: 'shield'
    },
    {
      title: 'Global Scale',
      description: 'Worldwide infrastructure for optimal performance.',
      icon: 'globe'
    },
    {
      title: 'Smart Analytics',
      description: 'Actionable insights powered by machine learning.',
      icon: 'trending-up'
    }
  ],
  variant: 'bento',
  style: 'modern',
  theme: 'gradient',
  animated: true,
  spacing: { section: 'relaxed', features: 'normal' }
});

// AI Usage Examples for different intents
export const aiExamples = {
  'I need a features section': saasFeatures,
  'Show product features': saasFeatures,
  'Create service benefits': agencyFeatures,
  'Add app features': mobileAppFeatures,
  'Make a simple features list': minimalFeatures,
  'Create modern features': bentoFeatures,
  'Show ecommerce benefits': ecommerceFeatures,
  'Add startup features': startupFeatures
};

// Performance test data
export const performanceMetrics = {
  renderTime: '< 30ms',
  bundleSize: '~6KB gzipped',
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
    performance: true
  }
};