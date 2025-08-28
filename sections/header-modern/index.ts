/**
 * @component Header Modern Section
 * @description Modern, clean header with announcement bar, gradient CTAs, and mobile-responsive navigation - TaskHarbor style
 * @category sections
 * @usage homepage, landing-page, saas, startup, product-page, dashboard, web-app, marketing-site
 * @style clean, gradient, glassmorphism, shadow, flat, modern, professional, vibrant
 * @responsive mobile-first design, touch-friendly interactions, slide-out mobile menu, adaptive layouts
 * @dependencies tailwindcss, navigation-system, mobile-menu, announcement-bar, gradient-buttons
 * @keywords header, navigation, modern, announcement, gradient, cta, mobile-menu, taskharbor, saas-header, startup-header
 * @difficulty intermediate
 * @performance optimized, lazy-loading, smooth-animations, mobile-optimized
 * @accessibility AAA compliant, keyboard-navigation, screen-reader-friendly, focus-management, aria-labels
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerModernTemplate } from './template';
import { HeaderModernProps } from './types';

export const headerModernComponent: NexiteComponent<HeaderModernProps> = {
  // Basic Information
  id: 'nx-sections-header-modern',
  label: 'Header – Modern',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="4" x="3" y="4" rx="2"/>
    <rect width="18" height="12" x="3" y="8" rx="2"/>
    <path d="m7 8 4 4 4-4"/>
  </svg>`,
  description: 'Modern, clean header with announcement bar, gradient CTAs, and mobile-responsive navigation',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A modern, professional header component designed for SaaS platforms, startups, and web applications. Features a clean design with announcement bar, gradient CTA buttons, responsive mobile menu, and TaskHarbor-inspired styling. Perfect for product landing pages, dashboards, and marketing websites requiring conversion-focused navigation.',
    keywords: [
      // Primary functionality
      'header', 'navigation', 'navbar', 'modern', 'announcement', 'gradient', 'cta',
      
      // Features
      'mobile-menu', 'responsive', 'slide-out', 'hamburger', 'sticky', 'transparent',
      'dropdown', 'auth', 'login', 'signup', 'badge', 'notification',
      
      // Design styles
      'clean', 'professional', 'glassmorphism', 'shadow', 'flat', 'minimal',
      'gradient-buttons', 'purple-blue', 'modern-design',
      
      // Use cases
      'saas', 'startup', 'product', 'dashboard', 'marketing', 'landing-page',
      'web-app', 'platform', 'business', 'taskharbor-style',
      
      // Technical
      'accessibility', 'performance', 'mobile-first', 'touch-friendly',
      'keyboard-navigation', 'screen-reader', 'smooth-animations'
    ],
    
    useCases: [
      'saas-platform', 'startup-website', 'product-landing', 'dashboard-app',
      'marketing-site', 'web-application', 'business-platform', 'service-website',
      'portfolio-site', 'blog-platform'
    ],
    
    styles: [
      'modern', 'clean', 'professional', 'gradient', 'glassmorphic',
      'minimal', 'flat', 'shadow', 'vibrant'
    ],
    
    variants: [
      'default', 'centered', 'split', 'minimal', 'bold',
      'light', 'dark', 'auto'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-hero'
    ],
    
    intents: [
      'I need a modern header',
      'Add a navigation header',
      'Create a SaaS header',
      'Add an announcement bar',
      'Create a gradient header',
      'Add a responsive navigation',
      'Build a startup header',
      'Add a professional navbar',
      'Create a TaskHarbor-style header',
      'Add mobile-friendly navigation'
    ],
    
    industries: [
      'saas', 'startup', 'technology', 'software', 'platform',
      'dashboard', 'productivity', 'business', 'marketing', 'web-app'
    ]
  },

  // Template & Rendering
  template: headerModernTemplate,
  
  // Default Props
  defaultProps: {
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
      dismissible: false
    },
    navigation: [
      { label: 'Home', url: '/', active: true },
      { label: 'About', url: '/about' },
      { label: 'Features', url: '/features' },
      { label: 'Testimonials', url: '/testimonials' },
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
    style: 'clean',
    theme: 'light',
    sticky: false,
    transparentOnTop: false,
    hideOnScroll: false,
    showBorder: true,
    showShadow: false,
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
  requiredProps: ['logo', 'navigation'],

  // Preview Configuration
  preview: {
    demoProps: {
      logo: {
        text: 'YourBrand',
        icon: '🚀',
        type: 'combined',
        url: '/'
      },
      announcement: {
        text: 'New product launch - 50% off early access',
        link: {
          text: 'Learn More',
          url: '/launch'
        },
        badge: 'Limited',
        backgroundStyle: 'gradient',
        dismissible: true
      },
      navigation: [
        { label: 'Home', url: '/', active: true },
        { label: 'Product', url: '/product' },
        { label: 'Features', url: '/features' },
        { label: 'Pricing', url: '/pricing' },
        { label: 'About', url: '/about' }
      ],
      cta: {
        text: 'Get Started',
        url: '/signup',
        variant: 'gradient',
        shadow: true
      },
      auth: {
        login: {
          text: 'Sign In',
          url: '/login'
        }
      },
      variant: 'default',
      style: 'gradient',
      theme: 'light',
      sticky: true,
      showShadow: true
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-gray-50 to-gray-100',
    description: 'Modern header with announcement bar, gradient CTAs, and mobile-responsive navigation perfect for SaaS platforms and startups'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['header', 'navigation', 'modern', 'saas', 'gradient', 'responsive', 'announcement']
};

export default headerModernComponent;