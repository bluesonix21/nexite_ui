/**
 * @component Modern FAQ Accordion
 * @description Feature-rich FAQ accordion with search, filtering, categories, and multiple layouts
 * @category sections
 * @usage faq, help, support, documentation, questions, knowledge-base
 * @style solid, outline, ghost, gradient, glass, neumorphic
 * @responsive mobile-first design, adaptive layouts, touch-friendly
 * @dependencies tailwindcss, animations, search, filtering
 * @keywords faq, accordion, questions, help, support, search, categories
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { faqAccordionTemplate } from './template';
import { FAQAccordionProps } from './types';
import { faqAccordionVariants } from './variants';

export const faqAccordionComponent: NexiteComponent<FAQAccordionProps> = {
  // Basic Information
  id: 'nx-sections-faq-accordion',
  label: 'Modern FAQ Accordion',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>`,
  description: 'FAQ accordion with search and categories',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive FAQ accordion component with rich features including instant search with highlighting, category filtering, multiple layout options (accordion, grid, masonry, tabs, timeline), interaction features (voting, sharing, copying), various styling variants (solid, gradient, glass, neumorphic), smooth animations, and full accessibility support. Perfect for help centers, documentation, support pages, and knowledge bases.',
    
    keywords: [
      // Primary keywords
      'faq', 'accordion', 'questions', 'help', 'support',
      'documentation', 'knowledge-base', 'q&a', 'answers', 'help-center',
      
      // Layout keywords
      'accordion', 'collapsible', 'expandable', 'grid', 'masonry',
      'tabs', 'timeline', 'split-view', 'categories',
      
      // Feature keywords
      'search', 'filter', 'categories', 'voting', 'sharing',
      'copy-link', 'bookmarks', 'statistics', 'analytics',
      
      // Style keywords
      'glassmorphism', 'gradient', 'neumorphic', 'minimal',
      'modern', 'clean', 'animated', 'interactive',
      
      // Use case keywords
      'help-desk', 'customer-support', 'product-faq', 'documentation',
      'troubleshooting', 'how-to', 'guides', 'tutorials'
    ],
    
    useCases: [
      'faq', 'help', 'support', 'documentation', 'questions',
      'knowledge-base', 'help-center', 'customer-service',
      'product-info', 'troubleshooting', 'guides', 'tutorials'
    ],
    
    styles: [
      'solid', 'outline', 'ghost', 'gradient', 'glass',
      'neumorphic', 'minimal', 'modern', 'clean'
    ],
    
    variants: [
      'accordion', 'grid', 'masonry', 'tabs', 'timeline',
      'with-search', 'with-categories', 'with-voting',
      'glassmorphism', 'gradient'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'I need FAQ section',
      'Create help center',
      'Add support FAQ',
      'Build documentation FAQ',
      'Make searchable FAQ',
      'Show categorized questions',
      'Display help articles',
      'Create Q&A section',
      'Add accordion FAQ',
      'Build knowledge base',
      'Show common questions',
      'Make interactive FAQ'
    ],
    
    industries: [
      'technology', 'saas', 'ecommerce', 'education', 'healthcare',
      'finance', 'consulting', 'agency', 'nonprofit', 'media',
      'retail', 'travel', 'hospitality', 'professional-services'
    ]
  },

  // Template & Rendering
  template: faqAccordionTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Frequently Asked Questions',
    subtitle: 'Find answers to common questions',
    layout: {
      type: 'accordion',
      gap: 'md',
      allowMultiple: false,
      collapsible: true
    },
    accordionStyle: {
      variant: 'solid',
      radius: 'lg',
      shadow: 'md',
      iconPosition: 'right',
      iconStyle: 'plus',
      hoverEffect: 'lift',
      activeIndicator: 'background'
    },
    animation: {
      enabled: true,
      type: 'fade',
      stagger: 100,
      expandAnimation: 'slide',
      hover: true,
      iconRotation: true
    },
    theme: 'light',
    items: [
      {
        id: '1',
        question: 'What is your return policy?',
        answer: 'We offer a 30-day return policy for all unused items in their original packaging. Simply contact our support team to initiate a return.',
        category: 'general',
        helpfulCount: 42
      },
      {
        id: '2',
        question: 'How long does shipping take?',
        answer: 'Standard shipping typically takes 5-7 business days. Express shipping options are available at checkout for 2-3 day delivery.',
        category: 'shipping',
        helpfulCount: 38
      },
      {
        id: '3',
        question: 'Do you offer international shipping?',
        answer: 'Yes, we ship to over 50 countries worldwide. International shipping rates and times vary by location.',
        category: 'shipping',
        helpfulCount: 27
      },
      {
        id: '4',
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards, PayPal, and Apple Pay. All transactions are secured with SSL encryption.',
        category: 'billing',
        helpfulCount: 35
      },
      {
        id: '5',
        question: 'How do I track my order?',
        answer: 'Once your order ships, you will receive a tracking number via email. You can also track your order in your account dashboard.',
        category: 'shipping',
        helpfulCount: 31
      }
    ]
  },

  // Variants Configuration
  variants: faqAccordionVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    search: true,
    filtering: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['items'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: '💡 How Can We Help?',
      subtitle: 'Browse our frequently asked questions or search for specific answers',
      tagline: 'Support Center',
      layout: {
        type: 'accordion',
        gap: 'lg',
        allowMultiple: true,
        collapsible: true
      },
      accordionStyle: {
        variant: 'glass',
        radius: 'xl',
        shadow: 'xl',
        iconPosition: 'right',
        iconStyle: 'plus',
        hoverEffect: 'lift',
        activeIndicator: 'background'
      },
      search: {
        enabled: true,
        placeholder: 'Type your question...',
        type: 'instant',
        highlightMatches: true,
        searchInAnswers: true,
        showResultsCount: true
      },
      filter: {
        enabled: true,
        categories: true,
        style: 'pills',
        showCount: true,
        showAll: true
      },
      animation: {
        enabled: true,
        type: 'slide',
        stagger: 100,
        expandAnimation: 'slide',
        hover: true,
        iconRotation: true,
        parallax: true
      },
      interaction: {
        enableVoting: true,
        enableCopy: true,
        contactSupport: {
          text: 'Still need help? Contact us',
          url: '/contact'
        }
      },
      theme: 'gradient',
      backgroundPattern: 'dots',
      showStats: true,
      categories: [
        { id: 'general', name: 'General', icon: '📋', count: 3 },
        { id: 'account', name: 'Account', icon: '👤', count: 2 },
        { id: 'billing', name: 'Billing', icon: '💳', count: 2 },
        { id: 'technical', name: 'Technical', icon: '🔧', count: 1 }
      ],
      items: [
        {
          id: '1',
          question: 'How do I get started with your service?',
          answer: `Getting started is easy! Follow these simple steps:
            <ol class="list-decimal list-inside mt-2 space-y-2">
              <li>Sign up for a free account</li>
              <li>Choose your plan (free trial available)</li>
              <li>Complete the onboarding process</li>
              <li>Start using our features immediately!</li>
            </ol>
            <p class="mt-3">Our team is here to help if you need any assistance.</p>`,
          category: 'general',
          featured: true,
          helpfulCount: 156,
          views: 1245,
          icon: '🚀',
          gradient: ['#667eea', '#764ba2']
        },
        {
          id: '2',
          question: 'Is my data secure?',
          answer: 'Absolutely! We use industry-standard encryption (SSL/TLS) for all data transmission and AES-256 encryption for data at rest. We are also SOC 2 Type II certified and GDPR compliant.',
          category: 'technical',
          helpfulCount: 98,
          views: 876,
          icon: '🔒',
          gradient: ['#4facfe', '#00f2fe']
        },
        {
          id: '3',
          question: 'Can I upgrade or downgrade my plan?',
          answer: 'Yes! You can change your plan at any time from your account settings. Upgrades take effect immediately, and downgrades take effect at the next billing cycle.',
          category: 'billing',
          helpfulCount: 67,
          views: 543,
          icon: '⚡',
          gradient: ['#f093fb', '#f5576c']
        },
        {
          id: '4',
          question: 'Do you offer refunds?',
          answer: "We offer a 30-day money-back guarantee for all new customers. If you're not satisfied within the first 30 days, we'll provide a full refund, no questions asked.",
          category: 'billing',
          helpfulCount: 45,
          views: 412,
          icon: '💰',
          gradient: ['#43e97b', '#38f9d7']
        },
        {
          id: '5',
          question: 'How do I reset my password?',
          answer: 'Click the "Forgot Password" link on the login page, enter your email address, and we\'ll send you a password reset link. The link expires after 24 hours for security.',
          category: 'account',
          helpfulCount: 89,
          views: 765,
          icon: '🔑',
          link: {
            text: 'Reset Password',
            url: '/reset-password'
          }
        },
        {
          id: '6',
          question: 'Can I export my data?',
          answer: 'Yes! You can export all your data at any time from the Settings > Export Data section. We support CSV, JSON, and XML formats.',
          category: 'account',
          helpfulCount: 34,
          views: 289,
          icon: '📊'
        },
        {
          id: '7',
          question: 'What integrations do you support?',
          answer: 'We integrate with 100+ popular tools including Slack, Google Workspace, Microsoft 365, Zapier, and more. Check our integrations page for the full list.',
          category: 'general',
          helpfulCount: 72,
          views: 623,
          icon: '🔗'
        },
        {
          id: '8',
          question: 'Do you have a mobile app?',
          answer: 'Yes! Our mobile app is available for both iOS and Android. Download it from the App Store or Google Play Store to access your account on the go.',
          category: 'general',
          helpfulCount: 91,
          views: 834,
          icon: '📱',
          imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600'
        }
      ]
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50',
    description: 'Modern FAQ with glassmorphism effects, search, and category filtering'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['faq', 'accordion', 'help', 'support', 'questions', 'search', 'categories']
};

export default faqAccordionComponent;

// Export types for external use
export type { 
  FAQAccordionProps, 
  FAQItem,
  FAQCategory,
  FAQSearch,
  FAQFilter,
  FAQLayout,
  FAQAnimation,
  AccordionStyle,
  FAQInteraction
} from './types';
export { faqAccordionVariants } from './variants';
export { faqAccordionTemplate } from './template';