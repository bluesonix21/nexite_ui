/**
 * @component Mega Menu Navigation
 * @description Advanced navigation with multi-level dropdowns and mega menu support
 * @category navigation
 * @usage header, navigation, menu, mega-menu, dropdown, multi-level
 * @style solid, outline, ghost, gradient, glass, minimal
 * @responsive mobile-first design, drawer, fullscreen, accordion
 * @dependencies tailwindcss, dropdown, mobile-menu, search
 * @keywords navigation, menu, mega-menu, dropdown, header, navbar
 * @difficulty advanced
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { megaMenuTemplate } from './template';
import { MegaMenuProps } from './types';
import { megaMenuVariants } from './variants';

export const megaMenuComponent: NexiteComponent<MegaMenuProps> = {
  // Basic Information
  id: 'nx-navigation-mega-menu',
  label: 'Mega Menu Navigation',
  category: 'navigation',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>`,
  description: 'Advanced navigation with mega menu support',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive navigation component with mega menu support, featuring multiple layout options (horizontal, vertical, sidebar, centered, split), rich dropdown menus with columns and featured sections, mobile-responsive design with drawer/fullscreen/accordion modes, search integration, user menu with authentication, language selector, theme toggle, announcement bar, and extensive customization options. Perfect for e-commerce, SaaS platforms, corporate websites, and content-rich applications.',
    
    keywords: [
      // Primary keywords
      'navigation', 'menu', 'mega-menu', 'dropdown', 'header',
      'navbar', 'nav', 'menubar', 'site-navigation', 'main-menu',
      
      // Layout keywords
      'horizontal', 'vertical', 'sidebar', 'centered', 'split',
      'sticky', 'fixed', 'transparent', 'full-width',
      
      // Feature keywords
      'multi-level', 'submenu', 'dropdown-menu', 'mega-dropdown',
      'search-bar', 'user-menu', 'authentication', 'language-selector',
      'theme-toggle', 'dark-mode', 'announcement-bar', 'cta',
      
      // Mobile keywords
      'mobile-menu', 'hamburger', 'drawer', 'fullscreen-menu',
      'accordion-menu', 'responsive', 'mobile-first',
      
      // Style keywords
      'glassmorphism', 'gradient', 'minimal', 'modern',
      'corporate', 'e-commerce', 'saas', 'blog',
      
      // Use case keywords
      'site-header', 'main-navigation', 'top-bar', 'app-bar',
      'platform-navigation', 'portal-menu', 'admin-nav'
    ],
    
    useCases: [
      'navigation', 'header', 'menu', 'mega-menu', 'site-navigation',
      'e-commerce', 'saas', 'corporate', 'blog', 'portal',
      'admin', 'platform', 'marketplace', 'content-site'
    ],
    
    styles: [
      'solid', 'outline', 'ghost', 'gradient', 'glass',
      'minimal', 'modern', 'corporate', 'creative', 'professional'
    ],
    
    variants: [
      'horizontal', 'vertical', 'sidebar', 'centered', 'split',
      'mega-menu', 'dropdown', 'simple', 'complex', 'mobile-drawer',
      'mobile-fullscreen', 'sticky', 'transparent'
    ],
    
    difficulty: 'advanced',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'I need a navigation menu',
      'Create mega menu',
      'Add dropdown navigation',
      'Build site header',
      'Make navbar with dropdowns',
      'Create multi-level menu',
      'Add e-commerce navigation',
      'Build SaaS navigation',
      'Make sticky header',
      'Add mobile menu',
      'Create responsive navigation',
      'Build hamburger menu',
      'Add user menu to header',
      'Create navigation with search'
    ],
    
    industries: [
      'e-commerce', 'saas', 'corporate', 'technology', 'media',
      'publishing', 'education', 'healthcare', 'finance',
      'marketplace', 'agency', 'startup', 'enterprise'
    ]
  },

  // Template & Rendering
  template: megaMenuTemplate,
  
  // Default Props
  defaultProps: {
    items: [
      {
        id: 'home',
        label: 'Home',
        url: '/',
        active: true
      },
      {
        id: 'products',
        label: 'Products',
        megaMenu: {
          type: 'columns',
          width: 'container',
          columns: [
            {
              title: 'Categories',
              items: [
                {
                  label: 'Electronics',
                  url: '/electronics',
                  description: 'Latest gadgets and devices',
                  icon: '💻'
                },
                {
                  label: 'Clothing',
                  url: '/clothing',
                  description: 'Fashion for everyone',
                  icon: '👕'
                },
                {
                  label: 'Home & Garden',
                  url: '/home',
                  description: 'Everything for your home',
                  icon: '🏠'
                }
              ]
            },
            {
              title: 'Featured',
              highlighted: true,
              items: [
                {
                  label: 'New Arrivals',
                  url: '/new',
                  badge: 'NEW',
                  isNew: true
                },
                {
                  label: 'Best Sellers',
                  url: '/bestsellers',
                  isPopular: true
                },
                {
                  label: 'Sale Items',
                  url: '/sale',
                  badge: '50% OFF'
                }
              ]
            }
          ]
        }
      },
      {
        id: 'about',
        label: 'About',
        items: [
          { label: 'Company', url: '/about' },
          { label: 'Team', url: '/team' },
          { label: 'Careers', url: '/careers', badge: { text: 'Hiring', style: 'hot' } }
        ]
      },
      {
        id: 'contact',
        label: 'Contact',
        url: '/contact'
      }
    ],
    brand: {
      text: 'Nexite',
      url: '/'
    },
    layout: {
      type: 'horizontal',
      alignment: 'left',
      sticky: true,
      mobileType: 'drawer',
      mobileBreakpoint: 'lg'
    },
    style: {
      variant: 'solid',
      colorScheme: 'light',
      height: 'md',
      shadow: 'sm',
      border: 'bottom',
      hoverEffect: 'background',
      activeIndicator: 'underline',
      menuAnimation: 'fade',
      dropdownShadow: 'lg'
    },
    search: {
      enabled: true,
      placeholder: 'Search...',
      type: 'inline'
    },
    userMenu: {
      enabled: false
    },
    mobile: {
      showHamburger: true,
      hamburgerPosition: 'left',
      menuPosition: 'left',
      overlay: true,
      closeOnClickOutside: true
    },
    animation: {
      enabled: true,
      menuAnimation: 'fade',
      dropdownDelay: 200,
      hoverAnimation: true,
      mobileAnimation: 'slide',
      scrollAnimation: false
    },
    showThemeToggle: false,
    showLanguageSelector: false
  },

  // Variants Configuration
  variants: megaMenuVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    dropdowns: true,
    mobile: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['items'],

  // Preview Configuration
  preview: {
    demoProps: {
      brand: {
        logo: 'https://via.placeholder.com/150x40/667eea/ffffff?text=NEXITE',
        text: 'Nexite',
        url: '/'
      },
      items: [
        {
          id: 'products',
          label: 'Products',
          megaMenu: {
            type: 'featured',
            width: 'full',
            columns: [
              {
                title: '✨ Features',
                items: [
                  {
                    label: 'Analytics Dashboard',
                    url: '/features/analytics',
                    description: 'Real-time insights and metrics',
                    icon: '📊',
                    isPopular: true
                  },
                  {
                    label: 'Team Collaboration',
                    url: '/features/collaboration',
                    description: 'Work together seamlessly',
                    icon: '👥'
                  },
                  {
                    label: 'Automation Tools',
                    url: '/features/automation',
                    description: 'Automate your workflow',
                    icon: '🤖',
                    badge: 'BETA'
                  },
                  {
                    label: 'Integrations',
                    url: '/features/integrations',
                    description: 'Connect your favorite tools',
                    icon: '🔗'
                  }
                ]
              },
              {
                title: '🚀 Solutions',
                items: [
                  {
                    label: 'For Startups',
                    url: '/solutions/startups',
                    description: 'Grow your business faster'
                  },
                  {
                    label: 'For Enterprise',
                    url: '/solutions/enterprise',
                    description: 'Scale with confidence'
                  },
                  {
                    label: 'For Agencies',
                    url: '/solutions/agencies',
                    description: 'Manage multiple clients'
                  },
                  {
                    label: 'For Developers',
                    url: '/solutions/developers',
                    description: 'Build amazing apps',
                    isNew: true
                  }
                ]
              }
            ],
            featured: {
              title: '🎯 Product of the Month',
              description: 'Discover our most powerful features for scaling your business',
              image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
              link: '/featured',
              cta: 'Learn More'
            },
            footer: {
              text: '🎁 Get 20% off annual plans',
              links: [
                { label: 'View pricing', url: '/pricing' },
                { label: 'Book demo', url: '/demo' }
              ]
            }
          }
        },
        {
          id: 'resources',
          label: 'Resources',
          badge: { text: 'NEW', style: 'new' },
          items: [
            { label: 'Documentation', url: '/docs', icon: '📚' },
            { label: 'API Reference', url: '/api', icon: '🔧' },
            { label: 'Blog', url: '/blog', icon: '📝' },
            { label: 'Community', url: '/community', icon: '💬' },
            { label: 'Support', url: '/support', icon: '🆘' }
          ]
        },
        {
          id: 'company',
          label: 'Company',
          items: [
            { label: 'About Us', url: '/about' },
            { label: 'Careers', url: '/careers', badge: { text: '12 open', style: 'hot' } },
            { label: 'Press', url: '/press' },
            { label: 'Contact', url: '/contact' }
          ]
        },
        {
          id: 'pricing',
          label: 'Pricing',
          url: '/pricing'
        }
      ],
      layout: {
        type: 'horizontal',
        alignment: 'left',
        sticky: true,
        mobileType: 'drawer',
        mobileBreakpoint: 'lg'
      },
      style: {
        variant: 'glass',
        colorScheme: 'light',
        height: 'lg',
        shadow: 'md',
        border: 'none',
        hoverEffect: 'glow',
        activeIndicator: 'pill',
        menuAnimation: 'slide',
        dropdownShadow: 'xl'
      },
      search: {
        enabled: true,
        placeholder: 'Search everything...',
        type: 'inline',
        showSuggestions: true,
        popularSearches: ['Documentation', 'Pricing', 'API']
      },
      userMenu: {
        enabled: true,
        user: {
          name: 'Sarah Chen',
          email: 'sarah@example.com',
          avatar: 'https://i.pravatar.cc/150?img=1'
        },
        showNotifications: true,
        notificationCount: 5,
        items: [
          { label: 'Dashboard', url: '/dashboard', icon: '📊' },
          { label: 'Settings', url: '/settings', icon: '⚙️' },
          { label: 'Billing', url: '/billing', icon: '💳' },
          { label: 'Sign Out', url: '/logout', icon: '🚪' }
        ]
      },
      cta: {
        primary: {
          text: 'Get Started',
          url: '/signup',
          style: 'gradient',
          icon: '✨'
        }
      },
      animation: {
        enabled: true,
        menuAnimation: 'slide',
        dropdownDelay: 150,
        hoverAnimation: true,
        mobileAnimation: 'slide',
        scrollAnimation: true
      },
      announcement: {
        text: '🚀 Introducing Nexite 2.0 - Faster, better, stronger',
        link: '/blog/nexite-2-release',
        style: 'info',
        dismissible: true
      },
      showThemeToggle: true,
      showLanguageSelector: true,
      languages: {
        current: 'en',
        options: [
          { code: 'en', label: 'English', flag: '🇺🇸' },
          { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
          { code: 'de', label: 'Deutsch', flag: '🇩🇪' }
        ]
      }
    },
    containerClasses: 'w-full',
    description: 'Advanced mega menu navigation with dropdowns and mobile support'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['navigation', 'menu', 'mega-menu', 'dropdown', 'header', 'navbar']
};

export default megaMenuComponent;

// Export types for external use
export type { 
  MegaMenuProps, 
  MenuItem,
  MegaMenuContent,
  MegaMenuColumn,
  MegaMenuItem,
  NavigationLayout,
  NavigationStyle,
  BrandConfig,
  SearchConfig,
  UserMenuConfig,
  CTAConfig,
  MobileConfig,
  NavigationAnimation
} from './types';
export { megaMenuVariants } from './variants';
export { megaMenuTemplate } from './template';