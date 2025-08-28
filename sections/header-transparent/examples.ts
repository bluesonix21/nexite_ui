/**
 * @fileoverview Header Transparent component examples
 * Comprehensive examples showcasing different transparent header configurations
 */

import { HeaderTransparentProps } from './types';

/**
 * Hero section header with glassmorphism
 */
export const heroGlassHeader: HeaderTransparentProps = {
  logo: {
    text: 'HERO',
    subtitle: 'Creative Studio',
    colorMode: 'light',
    hideOnScroll: false
  },
  navigation: [
    { label: 'Home', url: '/', active: true, glow: true },
    { label: 'About', url: '/about' },
    { 
      label: 'Services', 
      url: '/services',
      submenu: [
        { label: 'Web Design', url: '/web-design', icon: '🎨' },
        { label: 'Development', url: '/development', icon: '💻' },
        { label: 'Branding', url: '/branding', icon: '🏷️' },
        { label: 'Marketing', url: '/marketing', icon: '📈' }
      ]
    },
    { label: 'Portfolio', url: '/portfolio' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Start Project',
    url: '/contact',
    style: 'glass',
    blur: true,
    glow: true
  },
  glass: {
    enabled: true,
    blur: 'heavy',
    opacity: 0.1,
    border: true,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    saturation: 1.8
  },
  scroll: {
    changeOnScroll: true,
    threshold: 50,
    backgroundOnScroll: 'bg-white/95',
    blurOnScroll: true,
    shrinkOnScroll: true
  },
  variant: 'hero',
  style: 'frosted',
  theme: 'light',
  fixed: true,
  overlay: {
    enabled: true,
    gradient: true,
    opacity: 0.3
  }
};

/**
 * Video background header
 */
export const videoBackgroundHeader: HeaderTransparentProps = {
  logo: {
    text: 'VISION',
    icon: '🎬',
    colorMode: 'light'
  },
  navigation: [
    { label: 'Home', url: '/', active: true },
    { label: 'About', url: '/about' },
    { label: 'Work', url: '/work' },
    { label: 'Team', url: '/team' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Watch Reel',
    url: '/reel',
    style: 'outline',
    icon: '▶️'
  },
  glass: {
    enabled: true,
    blur: 'ultra',
    opacity: 0.05,
    border: false
  },
  variant: 'video',
  style: 'blur',
  theme: 'light',
  fixed: true,
  background: {
    type: 'transparent'
  },
  overlay: {
    enabled: true,
    color: 'black',
    opacity: 0.4,
    gradient: true
  }
};

/**
 * Photography portfolio header
 */
export const photographyHeader: HeaderTransparentProps = {
  logo: {
    text: 'LENS',
    subtitle: 'Photography',
    icon: '📸',
    colorMode: 'adaptive'
  },
  navigation: [
    { label: 'Gallery', url: '/gallery', glow: true },
    { label: 'Collections', url: '/collections' },
    { label: 'About', url: '/about' },
    { label: 'Blog', url: '/blog' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Book Session',
    url: '/booking',
    style: 'glass',
    blur: true
  },
  glass: {
    enabled: true,
    blur: 'medium',
    opacity: 0.1,
    border: true,
    tint: 'rgba(0, 0, 0, 0.1)'
  },
  scroll: {
    changeOnScroll: true,
    hideOnScrollDown: true
  },
  variant: 'default',
  style: 'crystal',
  theme: 'adaptive',
  social: {
    enabled: true,
    links: [
      { platform: 'Instagram', url: '#', icon: '📷' },
      { platform: 'Pinterest', url: '#', icon: '📌' },
      { platform: 'Behance', url: '#', icon: '🎨' }
    ],
    position: 'center'
  }
};

/**
 * Parallax website header
 */
export const parallaxHeader: HeaderTransparentProps = {
  logo: {
    text: 'PARALLAX',
    colorMode: 'light'
  },
  navigation: [
    { label: 'Home', url: '#home' },
    { label: 'Features', url: '#features' },
    { label: 'About', url: '#about' },
    { label: 'Services', url: '#services' },
    { label: 'Contact', url: '#contact' }
  ],
  cta: {
    text: 'Explore',
    url: '#explore',
    style: 'glow',
    glow: true
  },
  glass: {
    enabled: true,
    blur: 'light',
    opacity: 0.05,
    border: false
  },
  variant: 'parallax',
  style: 'clear',
  theme: 'light',
  fixed: true,
  effects: {
    parallax: true,
    fadeIn: true,
    floatingNav: true
  }
};

/**
 * Modern SaaS header
 */
export const modernSaaSHeader: HeaderTransparentProps = {
  logo: {
    text: 'CloudApp',
    icon: '☁️',
    colorMode: 'auto'
  },
  navigation: [
    { label: 'Product', url: '/product' },
    { label: 'Features', url: '/features' },
    { label: 'Pricing', url: '/pricing' },
    { label: 'Resources', url: '/resources' },
    { label: 'Enterprise', url: '/enterprise' }
  ],
  cta: {
    text: 'Start Free Trial',
    url: '/trial',
    style: 'solid'
  },
  secondaryCTA: {
    text: 'Sign In',
    url: '/signin',
    style: 'text'
  },
  glass: {
    enabled: true,
    blur: 'medium',
    opacity: 0.15,
    border: true,
    borderColor: 'rgba(255, 255, 255, 0.1)'
  },
  scroll: {
    changeOnScroll: true,
    backgroundOnScroll: 'bg-white',
    threshold: 100
  },
  variant: 'default',
  style: 'glass',
  theme: 'auto',
  actions: {
    search: {
      enabled: true,
      placeholder: 'Search docs...',
      glass: true
    },
    theme: {
      enabled: true,
      auto: true
    }
  }
};

/**
 * Creative agency header
 */
export const creativeAgencyHeader: HeaderTransparentProps = {
  logo: {
    text: 'CREATIVE',
    subtitle: 'Agency',
    colorMode: 'light'
  },
  navigation: [
    { label: 'Work', url: '/work', glow: true },
    { label: 'Services', url: '/services' },
    { label: 'About', url: '/about' },
    { label: 'Team', url: '/team' },
    { label: 'Blog', url: '/blog' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: "Let's Talk",
    url: '/contact',
    style: 'gradient',
    icon: '💬'
  },
  glass: {
    enabled: true,
    blur: 'heavy',
    opacity: 0.08,
    border: true,
    saturation: 2
  },
  variant: 'hero',
  style: 'frosted',
  theme: 'light',
  background: {
    type: 'gradient',
    gradient: {
      from: '#667EEA',
      to: '#764BA2',
      opacity: 0.1
    }
  },
  effects: {
    glowOnHover: true,
    magneticButtons: true
  }
};

/**
 * Minimal portfolio header
 */
export const minimalPortfolioHeader: HeaderTransparentProps = {
  logo: {
    text: 'Portfolio',
    colorMode: 'adaptive'
  },
  navigation: [
    { label: 'Work', url: '/work' },
    { label: 'About', url: '/about' },
    { label: 'Contact', url: '/contact' }
  ],
  glass: {
    enabled: false
  },
  variant: 'default',
  style: 'clear',
  theme: 'adaptive',
  fixed: false,
  padding: 'spacious',
  typography: {
    font: 'modern',
    size: 'small',
    weight: 'light',
    letterSpacing: 'wider'
  }
};

/**
 * Fullscreen navigation header
 */
export const fullscreenNavHeader: HeaderTransparentProps = {
  logo: {
    text: 'FULLSCREEN',
    colorMode: 'light'
  },
  navigation: [
    { label: 'Experience', url: '/experience' },
    { label: 'Discover', url: '/discover' },
    { label: 'Create', url: '/create' },
    { label: 'Connect', url: '/connect' }
  ],
  cta: {
    text: 'Enter',
    url: '/enter',
    style: 'glass',
    blur: true
  },
  glass: {
    enabled: true,
    blur: 'ultra',
    opacity: 0.03
  },
  variant: 'fullscreen',
  style: 'frosted',
  theme: 'light',
  mobileMenu: {
    style: 'fullscreen',
    glass: true,
    blur: true
  }
};

/**
 * Architecture firm header
 */
export const architectureHeader: HeaderTransparentProps = {
  logo: {
    text: 'ARCHSTUDIO',
    colorMode: 'light'
  },
  navigation: [
    { label: 'Projects', url: '/projects' },
    { label: 'Studio', url: '/studio' },
    { label: 'Process', url: '/process' },
    { label: 'News', url: '/news' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'View Portfolio',
    url: '/portfolio',
    style: 'outline'
  },
  glass: {
    enabled: true,
    blur: 'light',
    opacity: 0.05,
    border: true,
    borderColor: 'rgba(255, 255, 255, 0.15)'
  },
  variant: 'default',
  style: 'crystal',
  theme: 'light',
  typography: {
    font: 'modern',
    letterSpacing: 'wider',
    weight: 'light'
  }
};

/**
 * Luxury brand header
 */
export const luxuryBrandHeader: HeaderTransparentProps = {
  logo: {
    text: 'LUXE',
    subtitle: 'Haute Couture',
    colorMode: 'light'
  },
  navigation: [
    { 
      label: 'Collections', 
      url: '/collections',
      submenu: [
        { label: 'Spring/Summer', url: '/ss24' },
        { label: 'Fall/Winter', url: '/fw24' },
        { label: 'Haute Couture', url: '/couture' },
        { label: 'Ready to Wear', url: '/rtw' }
      ]
    },
    { label: 'Boutiques', url: '/boutiques' },
    { label: 'Heritage', url: '/heritage' },
    { label: 'Events', url: '/events' }
  ],
  cta: {
    text: 'Book Appointment',
    url: '/appointment',
    style: 'glass'
  },
  glass: {
    enabled: true,
    blur: 'medium',
    opacity: 0.08,
    border: true,
    tint: 'rgba(255, 215, 0, 0.05)'
  },
  variant: 'default',
  style: 'frosted',
  theme: 'light',
  typography: {
    font: 'elegant',
    letterSpacing: 'wider',
    weight: 'light'
  },
  social: {
    enabled: true,
    links: [
      { platform: 'Instagram', url: '#' },
      { platform: 'Pinterest', url: '#' }
    ],
    position: 'right'
  }
};

/**
 * Tech startup header
 */
export const techStartupHeader: HeaderTransparentProps = {
  logo: {
    text: 'TechVision',
    icon: '🚀',
    colorMode: 'auto'
  },
  navigation: [
    { label: 'Product', url: '/product' },
    { label: 'Solutions', url: '/solutions' },
    { label: 'Pricing', url: '/pricing' },
    { label: 'Docs', url: '/docs' },
    { label: 'Blog', url: '/blog' }
  ],
  cta: {
    text: 'Get Started',
    url: '/signup',
    style: 'gradient'
  },
  glass: {
    enabled: true,
    blur: 'medium',
    opacity: 0.12,
    border: true
  },
  scroll: {
    changeOnScroll: true,
    backgroundOnScroll: 'bg-gray-900/95',
    blurOnScroll: true
  },
  variant: 'default',
  style: 'glass',
  theme: 'dark',
  background: {
    type: 'mesh',
    mesh: true
  },
  actions: {
    search: {
      enabled: true,
      glass: true
    }
  }
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerTransparentAIUsageExamples = {
  hero: {
    context: 'Hero section website',
    aiPrompt: 'Create a transparent header with glassmorphism for hero section',
    expectedContent: 'glass effect, blur backdrop, light text, scroll changes',
    businessValue: 'modern appeal, content focus, visual hierarchy'
  },
  
  portfolio: {
    context: 'Photography portfolio',
    aiPrompt: 'Design a crystal clear header for photography site',
    expectedContent: 'minimal blur, adaptive colors, social links, clean design',
    businessValue: 'content showcase, professional look, image focus'
  },
  
  video: {
    context: 'Video background site',
    aiPrompt: 'Build a transparent header for video background',
    expectedContent: 'heavy blur, overlay, high contrast, minimal elements',
    businessValue: 'video visibility, text readability, immersive experience'
  },
  
  saas: {
    context: 'Modern SaaS platform',
    aiPrompt: 'Create a glass header with search for SaaS',
    expectedContent: 'medium blur, search bar, theme toggle, clean CTAs',
    businessValue: 'professional look, functionality, modern UI'
  },
  
  creative: {
    context: 'Creative agency',
    aiPrompt: 'Design a frosted glass header with effects',
    expectedContent: 'heavy blur, gradient tint, glow effects, magnetic buttons',
    businessValue: 'creative expression, memorable design, brand personality'
  }
};

/**
 * Performance metrics for transparent headers
 */
export const headerTransparentPerformanceMetrics = {
  loadTime: '< 100ms initial render',
  blurPerformance: 'GPU accelerated',
  scrollFPS: '60fps maintained',
  mobileOptimization: 'Reduced blur on low-end',
  fallbackSupport: 'No-blur fallback',
  browserSupport: 'Chrome 76+, Safari 14+, Firefox 103+',
  memoryUsage: 'Compositor optimization',
  accessibility: 'WCAG AA compliant',
  contrastRatio: '4.5:1 minimum',
  adaptivePerformance: 'Dynamic blur reduction'
};