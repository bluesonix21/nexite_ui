/**
 * @component Header Elegant Section
 * @description Sophisticated and luxurious header design for high-end brands and elegant websites
 * @category sections
 * @usage luxury-brand, fashion-house, jewelry-store, hotel, high-end-retail, boutique, premium-service
 * @style classic, modern, luxury, minimal, opulent, sophisticated, refined, premium
 * @responsive mobile-first design, elegant mobile menu, touch-optimized, responsive typography
 * @dependencies tailwindcss, elegant-animations, mega-menu-system, luxury-effects, smooth-transitions
 * @keywords header, elegant, luxury, sophisticated, premium, fashion, jewelry, boutique, high-end, refined
 * @difficulty intermediate
 * @performance optimized, smooth-animations, lazy-loading, efficient-rendering, mobile-optimized
 * @accessibility AAA compliant, keyboard-navigation, screen-reader-support, focus-management, aria-labels
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerElegantTemplate } from './template';
import { 
  HeaderElegantProps, 
  HeaderElegantVariant, 
  HeaderElegantStyle, 
  HeaderElegantTheme 
} from './types';

export const headerElegantComponent: NexiteComponent<HeaderElegantProps> = {
  // Basic Information
  id: 'nx-sections-header-elegant',
  label: 'Header – Elegant',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="4" x="3" y="4" rx="2"/>
    <rect width="18" height="12" x="3" y="8" rx="2"/>
    <path d="M9 12l2 2 4-4"/>
    <circle cx="19" cy="5" r="1"/>
  </svg>`,
  description: 'Sophisticated and luxurious header design for high-end brands and elegant websites',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'An elegant, sophisticated header component designed for luxury brands, fashion houses, high-end retail, and premium services. Features refined typography, mega menus, elegant animations, and premium aesthetics. Perfect for brands that emphasize quality, exclusivity, and sophisticated customer experiences.',
    keywords: [
      // Primary elegant characteristics
      'elegant', 'sophisticated', 'luxury', 'premium', 'refined', 'exclusive',
      'upscale', 'high-end', 'luxurious', 'classy', 'tasteful', 'distinguished',
      
      // Core functionality
      'header', 'navigation', 'navbar', 'elegant-header', 'luxury-nav',
      'sophisticated-navigation', 'premium-header', 'refined-navbar',
      
      // Luxury features
      'mega-menu', 'multi-level-navigation', 'boutique-navigation',
      'announcement-bar', 'featured-collections', 'vip-services',
      'appointment-booking', 'concierge-service', 'exclusive-access',
      
      // Design aesthetics
      'sophisticated-design', 'refined-aesthetics', 'luxury-styling',
      'premium-appearance', 'elegant-layout', 'classic-elegance',
      'modern-luxury', 'timeless-design', 'opulent-style', 'exclusive-look',
      
      // Typography and visual elements
      'serif-typography', 'elegant-fonts', 'refined-typography',
      'letter-spacing', 'sophisticated-text', 'luxury-typeface',
      'gold-accents', 'ornamental-design', 'decorative-elements',
      'subtle-patterns', 'refined-details', 'sophisticated-borders',
      
      // Industry applications
      'luxury-brand', 'fashion-house', 'jewelry-store', 'boutique',
      'high-end-retail', 'premium-service', 'hotel-hospitality',
      'fine-dining', 'luxury-spa', 'exclusive-club', 'private-members',
      
      // Shopping and e-commerce
      'luxury-shopping', 'premium-ecommerce', 'high-end-store',
      'designer-boutique', 'exclusive-collections', 'limited-editions',
      'wishlist', 'shopping-cart', 'account-management', 'vip-program',
      
      // International and premium services
      'multi-currency', 'international-shopping', 'language-selector',
      'global-luxury', 'worldwide-shipping', 'currency-switcher',
      'personal-shopping', 'custom-tailoring', 'bespoke-service',
      
      // Animations and interactions
      'smooth-transitions', 'elegant-animations', 'refined-hover',
      'subtle-effects', 'sophisticated-interactions', 'gentle-animations',
      'fade-transitions', 'shimmer-effects', 'luxury-animations',
      
      // Customer experience
      'personalized-service', 'exclusive-experience', 'vip-treatment',
      'member-benefits', 'loyalty-program', 'appointment-system',
      'personal-stylist', 'concierge-assistance', 'white-glove-service'
    ],
    
    useCases: [
      'luxury-fashion-brand', 'jewelry-boutique', 'high-end-hotel', 'premium-spa',
      'designer-store', 'exclusive-club', 'fine-dining-restaurant', 'luxury-real-estate',
      'premium-automotive', 'high-end-consulting'
    ],
    
    styles: [
      'elegant', 'sophisticated', 'luxury', 'refined', 'premium',
      'classic', 'modern', 'opulent', 'exclusive'
    ],
    
    variants: [
      'default', 'luxury', 'fashion', 'jewelry', 'hotel'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-navigation-mega-menu'
    ],
    
    intents: [
      'I need an elegant header',
      'Create a luxury navigation',
      'Add a sophisticated header',
      'Build a premium brand header',
      'Create a fashion house header',
      'Add a boutique navigation',
      'Build a jewelry store header',
      'Create a hotel website header',
      'Add a high-end retail header',
      'Build an exclusive brand navigation'
    ],
    
    industries: [
      'luxury', 'fashion', 'jewelry', 'hospitality', 'beauty',
      'automotive', 'real-estate', 'fine-dining', 'spa', 'exclusive-services'
    ]
  },

  // Template & Rendering
  template: headerElegantTemplate,
  
  // Default Props
  defaultProps: {
    logo: {
      text: 'ELEGANCE',
      subtitle: 'Luxury Collection',
      style: 'serif',
      url: '/',
      animation: 'fade'
    },
    navigation: [
      { 
        label: 'Collections', 
        url: '/collections'
      },
      { 
        label: 'Heritage', 
        url: '/heritage'
      },
      { 
        label: 'Boutiques', 
        url: '/boutiques',
        hoverEffect: 'elegant'
      },
      { 
        label: 'Services', 
        url: '/services'
      },
      { 
        label: 'Contact', 
        url: '/contact'
      }
    ],
    cta: {
      text: 'Book Appointment',
      url: '/appointment',
      style: 'elegant',
      animation: 'shimmer'
    },
    announcement: {
      enabled: true,
      text: 'Complimentary shipping on orders over $500',
      link: {
        text: 'Shop Now',
        url: '/shop'
      },
      style: 'elegant',
      dismissible: true
    },
    variant: 'default',
    style: 'classic',
    theme: 'light',
    fixed: false,
    transparent: false,
    blurBackground: true,
    showBorder: true,
    borderStyle: 'solid',
    containerWidth: '7xl',
    padding: 'normal',
    typography: {
      font: 'serif',
      letterSpacing: 'wide',
      weight: 'normal',
      transform: 'uppercase'
    },
    accents: {
      decorativeLine: false,
      goldAccents: false,
      ornaments: false,
      patterns: false
    },
    actions: {
      search: {
        enabled: true,
        placeholder: 'Search',
        style: 'elegant'
      },
      account: {
        enabled: true,
        icon: '👤',
        dropdown: true
      },
      wishlist: {
        enabled: true,
        count: 0,
        icon: '♡'
      },
      cart: {
        enabled: true,
        count: 0,
        icon: '👜',
        style: 'elegant'
      },
      language: {
        enabled: false,
        current: 'en',
        options: [
          { code: 'en', label: 'EN' },
          { code: 'fr', label: 'FR' },
          { code: 'it', label: 'IT' }
        ]
      },
      currency: {
        enabled: false,
        current: 'USD',
        options: [
          { code: 'USD', symbol: '$', label: 'USD' },
          { code: 'EUR', symbol: '€', label: 'EUR' },
          { code: 'GBP', symbol: '£', label: 'GBP' }
        ]
      }
    },
    social: {
      enabled: false,
      position: 'none',
      links: [
        { platform: 'Instagram', url: '#', icon: '📷' },
        { platform: 'Pinterest', url: '#', icon: '📌' },
        { platform: 'Facebook', url: '#', icon: 'f' }
      ]
    },
    contact: {
      phone: '+1 (555) 123-4567',
      email: 'concierge@elegance.com',
      showInHeader: false,
      style: 'elegant'
    },
    mobileMenu: {
      style: 'elegant',
      animation: 'fade'
    },
    animations: {
      enabled: true,
      entrance: 'fade',
      hover: 'elegant',
      scroll: 'none'
    },
    accessibility: {
      skipLink: true,
      keyboardNav: true,
      ariaLabels: true
    },
    analytics: {
      trackClicks: true,
      trackSearch: true,
      trackNavigation: true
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
        text: 'MAISON LUXE',
        subtitle: 'Haute Couture',
        style: 'serif',
        url: '/',
        animation: 'elegant'
      },
      navigation: [
        { 
          label: 'New Arrivals', 
          url: '/new'
        },
        { 
          label: 'Collections', 
          url: '/collections'
        },
        { 
          label: 'Atelier', 
          url: '/atelier'
        },
        { 
          label: 'Boutiques', 
          url: '/boutiques'
        },
        { 
          label: 'Services', 
          url: '/services'
        }
      ],
      cta: {
        text: 'Private Consultation',
        url: '/consultation',
        style: 'luxury',
        animation: 'shimmer'
      },
      announcement: {
        enabled: true,
        text: 'Exclusive Spring Collection now available',
        link: {
          text: 'Discover',
          url: '/spring-collection'
        },
        style: 'luxury',
        dismissible: true
      },
      variant: 'luxury',
      style: 'opulent',
      theme: 'cream',
      blurBackground: true,
      typography: {
        font: 'serif',
        letterSpacing: 'wide',
        weight: 'light',
        transform: 'capitalize'
      },
      accents: {
        decorativeLine: true,
        goldAccents: true,
        ornaments: false
      },
      actions: {
        search: {
          enabled: true,
          placeholder: 'Search Collections',
          style: 'elegant'
        },
        account: {
          enabled: true,
          icon: '👤',
          dropdown: true
        },
        wishlist: {
          enabled: true,
          count: 3,
          icon: '♡'
        },
        cart: {
          enabled: true,
          count: 2,
          icon: '👜',
          style: 'elegant'
        },
        language: {
          enabled: true,
          current: 'en',
          options: [
            { code: 'en', label: 'EN' },
            { code: 'fr', label: 'FR' },
            { code: 'it', label: 'IT' }
          ]
        },
        currency: {
          enabled: true,
          current: 'USD',
          options: [
            { code: 'USD', symbol: '$', label: 'USD' },
            { code: 'EUR', symbol: '€', label: 'EUR' }
          ]
        }
      },
      social: {
        enabled: true,
        position: 'header',
        links: [
          { platform: 'Instagram', url: '#', icon: '📷' },
          { platform: 'Pinterest', url: '#', icon: '📌' }
        ]
      }
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-cream-50 to-gold-50',
    description: 'Sophisticated and luxurious header with elegant typography, premium features, and refined aesthetics perfect for luxury brands, fashion houses, and high-end retail'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['header', 'navigation', 'elegant', 'luxury', 'sophisticated', 'premium', 'fashion', 'boutique']
};

export default headerElegantComponent;