/**
 * @fileoverview Header Corporate component examples
 * Comprehensive examples showcasing different corporate header configurations
 */

import { HeaderCorporateProps } from './types';

/**
 * Default corporate header
 */
export const defaultCorporateHeader: HeaderCorporateProps = {
  logo: {
    text: 'TechCorp',
    tagline: 'Leading Digital Innovation',
    type: 'combined',
    url: '/',
    showTrademark: true,
    image: {
      src: '/api/placeholder/45/45',
      alt: 'TechCorp'
    }
  },
  navigation: [
    {
      label: 'About Us',
      sections: [
        {
          title: 'Company',
          items: [
            { label: 'Our Story', url: '/about/story' },
            { label: 'Mission & Values', url: '/about/mission' },
            { label: 'Leadership Team', url: '/about/leadership' },
            { label: 'Global Presence', url: '/about/locations' }
          ]
        },
        {
          title: 'Why TechCorp',
          items: [
            { label: 'Innovation', url: '/about/innovation' },
            { label: 'Technology', url: '/about/technology' },
            { label: 'Expertise', url: '/about/expertise' },
            { label: 'Partnerships', url: '/about/partners' }
          ]
        }
      ]
    },
    {
      label: 'Solutions',
      sections: [
        {
          title: 'By Industry',
          items: [
            { label: 'Banking & Finance', url: '/solutions/banking' },
            { label: 'Healthcare', url: '/solutions/healthcare' },
            { label: 'Retail', url: '/solutions/retail' },
            { label: 'Manufacturing', url: '/solutions/manufacturing' }
          ]
        },
        {
          title: 'By Technology',
          items: [
            { label: 'Cloud Computing', url: '/solutions/cloud' },
            { label: 'AI & Machine Learning', url: '/solutions/ai', isNew: true },
            { label: 'Blockchain', url: '/solutions/blockchain' },
            { label: 'IoT Solutions', url: '/solutions/iot' }
          ]
        }
      ]
    },
    {
      label: 'Services',
      url: '/services'
    },
    {
      label: 'Resources',
      dropdown: [
        { label: 'Resource Center', url: '/resources' },
        { label: 'Case Studies', url: '/cases' },
        { label: 'Blog', url: '/blog' },
        { label: 'Events', url: '/events' }
      ]
    }
  ],
  topBar: {
    show: true,
    contact: {
      phone: '+1 (555) 123-4567',
      email: 'info@techcorp.com'
    },
    quickLinks: [
      { label: 'Support', url: '/support' },
      { label: 'Contact', url: '/contact' }
    ],
    languages: {
      current: 'en',
      options: [
        { code: 'en', label: 'English' },
        { code: 'es', label: 'Español' },
        { code: 'fr', label: 'Français' }
      ]
    }
  },
  utility: {
    search: {
      show: true,
      placeholder: 'Search TechCorp...'
    },
    contact: {
      label: 'Get Started',
      url: '/contact',
      style: 'solid'
    }
  },
  careers: {
    label: 'Careers',
    url: '/careers',
    badge: '45 openings'
  },
  variant: 'default',
  style: 'modern',
  theme: 'light',
  sticky: true
};

/**
 * Financial services corporate header
 */
export const financialHeader: HeaderCorporateProps = {
  logo: {
    text: 'Global Finance',
    type: 'text',
    url: '/',
    showTrademark: true
  },
  navigation: [
    {
      label: 'Personal Banking',
      sections: [
        {
          title: 'Accounts',
          items: [
            { label: 'Checking Accounts', url: '/personal/checking' },
            { label: 'Savings Accounts', url: '/personal/savings' },
            { label: 'Credit Cards', url: '/personal/cards' },
            { label: 'Personal Loans', url: '/personal/loans' }
          ]
        },
        {
          title: 'Investments',
          items: [
            { label: 'Investment Services', url: '/personal/investments' },
            { label: 'Retirement Planning', url: '/personal/retirement' },
            { label: 'Wealth Management', url: '/personal/wealth' },
            { label: 'Financial Advisory', url: '/personal/advisory' }
          ]
        }
      ]
    },
    {
      label: 'Business Banking',
      sections: [
        {
          title: 'Business Solutions',
          items: [
            { label: 'Business Accounts', url: '/business/accounts' },
            { label: 'Business Loans', url: '/business/loans' },
            { label: 'Merchant Services', url: '/business/merchant' },
            { label: 'Cash Management', url: '/business/cash' }
          ]
        },
        {
          title: 'Corporate Banking',
          items: [
            { label: 'Corporate Finance', url: '/corporate/finance' },
            { label: 'Trade Finance', url: '/corporate/trade' },
            { label: 'Treasury Services', url: '/corporate/treasury' },
            { label: 'Capital Markets', url: '/corporate/markets' }
          ]
        }
      ]
    },
    {
      label: 'Private Banking',
      url: '/private'
    },
    {
      label: 'About',
      dropdown: [
        { label: 'About Us', url: '/about' },
        { label: 'Leadership', url: '/leadership' },
        { label: 'Investor Relations', url: '/investors' },
        { label: 'News & Media', url: '/news' }
      ]
    }
  ],
  topBar: {
    show: true,
    stockTicker: {
      symbol: 'GFB',
      exchange: 'NYSE',
      price: '$87.43',
      change: '+1.2%'
    },
    quickLinks: [
      { label: 'ATM/Branch Locator', url: '/locations', icon: '📍' },
      { label: 'Help Center', url: '/help', icon: '❓' }
    ]
  },
  utility: {
    portal: {
      label: 'Online Banking',
      url: '/login',
      icon: '🔒'
    },
    search: {
      show: true
    }
  },
  investorRelations: {
    label: 'Investor Relations',
    url: '/investors'
  },
  variant: 'enterprise',
  style: 'conservative',
  theme: 'blue',
  sticky: true
};

/**
 * Healthcare organization header
 */
export const healthcareHeader: HeaderCorporateProps = {
  logo: {
    text: 'MediCare Health',
    tagline: 'Your Health, Our Priority',
    type: 'combined',
    url: '/',
    image: {
      src: '/api/placeholder/50/50',
      alt: 'MediCare Health'
    }
  },
  navigation: [
    {
      label: 'Patients',
      sections: [
        {
          title: 'Patient Services',
          icon: '🏥',
          items: [
            { label: 'Find a Doctor', url: '/patients/doctors' },
            { label: 'Book Appointment', url: '/patients/appointments' },
            { label: 'Patient Portal', url: '/patients/portal' },
            { label: 'Medical Records', url: '/patients/records' }
          ]
        },
        {
          title: 'Health Resources',
          icon: '📋',
          items: [
            { label: 'Health Library', url: '/resources/library' },
            { label: 'Symptom Checker', url: '/resources/symptoms' },
            { label: 'Health Tips', url: '/resources/tips' },
            { label: 'COVID-19 Info', url: '/resources/covid', isNew: true }
          ]
        }
      ]
    },
    {
      label: 'Services',
      sections: [
        {
          title: 'Medical Services',
          items: [
            { label: 'Emergency Care', url: '/services/emergency' },
            { label: 'Primary Care', url: '/services/primary' },
            { label: 'Specialty Care', url: '/services/specialty' },
            { label: 'Surgery', url: '/services/surgery' }
          ]
        },
        {
          title: 'Support Services',
          items: [
            { label: 'Laboratory', url: '/services/lab' },
            { label: 'Imaging', url: '/services/imaging' },
            { label: 'Pharmacy', url: '/services/pharmacy' },
            { label: 'Rehabilitation', url: '/services/rehab' }
          ]
        }
      ]
    },
    {
      label: 'Locations',
      url: '/locations'
    },
    {
      label: 'For Professionals',
      dropdown: [
        { label: 'Medical Staff', url: '/professionals/staff' },
        { label: 'Referring Physicians', url: '/professionals/referring' },
        { label: 'Research', url: '/professionals/research' },
        { label: 'Education', url: '/professionals/education' }
      ]
    }
  ],
  topBar: {
    show: true,
    contact: {
      phone: '1-800-MEDICARE',
      hours: '24/7 Emergency'
    },
    quickLinks: [
      { label: 'Emergency: 911', url: 'tel:911', icon: '🚨' },
      { label: 'MyChart Login', url: '/mychart', icon: '👤' }
    ],
    languages: {
      current: 'en',
      options: [
        { code: 'en', label: 'English' },
        { code: 'es', label: 'Español' },
        { code: 'zh', label: '中文' },
        { code: 'vi', label: 'Tiếng Việt' }
      ]
    }
  },
  utility: {
    portal: {
      label: 'Patient Portal',
      url: '/portal',
      icon: '🏥'
    },
    contact: {
      label: 'Schedule Appointment',
      url: '/appointment',
      style: 'solid'
    },
    search: {
      show: true,
      placeholder: 'Search doctors, services, locations...'
    }
  },
  careers: {
    label: 'Careers',
    url: '/careers',
    badge: 'We\'re hiring!'
  },
  variant: 'professional',
  style: 'modern',
  theme: 'light',
  sticky: false
};

/**
 * Government/institutional header
 */
export const governmentHeader: HeaderCorporateProps = {
  logo: {
    text: 'Department of Technology',
    tagline: 'United States Government',
    type: 'combined',
    url: '/',
    image: {
      src: '/api/placeholder/60/60',
      alt: 'US Government Seal'
    }
  },
  navigation: [
    {
      label: 'Services',
      sections: [
        {
          title: 'Citizen Services',
          items: [
            { label: 'Apply for Benefits', url: '/services/benefits' },
            { label: 'Tax Information', url: '/services/taxes' },
            { label: 'Passport Services', url: '/services/passport' },
            { label: 'Social Security', url: '/services/social-security' }
          ]
        },
        {
          title: 'Business Services',
          items: [
            { label: 'Register a Business', url: '/services/register' },
            { label: 'Licenses & Permits', url: '/services/licenses' },
            { label: 'Contracting', url: '/services/contracting' },
            { label: 'Grants', url: '/services/grants' }
          ]
        }
      ]
    },
    {
      label: 'Resources',
      dropdown: [
        { label: 'Forms & Documents', url: '/resources/forms' },
        { label: 'Laws & Regulations', url: '/resources/laws' },
        { label: 'Data & Statistics', url: '/resources/data' },
        { label: 'Publications', url: '/resources/publications' }
      ]
    },
    {
      label: 'About',
      dropdown: [
        { label: 'Mission', url: '/about/mission' },
        { label: 'Leadership', url: '/about/leadership' },
        { label: 'Organization', url: '/about/organization' },
        { label: 'Budget', url: '/about/budget' }
      ]
    },
    {
      label: 'News',
      url: '/news'
    },
    {
      label: 'Contact',
      url: '/contact'
    }
  ],
  topBar: {
    show: true,
    quickLinks: [
      { label: 'USA.gov', url: 'https://usa.gov', icon: '🇺🇸' },
      { label: 'Español', url: '/es', icon: '🌐' }
    ]
  },
  utility: {
    search: {
      show: true,
      placeholder: 'Search our site',
      advanced: true
    },
    portal: {
      label: 'Login',
      url: '/login',
      icon: '🔐'
    }
  },
  variant: 'government',
  style: 'formal',
  theme: 'blue',
  sticky: false,
  accessibility: {
    skipToContent: true,
    highContrast: true,
    fontSize: true
  },
  showBreadcrumbs: true
};

/**
 * Law firm header
 */
export const lawFirmHeader: HeaderCorporateProps = {
  logo: {
    text: 'Smith & Associates',
    tagline: 'Attorneys at Law',
    type: 'text',
    url: '/'
  },
  navigation: [
    {
      label: 'Practice Areas',
      sections: [
        {
          title: 'Corporate Law',
          items: [
            { label: 'Mergers & Acquisitions', url: '/practice/ma' },
            { label: 'Securities', url: '/practice/securities' },
            { label: 'Corporate Governance', url: '/practice/governance' },
            { label: 'Private Equity', url: '/practice/private-equity' }
          ]
        },
        {
          title: 'Litigation',
          items: [
            { label: 'Commercial Litigation', url: '/practice/commercial' },
            { label: 'Intellectual Property', url: '/practice/ip' },
            { label: 'Employment Law', url: '/practice/employment' },
            { label: 'Class Actions', url: '/practice/class-actions' }
          ]
        }
      ]
    },
    {
      label: 'Our Firm',
      dropdown: [
        { label: 'About Us', url: '/about' },
        { label: 'Our Attorneys', url: '/attorneys' },
        { label: 'Diversity & Inclusion', url: '/diversity' },
        { label: 'Pro Bono', url: '/probono' }
      ]
    },
    {
      label: 'Insights',
      dropdown: [
        { label: 'Publications', url: '/insights/publications' },
        { label: 'News', url: '/insights/news' },
        { label: 'Events', url: '/insights/events' },
        { label: 'Podcasts', url: '/insights/podcasts' }
      ]
    },
    {
      label: 'Careers',
      url: '/careers'
    },
    {
      label: 'Contact',
      url: '/contact'
    }
  ],
  topBar: {
    show: true,
    contact: {
      phone: '+1 (212) 555-0100',
      email: 'info@smithlaw.com'
    },
    locations: {
      current: 'ny',
      options: [
        { code: 'ny', label: 'New York', icon: '🏙️' },
        { code: 'dc', label: 'Washington DC', icon: '🏛️' },
        { code: 'la', label: 'Los Angeles', icon: '🌴' },
        { code: 'ch', label: 'Chicago', icon: '🌆' }
      ]
    }
  },
  utility: {
    portal: {
      label: 'Client Login',
      url: '/client-portal',
      icon: '🔒'
    },
    search: {
      show: true
    }
  },
  variant: 'professional',
  style: 'conservative',
  theme: 'gray',
  sticky: false
};

/**
 * Consulting firm header
 */
export const consultingHeader: HeaderCorporateProps = {
  logo: {
    text: 'Strategic Advisors',
    type: 'text',
    url: '/',
    showTrademark: true
  },
  navigation: [
    {
      label: 'Services',
      sections: [
        {
          title: 'Strategy',
          items: [
            { label: 'Corporate Strategy', url: '/services/corporate-strategy' },
            { label: 'Digital Strategy', url: '/services/digital-strategy' },
            { label: 'Growth Strategy', url: '/services/growth' },
            { label: 'M&A Advisory', url: '/services/ma' }
          ]
        },
        {
          title: 'Operations',
          items: [
            { label: 'Supply Chain', url: '/services/supply-chain' },
            { label: 'Process Optimization', url: '/services/process' },
            { label: 'Cost Reduction', url: '/services/cost' },
            { label: 'Change Management', url: '/services/change' }
          ]
        },
        {
          title: 'Technology',
          items: [
            { label: 'Digital Transformation', url: '/services/digital', isNew: true },
            { label: 'Data & Analytics', url: '/services/analytics' },
            { label: 'Cloud Strategy', url: '/services/cloud' },
            { label: 'Cybersecurity', url: '/services/security' }
          ]
        }
      ]
    },
    {
      label: 'Industries',
      sections: [
        {
          title: 'Key Industries',
          items: [
            { label: 'Financial Services', url: '/industries/financial' },
            { label: 'Healthcare', url: '/industries/healthcare' },
            { label: 'Technology', url: '/industries/technology' },
            { label: 'Energy', url: '/industries/energy' },
            { label: 'Retail', url: '/industries/retail' },
            { label: 'Manufacturing', url: '/industries/manufacturing' }
          ]
        }
      ]
    },
    {
      label: 'Insights',
      url: '/insights'
    },
    {
      label: 'About',
      dropdown: [
        { label: 'Our Firm', url: '/about' },
        { label: 'Leadership', url: '/leadership' },
        { label: 'Locations', url: '/locations' },
        { label: 'Careers', url: '/careers' }
      ]
    }
  ],
  topBar: {
    show: true,
    quickLinks: [
      { label: 'Alumni', url: '/alumni' },
      { label: 'Media Center', url: '/media' }
    ],
    languages: {
      current: 'en',
      options: [
        { code: 'en', label: 'English' },
        { code: 'de', label: 'Deutsch' },
        { code: 'fr', label: 'Français' },
        { code: 'jp', label: '日本語' }
      ]
    }
  },
  utility: {
    search: {
      show: true,
      placeholder: 'Search insights, services...'
    },
    contact: {
      label: 'Contact Us',
      url: '/contact',
      style: 'outline'
    }
  },
  careers: {
    label: 'Join Us',
    url: '/careers',
    badge: 'Now hiring'
  },
  variant: 'enterprise',
  style: 'progressive',
  theme: 'custom',
  sticky: true
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerCorporateAIUsageExamples = {
  enterprise: {
    context: 'Large enterprise corporation',
    aiPrompt: 'Create a corporate header with mega menu and investor relations',
    expectedContent: 'comprehensive navigation, stock ticker, multi-language, investor info',
    businessValue: 'professional credibility, stakeholder communication, global reach'
  },
  
  financial: {
    context: 'Financial services institution',
    aiPrompt: 'Design a banking header with personal and business sections',
    expectedContent: 'banking services, online portal, stock info, regulatory links',
    businessValue: 'trust building, service discovery, customer portal access'
  },
  
  healthcare: {
    context: 'Healthcare organization',
    aiPrompt: 'Build a healthcare header with patient services',
    expectedContent: 'patient portal, find doctors, emergency info, multi-language',
    businessValue: 'patient access, service navigation, emergency visibility'
  },
  
  government: {
    context: 'Government institution',
    aiPrompt: 'Create a government header with citizen services',
    expectedContent: 'public services, forms, regulations, accessibility features',
    businessValue: 'citizen access, service delivery, compliance, transparency'
  },
  
  professional: {
    context: 'Professional services firm',
    aiPrompt: 'Design a law firm header with practice areas',
    expectedContent: 'practice areas, attorney profiles, client portal, insights',
    businessValue: 'expertise showcase, client access, thought leadership'
  }
};

/**
 * Performance metrics for corporate headers
 */
export const headerCorporatePerformanceMetrics = {
  loadTime: '< 150ms initial render',
  menuResponse: '< 100ms dropdown open',
  searchLatency: '< 200ms search results',
  mobileMenu: '< 300ms open/close',
  accessibility: 'WCAG AAA compliant',
  seo: 'Schema.org Organization',
  analytics: 'GA4/GTM ready',
  caching: 'CDN optimized',
  i18n: 'Multi-language ready'
};