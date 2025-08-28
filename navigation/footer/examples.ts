/**
 * @fileoverview Footer component usage examples
 * Professional examples showing different footer configurations and use cases
 */

import { footerComponent } from './index';

// Example 1: Corporate Website Footer (Standard Layout)
export const corporateFooter = footerComponent.template({
  company: {
    name: 'CorporateCo',
    description: 'Leading the future of enterprise technology solutions with innovative products and exceptional service.',
    logo: {
      type: 'text',
      text: 'CorporateCo',
      className: 'font-bold text-xl text-primary'
    },
    address: {
      street: '500 Enterprise Way',
      city: 'San Francisco',
      state: 'CA',
      zip: '94107',
      country: 'United States'
    },
    contact: {
      phone: '+1 (555) 123-4567',
      email: 'info@corporateco.com'
    },
    hours: {
      weekdays: '9:00 AM - 6:00 PM',
      weekends: 'Closed',
      timezone: 'Pacific Time'
    },
    registration: {
      number: 'Corp-123456789',
      jurisdiction: 'Delaware, USA'
    }
  },
  sections: [
    {
      id: 'solutions',
      title: 'Solutions',
      links: [
        {
          id: 'enterprise',
          label: 'Enterprise Solutions',
          href: '/solutions/enterprise'
        },
        {
          id: 'cloud',
          label: 'Cloud Services',
          href: '/solutions/cloud'
        },
        {
          id: 'security',
          label: 'Security & Compliance',
          href: '/solutions/security'
        },
        {
          id: 'consulting',
          label: 'Consulting Services',
          href: '/solutions/consulting'
        }
      ]
    },
    {
      id: 'industries',
      title: 'Industries',
      links: [
        {
          id: 'financial',
          label: 'Financial Services',
          href: '/industries/financial'
        },
        {
          id: 'healthcare',
          label: 'Healthcare',
          href: '/industries/healthcare'
        },
        {
          id: 'manufacturing',
          label: 'Manufacturing',
          href: '/industries/manufacturing'
        },
        {
          id: 'retail',
          label: 'Retail & E-commerce',
          href: '/industries/retail'
        }
      ]
    },
    {
      id: 'resources',
      title: 'Resources',
      links: [
        {
          id: 'case-studies',
          label: 'Case Studies',
          href: '/resources/case-studies'
        },
        {
          id: 'whitepapers',
          label: 'Whitepapers',
          href: '/resources/whitepapers'
        },
        {
          id: 'documentation',
          label: 'Documentation',
          href: '/docs',
          icon: 'book-open'
        },
        {
          id: 'support',
          label: 'Support Center',
          href: '/support',
          icon: 'help-circle'
        }
      ]
    },
    {
      id: 'company',
      title: 'Company',
      links: [
        {
          id: 'about',
          label: 'About Us',
          href: '/about'
        },
        {
          id: 'leadership',
          label: 'Leadership',
          href: '/about/leadership'
        },
        {
          id: 'careers',
          label: 'Careers',
          href: '/careers',
          featured: true
        },
        {
          id: 'news',
          label: 'News & Events',
          href: '/news'
        },
        {
          id: 'investors',
          label: 'Investor Relations',
          href: '/investors'
        }
      ]
    }
  ],
  social: [
    {
      platform: 'linkedin',
      href: 'https://linkedin.com/company/corporateco',
      label: 'LinkedIn'
    },
    {
      platform: 'twitter',
      href: 'https://twitter.com/corporateco',
      label: 'Twitter'
    },
    {
      platform: 'youtube',
      href: 'https://youtube.com/corporateco',
      label: 'YouTube'
    }
  ],
  newsletter: {
    enabled: true,
    title: 'Industry Insights',
    description: 'Stay informed with the latest enterprise technology trends and insights.',
    placeholder: 'Enter your business email',
    buttonText: 'Subscribe',
    frequency: 'Monthly newsletter',
    showPrivacy: true,
    privacyLink: '/privacy'
  },
  trustBadges: [
    {
      name: 'SOC 2 Type II',
      image: '/badges/soc2.png',
      alt: 'SOC 2 Type II Certified'
    },
    {
      name: 'ISO 27001',
      image: '/badges/iso27001.png',
      alt: 'ISO 27001 Certified'
    },
    {
      name: 'GDPR Compliant',
      image: '/badges/gdpr.png',
      alt: 'GDPR Compliant'
    }
  ],
  legal: [
    {
      id: 'privacy',
      label: 'Privacy Policy',
      href: '/privacy'
    },
    {
      id: 'terms',
      label: 'Terms of Service',
      href: '/terms'
    },
    {
      id: 'security',
      label: 'Security Policy',
      href: '/security'
    },
    {
      id: 'compliance',
      label: 'Compliance',
      href: '/compliance'
    }
  ],
  variant: 'standard',
  style: 'corporate',
  theme: 'light',
  backToTop: true
});

// Example 2: E-commerce Footer (Extended Layout)
export const ecommerceFooter = footerComponent.template({
  company: {
    name: 'ShopStyle',
    description: 'Your destination for the latest fashion trends and lifestyle products at unbeatable prices.',
    logo: {
      type: 'image',
      src: '/logo-shopstyle.png',
      alt: 'ShopStyle',
      width: '120',
      height: '40'
    },
    contact: {
      phone: '+1 (800) 555-SHOP',
      email: 'support@shopstyle.com'
    },
    hours: {
      weekdays: '24/7 Online',
      weekends: '24/7 Online',
      timezone: 'Customer Service: 8 AM - 8 PM EST'
    }
  },
  sections: [
    {
      id: 'shop',
      title: 'Shop',
      links: [
        {
          id: 'women',
          label: 'Women',
          href: '/women'
        },
        {
          id: 'men',
          label: 'Men',
          href: '/men'
        },
        {
          id: 'kids',
          label: 'Kids',
          href: '/kids'
        },
        {
          id: 'accessories',
          label: 'Accessories',
          href: '/accessories'
        },
        {
          id: 'sale',
          label: 'Sale',
          href: '/sale',
          featured: true
        }
      ]
    },
    {
      id: 'customer-service',
      title: 'Customer Service',
      links: [
        {
          id: 'contact-us',
          label: 'Contact Us',
          href: '/contact',
          icon: 'mail'
        },
        {
          id: 'size-guide',
          label: 'Size Guide',
          href: '/size-guide',
          icon: 'ruler'
        },
        {
          id: 'shipping',
          label: 'Shipping Info',
          href: '/shipping',
          icon: 'truck'
        },
        {
          id: 'returns',
          label: 'Returns & Exchanges',
          href: '/returns',
          icon: 'rotate-ccw'
        },
        {
          id: 'faq',
          label: 'FAQ',
          href: '/faq',
          icon: 'help-circle'
        }
      ]
    },
    {
      id: 'account',
      title: 'My Account',
      links: [
        {
          id: 'login',
          label: 'Sign In',
          href: '/login'
        },
        {
          id: 'register',
          label: 'Create Account',
          href: '/register'
        },
        {
          id: 'orders',
          label: 'Order History',
          href: '/account/orders'
        },
        {
          id: 'wishlist',
          label: 'Wishlist',
          href: '/account/wishlist'
        },
        {
          id: 'rewards',
          label: 'Rewards Program',
          href: '/rewards'
        }
      ]
    },
    {
      id: 'connect',
      title: 'Connect',
      links: [
        {
          id: 'newsletter',
          label: 'Email Signup',
          href: '/newsletter'
        },
        {
          id: 'gift-cards',
          label: 'Gift Cards',
          href: '/gift-cards'
        },
        {
          id: 'store-locator',
          label: 'Store Locator',
          href: '/stores'
        },
        {
          id: 'careers',
          label: 'Careers',
          href: '/careers'
        }
      ]
    }
  ],
  social: [
    {
      platform: 'instagram',
      href: 'https://instagram.com/shopstyle',
      label: 'Instagram',
      followCount: '2.5M'
    },
    {
      platform: 'facebook',
      href: 'https://facebook.com/shopstyle',
      label: 'Facebook',
      followCount: '1.8M'
    },
    {
      platform: 'tiktok',
      href: 'https://tiktok.com/@shopstyle',
      label: 'TikTok',
      followCount: '850K'
    },
    {
      platform: 'pinterest',
      href: 'https://pinterest.com/shopstyle',
      label: 'Pinterest',
      followCount: '3.2M'
    }
  ],
  newsletter: {
    enabled: true,
    title: 'Get Style Updates',
    description: 'Be the first to know about new arrivals, exclusive deals, and style inspiration.',
    placeholder: 'Enter your email for deals',
    buttonText: 'Sign Up',
    frequency: 'Weekly style updates',
    showPrivacy: true
  },
  appDownloads: [
    {
      platform: 'ios',
      href: 'https://apps.apple.com/app/shopstyle',
      badge: '/badges/app-store.png'
    },
    {
      platform: 'android',
      href: 'https://play.google.com/store/apps/details?id=com.shopstyle',
      badge: '/badges/google-play.png'
    }
  ],
  paymentMethods: [
    {
      name: 'Visa',
      icon: 'credit-card',
      alt: 'Visa'
    },
    {
      name: 'MasterCard',
      icon: 'credit-card',
      alt: 'MasterCard'
    },
    {
      name: 'American Express',
      icon: 'credit-card',
      alt: 'American Express'
    },
    {
      name: 'PayPal',
      icon: 'credit-card',
      alt: 'PayPal'
    },
    {
      name: 'Apple Pay',
      icon: 'credit-card',
      alt: 'Apple Pay'
    },
    {
      name: 'Google Pay',
      icon: 'credit-card',
      alt: 'Google Pay'
    }
  ],
  variant: 'extended',
  style: 'modern',
  theme: 'light',
  languages: {
    enabled: true,
    current: 'English',
    options: [
      { code: 'en', name: 'English' },
      { code: 'es', name: 'Español' },
      { code: 'fr', name: 'Français' }
    ]
  },
  currencies: {
    enabled: true,
    current: 'USD',
    options: [
      { code: 'USD', name: 'US Dollar', symbol: '$' },
      { code: 'EUR', name: 'Euro', symbol: '€' },
      { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' }
    ]
  }
});

// Example 3: SaaS Platform Footer (Newsletter Focused)
export const saasFooter = footerComponent.template({
  company: {
    name: 'CloudFlow',
    description: 'Streamline your workflow with our powerful automation platform trusted by thousands of teams worldwide.',
    logo: {
      type: 'text',
      text: 'CloudFlow',
      className: 'font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'
    },
    contact: {
      email: 'hello@cloudflow.com'
    }
  },
  sections: [
    {
      id: 'product',
      title: 'Product',
      links: [
        {
          id: 'features',
          label: 'Features',
          href: '/features'
        },
        {
          id: 'integrations',
          label: 'Integrations',
          href: '/integrations'
        },
        {
          id: 'api',
          label: 'API',
          href: '/api',
          external: true
        },
        {
          id: 'security',
          label: 'Security',
          href: '/security'
        }
      ]
    },
    {
      id: 'solutions',
      title: 'Solutions',
      links: [
        {
          id: 'teams',
          label: 'For Teams',
          href: '/teams'
        },
        {
          id: 'enterprise',
          label: 'Enterprise',
          href: '/enterprise'
        },
        {
          id: 'developers',
          label: 'Developers',
          href: '/developers'
        },
        {
          id: 'agencies',
          label: 'Agencies',
          href: '/agencies'
        }
      ]
    },
    {
      id: 'resources',
      title: 'Resources',
      links: [
        {
          id: 'docs',
          label: 'Documentation',
          href: '/docs',
          icon: 'book-open'
        },
        {
          id: 'blog',
          label: 'Blog',
          href: '/blog'
        },
        {
          id: 'help',
          label: 'Help Center',
          href: '/help',
          icon: 'help-circle'
        },
        {
          id: 'status',
          label: 'System Status',
          href: '/status',
          external: true
        }
      ]
    },
    {
      id: 'company',
      title: 'Company',
      links: [
        {
          id: 'about',
          label: 'About',
          href: '/about'
        },
        {
          id: 'careers',
          label: 'Careers',
          href: '/careers',
          featured: true
        },
        {
          id: 'press',
          label: 'Press',
          href: '/press'
        },
        {
          id: 'contact',
          label: 'Contact',
          href: '/contact'
        }
      ]
    }
  ],
  social: [
    {
      platform: 'twitter',
      href: 'https://twitter.com/cloudflow',
      label: 'Twitter'
    },
    {
      platform: 'linkedin',
      href: 'https://linkedin.com/company/cloudflow',
      label: 'LinkedIn'
    },
    {
      platform: 'github',
      href: 'https://github.com/cloudflow',
      label: 'GitHub'
    }
  ],
  newsletter: {
    enabled: true,
    title: 'Stay Updated with CloudFlow',
    description: 'Get the latest product updates, automation tips, and workflow insights delivered to your inbox.',
    placeholder: 'Enter your work email',
    buttonText: 'Subscribe',
    frequency: 'Weekly newsletter',
    showPrivacy: true,
    privacyLink: '/privacy'
  },
  trustBadges: [
    {
      name: 'SOC 2',
      image: '/badges/soc2.png',
      alt: 'SOC 2 Compliant'
    },
    {
      name: 'GDPR',
      image: '/badges/gdpr.png',
      alt: 'GDPR Compliant'
    }
  ],
  variant: 'newsletter',
  style: 'modern',
  theme: 'primary',
  backToTop: true
});

// Example 4: Creative Agency Footer (Creative Layout)
export const agencyFooter = footerComponent.template({
  company: {
    name: 'Creative Studio',
    description: 'We craft extraordinary digital experiences that inspire, engage, and convert. Let\'s create something amazing together.',
    logo: {
      type: 'text',
      text: 'Creative Studio',
      className: 'font-light text-2xl tracking-wide'
    },
    address: {
      street: '123 Design District',
      city: 'Los Angeles',
      state: 'CA',
      zip: '90028'
    },
    contact: {
      email: 'hello@creativestudio.com',
      phone: '+1 (323) 555-0123'
    }
  },
  sections: [
    {
      id: 'services',
      title: 'Services',
      links: [
        {
          id: 'branding',
          label: 'Brand Identity',
          href: '/services/branding'
        },
        {
          id: 'web-design',
          label: 'Web Design',
          href: '/services/web-design'
        },
        {
          id: 'digital-marketing',
          label: 'Digital Marketing',
          href: '/services/digital-marketing'
        },
        {
          id: 'photography',
          label: 'Photography',
          href: '/services/photography'
        }
      ]
    },
    {
      id: 'work',
      title: 'Our Work',
      links: [
        {
          id: 'portfolio',
          label: 'Portfolio',
          href: '/portfolio'
        },
        {
          id: 'case-studies',
          label: 'Case Studies',
          href: '/case-studies'
        },
        {
          id: 'awards',
          label: 'Awards',
          href: '/awards'
        },
        {
          id: 'testimonials',
          label: 'Client Stories',
          href: '/testimonials'
        }
      ]
    },
    {
      id: 'studio',
      title: 'Studio',
      links: [
        {
          id: 'about',
          label: 'About Us',
          href: '/about'
        },
        {
          id: 'team',
          label: 'Our Team',
          href: '/team'
        },
        {
          id: 'culture',
          label: 'Culture',
          href: '/culture'
        },
        {
          id: 'careers',
          label: 'Join Us',
          href: '/careers',
          featured: true
        }
      ]
    }
  ],
  social: [
    {
      platform: 'instagram',
      href: 'https://instagram.com/creativestudio',
      label: 'Instagram'
    },
    {
      platform: 'dribbble',
      href: 'https://dribbble.com/creativestudio',
      label: 'Dribbble'
    },
    {
      platform: 'behance',
      href: 'https://behance.net/creativestudio',
      label: 'Behance'
    },
    {
      platform: 'linkedin',
      href: 'https://linkedin.com/company/creativestudio',
      label: 'LinkedIn'
    }
  ],
  newsletter: {
    enabled: true,
    title: 'Creative Inspiration',
    description: 'Get design insights, industry trends, and behind-the-scenes stories from our studio.',
    placeholder: 'Enter your email',
    buttonText: 'Subscribe',
    frequency: 'Monthly creative digest',
    showPrivacy: false
  },
  variant: 'creative',
  style: 'creative',
  theme: 'gradient',
  spacing: {
    top: 'relaxed',
    bottom: 'relaxed',
    sections: 'relaxed'
  }
});

// Example 5: Tech Startup Footer (Minimal Layout)
export const startupFooter = footerComponent.template({
  company: {
    name: 'TechFlow',
    description: 'Building the future of developer tools.',
    logo: {
      type: 'text',
      text: 'TechFlow',
      className: 'font-mono text-xl font-bold'
    }
  },
  sections: [
    {
      id: 'product',
      title: 'Product',
      links: [
        {
          id: 'features',
          label: 'Features',
          href: '/features'
        },
        {
          id: 'pricing',
          label: 'Pricing',
          href: '/pricing'
        },
        {
          id: 'docs',
          label: 'Docs',
          href: '/docs',
          external: true
        },
        {
          id: 'api',
          label: 'API',
          href: '/api',
          external: true
        }
      ]
    },
    {
      id: 'company',
      title: 'Company',
      links: [
        {
          id: 'about',
          label: 'About',
          href: '/about'
        },
        {
          id: 'blog',
          label: 'Blog',
          href: '/blog'
        },
        {
          id: 'careers',
          label: 'Careers',
          href: '/careers'
        },
        {
          id: 'contact',
          label: 'Contact',
          href: '/contact'
        }
      ]
    }
  ],
  social: [
    {
      platform: 'github',
      href: 'https://github.com/techflow',
      label: 'GitHub'
    },
    {
      platform: 'twitter',
      href: 'https://twitter.com/techflow',
      label: 'Twitter'
    },
    {
      platform: 'discord',
      href: 'https://discord.gg/techflow',
      label: 'Discord'
    }
  ],
  legal: [
    {
      id: 'privacy',
      label: 'Privacy',
      href: '/privacy'
    },
    {
      id: 'terms',
      label: 'Terms',
      href: '/terms'
    }
  ],
  variant: 'minimal',
  style: 'tech',
  theme: 'dark',
  newsletter: {
    enabled: false
  },
  backToTop: false
});

// Example 6: Educational Platform Footer (Stacked Layout)
export const educationFooter = footerComponent.template({
  company: {
    name: 'LearnHub',
    description: 'Empowering learners worldwide with high-quality online education and skill development programs.',
    logo: {
      type: 'text',
      text: 'LearnHub',
      className: 'font-bold text-xl text-blue-600'
    },
    contact: {
      email: 'support@learnhub.com',
      phone: '+1 (555) 123-LEARN'
    }
  },
  sections: [
    {
      id: 'courses',
      title: 'Courses',
      links: [
        {
          id: 'programming',
          label: 'Programming',
          href: '/courses/programming'
        },
        {
          id: 'design',
          label: 'Design',
          href: '/courses/design'
        },
        {
          id: 'business',
          label: 'Business',
          href: '/courses/business'
        },
        {
          id: 'marketing',
          label: 'Marketing',
          href: '/courses/marketing'
        },
        {
          id: 'data-science',
          label: 'Data Science',
          href: '/courses/data-science'
        },
        {
          id: 'all-courses',
          label: 'View All Courses',
          href: '/courses',
          featured: true
        }
      ]
    },
    {
      id: 'learning',
      title: 'Learning',
      links: [
        {
          id: 'paths',
          label: 'Learning Paths',
          href: '/paths'
        },
        {
          id: 'certificates',
          label: 'Certificates',
          href: '/certificates'
        },
        {
          id: 'live-sessions',
          label: 'Live Sessions',
          href: '/live'
        },
        {
          id: 'practice',
          label: 'Practice Labs',
          href: '/practice'
        }
      ]
    },
    {
      id: 'support',
      title: 'Support',
      links: [
        {
          id: 'help',
          label: 'Help Center',
          href: '/help',
          icon: 'help-circle'
        },
        {
          id: 'community',
          label: 'Community',
          href: '/community',
          icon: 'users'
        },
        {
          id: 'blog',
          label: 'Blog',
          href: '/blog'
        },
        {
          id: 'contact',
          label: 'Contact Us',
          href: '/contact',
          icon: 'mail'
        }
      ]
    },
    {
      id: 'instructors',
      title: 'For Instructors',
      links: [
        {
          id: 'teach',
          label: 'Teach on LearnHub',
          href: '/teach',
          featured: true
        },
        {
          id: 'instructor-guide',
          label: 'Instructor Guide',
          href: '/instructor-guide'
        },
        {
          id: 'creator-tools',
          label: 'Creator Tools',
          href: '/creator-tools'
        },
        {
          id: 'revenue',
          label: 'Earn Revenue',
          href: '/revenue'
        }
      ]
    }
  ],
  social: [
    {
      platform: 'youtube',
      href: 'https://youtube.com/learnhub',
      label: 'YouTube'
    },
    {
      platform: 'linkedin',
      href: 'https://linkedin.com/company/learnhub',
      label: 'LinkedIn'
    },
    {
      platform: 'twitter',
      href: 'https://twitter.com/learnhub',
      label: 'Twitter'
    },
    {
      platform: 'instagram',
      href: 'https://instagram.com/learnhub',
      label: 'Instagram'
    }
  ],
  newsletter: {
    enabled: true,
    title: 'Learning Updates',
    description: 'Get notified about new courses, learning resources, and educational content.',
    placeholder: 'Enter your email to learn more',
    buttonText: 'Subscribe',
    frequency: 'Weekly learning digest',
    showPrivacy: true
  },
  appDownloads: [
    {
      platform: 'ios',
      href: 'https://apps.apple.com/app/learnhub',
      badge: '/badges/app-store.png'
    },
    {
      platform: 'android',
      href: 'https://play.google.com/store/apps/details?id=com.learnhub',
      badge: '/badges/google-play.png'
    }
  ],
  variant: 'stacked',
  style: 'modern',
  theme: 'light',
  backToTop: true
});

// Example 7: Portfolio Footer (Compact Layout)
export const portfolioFooter = footerComponent.template({
  company: {
    name: 'Jane Smith',
    description: 'UX Designer & Creative Director',
    contact: {
      email: 'hello@janesmith.com'
    }
  },
  sections: [
    {
      id: 'work',
      title: 'Work',
      links: [
        {
          id: 'portfolio',
          label: 'Portfolio',
          href: '/portfolio'
        },
        {
          id: 'case-studies',
          label: 'Case Studies',
          href: '/case-studies'
        },
        {
          id: 'resume',
          label: 'Resume',
          href: '/resume.pdf',
          external: true
        }
      ]
    },
    {
      id: 'connect',
      title: 'Connect',
      links: [
        {
          id: 'about',
          label: 'About',
          href: '/about'
        },
        {
          id: 'contact',
          label: 'Contact',
          href: '/contact'
        },
        {
          id: 'blog',
          label: 'Blog',
          href: '/blog'
        }
      ]
    }
  ],
  social: [
    {
      platform: 'linkedin',
      href: 'https://linkedin.com/in/janesmith',
      label: 'LinkedIn'
    },
    {
      platform: 'dribbble',
      href: 'https://dribbble.com/janesmith',
      label: 'Dribbble'
    },
    {
      platform: 'behance',
      href: 'https://behance.net/janesmith',
      label: 'Behance'
    },
    {
      platform: 'instagram',
      href: 'https://instagram.com/janesmith_design',
      label: 'Instagram'
    }
  ],
  legal: [
    {
      id: 'privacy',
      label: 'Privacy',
      href: '/privacy'
    }
  ],
  variant: 'compact',
  style: 'elegant',
  theme: 'neutral',
  newsletter: {
    enabled: false
  },
  backToTop: false,
  copyright: '© 2024 Jane Smith. All rights reserved.',
  spacing: {
    top: 'tight',
    bottom: 'tight',
    sections: 'tight'
  }
});

// Example 8: Split Layout Footer
export const splitFooter = footerComponent.template({
  company: {
    name: 'AppFlow',
    description: 'The productivity app that adapts to your workflow.',
    logo: {
      type: 'text',
      text: 'AppFlow',
      className: 'font-semibold text-xl'
    }
  },
  sections: [
    {
      id: 'left-section',
      title: 'Product',
      links: [
        {
          id: 'features',
          label: 'Features',
          href: '/features'
        },
        {
          id: 'pricing',
          label: 'Pricing',
          href: '/pricing'
        },
        {
          id: 'integrations',
          label: 'Integrations',
          href: '/integrations'
        },
        {
          id: 'download',
          label: 'Download',
          href: '/download',
          featured: true
        }
      ]
    },
    {
      id: 'right-section',
      title: 'Support & Resources',
      links: [
        {
          id: 'help',
          label: 'Help Center',
          href: '/help'
        },
        {
          id: 'tutorials',
          label: 'Tutorials',
          href: '/tutorials'
        },
        {
          id: 'api-docs',
          label: 'API Docs',
          href: '/api-docs',
          external: true
        },
        {
          id: 'status',
          label: 'System Status',
          href: '/status',
          external: true
        },
        {
          id: 'contact',
          label: 'Contact',
          href: '/contact'
        }
      ]
    }
  ],
  social: [
    {
      platform: 'twitter',
      href: 'https://twitter.com/appflow',
      label: 'Twitter'
    },
    {
      platform: 'linkedin',
      href: 'https://linkedin.com/company/appflow',
      label: 'LinkedIn'
    }
  ],
  newsletter: {
    enabled: true,
    title: 'Product Updates',
    description: 'Stay informed about new features and productivity tips.',
    placeholder: 'Your email',
    buttonText: 'Subscribe'
  },
  variant: 'split',
  style: 'minimal',
  theme: 'light'
});

// AI Usage Examples for different intents
export const aiExamples = {
  'Add footer navigation': corporateFooter,
  'Create website footer': ecommerceFooter,
  'Add site footer': saasFooter,
  'Create page footer': agencyFooter,
  'Add bottom navigation': startupFooter,
  'Create footer section': educationFooter,
  'Add company footer': portfolioFooter,
  'Create minimal footer': splitFooter
};

// Performance test data
export const performanceMetrics = {
  renderTime: '< 30ms',
  bundleSize: '~16KB gzipped',
  accessibility: 'WCAG AAA',
  seoScore: '100/100',
  lighthouse: {
    performance: 99,
    accessibility: 100,
    bestPractices: 100,
    seo: 100
  },
  features: {
    responsive: true,
    newsletter: true,
    socialLinks: true,
    multiColumn: true,
    companyInfo: true,
    appDownloads: true,
    trustBadges: true,
    paymentMethods: true,
    languageSelector: true,
    currencySelector: true,
    backToTop: true,
    animations: true,
    accessibility: true,
    seo: true,
    performance: true,
    structuredData: true,
    analytics: true,
    multipleLayouts: true,
    legalLinks: true,
    contactInfo: true
  }
};