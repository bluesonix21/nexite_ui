/**
 * @fileoverview Feature Comparison example configurations
 * Ready-to-use feature comparison examples for different use cases
 */

import { FeatureComparisonProps } from './types';

/**
 * SaaS pricing comparison
 */
export const saasPricingExample: FeatureComparisonProps = {
  title: 'Choose Your Plan',
  subtitle: 'SaaS Pricing',
  description: 'Select the perfect plan for your business. Upgrade or downgrade at any time.',
  features: [
    {
      id: 'users',
      name: 'Team Members',
      description: 'Number of users that can access your account',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
      </svg>`,
      category: 'Access',
      importance: 'high'
    },
    {
      id: 'projects',
      name: 'Projects',
      description: 'Number of projects you can create',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
      </svg>`,
      category: 'Usage',
      importance: 'high'
    },
    {
      id: 'storage',
      name: 'Storage',
      description: 'File storage space for your assets',
      category: 'Resources',
      importance: 'medium'
    },
    {
      id: 'api-calls',
      name: 'API Calls',
      description: 'Monthly API request limit',
      category: 'Usage',
      importance: 'medium'
    },
    {
      id: 'support',
      name: 'Support',
      description: 'Customer support availability',
      category: 'Support',
      importance: 'high'
    },
    {
      id: 'integrations',
      name: 'Integrations',
      description: 'Third-party service integrations',
      category: 'Features',
      importance: 'medium'
    },
    {
      id: 'custom-domain',
      name: 'Custom Domain',
      description: 'Use your own domain name',
      category: 'Branding',
      importance: 'low'
    },
    {
      id: 'white-label',
      name: 'White Label',
      description: 'Remove our branding',
      category: 'Branding',
      importance: 'low'
    }
  ],
  plans: [
    {
      id: 'free',
      name: 'Free',
      description: 'Perfect for getting started',
      price: {
        amount: 0,
        currency: '$',
        period: 'month'
      },
      features: {
        users: '2',
        projects: '3',
        storage: '1 GB',
        'api-calls': '1,000',
        support: 'Community',
        integrations: false,
        'custom-domain': false,
        'white-label': false
      },
      cta: {
        text: 'Get Started',
        style: 'secondary'
      },
      color: 'gray'
    },
    {
      id: 'starter',
      name: 'Starter',
      description: 'Great for small teams',
      price: {
        amount: 29,
        currency: '$',
        period: 'month'
      },
      features: {
        users: '10',
        projects: '20',
        storage: '50 GB',
        'api-calls': '50,000',
        support: 'Email',
        integrations: true,
        'custom-domain': false,
        'white-label': false
      },
      cta: {
        text: 'Start Free Trial',
        style: 'primary'
      },
      color: 'blue'
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Best for growing businesses',
      price: {
        amount: 99,
        currency: '$',
        period: 'month',
        originalAmount: 129
      },
      features: {
        users: '50',
        projects: 'Unlimited',
        storage: '500 GB',
        'api-calls': '500,000',
        support: 'Priority Email',
        integrations: true,
        'custom-domain': true,
        'white-label': false
      },
      popular: true,
      badge: 'Most Popular',
      cta: {
        text: 'Start Free Trial',
        style: 'primary'
      },
      color: 'purple'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'For large organizations',
      price: {
        amount: 'Custom',
        currency: '',
        period: ''
      },
      features: {
        users: 'Unlimited',
        projects: 'Unlimited',
        storage: 'Unlimited',
        'api-calls': 'Unlimited',
        support: '24/7 Phone & Email',
        integrations: true,
        'custom-domain': true,
        'white-label': true
      },
      cta: {
        text: 'Contact Sales',
        style: 'primary'
      },
      color: 'green'
    }
  ],
  layout: 'table',
  style: 'modern',
  enableFiltering: true,
  showPrices: true,
  showBadges: true,
  showCTA: true,
  maxWidth: 'xl'
};

/**
 * Hosting plans comparison
 */
export const hostingPlansExample: FeatureComparisonProps = {
  title: 'Hosting Plans',
  subtitle: 'Web Hosting',
  description: 'Choose the perfect hosting solution for your website.',
  features: [
    {
      id: 'websites',
      name: 'Websites',
      description: 'Number of websites you can host',
      importance: 'high'
    },
    {
      id: 'disk-space',
      name: 'Disk Space',
      description: 'SSD storage space',
      importance: 'high'
    },
    {
      id: 'bandwidth',
      name: 'Bandwidth',
      description: 'Monthly data transfer',
      importance: 'medium'
    },
    {
      id: 'email-accounts',
      name: 'Email Accounts',
      description: 'Professional email addresses',
      importance: 'medium'
    },
    {
      id: 'databases',
      name: 'Databases',
      description: 'MySQL databases',
      importance: 'medium'
    },
    {
      id: 'ssl-certificate',
      name: 'SSL Certificate',
      description: 'Free SSL certificate',
      importance: 'high'
    },
    {
      id: 'backup',
      name: 'Backup',
      description: 'Automatic backups',
      importance: 'medium'
    },
    {
      id: 'support',
      name: 'Support',
      description: 'Customer support level',
      importance: 'high'
    }
  ],
  plans: [
    {
      id: 'shared',
      name: 'Shared',
      description: 'Perfect for personal websites',
      price: {
        amount: 4.99,
        currency: '$',
        period: 'month'
      },
      features: {
        websites: '1',
        'disk-space': '10 GB',
        bandwidth: '100 GB',
        'email-accounts': '10',
        databases: '1',
        'ssl-certificate': true,
        backup: 'Weekly',
        support: 'Email'
      },
      cta: {
        text: 'Choose Plan',
        style: 'secondary'
      },
      color: 'blue'
    },
    {
      id: 'vps',
      name: 'VPS',
      description: 'Great for growing websites',
      price: {
        amount: 19.99,
        currency: '$',
        period: 'month'
      },
      features: {
        websites: '10',
        'disk-space': '100 GB',
        bandwidth: '1 TB',
        'email-accounts': '100',
        databases: '10',
        'ssl-certificate': true,
        backup: 'Daily',
        support: 'Priority Email'
      },
      popular: true,
      badge: 'Recommended',
      cta: {
        text: 'Choose Plan',
        style: 'primary'
      },
      color: 'purple'
    },
    {
      id: 'dedicated',
      name: 'Dedicated',
      description: 'Maximum performance and control',
      price: {
        amount: 99.99,
        currency: '$',
        period: 'month'
      },
      features: {
        websites: 'Unlimited',
        'disk-space': '1 TB',
        bandwidth: 'Unlimited',
        'email-accounts': 'Unlimited',
        databases: 'Unlimited',
        'ssl-certificate': true,
        backup: 'Real-time',
        support: '24/7 Phone'
      },
      cta: {
        text: 'Choose Plan',
        style: 'primary'
      },
      color: 'green'
    }
  ],
  layout: 'cards',
  style: 'shadowed',
  showPrices: true,
  showCTA: true,
  maxWidth: 'lg'
};

/**
 * Software licenses comparison
 */
export const softwareLicensesExample: FeatureComparisonProps = {
  title: 'Software Licenses',
  subtitle: 'Choose Your Edition',
  description: 'Compare different software editions and find the one that meets your needs.',
  features: [
    {
      id: 'core-features',
      name: 'Core Features',
      description: 'Basic functionality included',
      importance: 'critical'
    },
    {
      id: 'advanced-tools',
      name: 'Advanced Tools',
      description: 'Professional tools and utilities',
      importance: 'high'
    },
    {
      id: 'plugins',
      name: 'Plugin Support',
      description: 'Third-party plugin ecosystem',
      importance: 'medium'
    },
    {
      id: 'cloud-sync',
      name: 'Cloud Sync',
      description: 'Synchronize across devices',
      importance: 'medium'
    },
    {
      id: 'collaboration',
      name: 'Collaboration',
      description: 'Team collaboration features',
      importance: 'high'
    },
    {
      id: 'priority-support',
      name: 'Priority Support',
      description: 'Fast technical support',
      importance: 'medium'
    },
    {
      id: 'updates',
      name: 'Updates',
      description: 'Software update policy',
      importance: 'medium'
    }
  ],
  plans: [
    {
      id: 'community',
      name: 'Community',
      description: 'Free version with basic features',
      price: {
        amount: 0,
        currency: '$',
        period: ''
      },
      features: {
        'core-features': true,
        'advanced-tools': false,
        plugins: 'Limited',
        'cloud-sync': false,
        collaboration: false,
        'priority-support': false,
        updates: 'Major releases only'
      },
      cta: {
        text: 'Download Free',
        style: 'secondary'
      },
      color: 'gray'
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Full-featured commercial license',
      price: {
        amount: 199,
        currency: '$',
        period: 'one-time'
      },
      features: {
        'core-features': true,
        'advanced-tools': true,
        plugins: 'Full access',
        'cloud-sync': true,
        collaboration: 'Basic',
        'priority-support': false,
        updates: '1 year included'
      },
      popular: true,
      badge: 'Best Value',
      cta: {
        text: 'Buy Now',
        style: 'primary'
      },
      color: 'blue'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Commercial license with support',
      price: {
        amount: 499,
        currency: '$',
        period: 'one-time'
      },
      features: {
        'core-features': true,
        'advanced-tools': true,
        plugins: 'Full access',
        'cloud-sync': true,
        collaboration: 'Advanced',
        'priority-support': true,
        updates: '3 years included'
      },
      cta: {
        text: 'Buy Now',
        style: 'primary'
      },
      color: 'purple'
    }
  ],
  layout: 'table',
  style: 'bordered',
  showPrices: true,
  showBadges: true,
  showCTA: true,
  enableAnimations: true,
  maxWidth: 'lg'
};

/**
 * Cloud storage comparison
 */
export const cloudStorageExample: FeatureComparisonProps = {
  title: 'Cloud Storage Plans',
  subtitle: 'Secure Cloud Storage',
  description: 'Keep your files safe and accessible from anywhere with our cloud storage solutions.',
  features: [
    {
      id: 'storage-space',
      name: 'Storage Space',
      description: 'Total storage capacity',
      importance: 'critical'
    },
    {
      id: 'file-size-limit',
      name: 'File Size Limit',
      description: 'Maximum individual file size',
      importance: 'medium'
    },
    {
      id: 'sync-devices',
      name: 'Sync Devices',
      description: 'Number of devices that can sync',
      importance: 'high'
    },
    {
      id: 'sharing',
      name: 'File Sharing',
      description: 'Share files with others',
      importance: 'high'
    },
    {
      id: 'version-history',
      name: 'Version History',
      description: 'Keep previous file versions',
      importance: 'medium'
    },
    {
      id: 'encryption',
      name: 'Encryption',
      description: 'File encryption at rest',
      importance: 'high'
    },
    {
      id: 'collaboration',
      name: 'Collaboration',
      description: 'Real-time collaboration tools',
      importance: 'medium'
    }
  ],
  plans: [
    {
      id: 'personal',
      name: 'Personal',
      description: 'For individual use',
      price: {
        amount: 0,
        currency: '$',
        period: 'month'
      },
      features: {
        'storage-space': '15 GB',
        'file-size-limit': '100 MB',
        'sync-devices': '3',
        sharing: 'Basic',
        'version-history': '30 days',
        encryption: true,
        collaboration: false
      },
      cta: {
        text: 'Sign Up Free',
        style: 'secondary'
      },
      color: 'gray'
    },
    {
      id: 'plus',
      name: 'Plus',
      description: 'More storage and features',
      price: {
        amount: 9.99,
        currency: '$',
        period: 'month'
      },
      features: {
        'storage-space': '1 TB',
        'file-size-limit': '2 GB',
        'sync-devices': 'Unlimited',
        sharing: 'Advanced',
        'version-history': '90 days',
        encryption: true,
        collaboration: 'Basic'
      },
      popular: true,
      badge: 'Popular',
      cta: {
        text: 'Upgrade Now',
        style: 'primary'
      },
      color: 'blue'
    },
    {
      id: 'business',
      name: 'Business',
      description: 'For teams and businesses',
      price: {
        amount: 19.99,
        currency: '$',
        period: 'month'
      },
      features: {
        'storage-space': '5 TB',
        'file-size-limit': '10 GB',
        'sync-devices': 'Unlimited',
        sharing: 'Advanced',
        'version-history': '1 year',
        encryption: true,
        collaboration: 'Full'
      },
      cta: {
        text: 'Start Trial',
        style: 'primary'
      },
      color: 'purple'
    }
  ],
  layout: 'cards',
  style: 'gradient',
  showPrices: true,
  showBadges: true,
  showCTA: true,
  enableAnimations: true,
  maxWidth: 'xl'
};

/**
 * Mobile app plans comparison
 */
export const mobileAppPlansExample: FeatureComparisonProps = {
  title: 'Mobile App Builder Plans',
  subtitle: 'Create Your App',
  description: 'Build and publish your mobile app with our no-code platform.',
  features: [
    {
      id: 'apps',
      name: 'Apps',
      description: 'Number of apps you can create',
      importance: 'high'
    },
    {
      id: 'templates',
      name: 'Templates',
      description: 'Pre-designed app templates',
      importance: 'medium'
    },
    {
      id: 'push-notifications',
      name: 'Push Notifications',
      description: 'Send notifications to users',
      importance: 'high'
    },
    {
      id: 'analytics',
      name: 'Analytics',
      description: 'App usage analytics',
      importance: 'medium'
    },
    {
      id: 'app-store',
      name: 'App Store Publishing',
      description: 'Publish to iOS App Store',
      importance: 'critical'
    },
    {
      id: 'google-play',
      name: 'Google Play Publishing',
      description: 'Publish to Google Play Store',
      importance: 'critical'
    },
    {
      id: 'custom-branding',
      name: 'Custom Branding',
      description: 'Remove our branding',
      importance: 'low'
    }
  ],
  plans: [
    {
      id: 'free',
      name: 'Free',
      description: 'Try before you buy',
      price: {
        amount: 0,
        currency: '$',
        period: 'month'
      },
      features: {
        apps: '1',
        templates: '5',
        'push-notifications': false,
        analytics: 'Basic',
        'app-store': false,
        'google-play': false,
        'custom-branding': false
      },
      cta: {
        text: 'Start Building',
        style: 'secondary'
      },
      color: 'gray'
    },
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for individuals',
      price: {
        amount: 29,
        currency: '$',
        period: 'month'
      },
      features: {
        apps: '3',
        templates: '20',
        'push-notifications': true,
        analytics: 'Standard',
        'app-store': true,
        'google-play': true,
        'custom-branding': false
      },
      cta: {
        text: 'Start Free Trial',
        style: 'primary'
      },
      color: 'blue'
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Best for businesses',
      price: {
        amount: 79,
        currency: '$',
        period: 'month'
      },
      features: {
        apps: '10',
        templates: '50',
        'push-notifications': true,
        analytics: 'Advanced',
        'app-store': true,
        'google-play': true,
        'custom-branding': true
      },
      popular: true,
      badge: 'Recommended',
      cta: {
        text: 'Start Free Trial',
        style: 'primary'
      },
      color: 'purple'
    },
    {
      id: 'agency',
      name: 'Agency',
      description: 'For agencies and developers',
      price: {
        amount: 199,
        currency: '$',
        period: 'month'
      },
      features: {
        apps: 'Unlimited',
        templates: 'All',
        'push-notifications': true,
        analytics: 'Enterprise',
        'app-store': true,
        'google-play': true,
        'custom-branding': true
      },
      cta: {
        text: 'Contact Sales',
        style: 'primary'
      },
      color: 'green'
    }
  ],
  layout: 'table',
  style: 'minimal',
  enableFiltering: true,
  showPrices: true,
  showBadges: true,
  showCTA: true,
  maxWidth: 'xl'
};

/**
 * All examples export
 */
export const featureComparisonExamples = {
  saasPricing: saasPricingExample,
  hostingPlans: hostingPlansExample,
  softwareLicenses: softwareLicensesExample,
  cloudStorage: cloudStorageExample,
  mobileAppPlans: mobileAppPlansExample
};