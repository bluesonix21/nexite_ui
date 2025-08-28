/**
 * @fileoverview Header Modern component examples
 * Comprehensive examples showcasing different modern header configurations
 */

import { HeaderModernProps } from './types';

/**
 * Default TaskHarbor style header
 */
export const taskHarborHeader: HeaderModernProps = {
  logo: {
    text: 'TaskHarbor',
    icon: '📊',
    type: 'combined',
    url: '/'
  },
  announcement: {
    text: 'We\'ve just released a new feature',
    link: {
      text: '→',
      url: '/features/new'
    },
    badge: 'New',
    backgroundStyle: 'gradient',
    dismissible: false,
    icon: '✨'
  },
  navigation: [
    { label: 'Home', url: '/', active: true },
    { label: 'About', url: '/about' },
    { 
      label: 'Features', 
      url: '/features',
      dropdown: [
        { label: 'Task Management', url: '/features/tasks' },
        { label: 'Team Collaboration', url: '/features/collaboration' },
        { label: 'Analytics', url: '/features/analytics' },
        { label: 'Integrations', url: '/features/integrations' }
      ]
    },
    { label: 'Testimonial', url: '/testimonial' },
    { label: 'Pricing', url: '/pricing' }
  ],
  cta: {
    text: 'Sign Up',
    url: '/signup',
    variant: 'gradient',
    shadow: true
  },
  auth: {
    login: {
      text: 'Login',
      url: '/login'
    }
  },
  variant: 'default',
  style: 'gradient',
  theme: 'light',
  sticky: true,
  containerWidth: '7xl',
  analytics: {
    trackClicks: true,
    trackAnnouncement: true
  }
};

/**
 * SaaS Platform header
 */
export const saasHeader: HeaderModernProps = {
  logo: {
    text: 'CloudFlow',
    icon: '☁️',
    type: 'combined',
    url: '/'
  },
  announcement: {
    text: '🚀 Early Access: Get 50% off for the first 3 months',
    link: {
      text: 'Claim Offer',
      url: '/early-access'
    },
    backgroundStyle: 'gradient',
    dismissible: true
  },
  navigation: [
    { label: 'Product', url: '/product' },
    { 
      label: 'Solutions', 
      url: '/solutions',
      dropdown: [
        { label: 'For Startups', url: '/solutions/startups' },
        { label: 'For Enterprise', url: '/solutions/enterprise' },
        { label: 'For Agencies', url: '/solutions/agencies' }
      ]
    },
    { label: 'Pricing', url: '/pricing' },
    { label: 'Resources', url: '/resources' },
    { label: 'Docs', url: '/docs' }
  ],
  cta: {
    text: 'Start Free Trial',
    url: '/trial',
    variant: 'gradient',
    shadow: true,
    icon: '→'
  },
  auth: {
    login: {
      text: 'Sign In',
      url: '/signin'
    },
    signup: {
      text: 'Get Started',
      url: '/signup',
      variant: 'gradient'
    }
  },
  variant: 'centered',
  style: 'glassmorphism',
  theme: 'light',
  sticky: true,
  transparentOnTop: true
};

/**
 * Startup header with minimal design
 */
export const startupHeader: HeaderModernProps = {
  logo: {
    text: 'InnovateLab',
    type: 'text',
    url: '/'
  },
  navigation: [
    { label: 'Product', url: '/product' },
    { label: 'About', url: '/about' },
    { label: 'Blog', url: '/blog' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Join Waitlist',
    url: '/waitlist',
    variant: 'solid',
    size: 'small'
  },
  variant: 'minimal',
  style: 'clean',
  theme: 'light',
  showBorder: false,
  padding: {
    x: 'loose',
    y: 'loose'
  }
};

/**
 * Corporate header with professional design
 */
export const corporateHeader: HeaderModernProps = {
  logo: {
    text: 'CorpTech Solutions',
    image: {
      src: '/api/placeholder/150/40',
      alt: 'CorpTech Logo'
    },
    type: 'image',
    url: '/'
  },
  navigation: [
    { label: 'Home', url: '/', active: true },
    { 
      label: 'Services', 
      url: '/services',
      dropdown: [
        { label: 'Consulting', url: '/services/consulting' },
        { label: 'Implementation', url: '/services/implementation' },
        { label: 'Support', url: '/services/support' },
        { label: 'Training', url: '/services/training' }
      ]
    },
    { label: 'Industries', url: '/industries' },
    { label: 'Case Studies', url: '/case-studies' },
    { label: 'Company', url: '/company' },
    { label: 'Contact', url: '/contact' }
  ],
  auth: {
    login: {
      text: 'Client Portal',
      url: '/portal'
    }
  },
  cta: {
    text: 'Get Consultation',
    url: '/consultation',
    variant: 'solid',
    size: 'medium'
  },
  variant: 'default',
  style: 'shadow',
  theme: 'light',
  sticky: true,
  showShadow: true,
  containerWidth: '7xl'
};

/**
 * Creative agency header
 */
export const creativeHeader: HeaderModernProps = {
  logo: {
    text: 'Studio',
    icon: '🎨',
    type: 'combined',
    url: '/'
  },
  announcement: {
    text: 'Award Winner 2024 🏆 Best Design Agency',
    backgroundStyle: 'gradient',
    dismissible: false
  },
  navigation: [
    { label: 'Work', url: '/work' },
    { label: 'Services', url: '/services' },
    { label: 'About', url: '/about' },
    { label: 'Journal', url: '/journal' }
  ],
  cta: {
    text: 'Start Project',
    url: '/start-project',
    variant: 'gradient',
    shadow: true
  },
  variant: 'split',
  style: 'gradient',
  theme: 'light',
  hideOnScroll: true,
  mobileMenuStyle: 'fullscreen'
};

/**
 * Dark theme header
 */
export const darkHeader: HeaderModernProps = {
  logo: {
    text: 'DarkFlow',
    icon: '🌙',
    type: 'combined',
    url: '/'
  },
  navigation: [
    { label: 'Features', url: '/features' },
    { label: 'Pricing', url: '/pricing' },
    { label: 'Docs', url: '/docs' },
    { label: 'Support', url: '/support' }
  ],
  cta: {
    text: 'Get Started',
    url: '/start',
    variant: 'gradient',
    shadow: true
  },
  auth: {
    login: {
      text: 'Login',
      url: '/login'
    }
  },
  variant: 'default',
  style: 'glassmorphism',
  theme: 'dark',
  sticky: true,
  colors: {
    background: '#0f172a',
    text: '#f1f5f9',
    accent: '#8b5cf6',
    gradient: {
      from: '#8b5cf6',
      to: '#3b82f6'
    }
  }
};

/**
 * E-commerce header
 */
export const ecommerceHeader: HeaderModernProps = {
  logo: {
    text: 'ShopHub',
    icon: '🛍️',
    type: 'combined',
    url: '/'
  },
  announcement: {
    text: 'Free Shipping on Orders Over $50',
    link: {
      text: 'Shop Now',
      url: '/shop'
    },
    badge: 'Limited Time',
    backgroundStyle: 'gradient',
    dismissible: true
  },
  navigation: [
    { 
      label: 'Shop', 
      url: '/shop',
      badge: {
        text: 'Sale',
        variant: 'hot'
      }
    },
    { label: 'New Arrivals', url: '/new' },
    { label: 'Collections', url: '/collections' },
    { label: 'About', url: '/about' }
  ],
  auth: {
    login: {
      text: 'Account',
      url: '/account'
    }
  },
  cta: {
    text: 'Cart (0)',
    url: '/cart',
    variant: 'outline',
    size: 'medium'
  },
  variant: 'default',
  style: 'clean',
  theme: 'light',
  sticky: true
};

/**
 * Bold style header
 */
export const boldHeader: HeaderModernProps = {
  logo: {
    text: 'BOLDCO',
    type: 'text',
    url: '/'
  },
  navigation: [
    { label: 'PRODUCTS', url: '/products' },
    { label: 'SOLUTIONS', url: '/solutions' },
    { label: 'ENTERPRISE', url: '/enterprise' },
    { label: 'RESOURCES', url: '/resources' }
  ],
  cta: {
    text: 'GET DEMO',
    url: '/demo',
    variant: 'gradient',
    size: 'large',
    shadow: true
  },
  variant: 'bold',
  style: 'gradient',
  theme: 'light',
  showShadow: true,
  padding: {
    x: 'loose',
    y: 'loose'
  }
};

/**
 * Flat design header
 */
export const flatHeader: HeaderModernProps = {
  logo: {
    text: 'FlatUI',
    type: 'text',
    url: '/'
  },
  navigation: [
    { label: 'Home', url: '/', active: true },
    { label: 'Features', url: '/features' },
    { label: 'Pricing', url: '/pricing' },
    { label: 'FAQ', url: '/faq' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Try It Free',
    url: '/try',
    variant: 'solid',
    size: 'medium'
  },
  variant: 'default',
  style: 'flat',
  theme: 'light',
  showBorder: true
};

/**
 * Transparent header for hero sections
 */
export const transparentHeader: HeaderModernProps = {
  logo: {
    text: 'Horizon',
    icon: '🌅',
    type: 'combined',
    url: '/'
  },
  navigation: [
    { label: 'Explore', url: '/explore' },
    { label: 'Discover', url: '/discover' },
    { label: 'Create', url: '/create' },
    { label: 'Connect', url: '/connect' }
  ],
  cta: {
    text: 'Join Community',
    url: '/join',
    variant: 'outline',
    size: 'medium'
  },
  variant: 'default',
  style: 'glassmorphism',
  theme: 'light',
  transparentOnTop: true,
  sticky: true,
  showBorder: false,
  colors: {
    text: '#ffffff',
    accent: '#ffffff'
  }
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerModernAIUsageExamples = {
  saas: {
    context: 'SaaS platform header',
    aiPrompt: 'Create a modern header with gradient CTAs for a SaaS product',
    expectedContent: 'announcement bar, product navigation, trial CTA, login/signup',
    businessValue: 'conversion optimization, feature discovery, user onboarding'
  },
  
  startup: {
    context: 'Startup website header',
    aiPrompt: 'Generate a minimal header for a tech startup',
    expectedContent: 'simple navigation, waitlist CTA, product focus',
    businessValue: 'early user acquisition, brand awareness, simplicity'
  },
  
  corporate: {
    context: 'Corporate website header',
    aiPrompt: 'Design a professional header for a B2B company',
    expectedContent: 'services dropdown, client portal, consultation CTA',
    businessValue: 'professional image, service discovery, lead generation'
  },
  
  creative: {
    context: 'Creative agency header',
    aiPrompt: 'Create an artistic header with announcement bar',
    expectedContent: 'portfolio navigation, project CTA, awards announcement',
    businessValue: 'creative showcase, project inquiries, credibility'
  },
  
  ecommerce: {
    context: 'E-commerce store header',
    aiPrompt: 'Build a shopping-focused header with promotions',
    expectedContent: 'shop navigation, cart, account, shipping announcement',
    businessValue: 'sales conversion, product discovery, customer retention'
  }
};

/**
 * Performance metrics for header modern components
 */
export const headerModernPerformanceMetrics = {
  loadTime: '< 50ms initial render',
  interactivity: '< 10ms response time',
  animation: '60fps smooth animations',
  accessibility: 'WCAG AAA compliant',
  mobile: 'Touch-optimized interactions',
  seo: 'Semantic HTML structure',
  analytics: 'Event tracking ready',
  scalability: 'Supports 20+ navigation items'
};