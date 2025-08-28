/**
 * @fileoverview Interactive Feature Cards component variants and styling configurations
 */

import { FeaturePreset, CardStyle, FeatureLayout } from './types';

/**
 * Card style presets
 */
export const cardStylePresets: Record<string, CardStyle> = {
  solid: {
    variant: 'solid',
    radius: 'lg',
    shadow: 'lg',
    border: 'solid',
    hoverEffect: 'lift',
    iconStyle: 'filled',
    iconPosition: 'top',
    iconSize: 'lg'
  },
  
  outline: {
    variant: 'outline',
    radius: 'lg',
    shadow: 'none',
    border: 'solid',
    hoverEffect: 'scale',
    iconStyle: 'outlined',
    iconPosition: 'left',
    iconSize: 'md'
  },
  
  gradient: {
    variant: 'gradient',
    radius: 'xl',
    shadow: 'colored',
    border: 'none',
    hoverEffect: 'glow',
    iconStyle: 'gradient',
    iconPosition: 'top',
    iconSize: 'xl'
  },
  
  glass: {
    variant: 'glass',
    radius: 'xl',
    shadow: 'xl',
    border: 'gradient',
    hoverEffect: 'tilt',
    glassIntensity: 'medium',
    iconStyle: 'filled',
    iconPosition: 'center',
    iconSize: 'lg'
  },
  
  neumorphic: {
    variant: 'neumorphic',
    radius: 'xl',
    shadow: 'none',
    border: 'none',
    hoverEffect: 'none',
    depth: 'medium',
    iconStyle: 'flat',
    iconPosition: 'top',
    iconSize: 'lg'
  },
  
  '3d': {
    variant: '3d',
    radius: 'lg',
    shadow: 'xl',
    border: 'solid',
    hoverEffect: 'tilt',
    depth: 'deep',
    iconStyle: '3d',
    iconPosition: 'center',
    iconSize: 'xl'
  },
  
  ghost: {
    variant: 'ghost',
    radius: 'md',
    shadow: 'none',
    border: 'none',
    hoverEffect: 'scale',
    iconStyle: 'flat',
    iconPosition: 'left',
    iconSize: 'md'
  }
};

/**
 * Layout presets
 */
export const layoutPresets: Record<string, FeatureLayout> = {
  grid: {
    type: 'grid',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg',
    aspectRatio: 'auto',
    stagger: false
  },
  
  masonry: {
    type: 'masonry',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg',
    aspectRatio: 'auto',
    stagger: true
  },
  
  carousel: {
    type: 'carousel',
    gap: 'md',
    aspectRatio: 'landscape',
    compact: false
  },
  
  bento: {
    type: 'bento',
    columns: {
      mobile: 2,
      tablet: 3,
      desktop: 4
    },
    gap: 'md',
    aspectRatio: 'auto',
    stagger: true
  },
  
  stacked: {
    type: 'stacked',
    gap: 'lg',
    aspectRatio: 'square',
    alignment: 'center'
  },
  
  hexagon: {
    type: 'hexagon',
    columns: {
      mobile: 2,
      tablet: 3,
      desktop: 4
    },
    gap: 'lg',
    aspectRatio: 'square'
  },
  
  circular: {
    type: 'circular',
    gap: 'xl',
    aspectRatio: 'square',
    alignment: 'center'
  }
};

/**
 * Animation presets
 */
export const animationPresets = {
  subtle: {
    enabled: true,
    type: 'fade' as const,
    duration: 500,
    stagger: 100,
    hover: true,
    iconAnimation: 'none' as const
  },
  
  smooth: {
    enabled: true,
    type: 'slide' as const,
    duration: 600,
    stagger: 150,
    hover: true,
    iconAnimation: 'pulse' as const,
    parallax: true
  },
  
  playful: {
    enabled: true,
    type: 'bounce' as const,
    duration: 800,
    stagger: 200,
    hover: true,
    iconAnimation: 'bounce' as const,
    particles: true
  },
  
  '3d': {
    enabled: true,
    type: '3d' as const,
    duration: 1000,
    stagger: 150,
    hover: true,
    enable3D: true,
    autoRotate: true,
    rotationSpeed: 5,
    iconAnimation: 'float' as const
  },
  
  morph: {
    enabled: true,
    type: 'scale' as const,
    duration: 700,
    stagger: 100,
    hover: true,
    morphing: true,
    iconAnimation: 'spin' as const
  },
  
  float: {
    enabled: true,
    type: 'float' as const,
    duration: 3000,
    hover: true,
    iconAnimation: 'float' as const,
    parallax: true
  },
  
  disabled: {
    enabled: false,
    type: 'fade' as const
  }
};

/**
 * Theme variants
 */
export const themeVariants = {
  light: {
    container: 'bg-white',
    card: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    accent: 'text-primary',
    border: 'border-gray-200',
    icon: 'text-primary'
  },
  
  dark: {
    container: 'bg-gray-900',
    card: 'bg-gray-800',
    text: 'text-white',
    muted: 'text-gray-400',
    accent: 'text-primary',
    border: 'border-gray-700',
    icon: 'text-primary'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50',
    card: 'bg-white/90 backdrop-blur-sm',
    text: 'text-gray-900',
    muted: 'text-gray-700',
    accent: 'text-purple-600',
    border: 'border-purple-200/50',
    icon: 'text-purple-500'
  },
  
  neon: {
    container: 'bg-black',
    card: 'bg-gray-900',
    text: 'text-white',
    muted: 'text-gray-300',
    accent: 'text-cyan-400',
    border: 'border-cyan-500/50',
    icon: 'text-cyan-400'
  },
  
  cosmic: {
    container: 'bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900',
    card: 'bg-white/10 backdrop-blur-md',
    text: 'text-white',
    muted: 'text-blue-200',
    accent: 'text-yellow-400',
    border: 'border-white/20',
    icon: 'text-yellow-400'
  },
  
  auto: {
    container: '',
    card: 'bg-card',
    text: 'text-foreground',
    muted: 'text-muted-foreground',
    accent: 'text-primary',
    border: 'border-border',
    icon: 'text-primary'
  }
};

/**
 * Card variant styles
 */
export const cardVariantStyles = {
  solid: `
    bg-white dark:bg-gray-800
    border border-gray-200 dark:border-gray-700
  `,
  
  outline: `
    bg-transparent
    border-2 border-gray-300 dark:border-gray-600
  `,
  
  ghost: `
    bg-transparent
  `,
  
  gradient: `
    bg-gradient-to-br
    border border-transparent
  `,
  
  glass: `
    bg-white/20 dark:bg-black/20
    backdrop-blur-md
    border border-white/20 dark:border-white/10
  `,
  
  neumorphic: `
    bg-gray-100 dark:bg-gray-800
    shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]
    dark:shadow-[20px_20px_60px_#1a1a1a,-20px_-20px_60px_#2e2e2e]
  `,
  
  '3d': `
    bg-white dark:bg-gray-800
    transform-style-preserve-3d
    perspective-1000
  `
};

/**
 * Hover effect styles
 */
export const hoverEffectStyles = {
  none: '',
  
  lift: 'transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl',
  
  scale: 'transition-all duration-300 hover:scale-105',
  
  rotate: 'transition-all duration-300 hover:rotate-2',
  
  flip: `
    transition-all duration-700
    [transform-style:preserve-3d]
    hover:[transform:rotateY(180deg)]
  `,
  
  glow: 'transition-all duration-300 hover:shadow-[0_0_30px_rgba(var(--primary-rgb),0.5)]',
  
  morph: `
    transition-all duration-500
    hover:scale-[1.03]
    hover:rounded-3xl
  `,
  
  tilt: `
    transition-all duration-300
    hover:[transform:perspective(1000px)_rotateX(10deg)_rotateY(-10deg)_scale(1.05)]
  `
};

/**
 * Badge styles
 */
export const badgeStyles = {
  default: 'px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700',
  new: 'px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700',
  hot: 'px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700',
  beta: 'px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700',
  pro: 'px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-700',
  custom: 'px-2 py-1 text-xs font-semibold rounded-full'
};

/**
 * Icon animation styles
 */
export const iconAnimationStyles = {
  none: '',
  pulse: 'animate-pulse',
  bounce: 'animate-bounce',
  spin: 'animate-spin',
  float: `
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    animation: float 3s ease-in-out infinite;
  `,
  shake: `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
    animation: shake 2s ease-in-out infinite;
  `
};

/**
 * Background patterns
 */
export const backgroundPatterns = {
  dots: `
    background-image: radial-gradient(circle at 1px 1px, rgb(0 0 0 / 0.05) 1px, transparent 1px);
    background-size: 40px 40px;
  `,
  
  grid: `
    background-image: 
      linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
    background-size: 50px 50px;
  `,
  
  waves: `
    background-image: url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.357-.13.72-.264 1.088-.402l1.768-.661C33.64 15.347 39.647 14 50 14c10.271 0 15.362 1.222 24.629 4.928.955.383 1.869.74 2.75 1.072h6.225c-2.51-.73-5.139-1.691-8.233-2.928C65.888 13.278 60.562 12 50 12c-10.626 0-16.855 1.397-26.66 5.063l-1.767.662c-2.475.923-4.66 1.674-6.724 2.275h6.335zm0-20C13.258 2.892 8.077 4 0 4V2c5.744 0 9.951-.574 14.85-2h6.334zM77.38 0C85.239 2.966 90.502 4 100 4V2c-6.842 0-11.386-.542-16.396-2h-6.225zM0 14c8.44 0 13.718-1.21 22.272-4.402l1.768-.661C33.64 5.347 39.647 4 50 4c10.271 0 15.362 1.222 24.629 4.928C84.112 12.722 89.438 14 100 14v-2c-10.271 0-15.362-1.222-24.629-4.928C65.888 3.278 60.562 2 50 2 39.374 2 33.145 3.397 23.34 7.063l-1.767.662C13.223 10.84 8.163 12 0 12v2z' fill='%23000000' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
  `,
  
  mesh: `
    background-color: #4158D0;
    background-image: linear-gradient(43deg, #4158D0 0%, #C850C0 46%, #FFCC70 100%);
  `,
  
  circuit: `
    background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10h10v10H10zM30 30h10v10H30zM50 50h10v10H50zM70 70h10v10H70zM90 90h10v10H90z' fill='%23000000' fill-opacity='0.03'/%3E%3C/svg%3E");
    background-size: 100px 100px;
  `,
  
  topography: `
    background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50 Q25 25 50 50 T100 50' stroke='%23000000' stroke-opacity='0.03' fill='none'/%3E%3C/svg%3E");
    background-size: 100px 100px;
  `
};

/**
 * Complete feature card presets
 */
export const featurePresets: Record<string, FeaturePreset> = {
  modern: {
    name: 'Modern Cards',
    description: 'Clean modern feature cards with subtle animations',
    config: {
      layout: layoutPresets.grid,
      cardStyle: cardStylePresets.solid,
      animation: animationPresets.subtle
    }
  },
  
  glassmorphism: {
    name: 'Glassmorphism',
    description: 'Frosted glass effect feature cards',
    config: {
      layout: layoutPresets.grid,
      cardStyle: cardStylePresets.glass,
      animation: animationPresets.smooth
    }
  },
  
  gradient: {
    name: 'Gradient Cards',
    description: 'Colorful gradient feature cards',
    config: {
      layout: layoutPresets.masonry,
      cardStyle: cardStylePresets.gradient,
      animation: animationPresets.playful
    }
  },
  
  '3d': {
    name: '3D Interactive',
    description: '3D transforming feature cards',
    config: {
      layout: layoutPresets.grid,
      cardStyle: cardStylePresets['3d'],
      animation: animationPresets['3d']
    }
  },
  
  neumorphic: {
    name: 'Neumorphic',
    description: 'Soft UI feature cards',
    config: {
      layout: layoutPresets.grid,
      cardStyle: cardStylePresets.neumorphic,
      animation: animationPresets.subtle
    }
  },
  
  bento: {
    name: 'Bento Grid',
    description: 'Bento-box style feature grid',
    config: {
      layout: layoutPresets.bento,
      cardStyle: cardStylePresets.solid,
      animation: animationPresets.smooth
    }
  },
  
  hexagon: {
    name: 'Hexagon Grid',
    description: 'Hexagonal feature cards',
    config: {
      layout: layoutPresets.hexagon,
      cardStyle: cardStylePresets.gradient,
      animation: animationPresets.morph
    }
  },
  
  circular: {
    name: 'Circular Layout',
    description: 'Features in circular arrangement',
    config: {
      layout: layoutPresets.circular,
      cardStyle: cardStylePresets.glass,
      animation: animationPresets.float
    }
  }
};

/**
 * Default icons
 */
export const defaultIcons = {
  rocket: '🚀',
  star: '⭐',
  lightning: '⚡',
  fire: '🔥',
  gem: '💎',
  shield: '🛡️',
  lock: '🔒',
  cloud: '☁️',
  globe: '🌍',
  chart: '📊',
  code: '💻',
  magic: '✨',
  heart: '❤️',
  check: '✅',
  settings: '⚙️',
  bell: '🔔',
  mail: '📧',
  camera: '📷',
  mic: '🎤',
  video: '🎥'
};

export const featureCardsVariants = {
  cards: cardStylePresets,
  layouts: layoutPresets,
  animations: animationPresets,
  themes: themeVariants,
  presets: featurePresets,
  styles: {
    cards: cardVariantStyles,
    hovers: hoverEffectStyles,
    badges: badgeStyles,
    iconAnimations: iconAnimationStyles,
    backgrounds: backgroundPatterns
  },
  icons: defaultIcons
};