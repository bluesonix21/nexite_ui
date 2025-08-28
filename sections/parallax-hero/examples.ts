/**
 * @fileoverview Parallax Hero example configurations
 * Ready-to-use examples for different use cases
 */

import { ParallaxHeroProps } from './types';

/**
 * SaaS product landing hero
 */
export const saasLandingExample: ParallaxHeroProps = {
  title: 'Supercharge Your Workflow',
  titleTag: 'h1',
  subtitle: 'All-in-One Platform',
  description: 'Streamline your business operations with our powerful suite of tools designed for modern teams.',
  layout: 'split',
  style: 'gradient',
  alignment: 'left',
  parallaxEnabled: true,
  parallaxIntensity: 1,
  mouseParallax: true,
  height: 'screen',
  padding: 'xl',
  layers: [
    {
      id: 'dashboard',
      type: 'image',
      content: '/images/dashboard-mockup.png',
      speed: 0.8,
      depth: 2,
      position: { x: '70%', y: '50%' },
      size: { width: '600px', height: 'auto' },
      opacity: 1,
      animation: {
        type: 'float',
        duration: 8,
        loop: true
      },
      responsive: {
        mobile: false,
        tablet: true,
        desktop: true
      }
    },
    {
      id: 'cards',
      type: 'image',
      content: '/images/floating-cards.png',
      speed: 1.2,
      depth: 3,
      position: { x: '80%', y: '30%' },
      size: { width: '300px', height: 'auto' },
      opacity: 0.9,
      blur: 2
    }
  ],
  backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  buttons: [
    {
      text: 'Start Free Trial',
      href: '/signup',
      variant: 'primary',
      size: 'lg',
      icon: '→',
      iconPosition: 'right'
    },
    {
      text: 'Schedule Demo',
      href: '/demo',
      variant: 'outline',
      size: 'lg'
    }
  ],
  badge: {
    text: '🚀 Trusted by 10,000+ companies',
    variant: 'default'
  },
  features: [
    'No credit card required',
    '14-day free trial',
    'Cancel anytime'
  ],
  stats: [
    { value: '99.9%', label: 'Uptime', icon: '⚡' },
    { value: '24/7', label: 'Support', icon: '💬' },
    { value: '100+', label: 'Integrations', icon: '🔗' }
  ],
  scrollIndicator: true,
  scrollIndicatorStyle: 'arrow',
  textAnimation: {
    enabled: true,
    type: 'slide',
    duration: 800,
    stagger: 100
  }
};

/**
 * Creative agency portfolio hero
 */
export const agencyPortfolioExample: ParallaxHeroProps = {
  title: 'We Create Digital Experiences',
  subtitle: 'Award-Winning Agency',
  description: 'Transforming brands through innovative design and cutting-edge technology.',
  layout: 'fullscreen',
  style: 'bold',
  alignment: 'center',
  parallaxEnabled: true,
  parallaxIntensity: 1.5,
  mouseParallax: true,
  height: 'screen',
  backgroundVideo: '/videos/showreel.mp4',
  overlay: {
    enabled: true,
    type: 'gradient',
    value: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8))',
    opacity: 0.8,
    blendMode: 'multiply'
  },
  buttons: [
    {
      text: 'View Our Work',
      href: '/portfolio',
      variant: 'primary',
      size: 'xl'
    },
    {
      text: 'Get in Touch',
      href: '/contact',
      variant: 'secondary',
      size: 'xl'
    }
  ],
  videoButton: {
    enabled: true,
    videoUrl: '/videos/showreel-full.mp4',
    text: 'Play Showreel'
  },
  socialLinks: [
    { platform: 'Behance', url: 'https://behance.net', icon: 'Be' },
    { platform: 'Dribbble', url: 'https://dribbble.com', icon: 'Dr' },
    { platform: 'Instagram', url: 'https://instagram.com', icon: 'Ig' }
  ],
  scrollIndicator: true,
  scrollIndicatorStyle: 'mouse',
  textAnimation: {
    enabled: true,
    type: 'glitch',
    duration: 1000
  }
};

/**
 * Tech startup cosmic theme
 */
export const techStartupCosmicExample: ParallaxHeroProps = {
  title: 'Building the Future of AI',
  subtitle: 'Next Generation Technology',
  description: 'Harness the power of artificial intelligence to transform your business and stay ahead of the competition.',
  layout: 'centered',
  style: 'cosmic',
  alignment: 'center',
  parallaxEnabled: true,
  parallaxIntensity: 2,
  mouseParallax: true,
  gyroParallax: true,
  height: 'screen',
  layers: [
    {
      id: 'nebula-1',
      type: 'shape',
      content: 'bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-full blur-3xl',
      speed: 0.3,
      depth: 1,
      position: { x: '20%', y: '20%' },
      size: { width: '800px', height: '800px' },
      opacity: 0.6,
      animation: {
        type: 'rotate',
        duration: 30,
        loop: true
      }
    },
    {
      id: 'nebula-2',
      type: 'shape',
      content: 'bg-gradient-to-br from-cyan-600/20 to-pink-600/20 rounded-full blur-3xl',
      speed: 0.5,
      depth: 2,
      position: { x: '70%', y: '60%' },
      size: { width: '600px', height: '600px' },
      opacity: 0.5,
      animation: {
        type: 'float',
        duration: 20,
        loop: true
      }
    }
  ],
  backgroundColor: 'linear-gradient(to bottom, #0f0c29, #302b63, #24243e)',
  particles: {
    enabled: true,
    type: 'stars',
    count: 100,
    color: 'rgba(255, 255, 255, 0.8)',
    speed: 0.3,
    direction: 'up'
  },
  buttons: [
    {
      text: 'Explore AI Solutions',
      href: '#solutions',
      variant: 'primary',
      size: 'lg'
    },
    {
      text: 'Read Whitepaper',
      href: '#whitepaper',
      variant: 'outline',
      size: 'lg'
    }
  ],
  badge: {
    text: '🤖 Powered by GPT-4',
    variant: 'primary'
  },
  stats: [
    { value: '10M+', label: 'API Calls/Day' },
    { value: '99.99%', label: 'Accuracy' },
    { value: '<50ms', label: 'Response Time' },
    { value: '150+', label: 'Models' }
  ],
  scrollIndicator: true,
  scrollIndicatorStyle: 'chevron',
  textAnimation: {
    enabled: true,
    type: 'fade',
    duration: 1200,
    stagger: 150
  }
};

/**
 * Nature/eco-friendly brand
 */
export const ecoFriendlyExample: ParallaxHeroProps = {
  title: 'Sustainable Living Starts Here',
  subtitle: 'Eco-Conscious Products',
  description: 'Join us in creating a greener future with our environmentally friendly solutions for everyday life.',
  layout: 'asymmetric',
  style: 'nature',
  alignment: 'left',
  parallaxEnabled: true,
  parallaxIntensity: 0.8,
  height: 'large',
  padding: 'xl',
  layers: [
    {
      id: 'leaves-1',
      type: 'image',
      content: '/images/leaves-1.png',
      speed: 0.5,
      depth: 1,
      position: { x: '90%', y: '10%' },
      size: { width: '200px', height: 'auto' },
      opacity: 0.7,
      animation: {
        type: 'float',
        duration: 10,
        loop: true
      }
    },
    {
      id: 'leaves-2',
      type: 'image',
      content: '/images/leaves-2.png',
      speed: 0.8,
      depth: 2,
      position: { x: '85%', y: '70%' },
      size: { width: '250px', height: 'auto' },
      opacity: 0.6
    }
  ],
  backgroundImage: '/images/forest-bg.jpg',
  overlay: {
    enabled: true,
    type: 'gradient',
    value: 'linear-gradient(to right, rgba(255,255,255,0.95), rgba(255,255,255,0.7))',
    opacity: 0.9
  },
  buttons: [
    {
      text: 'Shop Sustainable',
      href: '/shop',
      variant: 'primary',
      size: 'lg'
    },
    {
      text: 'Our Mission',
      href: '/about',
      variant: 'secondary',
      size: 'lg'
    }
  ],
  features: [
    '100% Organic Materials',
    'Carbon Neutral Shipping',
    'Plastic-Free Packaging',
    '1% for the Planet Member'
  ],
  scrollIndicator: true,
  scrollIndicatorStyle: 'text'
};

/**
 * Minimalist portfolio
 */
export const minimalistPortfolioExample: ParallaxHeroProps = {
  title: 'John Doe',
  subtitle: 'Product Designer',
  description: 'Creating meaningful digital experiences through thoughtful design and attention to detail.',
  layout: 'centered',
  style: 'minimal',
  alignment: 'center',
  parallaxEnabled: false,
  height: 'medium',
  padding: 'xl',
  buttons: [
    {
      text: 'View Work',
      href: '#work',
      variant: 'primary'
    },
    {
      text: 'Contact',
      href: '#contact',
      variant: 'outline'
    }
  ],
  socialLinks: [
    { platform: 'LinkedIn', url: '#', icon: 'in' },
    { platform: 'Twitter', url: '#', icon: 'tw' },
    { platform: 'GitHub', url: '#', icon: 'gh' }
  ],
  scrollIndicator: false
};

/**
 * Gaming/entertainment hero
 */
export const gamingHeroExample: ParallaxHeroProps = {
  title: 'Enter the Metaverse',
  subtitle: 'Season 2 Now Live',
  description: 'Experience unprecedented gaming with stunning graphics, immersive gameplay, and endless possibilities.',
  layout: 'fullscreen',
  style: 'tech',
  alignment: 'center',
  parallaxEnabled: true,
  parallaxIntensity: 2,
  mouseParallax: true,
  height: 'screen',
  layers: [
    {
      id: 'character-1',
      type: 'image',
      content: '/images/character-1.png',
      speed: 1.2,
      depth: 3,
      position: { x: '20%', y: '50%' },
      size: { width: '400px', height: 'auto' },
      opacity: 1,
      animation: {
        type: 'float',
        duration: 6,
        loop: true
      }
    },
    {
      id: 'character-2',
      type: 'image',
      content: '/images/character-2.png',
      speed: 0.8,
      depth: 2,
      position: { x: '80%', y: '50%' },
      size: { width: '400px', height: 'auto' },
      opacity: 1,
      animation: {
        type: 'float',
        duration: 8,
        delay: 2,
        loop: true
      }
    }
  ],
  backgroundVideo: '/videos/gameplay-bg.mp4',
  overlay: {
    enabled: true,
    type: 'gradient',
    value: 'radial-gradient(circle, transparent, rgba(0,0,0,0.8))',
    opacity: 0.7
  },
  particles: {
    enabled: true,
    type: 'fireflies',
    count: 30,
    color: '#00ffff',
    speed: 0.5
  },
  buttons: [
    {
      text: 'Play Now',
      href: '#play',
      variant: 'primary',
      size: 'xl',
      icon: '▶',
      iconPosition: 'left'
    },
    {
      text: 'Watch Trailer',
      href: '#trailer',
      variant: 'outline',
      size: 'xl'
    }
  ],
  badge: {
    text: '🎮 50M+ Players Worldwide',
    variant: 'success'
  },
  stats: [
    { value: '100+', label: 'Heroes' },
    { value: '50+', label: 'Maps' },
    { value: '1000+', label: 'Items' },
    { value: '∞', label: 'Fun' }
  ],
  videoButton: {
    enabled: true,
    videoUrl: '/videos/trailer.mp4',
    text: ''
  },
  scrollIndicator: true,
  scrollIndicatorStyle: 'arrow',
  textAnimation: {
    enabled: true,
    type: 'glitch',
    duration: 1500
  }
};

/**
 * All examples export
 */
export const parallaxHeroExamples = {
  saasLanding: saasLandingExample,
  agencyPortfolio: agencyPortfolioExample,
  techStartupCosmic: techStartupCosmicExample,
  ecoFriendly: ecoFriendlyExample,
  minimalistPortfolio: minimalistPortfolioExample,
  gamingHero: gamingHeroExample
};