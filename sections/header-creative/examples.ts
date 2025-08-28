/**
 * @fileoverview Header Creative component examples
 * Comprehensive examples showcasing different creative header configurations
 */

import { HeaderCreativeProps } from './types';

/**
 * Default creative agency header
 */
export const creativeAgencyHeader: HeaderCreativeProps = {
  logo: {
    text: 'Studio',
    icon: '🎨',
    type: 'animated',
    url: '/',
    animation: 'morph',
    colorMode: 'gradient'
  },
  navigation: [
    { 
      label: 'Portfolio', 
      url: '/portfolio', 
      emoji: '🖼️',
      hoverEffect: 'scale',
      active: true
    },
    { 
      label: 'Services', 
      url: '/services', 
      emoji: '💡',
      hoverEffect: 'rotate'
    },
    { 
      label: 'About', 
      url: '/about', 
      emoji: '✨',
      hoverEffect: 'shake'
    },
    { 
      label: 'Team', 
      url: '/team', 
      emoji: '👥',
      hoverEffect: 'underline'
    },
    { 
      label: 'Contact', 
      url: '/contact', 
      emoji: '📧',
      hoverEffect: 'background',
      badge: { text: 'Hire Us', color: 'gradient', animated: true }
    }
  ],
  cta: {
    text: 'Start a Project',
    url: '/contact',
    style: 'gradient',
    animation: 'glow',
    icon: '🚀',
    particles: true
  },
  animations: {
    enabled: true,
    background: 'blob',
    text: 'fade',
    hover: 'magnetic',
    scroll: 'parallax',
    cursor: 'trail'
  },
  colors: {
    gradient: {
      from: '#667EEA',
      via: '#764BA2',
      to: '#F093FB',
      angle: 135
    },
    animated: true
  },
  funElements: {
    emojiRain: true,
    confetti: true,
    mood: 'creative',
    quotes: ['Design is thinking made visual']
  },
  variant: 'playful',
  style: 'vibrant',
  theme: 'colorful',
  blurBackground: true,
  social: [
    { platform: 'Instagram', url: '#', icon: '📷', color: 'pink' },
    { platform: 'Behance', url: '#', icon: '🎨', color: 'blue' }
  ],
  darkModeToggle: true
};

/**
 * Neon cyberpunk header
 */
export const neonCyberpunkHeader: HeaderCreativeProps = {
  logo: {
    text: 'NEON',
    type: 'text',
    url: '/',
    animation: 'glitch',
    colorMode: 'solid'
  },
  navigation: [
    { label: 'GAMES', url: '/games', hoverEffect: 'scale' },
    { label: 'ARCADE', url: '/arcade', hoverEffect: 'rotate' },
    { label: 'EVENTS', url: '/events', hoverEffect: 'shake' },
    { label: 'SHOP', url: '/shop', badge: { text: 'HOT', color: 'red', animated: true } }
  ],
  cta: {
    text: 'PLAY NOW',
    url: '/play',
    style: 'neon',
    animation: 'pulse',
    icon: '⚡'
  },
  animations: {
    enabled: true,
    background: 'particles',
    text: 'glitch',
    hover: 'elastic',
    cursor: 'glow'
  },
  variant: 'experimental',
  style: 'neon',
  theme: 'dark',
  transparent: true,
  typography: {
    font: 'bold',
    size: 'large',
    weight: 'black',
    transform: 'uppercase'
  },
  mobileMenu: {
    style: 'creative',
    animation: 'fade'
  }
};

/**
 * Pastel design studio header
 */
export const pastelStudioHeader: HeaderCreativeProps = {
  logo: {
    text: 'Pastel',
    icon: '🌸',
    type: 'icon',
    url: '/',
    animation: 'bounce',
    colorMode: 'solid'
  },
  navigation: [
    { label: 'Projects', url: '/projects', emoji: '🎨', color: '#FFB6C1' },
    { label: 'Studio', url: '/studio', emoji: '🏠', color: '#DDA0DD' },
    { label: 'Blog', url: '/blog', emoji: '📝', color: '#98D8C8' },
    { label: 'Shop', url: '/shop', emoji: '🛍️', color: '#F7DC6F' }
  ],
  cta: {
    text: 'Get in Touch',
    url: '/contact',
    style: 'glass',
    icon: '💌'
  },
  animations: {
    enabled: true,
    background: 'waves',
    text: 'fade',
    hover: 'liquid'
  },
  colors: {
    gradient: {
      from: '#FFB6C1',
      to: '#DDA0DD'
    }
  },
  funElements: {
    emojiRain: false,
    confetti: true,
    mood: 'chill'
  },
  variant: 'artistic',
  style: 'pastel',
  theme: 'light',
  padding: 'loose',
  typography: {
    font: 'playful',
    size: 'medium',
    weight: 'normal'
  }
};

/**
 * Minimalist creative header
 */
export const minimalistCreativeHeader: HeaderCreativeProps = {
  logo: {
    text: 'minimal',
    type: 'text',
    url: '/',
    colorMode: 'solid'
  },
  navigation: [
    { label: 'work', url: '/work', hoverEffect: 'underline' },
    { label: 'about', url: '/about', hoverEffect: 'underline' },
    { label: 'contact', url: '/contact', hoverEffect: 'underline' }
  ],
  animations: {
    enabled: true,
    text: 'typewriter',
    hover: 'magnetic'
  },
  variant: 'minimalist',
  style: 'monochrome',
  theme: 'light',
  showBorder: false,
  typography: {
    font: 'modern',
    size: 'small',
    weight: 'light',
    transform: 'lowercase'
  },
  mobileMenu: {
    style: 'slide',
    animation: 'slide'
  }
};

/**
 * Art gallery header
 */
export const artGalleryHeader: HeaderCreativeProps = {
  logo: {
    text: 'GALLERY',
    type: 'text',
    url: '/',
    animation: 'pulse',
    colorMode: 'gradient'
  },
  navigation: [
    { label: 'Exhibitions', url: '/exhibitions', emoji: '🖼️' },
    { label: 'Artists', url: '/artists', emoji: '👨‍🎨' },
    { label: 'Collections', url: '/collections', emoji: '🎭' },
    { label: 'Events', url: '/events', emoji: '🎪' },
    { label: 'Visit', url: '/visit', emoji: '🎟️' }
  ],
  cta: {
    text: 'Book Tickets',
    url: '/tickets',
    style: 'solid',
    icon: '🎫'
  },
  animations: {
    enabled: true,
    background: 'gradient',
    text: 'fade',
    scroll: 'fade'
  },
  colors: {
    gradient: {
      from: '#FF6B6B',
      via: '#4ECDC4',
      to: '#45B7D1'
    },
    animated: true
  },
  variant: 'artistic',
  style: 'gradient',
  theme: 'light',
  typography: {
    font: 'artistic',
    size: 'medium',
    weight: 'normal',
    transform: 'uppercase'
  },
  languages: {
    current: 'en',
    options: [
      { code: 'en', label: 'EN' },
      { code: 'fr', label: 'FR' },
      { code: 'es', label: 'ES' }
    ]
  }
};

/**
 * Digital agency header with particles
 */
export const digitalAgencyHeader: HeaderCreativeProps = {
  logo: {
    text: 'DIGITAL',
    icon: '💻',
    type: 'animated',
    url: '/',
    animation: 'morph',
    colorMode: 'rainbow'
  },
  navigation: [
    { 
      label: 'Work', 
      url: '/work', 
      emoji: '💼',
      badge: { text: '23', color: 'purple' }
    },
    { label: 'Services', url: '/services', emoji: '⚙️' },
    { label: 'About', url: '/about', emoji: '🌟' },
    { label: 'Blog', url: '/blog', emoji: '📝' },
    { label: 'Contact', url: '/contact', emoji: '📬' }
  ],
  cta: {
    text: 'Get Quote',
    url: '/quote',
    style: 'gradient',
    animation: 'bounce',
    particles: true
  },
  animations: {
    enabled: true,
    background: 'particles',
    text: 'scramble',
    hover: 'elastic',
    scroll: 'parallax'
  },
  funElements: {
    emojiRain: false,
    confetti: true,
    soundEffects: true,
    mood: 'energetic'
  },
  variant: 'default',
  style: 'vibrant',
  theme: 'dynamic',
  fixed: true,
  blurBackground: true,
  mobileMenu: {
    style: 'circular',
    animation: 'scale'
  },
  darkModeToggle: true,
  soundToggle: true
};

/**
 * Fashion brand creative header
 */
export const fashionBrandHeader: HeaderCreativeProps = {
  logo: {
    text: 'VOGUE',
    type: 'morphing',
    url: '/',
    colorMode: 'gradient'
  },
  navigation: [
    { label: 'COLLECTIONS', url: '/collections' },
    { label: 'RUNWAY', url: '/runway' },
    { label: 'CAMPAIGN', url: '/campaign' },
    { label: 'EDITORIAL', url: '/editorial' }
  ],
  cta: {
    text: 'SHOP NOW',
    url: '/shop',
    style: 'outline',
    animation: 'pulse'
  },
  animations: {
    enabled: true,
    background: 'waves',
    text: 'slide',
    hover: 'liquid'
  },
  colors: {
    gradient: {
      from: '#000000',
      to: '#434343'
    }
  },
  variant: 'artistic',
  style: 'monochrome',
  theme: 'light',
  typography: {
    font: 'bold',
    size: 'small',
    weight: 'black',
    transform: 'uppercase'
  },
  social: [
    { platform: 'Instagram', url: '#', icon: '📷' },
    { platform: 'Pinterest', url: '#', icon: '📌' }
  ]
};

/**
 * Music festival header
 */
export const musicFestivalHeader: HeaderCreativeProps = {
  logo: {
    text: 'BEATS',
    icon: '🎵',
    type: 'icon',
    url: '/',
    animation: 'bounce',
    colorMode: 'rainbow'
  },
  navigation: [
    { label: 'LINEUP', url: '/lineup', emoji: '🎤', hoverEffect: 'shake' },
    { label: 'TICKETS', url: '/tickets', emoji: '🎫', badge: { text: 'SELLING FAST', color: 'red', animated: true } },
    { label: 'SCHEDULE', url: '/schedule', emoji: '📅', hoverEffect: 'rotate' },
    { label: 'INFO', url: '/info', emoji: 'ℹ️', hoverEffect: 'scale' }
  ],
  cta: {
    text: 'GET TICKETS',
    url: '/tickets',
    style: 'neon',
    animation: 'shake',
    icon: '🎉'
  },
  animations: {
    enabled: true,
    background: 'geometric',
    text: 'glitch',
    hover: 'elastic',
    cursor: 'trail'
  },
  colors: {
    gradient: {
      from: '#FF0080',
      via: '#FF8C00',
      to: '#40E0D0'
    },
    animated: true
  },
  funElements: {
    emojiRain: true,
    confetti: true,
    soundEffects: true,
    mood: 'party',
    easterEggs: ['🎉', '🎊', '🎈', '🎆']
  },
  variant: 'playful',
  style: 'neon',
  theme: 'dark',
  mobileMenu: {
    style: 'fullscreen',
    animation: 'scale'
  }
};

/**
 * Photography portfolio header
 */
export const photographyHeader: HeaderCreativeProps = {
  logo: {
    text: 'LENS',
    icon: '📸',
    type: 'icon',
    url: '/',
    animation: 'pulse'
  },
  navigation: [
    { label: 'Portfolio', url: '/portfolio', emoji: '🖼️' },
    { label: 'About', url: '/about', emoji: '👤' },
    { label: 'Services', url: '/services', emoji: '📷' },
    { label: 'Blog', url: '/blog', emoji: '✍️' },
    { label: 'Contact', url: '/contact', emoji: '📧' }
  ],
  cta: {
    text: 'Book Session',
    url: '/booking',
    style: 'glass',
    icon: '📅'
  },
  animations: {
    enabled: true,
    background: 'gradient',
    text: 'fade',
    hover: 'magnetic',
    scroll: 'fade'
  },
  colors: {
    gradient: {
      from: '#2C3E50',
      to: '#3498DB'
    }
  },
  variant: 'minimalist',
  style: 'gradient',
  theme: 'light',
  transparent: true,
  typography: {
    font: 'modern',
    size: 'small',
    weight: 'normal'
  }
};

/**
 * Startup creative header
 */
export const startupCreativeHeader: HeaderCreativeProps = {
  logo: {
    text: 'Launch',
    icon: '🚀',
    type: 'animated',
    url: '/',
    animation: 'rotate',
    colorMode: 'gradient'
  },
  navigation: [
    { label: 'Product', url: '/product', emoji: '📱' },
    { label: 'Features', url: '/features', emoji: '✨' },
    { label: 'Pricing', url: '/pricing', emoji: '💰' },
    { label: 'Team', url: '/team', emoji: '👥' },
    { label: 'Blog', url: '/blog', emoji: '📰', badge: { text: 'NEW POST', color: 'gradient', animated: true } }
  ],
  cta: {
    text: 'Get Early Access',
    url: '/early-access',
    style: 'gradient',
    animation: 'glow',
    icon: '⚡',
    particles: true
  },
  animations: {
    enabled: true,
    background: 'blob',
    text: 'typewriter',
    hover: 'magnetic',
    scroll: 'parallax'
  },
  colors: {
    gradient: {
      from: '#667EEA',
      to: '#764BA2'
    },
    animated: true
  },
  funElements: {
    confetti: true,
    mood: 'energetic',
    quotes: ['Launch your dreams', 'Build the future', 'Innovate daily']
  },
  variant: 'experimental',
  style: 'vibrant',
  theme: 'light',
  fixed: true,
  darkModeToggle: true,
  social: [
    { platform: 'Twitter', url: '#', icon: '🐦', color: 'blue' },
    { platform: 'LinkedIn', url: '#', icon: '💼', color: 'blue' },
    { platform: 'GitHub', url: '#', icon: '🐙', color: 'gray' }
  ]
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerCreativeAIUsageExamples = {
  agency: {
    context: 'Creative agency website',
    aiPrompt: 'Create a vibrant header with animations for creative agency',
    expectedContent: 'animated logo, gradient navigation, particle effects, playful CTAs',
    businessValue: 'brand personality, memorable experience, creative showcase'
  },
  
  studio: {
    context: 'Design studio portfolio',
    aiPrompt: 'Design an artistic header with mood indicators',
    expectedContent: 'artistic typography, color animations, mood elements, creative menu',
    businessValue: 'design excellence, creative expression, portfolio highlight'
  },
  
  gallery: {
    context: 'Art gallery website',
    aiPrompt: 'Build a sophisticated header with gradient effects',
    expectedContent: 'elegant navigation, exhibition menu, ticket booking, multilingual',
    businessValue: 'cultural appeal, visitor engagement, ticket sales'
  },
  
  festival: {
    context: 'Music festival site',
    aiPrompt: 'Create a party-mode header with neon effects',
    expectedContent: 'neon style, animated tickets, lineup navigation, confetti',
    businessValue: 'excitement building, ticket urgency, festival vibe'
  },
  
  startup: {
    context: 'Innovative startup',
    aiPrompt: 'Design a modern header with particle background',
    expectedContent: 'animated logo, gradient CTA, feature nav, early access',
    businessValue: 'innovation showcase, conversion focus, modern appeal'
  }
};

/**
 * Performance metrics for creative headers
 */
export const headerCreativePerformanceMetrics = {
  loadTime: '< 200ms initial render',
  animationFPS: '60fps consistent',
  gpuUsage: 'Hardware accelerated',
  mobilePerformance: 'Optimized for touch',
  batteryImpact: 'Low with reduced motion',
  accessibility: 'WCAG AAA with motion controls',
  browserSupport: 'Modern browsers with fallbacks',
  assetSize: '< 50KB excluding fonts',
  interactionLatency: '< 16ms response'
};