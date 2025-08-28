/**
 * @fileoverview Floating Stats component variants and styling configurations
 */

import { FloatingLayoutConfig, FloatingCardConfig } from './types';

/**
 * Layout variants for floating stats
 */
export const layoutVariants: Record<string, FloatingLayoutConfig> = {
  floating: {
    container: 'relative overflow-hidden px-4 sm:px-6 lg:px-8 py-16 lg:py-24 min-h-[600px]',
    wrapper: 'max-w-7xl mx-auto relative h-full',
    card: `absolute transform transition-all duration-1000`,
    content: 'relative z-10',
    animation: `
      [&>*:nth-child(1)]:top-[10%] [&>*:nth-child(1)]:left-[5%]
      [&>*:nth-child(2)]:top-[15%] [&>*:nth-child(2)]:right-[10%]
      [&>*:nth-child(3)]:bottom-[20%] [&>*:nth-child(3)]:left-[15%]
      [&>*:nth-child(4)]:bottom-[15%] [&>*:nth-child(4)]:right-[5%]
      [&>*:nth-child(5)]:top-[50%] [&>*:nth-child(5)]:left-[40%]
      [&>*:nth-child(6)]:top-[35%] [&>*:nth-child(6)]:right-[35%]
    `
  },
  
  grid: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24',
    wrapper: 'max-w-7xl mx-auto grid gap-6 lg:gap-8',
    card: 'transform transition-all duration-500 hover:scale-105',
    content: 'relative',
    animation: ''
  },
  
  carousel: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24 overflow-hidden',
    wrapper: 'flex gap-6 transition-transform duration-500',
    card: 'flex-shrink-0 transform transition-all duration-300',
    content: 'relative',
    animation: 'animate-scroll'
  },
  
  scattered: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-20 lg:py-32 min-h-[700px]',
    wrapper: 'max-w-7xl mx-auto relative',
    card: `absolute transform rotate-0 transition-all duration-700`,
    content: 'relative',
    animation: `
      [&>*:nth-child(1)]:top-[5%] [&>*:nth-child(1)]:left-[10%] [&>*:nth-child(1)]:rotate-3
      [&>*:nth-child(2)]:top-[20%] [&>*:nth-child(2)]:right-[15%] [&>*:nth-child(2)]:-rotate-6
      [&>*:nth-child(3)]:bottom-[30%] [&>*:nth-child(3)]:left-[25%] [&>*:nth-child(3)]:rotate-12
      [&>*:nth-child(4)]:bottom-[10%] [&>*:nth-child(4)]:right-[20%] [&>*:nth-child(4)]:-rotate-3
      [&>*:nth-child(5)]:top-[40%] [&>*:nth-child(5)]:left-[45%] [&>*:nth-child(5)]:rotate-6
      [&>*:nth-child(6)]:top-[60%] [&>*:nth-child(6)]:right-[40%] [&>*:nth-child(6)]:-rotate-12
    `
  },
  
  orbit: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-20 lg:py-32 min-h-[600px]',
    wrapper: 'max-w-4xl mx-auto relative h-[500px] flex items-center justify-center',
    card: 'absolute transform transition-all duration-1000',
    content: 'relative',
    animation: 'animate-orbit'
  },
  
  masonry: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24',
    wrapper: 'max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6',
    card: 'break-inside-avoid mb-6 transform transition-all duration-300 hover:scale-[1.02]',
    content: 'relative',
    animation: ''
  }
};

/**
 * Card style variants
 */
export const cardStyleVariants: Record<string, FloatingCardConfig> = {
  glass: {
    base: 'backdrop-blur-xl bg-white/10 dark:bg-black/10 rounded-2xl p-6 sm:p-8',
    hover: 'hover:bg-white/20 dark:hover:bg-black/20 hover:scale-105',
    border: 'border border-white/20 dark:border-white/10',
    shadow: 'shadow-xl shadow-black/5',
    background: 'before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/20 before:to-transparent before:rounded-2xl before:-z-10'
  },
  
  solid: {
    base: 'bg-card text-card-foreground rounded-2xl p-6 sm:p-8',
    hover: 'hover:shadow-2xl hover:-translate-y-2',
    border: 'border border-border',
    shadow: 'shadow-lg',
    background: ''
  },
  
  gradient: {
    base: 'bg-gradient-to-br rounded-2xl p-6 sm:p-8 text-white',
    hover: 'hover:shadow-2xl hover:scale-105',
    border: '',
    shadow: 'shadow-xl',
    background: 'from-primary to-secondary'
  },
  
  neon: {
    base: 'bg-black/90 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden',
    hover: 'hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]',
    border: 'border-2 border-cyan-500/50',
    shadow: 'shadow-[0_0_15px_rgba(0,255,255,0.3)]',
    background: `
      before:absolute before:inset-0 before:bg-gradient-to-r 
      before:from-cyan-500/20 before:via-purple-500/20 before:to-pink-500/20 
      before:blur-xl before:-z-10
    `
  },
  
  minimal: {
    base: 'bg-transparent rounded-xl p-6',
    hover: 'hover:bg-muted/50',
    border: '',
    shadow: '',
    background: ''
  },
  
  neumorphic: {
    base: 'bg-background rounded-2xl p-6 sm:p-8',
    hover: 'hover:shadow-inner',
    border: '',
    shadow: `
      shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]
      dark:shadow-[20px_20px_60px_#0a0a0a,-20px_-20px_60px_#2a2a2a]
    `,
    background: ''
  }
};

/**
 * Size variants
 */
export const sizeVariants = {
  sm: {
    container: 'py-12 lg:py-16',
    card: 'p-4 sm:p-5',
    value: 'text-2xl sm:text-3xl',
    label: 'text-sm',
    icon: 'w-8 h-8'
  },
  md: {
    container: 'py-16 lg:py-20',
    card: 'p-5 sm:p-6',
    value: 'text-3xl sm:text-4xl',
    label: 'text-base',
    icon: 'w-10 h-10'
  },
  lg: {
    container: 'py-20 lg:py-24',
    card: 'p-6 sm:p-8',
    value: 'text-4xl sm:text-5xl',
    label: 'text-lg',
    icon: 'w-12 h-12'
  },
  xl: {
    container: 'py-24 lg:py-32',
    card: 'p-8 sm:p-10',
    value: 'text-5xl sm:text-6xl',
    label: 'text-xl',
    icon: 'w-14 h-14'
  }
};

/**
 * Theme variants
 */
export const themeVariants = {
  light: {
    container: 'bg-background',
    text: 'text-foreground',
    accent: 'text-primary',
    muted: 'text-muted-foreground'
  },
  dark: {
    container: 'bg-background dark',
    text: 'text-foreground',
    accent: 'text-primary',
    muted: 'text-muted-foreground'
  },
  gradient: {
    container: 'bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5',
    text: 'text-foreground',
    accent: 'text-primary',
    muted: 'text-muted-foreground'
  },
  neon: {
    container: 'bg-black',
    text: 'text-white',
    accent: 'text-cyan-400',
    muted: 'text-gray-400'
  },
  cosmic: {
    container: 'bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900',
    text: 'text-white',
    accent: 'text-yellow-400',
    muted: 'text-blue-200'
  },
  auto: {
    container: '',
    text: 'text-foreground',
    accent: 'text-primary',
    muted: 'text-muted-foreground'
  }
};

/**
 * Animation keyframes
 */
export const animations = `
  @keyframes float {
    0%, 100% { 
      transform: translateY(0px) translateX(0px) rotate(var(--rotate, 0deg)); 
    }
    25% { 
      transform: translateY(-20px) translateX(10px) rotate(calc(var(--rotate, 0deg) + 2deg)); 
    }
    50% { 
      transform: translateY(-10px) translateX(-10px) rotate(calc(var(--rotate, 0deg) - 1deg)); 
    }
    75% { 
      transform: translateY(-15px) translateX(5px) rotate(calc(var(--rotate, 0deg) + 1deg)); 
    }
  }
  
  @keyframes pulse {
    0%, 100% { 
      transform: scale(1); 
      opacity: 1;
    }
    50% { 
      transform: scale(1.05); 
      opacity: 0.9;
    }
  }
  
  @keyframes bounce {
    0%, 100% { 
      transform: translateY(0); 
    }
    50% { 
      transform: translateY(-20px); 
    }
  }
  
  @keyframes orbit {
    from {
      transform: rotate(0deg) translateX(200px) rotate(0deg);
    }
    to {
      transform: rotate(360deg) translateX(200px) rotate(-360deg);
    }
  }
  
  @keyframes wave {
    0%, 100% {
      transform: translateY(0) scaleY(1);
    }
    50% {
      transform: translateY(-10px) scaleY(1.1);
    }
  }
  
  @keyframes countUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes glow {
    0%, 100% {
      box-shadow: 0 0 20px var(--glow-color, rgba(59, 130, 246, 0.5));
    }
    50% {
      box-shadow: 0 0 40px var(--glow-color, rgba(59, 130, 246, 0.8));
    }
  }
  
  @keyframes scroll {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
  
  .animate-float {
    animation: float var(--duration, 6s) ease-in-out infinite;
    animation-delay: var(--delay, 0ms);
  }
  
  .animate-pulse {
    animation: pulse var(--duration, 2s) ease-in-out infinite;
    animation-delay: var(--delay, 0ms);
  }
  
  .animate-bounce {
    animation: bounce var(--duration, 3s) ease-in-out infinite;
    animation-delay: var(--delay, 0ms);
  }
  
  .animate-orbit {
    animation: orbit var(--duration, 20s) linear infinite;
    animation-delay: var(--delay, 0ms);
  }
  
  .animate-wave {
    animation: wave var(--duration, 4s) ease-in-out infinite;
    animation-delay: var(--delay, 0ms);
  }
  
  .animate-count {
    animation: countUp 1s ease-out forwards;
  }
  
  .animate-glow {
    animation: glow 2s ease-in-out infinite;
  }
  
  .animate-scroll {
    animation: scroll 30s linear infinite;
  }
  
  /* Parallax effect */
  .parallax {
    transform: translateY(var(--parallax-y, 0));
    transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
  }
  
  /* 3D perspective */
  .perspective-3d {
    perspective: 1000px;
    transform-style: preserve-3d;
  }
  
  .card-3d {
    transform: rotateY(var(--rotate-y, 0deg)) rotateX(var(--rotate-x, 0deg));
    transform-style: preserve-3d;
    transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
  }
`;

/**
 * Background patterns and effects
 */
export const backgroundEffects = {
  gradient: `
    background: linear-gradient(135deg, var(--color-1, #667eea) 0%, var(--color-2, #764ba2) 100%);
  `,
  mesh: `
    background-color: #ff7700;
    background-image:  
      radial-gradient(at 40% 20%, hsla(28,100%,74%,1) 0px, transparent 50%),
      radial-gradient(at 80% 0%, hsla(189,100%,56%,1) 0px, transparent 50%),
      radial-gradient(at 0% 50%, hsla(355,100%,93%,1) 0px, transparent 50%),
      radial-gradient(at 80% 50%, hsla(340,100%,76%,1) 0px, transparent 50%),
      radial-gradient(at 0% 100%, hsla(22,100%,77%,1) 0px, transparent 50%),
      radial-gradient(at 80% 100%, hsla(242,100%,70%,1) 0px, transparent 50%),
      radial-gradient(at 0% 0%, hsla(343,100%,76%,1) 0px, transparent 50%);
  `,
  aurora: `
    background: linear-gradient(45deg, #00ffff, #ff00ff, #ffff00, #00ffff);
    background-size: 400% 400%;
    animation: aurora 15s ease infinite;
  `,
  particles: `
    background-image: 
      radial-gradient(2px 2px at 20% 30%, white, transparent),
      radial-gradient(2px 2px at 60% 70%, white, transparent),
      radial-gradient(1px 1px at 50% 50%, white, transparent),
      radial-gradient(2px 2px at 80% 20%, white, transparent),
      radial-gradient(1px 1px at 30% 80%, white, transparent);
    background-size: 200% 200%;
    animation: float 20s linear infinite;
  `
};

export const floatingStatsVariants = {
  layout: layoutVariants,
  cardStyle: cardStyleVariants,
  size: sizeVariants,
  theme: themeVariants,
  animations,
  backgroundEffects
};