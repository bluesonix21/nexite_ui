/**
 * @component Header Navigation
 * @description Professional navigation headers with responsive design, mega menus, and mobile optimization
 * @category navigation
 * @usage website-header, main-navigation, top-bar, navbar, site-navigation
 * @style modern, classic, minimal, corporate, creative, tech, elegant, bold
 * @responsive mobile-first design, responsive breakpoints, mobile menu, adaptive layouts
 * @dependencies tailwindcss, lucide-icons, mobile-menu-functionality
 * @keywords header, navigation, navbar, menu, logo, responsive, mobile
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { headerTemplate } from './template';
import { HeaderProps } from './types';
import { headerVariants } from './variants';

export const headerComponent: NexiteComponent<HeaderProps> = {
  // Basic Information
  id: 'nx-navigation-header',
  label: 'Header Navigation',
  category: 'navigation',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="22" height="3" x="1" y="3" rx="0.5"/>
    <rect width="22" height="3" x="1" y="9" rx="0.5"/>
    <rect width="22" height="3" x="1" y="15" rx="0.5"/>
  </svg>`,
  description: 'Professional navigation headers with responsive design, mega menus, and comprehensive navigation features',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive header navigation component designed for modern websites and applications. Features multiple layout variants (standard, centered, minimal, mega, sidebar, split, transparent, sticky, compact, extended), extensive customization options, responsive mobile menus, mega menu support, logo configurations, CTA buttons, search functionality, social links, and advanced accessibility features. Perfect for corporate websites, SaaS platforms, e-commerce sites, and modern web applications.',
    
    keywords: [
      // Primary keywords
      'header', 'navigation', 'navbar', 'menu', 'nav', 'topbar',
      
      // Layout keywords
      'header-layout', 'navigation-layout', 'navbar-design', 'menu-design',
      'horizontal-nav', 'vertical-nav', 'sidebar-nav', 'top-navigation',
      
      // Navigation types
      'main-navigation', 'primary-navigation', 'site-navigation', 'website-header',
      'global-navigation', 'page-header', 'app-header', 'site-header',
      
      // Mobile keywords
      'mobile-menu', 'hamburger-menu', 'responsive-nav', 'mobile-navigation',
      'collapsible-menu', 'drawer-menu', 'overlay-menu', 'mobile-first',
      
      // Mega menu keywords
      'mega-menu', 'dropdown-menu', 'multi-level-menu', 'complex-navigation',
      'submenu', 'nested-menu', 'hierarchical-menu', 'flyout-menu',
      
      // Style keywords
      'modern-header', 'classic-navbar', 'minimal-nav', 'corporate-header',
      'creative-navigation', 'tech-navbar', 'elegant-header', 'bold-navigation',
      
      // Features keywords
      'logo-header', 'brand-header', 'search-header', 'cta-header',
      'social-header', 'user-menu', 'account-menu', 'shopping-cart',
      
      // Behavior keywords
      'sticky-header', 'fixed-header', 'transparent-header', 'scroll-header',
      'animated-nav', 'hover-effects', 'smooth-transitions', 'interactive-menu',
      
      // Layout variants
      'standard', 'centered', 'minimal', 'mega', 'sidebar', 'split',
      'transparent', 'sticky', 'compact', 'extended',
      
      // Theme keywords
      'light-header', 'dark-header', 'gradient-header', 'glass-header',
      'bordered-header', 'shadow-header', 'neutral-header', 'primary-header',
      
      // Content keywords
      'multi-brand', 'multilingual', 'language-selector', 'currency-selector',
      'notification-header', 'announcement-bar', 'breadcrumbs', 'user-profile',
      
      // E-commerce keywords
      'ecommerce-header', 'shopping-header', 'cart-header', 'wishlist-header',
      'compare-header', 'currency-header', 'store-header', 'product-search',
      
      // Business keywords
      'business-header', 'corporate-nav', 'enterprise-header', 'saas-header',
      'startup-nav', 'agency-header', 'portfolio-nav', 'blog-header',
      
      // Accessibility keywords
      'accessible-nav', 'screen-reader', 'keyboard-navigation', 'aria-nav',
      'semantic-nav', 'focus-management', 'skip-links', 'landmark-nav',
      
      // SEO keywords
      'seo-header', 'structured-data', 'schema-nav', 'semantic-html',
      'crawlable-nav', 'indexed-menu', 'sitemap-nav', 'canonical-nav'
    ],
    
    useCases: [
      'website-header', 'main-navigation', 'app-navigation', 'site-navbar',
      'global-header', 'page-navigation', 'menu-bar', 'top-navigation',
      'primary-nav', 'site-menu', 'header-bar', 'navigation-bar'
    ],
    
    styles: [
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'tech', 'elegant', 'bold', 'professional', 'sleek'
    ],
    
    variants: [
      // Layout variants
      'standard', 'centered', 'minimal', 'mega', 'sidebar',
      'split', 'transparent', 'sticky', 'compact', 'extended',
      
      // Style variants
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'tech', 'elegant', 'bold',
      
      // Theme variants
      'light', 'dark', 'neutral', 'primary', 'gradient',
      'glass', 'bordered', 'shadow',
      
      // Feature variants
      'with-search', 'with-mega-menu', 'with-cta', 'with-social',
      'with-cart', 'with-user-menu', 'with-language', 'with-notifications'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-navigation-footer'
    ],
    
    intents: [
      'Add header navigation',
      'Create website header',
      'Add navigation bar',
      'Create main menu',
      'Add responsive header',
      'Create navigation menu',
      'Add top navigation',
      'Create site header',
      'Add navbar component',
      'Create header bar',
      'Add mobile menu',
      'Create responsive navbar',
      'Add mega menu',
      'Create dropdown navigation',
      'Add sticky header',
      'Create fixed navigation',
      'Add transparent header',
      'Create overlay navigation',
      'Add search header',
      'Create header with search',
      'Add logo header',
      'Create brand navigation',
      'Add CTA header',
      'Create action navigation',
      'Add social header',
      'Create social navigation',
      'Add user menu',
      'Create account navigation',
      'Add shopping cart header',
      'Create ecommerce navigation',
      'Add language selector',
      'Create multilingual header',
      'Add announcement bar',
      'Create notification header',
      'Add breadcrumb navigation',
      'Create hierarchical nav',
      'Add sidebar navigation',
      'Create side menu',
      'Add corporate header',
      'Create business navigation',
      'Add modern navbar',
      'Create contemporary header',
      'Add minimal navigation',
      'Create clean header',
      'Add creative navbar',
      'Create artistic header',
      'Add tech navigation',
      'Create technology header',
      'Add elegant navbar',
      'Create sophisticated header',
      'Add bold navigation',
      'Create impactful header',
      'Add professional navbar',
      'Create enterprise header'
    ],
    
    industries: [
      'technology', 'saas', 'startup', 'enterprise', 'corporate',
      'ecommerce', 'retail', 'finance', 'healthcare', 'education',
      'agency', 'portfolio', 'blog', 'news', 'media',
      'nonprofit', 'government', 'consulting', 'service', 'platform',
      'marketplace', 'community', 'social', 'entertainment', 'travel'
    ],
    
    contentTypes: [
      'main-navigation', 'primary-menu', 'global-nav', 'site-header',
      'app-navigation', 'website-menu', 'page-header', 'top-bar',
      'navbar-content', 'menu-structure', 'navigation-links'
    ]
  },

  // Template & Rendering
  template: headerTemplate,
  
  // Default Props - User-friendly defaults
  defaultProps: {
    logo: {
      type: 'text',
      text: 'Brand',
      href: '/'
    },
    nav: [
      {
        id: 'home',
        label: 'Home',
        href: '/',
        icon: 'home'
      },
      {
        id: 'products',
        label: 'Products',
        href: '/products',
        children: [
          {
            id: 'web-apps',
            label: 'Web Applications',
            href: '/products/web-apps',
            description: 'Modern web applications and platforms'
          },
          {
            id: 'mobile-apps',
            label: 'Mobile Applications',
            href: '/products/mobile-apps',
            description: 'iOS and Android mobile solutions'
          },
          {
            id: 'api-tools',
            label: 'API Tools',
            href: '/products/api-tools',
            description: 'Developer tools and API services'
          }
        ]
      },
      {
        id: 'solutions',
        label: 'Solutions',
        href: '/solutions',
        children: [
          {
            id: 'enterprise',
            label: 'Enterprise',
            href: '/solutions/enterprise',
            description: 'Scalable enterprise solutions'
          },
          {
            id: 'startups',
            label: 'Startups',
            href: '/solutions/startups',
            description: 'Growth-focused startup tools'
          },
          {
            id: 'agencies',
            label: 'Agencies',
            href: '/solutions/agencies',
            description: 'Agency management platforms'
          }
        ]
      },
      {
        id: 'pricing',
        label: 'Pricing',
        href: '/pricing'
      },
      {
        id: 'docs',
        label: 'Documentation',
        href: '/docs',
        icon: 'book-open'
      },
      {
        id: 'support',
        label: 'Support',
        href: '/support',
        icon: 'help-circle'
      }
    ],
    cta: [
      {
        text: 'Sign In',
        href: '/login',
        variant: 'ghost'
      },
      {
        text: 'Get Started',
        href: '/signup',
        variant: 'primary',
        icon: 'arrow-right',
        iconPosition: 'right'
      }
    ],
    search: {
      enabled: true,
      placeholder: 'Search...',
      suggestions: true,
      popularSearches: ['Documentation', 'API Reference', 'Tutorials', 'Examples']
    },
    variant: 'standard',
    style: 'modern',
    theme: 'light',
    fixed: false,
    transparent: false,
    showSeparator: true,
    maxWidth: 'xl',
    centered: false,
    height: 'md',
    animated: true,
    enableHover: true,
    mobile: {
      enabled: true,
      style: 'overlay',
      direction: 'right',
      showLogo: true,
      showSocial: false,
      showCTA: true
    },
    spacing: {
      x: 'normal',
      y: 'normal'
    },
    responsive: {
      mobile: {
        hideSearch: false,
        logoSize: 'md'
      },
      tablet: {
        showFullNav: true,
        compactSpacing: false
      }
    },
    analytics: {
      trackNavClick: true,
      trackCTAClick: true,
      trackSearch: true,
      trackMobileMenu: true
    },
    seo: {
      skipLinks: true,
      ariaLabel: 'Main navigation',
      landmarkRole: true
    },
    sectionId: 'header'
  },

  // Variants Configuration
  variants: headerVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    logo: true,
    navigation: true,
    mobile: true,
    search: true,
    cta: true,
    social: true,
    responsive: true,
    animations: true,
    accessibility: true,
    analytics: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'lucide-icons', 'mobile-menu', 'responsive-design'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      logo: {
        type: 'text',
        text: 'Nexite',
        href: '/',
        className: 'text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'
      },
      nav: [
        {
          id: 'home',
          label: 'Home',
          href: '/',
          icon: 'home'
        },
        {
          id: 'features',
          label: 'Features',
          href: '/features',
          featured: true,
          children: [
            {
              id: 'ai-builder',
              label: 'AI Website Builder',
              href: '/features/ai-builder',
              description: 'Create stunning websites with AI assistance',
              icon: 'sparkles'
            },
            {
              id: 'templates',
              label: 'Professional Templates',
              href: '/features/templates',
              description: 'Choose from hundreds of responsive templates',
              icon: 'layout-template'
            },
            {
              id: 'components',
              label: 'Component Library',
              href: '/features/components',
              description: 'Extensive library of reusable components',
              icon: 'blocks'
            },
            {
              id: 'hosting',
              label: 'Fast Hosting',
              href: '/features/hosting',
              description: 'Lightning-fast global CDN hosting',
              icon: 'zap'
            }
          ]
        },
        {
          id: 'solutions',
          label: 'Solutions',
          href: '/solutions',
          children: [
            {
              id: 'business',
              label: 'Business',
              href: '/solutions/business',
              description: 'Professional websites for growing businesses',
              icon: 'briefcase'
            },
            {
              id: 'ecommerce',
              label: 'E-commerce',
              href: '/solutions/ecommerce',
              description: 'Online stores that convert and scale',
              icon: 'shopping-cart'
            },
            {
              id: 'portfolio',
              label: 'Portfolio',
              href: '/solutions/portfolio',
              description: 'Showcase your work beautifully',
              icon: 'image'
            },
            {
              id: 'blog',
              label: 'Blog',
              href: '/solutions/blog',
              description: 'Content management made simple',
              icon: 'pen-tool'
            }
          ]
        },
        {
          id: 'pricing',
          label: 'Pricing',
          href: '/pricing'
        },
        {
          id: 'resources',
          label: 'Resources',
          href: '/resources',
          children: [
            {
              id: 'docs',
              label: 'Documentation',
              href: '/docs',
              description: 'Complete guides and API reference',
              icon: 'book-open'
            },
            {
              id: 'tutorials',
              label: 'Tutorials',
              href: '/tutorials',
              description: 'Step-by-step learning materials',
              icon: 'play-circle'
            },
            {
              id: 'community',
              label: 'Community',
              href: '/community',
              description: 'Connect with other creators',
              icon: 'users'
            },
            {
              id: 'blog-resources',
              label: 'Blog',
              href: '/blog',
              description: 'Latest news and insights',
              icon: 'newspaper'
            }
          ]
        }
      ],
      cta: [
        {
          text: 'Sign In',
          href: '/login',
          variant: 'ghost',
          size: 'md'
        },
        {
          text: 'Start Building',
          href: '/signup',
          variant: 'primary',
          size: 'md',
          icon: 'rocket',
          iconPosition: 'right'
        }
      ],
      search: {
        enabled: true,
        placeholder: 'Search documentation, templates...',
        suggestions: true,
        popularSearches: ['AI Builder', 'Templates', 'Components', 'Hosting', 'Pricing']
      },
      social: [
        {
          platform: 'github',
          href: 'https://github.com/nexite',
          label: 'GitHub'
        },
        {
          platform: 'twitter',
          href: 'https://twitter.com/nexite',
          label: 'Twitter'
        },
        {
          platform: 'discord',
          href: 'https://discord.gg/nexite',
          label: 'Discord'
        }
      ],
      variant: 'standard',
      style: 'modern',
      theme: 'light',
      fixed: false,
      transparent: false,
      showSeparator: true,
      maxWidth: 'xl',
      height: 'md',
      animated: true,
      enableHover: true,
      activeItem: 'home',
      mobile: {
        enabled: true,
        style: 'overlay',
        direction: 'right',
        showLogo: true,
        showSocial: true,
        showCTA: true
      },
      account: {
        enabled: false
      },
      cart: {
        enabled: false
      },
      language: {
        enabled: false
      },
      spacing: {
        x: 'normal',
        y: 'normal'
      },
      responsive: {
        mobile: {
          hideNav: false,
          hideSearch: false,
          hideCTA: false,
          logoSize: 'md'
        },
        tablet: {
          showFullNav: true,
          compactSpacing: false
        }
      },
      analytics: {
        trackNavClick: true,
        trackCTAClick: true,
        trackSearch: true,
        trackMobileMenu: true
      },
      seo: {
        skipLinks: true,
        ariaLabel: 'Main site navigation',
        landmarkRole: true
      },
      announcement: {
        text: '🎉 New AI Website Builder now available - Start building for free!',
        href: '/ai-builder',
        variant: 'info',
        dismissible: true
      }
    },
    containerClasses: 'min-h-screen bg-background',
    description: 'Professional header navigation with responsive design, mega menus, and comprehensive navigation features'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['header', 'navigation', 'navbar', 'menu', 'responsive', 'mobile', 'mega-menu', 'professional']
};

export default headerComponent;

// Export types for external use
export type { 
  HeaderProps, 
  NavItem,
  NavSection,
  LogoConfig,
  HeaderCTA,
  SocialLink,
  HeaderVariant, 
  HeaderStyle, 
  HeaderTheme,
  HeaderSearch,
  MobileConfig
} from './types';
export { headerVariants } from './variants';
export { headerTemplate } from './template';