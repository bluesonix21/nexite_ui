/**
 * @fileoverview Gradient Timeline component variants and styling configurations
 */

import { TimelineLayoutConfig, TimelineCardConfig } from './types';

/**
 * Layout variants for timeline
 */
export const layoutVariants: Record<string, TimelineLayoutConfig> = {
  vertical: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24',
    wrapper: 'max-w-4xl mx-auto',
    line: 'absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 lg:-translate-x-1/2',
    event: 'relative flex items-start mb-12 last:mb-0',
    content: 'ml-20 lg:ml-0 lg:w-[calc(50%-2rem)]',
    node: 'absolute left-8 lg:left-1/2 w-16 h-16 -translate-x-1/2 z-10'
  },
  
  horizontal: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24 overflow-x-auto',
    wrapper: 'min-w-max',
    line: 'absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2',
    event: 'inline-flex flex-col items-center relative px-8 first:pl-0 last:pr-0',
    content: 'mt-24 max-w-xs text-center',
    node: 'absolute top-1/2 left-1/2 w-16 h-16 -translate-x-1/2 -translate-y-1/2 z-10'
  },
  
  alternating: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24',
    wrapper: 'max-w-6xl mx-auto',
    line: 'absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 lg:-translate-x-1/2',
    event: `
      relative flex items-start mb-12 last:mb-0
      lg:even:flex-row-reverse lg:even:text-right
      [&:nth-child(odd)_.timeline-content]:lg:pr-12
      [&:nth-child(even)_.timeline-content]:lg:pl-12
    `,
    content: 'timeline-content ml-20 lg:ml-0 lg:w-[calc(50%-4rem)]',
    node: 'absolute left-8 lg:left-1/2 w-16 h-16 -translate-x-1/2 z-10'
  },
  
  curved: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-20 lg:py-32',
    wrapper: 'max-w-7xl mx-auto',
    line: `
      absolute inset-0 pointer-events-none
      before:content-[''] before:absolute before:inset-0
      before:bg-gradient-to-r before:from-transparent before:via-primary/20 before:to-transparent
    `,
    event: 'relative mb-16 last:mb-0 transform',
    content: 'relative z-10',
    node: 'absolute w-20 h-20 z-20'
  },
  
  branched: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24',
    wrapper: 'max-w-7xl mx-auto grid lg:grid-cols-3 gap-8',
    line: 'hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2',
    event: 'relative',
    content: 'relative z-10',
    node: 'absolute -top-8 left-1/2 w-16 h-16 -translate-x-1/2 z-10'
  },
  
  spiral: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-20 lg:py-32 min-h-[800px]',
    wrapper: 'max-w-5xl mx-auto relative',
    line: `
      absolute inset-0 pointer-events-none
      before:content-[''] before:absolute before:inset-0
      before:rounded-full before:border-2 before:border-dashed before:border-primary/30
    `,
    event: 'absolute transform -translate-x-1/2 -translate-y-1/2',
    content: 'relative',
    node: 'absolute w-16 h-16 -top-8 left-1/2 -translate-x-1/2 z-10'
  }
};

/**
 * Card style variants
 */
export const cardStyleVariants: Record<string, TimelineCardConfig> = {
  solid: {
    base: 'bg-card text-card-foreground rounded-xl p-6 shadow-lg',
    hover: 'hover:shadow-xl hover:scale-[1.02] transition-all duration-300',
    featured: 'ring-2 ring-primary shadow-xl scale-105',
    status: {
      completed: 'opacity-100',
      current: 'ring-2 ring-primary animate-pulse',
      upcoming: 'opacity-60',
      cancelled: 'opacity-40 line-through'
    }
  },
  
  glass: {
    base: 'backdrop-blur-xl bg-white/10 dark:bg-black/10 rounded-xl p-6 border border-white/20',
    hover: 'hover:bg-white/20 dark:hover:bg-black/20 hover:shadow-xl transition-all duration-300',
    featured: 'bg-white/20 dark:bg-black/20 shadow-2xl scale-105',
    status: {
      completed: 'opacity-100',
      current: 'bg-primary/20 animate-pulse',
      upcoming: 'opacity-70',
      cancelled: 'opacity-40 blur-[1px]'
    }
  },
  
  gradient: {
    base: 'bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-6',
    hover: 'hover:from-primary/20 hover:to-secondary/20 hover:shadow-xl transition-all duration-300',
    featured: 'from-primary/30 to-secondary/30 shadow-2xl scale-105',
    status: {
      completed: 'opacity-100',
      current: 'from-primary/30 to-secondary/30 animate-pulse',
      upcoming: 'opacity-70',
      cancelled: 'opacity-40 grayscale'
    }
  },
  
  neumorphic: {
    base: `
      bg-background rounded-xl p-6
      shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]
      dark:shadow-[20px_20px_60px_#0a0a0a,-20px_-20px_60px_#2a2a2a]
    `,
    hover: 'hover:shadow-inner transition-all duration-300',
    featured: 'shadow-inner scale-105',
    status: {
      completed: 'opacity-100',
      current: 'shadow-inner',
      upcoming: 'opacity-60',
      cancelled: 'opacity-40'
    }
  },
  
  minimal: {
    base: 'border-l-4 border-primary pl-6',
    hover: 'hover:border-l-8 hover:pl-5 transition-all duration-300',
    featured: 'border-l-8 pl-5 bg-primary/5',
    status: {
      completed: 'border-green-500',
      current: 'border-primary animate-pulse',
      upcoming: 'border-gray-300',
      cancelled: 'border-red-500 opacity-60'
    }
  },
  
  bordered: {
    base: 'border-2 border-border rounded-xl p-6',
    hover: 'hover:border-primary hover:shadow-lg transition-all duration-300',
    featured: 'border-primary shadow-xl scale-105',
    status: {
      completed: 'border-green-500',
      current: 'border-primary animate-pulse',
      upcoming: 'border-dashed',
      cancelled: 'border-red-500 opacity-60'
    }
  }
};

/**
 * Line style variants
 */
export const lineStyleVariants = {
  solid: 'bg-gradient-to-b from-primary/50 via-primary to-primary/50',
  dashed: 'bg-repeating-linear-gradient(0deg, transparent, transparent 10px, hsl(var(--primary)) 10px, hsl(var(--primary)) 20px)',
  dotted: 'bg-repeating-linear-gradient(0deg, transparent, transparent 5px, hsl(var(--primary)) 5px, hsl(var(--primary)) 10px)',
  gradient: 'bg-gradient-to-b from-primary via-secondary to-accent',
  glow: 'bg-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)]',
  animated: 'bg-gradient-to-b from-primary via-secondary to-primary bg-[length:100%_200%] animate-flow'
};

/**
 * Node shape variants
 */
export const nodeShapeVariants = {
  circle: 'rounded-full',
  square: 'rounded-lg',
  diamond: 'rotate-45 [&>*]:rotate--45',
  hexagon: 'hexagon',
  star: 'star'
};

/**
 * Node style variants
 */
export const nodeStyleVariants = {
  solid: 'bg-primary text-primary-foreground',
  outline: 'border-4 border-primary bg-background',
  gradient: 'bg-gradient-to-br from-primary to-secondary text-white',
  glow: 'bg-primary shadow-[0_0_20px_rgba(var(--primary-rgb),0.8)]',
  pulse: 'bg-primary animate-pulse'
};

/**
 * Theme variants
 */
export const themeVariants = {
  light: {
    container: 'bg-background',
    text: 'text-foreground',
    muted: 'text-muted-foreground'
  },
  dark: {
    container: 'bg-background dark',
    text: 'text-foreground',
    muted: 'text-muted-foreground'
  },
  gradient: {
    container: 'bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5',
    text: 'text-foreground',
    muted: 'text-muted-foreground'
  },
  neon: {
    container: 'bg-black',
    text: 'text-white',
    muted: 'text-gray-400'
  },
  cosmic: {
    container: 'bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900',
    text: 'text-white',
    muted: 'text-blue-200'
  },
  rainbow: {
    container: 'bg-gradient-to-br from-red-50 via-yellow-50 to-blue-50',
    text: 'text-gray-900',
    muted: 'text-gray-600'
  },
  auto: {
    container: '',
    text: 'text-foreground',
    muted: 'text-muted-foreground'
  }
};

/**
 * Animation keyframes
 */
export const animations = `
  @keyframes draw-line {
    from {
      height: 0;
    }
    to {
      height: 100%;
    }
  }
  
  @keyframes flow {
    0% {
      background-position: 0% 0%;
    }
    100% {
      background-position: 0% 100%;
    }
  }
  
  @keyframes glow-pulse {
    0%, 100% {
      box-shadow: 0 0 20px rgba(var(--primary-rgb), 0.8);
    }
    50% {
      box-shadow: 0 0 40px rgba(var(--primary-rgb), 1);
    }
  }
  
  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slide-in-left {
    from {
      opacity: 0;
      transform: translateX(-50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slide-in-right {
    from {
      opacity: 0;
      transform: translateX(50px);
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
  
  @keyframes particle-flow {
    0% {
      transform: translateY(0);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      transform: translateY(100%);
      opacity: 0;
    }
  }
  
  .animate-draw {
    animation: draw-line 2s ease-out forwards;
  }
  
  .animate-flow {
    animation: flow 3s linear infinite;
  }
  
  .animate-glow-pulse {
    animation: glow-pulse 2s ease-in-out infinite;
  }
  
  .animate-fade-in-up {
    animation: fade-in-up 0.6s ease-out forwards;
    opacity: 0;
  }
  
  .animate-slide-in-left {
    animation: slide-in-left 0.6s ease-out forwards;
    opacity: 0;
  }
  
  .animate-slide-in-right {
    animation: slide-in-right 0.6s ease-out forwards;
    opacity: 0;
  }
  
  .animate-scale-in {
    animation: scale-in 0.6s ease-out forwards;
    opacity: 0;
  }
  
  /* Hexagon shape */
  .hexagon {
    clip-path: polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%);
  }
  
  /* Star shape */
  .star {
    clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
  }
`;

/**
 * Background patterns
 */
export const backgroundPatterns = {
  dots: `
    background-image: radial-gradient(circle, currentColor 1px, transparent 1px);
    background-size: 20px 20px;
  `,
  grid: `
    background-image: 
      linear-gradient(currentColor 1px, transparent 1px),
      linear-gradient(90deg, currentColor 1px, transparent 1px);
    background-size: 20px 20px;
  `,
  waves: `
    background-image: repeating-linear-gradient(
      45deg,
      transparent,
      transparent 10px,
      currentColor 10px,
      currentColor 20px
    );
  `,
  circuit: `
    background-image: 
      linear-gradient(90deg, transparent 79px, currentColor 79px, currentColor 81px, transparent 81px),
      linear-gradient(transparent 79px, currentColor 79px, currentColor 81px, transparent 81px);
    background-size: 80px 80px;
  `
};

export const gradientTimelineVariants = {
  layout: layoutVariants,
  cardStyle: cardStyleVariants,
  lineStyle: lineStyleVariants,
  nodeShape: nodeShapeVariants,
  nodeStyle: nodeStyleVariants,
  theme: themeVariants,
  animations,
  patterns: backgroundPatterns
};