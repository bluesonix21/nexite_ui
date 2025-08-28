/**
 * @component Footer Navigation
 * @description Professional footer sections with multi-column layouts, newsletter signup, and comprehensive site information
 * @category navigation
 * @usage website-footer, site-footer, page-footer, bottom-navigation, site-info
 * @style modern, classic, minimal, corporate, creative, tech, elegant, bold
 * @responsive mobile-first design, responsive breakpoints, adaptive layouts, mobile-optimized
 * @dependencies tailwindcss, lucide-icons, newsletter-forms, social-media-integration
 * @keywords footer, navigation, links, newsletter, social, contact, company
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { footerTemplate } from './template';
import { FooterProps } from './types';
import { footerVariants } from './variants';

export const footerComponent: NexiteComponent<FooterProps> = {
  // Basic Information
  id: 'nx-navigation-footer',
  label: 'Footer Navigation',
  category: 'navigation',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="22" height="3" x="1" y="3" rx="0.5"/>
    <rect width="22" height="3" x="1" y="9" rx="0.5"/>
    <rect width="22" height="3" x="1" y="15" rx="0.5"/>
  </svg>`,
  description: 'Professional footer sections with multi-column layouts, newsletter integration, social links, and comprehensive site information',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive footer navigation component designed for modern websites and applications. Features multiple layout variants (standard, minimal, centered, split, stacked, sidebar, newsletter, compact, extended, creative), extensive customization options, newsletter signup forms, social media integration, company information display, app download links, trust badges, payment methods, and advanced responsive design. Perfect for corporate websites, e-commerce platforms, SaaS applications, and professional web projects.',
    
    keywords: [
      // Primary keywords
      'footer', 'navigation', 'site-footer', 'page-footer', 'bottom-nav', 'footbar',
      
      // Layout keywords
      'footer-layout', 'footer-design', 'multi-column-footer', 'footer-sections',
      'footer-columns', 'footer-grid', 'footer-structure', 'footer-organization',
      
      // Content keywords
      'company-info', 'contact-info', 'site-links', 'footer-links', 'footer-menu',
      'legal-links', 'privacy-policy', 'terms-service', 'footer-content',
      
      // Newsletter keywords
      'newsletter-signup', 'email-subscription', 'newsletter-form', 'email-capture',
      'mailing-list', 'newsletter-integration', 'email-marketing', 'subscriber-form',
      
      // Social media keywords
      'social-links', 'social-media', 'social-icons', 'social-integration',
      'social-platforms', 'social-networking', 'follow-us', 'social-presence',
      
      // Business keywords
      'contact-information', 'business-info', 'company-details', 'office-address',
      'phone-number', 'email-address', 'business-hours', 'location-info',
      
      // E-commerce keywords
      'payment-methods', 'trust-badges', 'security-badges', 'certifications',
      'awards', 'payment-icons', 'secure-checkout', 'payment-options',
      
      // App keywords
      'app-download', 'mobile-app', 'app-store', 'google-play', 'download-links',
      'qr-code', 'app-badges', 'mobile-download',
      
      // Legal keywords
      'copyright', 'legal-notice', 'terms-conditions', 'privacy-policy',
      'disclaimer', 'legal-information', 'compliance', 'gdpr',
      
      // International keywords
      'language-selector', 'currency-selector', 'localization', 'internationalization',
      'multi-language', 'multi-currency', 'regional-settings', 'locale-switcher',
      
      // Style keywords
      'modern-footer', 'classic-footer', 'minimal-footer', 'corporate-footer',
      'creative-footer', 'tech-footer', 'elegant-footer', 'bold-footer',
      
      // Theme keywords
      'light-footer', 'dark-footer', 'gradient-footer', 'branded-footer',
      'contrast-footer', 'monochrome-footer', 'primary-footer', 'neutral-footer',
      
      // Behavior keywords
      'sticky-footer', 'back-to-top', 'footer-animations', 'hover-effects',
      'responsive-footer', 'mobile-footer', 'adaptive-footer', 'flexible-footer',
      
      // SEO keywords
      'seo-footer', 'structured-data', 'schema-markup', 'footer-seo',
      'search-engine', 'crawlable-footer', 'sitemap-footer', 'indexed-links',
      
      // Accessibility keywords
      'accessible-footer', 'screen-reader', 'keyboard-navigation', 'aria-footer',
      'semantic-footer', 'inclusive-design', 'wcag-compliant', 'a11y-footer',
      
      // Analytics keywords
      'footer-tracking', 'analytics-footer', 'conversion-tracking', 'click-tracking',
      'newsletter-tracking', 'social-tracking', 'link-analytics', 'footer-metrics'
    ],
    
    useCases: [
      'website-footer', 'site-footer', 'page-footer', 'app-footer',
      'bottom-navigation', 'site-info', 'contact-footer', 'business-footer',
      'company-footer', 'corporate-footer', 'ecommerce-footer', 'landing-footer'
    ],
    
    styles: [
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'tech', 'elegant', 'bold', 'professional', 'sleek'
    ],
    
    variants: [
      // Layout variants
      'standard', 'minimal', 'centered', 'split', 'stacked',
      'sidebar', 'newsletter', 'compact', 'extended', 'creative',
      
      // Style variants
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'tech', 'elegant', 'bold',
      
      // Theme variants
      'light', 'dark', 'primary', 'neutral', 'gradient',
      'contrast', 'monochrome', 'branded',
      
      // Feature variants
      'with-newsletter', 'with-social', 'with-contact', 'with-apps',
      'with-trust-badges', 'with-payments', 'with-language', 'with-back-to-top'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-navigation-header',
      'nx-forms-newsletter',
      'nx-forms-contact'
    ],
    
    intents: [
      'Add footer navigation',
      'Create website footer',
      'Add site footer',
      'Create page footer',
      'Add bottom navigation',
      'Create footer section',
      'Add company footer',
      'Create business footer',
      'Add contact footer',
      'Create info footer',
      'Add newsletter footer',
      'Create subscription footer',
      'Add social footer',
      'Create social links',
      'Add footer links',
      'Create footer menu',
      'Add footer columns',
      'Create multi-column footer',
      'Add responsive footer',
      'Create mobile footer',
      'Add sticky footer',
      'Create back to top',
      'Add copyright footer',
      'Create legal footer',
      'Add payment footer',
      'Create trust footer',
      'Add app footer',
      'Create download footer',
      'Add language footer',
      'Create international footer',
      'Add modern footer',
      'Create contemporary footer',
      'Add minimal footer',
      'Create clean footer',
      'Add corporate footer',
      'Create professional footer',
      'Add creative footer',
      'Create artistic footer',
      'Add tech footer',
      'Create technology footer',
      'Add elegant footer',
      'Create sophisticated footer',
      'Add bold footer',
      'Create impactful footer',
      'Add ecommerce footer',
      'Create shopping footer',
      'Add SaaS footer',
      'Create platform footer',
      'Add startup footer',
      'Create agency footer',
      'Add portfolio footer',
      'Create personal footer',
      'Add blog footer',
      'Create content footer'
    ],
    
    industries: [
      'technology', 'saas', 'startup', 'enterprise', 'corporate',
      'ecommerce', 'retail', 'finance', 'healthcare', 'education',
      'agency', 'portfolio', 'blog', 'news', 'media',
      'nonprofit', 'government', 'consulting', 'service', 'platform',
      'marketplace', 'community', 'social', 'entertainment', 'travel'
    ],
    
    contentTypes: [
      'site-navigation', 'footer-menu', 'company-info', 'contact-details',
      'social-links', 'newsletter-signup', 'legal-links', 'business-info',
      'footer-content', 'site-links', 'app-downloads', 'trust-badges'
    ]
  },

  // Template & Rendering
  template: footerTemplate,
  
  // Default Props - User-friendly defaults
  defaultProps: {
    company: {
      name: 'Your Company',
      description: 'We create amazing products and services that help businesses grow and succeed in the digital world.',
      logo: {
        type: 'text',
        text: 'Your Company',
        className: 'font-bold text-xl'
      },
      address: {
        street: '123 Business Street',
        city: 'San Francisco',
        state: 'CA',
        zip: '94107',
        country: 'United States'
      },
      contact: {
        phone: '+1 (555) 123-4567',
        email: 'hello@yourcompany.com'
      },
      hours: {
        weekdays: '9:00 AM - 6:00 PM',
        weekends: 'Closed',
        timezone: 'PST'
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
            id: 'changelog',
            label: 'Changelog',
            href: '/changelog'
          }
        ]
      },
      {
        id: 'resources',
        title: 'Resources',
        links: [
          {
            id: 'documentation',
            label: 'Documentation',
            href: '/docs',
            icon: 'book-open'
          },
          {
            id: 'help-center',
            label: 'Help Center',
            href: '/help',
            icon: 'help-circle'
          },
          {
            id: 'blog',
            label: 'Blog',
            href: '/blog'
          },
          {
            id: 'community',
            label: 'Community',
            href: '/community',
            external: true
          },
          {
            id: 'status',
            label: 'Status',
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
            label: 'About Us',
            href: '/about'
          },
          {
            id: 'careers',
            label: 'Careers',
            href: '/careers',
            featured: true
          },
          {
            id: 'news',
            label: 'News',
            href: '/news'
          },
          {
            id: 'investors',
            label: 'Investors',
            href: '/investors'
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
        href: 'https://twitter.com/yourcompany',
        label: 'Twitter'
      },
      {
        platform: 'linkedin',
        href: 'https://linkedin.com/company/yourcompany',
        label: 'LinkedIn'
      },
      {
        platform: 'github',
        href: 'https://github.com/yourcompany',
        label: 'GitHub'
      },
      {
        platform: 'youtube',
        href: 'https://youtube.com/yourcompany',
        label: 'YouTube'
      }
    ],
    newsletter: {
      enabled: true,
      title: 'Stay Updated',
      description: 'Get the latest news, updates, and insights delivered straight to your inbox.',
      placeholder: 'Enter your email address',
      buttonText: 'Subscribe',
      frequency: 'Weekly newsletter',
      showPrivacy: true,
      privacyLink: '/privacy'
    },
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
        id: 'cookies',
        label: 'Cookie Policy',
        href: '/cookies'
      },
      {
        id: 'security',
        label: 'Security',
        href: '/security'
      }
    ],
    variant: 'standard',
    style: 'modern',
    theme: 'light',
    copyright: '',
    showSeparator: true,
    maxWidth: 'xl',
    centered: false,
    animated: true,
    enableHover: true,
    backToTop: true,
    spacing: {
      top: 'normal',
      bottom: 'normal',
      sections: 'normal'
    },
    responsive: {
      mobile: {
        stackSections: true,
        hideNewsletter: false,
        hideSocial: false
      },
      tablet: {
        columns: 2,
        compactSpacing: false
      }
    },
    analytics: {
      trackLinkClick: true,
      trackNewsletterSignup: true,
      trackSocialClick: true,
      trackAppDownload: true
    },
    seo: {
      structuredData: true,
      organizationSchema: true,
      contactSchema: true
    },
    sectionId: 'footer'
  },

  // Variants Configuration
  variants: footerVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    company: true,
    sections: true,
    social: true,
    newsletter: true,
    legal: true,
    apps: true,
    trustBadges: true,
    payments: true,
    responsive: true,
    animations: true,
    accessibility: true,
    analytics: true,
    seo: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'lucide-icons', 'forms', 'responsive-design'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      company: {
        name: 'Nexite',
        description: 'The most powerful AI-powered website builder. Create stunning websites in minutes with our intelligent design system and comprehensive component library.',
        logo: {
          type: 'text',
          text: 'Nexite',
          className: 'font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'
        },
        address: {
          street: '123 Innovation Drive',
          city: 'San Francisco',
          state: 'CA',
          zip: '94107',
          country: 'United States'
        },
        contact: {
          phone: '+1 (555) 123-4567',
          email: 'hello@nexite.com'
        },
        hours: {
          weekdays: '9:00 AM - 6:00 PM',
          weekends: '10:00 AM - 4:00 PM',
          timezone: 'Pacific Time'
        }
      },
      sections: [
        {
          id: 'product',
          title: 'Product',
          description: 'Powerful tools for modern websites',
          icon: 'star',
          links: [
            {
              id: 'ai-builder',
              label: 'AI Website Builder',
              href: '/ai-builder',
              description: 'Create websites with AI assistance',
              featured: true
            },
            {
              id: 'templates',
              label: 'Templates',
              href: '/templates',
              description: 'Professional website templates'
            },
            {
              id: 'components',
              label: 'Components',
              href: '/components',
              description: 'Reusable UI components'
            },
            {
              id: 'hosting',
              label: 'Hosting',
              href: '/hosting',
              description: 'Fast and reliable hosting'
            },
            {
              id: 'domains',
              label: 'Domains',
              href: '/domains',
              description: 'Custom domain names'
            }
          ]
        },
        {
          id: 'solutions',
          title: 'Solutions',
          description: 'Tailored for your industry',
          icon: 'briefcase',
          links: [
            {
              id: 'business',
              label: 'Business',
              href: '/solutions/business',
              description: 'Professional business websites'
            },
            {
              id: 'ecommerce',
              label: 'E-commerce',
              href: '/solutions/ecommerce',
              description: 'Online stores that convert'
            },
            {
              id: 'portfolio',
              label: 'Portfolio',
              href: '/solutions/portfolio',
              description: 'Showcase your work'
            },
            {
              id: 'blog',
              label: 'Blog',
              href: '/solutions/blog',
              description: 'Content publishing platform'
            },
            {
              id: 'agency',
              label: 'Agency',
              href: '/solutions/agency',
              description: 'Tools for creative agencies'
            }
          ]
        },
        {
          id: 'resources',
          title: 'Resources',
          description: 'Learn and get support',
          icon: 'book-open',
          links: [
            {
              id: 'documentation',
              label: 'Documentation',
              href: '/docs',
              icon: 'book-open'
            },
            {
              id: 'tutorials',
              label: 'Tutorials',
              href: '/tutorials',
              icon: 'play-circle'
            },
            {
              id: 'help-center',
              label: 'Help Center',
              href: '/help',
              icon: 'help-circle'
            },
            {
              id: 'community',
              label: 'Community',
              href: '/community',
              icon: 'users',
              external: true
            },
            {
              id: 'api',
              label: 'API Reference',
              href: '/api',
              icon: 'code',
              external: true
            }
          ]
        },
        {
          id: 'company',
          title: 'Company',
          description: 'About Nexite',
          icon: 'building',
          links: [
            {
              id: 'about',
              label: 'About Us',
              href: '/about'
            },
            {
              id: 'careers',
              label: 'Careers',
              href: '/careers',
              featured: true
            },
            {
              id: 'news',
              label: 'News',
              href: '/news'
            },
            {
              id: 'blog',
              label: 'Blog',
              href: '/blog'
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
          href: 'https://twitter.com/nexite',
          label: 'Twitter',
          followCount: '12.5K'
        },
        {
          platform: 'linkedin',
          href: 'https://linkedin.com/company/nexite',
          label: 'LinkedIn',
          followCount: '8.2K'
        },
        {
          platform: 'github',
          href: 'https://github.com/nexite',
          label: 'GitHub',
          followCount: '15.7K'
        },
        {
          platform: 'youtube',
          href: 'https://youtube.com/nexite',
          label: 'YouTube',
          followCount: '25.3K'
        },
        {
          platform: 'discord',
          href: 'https://discord.gg/nexite',
          label: 'Discord',
          followCount: '5.8K'
        }
      ],
      newsletter: {
        enabled: true,
        title: 'Stay in the Loop',
        description: 'Get the latest updates on new features, templates, and AI improvements delivered to your inbox.',
        placeholder: 'Enter your email address',
        buttonText: 'Subscribe',
        frequency: 'Weekly newsletter, no spam',
        showPrivacy: true,
        privacyLink: '/privacy',
        successMessage: 'Thanks for subscribing! Check your email to confirm.'
      },
      appDownloads: [
        {
          platform: 'ios',
          href: 'https://apps.apple.com/app/nexite',
          label: 'Download for iOS',
          badge: '/badges/app-store.png'
        },
        {
          platform: 'android',
          href: 'https://play.google.com/store/apps/details?id=com.nexite',
          label: 'Download for Android',
          badge: '/badges/google-play.png'
        }
      ],
      trustBadges: [
        {
          name: 'SOC 2 Certified',
          image: '/badges/soc2.png',
          alt: 'SOC 2 Type II Certified'
        },
        {
          name: 'GDPR Compliant',
          image: '/badges/gdpr.png',
          alt: 'GDPR Compliant'
        },
        {
          name: 'ISO 27001',
          image: '/badges/iso27001.png',
          alt: 'ISO 27001 Certified'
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
          id: 'cookies',
          label: 'Cookie Policy',
          href: '/cookies'
        },
        {
          id: 'security',
          label: 'Security',
          href: '/security'
        },
        {
          id: 'acceptable-use',
          label: 'Acceptable Use',
          href: '/acceptable-use'
        }
      ],
      languages: {
        enabled: true,
        current: 'English',
        options: [
          { code: 'en', name: 'English', flag: '🇺🇸' },
          { code: 'es', name: 'Español', flag: '🇪🇸' },
          { code: 'fr', name: 'Français', flag: '🇫🇷' },
          { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
          { code: 'ja', name: '日本語', flag: '🇯🇵' }
        ]
      },
      currencies: {
        enabled: true,
        current: 'USD',
        options: [
          { code: 'USD', name: 'US Dollar', symbol: '$' },
          { code: 'EUR', name: 'Euro', symbol: '€' },
          { code: 'GBP', name: 'British Pound', symbol: '£' },
          { code: 'JPY', name: 'Japanese Yen', symbol: '¥' }
        ]
      },
      variant: 'standard',
      style: 'modern',
      theme: 'light',
      copyright: '© 2024 Nexite, Inc. All rights reserved.',
      showSeparator: true,
      maxWidth: 'xl',
      centered: false,
      animated: true,
      enableHover: true,
      backToTop: true,
      spacing: {
        top: 'normal',
        bottom: 'normal',
        sections: 'normal'
      },
      responsive: {
        mobile: {
          stackSections: true,
          hideNewsletter: false,
          hideSocial: false
        },
        tablet: {
          columns: 2,
          compactSpacing: false
        }
      },
      analytics: {
        trackLinkClick: true,
        trackNewsletterSignup: true,
        trackSocialClick: true,
        trackAppDownload: true
      },
      seo: {
        structuredData: true,
        organizationSchema: true,
        contactSchema: true
      }
    },
    containerClasses: 'min-h-screen bg-background flex flex-col',
    description: 'Professional footer navigation with multi-column layouts, newsletter signup, social links, and comprehensive site information'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['footer', 'navigation', 'newsletter', 'social', 'contact', 'company', 'responsive', 'professional']
};

export default footerComponent;

// Export types for external use
export type { 
  FooterProps, 
  FooterSection,
  FooterLink,
  FooterSocialLink,
  NewsletterConfig,
  CompanyInfo,
  AppDownload,
  FooterVariant, 
  FooterStyle, 
  FooterTheme
} from './types';
export { footerVariants } from './variants';
export { footerTemplate } from './template';