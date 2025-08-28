/**
 * @fileoverview Zigzag Testimonials component variants and styling configurations
 */

import { ZigzagVariantConfig, ZigzagCardStyleConfig } from './types';

/**
 * Layout variants for zigzag testimonials
 */
export const layoutVariants: Record<string, ZigzagVariantConfig> = {
  zigzag: {
    container: 'relative overflow-hidden px-4 sm:px-6 lg:px-8 py-16 lg:py-24',
    grid: 'max-w-7xl mx-auto space-y-8 lg:space-y-12',
    card: 'transform transition-all duration-500',
    content: 'relative z-10',
    quote: 'text-base sm:text-lg leading-relaxed',
    author: 'mt-6 flex items-center gap-4',
    avatar: 'w-12 h-12 rounded-full ring-2 ring-white/20',
    rating: 'flex gap-1 mt-2',
    pattern: `
      [&>*:nth-child(odd)]:lg:translate-x-0
      [&>*:nth-child(even)]:lg:translate-x-24
      [&>*:nth-child(odd)]:lg:ml-0
      [&>*:nth-child(even)]:lg:mr-24
    `
  },
  
  alternating: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24',
    grid: 'max-w-6xl mx-auto space-y-12',
    card: 'group relative',
    content: 'relative',
    quote: 'text-lg sm:text-xl leading-relaxed',
    author: 'mt-6 flex items-center gap-4',
    avatar: 'w-14 h-14 rounded-full border-2 border-primary/20',
    rating: 'flex gap-0.5',
    pattern: `
      [&>*:nth-child(odd)]:lg:flex-row
      [&>*:nth-child(even)]:lg:flex-row-reverse
      [&>*]:flex [&>*]:flex-col [&>*]:lg:flex-row [&>*]:gap-8
    `
  },
  
  diagonal: {
    container: 'relative overflow-hidden px-4 sm:px-6 lg:px-8 py-20 lg:py-32',
    grid: 'max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8',
    card: `
      transform rotate-0 lg:-rotate-2 hover:rotate-0 transition-all duration-300
      [&:nth-child(2n)]:lg:rotate-2 [&:nth-child(2n)]:hover:rotate-0
      [&:nth-child(3n)]:lg:-rotate-1 [&:nth-child(3n)]:hover:rotate-0
    `,
    content: 'relative',
    quote: 'text-base leading-relaxed',
    author: 'mt-4 flex items-center gap-3',
    avatar: 'w-10 h-10 rounded-full',
    rating: 'flex gap-0.5 text-sm',
    pattern: ''
  },
  
  cascade: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24',
    grid: 'max-w-5xl mx-auto space-y-6',
    card: `
      transform transition-all duration-500 hover:scale-[1.02]
      [&:nth-child(1)]:lg:ml-0
      [&:nth-child(2)]:lg:ml-12
      [&:nth-child(3)]:lg:ml-24
      [&:nth-child(4)]:lg:ml-36
      [&:nth-child(5)]:lg:ml-48
      [&:nth-child(6)]:lg:ml-36
      [&:nth-child(7)]:lg:ml-24
      [&:nth-child(8)]:lg:ml-12
    `,
    content: 'relative',
    quote: 'text-base sm:text-lg leading-relaxed',
    author: 'mt-5 flex items-center gap-4',
    avatar: 'w-11 h-11 rounded-full ring-2 ring-background',
    rating: 'flex gap-0.5',
    pattern: ''
  },
  
  floating: {
    container: 'relative px-4 sm:px-6 lg:px-8 py-20 lg:py-32',
    grid: 'max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    card: `
      animate-float hover:animate-none transition-all duration-300
      [&:nth-child(2n)]:animation-delay-1000
      [&:nth-child(3n)]:animation-delay-2000
    `,
    content: 'relative h-full',
    quote: 'text-base leading-relaxed',
    author: 'mt-auto pt-4 flex items-center gap-3',
    avatar: 'w-10 h-10 rounded-full',
    rating: 'flex gap-0.5 text-sm',
    pattern: ''
  }
};

/**
 * Card style variants
 */
export const cardStyleVariants: Record<string, ZigzagCardStyleConfig> = {
  modern: {
    base: 'bg-card text-card-foreground rounded-2xl p-6 sm:p-8',
    hover: 'hover:shadow-2xl hover:-translate-y-1',
    shadow: 'shadow-lg',
    border: 'border border-border/50',
    background: ''
  },
  
  glassmorphism: {
    base: 'backdrop-blur-xl bg-white/10 dark:bg-black/10 rounded-2xl p-6 sm:p-8',
    hover: 'hover:bg-white/20 dark:hover:bg-black/20',
    shadow: 'shadow-xl shadow-black/5',
    border: 'border border-white/20 dark:border-white/10',
    background: 'before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/20 before:to-transparent before:rounded-2xl'
  },
  
  neumorphic: {
    base: 'bg-background rounded-2xl p-6 sm:p-8',
    hover: 'hover:shadow-none',
    shadow: `
      shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]
      dark:shadow-[20px_20px_60px_#0a0a0a,-20px_-20px_60px_#2a2a2a]
    `,
    border: '',
    background: ''
  },
  
  gradient: {
    base: 'bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-6 sm:p-8',
    hover: 'hover:from-primary/20 hover:via-secondary/20 hover:to-accent/20',
    shadow: 'shadow-xl shadow-primary/10',
    border: 'border border-gradient-to-br from-primary/20 to-secondary/20',
    background: ''
  },
  
  minimal: {
    base: 'bg-transparent rounded-xl p-6',
    hover: 'hover:bg-muted/50',
    shadow: '',
    border: 'border-l-4 border-primary',
    background: ''
  },
  
  bordered: {
    base: 'bg-card rounded-xl p-6 sm:p-8',
    hover: 'hover:border-primary hover:shadow-lg',
    shadow: 'shadow-sm',
    border: 'border-2 border-border',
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
    quote: 'text-sm sm:text-base',
    avatar: 'w-8 h-8',
    gap: 'gap-4'
  },
  md: {
    container: 'py-16 lg:py-20',
    card: 'p-5 sm:p-6',
    quote: 'text-base sm:text-lg',
    avatar: 'w-10 h-10',
    gap: 'gap-6'
  },
  lg: {
    container: 'py-20 lg:py-24',
    card: 'p-6 sm:p-8',
    quote: 'text-lg sm:text-xl',
    avatar: 'w-12 h-12',
    gap: 'gap-8'
  },
  xl: {
    container: 'py-24 lg:py-32',
    card: 'p-8 sm:p-10',
    quote: 'text-xl sm:text-2xl',
    avatar: 'w-14 h-14',
    gap: 'gap-10'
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
 * Background patterns
 */
export const backgroundPatterns = {
  dots: `
    <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <circle cx="20" cy="20" r="1" fill="currentColor" opacity="0.1"/>
    </pattern>
  `,
  grid: `
    <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" stroke-width="1" opacity="0.05"/>
    </pattern>
  `,
  waves: `
    <pattern id="waves" x="0" y="0" width="100" height="20" patternUnits="userSpaceOnUse">
      <path d="M0 10 Q 25 0 50 10 T 100 10" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.1"/>
    </pattern>
  `,
  mesh: `
    <pattern id="mesh" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
      <circle cx="30" cy="30" r="20" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.05"/>
      <circle cx="30" cy="30" r="10" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.05"/>
    </pattern>
  `
};

/**
 * Animation keyframes
 */
export const animations = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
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
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes scale-in {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  
  .animation-delay-1000 {
    animation-delay: 1000ms;
  }
  
  .animation-delay-2000 {
    animation-delay: 2000ms;
  }
`;

export const zigzagTestimonialsVariants = {
  layout: layoutVariants,
  cardStyle: cardStyleVariants,
  size: sizeVariants,
  theme: themeVariants,
  patterns: backgroundPatterns,
  animations
};