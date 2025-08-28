/**
 * @component FAQ Section
 * @description Professional FAQ sections with search functionality, categorization, and accordion interactions
 * @category sections
 * @usage help-page, support-page, documentation, landing-page, product-page, customer-service
 * @style modern, classic, minimal, corporate, creative, outline, filled, flat
 * @responsive mobile-first design, adaptive layouts, touch-friendly interactions, collapsible content
 * @dependencies tailwindcss, accordion-functionality, search-features, category-filtering
 * @keywords faq, questions, answers, help, support, accordion, search, categories, documentation
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { faqTemplate } from './template';
import { FAQProps } from './types';
import { faqVariants } from './variants';

export const faqComponent: NexiteComponent<FAQProps> = {
  // Basic Information
  id: 'nx-sections-faq',
  label: 'FAQ Section',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01"/>
  </svg>`,
  description: 'Professional FAQ sections with search, categorization, and interactive accordion features',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive FAQ (Frequently Asked Questions) section component designed for excellent user experience. Features multiple layout variants (accordion, grid, list, cards, masonry, tabs, search, minimal, grouped, sidebar), advanced search functionality with fuzzy search and highlighting, category filtering, voting system, contact support integration, and analytics tracking. Perfect for help centers, support pages, documentation, and customer service.',
    
    keywords: [
      // Primary keywords
      'faq', 'questions', 'answers', 'help', 'support', 'accordion',
      
      // Question types
      'frequently-asked-questions', 'common-questions', 'help-articles',
      'knowledge-base', 'documentation', 'troubleshooting', 'how-to',
      
      // Layout keywords  
      'accordion', 'collapsible', 'expandable', 'grid', 'list', 'cards',
      'masonry', 'tabs', 'grouped', 'sidebar', 'search-focused',
      
      // Search keywords
      'search', 'filter', 'find', 'lookup', 'query', 'searchable',
      'fuzzy-search', 'instant-search', 'search-highlighting', 'auto-complete',
      
      // Category keywords
      'categories', 'groups', 'topics', 'sections', 'organize',
      'classification', 'taxonomy', 'filtering', 'sorting',
      
      // Interactive keywords
      'click-to-expand', 'toggle', 'show-hide', 'collapsible-content',
      'expand-collapse', 'accordion-behavior', 'interactive-faq',
      
      // Support keywords
      'customer-support', 'help-center', 'knowledge-base', 'self-service',
      'documentation', 'user-guide', 'manual', 'instructions',
      
      // Features keywords
      'voting', 'rating', 'helpful', 'feedback', 'contact-support',
      'related-questions', 'popular-questions', 'recent-updates',
      
      // Style keywords
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'outline', 'filled', 'flat', 'professional', 'clean',
      
      // Analytics keywords
      'tracking', 'analytics', 'metrics', 'user-behavior',
      'click-tracking', 'search-analytics', 'popular-searches',
      
      // Accessibility keywords
      'accessible', 'screen-reader', 'keyboard-navigation',
      'aria-labels', 'semantic-html', 'focus-management'
    ],
    
    useCases: [
      'help-page', 'support-page', 'documentation', 'landing-page',
      'product-page', 'service-page', 'onboarding', 'troubleshooting',
      'knowledge-base', 'customer-service', 'user-guide', 'manual'
    ],
    
    styles: [
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'outline', 'filled', 'flat', 'professional', 'clean'
    ],
    
    variants: [
      // Layout variants
      'accordion', 'grid', 'list', 'cards', 'masonry',
      'tabs', 'search', 'minimal', 'grouped', 'sidebar',
      
      // Style variants
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'outline', 'filled', 'flat',
      
      // Theme variants
      'light', 'dark', 'neutral', 'primary', 'colorful',
      'monochrome', 'branded',
      
      // Feature variants
      'searchable', 'categorized', 'votable', 'collapsible',
      'numbered', 'dated', 'badged'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-hero',
      'nx-sections-cta',
      'nx-sections-testimonials',
      'nx-forms-contact'
    ],
    
    intents: [
      'I need FAQ section',
      'Add frequently asked questions',
      'Create help section',
      'Add support questions',
      'Create question accordion',
      'Show FAQ list',
      'Add help articles',
      'Create knowledge base',
      'Add customer support',
      'Show common questions',
      'Create searchable FAQ',
      'Add question categories',
      'Show help documentation',
      'Create support center',
      'Add troubleshooting guide',
      'Show product FAQ',
      'Create service questions',
      'Add user help',
      'Show documentation',
      'Create support articles',
      'Add question search',
      'Show help topics',
      'Create FAQ accordion',
      'Add expandable questions',
      'Show collapsible FAQ',
      'Create question grid',
      'Add FAQ cards',
      'Show question list',
      'Create help center',
      'Add support documentation',
      'Show customer questions',
      'Create FAQ database',
      'Add question filtering',
      'Show categorized FAQ',
      'Create support FAQ',
      'Add help questions',
      'Show user guide',
      'Create question answers',
      'Add FAQ search',
      'Show help content'
    ],
    
    industries: [
      'saas', 'startup', 'technology', 'software', 'consulting',
      'ecommerce', 'education', 'healthcare', 'finance', 'support',
      'documentation', 'service', 'platform', 'enterprise', 'business',
      'nonprofit', 'government', 'agency', 'media', 'communication'
    ],
    
    contentTypes: [
      'help-articles', 'support-questions', 'user-guides', 'troubleshooting',
      'how-to-guides', 'documentation', 'knowledge-base', 'customer-support',
      'product-questions', 'service-faq', 'technical-support'
    ]
  },

  // Template & Rendering
  template: faqTemplate,
  
  // Default Props - User-friendly defaults
  defaultProps: {
    title: 'Frequently Asked Questions',
    subtitle: 'Find answers to common questions',
    description: 'Can\'t find what you\'re looking for? Contact our support team for personalized help.',
    faqs: [
      {
        id: 'getting-started',
        question: 'How do I get started?',
        answer: 'Getting started is easy! Simply create an account, complete your profile, and you\'ll have access to all our features. Our onboarding guide will walk you through the basic setup process step by step.',
        category: 'general',
        icon: 'help-circle',
        keywords: ['start', 'begin', 'setup', 'account', 'onboarding'],
        defaultExpanded: false
      },
      {
        id: 'pricing-plans',
        question: 'What pricing plans do you offer?',
        answer: 'We offer flexible pricing plans to suit different needs:<ul><li><strong>Free Plan:</strong> Perfect for individuals with basic features</li><li><strong>Pro Plan:</strong> Advanced features for growing teams</li><li><strong>Enterprise:</strong> Custom solutions for large organizations</li></ul>You can upgrade or downgrade at any time.',
        category: 'billing',
        icon: 'credit-card',
        keywords: ['price', 'cost', 'plans', 'billing', 'subscription'],
        featured: true
      },
      {
        id: 'cancel-subscription',
        question: 'Can I cancel my subscription at any time?',
        answer: 'Yes, you can cancel your subscription at any time from your account settings. When you cancel, you\'ll continue to have access to premium features until the end of your current billing period. No cancellation fees apply.',
        category: 'billing',
        icon: 'x',
        keywords: ['cancel', 'stop', 'subscription', 'billing', 'refund']
      },
      {
        id: 'data-security',
        question: 'How do you protect my data?',
        answer: 'We take data security seriously. Your data is encrypted both in transit and at rest using industry-standard AES-256 encryption. We comply with GDPR, SOC 2, and other security standards. Regular security audits ensure your information remains protected.',
        category: 'security',
        icon: 'shield-check',
        keywords: ['security', 'privacy', 'protection', 'encryption', 'gdpr'],
        featured: true
      },
      {
        id: 'customer-support',
        question: 'How can I contact customer support?',
        answer: 'Our support team is here to help! You can reach us through:<ul><li>Email: support@company.com</li><li>Live chat: Available 24/7 in your dashboard</li><li>Phone: +1 (555) 123-4567 (business hours)</li></ul>We typically respond to emails within 2 hours during business days.',
        category: 'support',
        icon: 'message-circle',
        keywords: ['contact', 'support', 'help', 'email', 'chat', 'phone'],
        supportContact: {
          text: 'Contact Support Now',
          href: '/contact'
        }
      },
      {
        id: 'integrations',
        question: 'What integrations are available?',
        answer: 'We integrate with popular tools including Slack, Google Workspace, Microsoft 365, Salesforce, HubSpot, Zapier, and many more. Our API also allows custom integrations. Check our integrations page for the complete list.',
        category: 'features',
        icon: 'grid',
        keywords: ['integrations', 'api', 'slack', 'google', 'salesforce']
      }
    ],
    categories: [
      {
        id: 'general',
        name: 'General',
        description: 'Basic questions about our service',
        icon: 'help-circle',
        count: 2
      },
      {
        id: 'billing',
        name: 'Billing & Pricing',
        description: 'Questions about plans and payments',
        icon: 'credit-card',
        count: 2
      },
      {
        id: 'security',
        name: 'Security & Privacy',
        description: 'Data protection and security',
        icon: 'shield-check',
        count: 1
      },
      {
        id: 'support',
        name: 'Support',
        description: 'Getting help and contact info',
        icon: 'message-circle',
        count: 1
      },
      {
        id: 'features',
        name: 'Features',
        description: 'Product features and capabilities',
        icon: 'grid',
        count: 1
      }
    ],
    variant: 'accordion',
    style: 'modern',
    theme: 'light',
    textAlign: 'left',
    maxWidth: 'lg',
    search: {
      enabled: true,
      placeholder: 'Search frequently asked questions...',
      searchCategories: true,
      fuzzySearch: true,
      minChars: 2,
      highlightResults: true,
      debounceDelay: 300,
      showStats: true
    },
    filter: {
      enableCategoryFilter: true,
      showFeaturedFirst: true,
      position: 'top',
      style: 'buttons'
    },
    allowMultipleOpen: true,
    showNumbers: false,
    showLastUpdated: false,
    showCategoryBadges: true,
    enableSharing: false,
    enableVoting: true,
    animated: true,
    enableHover: true,
    contactSupport: {
      title: 'Still need help?',
      description: 'Our support team is available 24/7 to assist you with any questions.',
      cta: {
        text: 'Contact Support',
        href: '/contact'
      },
      methods: [
        {
          type: 'email',
          label: 'Email Support',
          value: 'support@company.com',
          icon: 'mail'
        },
        {
          type: 'chat',
          label: 'Live Chat',
          value: 'Available 24/7',
          icon: 'message-square'
        }
      ]
    },
    helpCenter: {
      text: 'Visit Help Center',
      href: '/help',
      icon: 'book-open'
    },
    showStats: {
      totalQuestions: true,
      lastUpdated: true
    },
    spacing: {
      section: 'normal',
      items: 'normal'
    },
    enableStructuredData: true,
    sectionId: 'faq'
  },

  // Variants Configuration
  variants: faqVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    search: true,
    categories: true,
    animations: true,
    responsive: true,
    voting: true,
    contact: true,
    analytics: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'accordion', 'search', 'filtering'],
  responsive: true,
  requiredProps: ['faqs'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'How can we help you?',
      subtitle: 'Find quick answers to common questions',
      description: 'Browse our comprehensive FAQ or use the search function to find specific information. Can\'t find what you need? Our support team is here to help!',
      faqs: [
        {
          id: 'demo-account',
          question: 'How do I create an account?',
          answer: 'Creating an account is simple and takes less than 2 minutes. Click the "Sign Up" button, enter your email address, create a secure password, and verify your email. You\'ll then have immediate access to all free features and can explore our premium options.',
          category: 'account',
          icon: 'user-plus',
          keywords: ['account', 'signup', 'register', 'create'],
          defaultExpanded: true,
          featured: true
        },
        {
          id: 'demo-features',
          question: 'What features are included in the free plan?',
          answer: 'Our free plan includes:<ul class="list-disc list-inside mt-2 space-y-1"><li>Up to 3 projects</li><li>Basic dashboard and analytics</li><li>Community support</li><li>5GB storage</li><li>Standard templates</li></ul>You can upgrade to unlock unlimited projects, priority support, and advanced features.',
          category: 'features',
          icon: 'star',
          keywords: ['free', 'features', 'plan', 'included'],
          featured: true
        },
        {
          id: 'demo-upgrade',
          question: 'How do I upgrade my plan?',
          answer: 'Upgrading is easy! Go to your account settings, select "Billing & Plans," choose your desired plan, and complete the payment process. Your new features will be activated immediately, and you\'ll only pay the prorated amount for the current billing period.',
          category: 'billing',
          icon: 'arrow-up',
          keywords: ['upgrade', 'plan', 'billing', 'payment']
        },
        {
          id: 'demo-security',
          question: 'Is my data secure and private?',
          answer: 'Absolutely! We use bank-level security with 256-bit SSL encryption to protect your data. We\'re fully GDPR compliant, undergo regular security audits, and never share your personal information with third parties. Your privacy and security are our top priorities.',
          category: 'security',
          icon: 'shield',
          keywords: ['security', 'privacy', 'encryption', 'gdpr', 'protection'],
          featured: true
        },
        {
          id: 'demo-support',
          question: 'What support options are available?',
          answer: 'We offer multiple support channels:<ul class="list-disc list-inside mt-2 space-y-1"><li><strong>24/7 Live Chat:</strong> Instant help from our support team</li><li><strong>Email Support:</strong> Detailed responses within 2 hours</li><li><strong>Help Center:</strong> Comprehensive guides and tutorials</li><li><strong>Video Tutorials:</strong> Step-by-step visual guides</li></ul>Premium users get priority support with faster response times.',
          category: 'support',
          icon: 'help-circle',
          keywords: ['support', 'help', 'contact', 'chat', 'email'],
          supportContact: {
            text: 'Get Help Now',
            href: '/support'
          }
        },
        {
          id: 'demo-mobile',
          question: 'Is there a mobile app available?',
          answer: 'Yes! Our mobile apps are available for both iOS and Android devices. You can access all core features on mobile, sync data across devices, and receive push notifications. Download from the App Store or Google Play Store.',
          category: 'features',
          icon: 'smartphone',
          keywords: ['mobile', 'app', 'ios', 'android', 'download']
        }
      ],
      categories: [
        {
          id: 'account',
          name: 'Account & Setup',
          description: 'Getting started and account management',
          icon: 'user',
          count: 1
        },
        {
          id: 'features',
          name: 'Features & Plans',
          description: 'Product features and subscription plans',
          icon: 'star',
          count: 2
        },
        {
          id: 'billing',
          name: 'Billing & Payments',
          description: 'Subscription and payment questions',
          icon: 'credit-card',
          count: 1
        },
        {
          id: 'security',
          name: 'Security & Privacy',
          description: 'Data protection and security measures',
          icon: 'shield',
          count: 1
        },
        {
          id: 'support',
          name: 'Support & Help',
          description: 'Getting assistance and help resources',
          icon: 'help-circle',
          count: 1
        }
      ],
      variant: 'accordion',
      style: 'modern',
      theme: 'primary',
      search: {
        enabled: true,
        placeholder: 'Search your question here...',
        fuzzySearch: true,
        highlightResults: true,
        showStats: true
      },
      filter: {
        enableCategoryFilter: true,
        style: 'chips',
        showFeaturedFirst: true
      },
      allowMultipleOpen: true,
      showCategoryBadges: true,
      enableVoting: true,
      animated: true,
      contactSupport: {
        title: 'Need more help?',
        description: 'Our expert support team is available 24/7 to provide personalized assistance.',
        cta: {
          text: 'Contact Our Team',
          href: '/contact'
        },
        methods: [
          {
            type: 'chat',
            label: 'Live Chat',
            value: 'Average response: < 1 min',
            icon: 'message-square'
          },
          {
            type: 'email',
            label: 'Email Support',
            value: 'support@company.com',
            icon: 'mail'
          },
          {
            type: 'phone',
            label: 'Phone Support',
            value: '+1 (555) 123-4567',
            icon: 'phone'
          }
        ]
      },
      helpCenter: {
        text: 'Browse Help Center',
        href: '/help-center',
        icon: 'book-open'
      },
      showStats: {
        totalQuestions: true,
        averageReadTime: true,
        lastUpdated: true
      },
      spacing: {
        section: 'normal',
        items: 'normal'
      }
    },
    containerClasses: 'bg-background',
    description: 'Interactive FAQ section with search, category filtering, and comprehensive support options'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['faq', 'questions', 'answers', 'help', 'support', 'accordion', 'search', 'professional']
};

export default faqComponent;

// Export types for external use
export type { 
  FAQProps, 
  FAQItem,
  FAQCategory,
  FAQVariant, 
  FAQStyle, 
  FAQTheme,
  FAQSearch,
  FAQFilter
} from './types';
export { faqVariants } from './variants';
export { faqTemplate } from './template';