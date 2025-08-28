/**
 * @fileoverview Glassmorphism Team Cards component variants and styling configurations
 */

import { GlassPreset, GlassLayoutPreset } from './types';

/**
 * Glass effect presets
 */
export const glassPresets: Record<string, GlassPreset> = {
  light: {
    name: 'Light Glass',
    description: 'Subtle glass effect with light blur',
    config: {
      glassIntensity: 'light',
      blurAmount: 8,
      borderStyle: 'solid',
      shadowStyle: 'soft',
      hoverEffect: 'lift'
    }
  },
  
  medium: {
    name: 'Medium Glass',
    description: 'Balanced glass effect',
    config: {
      glassIntensity: 'medium',
      blurAmount: 12,
      borderStyle: 'gradient',
      shadowStyle: 'soft',
      hoverEffect: 'tilt'
    }
  },
  
  strong: {
    name: 'Strong Glass',
    description: 'Prominent glass effect with strong blur',
    config: {
      glassIntensity: 'strong',
      blurAmount: 20,
      borderStyle: 'gradient',
      shadowStyle: 'colored',
      hoverEffect: 'glow'
    }
  },
  
  ultra: {
    name: 'Ultra Glass',
    description: 'Maximum glass effect with heavy blur',
    config: {
      glassIntensity: 'ultra',
      blurAmount: 30,
      borderStyle: 'glow',
      shadowStyle: 'neon',
      hoverEffect: 'morph'
    }
  },
  
  neon: {
    name: 'Neon Glass',
    description: 'Cyberpunk-inspired neon glass',
    config: {
      glassIntensity: 'strong',
      blurAmount: 16,
      borderStyle: 'glow',
      shadowStyle: 'neon',
      hoverEffect: 'glow',
      overlay: 'gradient'
    }
  },
  
  cosmic: {
    name: 'Cosmic Glass',
    description: 'Space-themed glass effect',
    config: {
      glassIntensity: 'medium',
      blurAmount: 14,
      borderStyle: 'gradient',
      shadowStyle: 'colored',
      hoverEffect: 'morph',
      overlay: 'mesh'
    }
  }
};

/**
 * Glass intensity styles
 */
export const glassIntensityStyles = {
  light: 'bg-white/10 dark:bg-black/10 backdrop-blur-sm',
  medium: 'bg-white/20 dark:bg-black/20 backdrop-blur-md',
  strong: 'bg-white/30 dark:bg-black/30 backdrop-blur-lg',
  ultra: 'bg-white/40 dark:bg-black/40 backdrop-blur-xl'
};

/**
 * Border styles
 */
export const borderStyles = {
  none: '',
  solid: 'border border-white/20 dark:border-white/10',
  gradient: 'border border-transparent bg-gradient-to-r from-white/20 via-white/10 to-white/20',
  glow: 'border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.3)]'
};

/**
 * Shadow styles
 */
export const shadowStyles = {
  none: '',
  soft: 'shadow-xl shadow-black/10',
  hard: 'shadow-2xl shadow-black/20',
  colored: 'shadow-2xl shadow-primary/20',
  neon: 'shadow-[0_0_30px_rgba(var(--primary-rgb),0.4)]'
};

/**
 * Hover effects
 */
export const hoverEffects = {
  lift: `
    transition-all duration-300 ease-out
    hover:-translate-y-2 hover:shadow-2xl
  `,
  
  tilt: `
    transition-all duration-300 ease-out
    hover:rotate-1 hover:-translate-y-1
    hover:[transform:perspective(1000px)_rotateX(5deg)_rotateY(-5deg)]
  `,
  
  flip: `
    transition-all duration-700 ease-out
    [transform-style:preserve-3d]
    hover:[transform:rotateY(180deg)]
  `,
  
  glow: `
    transition-all duration-300 ease-out
    hover:shadow-[0_0_40px_rgba(var(--primary-rgb),0.6)]
    hover:border-white/40
  `,
  
  morph: `
    transition-all duration-500 ease-out
    hover:scale-[1.03] hover:rotate-[0.5deg]
    hover:bg-white/25 dark:hover:bg-black/25
  `,
  
  none: ''
};

/**
 * Layout configurations
 */
export const layoutConfigs = {
  grid: {
    container: 'grid gap-6 lg:gap-8',
    columns: {
      mobile: 'grid-cols-1',
      tablet: 'sm:grid-cols-2',
      desktop: 'lg:grid-cols-3 xl:grid-cols-4'
    }
  },
  
  carousel: {
    container: 'flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4',
    item: 'flex-shrink-0 snap-center w-80'
  },
  
  stacked: {
    container: 'relative',
    item: 'absolute transform',
    pattern: [
      'top-0 left-0 z-10',
      'top-4 left-4 z-20',
      'top-8 left-8 z-30',
      'top-12 left-12 z-40'
    ]
  },
  
  honeycomb: {
    container: 'honeycomb-grid',
    item: 'hexagon-card'
  },
  
  floating: {
    container: 'relative min-h-[600px]',
    item: 'absolute transform',
    positions: [
      'top-[10%] left-[5%]',
      'top-[15%] right-[10%]',
      'bottom-[20%] left-[15%]',
      'bottom-[15%] right-[5%]',
      'top-[50%] left-[40%]'
    ]
  },
  
  circular: {
    container: 'relative w-full h-[600px] flex items-center justify-center',
    item: 'absolute transform',
    radius: 250
  }
};

/**
 * Theme variants
 */
export const themeVariants = {
  light: {
    container: 'bg-gradient-to-br from-gray-50 to-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    accent: 'text-primary'
  },
  
  dark: {
    container: 'bg-gradient-to-br from-gray-900 to-black',
    text: 'text-white',
    muted: 'text-gray-400',
    accent: 'text-primary'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100',
    text: 'text-gray-900',
    muted: 'text-gray-700',
    accent: 'text-purple-600'
  },
  
  neon: {
    container: 'bg-black',
    text: 'text-white',
    muted: 'text-gray-300',
    accent: 'text-cyan-400'
  },
  
  cosmic: {
    container: 'bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900',
    text: 'text-white',
    muted: 'text-blue-200',
    accent: 'text-yellow-400'
  },
  
  auto: {
    container: '',
    text: 'text-foreground',
    muted: 'text-muted-foreground',
    accent: 'text-primary'
  }
};

/**
 * Social media icons
 */
export const socialIcons = {
  twitter: '<path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>',
  linkedin: '<path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  facebook: '<path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>',
  dribbble: '<circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>',
  behance: '<path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 1.295.654 1.908 1.867 1.908.906 0 1.563-.438 1.89-1.878h2zm-8.89-3.44h4.356c-.128-1.06-.623-1.658-1.673-1.658-1.097 0-1.831.602-2.683 1.658zM2 2v20h7.5c4.248 0 6.5-2.282 6.5-6.07 0-2.524-1.478-4.148-3.502-4.745v-.06c1.631-.677 2.748-1.963 2.748-3.897C15.246 3.994 13.247 2 9.05 2H2zm4.427 3.641h2.042c1.51 0 2.317.667 2.317 1.939 0 1.413-.854 2.092-2.547 2.092H6.427V5.641zm0 7.321h2.32c1.832 0 2.74.683 2.74 2.205 0 1.533-.968 2.322-2.785 2.322H6.427v-4.527z"/>',
  website: '<path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"/><circle cx="12" cy="12" r="10"/>'
};

/**
 * Status indicator styles
 */
export const statusStyles = {
  online: 'bg-green-500 animate-pulse',
  offline: 'bg-gray-400',
  busy: 'bg-red-500',
  away: 'bg-yellow-500'
};

/**
 * Animation keyframes
 */
export const animations = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
  
  @keyframes morph {
    0%, 100% {
      border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
    }
    50% {
      border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
    }
  }
  
  @keyframes glow-pulse {
    0%, 100% {
      box-shadow: 0 0 20px rgba(var(--primary-rgb), 0.5);
    }
    50% {
      box-shadow: 0 0 40px rgba(var(--primary-rgb), 0.8);
    }
  }
  
  @keyframes fade-in {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slide-in {
    from {
      opacity: 0;
      transform: translateX(-50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes scale-in {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes rotate-in {
    from {
      opacity: 0;
      transform: rotate(-180deg) scale(0.5);
    }
    to {
      opacity: 1;
      transform: rotate(0) scale(1);
    }
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  
  .animate-morph {
    animation: morph 8s ease-in-out infinite;
  }
  
  .animate-glow-pulse {
    animation: glow-pulse 2s ease-in-out infinite;
  }
  
  .animate-fade-in {
    animation: fade-in 0.6s ease-out forwards;
    opacity: 0;
  }
  
  .animate-slide-in {
    animation: slide-in 0.6s ease-out forwards;
    opacity: 0;
  }
  
  .animate-scale-in {
    animation: scale-in 0.5s ease-out forwards;
    opacity: 0;
  }
  
  .animate-rotate-in {
    animation: rotate-in 0.8s ease-out forwards;
    opacity: 0;
  }
  
  /* Hexagon shape for honeycomb layout */
  .hexagon-card {
    clip-path: polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%);
  }
  
  /* 3D card flip */
  .card-flip {
    transform-style: preserve-3d;
    transition: transform 0.6s;
  }
  
  .card-flip:hover {
    transform: rotateY(180deg);
  }
  
  .card-front,
  .card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
  }
  
  .card-back {
    transform: rotateY(180deg);
  }
`;

/**
 * Background patterns
 */
export const backgroundPatterns = {
  gradient: `
    background: linear-gradient(135deg, var(--color-1, #667eea) 0%, var(--color-2, #764ba2) 100%);
  `,
  
  mesh: `
    background-color: #4158D0;
    background-image: linear-gradient(43deg, #4158D0 0%, #C850C0 46%, #FFCC70 100%);
  `,
  
  aurora: `
    background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
    background-size: 400% 400%;
    animation: gradient 15s ease infinite;
  `,
  
  particles: `
    background-image: 
      radial-gradient(2px 2px at 20% 30%, white, transparent),
      radial-gradient(2px 2px at 60% 70%, white, transparent),
      radial-gradient(1px 1px at 50% 50%, white, transparent);
    background-size: 200% 200%;
  `
};

export const teamGlassVariants = {
  glass: glassPresets,
  intensity: glassIntensityStyles,
  borders: borderStyles,
  shadows: shadowStyles,
  hovers: hoverEffects,
  layouts: layoutConfigs,
  themes: themeVariants,
  social: socialIcons,
  status: statusStyles,
  backgrounds: backgroundPatterns,
  animations
};