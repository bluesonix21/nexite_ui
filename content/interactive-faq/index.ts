/**
 * @component Interactive FAQ
 * @description Accordion-style frequently asked questions section with search and filtering
 * @category content
 * @usage faq, questions, support, help, accordion, collapsible
 * @style modern, minimal, bordered, shadowed, gradient, glassmorphic, neon, brutalist
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for interactions
 * @keywords faq, accordion, questions, help, support, collapsible, expandable
 * @difficulty intermediate
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { interactiveFAQTemplate } from './template';
import { InteractiveFAQProps } from './types';
import { interactiveFAQVariants } from './variants';

export const interactiveFAQComponent: NexiteComponent<InteractiveFAQProps> = {
  // Basic Information
  id: 'nx-content-interactive-faq',
  label: 'Interactive FAQ',
  category: 'content',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>`,
  description: 'Accordion-style frequently asked questions section with search and filtering',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive FAQ component featuring accordion-style expandable items, search functionality, category filtering, voting system, and sharing capabilities. Supports multiple layouts including single column, two-column, grid, sidebar navigation, and tabbed categories. Perfect for help centers, support pages, documentation, and customer service sections.',
    keywords: [
      // Primary keywords
      'faq', 'accordion', 'questions', 'help', 'support', 'collapsible',
      
      // Feature keywords
      'expandable', 'searchable', 'filterable', 'categories', 'voting',
      'sharing', 'copy-to-clipboard', 'frequently-asked-questions', 'q&a',
      'help-center', 'support-center', 'knowledge-base',
      
      // Layout keywords
      'single-column', 'two-column', 'grid', 'sidebar', 'tabbed',
      'minimal', 'cards', 'timeline', 'accordion-menu', 'collapsible-content',
      
      // Style keywords
      'modern', 'minimal', 'bordered', 'shadowed', 'gradient',
      'glassmorphic', 'neon', 'brutalist', 'clean-design', 'professional',
      
      // Use case keywords
      'customer-support', 'documentation', 'help-section', 'troubleshooting',
      'user-guide', 'product-questions', 'service-faq', 'website-faq'
    ],
    
    useCases: [
      'faq', 'questions', 'support', 'help', 'accordion', 'collapsible',
      'help-center', 'support-page', 'documentation', 'knowledge-base',
      'customer-service', 'troubleshooting', 'user-guide'
    ],
    
    styles: [
      'modern', 'minimal', 'bordered', 'shadowed', 'gradient',
      'glassmorphic', 'neon', 'brutalist'
    ],
    
    variants: [
      'single', 'two-column', 'grid', 'sidebar', 'tabbed',
      'minimal', 'cards', 'timeline'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'Add FAQ section',
      'Create help center',
      'Add accordion FAQ',
      'Create support page',
      'Add questions section',
      'Create knowledge base',
      'Add collapsible FAQ',
      'Create Q&A section',
      'Add help documentation',
      'Create troubleshooting guide',
      'Add customer support',
      'Create user guide'
    ],
    
    industries: [
      'saas', 'e-commerce', 'education', 'healthcare', 'finance',
      'technology', 'corporate', 'startup', 'agency', 'nonprofit'
    ]
  },

  // Template & Rendering
  template: interactiveFAQTemplate,
  
  // Default Props
  defaultProps: {
    items: [
      {
        id: 'faq-1',
        question: 'What is your refund policy?',
        answer: 'We offer a 30-day money-back guarantee for all our products. If you\'re not satisfied with your purchase, you can request a full refund within 30 days of the purchase date.',
        category: 'Billing',
        featured: true,
        badge: {
          text: 'Popular',
          variant: 'popular'
        }
      },
      {
        id: 'faq-2',
        question: 'How do I reset my password?',
        answer: 'To reset your password, click on the "Forgot Password" link on the login page. Enter your email address, and we\'ll send you instructions to reset your password.',
        category: 'Account',
        links: [
          { text: 'Reset Password', url: '/reset-password', external: false },
          { text: 'Contact Support', url: '/support', external: false }
        ]
      },
      {
        id: 'faq-3',
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for enterprise customers.',
        category: 'Billing'
      },
      {
        id: 'faq-4',
        question: 'Can I upgrade or downgrade my plan?',
        answer: 'Yes, you can upgrade or downgrade your plan at any time from your account settings. Changes will be reflected in your next billing cycle.',
        category: 'Billing'
      },
      {
        id: 'faq-5',
        question: 'How secure is my data?',
        answer: 'We take security very seriously. All data is encrypted at rest and in transit using industry-standard encryption protocols. We are SOC 2 Type II certified and comply with GDPR regulations.',
        category: 'Security',
        badge: {
          text: 'Important',
          variant: 'warning'
        }
      }
    ],
    layout: 'single',
    style: 'modern',
    expandBehavior: 'single',
    animation: 'slide',
    animationDuration: 300,
    showCategories: false,
    searchEnabled: true,
    searchPlaceholder: 'Search for answers...',
    showSearchIcon: true,
    expandIcon: 'chevron',
    iconPosition: 'right',
    showNumbers: false,
    votingEnabled: false,
    showRelatedLinks: true,
    copyEnabled: false,
    shareEnabled: false,
    gap: 'normal',
    padding: 'lg',
    maxWidth: 'xl',
    highlightOnHover: false,
    showDividers: false
  },

  // Variants Configuration
  variants: interactiveFAQVariants,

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
  requiredProps: ['items'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Frequently Asked Questions',
      subtitle: 'Help Center',
      description: 'Find answers to common questions about our products and services',
      items: [
        {
          id: 'demo-1',
          question: 'How do I get started with your platform?',
          answer: 'Getting started is easy! Simply sign up for a free account, complete the onboarding process, and you\'ll have access to all our features. We also provide comprehensive documentation and video tutorials to help you get the most out of our platform.',
          category: 'Getting Started',
          featured: true,
          badge: {
            text: 'Most Asked',
            variant: 'primary'
          },
          links: [
            { text: 'Quick Start Guide', url: '/docs/quickstart', external: false },
            { text: 'Video Tutorials', url: '/tutorials', external: false }
          ],
          votes: 245
        },
        {
          id: 'demo-2',
          question: 'What integrations do you support?',
          answer: 'We support integrations with over 100+ popular tools including Slack, Google Workspace, Microsoft 365, Salesforce, HubSpot, Zapier, and many more. You can also use our API to build custom integrations.',
          category: 'Integrations',
          badge: {
            text: 'Updated',
            variant: 'new'
          },
          votes: 189
        },
        {
          id: 'demo-3',
          question: 'Is there a free trial available?',
          answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required. After the trial ends, you can choose the plan that best fits your needs.',
          category: 'Billing',
          featured: true,
          votes: 312
        },
        {
          id: 'demo-4',
          question: 'How do I cancel my subscription?',
          answer: 'You can cancel your subscription at any time from your account settings. Your access will continue until the end of your current billing period. We\'ll also send you a confirmation email with details.',
          category: 'Billing',
          links: [
            { text: 'Cancellation Policy', url: '/policies/cancellation', external: false }
          ],
          votes: 67
        },
        {
          id: 'demo-5',
          question: 'What kind of support do you offer?',
          answer: 'We offer multiple support channels: 24/7 email support for all plans, live chat support for Pro plans, and dedicated account managers for Enterprise customers. We also have an extensive knowledge base and community forum.',
          category: 'Support',
          badge: {
            text: '24/7',
            variant: 'success'
          },
          votes: 156
        },
        {
          id: 'demo-6',
          question: 'Can I export my data?',
          answer: 'Absolutely! You own your data and can export it at any time. We support various export formats including CSV, JSON, and PDF. You can export individual records or your entire database.',
          category: 'Data Management',
          votes: 98
        },
        {
          id: 'demo-7',
          question: 'Do you offer custom enterprise solutions?',
          answer: 'Yes, we offer custom enterprise solutions tailored to your specific needs. This includes custom features, dedicated infrastructure, SLAs, and priority support. Contact our sales team to discuss your requirements.',
          category: 'Enterprise',
          badge: {
            text: 'Enterprise',
            variant: 'warning'
          },
          links: [
            { text: 'Contact Sales', url: '/contact/sales', external: false },
            { text: 'Enterprise Features', url: '/enterprise', external: false }
          ],
          votes: 43
        },
        {
          id: 'demo-8',
          question: 'Is my data secure and private?',
          answer: 'Security and privacy are our top priorities. We use bank-level encryption, regular security audits, and comply with GDPR, CCPA, and SOC 2 Type II standards. Your data is never shared with third parties without your explicit consent.',
          category: 'Security',
          featured: true,
          badge: {
            text: 'Certified',
            variant: 'success'
          },
          votes: 423
        }
      ],
      layout: 'sidebar',
      style: 'modern',
      expandBehavior: 'single',
      animation: 'slide',
      showCategories: true,
      categories: [
        {
          id: 'getting-started',
          name: 'Getting Started',
          description: 'Learn the basics',
          icon: '🚀',
          count: 8
        },
        {
          id: 'billing',
          name: 'Billing',
          description: 'Pricing and payments',
          icon: '💳',
          count: 12
        },
        {
          id: 'integrations',
          name: 'Integrations',
          description: 'Connect your tools',
          icon: '🔗',
          count: 15
        },
        {
          id: 'support',
          name: 'Support',
          description: 'Get help',
          icon: '💬',
          count: 6
        },
        {
          id: 'security',
          name: 'Security',
          description: 'Data protection',
          icon: '🔒',
          count: 9
        },
        {
          id: 'enterprise',
          name: 'Enterprise',
          description: 'Business solutions',
          icon: '🏢',
          count: 5
        }
      ],
      searchEnabled: true,
      searchPlaceholder: 'Search FAQs...',
      showSearchIcon: true,
      filterEnabled: true,
      showItemCount: true,
      expandIcon: 'chevron',
      iconPosition: 'right',
      showNumbers: false,
      votingEnabled: true,
      showRelatedLinks: true,
      copyEnabled: true,
      shareEnabled: true,
      showLastUpdated: true,
      lastUpdated: 'January 16, 2024',
      gap: 'normal',
      padding: 'xl',
      maxWidth: '2xl',
      smoothScroll: true,
      highlightOnHover: true,
      showDividers: false,
      stickyHeader: true,
      showCTA: true,
      cta: {
        title: 'Still have questions?',
        description: 'Can\'t find the answer you\'re looking for? Our support team is here to help.',
        buttonText: 'Contact Support',
        buttonHref: '/contact',
        buttonVariant: 'primary'
      },
      responsive: {
        mobile: {
          layout: 'single',
          expandBehavior: 'single',
          hideSearch: false
        },
        tablet: {
          layout: 'single',
          columns: 1
        }
      }
    },
    containerClasses: '',
    description: 'Comprehensive FAQ section with search, categories, voting, and sharing capabilities'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['faq', 'accordion', 'questions', 'help', 'support', 'collapsible', 'expandable', 'content']
};

export default interactiveFAQComponent;

// Export types for external use
export type { 
  InteractiveFAQProps, 
  FAQItem,
  FAQCategory,
  FAQLayout,
  FAQStyle,
  ExpandBehavior,
  AnimationType
} from './types';
export { interactiveFAQVariants } from './variants';
export { interactiveFAQTemplate } from './template';