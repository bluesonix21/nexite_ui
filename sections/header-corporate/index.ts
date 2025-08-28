/**
 * @component Header Corporate Section
 * @description Professional corporate header with enterprise features, mega menus, and business navigation
 * @category sections
 * @usage corporate-website, enterprise-platform, business-site, b2b-platform, institutional-site, government-portal
 * @style traditional, modern, conservative, progressive, formal, professional, enterprise-grade
 * @responsive mobile-first design, touch-friendly, accordion menu, responsive mega-menu, adaptive layout
 * @dependencies tailwindcss, mega-menu-system, corporate-navigation, enterprise-features, multi-level-menu
 * @keywords header, corporate, enterprise, business, navigation, mega-menu, institutional, professional, b2b
 * @difficulty intermediate
 * @performance optimized, lazy-loading, smooth-animations, mobile-optimized, menu-prefetch
 * @accessibility AAA compliant, keyboard-navigation, screen-reader-friendly, skip-links, aria-labels
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

/**
 * @fileoverview Header Corporate section component
 * Professional corporate header with comprehensive business features
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerCorporateTemplate } from './template';
import { 
  HeaderCorporateProps, 
  HeaderCorporateVariant, 
  HeaderCorporateStyle, 
  HeaderCorporateTheme 
} from './types';

/**
 * Header Corporate section component for enterprise and business websites
 * 
 * Features:
 * - Professional corporate design
 * - Mega menu navigation with sections
 * - Top bar with contact info and quick links
 * - Stock ticker display
 * - Multi-language and location support
 * - Investor relations section
 * - Careers with job count badge
 * - CSR/Sustainability links
 * - Press room integration
 * - Search functionality with advanced options
 * - Client portal access
 * - Social media links
 * - Breadcrumb navigation
 * - Multiple layout variants (default, enterprise, professional, institutional, government)
 * - Multiple style variants (traditional, modern, conservative, progressive, formal)
 * - Accessibility features (skip links, high contrast, font size)
 * - Mobile-responsive with multiple menu styles
 * - Analytics tracking integration
 * - Performance optimized
 * - WCAG AAA compliant
 */
export const headerCorporateComponent: NexiteComponent<HeaderCorporateProps> = {
  id: 'nx-sections-header-corporate',
  label: 'Header – Corporate',
  icon: 'header',
  version: '1.0.0',
  category: 'sections',
  description: 'Professional corporate header with enterprise features, mega menus, and business navigation for B2B companies and institutions',
  
  template: headerCorporateTemplate,
  
  // Default props
  defaultProps: {
    logo: {
      text: 'Enterprise Corp',
      tagline: 'Innovation & Excellence',
      type: 'combined',
      url: '/',
      showTrademark: true,
      image: {
        src: '/api/placeholder/50/50',
        alt: 'Enterprise Corp Logo'
      }
    },
    navigation: [
      {
        label: 'About',
        sections: [
          {
            title: 'Company',
            items: [
              { label: 'Our Story', url: '/about/story', description: 'Learn about our journey' },
              { label: 'Mission & Vision', url: '/about/mission', description: 'Our core values' },
              { label: 'Leadership', url: '/about/leadership', description: 'Meet our executives' },
              { label: 'Global Offices', url: '/about/offices', description: 'Our worldwide presence' }
            ]
          },
          {
            title: 'Corporate Info',
            items: [
              { label: 'Corporate Governance', url: '/about/governance' },
              { label: 'Board of Directors', url: '/about/board' },
              { label: 'Annual Reports', url: '/about/reports' },
              { label: 'Awards & Recognition', url: '/about/awards', isNew: true }
            ]
          }
        ],
        featured: {
          title: '2024 Annual Report',
          description: 'Download our latest annual report and financial statements',
          image: '/api/placeholder/300/150',
          link: {
            text: 'Download PDF',
            url: '/reports/2024'
          }
        }
      },
      {
        label: 'Solutions',
        sections: [
          {
            title: 'By Industry',
            icon: '🏭',
            items: [
              { label: 'Financial Services', url: '/solutions/financial' },
              { label: 'Healthcare', url: '/solutions/healthcare' },
              { label: 'Manufacturing', url: '/solutions/manufacturing' },
              { label: 'Retail', url: '/solutions/retail' }
            ]
          },
          {
            title: 'By Solution',
            icon: '💡',
            items: [
              { label: 'Digital Transformation', url: '/solutions/digital' },
              { label: 'Cloud Migration', url: '/solutions/cloud' },
              { label: 'Data Analytics', url: '/solutions/analytics' },
              { label: 'Cybersecurity', url: '/solutions/security' }
            ]
          },
          {
            title: 'By Size',
            icon: '📊',
            items: [
              { label: 'Enterprise', url: '/solutions/enterprise' },
              { label: 'Mid-Market', url: '/solutions/midmarket' },
              { label: 'Small Business', url: '/solutions/smb' }
            ]
          }
        ]
      },
      {
        label: 'Services',
        dropdown: [
          { label: 'Consulting', url: '/services/consulting', icon: '💼' },
          { label: 'Implementation', url: '/services/implementation', icon: '🔧' },
          { label: 'Support', url: '/services/support', icon: '🛟' },
          { label: 'Training', url: '/services/training', icon: '🎓' }
        ]
      },
      {
        label: 'Resources',
        dropdown: [
          { label: 'Resource Center', url: '/resources', icon: '📚' },
          { label: 'Case Studies', url: '/resources/cases', icon: '📋' },
          { label: 'Whitepapers', url: '/resources/whitepapers', icon: '📄' },
          { label: 'Webinars', url: '/resources/webinars', icon: '🎥' },
          { label: 'Blog', url: '/blog', icon: '✍️' }
        ]
      }
    ],
    topBar: {
      show: true,
      contact: {
        phone: '+1 (800) 123-4567',
        email: 'info@enterprise.com',
        hours: 'Mon-Fri 9AM-5PM EST'
      },
      quickLinks: [
        { label: 'Support', url: '/support', icon: '🛟' },
        { label: 'Partners', url: '/partners', icon: '🤝' }
      ],
      stockTicker: {
        symbol: 'ENTR',
        exchange: 'NYSE',
        price: '$145.32',
        change: '+2.45%'
      },
      languages: {
        current: 'en',
        options: [
          { code: 'en', label: 'English' },
          { code: 'es', label: 'Español' },
          { code: 'fr', label: 'Français' },
          { code: 'de', label: 'Deutsch' },
          { code: 'zh', label: '中文' }
        ]
      }
    },
    utility: {
      search: {
        show: true,
        placeholder: 'Search our site...',
        advanced: true
      },
      portal: {
        label: 'Client Portal',
        url: '/portal',
        icon: '🔐'
      },
      contact: {
        label: 'Contact Sales',
        url: '/contact',
        style: 'solid'
      },
      social: [
        { platform: 'LinkedIn', url: 'https://linkedin.com', icon: '🔗' },
        { platform: 'Twitter', url: 'https://twitter.com', icon: '🐦' }
      ]
    },
    investorRelations: {
      label: 'Investors',
      url: '/investors'
    },
    careers: {
      label: 'Careers',
      url: '/careers',
      badge: '127 openings'
    },
    sustainability: {
      label: 'Sustainability',
      url: '/sustainability'
    },
    pressRoom: {
      label: 'Press',
      url: '/press'
    },
    variant: 'default',
    style: 'traditional',
    theme: 'light',
    sticky: true,
    showMegaMenu: true,
    megaMenuWidth: 'contained',
    showBreadcrumbs: false,
    containerWidth: '7xl',
    mobileMenuStyle: 'accordion',
    accessibility: {
      skipToContent: true,
      highContrast: false,
      fontSize: false
    },
    analytics: {
      trackNavigation: true,
      trackSearch: true,
      trackLanguage: true
    }
  } as Partial<HeaderCorporateProps>,
  
  // Technical properties
  difficulty: 'intermediate',
  performance: 'optimized',
  accessibility: 'AAA',
  browserSupport: 'modern',
  
  // Available variants
  variants: {
    layout: [
      'default',
      'enterprise',
      'professional',
      'institutional',
      'government'
    ] as HeaderCorporateVariant[],
    
    style: [
      'traditional',
      'modern',
      'conservative',
      'progressive',
      'formal'
    ] as HeaderCorporateStyle[],
    
    theme: [
      'light',
      'dark',
      'blue',
      'gray',
      'custom'
    ] as HeaderCorporateTheme[]
  },
  
  // AI metadata focused on corporate characteristics
  ai: {
    description: 'Professional corporate header with enterprise features, mega menus, and business navigation for B2B companies and institutions. Features stock ticker, investor relations, multi-language support, and comprehensive navigation structure.',
    
    keywords: [
      'professional', 'enterprise', 'formal', 'institutional', 'traditional', 'trust-building',
      'corporate-header', 'business-navigation', 'b2b-platform', 'mega-menu', 'investor-relations',
      'stock-ticker', 'client-portal', 'governance', 'financial-services', 'board-directors',
      'annual-reports', 'sustainability', 'csr', 'press-room', 'careers', 'multi-language',
      'global-presence', 'enterprise-grade', 'conservative-design', 'professional-appearance',
      'fortune-500', 'corporate-identity', 'business-professional', 'executive-level',
      'corporate-communication', 'stakeholder-engagement', 'corporate-transparency', 'compliance',
      'regulatory', 'shareholders', 'quarterly-earnings', 'corporate-governance'
    ],
    
    useCases: [
      'Fortune 500 company websites',
      'Financial services institutions',
      'Government and public sector portals',
      'Healthcare organizations',
      'Manufacturing corporations',
      'Professional services firms',
      'B2B enterprise platforms',
      'Institutional websites',
      'Public companies with investor relations',
      'Multi-national corporations'
    ],
    
    styles: ['traditional', 'modern', 'conservative', 'progressive', 'formal'],
    variants: ['default', 'enterprise', 'professional', 'institutional', 'government'],
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    related: [],
    intents: [
      'Add corporate header',
      'Create enterprise navigation',
      'Add business header',
      'Create institutional header',
      'Add mega menu navigation',
      'Create B2B platform header',
      'Add investor relations section',
      'Create stock ticker display',
      'Add multi-language support',
      'Create client portal header',
      'Add careers section',
      'Create press room navigation',
      'Add sustainability header',
      'Create governance section',
      'Add professional services nav',
      'Create financial institution header',
      'Add government portal header',
      'Create healthcare organization nav',
      'Add manufacturing company header',
      'Create public company header'
    ],
    industries: [
      'finance', 'healthcare', 'manufacturing', 'government', 'professional-services',
      'insurance', 'banking', 'consulting', 'legal', 'accounting',
      'pharmaceuticals', 'energy', 'telecommunications', 'real-estate', 'logistics'
    ],
    
    patterns: [
      'Display company credentials prominently',
      'Include investor relations for public companies',
      'Show leadership team and governance information',
      'Provide multiple language options for global reach',
      'Include sustainability and CSR initiatives',
      'Feature client portal access for B2B services',
      'Display stock ticker for publicly traded companies',
      'Implement comprehensive mega menu structure',
      'Include press room for media relations',
      'Show career opportunities with job counts'
    ]
  },
  
  // Preview configuration
  preview: {
    demoProps: {
      logo: { text: 'Corporation' },
      navigation: [
        { label: 'Solutions', url: '/solutions' },
        { label: 'Services', url: '/services' },
        { label: 'About', url: '/about' }
      ],
      utility: {
        contact: { label: 'Contact Sales', url: '/contact' }
      },
      topBar: {
        show: true,
        contact: {
          phone: '+1 (800) 123-4567',
          email: 'info@corporation.com'
        }
      }
    }
  },
  
  // Preview configurations
  previews: [
    {
      name: 'Default Corporate',
      demoProps: {
        logo: { text: 'TechCorp', tagline: 'Innovation & Excellence' },
        variant: 'default',
        style: 'traditional',
        theme: 'light',
        topBar: { show: true },
        showMegaMenu: true
      }
    },
    {
      name: 'Enterprise',
      demoProps: {
        logo: { text: 'Global Enterprises', tagline: 'Worldwide Solutions' },
        variant: 'enterprise',
        style: 'modern',
        theme: 'blue',
        topBar: { show: true, stockTicker: { symbol: 'GE', price: '$145.32' } },
        showMegaMenu: true
      }
    },
    {
      name: 'Financial Services',
      demoProps: {
        logo: { text: 'FinanceFirst Bank', tagline: 'Your Trusted Partner' },
        variant: 'professional',
        style: 'conservative',
        theme: 'dark',
        investorRelations: { show: true },
        showMegaMenu: true
      }
    }
  ]
};

export default headerCorporateComponent;
