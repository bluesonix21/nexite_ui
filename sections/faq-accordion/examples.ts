/**
 * @fileoverview Modern FAQ Accordion component usage examples
 */

import { faqAccordionComponent } from './index';

// Example 1: Help Center FAQ with Search
export const helpCenterFAQ = faqAccordionComponent.template({
  title: 'How can we help you?',
  subtitle: 'Find answers to commonly asked questions',
  tagline: 'Support Center',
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
  search: {
    enabled: true,
    placeholder: 'Search for answers...',
    type: 'instant',
    showSuggestions: true,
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
    iconRotation: true
  },
  interaction: {
    enableVoting: true,
    enableSharing: true,
    enableCopy: true,
    contactSupport: {
      text: 'Contact Support',
      url: '/support'
    }
  },
  theme: 'light',
  showStats: true,
  categories: [
    { id: 'general', name: 'General', icon: '📋', count: 5 },
    { id: 'billing', name: 'Billing', icon: '💳', count: 4 },
    { id: 'technical', name: 'Technical', icon: '🔧', count: 6 },
    { id: 'account', name: 'Account', icon: '👤', count: 3 }
  ],
  items: [
    {
      id: '1',
      question: 'How do I create an account?',
      answer: `Creating an account is simple and takes just a few minutes:
        <ol class="list-decimal list-inside mt-2 space-y-2">
          <li>Click the "Sign Up" button in the top right corner</li>
          <li>Enter your email address and create a password</li>
          <li>Verify your email by clicking the link we send you</li>
          <li>Complete your profile with your personal information</li>
        </ol>
        <p class="mt-3">Once completed, you'll have full access to all features!</p>`,
      category: 'account',
      featured: true,
      helpfulCount: 245,
      views: 1520,
      tags: ['signup', 'registration', 'account'],
      icon: '🚀'
    },
    {
      id: '2',
      question: 'What payment methods do you accept?',
      answer: `We accept a variety of payment methods to make it convenient for you:
        <ul class="list-disc list-inside mt-2 space-y-1">
          <li>Credit/Debit Cards (Visa, MasterCard, American Express)</li>
          <li>PayPal</li>
          <li>Bank Transfer</li>
          <li>Cryptocurrency (Bitcoin, Ethereum)</li>
        </ul>
        <p class="mt-3">All payments are processed securely through our payment partners.</p>`,
      category: 'billing',
      helpfulCount: 189,
      views: 980,
      tags: ['payment', 'billing', 'credit card'],
      imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600'
    },
    {
      id: '3',
      question: 'How do I reset my password?',
      answer: `To reset your password:
        <ol class="list-decimal list-inside mt-2 space-y-2">
          <li>Go to the login page</li>
          <li>Click "Forgot Password?"</li>
          <li>Enter your email address</li>
          <li>Check your email for the reset link</li>
          <li>Create a new password</li>
        </ol>`,
      category: 'account',
      helpfulCount: 156,
      views: 723,
      link: {
        text: 'Reset Password Now',
        url: '/reset-password'
      }
    },
    {
      id: '4',
      question: 'What are the system requirements?',
      answer: `Our platform works on most modern devices and browsers:
        <div class="mt-2">
          <h4 class="font-semibold">Minimum Requirements:</h4>
          <ul class="list-disc list-inside mt-1 space-y-1">
            <li>Browser: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+</li>
            <li>Operating System: Windows 10+, macOS 10.14+, Ubuntu 18.04+</li>
            <li>RAM: 4GB minimum, 8GB recommended</li>
            <li>Internet: Broadband connection (5 Mbps+)</li>
          </ul>
        </div>`,
      category: 'technical',
      helpfulCount: 134,
      views: 612,
      codeSnippet: {
        language: 'javascript',
        code: `// Check browser compatibility
if (typeof window !== 'undefined') {
  const isSupported = 'IntersectionObserver' in window;
  console.log('Browser supported:', isSupported);
}`
      }
    },
    {
      id: '5',
      question: 'How do I cancel my subscription?',
      answer: `You can cancel your subscription at any time:
        <ol class="list-decimal list-inside mt-2 space-y-2">
          <li>Go to Account Settings</li>
          <li>Click on "Subscription"</li>
          <li>Select "Cancel Subscription"</li>
          <li>Follow the prompts to confirm</li>
        </ol>
        <p class="mt-3">Note: You'll continue to have access until the end of your billing period.</p>`,
      category: 'billing',
      helpfulCount: 98,
      views: 456,
      author: {
        name: 'Support Team',
        role: 'Customer Success',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50'
      }
    }
  ]
});

// Example 2: Product FAQ with Categories
export const productFAQ = faqAccordionComponent.template({
  title: 'Frequently Asked Questions',
  subtitle: 'Everything you need to know about our product',
  layout: {
    type: 'grid',
    columns: { mobile: 1, tablet: 2, desktop: 3 },
    gap: 'lg',
    allowMultiple: true
  },
  accordionStyle: {
    variant: 'gradient',
    radius: 'xl',
    shadow: 'lg',
    iconPosition: 'left',
    iconStyle: 'chevron',
    hoverEffect: 'glow'
  },
  animation: {
    enabled: true,
    type: 'scale',
    stagger: 150,
    expandAnimation: 'fade',
    hover: true
  },
  theme: 'gradient',
  backgroundPattern: 'dots',
  items: [
    {
      id: '1',
      question: 'What makes your product unique?',
      answer: 'Our product combines cutting-edge AI technology with user-friendly design to deliver unmatched performance and ease of use.',
      icon: '✨',
      gradient: ['#667eea', '#764ba2']
    },
    {
      id: '2',
      question: 'Is there a free trial?',
      answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required.',
      icon: '🎁',
      gradient: ['#f093fb', '#f5576c']
    },
    {
      id: '3',
      question: 'How secure is my data?',
      answer: 'We use bank-level encryption and follow industry best practices to ensure your data is always secure.',
      icon: '🔒',
      gradient: ['#4facfe', '#00f2fe']
    },
    {
      id: '4',
      question: 'Can I integrate with other tools?',
      answer: 'Yes! We support integrations with 100+ popular tools including Slack, Google Workspace, and Microsoft 365.',
      icon: '🔗',
      gradient: ['#43e97b', '#38f9d7']
    },
    {
      id: '5',
      question: 'What support options are available?',
      answer: 'We offer 24/7 email support, live chat during business hours, and comprehensive documentation.',
      icon: '💬',
      gradient: ['#fa709a', '#fee140']
    },
    {
      id: '6',
      question: 'Can I upgrade or downgrade anytime?',
      answer: 'Absolutely! You can change your plan at any time, and changes take effect immediately.',
      icon: '⚡',
      gradient: ['#30cfd0', '#330867']
    }
  ]
});

// Example 3: Glassmorphism FAQ
export const glassmorphismFAQ = faqAccordionComponent.template({
  title: '🌟 Need Help?',
  subtitle: 'Quick answers to your questions',
  layout: {
    type: 'accordion',
    gap: 'lg',
    allowMultiple: true
  },
  accordionStyle: {
    variant: 'glass',
    radius: 'xl',
    shadow: 'xl',
    iconPosition: 'right',
    iconStyle: 'plus',
    hoverEffect: 'lift'
  },
  animation: {
    enabled: true,
    type: 'fade',
    stagger: 100,
    expandAnimation: 'slide',
    iconRotation: true,
    parallax: true
  },
  theme: 'glass',
  backgroundPattern: 'gradient',
  items: [
    {
      id: '1',
      question: 'How does the glassmorphism effect work?',
      answer: 'Glassmorphism uses backdrop-filter CSS property to create a frosted glass effect with blur and transparency.',
      featured: true,
      defaultOpen: true
    },
    {
      id: '2',
      question: 'Is it compatible with all browsers?',
      answer: 'Glassmorphism is supported in all modern browsers. For older browsers, we provide graceful fallbacks.'
    },
    {
      id: '3',
      question: 'Can I customize the glass intensity?',
      answer: 'Yes! You can adjust blur amount, transparency, and colors to achieve your desired glass effect.'
    }
  ]
});

// Example 4: Timeline FAQ
export const timelineFAQ = faqAccordionComponent.template({
  title: 'Project Timeline',
  subtitle: 'Key milestones and deliverables',
  layout: {
    type: 'timeline',
    gap: 'xl',
    allowMultiple: true
  },
  accordionStyle: {
    variant: 'outline',
    radius: 'lg',
    border: 'solid',
    iconPosition: 'left',
    iconStyle: 'arrow'
  },
  animation: {
    enabled: true,
    type: 'slide',
    stagger: 200,
    expandAnimation: 'fade'
  },
  theme: 'light',
  items: [
    {
      id: '1',
      question: 'Phase 1: Research & Planning',
      answer: 'Initial research, requirement gathering, and project planning. Duration: 2 weeks.',
      icon: '🔍',
      updatedAt: 'Completed'
    },
    {
      id: '2',
      question: 'Phase 2: Design & Prototyping',
      answer: 'Creating wireframes, mockups, and interactive prototypes. Duration: 3 weeks.',
      icon: '🎨',
      updatedAt: 'In Progress'
    },
    {
      id: '3',
      question: 'Phase 3: Development',
      answer: 'Building the application with all features. Duration: 8 weeks.',
      icon: '💻',
      updatedAt: 'Upcoming'
    },
    {
      id: '4',
      question: 'Phase 4: Testing & Launch',
      answer: 'Quality assurance, bug fixes, and deployment. Duration: 2 weeks.',
      icon: '🚀',
      updatedAt: 'Upcoming'
    }
  ]
});

// Example 5: Minimal FAQ
export const minimalFAQ = faqAccordionComponent.template({
  title: 'FAQ',
  layout: {
    type: 'accordion',
    gap: 'sm',
    compact: true
  },
  accordionStyle: {
    variant: 'ghost',
    radius: 'none',
    shadow: 'none',
    border: 'none',
    iconPosition: 'right',
    iconStyle: 'caret',
    hoverEffect: 'none'
  },
  animation: {
    enabled: false
  },
  theme: 'auto',
  items: [
    {
      id: '1',
      question: 'What is your refund policy?',
      answer: 'We offer a 30-day money-back guarantee on all purchases.'
    },
    {
      id: '2',
      question: 'Do you offer student discounts?',
      answer: 'Yes, students get 50% off with a valid .edu email address.'
    },
    {
      id: '3',
      question: 'How long does shipping take?',
      answer: 'Standard shipping takes 5-7 business days. Express shipping is 2-3 days.'
    },
    {
      id: '4',
      question: 'Can I change my order after placing it?',
      answer: 'You can modify or cancel your order within 24 hours of placing it.'
    }
  ]
});

// Example 6: Tabbed FAQ
export const tabbedFAQ = faqAccordionComponent.template({
  title: 'Documentation',
  subtitle: 'Comprehensive guides and references',
  layout: {
    type: 'tabs',
    stickyHeader: true
  },
  accordionStyle: {
    variant: 'solid',
    radius: 'lg',
    shadow: 'md'
  },
  animation: {
    enabled: true,
    type: 'fade',
    expandAnimation: 'none'
  },
  theme: 'light',
  items: [
    {
      id: '1',
      question: 'Getting Started',
      answer: `<h3 class="font-semibold mb-2">Quick Start Guide</h3>
        <p>Follow these steps to get up and running quickly:</p>
        <ol class="list-decimal list-inside mt-2 space-y-2">
          <li>Install the package via npm</li>
          <li>Import the components</li>
          <li>Configure your settings</li>
          <li>Start building!</li>
        </ol>`,
      icon: '🚀'
    },
    {
      id: '2',
      question: 'API Reference',
      answer: `<h3 class="font-semibold mb-2">Available Methods</h3>
        <ul class="list-disc list-inside space-y-1">
          <li><code>init()</code> - Initialize the application</li>
          <li><code>render()</code> - Render components</li>
          <li><code>update()</code> - Update state</li>
          <li><code>destroy()</code> - Clean up resources</li>
        </ul>`,
      icon: '📚'
    },
    {
      id: '3',
      question: 'Examples',
      answer: `<h3 class="font-semibold mb-2">Code Examples</h3>
        <p>Check out these practical examples:</p>
        <ul class="list-disc list-inside mt-2 space-y-1">
          <li>Basic implementation</li>
          <li>Advanced configurations</li>
          <li>Custom themes</li>
          <li>Integration patterns</li>
        </ul>`,
      icon: '💡'
    }
  ]
});

// AI Usage Examples
export const aiExamples = {
  'I need FAQ with search': helpCenterFAQ,
  'Create product FAQ grid': productFAQ,
  'Add glassmorphism FAQ': glassmorphismFAQ,
  'Build timeline FAQ': timelineFAQ,
  'Make minimal FAQ': minimalFAQ,
  'Show tabbed documentation': tabbedFAQ
};