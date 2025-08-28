/**
 * @fileoverview Animated Progress Tracker component variants and styling configurations
 */

import { ProgressPreset, StepStyle, ProgressLayout } from './types';

/**
 * Step style presets
 */
export const stepStylePresets: Record<string, StepStyle> = {
  solid: {
    variant: 'solid',
    shape: 'circle',
    size: 'md',
    showNumbers: true,
    showIcons: false,
    showProgress: false,
    activeIndicator: 'pulse',
    completeIndicator: 'check'
  },
  
  outline: {
    variant: 'outline',
    shape: 'circle',
    size: 'md',
    showNumbers: true,
    showIcons: false,
    activeIndicator: 'ring',
    completeIndicator: 'check'
  },
  
  gradient: {
    variant: 'gradient',
    shape: 'circle',
    size: 'lg',
    showNumbers: false,
    showIcons: true,
    showProgress: true,
    activeIndicator: 'glow',
    completeIndicator: 'check'
  },
  
  glass: {
    variant: 'glass',
    shape: 'square',
    size: 'lg',
    showNumbers: true,
    showIcons: true,
    activeIndicator: 'pulse',
    completeIndicator: 'check'
  },
  
  neon: {
    variant: 'neon',
    shape: 'hexagon',
    size: 'lg',
    showNumbers: false,
    showIcons: true,
    activeIndicator: 'glow',
    completeIndicator: 'custom'
  },
  
  minimal: {
    variant: 'ghost',
    shape: 'circle',
    size: 'sm',
    showNumbers: true,
    showIcons: false,
    activeIndicator: 'none',
    completeIndicator: 'none'
  }
};

/**
 * Layout presets
 */
export const layoutPresets: Record<string, ProgressLayout> = {
  horizontal: {
    type: 'horizontal',
    showConnectors: true,
    connectorStyle: 'solid',
    compact: false
  },
  
  vertical: {
    type: 'vertical',
    showConnectors: true,
    connectorStyle: 'dashed',
    compact: false
  },
  
  circular: {
    type: 'circular',
    showConnectors: true,
    connectorStyle: 'gradient',
    compact: true
  },
  
  timeline: {
    type: 'timeline',
    orientation: 'alternate',
    showConnectors: true,
    connectorStyle: 'solid',
    compact: false
  },
  
  roadmap: {
    type: 'roadmap',
    showConnectors: true,
    connectorStyle: 'animated',
    compact: false
  },
  
  snake: {
    type: 'snake',
    showConnectors: true,
    connectorStyle: 'gradient',
    compact: false
  },
  
  zigzag: {
    type: 'zigzag',
    showConnectors: true,
    connectorStyle: 'dotted',
    compact: false
  }
};

/**
 * Animation presets
 */
export const animationPresets = {
  subtle: {
    enabled: true,
    type: 'fade' as const,
    duration: 300,
    stagger: 100,
    progressAnimation: true,
    connectorAnimation: false,
    hover: true
  },
  
  dynamic: {
    enabled: true,
    type: 'slide' as const,
    duration: 500,
    stagger: 150,
    progressAnimation: true,
    connectorAnimation: true,
    hover: true,
    parallax: true
  },
  
  playful: {
    enabled: true,
    type: 'bounce' as const,
    duration: 600,
    stagger: 200,
    progressAnimation: true,
    connectorAnimation: true,
    autoAdvance: true,
    autoAdvanceInterval: 5000,
    hover: true
  },
  
  wave: {
    enabled: true,
    type: 'wave' as const,
    duration: 800,
    stagger: 100,
    progressAnimation: true,
    connectorAnimation: true,
    hover: true
  },
  
  pulse: {
    enabled: true,
    type: 'pulse' as const,
    duration: 1000,
    stagger: 150,
    progressAnimation: false,
    connectorAnimation: false,
    hover: true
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
    step: 'bg-gray-100',
    activeStep: 'bg-primary text-primary-foreground',
    completedStep: 'bg-green-500 text-white',
    upcomingStep: 'bg-gray-200 text-gray-500',
    connector: 'bg-gray-300',
    text: 'text-gray-900',
    muted: 'text-gray-600'
  },
  
  dark: {
    container: 'bg-gray-900',
    step: 'bg-gray-800',
    activeStep: 'bg-primary text-primary-foreground',
    completedStep: 'bg-green-600 text-white',
    upcomingStep: 'bg-gray-700 text-gray-400',
    connector: 'bg-gray-600',
    text: 'text-white',
    muted: 'text-gray-400'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-purple-50 to-pink-50',
    step: 'bg-white',
    activeStep: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
    completedStep: 'bg-gradient-to-r from-green-400 to-blue-500 text-white',
    upcomingStep: 'bg-gray-100 text-gray-500',
    connector: 'bg-gradient-to-r from-purple-300 to-pink-300',
    text: 'text-gray-900',
    muted: 'text-gray-600'
  },
  
  neon: {
    container: 'bg-black',
    step: 'bg-gray-900 border border-gray-800',
    activeStep: 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.5)]',
    completedStep: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white',
    upcomingStep: 'bg-gray-900 text-gray-500 border border-gray-700',
    connector: 'bg-gradient-to-r from-cyan-500/50 to-blue-500/50',
    text: 'text-white',
    muted: 'text-gray-400'
  },
  
  auto: {
    container: '',
    step: 'bg-muted',
    activeStep: 'bg-primary text-primary-foreground',
    completedStep: 'bg-success text-success-foreground',
    upcomingStep: 'bg-muted text-muted-foreground',
    connector: 'bg-border',
    text: 'text-foreground',
    muted: 'text-muted-foreground'
  }
};

/**
 * Step variant styles
 */
export const stepVariantStyles = {
  solid: `
    border-2 border-transparent
  `,
  
  outline: `
    bg-transparent
    border-2 border-current
  `,
  
  ghost: `
    bg-transparent
    border-2 border-transparent
  `,
  
  gradient: `
    bg-gradient-to-br
    border-2 border-transparent
  `,
  
  glass: `
    bg-white/20 dark:bg-black/20
    backdrop-blur-md
    border border-white/20 dark:border-white/10
  `,
  
  neon: `
    border-2 border-current
    shadow-[0_0_10px_currentColor]
  `
};

/**
 * Shape styles
 */
export const shapeStyles = {
  circle: 'rounded-full',
  square: 'rounded-lg',
  hexagon: 'clip-path-[polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]',
  diamond: 'rotate-45 rounded-lg',
  custom: ''
};

/**
 * Size styles
 */
export const sizeStyles = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg'
};

/**
 * Connector styles
 */
export const connectorStyles = {
  solid: 'bg-current',
  dashed: 'border-t-2 border-dashed border-current',
  dotted: 'border-t-2 border-dotted border-current',
  gradient: 'bg-gradient-to-r from-current to-transparent',
  animated: 'bg-current animate-pulse'
};

/**
 * Active indicator styles
 */
export const activeIndicatorStyles = {
  pulse: 'animate-pulse',
  ring: 'ring-4 ring-current ring-opacity-50',
  glow: 'shadow-[0_0_20px_currentColor]',
  none: ''
};

/**
 * Status colors
 */
export const statusColors = {
  completed: 'text-green-500',
  current: 'text-primary',
  upcoming: 'text-gray-400',
  error: 'text-red-500',
  warning: 'text-yellow-500'
};

/**
 * Progress bar styles
 */
export const progressBarStyles = {
  solid: 'bg-primary',
  gradient: 'bg-gradient-to-r from-primary to-secondary',
  striped: 'bg-repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.1) 10px, rgba(255,255,255,.1) 20px)',
  animated: 'bg-gradient-to-r from-primary to-secondary animate-pulse'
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
  
  lines: `
    background-image: repeating-linear-gradient(
      45deg,
      transparent,
      transparent 10px,
      rgba(0, 0, 0, 0.03) 10px,
      rgba(0, 0, 0, 0.03) 20px
    );
  `,
  
  waves: `
    background-image: url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.357-.13.72-.264 1.088-.402l1.768-.661C33.64 15.347 39.647 14 50 14c10.271 0 15.362 1.222 24.629 4.928.955.383 1.869.74 2.75 1.072h6.225c-2.51-.73-5.139-1.691-8.233-2.928C65.888 13.278 60.562 12 50 12c-10.626 0-16.855 1.397-26.66 5.063l-1.767.662c-2.475.923-4.66 1.674-6.724 2.275h6.335zm0-20C13.258 2.892 8.077 4 0 4V2c5.744 0 9.951-.574 14.85-2h6.334zM77.38 0C85.239 2.966 90.502 4 100 4V2c-6.842 0-11.386-.542-16.396-2h-6.225zM0 14c8.44 0 13.718-1.21 22.272-4.402l1.768-.661C33.64 5.347 39.647 4 50 4c10.271 0 15.362 1.222 24.629 4.928C84.112 12.722 89.438 14 100 14v-2c-10.271 0-15.362-1.222-24.629-4.928C65.888 3.278 60.562 2 50 2 39.374 2 33.145 3.397 23.34 7.063l-1.767.662C13.223 10.84 8.163 12 0 12v2z' fill='%23000000' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
  `
};

/**
 * Complete progress tracker presets
 */
export const progressPresets: Record<string, ProgressPreset> = {
  modern: {
    name: 'Modern Steps',
    description: 'Clean modern progress steps with subtle animations',
    config: {
      layout: layoutPresets.horizontal,
      stepStyle: stepStylePresets.solid,
      animation: animationPresets.subtle
    }
  },
  
  timeline: {
    name: 'Timeline',
    description: 'Vertical timeline with alternating layout',
    config: {
      layout: layoutPresets.timeline,
      stepStyle: stepStylePresets.outline,
      animation: animationPresets.dynamic
    }
  },
  
  circular: {
    name: 'Circular Progress',
    description: 'Circular progress indicator',
    config: {
      layout: layoutPresets.circular,
      stepStyle: stepStylePresets.gradient,
      animation: animationPresets.wave
    }
  },
  
  roadmap: {
    name: 'Product Roadmap',
    description: 'Roadmap-style progress tracker',
    config: {
      layout: layoutPresets.roadmap,
      stepStyle: stepStylePresets.glass,
      animation: animationPresets.dynamic
    }
  },
  
  neon: {
    name: 'Neon Glow',
    description: 'Futuristic neon-style progress',
    config: {
      layout: layoutPresets.horizontal,
      stepStyle: stepStylePresets.neon,
      animation: animationPresets.pulse
    }
  },
  
  minimal: {
    name: 'Minimal',
    description: 'Clean and simple progress tracker',
    config: {
      layout: layoutPresets.horizontal,
      stepStyle: stepStylePresets.minimal,
      animation: animationPresets.disabled
    }
  },
  
  zigzag: {
    name: 'Zigzag Path',
    description: 'Creative zigzag progress path',
    config: {
      layout: layoutPresets.zigzag,
      stepStyle: stepStylePresets.gradient,
      animation: animationPresets.playful
    }
  }
};

/**
 * Icon library
 */
export const stepIcons = {
  check: `<svg class="w-full h-full" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>`,
  
  x: `<svg class="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
  
  warning: `<svg class="w-full h-full" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>`,
  
  info: `<svg class="w-full h-full" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>`,
  
  loading: `<svg class="w-full h-full animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`
};

export const progressTrackerVariants = {
  steps: stepStylePresets,
  layouts: layoutPresets,
  animations: animationPresets,
  themes: themeVariants,
  presets: progressPresets,
  styles: {
    variants: stepVariantStyles,
    shapes: shapeStyles,
    sizes: sizeStyles,
    connectors: connectorStyles,
    indicators: activeIndicatorStyles,
    status: statusColors,
    progressBars: progressBarStyles,
    backgrounds: backgroundPatterns
  },
  icons: stepIcons
};