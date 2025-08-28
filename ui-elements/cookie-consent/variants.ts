/**
 * @fileoverview Cookie Consent Banner component variants and styling configurations
 */

import { ConsentPreset, BannerStyle, BannerPosition, CookieCategory } from './types';

/**
 * Default cookie categories
 */
export const defaultCategories: CookieCategory[] = [
  {
    id: 'necessary',
    name: 'Necessary',
    description: 'These cookies are essential for the website to function properly.',
    icon: '🔒',
    required: true,
    defaultEnabled: true,
    cookies: [
      {
        name: 'consent_preferences',
        purpose: 'Stores your cookie consent preferences',
        expiry: '1 year',
        type: 'first-party'
      },
      {
        name: 'session_id',
        purpose: 'Maintains your session state',
        expiry: 'Session',
        type: 'first-party'
      }
    ]
  },
  {
    id: 'functional',
    name: 'Functional',
    description: 'These cookies enable personalized features and functionality.',
    icon: '⚙️',
    defaultEnabled: false,
    cookies: [
      {
        name: 'language_preference',
        purpose: 'Remembers your language selection',
        expiry: '1 year',
        type: 'first-party'
      },
      {
        name: 'theme_preference',
        purpose: 'Stores your theme preference',
        expiry: '1 year',
        type: 'first-party'
      }
    ]
  },
  {
    id: 'analytics',
    name: 'Analytics',
    description: 'These cookies help us understand how visitors interact with our website.',
    icon: '📊',
    defaultEnabled: false,
    cookies: [
      {
        name: '_ga',
        provider: 'Google Analytics',
        purpose: 'Distinguishes unique users',
        expiry: '2 years',
        type: 'third-party'
      },
      {
        name: '_gid',
        provider: 'Google Analytics',
        purpose: 'Distinguishes users',
        expiry: '24 hours',
        type: 'third-party'
      }
    ]
  },
  {
    id: 'marketing',
    name: 'Marketing',
    description: 'These cookies are used to deliver personalized advertisements.',
    icon: '📢',
    defaultEnabled: false,
    cookies: [
      {
        name: '_fbp',
        provider: 'Facebook',
        purpose: 'Used by Facebook for ad targeting',
        expiry: '3 months',
        type: 'third-party'
      },
      {
        name: 'ads_session',
        provider: 'Google Ads',
        purpose: 'Used for ad retargeting',
        expiry: '30 days',
        type: 'third-party'
      }
    ]
  }
];

/**
 * Banner position presets
 */
export const positionPresets: Record<string, BannerPosition> = {
  bottomBar: {
    type: 'bottom',
    horizontal: 'center',
    vertical: 'bottom',
    offset: { x: 0, y: 0 }
  },
  
  topBar: {
    type: 'top',
    horizontal: 'center',
    vertical: 'top',
    offset: { x: 0, y: 0 }
  },
  
  centerModal: {
    type: 'center',
    horizontal: 'center',
    vertical: 'center'
  },
  
  bottomLeft: {
    type: 'corner',
    horizontal: 'left',
    vertical: 'bottom',
    offset: { x: 20, y: 20 }
  },
  
  bottomRight: {
    type: 'corner',
    horizontal: 'right',
    vertical: 'bottom',
    offset: { x: 20, y: 20 }
  },
  
  floating: {
    type: 'floating',
    horizontal: 'right',
    vertical: 'bottom',
    offset: { x: 30, y: 30 }
  }
};

/**
 * Banner style presets
 */
export const stylePresets: Record<string, BannerStyle> = {
  minimal: {
    variant: 'minimal',
    theme: 'light',
    background: 'solid',
    textSize: 'sm',
    radius: 'none',
    shadow: 'none',
    animation: 'slide'
  },
  
  detailed: {
    variant: 'detailed',
    theme: 'light',
    background: 'solid',
    textSize: 'md',
    radius: 'lg',
    shadow: 'lg',
    animation: 'slide'
  },
  
  modal: {
    variant: 'modal',
    theme: 'light',
    background: 'solid',
    textSize: 'md',
    radius: 'xl',
    shadow: 'xl',
    animation: 'scale'
  },
  
  bar: {
    variant: 'bar',
    theme: 'dark',
    background: 'solid',
    textSize: 'sm',
    radius: 'none',
    shadow: 'md',
    animation: 'slide'
  },
  
  floating: {
    variant: 'floating',
    theme: 'light',
    background: 'glass',
    textSize: 'sm',
    radius: 'xl',
    shadow: 'xl',
    animation: 'bounce'
  },
  
  sidebar: {
    variant: 'sidebar',
    theme: 'light',
    background: 'solid',
    textSize: 'md',
    radius: 'none',
    shadow: 'lg',
    animation: 'slide'
  }
};

/**
 * Button styles
 */
export const buttonStyles = {
  primary: `
    px-6 py-3
    bg-primary text-primary-foreground
    hover:bg-primary/90
    font-medium rounded-lg
    transition-all duration-200
    shadow-md hover:shadow-lg
  `,
  
  secondary: `
    px-6 py-3
    bg-secondary text-secondary-foreground
    hover:bg-secondary/90
    font-medium rounded-lg
    transition-all duration-200
  `,
  
  outline: `
    px-6 py-3
    border-2 border-current
    hover:bg-black/5 dark:hover:bg-white/5
    font-medium rounded-lg
    transition-all duration-200
  `,
  
  ghost: `
    px-6 py-3
    hover:bg-black/5 dark:hover:bg-white/5
    font-medium rounded-lg
    transition-all duration-200
  `,
  
  link: `
    text-primary hover:underline
    font-medium
    transition-all duration-200
  `
};

/**
 * Container styles
 */
export const containerStyles = {
  minimal: `
    fixed inset-x-0 bottom-0 z-50
    bg-white dark:bg-gray-900
    border-t border-gray-200 dark:border-gray-800
    p-4 md:p-6
  `,
  
  detailed: `
    fixed inset-x-0 bottom-0 z-50
    bg-white dark:bg-gray-900
    border-t border-gray-200 dark:border-gray-800
    p-6 md:p-8
    shadow-2xl
  `,
  
  modal: `
    fixed inset-0 z-50
    flex items-center justify-center
    p-4
  `,
  
  bar: `
    fixed inset-x-0 bottom-0 z-50
    bg-gray-900 dark:bg-gray-950
    text-white
    p-3 md:p-4
  `,
  
  floating: `
    fixed bottom-6 right-6 z-50
    max-w-sm
    bg-white/90 dark:bg-gray-900/90
    backdrop-blur-lg
    border border-gray-200 dark:border-gray-800
    rounded-2xl
    p-6
    shadow-2xl
  `,
  
  sidebar: `
    fixed top-0 right-0 bottom-0 z-50
    w-full max-w-md
    bg-white dark:bg-gray-900
    border-l border-gray-200 dark:border-gray-800
    p-6
    shadow-2xl
    overflow-y-auto
  `
};

/**
 * Animation styles
 */
export const animationStyles = {
  none: '',
  
  slide: `
    transform translate-y-full
    animate-slide-up
  `,
  
  fade: `
    opacity-0
    animate-fade-in
  `,
  
  scale: `
    transform scale-95 opacity-0
    animate-scale-in
  `,
  
  bounce: `
    transform translate-y-full
    animate-bounce-in
  `
};

/**
 * Category toggle styles
 */
export const toggleStyles = {
  default: `
    relative inline-flex h-6 w-11 items-center rounded-full
    transition-colors duration-200
    focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
  `,
  
  enabled: `
    bg-primary
  `,
  
  disabled: `
    bg-gray-200 dark:bg-gray-700
  `,
  
  required: `
    bg-gray-400 dark:bg-gray-600 cursor-not-allowed opacity-50
  `,
  
  knob: `
    inline-block h-4 w-4 rounded-full bg-white
    transition-transform duration-200
  `,
  
  knobEnabled: `
    translate-x-6
  `,
  
  knobDisabled: `
    translate-x-1
  `
};

/**
 * Text content templates
 */
export const contentTemplates = {
  gdpr: {
    title: '🍪 We use cookies',
    description: 'We use cookies and similar technologies to help personalize content, tailor and measure ads, and provide a better experience. By clicking accept, you agree to this, as outlined in our Cookie Policy.'
  },
  
  ccpa: {
    title: '🍪 Privacy Preferences',
    description: 'We use cookies to enhance your browsing experience and analyze our traffic. You have the right to opt-out of the sale of your personal information.'
  },
  
  simple: {
    title: 'This website uses cookies',
    description: 'We use cookies to ensure you get the best experience on our website.'
  },
  
  detailed: {
    title: '🍪 Cookie Consent',
    description: 'We use cookies and similar tracking technologies to track the activity on our service and store certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.'
  },
  
  ecommerce: {
    title: '🛍️ Enhance Your Shopping Experience',
    description: 'We use cookies to remember your preferences, show you relevant products, and improve your shopping experience. Some cookies are essential for the website to function.'
  },
  
  analytics: {
    title: '📊 Help Us Improve',
    description: 'We use analytics cookies to understand how you use our website so we can make it better. Your data helps us improve our content and user experience.'
  }
};

/**
 * Complete banner presets
 */
export const bannerPresets: Record<string, ConsentPreset> = {
  gdprMinimal: {
    name: 'GDPR Minimal',
    description: 'Simple GDPR-compliant cookie banner',
    config: {
      categories: defaultCategories.filter(c => c.id === 'necessary'),
      position: positionPresets.bottomBar,
      style: stylePresets.minimal,
      buttons: {
        acceptAll: {
          text: 'Accept All',
          style: 'primary',
          action: 'accept-all'
        },
        rejectAll: {
          text: 'Reject All',
          style: 'outline',
          action: 'reject-all'
        }
      }
    }
  },
  
  gdprDetailed: {
    name: 'GDPR Detailed',
    description: 'Comprehensive GDPR-compliant cookie banner',
    config: {
      categories: defaultCategories,
      position: positionPresets.centerModal,
      style: stylePresets.modal,
      buttons: {
        acceptAll: {
          text: 'Accept All Cookies',
          style: 'primary',
          action: 'accept-all'
        },
        rejectAll: {
          text: 'Reject Optional',
          style: 'secondary',
          action: 'reject-all'
        },
        manage: {
          text: 'Manage Preferences',
          style: 'link',
          action: 'manage'
        }
      }
    }
  },
  
  ccpaCompliant: {
    name: 'CCPA Compliant',
    description: 'California Consumer Privacy Act compliant banner',
    config: {
      categories: defaultCategories,
      position: positionPresets.bottomBar,
      style: stylePresets.bar,
      buttons: {
        acceptAll: {
          text: 'Accept',
          style: 'primary',
          action: 'accept-all'
        },
        rejectAll: {
          text: 'Do Not Sell My Info',
          style: 'outline',
          action: 'reject-all'
        }
      }
    }
  },
  
  floatingCard: {
    name: 'Floating Card',
    description: 'Modern floating cookie consent card',
    config: {
      categories: defaultCategories.slice(0, 2),
      position: positionPresets.floating,
      style: stylePresets.floating,
      buttons: {
        acceptAll: {
          text: 'Got it!',
          style: 'primary',
          size: 'sm',
          action: 'accept-all'
        },
        manage: {
          text: 'Preferences',
          style: 'ghost',
          size: 'sm',
          action: 'manage'
        }
      }
    }
  },
  
  sidebarPanel: {
    name: 'Sidebar Panel',
    description: 'Detailed sidebar cookie management panel',
    config: {
      categories: defaultCategories,
      position: positionPresets.bottomRight,
      style: stylePresets.sidebar,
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
        rejectAll: {
          text: 'Reject All',
          style: 'ghost',
          action: 'reject-all'
        }
      }
    }
  }
};

/**
 * Icon sets
 */
export const iconSets = {
  cookie: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 2a8 8 0 108 8 8 8 0 00-8-8zm1 4a1 1 0 110 2 1 1 0 010-2zm-4 4a1 1 0 110-2 1 1 0 010 2zm5 3a1 1 0 110 2 1 1 0 010-2zm1-6a1 1 0 110-2 1 1 0 010 2z"/>
  </svg>`,
  
  shield: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
  </svg>`,
  
  settings: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
  </svg>`,
  
  info: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`,
  
  close: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>`,
  
  check: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
  </svg>`
};

export const cookieConsentVariants = {
  categories: defaultCategories,
  positions: positionPresets,
  styles: stylePresets,
  presets: bannerPresets,
  components: {
    buttons: buttonStyles,
    containers: containerStyles,
    animations: animationStyles,
    toggles: toggleStyles,
    content: contentTemplates,
    icons: iconSets
  }
};