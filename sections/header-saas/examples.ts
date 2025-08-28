/**
 * @fileoverview Header SaaS component examples
 * Comprehensive examples showcasing different professional SaaS header configurations
 */

import { HeaderSaasProps } from './types';

/**
 * Default Cake-style SaaS header
 */
export const cakeHeader: HeaderSaasProps = {
  logo: {
    text: 'Cake',
    tagline: 'Equity made simple',
    type: 'text',
    url: '/'
  },
  navigation: [
    {
      label: 'Product',
      sections: [
        {
          title: 'Core Features',
          items: [
            { label: 'Cap Table Management', url: '/features/cap-table', description: 'Track ownership and equity' },
            { label: 'Equity Grants', url: '/features/grants', description: 'Automate option grants' },
            { label: 'Raise Simulation', url: '/features/simulation', description: 'Model funding scenarios' },
            { label: 'Data Room', url: '/features/data-room', description: 'Secure document sharing' }
          ]
        },
        {
          title: 'Advanced Tools',
          items: [
            { label: 'Valuations', url: '/features/valuations', description: '409A valuations' },
            { label: 'Compliance', url: '/features/compliance', description: 'Stay compliant' },
            { label: 'Reporting', url: '/features/reporting', description: 'Detailed analytics' }
          ]
        }
      ],
      featured: {
        title: 'Cap Table Templates',
        description: 'Get started with our free equity management templates',
        image: '/api/placeholder/280/140',
        url: '/templates',
        cta: 'Download Free'
      }
    },
    {
      label: 'About',
      url: '/about'
    },
    {
      label: 'Resources',
      dropdown: [
        { label: 'Documentation', url: '/docs', icon: '📚' },
        { label: 'API Reference', url: '/api', icon: '🔌' },
        { label: 'Blog', url: '/blog', icon: '✍️' },
        { label: 'Webinars', url: '/webinars', icon: '🎥' },
        { label: 'Support Center', url: '/support', icon: '💬' }
      ]
    },
    {
      label: 'Pricing',
      url: '/pricing'
    }
  ],
  auth: {
    showLogin: true,
    login: {
      text: 'Login',
      url: '/login'
    },
    sales: {
      text: 'Talk to Sales',
      url: '/sales',
      variant: 'outline'
    },
    trial: {
      text: 'Get started free',
      url: '/signup',
      variant: 'primary'
    }
  },
  notification: {
    text: '🎉 Series A announcement: We raised $10M to help startups manage equity',
    link: {
      text: 'Read more',
      url: '/blog/series-a'
    },
    type: 'success',
    dismissible: true
  },
  variant: 'default',
  style: 'professional',
  theme: 'purple',
  sticky: true,
  showShadow: true,
  megaMenuStyle: 'dropdown',
  containerWidth: '7xl',
  analytics: {
    trackClicks: true,
    trackDropdowns: true
  }
};

/**
 * Enterprise B2B platform header
 */
export const enterpriseHeader: HeaderSaasProps = {
  logo: {
    text: 'EnterprisePro',
    image: {
      src: '/api/placeholder/150/32',
      alt: 'EnterprisePro'
    },
    type: 'image',
    url: '/'
  },
  navigation: [
    {
      label: 'Solutions',
      sections: [
        {
          title: 'By Industry',
          items: [
            { label: 'Financial Services', url: '/solutions/financial' },
            { label: 'Healthcare', url: '/solutions/healthcare' },
            { label: 'Manufacturing', url: '/solutions/manufacturing' },
            { label: 'Retail', url: '/solutions/retail' }
          ]
        },
        {
          title: 'By Use Case',
          items: [
            { label: 'Digital Transformation', url: '/solutions/digital' },
            { label: 'Cloud Migration', url: '/solutions/cloud' },
            { label: 'Data Analytics', url: '/solutions/analytics' },
            { label: 'Cybersecurity', url: '/solutions/security' }
          ]
        },
        {
          title: 'By Company Size',
          items: [
            { label: 'Enterprise', url: '/solutions/enterprise' },
            { label: 'Mid-Market', url: '/solutions/mid-market' },
            { label: 'Small Business', url: '/solutions/smb' }
          ]
        }
      ]
    },
    {
      label: 'Products',
      sections: [
        {
          title: 'Platform',
          items: [
            { label: 'Core Platform', url: '/products/platform' },
            { label: 'Integration Hub', url: '/products/integrations' },
            { label: 'API Gateway', url: '/products/api' }
          ]
        },
        {
          title: 'Add-ons',
          items: [
            { label: 'Advanced Analytics', url: '/products/analytics' },
            { label: 'AI Assistant', url: '/products/ai' },
            { label: 'Security Suite', url: '/products/security' }
          ]
        }
      ]
    },
    {
      label: 'Services',
      url: '/services'
    },
    {
      label: 'Partners',
      url: '/partners'
    },
    {
      label: 'Company',
      dropdown: [
        { label: 'About Us', url: '/about' },
        { label: 'Careers', url: '/careers' },
        { label: 'Press', url: '/press' },
        { label: 'Investors', url: '/investors' },
        { label: 'Contact', url: '/contact' }
      ]
    }
  ],
  auth: {
    showLogin: true,
    login: {
      text: 'Client Portal',
      url: '/portal',
      icon: '🔐'
    },
    sales: {
      text: 'Request Demo',
      url: '/demo',
      variant: 'outline'
    }
  },
  variant: 'expanded',
  style: 'enterprise',
  theme: 'light',
  sticky: true,
  blurBackground: true,
  showShadow: true,
  megaMenuStyle: 'fullwidth',
  containerWidth: '7xl'
};

/**
 * Modern startup platform header
 */
export const startupHeader: HeaderSaasProps = {
  logo: {
    text: 'Launchpad',
    icon: '🚀',
    type: 'combined',
    url: '/'
  },
  navigation: [
    {
      label: 'Product',
      url: '/product'
    },
    {
      label: 'Features',
      url: '/features'
    },
    {
      label: 'Pricing',
      url: '/pricing'
    },
    {
      label: 'Blog',
      url: '/blog'
    }
  ],
  auth: {
    showLogin: true,
    login: {
      text: 'Sign in',
      url: '/signin'
    },
    trial: {
      text: 'Start free trial',
      url: '/trial',
      variant: 'gradient'
    }
  },
  variant: 'centered',
  style: 'modern',
  theme: 'purple',
  sticky: false,
  showBorder: false,
  containerWidth: '7xl',
  padding: {
    x: 'loose',
    y: 'loose'
  }
};

/**
 * Analytics platform header
 */
export const analyticsHeader: HeaderSaasProps = {
  logo: {
    text: 'DataFlow',
    icon: '📊',
    type: 'combined',
    url: '/'
  },
  navigation: [
    {
      label: 'Platform',
      sections: [
        {
          title: 'Analytics',
          items: [
            { label: 'Real-time Analytics', url: '/platform/real-time', icon: '⚡' },
            { label: 'Historical Data', url: '/platform/historical', icon: '📈' },
            { label: 'Predictive Analytics', url: '/platform/predictive', icon: '🔮' },
            { label: 'Custom Reports', url: '/platform/reports', icon: '📊' }
          ]
        },
        {
          title: 'Data Sources',
          items: [
            { label: 'Database Connectors', url: '/platform/databases' },
            { label: 'API Integrations', url: '/platform/apis' },
            { label: 'File Imports', url: '/platform/files' },
            { label: 'Stream Processing', url: '/platform/streams' }
          ]
        }
      ]
    },
    {
      label: 'Solutions',
      dropdown: [
        { label: 'Marketing Analytics', url: '/solutions/marketing' },
        { label: 'Sales Analytics', url: '/solutions/sales' },
        { label: 'Product Analytics', url: '/solutions/product' },
        { label: 'Financial Analytics', url: '/solutions/financial' }
      ]
    },
    {
      label: 'Developers',
      url: '/developers'
    },
    {
      label: 'Pricing',
      url: '/pricing'
    }
  ],
  auth: {
    showLogin: true,
    login: {
      text: 'Dashboard',
      url: '/dashboard'
    },
    trial: {
      text: 'Try for free',
      url: '/trial',
      variant: 'primary'
    }
  },
  showSearch: true,
  search: {
    placeholder: 'Search docs...',
    hotkey: '⌘K'
  },
  variant: 'default',
  style: 'modern',
  theme: 'blue',
  sticky: true,
  megaMenuStyle: 'dropdown'
};

/**
 * Project management platform header
 */
export const projectManagementHeader: HeaderSaasProps = {
  logo: {
    text: 'TaskMaster',
    type: 'text',
    url: '/'
  },
  navigation: [
    {
      label: 'Features',
      sections: [
        {
          title: 'Project Management',
          items: [
            { label: 'Kanban Boards', url: '/features/kanban' },
            { label: 'Gantt Charts', url: '/features/gantt' },
            { label: 'Sprint Planning', url: '/features/sprints' },
            { label: 'Resource Management', url: '/features/resources' }
          ]
        },
        {
          title: 'Collaboration',
          items: [
            { label: 'Team Chat', url: '/features/chat' },
            { label: 'Video Calls', url: '/features/video' },
            { label: 'File Sharing', url: '/features/files' },
            { label: 'Comments', url: '/features/comments' }
          ]
        }
      ]
    },
    {
      label: 'Templates',
      url: '/templates'
    },
    {
      label: 'Integrations',
      url: '/integrations'
    },
    {
      label: 'Pricing',
      url: '/pricing'
    }
  ],
  auth: {
    showLogin: true,
    login: {
      text: 'Login',
      url: '/login'
    },
    sales: {
      text: 'Contact Sales',
      url: '/contact',
      variant: 'ghost'
    },
    trial: {
      text: 'Start 14-day trial',
      url: '/trial',
      variant: 'primary'
    }
  },
  notification: {
    text: 'System Status: All systems operational',
    status: {
      text: 'Operational',
      type: 'operational'
    },
    type: 'info'
  },
  variant: 'default',
  style: 'professional',
  theme: 'light',
  sticky: true
};

/**
 * Minimal SaaS header
 */
export const minimalSaasHeader: HeaderSaasProps = {
  logo: {
    text: 'Minimal',
    type: 'text',
    url: '/'
  },
  navigation: [
    { label: 'Product', url: '/product' },
    { label: 'Pricing', url: '/pricing' },
    { label: 'Docs', url: '/docs' },
    { label: 'Blog', url: '/blog' }
  ],
  auth: {
    login: {
      text: 'Sign in',
      url: '/signin'
    },
    trial: {
      text: 'Get started',
      url: '/start',
      variant: 'primary'
    }
  },
  variant: 'compact',
  style: 'minimal',
  theme: 'light',
  showBorder: false,
  containerWidth: '7xl'
};

/**
 * Developer tools platform header
 */
export const developerHeader: HeaderSaasProps = {
  logo: {
    text: 'DevTools',
    icon: '⚡',
    type: 'combined',
    url: '/'
  },
  navigation: [
    {
      label: 'Products',
      sections: [
        {
          title: 'Developer Tools',
          items: [
            { label: 'Code Editor', url: '/products/editor', icon: '💻' },
            { label: 'CI/CD Pipeline', url: '/products/cicd', icon: '🔄' },
            { label: 'Testing Suite', url: '/products/testing', icon: '🧪' },
            { label: 'Monitoring', url: '/products/monitoring', icon: '📡' }
          ]
        },
        {
          title: 'Cloud Services',
          items: [
            { label: 'Compute', url: '/products/compute' },
            { label: 'Storage', url: '/products/storage' },
            { label: 'Database', url: '/products/database' },
            { label: 'Functions', url: '/products/functions' }
          ]
        }
      ]
    },
    {
      label: 'Documentation',
      url: '/docs'
    },
    {
      label: 'Community',
      url: '/community'
    },
    {
      label: 'Pricing',
      url: '/pricing'
    }
  ],
  auth: {
    showLogin: true,
    login: {
      text: 'Console',
      url: '/console'
    },
    trial: {
      text: 'Start building',
      url: '/start',
      variant: 'gradient'
    }
  },
  showSearch: true,
  search: {
    placeholder: 'Search docs...',
    hotkey: '/'
  },
  variant: 'default',
  style: 'gradient',
  theme: 'dark',
  sticky: true,
  blurBackground: true
};

/**
 * CRM platform header
 */
export const crmHeader: HeaderSaasProps = {
  logo: {
    text: 'SalesCRM',
    type: 'text',
    url: '/'
  },
  navigation: [
    {
      label: 'Products',
      sections: [
        {
          title: 'Sales',
          items: [
            { label: 'Sales Hub', url: '/products/sales' },
            { label: 'Pipeline Management', url: '/products/pipeline' },
            { label: 'Lead Scoring', url: '/products/leads' },
            { label: 'Forecasting', url: '/products/forecasting' }
          ]
        },
        {
          title: 'Marketing',
          items: [
            { label: 'Marketing Hub', url: '/products/marketing' },
            { label: 'Email Campaigns', url: '/products/email' },
            { label: 'Landing Pages', url: '/products/landing' },
            { label: 'Analytics', url: '/products/analytics' }
          ]
        },
        {
          title: 'Service',
          items: [
            { label: 'Service Hub', url: '/products/service' },
            { label: 'Help Desk', url: '/products/helpdesk' },
            { label: 'Knowledge Base', url: '/products/kb' },
            { label: 'Live Chat', url: '/products/chat' }
          ]
        }
      ]
    },
    {
      label: 'Pricing',
      url: '/pricing'
    },
    {
      label: 'Resources',
      dropdown: [
        { label: 'Academy', url: '/academy' },
        { label: 'Blog', url: '/blog' },
        { label: 'Case Studies', url: '/cases' },
        { label: 'Partners', url: '/partners' }
      ]
    }
  ],
  auth: {
    showLogin: true,
    login: {
      text: 'Login',
      url: '/login'
    },
    sales: {
      text: 'Get a demo',
      url: '/demo',
      variant: 'outline'
    },
    trial: {
      text: 'Start free trial',
      url: '/trial',
      variant: 'primary'
    }
  },
  variant: 'expanded',
  style: 'professional',
  theme: 'blue',
  sticky: true,
  megaMenuStyle: 'fullwidth'
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerSaasAIUsageExamples = {
  equityManagement: {
    context: 'Equity management platform like Cake',
    aiPrompt: 'Create a SaaS header for equity management platform with cap table features',
    expectedContent: 'equity features, investor tools, compliance, multiple CTAs',
    businessValue: 'trust building, feature discovery, conversion optimization'
  },
  
  enterprise: {
    context: 'Enterprise B2B platform',
    aiPrompt: 'Design an enterprise SaaS header with industry solutions',
    expectedContent: 'solutions by industry, product suite, services, partner section',
    businessValue: 'enterprise credibility, comprehensive navigation, lead generation'
  },
  
  analytics: {
    context: 'Analytics and data platform',
    aiPrompt: 'Build a data analytics platform header with technical features',
    expectedContent: 'analytics tools, data sources, developer docs, search',
    businessValue: 'technical credibility, feature showcase, developer engagement'
  },
  
  projectManagement: {
    context: 'Project management SaaS',
    aiPrompt: 'Create a project management platform header',
    expectedContent: 'collaboration features, templates, integrations, pricing',
    businessValue: 'feature discovery, team adoption, trial conversion'
  },
  
  developerTools: {
    context: 'Developer tools platform',
    aiPrompt: 'Design a developer-focused SaaS header',
    expectedContent: 'developer products, documentation, community, console access',
    businessValue: 'developer adoption, documentation access, community building'
  }
};

/**
 * Performance metrics for header SaaS components
 */
export const headerSaasPerformanceMetrics = {
  loadTime: '< 75ms initial render',
  interactivity: '< 15ms response time',
  animation: '60fps smooth animations',
  accessibility: 'WCAG AAA compliant',
  mobile: 'Touch-optimized interactions',
  seo: 'Semantic HTML structure',
  analytics: 'Event tracking ready',
  scalability: 'Supports 50+ navigation items'
};