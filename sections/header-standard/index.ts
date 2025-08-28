/**
 * @component Header Standard Section
 * @description Professional navigation header component with mega menus, responsive design, user accounts, search, shopping cart, and rich interactive features
 * @category sections
 * @usage website-header, navigation-bar, mega-menu, mobile-menu, user-account, search-header, ecommerce-header, corporate-header
 * @style modern, classic, minimal, corporate, creative, tech, elegant, playful, industrial, academic
 * @responsive mobile-first design, touch-friendly interactions, adaptive layouts, responsive mega menus, collapsible mobile navigation
 * @dependencies tailwindcss, navigation-system, mega-menu, user-authentication, search-functionality, shopping-cart, mobile-menu
 * @keywords header, navigation, menu, navbar, mega-menu, mobile-menu, logo, search, user-account, shopping-cart, responsive, modern
 * @difficulty intermediate
 * @performance optimized, lazy-loading, smooth-animations, mobile-optimized, search-indexing, SEO-friendly
 * @accessibility AAA compliant, keyboard-navigation, screen-reader-friendly, focus-management, aria-labels
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerTemplate } from './template';
import { 
  HeaderProps, 
  HeaderVariant, 
  HeaderStyle, 
  HeaderTheme 
} from './types';

export const headerStandardComponent: NexiteComponent<HeaderProps> = {
  // Basic Information
  id: 'nx-sections-header-standard',
  label: 'Header – Standard',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="4" x="3" y="4" rx="2"/>
    <rect width="18" height="12" x="3" y="8" rx="2"/>
    <path d="m7 8 4 4 4-4"/>
  </svg>`,
  description: 'Professional navigation header component with mega menus, responsive design, user accounts, search, shopping cart, and rich interactive features',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A professional, business-focused header component designed for corporate websites, enterprise platforms, and established businesses. Features comprehensive navigation with mega menus, user account management, search functionality, and e-commerce integration. Perfect for companies requiring traditional yet modern web presence with full-featured navigation systems.',
    keywords: [
      // Primary professional characteristics
      'professional', 'business', 'corporate', 'enterprise', 'traditional', 'established',
      'formal', 'conventional', 'mainstream', 'standard', 'official', 'institutional',
      
      // Core functionality
      'header', 'navigation', 'navbar', 'menu', 'nav', 'top-bar', 'site-header',
      'website-header', 'page-header', 'main-navigation', 'primary-navigation',
      
      // Professional features
      'mega-menu', 'dropdown-menu', 'navigation-menu', 'mobile-menu', 'hamburger-menu',
      'user-account', 'user-profile', 'login-button', 'authentication', 'user-menu',
      'search-bar', 'search-functionality', 'site-search', 'header-search',
      'shopping-cart', 'cart-integration', 'ecommerce-header', 'cart-functionality',
      
      // Business use cases
      'corporate-website', 'business-site', 'company-website', 'enterprise-platform',
      'professional-services', 'b2b-website', 'corporate-portal', 'business-platform',
      'company-navigation', 'enterprise-header', 'professional-header', 'brand-header',
      
      // Clean and organized design
      'clean-design', 'organized-layout', 'structured-navigation', 'clear-hierarchy',
      'professional-styling', 'business-appropriate', 'formal-design', 'corporate-identity',
      'brand-consistency', 'visual-hierarchy', 'organized-menu', 'systematic-layout',
      
      // Technical features
      'responsive-design', 'mobile-optimization', 'desktop-navigation', 'tablet-navigation',
      'cross-platform', 'browser-compatible', 'accessibility-compliant', 'wcag-compliant',
      'keyboard-navigation', 'screen-reader-friendly', 'performance-optimized', 'seo-friendly'
    ],
    
    useCases: [
      'corporate-website', 'business-platform', 'enterprise-portal', 'company-site',
      'professional-services', 'b2b-platform', 'ecommerce-store', 'business-directory',
      'corporate-intranet', 'professional-portfolio'
    ],
    
    styles: [
      'professional', 'corporate', 'business', 'clean', 'traditional',
      'formal', 'organized', 'structured', 'enterprise'
    ],
    
    variants: [
      'standard', 'minimal', 'mega', 'sidebar', 'centered',
      'split', 'overlay', 'floating', 'sticky', 'transparent'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-hero'
    ],
    
    intents: [
      'I need a professional header',
      'Create a corporate navigation',
      'Add a business header',
      'Build a standard website header',
      'Add a mega menu navigation',
      'Create an enterprise header',
      'Add professional navigation',
      'Build a company website header',
      'Create a traditional header',
      'Add a business-appropriate navbar'
    ],
    
    industries: [
      'corporate', 'finance', 'healthcare', 'legal', 'consulting',
      'manufacturing', 'enterprise', 'b2b', 'professional-services', 'government'
    ]
  },

  // Template & Rendering
  template: headerTemplate,
  
  // Default Props
  defaultProps: {
    variant: 'standard' as HeaderVariant,
    style: 'modern' as HeaderStyle,
    theme: 'light' as HeaderTheme,
    position: 'static',
    height: 'normal',
    shadow: false,
    border: true,
    blur: false,
    mobileMenu: 'drawer',
    mobileBreakpoint: 'md',
    animated: true,
    centered: false,
    maxWidth: 'full',
    spacing: {
      horizontal: 'normal',
      vertical: 'normal'
    },
    logo: {
      type: 'text',
      text: 'Brand',
      position: 'left',
      size: 'medium'
    },
    navigation: [
      { id: 'home', label: 'Home', url: '/', active: true },
      { id: 'about', label: 'About', url: '/about' },
      { id: 'services', label: 'Services', url: '/services' },
      { id: 'contact', label: 'Contact', url: '/contact' }
    ],
    cta: [
      {
        text: 'Get Started',
        variant: 'primary',
        size: 'medium'
      }
    ],
    userAccount: {
      authenticated: false,
      loginUrl: '/login',
      registerUrl: '/register'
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
      variant: 'standard' as HeaderVariant,
      style: 'corporate' as HeaderStyle,
      theme: 'light' as HeaderTheme,
      position: 'static',
      shadow: true,
      border: true,
      logo: {
        type: 'text',
        text: 'Professional Corp',
        position: 'left',
        size: 'medium'
      },
      navigation: [
        { id: 'home', label: 'Home', url: '/', active: true },
        { id: 'about', label: 'About Us', url: '/about' },
        { id: 'services', label: 'Services', url: '/services' },
        { id: 'solutions', label: 'Solutions', url: '/solutions' },
        { id: 'resources', label: 'Resources', url: '/resources' },
        { id: 'contact', label: 'Contact', url: '/contact' }
      ],
      cta: [
        {
          text: 'Get Quote',
          variant: 'primary',
          size: 'medium'
        },
        {
          text: 'Learn More',
          variant: 'outline',
          size: 'medium'
        }
      ],
      userAccount: {
        authenticated: false,
        loginUrl: '/login',
        registerUrl: '/register'
      },
      animated: true,
      centered: false
    },
    containerClasses: 'min-h-screen bg-gray-50',
    description: 'Professional header with comprehensive navigation, user accounts, and business-focused features perfect for corporate websites and enterprise platforms'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['header', 'navigation', 'professional', 'corporate', 'business', 'standard', 'mega-menu']
};

export default headerStandardComponent;