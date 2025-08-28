/**
 * @component Header Transparent Section
 * @description Transparent and glassmorphism header perfect for hero sections and modern designs
 * @category sections
 * @usage hero-section, landing-page, portfolio, photography, video-background, parallax-site, modern-website
 * @style glass, frosted, crystal, blur, clear, transparent, glassmorphism, backdrop-filter
 * @responsive mobile-first design, glass mobile menu, touch-optimized, responsive blur effects
 * @dependencies tailwindcss, glassmorphism-effects, backdrop-filter, blur-system, transparency-utils
 * @keywords header, transparent, glass, glassmorphism, blur, backdrop, hero, overlay, modern, frosted
 * @difficulty intermediate
 * @performance optimized, gpu-accelerated, smooth-transitions, mobile-optimized, blur-performance
 * @accessibility WCAG compliant, high-contrast-support, focus-indicators, adaptive-colors
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

/**
 * @fileoverview Header Transparent section component
 * Transparent header with glassmorphism effects for modern designs
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerTransparentTemplate } from './template';
import { 
  HeaderTransparentProps, 
  HeaderTransparentVariant, 
  HeaderTransparentStyle, 
  HeaderTransparentTheme 
} from './types';

/**
 * Header Transparent section component for modern websites with hero sections
 * 
 * Features:
 * - Glassmorphism effects
 * - Backdrop blur filters
 * - Transparent backgrounds
 * - Adaptive text colors
 * - Scroll-based changes
 * - Frosted glass effect
 * - Crystal clear styles
 * - Overlay support
 * - Video background compatible
 * - Parallax ready
 * - Multiple layout variants (default, hero, video, parallax, fullscreen)
 * - Multiple style variants (glass, frosted, crystal, blur, clear)
 * - Light/dark adaptive
 * - Smooth transitions
 * - Border effects
 * - Tint colors
 * - Saturation control
 * - Mobile glass menu
 * - Social links
 * - Search with glass effect
 * - Theme switcher
 * - Performance optimized
 */
export const headerTransparentComponent: NexiteComponent<HeaderTransparentProps> = {
  id: 'nx-sections-header-transparent',
  label: 'Header – Transparent',
  icon: 'header',
  version: '1.0.0',
  category: 'sections',
  description: 'Transparent and glassmorphism header for modern designs',
  
  template: headerTransparentTemplate,
  
  // Default props
  defaultProps: {
    logo: {
      text: 'Transparent',
      subtitle: 'Modern Design',
      url: '/',
      colorMode: 'light',
      hideOnScroll: false
    },
    navigation: [
      { 
        label: 'Home', 
        url: '/',
        active: true,
        hoverEffect: 'glow'
      },
      { 
        label: 'About', 
        url: '/about',
        hoverEffect: 'glow'
      },
      { 
        label: 'Services', 
        url: '/services',
        submenu: [
          { label: 'Design', url: '/design', icon: '🎨', description: 'Creative solutions' },
          { label: 'Development', url: '/dev', icon: '💻', description: 'Web development' },
          { label: 'Marketing', url: '/marketing', icon: '📈', description: 'Digital marketing' },
          { label: 'Consulting', url: '/consulting', icon: '💡', description: 'Expert advice' }
        ]
      },
      { 
        label: 'Portfolio', 
        url: '/portfolio',
        glow: true
      },
      { 
        label: 'Contact', 
        url: '/contact',
        hoverEffect: 'underline'
      }
    ],
    cta: {
      text: 'Get Started',
      url: '/start',
      style: 'glass',
      blur: true,
      glow: false
    },
    secondaryCTA: {
      text: 'Learn More',
      url: '/learn',
      style: 'text'
    },
    glass: {
      enabled: true,
      blur: 'medium',
      opacity: 0.1,
      border: true,
      borderColor: 'rgba(255, 255, 255, 0.2)',
      saturation: 1.5
    },
    scroll: {
      changeOnScroll: true,
      threshold: 100,
      backgroundOnScroll: 'bg-white',
      blurOnScroll: true,
      hideOnScrollDown: false,
      shrinkOnScroll: false
    },
    variant: 'default',
    style: 'glass',
    theme: 'light',
    fixed: true,
    sticky: false,
    fullWidth: false,
    containerWidth: '7xl',
    padding: 'normal',
    typography: {
      font: 'modern',
      size: 'medium',
      weight: 'normal',
      letterSpacing: 'normal'
    },
    background: {
      type: 'transparent'
    },
    effects: {
      parallax: false,
      fadeIn: true,
      floatingNav: false,
      glowOnHover: true,
      magneticButtons: false
    },
    overlay: {
      enabled: false,
      color: 'black',
      opacity: 0.2,
      gradient: true
    },
    actions: {
      search: {
        enabled: false,
        placeholder: 'Search...',
        glass: true
      },
      menu: {
        enabled: true,
        style: 'hamburger'
      },
      theme: {
        enabled: false,
        auto: true
      }
    },
    social: {
      enabled: false,
      links: [
        { platform: 'Twitter', url: '#', icon: '𝕏' },
        { platform: 'Instagram', url: '#', icon: '📷' },
        { platform: 'LinkedIn', url: '#', icon: '💼' }
      ],
      position: 'right'
    },
    mobileMenu: {
      style: 'overlay',
      glass: true,
      blur: true
    },
    animations: {
      enabled: true,
      entrance: 'fade',
      hover: 'subtle',
      scroll: 'fade'
    },
    accessibility: {
      highContrast: false,
      focusIndicators: true,
      skipLinks: true
    },
    analytics: {
      trackClicks: true,
      trackScroll: true,
      trackVisibility: true
    }
  } as Partial<HeaderTransparentProps>,
  
  // Available variants
  variants: {
    layout: [
      'default',
      'hero',
      'video',
      'parallax',
      'fullscreen'
    ] as HeaderTransparentVariant[],
    
    style: [
      'glass',
      'frosted',
      'crystal',
      'blur',
      'clear'
    ] as HeaderTransparentStyle[],
    
    theme: [
      'auto',
      'light',
      'dark',
      'adaptive',
      'custom'
    ] as HeaderTransparentTheme[]
  },
  
  // Props interface
  props: {} as HeaderTransparentProps,
  
  // Component metadata
  difficulty: 'intermediate',
  performance: 'optimized',
  accessibility: 'AAA',
  browserSupport: 'modern',
  
  // AI Integration Metadata
  ai: {
    description: 'Transparent and glassmorphism header with backdrop blur effects, perfect for hero sections and modern designs with video or image backgrounds.',
    difficulty: 'intermediate',
    keywords: [
      'transparent', 'overlay', 'hero-friendly', 'floating', 'minimal-interference', 'glassmorphic',
      'glassmorphism', 'glass-effect', 'frosted-effect', 'blur-effect', 'backdrop-blur', 'transparency',
      'semi-transparent', 'see-through', 'translucent', 'opacity-control', 'blur-intensity',
      'hero-compatible', 'video-background', 'image-overlay', 'parallax-ready', 'fullscreen-support',
      'scroll-effects', 'scroll-transparency', 'scroll-blur', 'sticky-header', 'floating-nav',
      'adaptive-colors', 'auto-contrast', 'background-aware', 'contrast-adjustment',
      'modern-ui', 'contemporary-design', 'minimalist-header', 'elegant-nav', 'sophisticated-header',
      'glass-mobile-menu', 'blur-mobile', 'transparent-mobile', 'overlay-menu', 'mobile-glassmorphism',
      'portfolio-header', 'photography-nav', 'agency-header', 'landing-header', 'hero-navigation',
      'gpu-accelerated', 'hardware-acceleration', 'performance-blur', 'optimized-filters', 'css-backdrop'
    ],
    intents: [
      'Add transparent header',
      'Create glassmorphism navigation',
      'Add glass header',
      'Create frosted navigation',
      'Add blur header',
      'Create transparent menu',
      'Add hero section header',
      'Create overlay navigation',
      'Add video background header',
      'Create parallax header',
      'Add floating navigation',
      'Create backdrop blur header',
      'Add modern transparent nav',
      'Create crystal header',
      'Add scroll-changing header',
      'Create adaptive navigation',
      'Add portfolio header',
      'Create photography navigation',
      'Add minimalist transparent header',
      'Create elegant glass navigation'
    ],
    industries: [
      'design-agency', 'photography', 'portfolio', 'creative-studio', 'marketing',
      'architecture', 'fashion', 'luxury-brands', 'real-estate', 'art-gallery',
      'hospitality', 'travel', 'beauty', 'lifestyle', 'entertainment'
    ],
    useCases: [
      'hero-sections', 'landing-pages', 'portfolio-sites', 'photography-showcases',
      'video-backgrounds', 'parallax-sites', 'agency-websites', 'creative-portfolios',
      'modern-websites', 'minimalist-designs', 'luxury-brands', 'artistic-sites'
    ]
  },
  
  // Preview configuration
  preview: {
    demoProps: {
      logo: {
        text: 'GlassStudio',
        subtitle: 'Creative Agency',
        url: '/',
        colorMode: 'light'
      },
      navigation: [
        { label: 'Home', url: '/', active: true, hoverEffect: 'glow' },
        { label: 'Portfolio', url: '/portfolio', glow: true },
        { label: 'Services', url: '/services' },
        { label: 'About', url: '/about' },
        { label: 'Contact', url: '/contact', hoverEffect: 'underline' }
      ],
      cta: {
        text: 'Start Project',
        url: '/start',
        style: 'glass',
        blur: true,
        glow: false
      },
      glass: {
        enabled: true,
        blur: 'medium',
        opacity: 0.1,
        border: true,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        saturation: 1.5
      },
      scroll: {
        changeOnScroll: true,
        threshold: 100,
        backgroundOnScroll: 'bg-white',
        blurOnScroll: true
      },
      variant: 'hero',
      style: 'glass',
      theme: 'auto',
      fixed: true
    }
  }
};

// Export as default for compatibility
export default headerTransparentComponent;
