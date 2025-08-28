/**
 * @fileoverview Bento Gallery component variants and styling configurations
 */

import { BentoLayoutPreset } from './types';

/**
 * Layout presets for different bento patterns
 */
export const layoutPresets: Record<string, BentoLayoutPreset> = {
  bento: {
    name: 'Classic Bento',
    description: 'Japanese bento box inspired layout',
    columns: 4,
    pattern: [
      'large', 'small', 'small',
      'tall', 'small', 'small',
      'small', 'wide', 'wide',
      'small', 'small', 'large'
    ]
  },
  
  magazine: {
    name: 'Magazine Layout',
    description: 'Editorial magazine style',
    columns: 3,
    pattern: [
      'featured', 'tall', 'small',
      'small', 'tall', 'small',
      'wide', 'wide', 'small',
      'small', 'small', 'small'
    ]
  },
  
  mosaic: {
    name: 'Mosaic Pattern',
    description: 'Artistic mosaic arrangement',
    columns: 5,
    pattern: [
      'small', 'medium', 'small', 'small', 'tall',
      'small', 'medium', 'wide', 'wide', 'tall',
      'wide', 'wide', 'small', 'small', 'small',
      'medium', 'medium', 'small', 'medium', 'small'
    ]
  },
  
  dashboard: {
    name: 'Dashboard Grid',
    description: 'Analytics dashboard layout',
    columns: 4,
    pattern: [
      'wide', 'wide', 'small', 'small',
      'tall', 'medium', 'medium', 'small',
      'tall', 'small', 'small', 'small',
      'wide', 'wide', 'wide', 'wide'
    ]
  },
  
  pinterest: {
    name: 'Pinterest Style',
    description: 'Masonry pinterest layout',
    columns: 4,
    pattern: [] // Dynamic height based on content
  }
};

/**
 * Size configurations for bento items
 */
export const sizeConfigs = {
  small: 'col-span-1 row-span-1',
  medium: 'col-span-2 row-span-2',
  large: 'col-span-2 row-span-2 lg:col-span-3 lg:row-span-3',
  tall: 'col-span-1 row-span-2 lg:col-span-1 lg:row-span-3',
  wide: 'col-span-2 row-span-1 lg:col-span-3 lg:row-span-1',
  featured: 'col-span-2 row-span-2 lg:col-span-4 lg:row-span-4'
};

/**
 * Card style variants
 */
export const cardStyleVariants = {
  solid: {
    base: 'bg-card text-card-foreground',
    hover: 'hover:shadow-2xl hover:scale-[1.02]',
    border: 'border border-border',
    overlay: 'bg-gradient-to-t from-black/60 via-black/20 to-transparent'
  },
  
  glass: {
    base: 'backdrop-blur-xl bg-white/10 dark:bg-black/10',
    hover: 'hover:bg-white/20 dark:hover:bg-black/20 hover:shadow-xl',
    border: 'border border-white/20 dark:border-white/10',
    overlay: 'bg-gradient-to-t from-black/80 via-black/40 to-transparent backdrop-blur-sm'
  },
  
  gradient: {
    base: 'bg-gradient-to-br',
    hover: 'hover:shadow-2xl hover:scale-[1.02]',
    border: '',
    overlay: 'bg-gradient-to-t from-black/70 via-transparent to-transparent'
  },
  
  neumorphic: {
    base: `bg-background
      shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]
      dark:shadow-[20px_20px_60px_#0a0a0a,-20px_-20px_60px_#2a2a2a]`,
    hover: 'hover:shadow-inner',
    border: '',
    overlay: 'bg-gradient-to-t from-black/50 to-transparent'
  },
  
  minimal: {
    base: 'bg-transparent',
    hover: 'hover:bg-muted/50',
    border: '',
    overlay: 'bg-gradient-to-t from-white/90 to-transparent dark:from-black/90'
  },
  
  bordered: {
    base: 'bg-card',
    hover: 'hover:border-primary hover:shadow-lg',
    border: 'border-2 border-border',
    overlay: 'bg-gradient-to-t from-black/60 to-transparent'
  }
};

/**
 * Hover effect variants
 */
export const hoverEffects = {
  zoom: `
    transition-all duration-300 ease-out
    hover:scale-105 hover:z-10
  `,
  
  tilt: `
    transition-all duration-300 ease-out
    hover:rotate-1 hover:scale-105 hover:z-10
    hover:[transform:perspective(1000px)_rotateX(10deg)_rotateY(-10deg)]
  `,
  
  fade: `
    transition-all duration-300 ease-out
    hover:opacity-90
  `,
  
  blur: `
    transition-all duration-300 ease-out
    hover:blur-[2px] hover:brightness-110
  `,
  
  slide: `
    transition-all duration-300 ease-out
    hover:-translate-y-2 hover:shadow-2xl
  `,
  
  none: ''
};

/**
 * Layout grid configurations
 */
export const gridConfigs = {
  bento: {
    container: 'grid gap-4 lg:gap-6 auto-rows-[120px] lg:auto-rows-[150px]',
    columns: {
      mobile: 'grid-cols-2',
      tablet: 'sm:grid-cols-3',
      desktop: 'lg:grid-cols-4 xl:grid-cols-5'
    }
  },
  
  masonry: {
    container: 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 lg:gap-6',
    item: 'break-inside-avoid mb-4 lg:mb-6'
  },
  
  magazine: {
    container: 'grid gap-4 lg:gap-6 auto-rows-[100px] lg:auto-rows-[120px]',
    columns: {
      mobile: 'grid-cols-2',
      tablet: 'sm:grid-cols-3',
      desktop: 'lg:grid-cols-4'
    }
  },
  
  mosaic: {
    container: 'grid gap-2 lg:gap-3 auto-rows-[80px] lg:auto-rows-[100px]',
    columns: {
      mobile: 'grid-cols-3',
      tablet: 'sm:grid-cols-4',
      desktop: 'lg:grid-cols-5 xl:grid-cols-6'
    }
  },
  
  dashboard: {
    container: 'grid gap-4 lg:gap-6 auto-rows-[100px] lg:auto-rows-[120px]',
    columns: {
      mobile: 'grid-cols-2',
      tablet: 'sm:grid-cols-3',
      desktop: 'lg:grid-cols-4'
    }
  },
  
  pinterest: {
    container: 'columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-4',
    item: 'break-inside-avoid mb-4'
  }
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
  
  monochrome: {
    container: 'bg-gray-50 dark:bg-gray-900',
    text: 'text-gray-900 dark:text-gray-100',
    muted: 'text-gray-600 dark:text-gray-400'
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
  
  @keyframes slide-up {
    from {
      opacity: 0;
      transform: translateY(40px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes rotate-in {
    from {
      opacity: 0;
      transform: rotate(-10deg) scale(0.9);
    }
    to {
      opacity: 1;
      transform: rotate(0) scale(1);
    }
  }
  
  @keyframes cascade {
    0% {
      opacity: 0;
      transform: translateY(30px) scale(0.95);
    }
    50% {
      opacity: 0.5;
      transform: translateY(15px) scale(0.98);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  
  @keyframes wave {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
  
  .animate-fade-in {
    animation: fade-in 0.6s ease-out forwards;
    opacity: 0;
  }
  
  .animate-scale-in {
    animation: scale-in 0.5s ease-out forwards;
    opacity: 0;
  }
  
  .animate-slide-up {
    animation: slide-up 0.7s ease-out forwards;
    opacity: 0;
  }
  
  .animate-rotate-in {
    animation: rotate-in 0.6s ease-out forwards;
    opacity: 0;
  }
  
  .animate-cascade {
    animation: cascade 0.8s ease-out forwards;
    opacity: 0;
  }
  
  .animate-wave {
    animation: wave 3s ease-in-out infinite;
  }
  
  /* Stagger animation delays */
  .stagger-1 { animation-delay: 50ms; }
  .stagger-2 { animation-delay: 100ms; }
  .stagger-3 { animation-delay: 150ms; }
  .stagger-4 { animation-delay: 200ms; }
  .stagger-5 { animation-delay: 250ms; }
  .stagger-6 { animation-delay: 300ms; }
  .stagger-7 { animation-delay: 350ms; }
  .stagger-8 { animation-delay: 400ms; }
  
  /* 3D Tilt effect */
  .tilt-3d {
    transform-style: preserve-3d;
    transform: perspective(1000px);
  }
  
  .tilt-3d:hover {
    transform: perspective(1000px) rotateX(10deg) rotateY(-10deg) scale(1.05);
  }
  
  /* Parallax layers */
  .parallax-layer {
    transform: translateZ(0);
    will-change: transform;
  }
  
  .parallax-layer-1 { transform: translateZ(-1px) scale(1.1); }
  .parallax-layer-2 { transform: translateZ(-2px) scale(1.2); }
  .parallax-layer-3 { transform: translateZ(-3px) scale(1.3); }
`;

/**
 * Filter styles
 */
export const filterStyles = {
  tabs: 'flex gap-1 p-1 bg-muted rounded-lg',
  pills: 'flex flex-wrap gap-2',
  dropdown: 'relative inline-block',
  minimal: 'flex gap-4 border-b border-border pb-2'
};

/**
 * Lightbox styles
 */
export const lightboxStyles = {
  modal: 'fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md',
  fullscreen: 'fixed inset-0 z-50 bg-black',
  sidebar: 'fixed right-0 top-0 bottom-0 w-full lg:w-1/2 z-50 bg-background',
  minimal: 'fixed inset-0 z-50 flex items-center justify-center bg-white/95 dark:bg-black/95'
};

export const bentoGalleryVariants = {
  layouts: layoutPresets,
  sizes: sizeConfigs,
  cardStyles: cardStyleVariants,
  hoverEffects,
  grids: gridConfigs,
  themes: themeVariants,
  filters: filterStyles,
  lightbox: lightboxStyles,
  animations
};