/**
 * @component Header Bold Section
 * @description Bold and impactful header design for brands that demand attention
 * @category sections
 * @usage sports-brand, gaming-site, fitness-gym, action-sports, energy-drink, bold-startup, aggressive-marketing
 * @style impact, gradient, neon, solid, explosive, aggressive, powerful, energetic
 * @responsive mobile-first design, bold mobile menu, touch-optimized, responsive typography
 * @dependencies tailwindcss, bold-animations, impact-effects, gradient-system, shadow-effects
 * @keywords header, bold, impact, sports, gaming, fitness, action, powerful, aggressive, energetic
 * @difficulty intermediate
 * @performance optimized, gpu-accelerated, smooth-animations, mobile-optimized, lazy-loading
 * @accessibility WCAG compliant, reduce-motion-support, high-contrast, focus-indicators
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { headerBoldTemplate } from './template';
import { 
  HeaderBoldProps, 
  HeaderBoldVariant, 
  HeaderBoldStyle, 
  HeaderBoldTheme 
} from './types';

export const headerBoldComponent: NexiteComponent<HeaderBoldProps> = {
  // Basic Information
  id: 'nx-sections-header-bold',
  label: 'Header – Bold',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="4" x="3" y="4" rx="2"/>
    <rect width="18" height="12" x="3" y="8" rx="2"/>
    <path d="m12 8 4 4-4 4"/>
    <path d="M8 12h8"/>
  </svg>`,
  description: 'Bold and impactful header design for brands that demand attention and drive action',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A bold, high-impact header component designed for sports brands, gaming companies, fitness businesses, and aggressive marketing campaigns. Features dramatic typography, attention-grabbing visuals, urgency elements, and conversion-focused design. Perfect for brands that need to make a powerful statement and drive immediate action.',
    keywords: [
      // Primary bold characteristics
      'bold', 'dramatic', 'impact', 'statement', 'attention-grabbing', 'powerful',
      'aggressive', 'energetic', 'dynamic', 'intense', 'commanding', 'dominant',
      
      // Core functionality
      'header', 'navigation', 'navbar', 'bold-header', 'impact-header',
      'dramatic-navigation', 'powerful-navbar', 'attention-header',
      
      // Visual impact features
      'large-typography', 'bold-fonts', 'impact-fonts', 'heavy-weight',
      'uppercase-text', 'big-text', 'dramatic-text', 'powerful-typography',
      'statement-fonts', 'attention-typography', 'bold-lettering',
      
      // Design characteristics
      'high-contrast', 'vibrant-colors', 'bold-colors', 'dramatic-colors',
      'gradient-backgrounds', 'neon-effects', 'glow-effects', 'shadow-effects',
      'explosive-design', 'aggressive-styling', 'powerful-visuals',
      
      // Action-oriented elements
      'urgency-elements', 'countdown-timer', 'stock-counter', 'viewer-counter',
      'sale-badge', 'limited-time', 'flash-sale', 'promo-banner',
      'deal-alerts', 'discount-indicators', 'scarcity-marketing',
      
      // Animation and movement
      'bold-animations', 'dramatic-animations', 'impact-animations',
      'aggressive-hover', 'powerful-transitions', 'slam-effects',
      'punch-animations', 'shake-effects', 'bounce-effects', 'pulse-effects',
      
      // Industry applications
      'sports-brand', 'fitness-gym', 'gaming-company', 'energy-drink',
      'action-sports', 'extreme-sports', 'athletic-brand', 'competitive-gaming',
      'workout-brand', 'adventure-company', 'adrenaline-sports', 'combat-sports',
      
      // Marketing focus
      'conversion-focused', 'action-oriented', 'sales-driven', 'urgency-marketing',
      'aggressive-marketing', 'high-conversion', 'performance-marketing',
      'call-to-action', 'cta-focused', 'revenue-driven', 'results-oriented',
      
      // Social proof and credibility
      'social-proof', 'customer-count', 'trust-badges', 'testimonials',
      'user-statistics', 'achievement-badges', 'success-metrics',
      'popularity-indicators', 'credibility-elements'
    ],
    
    useCases: [
      'sports-website', 'gaming-platform', 'fitness-brand', 'energy-drink-site',
      'action-sports-company', 'gym-website', 'athletic-brand', 'extreme-sports',
      'competitive-platform', 'bold-startup'
    ],
    
    styles: [
      'bold', 'dramatic', 'impact', 'aggressive', 'powerful',
      'energetic', 'explosive', 'vibrant', 'commanding'
    ],
    
    variants: [
      'default', 'sports', 'gaming', 'fitness', 'action'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'I need a bold header',
      'Create an impactful navigation',
      'Add a dramatic header',
      'Build a sports brand header',
      'Create a gaming website header',
      'Add an aggressive marketing header',
      'Build a fitness brand navigation',
      'Create an attention-grabbing header',
      'Add a powerful statement header',
      'Build an energy drink site header'
    ],
    
    industries: [
      'sports', 'fitness', 'gaming', 'energy', 'action-sports',
      'extreme-sports', 'competitive', 'athletic', 'adventure', 'entertainment'
    ]
  },

  // Template & Rendering
  template: headerBoldTemplate,
  
  // Default Props
  defaultProps: {
    logo: {
      text: 'BOLDCO',
      tagline: 'UNLEASH THE POWER',
      size: 'large',
      style: 'impact',
      url: '/',
      animation: 'slam'
    },
    navigation: [
      { 
        label: 'PRODUCTS', 
        url: '/products',
        icon: '💪',
        badge: { text: 'HOT', style: 'hot', animated: true },
        hoverEffect: 'punch'
      },
      { 
        label: 'DEALS', 
        url: '/deals',
        icon: '🔥',
        highlighted: true,
        badge: { text: '50% OFF', style: 'sale', animated: true },
        hoverEffect: 'expand'
      },
      { 
        label: 'ABOUT', 
        url: '/about',
        icon: '🚀',
        hoverEffect: 'expand'
      },
      { 
        label: 'CONTACT', 
        url: '/contact',
        icon: '📞',
        hoverEffect: 'glow'
      }
    ],
    cta: {
      text: 'GET STARTED NOW',
      url: '/signup',
      style: 'impact',
      size: 'large',
      icon: '🚀',
      animation: 'pulse',
      arrow: true,
      urgency: 'Limited Time Offer!'
    },
    secondaryCTA: {
      text: 'WATCH DEMO',
      url: '/demo',
      style: 'outline'
    },
    promo: {
      enabled: true,
      text: '🔥 BLACK FRIDAY MEGA SALE',
      highlight: '70% OFF',
      cta: {
        text: 'SHOP NOW',
        url: '/sale'
      },
      timer: {
        enabled: true,
        endDate: '2024-12-31',
        text: 'ENDS IN'
      },
      style: 'gradient',
      animated: true
    },
    variant: 'default',
    style: 'impact',
    theme: 'dark',
    fixed: false,
    sticky: true,
    fullWidth: false,
    showBorder: true,
    borderStyle: 'thick',
    containerWidth: '7xl',
    padding: 'normal',
    typography: {
      font: 'black',
      size: 'large',
      transform: 'uppercase',
      weight: 'black'
    },
    colors: {
      primary: '#000000',
      secondary: '#FACC15',
      accent: '#EF4444',
      gradient: {
        from: '#DC2626',
        to: '#F59E0B',
        angle: 135
      }
    },
    effects: {
      shadow: true,
      glow: false,
      gradient: true,
      pattern: false,
      particles: false
    },
    actions: {
      search: {
        enabled: false,
        placeholder: 'SEARCH',
        style: 'bold'
      },
      cart: {
        enabled: true,
        count: 3,
        style: 'bold'
      },
      menu: {
        enabled: true,
        style: 'bold'
      }
    },
    socialProof: {
      enabled: true,
      text: 'Athletes Trust Us',
      count: 50000,
      icon: '🏆'
    },
    urgency: {
      stock: {
        enabled: false,
        count: 7,
        text: 'left in stock'
      },
      viewers: {
        enabled: true,
        count: 234,
        text: 'people viewing'
      },
      sale: {
        enabled: true,
        percentage: 50,
        text: 'FLASH SALE'
      }
    },
    mobileMenu: {
      style: 'fullscreen',
      animation: 'scale'
    },
    animations: {
      enabled: true,
      entrance: 'slam',
      hover: 'aggressive',
      scroll: 'none'
    },
    accessibility: {
      reduceMotion: false,
      highContrast: true,
      focusIndicators: true
    },
    analytics: {
      trackClicks: true,
      trackHover: true,
      trackScroll: true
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
        text: 'POWER',
        tagline: 'DOMINATE THE GAME',
        size: 'large',
        style: 'impact',
        url: '/',
        animation: 'slam'
      },
      navigation: [
        { 
          label: 'GEAR', 
          url: '/gear',
          icon: '⚡',
          badge: { text: 'NEW', style: 'hot', animated: true },
          hoverEffect: 'punch'
        },
        { 
          label: 'DEALS', 
          url: '/deals',
          icon: '🔥',
          highlighted: true,
          badge: { text: '60% OFF', style: 'sale', animated: true }
        },
        { 
          label: 'TRAINING', 
          url: '/training',
          icon: '💪',
          hoverEffect: 'shake'
        },
        { 
          label: 'JOIN NOW', 
          url: '/join',
          icon: '🚀',
          hoverEffect: 'glow'
        }
      ],
      cta: {
        text: 'START NOW',
        url: '/signup',
        style: 'explosive',
        size: 'extra-large',
        icon: '🚀',
        animation: 'pulse',
        arrow: true,
        urgency: 'Only 24 Hours Left!'
      },
      promo: {
        enabled: true,
        text: '⚡ ULTIMATE FITNESS SALE',
        highlight: '80% OFF',
        cta: {
          text: 'GRAB IT',
          url: '/sale'
        },
        timer: {
          enabled: true,
          endDate: '2024-12-31',
          text: 'HURRY!'
        },
        style: 'explosive',
        animated: true
      },
      variant: 'fitness',
      style: 'explosive',
      theme: 'vibrant',
      sticky: true,
      effects: {
        shadow: true,
        glow: true,
        gradient: true
      },
      socialProof: {
        enabled: true,
        text: 'Champions Choose Us',
        count: 75000,
        icon: '🏆'
      }
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-gray-900 to-black',
    description: 'Bold, high-impact header with dramatic styling, urgency elements, and conversion-focused design perfect for sports brands, gaming companies, and aggressive marketing campaigns'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['header', 'navigation', 'bold', 'dramatic', 'impact', 'sports', 'gaming', 'aggressive']
};

export default headerBoldComponent;