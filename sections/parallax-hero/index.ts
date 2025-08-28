/**
 * @component Parallax Hero
 * @description Hero section with parallax scrolling effects and dynamic layers
 * @category sections
 * @usage hero, landing, parallax, banner, header, intro, showcase
 * @style modern, gradient, glassmorphic, cosmic, nature, tech, minimal, bold
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for parallax effects
 * @keywords parallax, hero, scroll, layers, 3d, animation, landing
 * @difficulty advanced
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { parallaxHeroTemplate } from './template';
import { ParallaxHeroProps } from './types';
import { parallaxHeroVariants } from './variants';

export const parallaxHeroComponent: NexiteComponent<ParallaxHeroProps> = {
  // Basic Information
  id: 'nx-sections-parallax-hero',
  label: 'Parallax Hero',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="6" rx="2"/>
    <rect x="3" y="11" width="10" height="10" rx="2"/>
    <rect x="15" y="11" width="6" height="10" rx="2"/>
  </svg>`,
  description: 'Hero section with parallax scrolling effects and dynamic layers',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A sophisticated hero section component featuring multi-layer parallax scrolling effects, dynamic animations, and immersive visual experiences. Supports mouse/gyroscope parallax, particle effects, video backgrounds, text animations, and multiple layout variants. Perfect for landing pages, portfolios, and modern websites that need impactful first impressions.',
    keywords: [
      // Primary keywords
      'parallax', 'hero', 'scroll', 'layers', '3d', 'animation', 'landing',
      
      // Feature keywords
      'parallax-scrolling', 'hero-section', 'multi-layer', 'scroll-effects',
      'mouse-parallax', 'gyroscope', 'depth', 'immersive', 'dynamic',
      'video-background', 'particles', 'text-animation',
      
      // Layout keywords
      'centered', 'split', 'asymmetric', 'fullscreen', 'stacked',
      'diagonal', 'circular', 'zigzag', 'hero-banner', 'header-section',
      
      // Style keywords
      'modern', 'gradient', 'glassmorphic', 'cosmic', 'nature', 'tech',
      'minimal', 'bold', 'futuristic', 'organic',
      
      // Use case keywords
      'landing-page', 'portfolio', 'product-showcase', 'intro-section',
      'website-header', 'first-impression', 'above-fold', 'hero-image'
    ],
    
    useCases: [
      'hero', 'landing', 'parallax', 'banner', 'header', 'intro',
      'showcase', 'landing-page', 'portfolio', 'product-launch',
      'website-header', 'splash-screen'
    ],
    
    styles: [
      'modern', 'gradient', 'glassmorphic', 'cosmic', 'nature',
      'tech', 'minimal', 'bold'
    ],
    
    variants: [
      'centered', 'split', 'asymmetric', 'fullscreen', 'stacked',
      'diagonal', 'circular', 'zigzag'
    ],
    
    difficulty: 'advanced',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-hero',
      'nx-interactive-scroll-progress'
    ],
    
    intents: [
      'Add parallax hero',
      'Create hero section',
      'Add landing hero',
      'Create parallax effect',
      'Add hero banner',
      'Create immersive header',
      'Add scroll effects',
      'Create dynamic hero',
      'Add video hero',
      'Create animated hero',
      'Add 3D effects',
      'Create depth layers'
    ],
    
    industries: [
      'technology', 'creative', 'agency', 'startup', 'portfolio',
      'saas', 'product', 'corporate', 'entertainment', 'gaming'
    ]
  },

  // Template & Rendering
  template: parallaxHeroTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Welcome to the Future',
    titleTag: 'h1',
    subtitle: 'Innovation Starts Here',
    description: 'Experience the next generation of web design with stunning parallax effects and immersive interactions.',
    layout: 'centered',
    style: 'gradient',
    alignment: 'center',
    parallaxEnabled: true,
    parallaxIntensity: 1,
    mouseParallax: false,
    gyroParallax: false,
    height: 'screen',
    padding: 'lg',
    scrollIndicator: true,
    scrollIndicatorStyle: 'arrow',
    buttons: [
      {
        text: 'Get Started',
        href: '#',
        variant: 'primary',
        size: 'lg'
      },
      {
        text: 'Learn More',
        href: '#',
        variant: 'outline',
        size: 'lg'
      }
    ],
    overlay: {
      enabled: true,
      type: 'gradient',
      value: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))',
      opacity: 0.5
    }
  },

  // Variants Configuration
  variants: parallaxHeroVariants,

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
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: ['title'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Immersive Parallax Experience',
      titleTag: 'h1',
      subtitle: 'Next-Level Web Design',
      description: 'Discover the power of multi-layer parallax scrolling with dynamic animations and stunning visual effects.',
      layout: 'fullscreen',
      style: 'cosmic',
      alignment: 'center',
      parallaxEnabled: true,
      parallaxIntensity: 1.2,
      mouseParallax: true,
      gyroParallax: false,
      height: 'screen',
      padding: 'xl',
      layers: [
        {
          id: 'layer-1',
          type: 'shape',
          content: 'bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-full blur-3xl',
          speed: 0.5,
          depth: 1,
          position: { x: '20%', y: '30%' },
          size: { width: '600px', height: '600px' },
          opacity: 0.8,
          animation: {
            type: 'float',
            duration: 10,
            loop: true
          }
        },
        {
          id: 'layer-2',
          type: 'shape',
          content: 'bg-gradient-to-br from-cyan-600/20 to-pink-600/20 rounded-full blur-3xl',
          speed: 0.8,
          depth: 2,
          position: { x: '70%', y: '60%' },
          size: { width: '500px', height: '500px' },
          opacity: 0.6,
          animation: {
            type: 'float',
            duration: 12,
            delay: 2,
            loop: true
          }
        },
        {
          id: 'layer-3',
          type: 'shape',
          content: 'bg-gradient-to-br from-yellow-600/10 to-red-600/10 rounded-full blur-3xl',
          speed: 1.2,
          depth: 3,
          position: { x: '40%', y: '20%' },
          size: { width: '400px', height: '400px' },
          opacity: 0.4,
          animation: {
            type: 'rotate',
            duration: 15,
            loop: true
          }
        }
      ],
      backgroundImage: '',
      backgroundColor: 'linear-gradient(to bottom, #0f0c29, #302b63, #24243e)',
      overlay: {
        enabled: true,
        type: 'gradient',
        value: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.5))',
        opacity: 0.7
      },
      buttons: [
        {
          text: 'Start Journey',
          href: '#',
          variant: 'primary',
          size: 'xl',
          icon: '→',
          iconPosition: 'right'
        },
        {
          text: 'Watch Demo',
          href: '#',
          variant: 'outline',
          size: 'xl'
        }
      ],
      badge: {
        text: '✨ New Release',
        variant: 'primary'
      },
      features: [
        'Multi-layer Parallax',
        'Mouse Tracking',
        'Smooth Animations',
        'Fully Responsive'
      ],
      stats: [
        { value: '100K+', label: 'Users' },
        { value: '99.9%', label: 'Uptime' },
        { value: '5★', label: 'Rating' },
        { value: '24/7', label: 'Support' }
      ],
      particles: {
        enabled: true,
        type: 'stars',
        count: 50,
        color: 'rgba(255, 255, 255, 0.8)',
        speed: 0.5
      },
      textAnimation: {
        enabled: true,
        type: 'fade',
        duration: 1000,
        stagger: 100
      },
      scrollIndicator: true,
      scrollIndicatorStyle: 'mouse',
      videoButton: {
        enabled: true,
        videoUrl: 'https://example.com/demo.mp4',
        text: 'Play Video'
      },
      responsive: {
        mobile: {
          layout: 'centered',
          height: 'large',
          hideParallax: false
        },
        tablet: {
          layout: 'centered',
          height: 'screen'
        }
      }
    },
    containerClasses: '',
    description: 'Immersive hero section with multi-layer parallax effects, particle animations, and dynamic interactions'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['parallax', 'hero', 'scroll', 'layers', '3d', 'animation', 'landing', 'sections']
};

export default parallaxHeroComponent;

// Export types for external use
export type { 
  ParallaxHeroProps, 
  ParallaxLayer,
  HeroStyle,
  HeroLayout,
  ContentAlignment,
  OverlayConfig,
  CTAButton,
  ParticleConfig
} from './types';
export { parallaxHeroVariants } from './variants';
export { parallaxHeroTemplate } from './template';