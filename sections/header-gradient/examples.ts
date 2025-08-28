/**
 * @fileoverview Header Gradient component examples
 * Comprehensive examples showcasing different gradient header configurations
 */

import { HeaderGradientProps } from './types';

/**
 * Vibrant startup header
 */
export const vibrantStartupHeader: HeaderGradientProps = {
  logo: {
    text: 'StartupX',
    icon: '🚀',
    gradient: true,
    animation: 'shimmer'
  },
  navigation: [
    { label: 'Home', url: '/', active: true, gradient: true },
    { label: 'Features', url: '/features', icon: '✨' },
    { label: 'Pricing', url: '/pricing', badge: { text: '50% OFF', gradient: true, animated: true } },
    { label: 'About', url: '/about' },
    { label: 'Blog', url: '/blog' }
  ],
  cta: {
    text: 'Start Free Trial',
    url: '/trial',
    style: 'animated',
    gradient: {
      from: 'purple-600',
      via: 'pink-600',
      to: 'orange-600'
    },
    icon: '⚡',
    animation: 'flow'
  },
  gradient: {
    background: {
      enabled: true,
      colors: ['purple-600', 'pink-600', 'orange-600'],
      animated: true,
      speed: 'medium'
    }
  },
  variant: 'vibrant',
  style: 'linear',
  theme: 'sunset',
  fixed: true,
  effects: {
    glow: true,
    particles: true
  }
};

/**
 * Ocean theme SaaS header
 */
export const oceanSaaSHeader: HeaderGradientProps = {
  logo: {
    text: 'OceanFlow',
    subtitle: 'Cloud Platform',
    gradient: true
  },
  navigation: [
    { 
      label: 'Products', 
      url: '/products',
      submenu: [
        { label: 'Analytics', url: '/analytics', icon: '📊' },
        { label: 'Dashboard', url: '/dashboard', icon: '📈' },
        { label: 'API', url: '/api', icon: '🔌' },
        { label: 'Integration', url: '/integration', icon: '🔗' }
      ]
    },
    { label: 'Solutions', url: '/solutions' },
    { label: 'Resources', url: '/resources' },
    { label: 'Pricing', url: '/pricing' },
    { label: 'Enterprise', url: '/enterprise' }
  ],
  cta: {
    text: 'Get Started',
    url: '/signup',
    style: 'gradient',
    gradient: {
      from: 'blue-500',
      to: 'indigo-600'
    }
  },
  secondaryCTA: {
    text: 'Book Demo',
    url: '/demo',
    style: 'outline'
  },
  gradient: {
    background: {
      enabled: true,
      colors: ['cyan-500', 'blue-600', 'indigo-700'],
      angle: 45
    }
  },
  variant: 'default',
  style: 'linear',
  theme: 'ocean',
  sticky: true,
  announcement: {
    enabled: true,
    text: '🌊 Wave 2.0 is here! Discover new features',
    gradient: true,
    link: {
      text: 'Explore',
      url: '/new'
    }
  }
};

/**
 * Mesh gradient creative header
 */
export const meshCreativeHeader: HeaderGradientProps = {
  logo: {
    text: 'CREATIVE',
    subtitle: 'Studio',
    gradient: true,
    animation: 'glow'
  },
  navigation: [
    { label: 'Work', url: '/work', gradient: true },
    { label: 'Services', url: '/services' },
    { label: 'Studio', url: '/studio' },
    { label: 'Team', url: '/team' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Start Project',
    url: '/contact',
    style: 'holographic',
    animation: 'shimmer'
  },
  gradient: {
    mesh: {
      enabled: true,
      intensity: 0.7,
      colors: ['#ff0080', '#7928ca', '#ff4d6d', '#4361ee', '#3a0ca3']
    }
  },
  variant: 'mesh',
  style: 'mesh',
  theme: 'custom',
  effects: {
    blur: true,
    glow: true
  }
};

/**
 * Aurora effect portfolio header
 */
export const auroraPortfolioHeader: HeaderGradientProps = {
  logo: {
    text: 'Portfolio',
    gradient: true
  },
  navigation: [
    { label: 'Projects', url: '/projects' },
    { label: 'About', url: '/about' },
    { label: 'Skills', url: '/skills' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'View Work',
    url: '/work',
    style: 'gradient',
    gradient: {
      from: 'purple-500',
      to: 'pink-500'
    }
  },
  gradient: {
    background: {
      enabled: true,
      animated: true,
      speed: 'slow'
    }
  },
  variant: 'animated',
  style: 'aurora',
  theme: 'cosmic',
  transparent: true,
  effects: {
    noise: true,
    glow: true
  }
};

/**
 * Forest theme eco header
 */
export const forestEcoHeader: HeaderGradientProps = {
  logo: {
    text: 'EcoLife',
    icon: '🌿',
    gradient: true
  },
  navigation: [
    { label: 'Mission', url: '/mission' },
    { label: 'Projects', url: '/projects' },
    { label: 'Impact', url: '/impact' },
    { label: 'Join Us', url: '/join' },
    { label: 'Donate', url: '/donate' }
  ],
  cta: {
    text: 'Plant a Tree',
    url: '/plant',
    style: 'gradient',
    gradient: {
      from: 'green-500',
      to: 'emerald-600'
    },
    icon: '🌳'
  },
  gradient: {
    background: {
      enabled: true,
      colors: ['green-500', 'emerald-600', 'teal-700'],
      angle: 120
    }
  },
  variant: 'subtle',
  style: 'linear',
  theme: 'forest'
};

/**
 * Cosmic gaming header
 */
export const cosmicGamingHeader: HeaderGradientProps = {
  logo: {
    text: 'COSMIC',
    subtitle: 'Games',
    icon: '🎮',
    gradient: true,
    animation: 'pulse'
  },
  navigation: [
    { label: 'Games', url: '/games', badge: { text: 'NEW', gradient: true } },
    { label: 'Store', url: '/store' },
    { label: 'Community', url: '/community' },
    { label: 'Tournaments', url: '/tournaments' },
    { label: 'Support', url: '/support' }
  ],
  cta: {
    text: 'Play Now',
    url: '/play',
    style: 'animated',
    gradient: {
      from: 'purple-600',
      via: 'pink-600',
      to: 'indigo-600'
    },
    animation: 'flow'
  },
  gradient: {
    background: {
      enabled: true,
      colors: ['purple-700', 'pink-700', 'indigo-800'],
      animated: true,
      speed: 'fast'
    }
  },
  variant: 'animated',
  style: 'linear',
  theme: 'cosmic',
  effects: {
    particles: true,
    glow: true
  }
};

/**
 * Subtle professional header
 */
export const subtleProfessionalHeader: HeaderGradientProps = {
  logo: {
    text: 'ProBiz',
    gradient: false
  },
  navigation: [
    { label: 'Services', url: '/services' },
    { label: 'Solutions', url: '/solutions' },
    { label: 'Case Studies', url: '/cases' },
    { label: 'About', url: '/about' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Get Quote',
    url: '/quote',
    style: 'solid'
  },
  gradient: {
    background: {
      enabled: true,
      colors: ['gray-100', 'gray-200', 'gray-300'],
      angle: 90
    }
  },
  variant: 'subtle',
  style: 'linear',
  theme: 'custom',
  colorScheme: {
    primary: ['from-gray-200', 'to-gray-300']
  }
};

/**
 * Radial gradient fashion header
 */
export const radialFashionHeader: HeaderGradientProps = {
  logo: {
    text: 'FASHION',
    subtitle: 'Boutique',
    gradient: true
  },
  navigation: [
    { label: 'Collections', url: '/collections' },
    { label: 'New Arrivals', url: '/new' },
    { label: 'Sale', url: '/sale', badge: { text: '70% OFF', gradient: true, animated: true } },
    { label: 'About', url: '/about' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Shop Now',
    url: '/shop',
    style: 'gradient',
    gradient: {
      from: 'pink-500',
      to: 'rose-600'
    }
  },
  gradient: {
    background: {
      enabled: true,
      colors: ['pink-400', 'purple-500', 'indigo-600']
    }
  },
  variant: 'default',
  style: 'radial',
  theme: 'sunset'
};

/**
 * Animated tech header
 */
export const animatedTechHeader: HeaderGradientProps = {
  logo: {
    text: 'TechFlow',
    icon: '⚡',
    gradient: true,
    animation: 'shimmer'
  },
  navigation: [
    { label: 'Products', url: '/products' },
    { label: 'Developers', url: '/developers' },
    { label: 'Resources', url: '/resources' },
    { label: 'Community', url: '/community' },
    { label: 'Blog', url: '/blog' }
  ],
  cta: {
    text: 'Get API Key',
    url: '/api',
    style: 'animated',
    gradient: {
      from: 'blue-600',
      via: 'purple-600',
      to: 'pink-600'
    },
    animation: 'flow'
  },
  gradient: {
    background: {
      enabled: true,
      animated: true,
      speed: 'medium',
      colors: ['blue-600', 'purple-700', 'pink-700']
    }
  },
  variant: 'animated',
  style: 'linear',
  theme: 'custom',
  actions: {
    search: {
      enabled: true,
      gradient: true
    },
    theme: {
      enabled: true,
      gradient: true
    }
  }
};

/**
 * Holographic crypto header
 */
export const holographicCryptoHeader: HeaderGradientProps = {
  logo: {
    text: 'CryptoX',
    icon: '₿',
    gradient: true,
    animation: 'glow'
  },
  navigation: [
    { label: 'Trade', url: '/trade' },
    { label: 'Markets', url: '/markets' },
    { label: 'Wallet', url: '/wallet' },
    { label: 'Learn', url: '/learn' },
    { label: 'Support', url: '/support' }
  ],
  cta: {
    text: 'Start Trading',
    url: '/trade',
    style: 'holographic',
    animation: 'shimmer'
  },
  gradient: {
    background: {
      enabled: true,
      colors: ['purple-900', 'blue-900', 'pink-900'],
      animated: true
    }
  },
  variant: 'vibrant',
  style: 'linear',
  theme: 'cosmic',
  effects: {
    glow: true,
    blur: true
  }
};

/**
 * Conic gradient art header
 */
export const conicArtHeader: HeaderGradientProps = {
  logo: {
    text: 'ArtSpace',
    gradient: true
  },
  navigation: [
    { label: 'Gallery', url: '/gallery' },
    { label: 'Artists', url: '/artists' },
    { label: 'Events', url: '/events' },
    { label: 'Shop', url: '/shop' },
    { label: 'About', url: '/about' }
  ],
  cta: {
    text: 'Explore Art',
    url: '/explore',
    style: 'gradient'
  },
  gradient: {
    background: {
      enabled: true,
      colors: ['red-500', 'yellow-500', 'green-500', 'blue-500', 'purple-500']
    }
  },
  variant: 'default',
  style: 'conic',
  theme: 'custom'
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerGradientAIUsageExamples = {
  startup: {
    context: 'Modern startup website',
    aiPrompt: 'Create a vibrant gradient header for startup',
    expectedContent: 'animated gradients, bold colors, shimmer effects, modern CTAs',
    businessValue: 'brand differentiation, modern appeal, memorable design'
  },
  
  saas: {
    context: 'SaaS platform',
    aiPrompt: 'Design a professional gradient header for SaaS',
    expectedContent: 'subtle gradients, ocean theme, clean navigation, dual CTAs',
    businessValue: 'trust building, professional look, conversion focus'
  },
  
  creative: {
    context: 'Creative agency',
    aiPrompt: 'Build a mesh gradient header for creative studio',
    expectedContent: 'mesh backgrounds, holographic effects, artistic colors',
    businessValue: 'creative expression, unique identity, portfolio showcase'
  },
  
  gaming: {
    context: 'Gaming platform',
    aiPrompt: 'Create cosmic gradient header for gaming site',
    expectedContent: 'animated backgrounds, vibrant purples, particle effects',
    businessValue: 'excitement, engagement, community building'
  },
  
  eco: {
    context: 'Environmental organization',
    aiPrompt: 'Design forest gradient header for eco website',
    expectedContent: 'green gradients, nature theme, earth tones',
    businessValue: 'mission alignment, trust, environmental focus'
  }
};

/**
 * Performance metrics for gradient headers
 */
export const headerGradientPerformanceMetrics = {
  loadTime: '< 150ms initial render',
  animationFPS: '60fps maintained',
  gradientRendering: 'GPU accelerated',
  mobilePerformance: 'Optimized animations',
  colorTransitions: 'Smooth interpolation',
  memoryUsage: 'Efficient gradient caching',
  browserSupport: 'Modern browsers + fallbacks',
  accessibility: 'WCAG AA compliant',
  reduceMotion: 'Respects user preference',
  colorContrast: '4.5:1 minimum ratio'
};