/**
 * @fileoverview Cookie Consent Banner component usage examples
 */

import { CookieConsentProps } from './types';
import { defaultCategories, positionPresets, stylePresets } from './variants';

// Example 1: Simple Cookie Banner
export const simpleCookieBanner: CookieConsentProps = {
  title: 'This website uses cookies',
  description: 'We use cookies to ensure you get the best experience on our website.',
  position: {
    type: 'bottom',
    horizontal: 'center',
    vertical: 'bottom'
  },
  style: {
    variant: 'minimal',
    theme: 'light',
    animation: 'slide'
  },
  buttons: {
    acceptAll: {
      text: 'Accept',
      style: 'primary',
      action: 'accept-all'
    },
    rejectAll: {
      text: 'Decline',
      style: 'ghost',
      action: 'reject-all'
    }
  }
};

// Example 2: GDPR Compliant Banner
export const gdprCompliantBanner: CookieConsentProps = {
  title: '🍪 We value your privacy',
  description: 'We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.',
  categories: defaultCategories,
  position: positionPresets.centerModal,
  style: stylePresets.modal,
  buttons: {
    acceptAll: {
      text: 'Accept All',
      style: 'primary',
      size: 'lg',
      action: 'accept-all'
    },
    rejectAll: {
      text: 'Reject All',
      style: 'secondary',
      size: 'lg',
      action: 'reject-all'
    },
    manage: {
      text: 'Manage Preferences',
      style: 'link',
      action: 'manage'
    }
  },
  legalLinks: {
    privacyPolicy: {
      text: 'Privacy Policy',
      url: '/privacy-policy',
      target: '_blank'
    },
    cookiePolicy: {
      text: 'Cookie Policy',
      url: '/cookie-policy',
      target: '_blank'
    }
  },
  showDetails: false,
  showCookieCount: true,
  compliance: {
    gdpr: true,
    requireConsent: true
  },
  storage: {
    type: 'localStorage',
    key: 'cookie-consent',
    expiryDays: 365
  }
};

// Example 3: CCPA Compliant Banner
export const ccpaCompliantBanner: CookieConsentProps = {
  title: 'Privacy Preferences',
  description: 'We use cookies and similar technologies. You have the right to opt-out of the sale or sharing of your personal information.',
  categories: [
    {
      id: 'necessary',
      name: 'Essential',
      description: 'Required for basic site functionality',
      required: true,
      defaultEnabled: true
    },
    {
      id: 'analytics',
      name: 'Analytics & Performance',
      description: 'Help us understand how visitors use our site',
      defaultEnabled: false
    },
    {
      id: 'advertising',
      name: 'Advertising & Targeting',
      description: 'Used to show relevant ads',
      defaultEnabled: false
    }
  ],
  position: positionPresets.bottomBar,
  style: {
    variant: 'bar',
    theme: 'dark',
    textSize: 'sm',
    animation: 'slide'
  },
  buttons: {
    acceptAll: {
      text: 'Accept',
      style: 'primary',
      action: 'accept-all'
    },
    rejectAll: {
      text: 'Do Not Sell My Personal Information',
      style: 'outline',
      action: 'reject-all'
    }
  },
  compliance: {
    ccpa: true
  }
};

// Example 4: Floating Card Style
export const floatingCardBanner: CookieConsentProps = {
  title: '🍪 Cookie Settings',
  description: 'We use cookies for a better experience.',
  icon: '🍪',
  position: positionPresets.floating,
  style: stylePresets.floating,
  categories: [
    {
      id: 'necessary',
      name: 'Essential',
      description: 'Always active',
      required: true,
      defaultEnabled: true
    },
    {
      id: 'preferences',
      name: 'Preferences',
      description: 'Remember your settings',
      defaultEnabled: true
    }
  ],
  buttons: {
    acceptAll: {
      text: 'Got it!',
      style: 'primary',
      size: 'sm',
      action: 'accept-all'
    },
    manage: {
      text: 'Customize',
      style: 'ghost',
      size: 'sm',
      action: 'manage'
    }
  },
  dismissible: true,
  showBackdrop: false
};

// Example 5: Detailed Sidebar Panel
export const sidebarPanelBanner: CookieConsentProps = {
  title: 'Cookie Preferences Center',
  description: 'When you visit any website, it may store or retrieve information on your browser, mostly in the form of cookies. This information might be about you, your preferences or your device.',
  categories: defaultCategories,
  position: {
    type: 'corner',
    horizontal: 'right',
    vertical: 'center'
  },
  style: stylePresets.sidebar,
  buttons: {
    acceptAll: {
      text: 'Allow All',
      style: 'primary',
      action: 'accept-all'
    },
    acceptSelected: {
      text: 'Allow Selection',
      style: 'secondary',
      action: 'save'
    },
    rejectAll: {
      text: 'Reject All',
      style: 'ghost',
      action: 'reject-all'
    }
  },
  showDetails: true,
  showCookieCount: true,
  showLastUpdated: true,
  lastUpdated: new Date(),
  legalLinks: {
    privacyPolicy: {
      text: 'Privacy Policy',
      url: '/privacy'
    },
    cookiePolicy: {
      text: 'Cookie Policy',
      url: '/cookies'
    }
  }
};

// Example 6: E-commerce Optimized
export const ecommerceBanner: CookieConsentProps = {
  title: '🛍️ Enhance Your Shopping Experience',
  description: 'We use cookies to remember your preferences, show you relevant products, and improve your shopping experience.',
  categories: [
    {
      id: 'necessary',
      name: 'Essential',
      description: 'Required for checkout and account features',
      icon: '🔒',
      required: true,
      defaultEnabled: true,
      cookies: [
        {
          name: 'session_id',
          purpose: 'Maintains your shopping session',
          expiry: 'Session'
        },
        {
          name: 'cart_items',
          purpose: 'Remembers items in your cart',
          expiry: '7 days'
        }
      ]
    },
    {
      id: 'personalization',
      name: 'Personalization',
      description: 'Show recommended products based on your interests',
      icon: '✨',
      defaultEnabled: true,
      cookies: [
        {
          name: 'user_preferences',
          purpose: 'Stores your product preferences',
          expiry: '1 year'
        }
      ]
    },
    {
      id: 'marketing',
      name: 'Marketing',
      description: 'Show you relevant offers and promotions',
      icon: '🎁',
      defaultEnabled: false,
      cookies: [
        {
          name: 'campaign_id',
          purpose: 'Tracks promotional campaigns',
          expiry: '30 days'
        }
      ]
    }
  ],
  position: positionPresets.bottomBar,
  style: {
    variant: 'detailed',
    theme: 'light',
    background: 'gradient',
    radius: 'lg',
    shadow: 'xl'
  },
  buttons: {
    acceptAll: {
      text: 'Accept & Continue Shopping',
      style: 'primary',
      icon: '🛒',
      action: 'accept-all'
    },
    manage: {
      text: 'Customize',
      style: 'secondary',
      action: 'manage'
    }
  },
  logo: {
    src: '/logo.png',
    alt: 'Shop Logo'
  }
};

// Example 7: Minimalist Design
export const minimalistBanner: CookieConsentProps = {
  title: 'Cookies',
  description: 'We use cookies.',
  position: positionPresets.bottomBar,
  style: {
    variant: 'minimal',
    theme: 'light',
    textSize: 'xs',
    animation: 'fade'
  },
  buttons: {
    acceptAll: {
      text: 'OK',
      style: 'primary',
      size: 'sm',
      action: 'accept-all'
    }
  }
};

// Example 8: Developer/Tech Site
export const developerBanner: CookieConsentProps = {
  title: '{ cookies: enabled }',
  description: 'This site uses cookies for analytics and to improve performance. No personal data is sold to third parties.',
  categories: [
    {
      id: 'necessary',
      name: 'System',
      description: 'Core functionality and security',
      icon: '⚙️',
      required: true,
      defaultEnabled: true
    },
    {
      id: 'analytics',
      name: 'Analytics',
      description: 'Anonymous usage statistics',
      icon: '📊',
      defaultEnabled: true,
      cookies: [
        {
          name: '_ga',
          provider: 'Google Analytics',
          purpose: 'Page view tracking',
          expiry: '2 years',
          type: 'third-party'
        }
      ]
    },
    {
      id: 'github',
      name: 'GitHub Integration',
      description: 'GitHub API and authentication',
      icon: '🐙',
      defaultEnabled: false
    }
  ],
  position: positionPresets.topBar,
  style: {
    variant: 'bar',
    theme: 'dark',
    textSize: 'sm',
    background: 'solid'
  },
  buttons: {
    acceptAll: {
      text: 'Accept All',
      style: 'primary',
      action: 'accept-all'
    },
    acceptSelected: {
      text: 'Accept Selected',
      style: 'secondary',
      action: 'save'
    },
    manage: {
      text: 'Configure',
      style: 'link',
      icon: '⚙️',
      action: 'manage'
    }
  }
};

// Example 9: Healthcare/Medical Site
export const healthcareBanner: CookieConsentProps = {
  title: '🏥 Privacy Notice',
  description: 'We take your privacy seriously. This site uses cookies to ensure secure access to health information and improve our services.',
  categories: [
    {
      id: 'necessary',
      name: 'Security & Authentication',
      description: 'Essential for secure access to your health information',
      icon: '🔐',
      required: true,
      defaultEnabled: true
    },
    {
      id: 'functional',
      name: 'Accessibility',
      description: 'Remember accessibility preferences and settings',
      icon: '♿',
      defaultEnabled: true
    },
    {
      id: 'analytics',
      name: 'Service Improvement',
      description: 'Help us improve our healthcare services',
      icon: '📈',
      defaultEnabled: false
    }
  ],
  position: positionPresets.centerModal,
  style: {
    variant: 'modal',
    theme: 'light',
    textSize: 'md',
    radius: 'lg'
  },
  buttons: {
    acceptAll: {
      text: 'Accept All',
      style: 'primary',
      action: 'accept-all'
    },
    acceptSelected: {
      text: 'Save My Choices',
      style: 'secondary',
      action: 'save'
    },
    rejectAll: {
      text: 'Essential Only',
      style: 'outline',
      action: 'reject-all'
    }
  },
  legalLinks: {
    privacyPolicy: {
      text: 'Privacy Policy',
      url: '/privacy'
    },
    termsOfService: {
      text: 'Terms of Service',
      url: '/terms'
    }
  },
  compliance: {
    gdpr: true,
    requireConsent: true
  }
};

// Example 10: News/Media Site
export const mediaBanner: CookieConsentProps = {
  title: '📰 Cookie Notice',
  description: 'We use cookies to personalize content, provide social media features, and analyze our traffic.',
  categories: [
    {
      id: 'necessary',
      name: 'Essential',
      description: 'Required for basic site functions',
      required: true,
      defaultEnabled: true
    },
    {
      id: 'content',
      name: 'Content Personalization',
      description: 'Show you relevant articles and content',
      icon: '📚',
      defaultEnabled: true
    },
    {
      id: 'social',
      name: 'Social Media',
      description: 'Enable social sharing and embedded content',
      icon: '👥',
      defaultEnabled: false
    },
    {
      id: 'advertising',
      name: 'Advertising',
      description: 'Display relevant ads to support our journalism',
      icon: '📢',
      defaultEnabled: false
    }
  ],
  position: positionPresets.bottomBar,
  style: {
    variant: 'detailed',
    theme: 'light',
    textSize: 'sm'
  },
  buttons: {
    acceptAll: {
      text: 'Accept All & Continue Reading',
      style: 'primary',
      action: 'accept-all'
    },
    manage: {
      text: 'Manage Choices',
      style: 'secondary',
      action: 'manage'
    }
  },
  showCookieCount: true
};

// Export all examples
export const cookieConsentExamples = {
  simple: simpleCookieBanner,
  gdpr: gdprCompliantBanner,
  ccpa: ccpaCompliantBanner,
  floating: floatingCardBanner,
  sidebar: sidebarPanelBanner,
  ecommerce: ecommerceBanner,
  minimalist: minimalistBanner,
  developer: developerBanner,
  healthcare: healthcareBanner,
  media: mediaBanner
};

// AI Usage Examples
export const aiExamples = {
  'I need a cookie consent banner': simpleCookieBanner,
  'Create GDPR compliant cookie banner': gdprCompliantBanner,
  'Build CCPA cookie notice': ccpaCompliantBanner,
  'Make floating cookie card': floatingCardBanner,
  'Add detailed cookie preferences': sidebarPanelBanner,
  'Create ecommerce cookie banner': ecommerceBanner,
  'Build minimalist cookie notice': minimalistBanner,
  'Make developer site cookie banner': developerBanner,
  'Add healthcare privacy notice': healthcareBanner,
  'Create media site cookie consent': mediaBanner
};