/**
 * @component Header SaaS Section
 * @description Professional SaaS platform header with mega menu dropdowns, multiple CTAs, and enterprise features - Cake style
 * @category sections
 * @usage saas-platform, software-product, enterprise-app, dashboard, b2b-platform, startup, web-application, cloud-service
 * @style professional, modern, minimal, gradient, enterprise, clean, corporate, tech-focused
 * @responsive mobile-first design, touch-friendly interactions, slide-out mobile menu, adaptive mega menus
 * @dependencies tailwindcss, navigation-system, mega-menu, dropdown-navigation, auth-section, multi-cta
 * @keywords header, saas, navigation, mega-menu, dropdown, enterprise, platform, cake-style, professional, b2b
 * @difficulty intermediate
 * @performance optimized, lazy-loading, smooth-animations, mobile-optimized, prefetch-dropdowns
 * @accessibility AAA compliant, keyboard-navigation, screen-reader-friendly, focus-management, aria-labels
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerSaasTemplate } from './template';
import { 
  HeaderSaasProps, 
  HeaderSaasVariant, 
  HeaderSaasStyle, 
  HeaderSaasTheme 
} from './types';

export const headerSaasComponent: NexiteComponent<HeaderSaasProps> = {
  // Basic Information
  id: 'nx-sections-header-saas',
  label: 'Header – SaaS',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="4" x="3" y="2" rx="2"/>
    <rect width="18" height="12" x="3" y="6" rx="2"/>
    <path d="m7 10 4 4 4-4"/>
    <circle cx="17" cy="8" r="2"/>
    <circle cx="7" cy="8" r="2"/>
  </svg>`,
  description: 'Professional SaaS platform header with mega menu dropdowns, multiple CTAs, and enterprise features',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A professional SaaS platform header component designed for enterprise software, B2B platforms, and complex web applications. Features comprehensive mega menu dropdowns, multiple CTAs for different user journeys, resource centers, and Cake-style professional design. Perfect for SaaS platforms, software products, dashboard applications, and business tools requiring sophisticated navigation.',
    keywords: [
      // Primary functionality
      'header', 'navigation', 'navbar', 'saas', 'platform', 'enterprise', 'b2b',
      'mega-menu', 'dropdown', 'professional', 'cake-style', 'software',
      
      // Features
      'multi-level-navigation', 'sections-menu', 'featured-content', 'resource-center',
      'multiple-ctas', 'trial-button', 'sales-button', 'login-auth', 'notification-bar',
      'documentation-links', 'api-reference', 'support-center', 'status-indicator',
      
      // Design styles
      'professional-design', 'clean-layout', 'modern-saas', 'enterprise-style',
      'corporate-design', 'purple-accent', 'gradient-buttons', 'minimal-interface',
      'tech-focused', 'platform-ui', 'business-focused',
      
      // Use cases
      'saas-platform', 'b2b-software', 'enterprise-app', 'cloud-platform',
      'dashboard-header', 'startup-platform', 'software-product', 'web-application',
      'business-tool', 'productivity-app', 'subscription', 'equity-management',
      
      // Technical
      'responsive-mega-menu', 'mobile-optimized', 'touch-friendly', 'keyboard-navigation',
      'screen-reader', 'performance-optimized', 'lazy-loading', 'prefetch-content',
      'smooth-animations', 'accessibility'
    ],
    
    useCases: [
      'saas-platform', 'enterprise-software', 'b2b-application', 'cloud-service',
      'dashboard-app', 'software-product', 'business-platform', 'startup-platform',
      'subscription-service', 'productivity-tool', 'equity-platform', 'investor-dashboard'
    ],
    
    styles: [
      'professional', 'modern', 'minimal', 'gradient', 'enterprise',
      'clean', 'corporate', 'tech-focused', 'business-focused'
    ],
    
    variants: [
      'default', 'centered', 'split', 'compact', 'expanded',
      'light', 'dark', 'purple', 'blue', 'auto'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-hero',
      'nx-sections-pricing'
    ],
    
    intents: [
      'I need a professional SaaS header',
      'Add an enterprise navigation header',
      'Create a B2B platform header',
      'Add a mega menu header',
      'Create a software platform header',
      'Add multiple CTA buttons header',
      'Build an equity platform header',
      'Add a professional business header',
      'Create a Cake-style header',
      'Add a subscription service header'
    ],
    
    industries: [
      'saas', 'enterprise', 'software', 'platform', 'b2b', 'cloud-service',
      'fintech', 'equity-management', 'business-tools', 'productivity',
      'dashboard', 'subscription', 'startup', 'investor-platform'
    ]
  },

  // Template & Rendering
  template: headerSaasTemplate,
  
  // Default Props
  defaultProps: {
    logo: {
      text: 'Cake',
      type: 'text',
      url: '/'
    },
    navigation: [
      {
        label: 'Product',
        url: '/product',
        sections: [
          {
            title: 'Features',
            items: [
              { label: 'Cap Table', url: '/features/cap-table', description: 'Equity management made simple' },
              { label: 'Equity Grants', url: '/features/grants', description: 'Automate your equity distribution' },
              { label: 'Raise Simulation', url: '/features/simulation', description: 'Model future funding rounds' },
              { label: 'Data Room', url: '/features/data-room', description: 'Secure document sharing' }
            ]
          },
          {
            title: 'Solutions',
            items: [
              { label: 'For Startups', url: '/solutions/startups', description: 'Early-stage equity management' },
              { label: 'For Scale-ups', url: '/solutions/scale-ups', description: 'Growing company solutions' },
              { label: 'For Investors', url: '/solutions/investors', description: 'Portfolio management tools' }
            ]
          }
        ],
        featured: {
          title: 'New: AI-Powered Insights',
          description: 'Get intelligent recommendations for your equity decisions',
          image: '/api/placeholder/300/150',
          url: '/features/ai-insights',
          cta: 'Learn more'
        }
      },
      {
        label: 'About',
        url: '/about'
      },
      {
        label: 'Resources',
        url: '/resources',
        dropdown: [
          { label: 'Documentation', url: '/docs', icon: '📚' },
          { label: 'API Reference', url: '/api', icon: '🔧' },
          { label: 'Blog', url: '/blog', icon: '✍️' },
          { label: 'Case Studies', url: '/case-studies', icon: '📊' },
          { label: 'Support', url: '/support', icon: '💬' }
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
        url: '/contact-sales',
        variant: 'outline',
        icon: '📞'
      },
      trial: {
        text: 'Get started free',
        url: '/signup',
        variant: 'primary',
        icon: '→'
      }
    },
    variant: 'default',
    style: 'professional',
    theme: 'purple',
    sticky: true,
    showBorder: true,
    showShadow: false,
    megaMenuStyle: 'dropdown',
    mobileMenuStyle: 'slide',
    containerWidth: '7xl',
    padding: {
      x: 'normal',
      y: 'normal'
    }
  },

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: true,
    animations: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['logo', 'navigation', 'auth'],

  // Preview Configuration
  preview: {
    demoProps: {
      logo: {
        text: 'YourSaaS',
        type: 'text',
        url: '/'
      },
      navigation: [
        {
          label: 'Product',
          url: '/product',
          sections: [
            {
              title: 'Core Features',
              items: [
                { label: 'Analytics Dashboard', url: '/features/analytics', description: 'Real-time business insights' },
                { label: 'Team Management', url: '/features/teams', description: 'Collaborate with your team' },
                { label: 'API Integration', url: '/features/api', description: 'Connect with 1000+ apps' },
                { label: 'Advanced Reports', url: '/features/reports', description: 'Comprehensive data analysis' }
              ]
            },
            {
              title: 'Solutions',
              items: [
                { label: 'For Enterprise', url: '/solutions/enterprise', description: 'Scale with confidence' },
                { label: 'For Startups', url: '/solutions/startups', description: 'Grow from day one' },
                { label: 'For Agencies', url: '/solutions/agencies', description: 'Manage multiple clients' }
              ]
            }
          ],
          featured: {
            title: 'New: AI Automation',
            description: 'Automate workflows with intelligent AI assistants',
            image: '/api/placeholder/300/150',
            url: '/features/ai-automation',
            cta: 'Explore AI Features'
          }
        },
        {
          label: 'Company',
          url: '/company'
        },
        {
          label: 'Resources',
          url: '/resources',
          dropdown: [
            { label: 'Help Center', url: '/help', icon: '❓' },
            { label: 'Developer Docs', url: '/docs', icon: '💻' },
            { label: 'Blog & News', url: '/blog', icon: '📰' },
            { label: 'Customer Stories', url: '/stories', icon: '🎯' },
            { label: 'Live Support', url: '/support', icon: '💬' }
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
          text: 'Sign In',
          url: '/login'
        },
        sales: {
          text: 'Book Demo',
          url: '/demo',
          variant: 'outline',
          icon: '📅'
        },
        trial: {
          text: 'Start Free Trial',
          url: '/signup',
          variant: 'primary',
          icon: '🚀'
        }
      },
      variant: 'default',
      style: 'professional',
      theme: 'purple',
      sticky: true,
      showBorder: true,
      showShadow: true,
      megaMenuStyle: 'dropdown',
      mobileMenuStyle: 'slide'
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-slate-50 to-slate-100',
    description: 'Professional SaaS platform header with mega menu dropdowns, multiple CTAs, and enterprise features perfect for B2B software platforms'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['header', 'navigation', 'saas', 'enterprise', 'b2b', 'mega-menu', 'professional', 'platform']
};

export default headerSaasComponent;
