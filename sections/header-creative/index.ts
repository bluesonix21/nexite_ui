/**
 * @component Header Creative Section
 * @description Dynamic creative header with animations, gradients, and playful interactions for creative agencies
 * @category sections
 * @usage creative-agency, design-studio, art-gallery, portfolio, startup, creative-business, digital-agency
 * @style vibrant, neon, pastel, monochrome, gradient, colorful, playful, artistic
 * @responsive mobile-first design, creative mobile menu, touch animations, responsive effects
 * @dependencies tailwindcss, animations-library, gradient-system, creative-effects, particle-system
 * @keywords header, creative, agency, design, artistic, animated, gradient, playful, dynamic, colorful
 * @difficulty intermediate
 * @performance optimized, gpu-accelerated, smooth-animations, mobile-optimized, lazy-effects
 * @accessibility AAA compliant, keyboard-navigation, reduced-motion-support, focus-management
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

/**
 * @fileoverview Header Creative section component
 * Dynamic creative header with animations and playful interactions
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerCreativeTemplate } from './template';
import { 
  HeaderCreativeProps, 
  HeaderCreativeVariant, 
  HeaderCreativeStyle, 
  HeaderCreativeTheme 
} from './types';

/**
 * Header Creative section component for creative agencies and design studios
 * 
 * Features:
 * - Dynamic animations and effects
 * - Gradient and color animations
 * - Playful hover interactions
 * - Creative typography options
 * - Particle and wave backgrounds
 * - Emoji rain and confetti effects
 * - Sound effects support
 * - Dark mode toggle
 * - Creative mobile menu styles
 * - Multiple layout variants (default, playful, artistic, experimental, minimalist)
 * - Multiple style variants (vibrant, neon, pastel, monochrome, gradient)
 * - Custom cursor effects
 * - Magnetic hover effects
 * - Morphing logo animations
 * - Glitch text effects
 * - Parallax scroll effects
 * - Interactive easter eggs
 * - Mood indicators
 * - Social media integration
 * - Multi-language support
 * - Performance optimized with GPU acceleration
 * - Accessibility compliant with reduced motion support
 */
export const headerCreativeComponent: NexiteComponent<HeaderCreativeProps> = {
  id: 'nx-sections-header-creative',
  label: 'Header – Creative',
  icon: 'header',
  version: '1.0.0',
  category: 'sections',
  description: 'Dynamic creative header with animations, gradients, and playful interactions for creative agencies and artistic portfolios',
  
  template: headerCreativeTemplate,
  
  // Default props
  defaultProps: {
    logo: {
      text: 'Creative',
      icon: '🎨',
      type: 'animated',
      url: '/',
      animation: 'pulse',
      colorMode: 'gradient'
    },
    navigation: [
      { 
        label: 'Work', 
        url: '/work', 
        emoji: '💼',
        hoverEffect: 'scale',
        badge: { text: 'NEW', color: 'gradient', animated: true }
      },
      { 
        label: 'About', 
        url: '/about', 
        emoji: '✨',
        hoverEffect: 'rotate'
      },
      { 
        label: 'Services', 
        url: '/services', 
        emoji: '🚀',
        hoverEffect: 'shake'
      },
      { 
        label: 'Studio', 
        url: '/studio', 
        emoji: '🎭',
        hoverEffect: 'underline'
      },
      { 
        label: 'Contact', 
        url: '/contact', 
        emoji: '💬',
        hoverEffect: 'background'
      }
    ],
    cta: {
      text: "Let's Create",
      url: '/contact',
      style: 'gradient',
      animation: 'pulse',
      icon: '✨',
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
        from: '#8B5CF6',
        via: '#EC4899',
        to: '#10B981',
        angle: 135
      },
      animated: true,
      darkMode: false
    },
    funElements: {
      emojiRain: true,
      confetti: true,
      soundEffects: false,
      mood: 'creative',
      quotes: [
        'Think outside the box',
        'Create something amazing',
        'Design is intelligence made visible',
        'Creativity is contagious'
      ]
    },
    variant: 'playful',
    style: 'vibrant',
    theme: 'colorful',
    fixed: false,
    transparent: false,
    blurBackground: true,
    showBorder: false,
    containerWidth: '7xl',
    padding: 'normal',
    typography: {
      font: 'modern',
      size: 'medium',
      weight: 'bold',
      transform: 'none'
    },
    mobileMenu: {
      style: 'fullscreen',
      animation: 'scale'
    },
    social: [
      { platform: 'Instagram', url: 'https://instagram.com', icon: '📷', color: 'pink' },
      { platform: 'Dribbble', url: 'https://dribbble.com', icon: '🏀', color: 'pink' },
      { platform: 'Behance', url: 'https://behance.net', icon: '🎨', color: 'blue' }
    ],
    darkModeToggle: true,
    soundToggle: false,
    analytics: {
      trackInteractions: true,
      trackAnimations: true
    }
  } as Partial<HeaderCreativeProps>,
  
  // Technical properties
  difficulty: 'intermediate',
  performance: 'optimized',
  accessibility: 'AAA',
  browserSupport: 'modern',
  
  // Available variants
  variants: {
    layout: [
      'default',
      'playful',
      'artistic',
      'experimental',
      'minimalist'
    ] as HeaderCreativeVariant[],
    
    style: [
      'vibrant',
      'neon',
      'pastel',
      'monochrome',
      'gradient'
    ] as HeaderCreativeStyle[],
    
    theme: [
      'light',
      'dark',
      'colorful',
      'dynamic',
      'custom'
    ] as HeaderCreativeTheme[]
  },
  
  // AI metadata focused on creative characteristics
  ai: {
    description: 'Dynamic creative header with animations, gradients, and playful interactions for creative agencies and artistic portfolios. Features bold colors, particle effects, mood indicators, and experimental design elements.',
    
    keywords: [
      'creative', 'artistic', 'bold', 'experimental', 'colorful', 'innovative',
      'animations', 'gradients', 'particles', 'playful-interactions', 'dynamic-effects',
      'vibrant-colors', 'neon-style', 'artistic-fonts', 'creative-agency', 'design-studio',
      'portfolio-site', 'startup-header', 'mood-indicators', 'confetti-effects', 'particle-system',
      'gpu-accelerated', 'smooth-animations', 'creative-typography', 'experimental-design',
      'interactive-features', 'personality-driven', 'fun-elements', 'creative-business'
    ],
    
    useCases: [
      'Creative agencies and design studios',
      'Artist portfolios and galleries',
      'Startup companies with bold branding',
      'Digital agencies and marketing firms',
      'Experimental design projects',
      'Art and culture websites',
      'Innovation-focused businesses',
      'Creative freelancer portfolios',
      'Design conferences and events',
      'Youth-oriented brands and products'
    ],
    
    styles: ['vibrant', 'neon', 'pastel', 'monochrome', 'gradient'],
    variants: ['default', 'playful', 'artistic', 'experimental', 'minimalist'],
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    related: [],
    intents: ['creative agency header', 'artistic portfolio header', 'design studio navigation'],
    industries: ['creative', 'design', 'art', 'marketing', 'advertising'],
    
    patterns: [
      'Use bold colors and gradients to stand out',
      'Implement playful animations for engagement',
      'Add personality through interactive elements',
      'Balance creativity with usability',
      'Include dark mode for modern appeal',
      'Use particles and effects sparingly',
      'Ensure animations work on mobile devices',
      'Provide accessibility options for motion',
      'Make navigation intuitive despite creativity',
      'Test performance with GPU acceleration'
    ]
  },
  
  // Preview configuration
  preview: {
    demoProps: {
      logo: { text: 'Creative Studio' },
      navigation: [
        { label: 'Work', url: '/work' },
        { label: 'About', url: '/about' },
        { label: 'Services', url: '/services' }
      ],
      cta: { text: 'Start Project', url: '/contact' },
      animations: { enabled: true, background: 'blob' },
      colors: {
        gradient: {
          from: '#8B5CF6',
          via: '#EC4899',
          to: '#10B981'
        },
        animated: true
      }
    }
  },
  
  // Preview configurations
  previews: [
    {
      name: 'Creative Agency',
      demoProps: {
        logo: { text: 'CreativeX', icon: '🎨' },
        variant: 'playful',
        style: 'vibrant',
        theme: 'colorful',
        animations: { enabled: true, background: 'blob' },
        funElements: { emojiRain: true, mood: 'creative' }
      }
    },
    {
      name: 'Design Studio',
      demoProps: {
        logo: { text: 'DesignCo', icon: '✨' },
        variant: 'artistic',
        style: 'gradient',
        theme: 'dark',
        animations: { enabled: true, background: 'particles' },
        colors: { animated: true, darkMode: true }
      }
    },
    {
      name: 'Minimal Creative',
      demoProps: {
        logo: { text: 'MinimalX', icon: '⚡' },
        variant: 'minimalist',
        style: 'monochrome',
        theme: 'light',
        animations: { enabled: false },
        funElements: { emojiRain: false, mood: 'calm' }
      }
    }
  ]
};

export default headerCreativeComponent;
