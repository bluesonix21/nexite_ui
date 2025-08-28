/**
 * @component Header Gradient Section
 * @description Modern gradient header with vibrant color transitions and animated effects
 * @category sections
 * @usage modern-website, startup, saas, portfolio, creative-agency, tech-company, app-landing
 * @style linear, radial, conic, mesh, aurora, vibrant, subtle, animated, holographic
 * @responsive mobile-first design, gradient mobile menu, touch-optimized, responsive animations
 * @dependencies tailwindcss, gradient-system, mesh-gradients, aurora-effects, color-animations
 * @keywords header, gradient, color-transition, mesh, aurora, vibrant, animated, modern, colorful, dynamic
 * @difficulty intermediate
 * @performance optimized, gpu-accelerated, smooth-animations, mobile-optimized, lazy-loading
 * @accessibility WCAG compliant, reduce-motion-support, high-contrast, focus-indicators
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

/**
 * @fileoverview Header Gradient section component
 * Modern gradient header with vibrant colors and animations
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerGradientTemplate } from './template';
import { 
  HeaderGradientProps, 
  HeaderGradientVariant, 
  HeaderGradientStyle, 
  HeaderGradientTheme 
} from './types';

/**
 * Header Gradient section component for modern websites with vibrant designs
 * 
 * Features:
 * - Linear gradients
 * - Radial gradients
 * - Conic gradients
 * - Mesh gradients
 * - Aurora effects
 * - Animated gradients
 * - Color transitions
 * - Shimmer effects
 * - Holographic styles
 * - Gradient text
 * - Gradient borders
 * - Multiple layout variants (default, vibrant, subtle, mesh, animated)
 * - Multiple style variants (linear, radial, conic, mesh, aurora)
 * - Multiple themes (sunset, ocean, forest, cosmic, custom)
 * - Animated backgrounds
 * - Particle effects
 * - Noise textures
 * - Blur effects
 * - Glow effects
 * - Mobile gradient menu
 * - Search with gradient
 * - Theme switcher
 * - Language selector
 * - Performance optimized
 */
export const headerGradientComponent: NexiteComponent<HeaderGradientProps> = {
  id: 'nx-sections-header-gradient',
  label: 'Header – Gradient',
  icon: 'header',
  version: '1.0.0',
  category: 'sections',
  
  template: headerGradientTemplate,
  
  // Default props
  defaultProps: {
    logo: {
      text: 'Gradient',
      subtitle: 'Modern Design',
      url: '/',
      gradient: true,
      animation: 'shimmer'
    },
    navigation: [
      { 
        label: 'Home', 
        url: '/',
        active: true,
        gradient: true,
        hoverEffect: 'glow'
      },
      { 
        label: 'Features', 
        url: '/features',
        icon: '✨',
        hoverEffect: 'gradient'
      },
      { 
        label: 'Products', 
        url: '/products',
        badge: { text: 'NEW', gradient: true, animated: true },
        submenu: [
          { label: 'Product One', url: '/product-1', icon: '🚀', highlight: true },
          { label: 'Product Two', url: '/product-2', icon: '💎' },
          { label: 'Product Three', url: '/product-3', icon: '🌟' },
          { label: 'Coming Soon', url: '/coming', icon: '🔮', description: 'Q2 2024' }
        ]
      },
      { 
        label: 'Pricing', 
        url: '/pricing',
        icon: '💰',
        hoverEffect: 'shift'
      },
      { 
        label: 'About', 
        url: '/about',
        hoverEffect: 'underline'
      },
      { 
        label: 'Contact', 
        url: '/contact',
        icon: '📧'
      }
    ],
    cta: {
      text: 'Get Started',
      url: '/start',
      style: 'gradient',
      gradient: {
        from: 'purple-500',
        via: 'pink-500',
        to: 'red-500'
      },
      icon: '🚀',
      animation: 'shimmer'
    },
    secondaryCTA: {
      text: 'Learn More',
      url: '/learn',
      style: 'outline'
    },
    gradient: {
      background: {
        enabled: true,
        colors: ['purple-600', 'pink-600', 'orange-600'],
        angle: 135,
        animated: true,
        speed: 'slow'
      },
      text: {
        enabled: true,
        colors: ['purple-400', 'pink-400', 'orange-400'],
        angle: 90
      },
      border: {
        enabled: false,
        colors: ['purple-500', 'pink-500'],
        width: 2
      },
      mesh: {
        enabled: false,
        intensity: 0.6,
        colors: ['#ff0080', '#7928ca', '#ff4d6d']
      }
    },
    colorScheme: {
      primary: ['from-purple-600', 'via-pink-600', 'to-orange-600'],
      secondary: ['from-blue-600', 'via-indigo-600', 'to-purple-600'],
      accent: ['from-yellow-400', 'to-orange-500']
    },
    variant: 'default',
    style: 'linear',
    theme: 'sunset',
    fixed: false,
    sticky: true,
    transparent: false,
    blurBackground: false,
    showBorder: false,
    containerWidth: '7xl',
    padding: 'normal',
    typography: {
      font: 'sans',
      size: 'medium',
      weight: 'medium'
    },
    effects: {
      parallax: false,
      noise: false,
      blur: false,
      glow: true,
      particles: false
    },
    actions: {
      search: {
        enabled: false,
        placeholder: 'Search...',
        gradient: true
      },
      theme: {
        enabled: false,
        gradient: true
      },
      language: {
        enabled: false,
        current: 'en',
        options: [
          { code: 'en', label: 'EN' },
          { code: 'es', label: 'ES' },
          { code: 'fr', label: 'FR' }
        ]
      }
    },
    announcement: {
      enabled: false,
      text: '🎉 New features released! Check them out',
      gradient: true,
      link: {
        text: 'Learn more',
        url: '/features'
      }
    },
    mobileMenu: {
      style: 'overlay',
      gradient: true
    },
    animations: {
      enabled: true,
      entrance: 'fade',
      hover: 'smooth',
      gradient: 'flow'
    },
    accessibility: {
      reduceMotion: false,
      highContrast: false,
      focusIndicators: true
    },
    analytics: {
      trackClicks: true,
      trackHover: false,
      trackScroll: false
    }
  } as Partial<HeaderGradientProps>,
  
  // Available variants
  variants: {
    layout: [
      'default',
      'vibrant',
      'subtle',
      'mesh',
      'animated'
    ] as HeaderGradientVariant[],
    
    style: [
      'linear',
      'radial',
      'conic',
      'mesh',
      'aurora'
    ] as HeaderGradientStyle[],
    
    theme: [
      'sunset',
      'ocean',
      'forest',
      'cosmic',
      'custom'
    ] as HeaderGradientTheme[]
  },
  
  // AI metadata focused on gradient characteristics
  ai: {
    description: 'Modern gradient header with vibrant color transitions, animated effects, and dynamic backgrounds for creative brands and innovative companies.',
    
    keywords: [
      'gradient', 'colorful', 'modern', 'vibrant', 'eye-catching', 'dynamic', 'animated',
      'gradient-header', 'colorful-header', 'animated-gradient', 'dynamic-header', 'vibrant-nav',
      'linear-gradient', 'radial-gradient', 'conic-gradient', 'mesh-gradient', 'aurora-effect',
      'color-transition', 'gradient-animation', 'shimmer-effect', 'holographic', 'iridescent',
      'modern-ui', 'contemporary-design', 'trendy-header', 'creative-design', 'innovative-nav',
      'startup-header', 'saas-navigation', 'creative-agency', 'tech-company', 'app-landing'
    ],
    
    useCases: [
      'Modern startups with vibrant branding',
      'Creative agencies showcasing innovation',
      'SaaS platforms with modern aesthetics',
      'Tech companies with cutting-edge design',
      'App landing pages with dynamic effects',
      'Portfolio sites for creative professionals',
      'Marketing sites with eye-catching visuals',
      'Product launch pages with premium feel',
      'Brand websites with custom gradients',
      'Educational platforms with engaging design'
    ],
    
    styles: ['linear', 'radial', 'conic', 'mesh', 'aurora'],
    variants: ['default', 'vibrant', 'subtle', 'mesh', 'animated'],
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    related: [],
    intents: ['gradient header', 'colorful navigation', 'animated header'],
    industries: ['technology', 'creative', 'startup', 'design', 'marketing'],
    
    patterns: [
      'Use contrasting colors for readability',
      'Implement smooth animations for engagement', 
      'Apply subtle gradients for professional look',
      'Add shimmer effects for premium feel',
      'Ensure text remains readable over gradients',
      'Optimize animations for mobile performance'
    ]
  },
  
  // Preview configuration
  preview: {
    demoProps: {
      logo: { text: 'Gradient' },
      navigation: [
        { label: 'Home', url: '/' },
        { label: 'About', url: '/about' },
        { label: 'Features', url: '/features' }
      ],
      cta: { text: 'Get Started', url: '/signup' },
      gradient: {
        background: {
          enabled: true,
          colors: ['purple-600', 'pink-600', 'orange-600'],
          animated: true
        }
      }
    }
  },
  
  // Preview configurations
  previews: [
    {
      name: 'Startup Modern',
      demoProps: {
        variant: 'vibrant',
        style: 'linear',
        theme: 'sunset',
        gradient: {
          background: {
            enabled: true,
            colors: ['purple-600', 'pink-600', 'orange-600'],
            animated: true
          }
        },
        logo: { text: 'StartupCo', subtitle: 'Innovation First' },
        navigation: [
          { label: 'Product', url: '/product' },
          { label: 'Pricing', url: '/pricing' },
          { label: 'About', url: '/about' }
        ],
        cta: { text: 'Get Started', style: 'gradient' }
      }
    },
    {
      name: 'Creative Agency',
      demoProps: {
        variant: 'mesh',
        style: 'mesh',
        theme: 'cosmic',
        effects: { glow: true, particles: true },
        logo: { text: 'Creative Co', animation: 'shimmer' },
        navigation: [
          { label: 'Portfolio', url: '/work' },
          { label: 'Services', url: '/services' },
          { label: 'Contact', url: '/contact' }
        ]
      }
    },
    {
      name: 'Tech Minimal',
      demoProps: {
        variant: 'subtle',
        style: 'linear',
        theme: 'ocean',
        transparent: true,
        logo: { text: 'TechFlow' },
        navigation: [
          { label: 'Platform', url: '/platform' },
          { label: 'Solutions', url: '/solutions' },
          { label: 'Resources', url: '/resources' }
        ]
      }
    }
  ]
};

// Export as default for compatibility
export default headerGradientComponent;
