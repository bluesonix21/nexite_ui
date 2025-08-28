/**
 * @fileoverview Interactive FAQ example configurations
 * Ready-to-use examples for different use cases
 */

import { InteractiveFAQProps } from './types';

/**
 * Help center FAQ with categories
 */
export const helpCenterExample: InteractiveFAQProps = {
  title: 'How can we help you?',
  subtitle: 'Support Center',
  description: 'Browse through our frequently asked questions or search for specific topics',
  items: [
    {
      id: 'account-1',
      question: 'How do I create an account?',
      answer: 'Creating an account is simple. Click the "Sign Up" button in the top right corner, enter your email address and create a password. You\'ll receive a verification email to confirm your account.',
      category: 'Account Management',
      featured: true
    },
    {
      id: 'account-2',
      question: 'How do I update my profile information?',
      answer: 'Go to Settings > Profile to update your personal information, including name, email, phone number, and profile picture. Changes are saved automatically.',
      category: 'Account Management',
      links: [
        { text: 'Go to Profile Settings', url: '/settings/profile' }
      ]
    },
    {
      id: 'account-3',
      question: 'Can I have multiple accounts?',
      answer: 'Yes, you can create multiple accounts using different email addresses. However, we recommend using our team features for collaboration instead of creating multiple personal accounts.',
      category: 'Account Management'
    },
    {
      id: 'billing-1',
      question: 'What payment methods are accepted?',
      answer: 'We accept Visa, MasterCard, American Express, Discover, PayPal, and ACH bank transfers for US customers. Enterprise customers can also pay by invoice.',
      category: 'Billing & Payments',
      featured: true,
      badge: {
        text: 'Popular',
        variant: 'popular'
      }
    },
    {
      id: 'billing-2',
      question: 'When will I be charged?',
      answer: 'For monthly plans, you\'ll be charged on the same day each month. For annual plans, you\'ll be charged once per year. You can view your next billing date in your account settings.',
      category: 'Billing & Payments'
    },
    {
      id: 'billing-3',
      question: 'How do I download my invoices?',
      answer: 'All invoices are available in Settings > Billing > Invoice History. Click on any invoice to download it as a PDF. Invoices are also sent to your billing email address.',
      category: 'Billing & Payments',
      links: [
        { text: 'View Invoice History', url: '/settings/billing/invoices' }
      ]
    },
    {
      id: 'technical-1',
      question: 'What browsers are supported?',
      answer: 'We support the latest versions of Chrome, Firefox, Safari, and Edge. For the best experience, we recommend using Chrome or Firefox with JavaScript enabled.',
      category: 'Technical Support'
    },
    {
      id: 'technical-2',
      question: 'Is there a mobile app?',
      answer: 'Yes! Our mobile apps are available for iOS and Android. Download them from the App Store or Google Play Store. All features sync seamlessly between web and mobile.',
      category: 'Technical Support',
      badge: {
        text: 'New',
        variant: 'new'
      },
      links: [
        { text: 'Download iOS App', url: 'https://apps.apple.com', external: true },
        { text: 'Download Android App', url: 'https://play.google.com', external: true }
      ]
    }
  ],
  layout: 'sidebar',
  style: 'modern',
  showCategories: true,
  categories: [
    {
      id: 'account-management',
      name: 'Account Management',
      description: 'Profile, settings, and preferences',
      icon: '👤',
      count: 3
    },
    {
      id: 'billing-payments',
      name: 'Billing & Payments',
      description: 'Subscriptions and invoices',
      icon: '💳',
      count: 3
    },
    {
      id: 'technical-support',
      name: 'Technical Support',
      description: 'Browser and app support',
      icon: '🔧',
      count: 2
    }
  ],
  searchEnabled: true,
  expandBehavior: 'single',
  votingEnabled: true,
  showRelatedLinks: true,
  stickyHeader: true,
  showCTA: true,
  cta: {
    title: 'Need more help?',
    description: 'Our support team is available 24/7 to assist you',
    buttonText: 'Contact Support',
    buttonHref: '/contact',
    buttonVariant: 'primary'
  }
};

/**
 * Product documentation FAQ
 */
export const documentationExample: InteractiveFAQProps = {
  title: 'Documentation',
  subtitle: 'Quick Answers',
  items: [
    {
      id: 'api-1',
      question: 'How do I authenticate API requests?',
      answer: 'Use Bearer token authentication by including your API key in the Authorization header: `Authorization: Bearer YOUR_API_KEY`. You can generate API keys in your dashboard.',
      category: 'API',
      featured: true,
      links: [
        { text: 'API Documentation', url: '/docs/api' },
        { text: 'Generate API Key', url: '/settings/api' }
      ]
    },
    {
      id: 'api-2',
      question: 'What are the API rate limits?',
      answer: 'Free tier: 100 requests/hour. Pro: 1,000 requests/hour. Enterprise: Custom limits. Rate limit headers are included in all responses.',
      category: 'API',
      badge: {
        text: 'Important',
        variant: 'warning'
      }
    },
    {
      id: 'integration-1',
      question: 'How do I set up Slack integration?',
      answer: '1. Go to Settings > Integrations\n2. Click "Connect Slack"\n3. Authorize the app\n4. Select channels for notifications\n5. Configure notification preferences',
      category: 'Integrations'
    },
    {
      id: 'integration-2',
      question: 'Can I use webhooks?',
      answer: 'Yes, webhooks are available for all plans. Configure them in Settings > Webhooks. We support various events and custom payloads.',
      category: 'Integrations',
      links: [
        { text: 'Webhook Documentation', url: '/docs/webhooks' }
      ]
    },
    {
      id: 'sdk-1',
      question: 'Which SDKs are available?',
      answer: 'Official SDKs: JavaScript/TypeScript, Python, Ruby, PHP, Go, Java, .NET. Community SDKs are also available for other languages.',
      category: 'SDKs',
      links: [
        { text: 'View all SDKs', url: '/docs/sdks' }
      ]
    }
  ],
  layout: 'single',
  style: 'minimal',
  expandBehavior: 'multiple',
  searchEnabled: true,
  copyEnabled: true,
  showNumbers: true,
  iconPosition: 'left',
  expandIcon: 'plus'
};

/**
 * E-commerce store FAQ
 */
export const ecommerceExample: InteractiveFAQProps = {
  title: 'Shopping Help',
  description: 'Everything you need to know about shopping with us',
  items: [
    {
      id: 'shipping-1',
      question: 'How long does shipping take?',
      answer: 'Standard shipping: 5-7 business days\nExpress shipping: 2-3 business days\nOvernight: Next business day\n\nInternational shipping times vary by destination.',
      category: 'Shipping',
      featured: true,
      badge: {
        text: 'Most Asked',
        variant: 'popular'
      }
    },
    {
      id: 'shipping-2',
      question: 'Do you ship internationally?',
      answer: 'Yes, we ship to over 100 countries worldwide. International shipping rates and delivery times are calculated at checkout based on your location.',
      category: 'Shipping'
    },
    {
      id: 'returns-1',
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for unused items in original packaging. Returns are free for US customers. International returns may incur shipping costs.',
      category: 'Returns',
      featured: true,
      links: [
        { text: 'Start a Return', url: '/returns' },
        { text: 'Return Policy', url: '/policies/returns' }
      ]
    },
    {
      id: 'returns-2',
      question: 'How do I exchange an item?',
      answer: 'To exchange an item, initiate a return and place a new order for the desired item. We\'ll process your refund once we receive the returned item.',
      category: 'Returns'
    },
    {
      id: 'payment-1',
      question: 'Is my payment information secure?',
      answer: 'Yes, all payments are processed through secure, PCI-compliant payment gateways. We never store your credit card information on our servers.',
      category: 'Payment',
      badge: {
        text: 'Secure',
        variant: 'success'
      }
    },
    {
      id: 'payment-2',
      question: 'Can I use multiple payment methods?',
      answer: 'Currently, we accept one payment method per order. However, you can use gift cards in combination with another payment method.',
      category: 'Payment'
    }
  ],
  layout: 'two-column',
  style: 'bordered',
  expandBehavior: 'multiple',
  animation: 'fade',
  showDividers: true,
  gap: 'relaxed'
};

/**
 * SaaS pricing FAQ
 */
export const pricingFAQExample: InteractiveFAQProps = {
  title: 'Pricing Questions',
  items: [
    {
      id: 'pricing-1',
      question: 'Do you offer a free plan?',
      answer: 'Yes, we offer a free plan for up to 3 users with basic features. It\'s perfect for individuals and small teams getting started.',
      featured: true
    },
    {
      id: 'pricing-2',
      question: 'Can I change plans anytime?',
      answer: 'Absolutely! You can upgrade, downgrade, or cancel your plan at any time. Changes take effect at the next billing cycle.',
      badge: {
        text: 'Flexible',
        variant: 'primary'
      }
    },
    {
      id: 'pricing-3',
      question: 'Do you offer discounts for nonprofits?',
      answer: 'Yes, we offer 50% off all plans for registered nonprofits. Contact our sales team with your 501(c)(3) documentation to apply.',
      links: [
        { text: 'Apply for Nonprofit Discount', url: '/nonprofit' }
      ]
    },
    {
      id: 'pricing-4',
      question: 'What happens when I reach my plan limits?',
      answer: 'We\'ll notify you when you\'re approaching limits. You can upgrade your plan or purchase add-ons for additional capacity.'
    },
    {
      id: 'pricing-5',
      question: 'Is there a setup fee?',
      answer: 'No setup fees for any plan! Start using our service immediately after signing up.'
    }
  ],
  layout: 'cards',
  style: 'gradient',
  expandBehavior: 'single',
  expandIcon: 'chevron'
};

/**
 * Educational platform FAQ
 */
export const educationalExample: InteractiveFAQProps = {
  title: 'Student Support',
  subtitle: 'Learning Resources',
  description: 'Find answers about courses, certificates, and platform features',
  items: [
    {
      id: 'course-1',
      question: 'How do I enroll in a course?',
      answer: 'Browse our course catalog, select a course, and click "Enroll Now". You can start learning immediately after enrollment.',
      category: 'Courses',
      featured: true
    },
    {
      id: 'course-2',
      question: 'Can I download course materials?',
      answer: 'Yes, most course materials are downloadable for offline viewing. Look for the download icon next to each resource.',
      category: 'Courses'
    },
    {
      id: 'cert-1',
      question: 'How do I earn a certificate?',
      answer: 'Complete all course modules and pass the final assessment with a score of 70% or higher to earn your certificate.',
      category: 'Certificates',
      badge: {
        text: 'Important',
        variant: 'warning'
      }
    },
    {
      id: 'cert-2',
      question: 'Are certificates accredited?',
      answer: 'Our certificates are industry-recognized and accredited by leading educational organizations. Check individual course pages for specific accreditation details.',
      category: 'Certificates'
    },
    {
      id: 'tech-1',
      question: 'What if I have technical issues?',
      answer: 'Contact our 24/7 technical support team via live chat or email at support@example.com. We typically respond within 1 hour.',
      category: 'Technical',
      links: [
        { text: 'Live Chat', url: '/chat' },
        { text: 'Email Support', url: 'mailto:support@example.com' }
      ]
    }
  ],
  layout: 'tabbed',
  style: 'modern',
  showCategories: true,
  categories: [
    { id: 'courses', name: 'Courses', icon: '📚', count: 2 },
    { id: 'certificates', name: 'Certificates', icon: '🎓', count: 2 },
    { id: 'technical', name: 'Technical', icon: '💻', count: 1 }
  ],
  searchEnabled: true,
  expandBehavior: 'single',
  votingEnabled: true,
  shareEnabled: true
};

/**
 * Minimal tech support FAQ
 */
export const minimalTechExample: InteractiveFAQProps = {
  items: [
    {
      id: 'tech-1',
      question: 'System requirements?',
      answer: 'Chrome 90+, Firefox 88+, Safari 14+, Edge 90+. 4GB RAM minimum, 8GB recommended.',
      defaultOpen: true
    },
    {
      id: 'tech-2',
      question: 'API status?',
      answer: 'All systems operational. Check status.example.com for real-time updates.',
      links: [
        { text: 'Status Page', url: 'https://status.example.com', external: true }
      ]
    },
    {
      id: 'tech-3',
      question: 'Debug mode?',
      answer: 'Enable debug mode: Settings > Developer > Debug Mode. Logs available in console.'
    },
    {
      id: 'tech-4',
      question: 'Rate limiting?',
      answer: '1000 req/hour standard. 10000 req/hour premium. Headers: X-RateLimit-Remaining.'
    }
  ],
  layout: 'minimal',
  style: 'minimal',
  expandBehavior: 'multiple',
  animation: 'none',
  iconPosition: 'none',
  padding: 'sm',
  maxWidth: 'md'
};

/**
 * All examples export
 */
export const interactiveFAQExamples = {
  helpCenter: helpCenterExample,
  documentation: documentationExample,
  ecommerce: ecommerceExample,
  pricingFAQ: pricingFAQExample,
  educational: educationalExample,
  minimalTech: minimalTechExample
};