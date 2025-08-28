/**
 * @component Cookie Consent Banner
 * @description GDPR/CCPA compliant cookie consent management with customizable categories
 * @category ui-elements
 * @usage cookie-consent, gdpr, ccpa, privacy, cookies, tracking, analytics
 * @style minimal, detailed, modal, bar, floating, sidebar
 * @responsive mobile-first design, responsive layouts, adaptive positioning
 * @dependencies tailwindcss, localStorage, sessionStorage
 * @keywords cookie, consent, gdpr, ccpa, privacy, tracking, analytics, banner
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { cookieConsentTemplate } from './template';
import { CookieConsentProps } from './types';
import { cookieConsentVariants, defaultCategories } from './variants';

export const cookieConsentComponent: NexiteComponent<CookieConsentProps> = {
  // Basic Information
  id: 'nx-ui-elements-cookie-consent',
  label: 'Cookie Consent Banner',
  category: 'ui-elements',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="4"/>
    <line x1="12" y1="2" x2="12" y2="4"/>
    <line x1="12" y1="20" x2="12" y2="22"/>
    <line x1="2" y1="12" x2="4" y2="12"/>
    <line x1="20" y1="12" x2="22" y2="12"/>
    <line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/>
    <line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/>
    <line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/>
    <line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/>
  </svg>`,
  description: 'Cookie consent banner with GDPR/CCPA compliance',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive cookie consent banner component featuring GDPR/CCPA compliance, customizable cookie categories (necessary, functional, analytics, marketing), multiple display styles (minimal, detailed, modal, bar, floating, sidebar), flexible positioning options, preference management modal, granular cookie control, legal links integration, analytics script management, storage options (cookie, localStorage, sessionStorage), auto-accept functionality, geo-targeting support, custom styling and theming, accessibility features, and complete event handling. Perfect for websites requiring cookie consent management, privacy compliance, and user preference tracking.',
    
    keywords: [
      // Primary keywords
      'cookie-consent', 'cookie-banner', 'cookie-notice', 'privacy-banner',
      'gdpr', 'ccpa', 'privacy', 'consent', 'cookies',
      
      // Compliance
      'gdpr-compliance', 'ccpa-compliance', 'privacy-compliance',
      'data-protection', 'user-consent', 'cookie-law', 'privacy-law',
      'eu-cookie-law', 'california-privacy', 'data-privacy',
      
      // Cookie types
      'necessary-cookies', 'functional-cookies', 'analytics-cookies',
      'marketing-cookies', 'performance-cookies', 'targeting-cookies',
      'third-party-cookies', 'first-party-cookies', 'session-cookies',
      
      // Features
      'cookie-preferences', 'consent-management', 'preference-center',
      'cookie-settings', 'privacy-settings', 'opt-in', 'opt-out',
      'cookie-control', 'consent-modal', 'cookie-categories',
      
      // Styles
      'cookie-modal', 'cookie-bar', 'floating-banner', 'sidebar-panel',
      'minimal-banner', 'detailed-banner', 'cookie-popup',
      
      // Actions
      'accept-cookies', 'reject-cookies', 'manage-cookies',
      'cookie-selection', 'save-preferences', 'consent-tracking',
      
      // Industries
      'ecommerce-cookies', 'saas-cookies', 'media-cookies',
      'healthcare-privacy', 'finance-compliance', 'tech-cookies',
      
      // Technical
      'localStorage', 'sessionStorage', 'cookie-storage',
      'analytics-scripts', 'tracking-scripts', 'consent-api'
    ],
    
    useCases: [
      'cookie-consent', 'gdpr-compliance', 'ccpa-compliance',
      'privacy-notice', 'data-consent', 'tracking-consent',
      'analytics-consent', 'marketing-consent', 'cookie-management',
      'preference-management', 'privacy-settings', 'compliance-banner'
    ],
    
    styles: [
      'minimal', 'detailed', 'modal', 'bar', 'floating',
      'sidebar', 'simple', 'modern', 'classic', 'custom'
    ],
    
    variants: [
      'gdpr-minimal', 'gdpr-detailed', 'ccpa-compliant',
      'floating-card', 'sidebar-panel', 'bottom-bar',
      'top-bar', 'center-modal', 'corner-popup'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'I need a cookie consent banner',
      'Create cookie banner',
      'Build GDPR banner',
      'Make CCPA notice',
      'Add privacy banner',
      'Create consent management',
      'Build cookie preferences',
      'Make cookie settings',
      'Add tracking consent',
      'Create analytics consent',
      'Build marketing consent',
      'Make cookie modal',
      'Add cookie bar',
      'Create floating cookie banner',
      'Build sidebar cookie panel',
      'Make privacy compliance banner',
      'Add data protection notice',
      'Create user consent form',
      'Build opt-in banner',
      'Make opt-out settings'
    ],
    
    industries: [
      'technology', 'e-commerce', 'saas', 'media',
      'healthcare', 'finance', 'education', 'government',
      'retail', 'hospitality', 'non-profit', 'marketing',
      'consulting', 'legal', 'real-estate', 'entertainment'
    ]
  },

  // Template & Rendering
  template: cookieConsentTemplate,
  
  // Default Props
  defaultProps: {
    title: '🍪 We use cookies',
    description: 'We use cookies to enhance your browsing experience and analyze our traffic. By clicking "Accept", you consent to our use of cookies.',
    categories: [
      {
        id: 'necessary',
        name: 'Necessary',
        description: 'Essential cookies required for basic site functionality',
        required: true,
        defaultEnabled: true
      },
      {
        id: 'analytics',
        name: 'Analytics',
        description: 'Help us understand how visitors interact with our website',
        defaultEnabled: false
      },
      {
        id: 'marketing',
        name: 'Marketing',
        description: 'Used to deliver personalized advertisements',
        defaultEnabled: false
      }
    ],
    position: {
      type: 'bottom',
      horizontal: 'center',
      vertical: 'bottom'
    },
    style: {
      variant: 'minimal',
      theme: 'light',
      textSize: 'sm',
      radius: 'none',
      shadow: 'md',
      animation: 'slide'
    },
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
      },
      manage: {
        text: 'Preferences',
        style: 'ghost',
        action: 'manage'
      }
    },
    storage: {
      type: 'localStorage',
      key: 'cookie-consent',
      expiryDays: 365
    },
    dismissible: false,
    showBackdrop: false
  },

  // Variants Configuration
  variants: cookieConsentVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    categories: true,
    buttons: true,
    positioning: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      title: '🍪 Cookie Consent',
      description: 'We use cookies and similar technologies to help personalize content, tailor and measure ads, and provide a better experience. By clicking accept, you agree to this, as outlined in our Cookie Policy.',
      categories: defaultCategories,
      position: {
        type: 'bottom',
        horizontal: 'center',
        vertical: 'bottom'
      },
      style: {
        variant: 'detailed',
        theme: 'light',
        textSize: 'sm',
        radius: 'lg',
        shadow: 'xl',
        animation: 'slide',
        background: 'solid'
      },
      buttons: {
        acceptAll: {
          text: 'Accept All Cookies',
          style: 'primary',
          icon: `<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>`,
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
          icon: `<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>`,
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
      logo: {
        src: '/logo.svg',
        alt: 'Company Logo',
        width: 120,
        height: 40
      },
      showDetails: false,
      showCookieCount: true,
      showLastUpdated: true,
      lastUpdated: '2024-01-15',
      dismissible: false,
      showBackdrop: false,
      compliance: {
        gdpr: true,
        ccpa: false,
        requireConsent: true
      },
      storage: {
        type: 'localStorage',
        key: 'cookie-consent-preferences',
        expiryDays: 365,
        domain: '.example.com',
        path: '/',
        secure: true,
        sameSite: 'lax'
      },
      analytics: {
        enabled: true,
        googleAnalytics: 'G-XXXXXXXXXX',
        googleTagManager: 'GTM-XXXXXX'
      }
    },
    containerClasses: 'fixed inset-x-0 bottom-0 z-50',
    description: 'GDPR/CCPA compliant cookie consent banner with granular control'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['cookie', 'consent', 'gdpr', 'ccpa', 'privacy', 'banner', 'compliance']
};

export default cookieConsentComponent;

// Export types for external use
export type { 
  CookieConsentProps,
  CookieCategory,
  CookieInfo,
  ConsentPreferences,
  BannerPosition,
  BannerStyle,
  ButtonConfig,
  LegalLinks,
  AnalyticsConfig,
  StorageConfig,
  ComplianceConfig,
  ConsentPreset,
  ConsentState
} from './types';
export { cookieConsentVariants, defaultCategories } from './variants';
export { cookieConsentTemplate } from './template';
export { cookieConsentExamples } from './examples';