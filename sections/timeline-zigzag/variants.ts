/**
 * @fileoverview Timeline Zigzag variants configuration
 * Style presets for timeline layouts
 */

import { TimelineVariants, TimelineVariant, TimelineStyle, ConnectorStyle } from './types';

/**
 * Layout variants for different timeline presentations
 */
export const layoutVariants: Record<TimelineVariant, any> = {
  zigzag: {
    container: 'timeline-zigzag',
    items: '',
    line: 'absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2',
    card: 'relative',
    icon: 'z-10 bg-white dark:bg-gray-900',
    content: ''
  },
  
  centered: {
    container: 'timeline-centered',
    items: '',
    line: 'absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2',
    card: 'relative',
    icon: 'z-10 bg-white dark:bg-gray-900',
    content: 'mx-auto max-w-2xl'
  },
  
  left: {
    container: 'timeline-left',
    items: 'pl-12',
    line: 'absolute left-6 top-0 bottom-0 w-0.5',
    card: 'relative',
    icon: 'z-10 bg-white dark:bg-gray-900',
    content: ''
  },
  
  right: {
    container: 'timeline-right',
    items: 'pr-12',
    line: 'absolute right-6 top-0 bottom-0 w-0.5',
    card: 'relative',
    icon: 'z-10 bg-white dark:bg-gray-900',
    content: ''
  },
  
  compact: {
    container: 'timeline-compact',
    items: 'space-y-6',
    line: 'absolute left-8 top-0 bottom-0 w-0.5',
    card: 'relative pl-12',
    icon: 'z-10',
    content: ''
  },
  
  extended: {
    container: 'timeline-extended',
    items: 'space-y-16',
    line: 'absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2',
    card: 'relative',
    icon: 'z-10 bg-white dark:bg-gray-900',
    content: ''
  },
  
  roadmap: {
    container: 'timeline-roadmap',
    items: 'space-y-8',
    line: 'absolute left-12 top-0 bottom-0 w-1',
    card: 'relative pl-16',
    icon: 'z-10',
    content: ''
  },
  
  milestone: {
    container: 'timeline-milestone',
    items: 'space-y-12',
    line: 'absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2',
    card: 'relative',
    icon: 'z-20 scale-125',
    content: ''
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<TimelineStyle, any> = {
  modern: {
    container: '',
    card: 'bg-white dark:bg-gray-800',
    title: 'text-gray-900 dark:text-white',
    heading: 'text-gray-900 dark:text-white',
    iconBg: 'bg-blue-500',
    iconColor: 'text-white',
    statValue: 'text-blue-600 dark:text-blue-400',
    accent: 'bg-blue-500'
  },
  
  minimal: {
    container: '',
    card: 'bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
    title: 'text-gray-800 dark:text-gray-200',
    heading: 'text-gray-800 dark:text-gray-200',
    iconBg: 'bg-gray-400',
    iconColor: 'text-white',
    statValue: 'text-gray-700 dark:text-gray-300',
    accent: 'bg-gray-400'
  },
  
  bold: {
    container: '',
    card: 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-800 dark:to-gray-900 border-2 border-orange-400',
    title: 'text-orange-900 dark:text-orange-100',
    heading: 'text-gray-900 dark:text-white',
    iconBg: 'bg-orange-500',
    iconColor: 'text-white',
    statValue: 'text-orange-600 dark:text-orange-400',
    accent: 'bg-orange-500'
  },
  
  elegant: {
    container: '',
    card: 'bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900',
    title: 'text-purple-900 dark:text-purple-100',
    heading: 'bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent',
    iconBg: 'bg-gradient-to-br from-purple-500 to-pink-500',
    iconColor: 'text-white',
    statValue: 'text-purple-600 dark:text-purple-400',
    accent: 'bg-gradient-to-r from-purple-500 to-pink-500'
  },
  
  corporate: {
    container: 'bg-gray-50 dark:bg-gray-950',
    card: 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600',
    title: 'text-gray-900 dark:text-white',
    heading: 'text-gray-900 dark:text-white',
    iconBg: 'bg-gray-700',
    iconColor: 'text-white',
    statValue: 'text-gray-800 dark:text-gray-200',
    accent: 'bg-gray-700'
  },
  
  creative: {
    container: '',
    card: 'bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50 dark:from-gray-800 dark:via-gray-850 dark:to-gray-900',
    title: 'bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent',
    heading: 'bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent',
    iconBg: 'bg-gradient-to-br from-cyan-500 to-purple-500',
    iconColor: 'text-white',
    statValue: 'text-cyan-600 dark:text-cyan-400',
    accent: 'bg-gradient-to-r from-cyan-500 to-purple-500'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-950',
    card: 'bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm',
    title: 'text-gray-900 dark:text-white',
    heading: 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent',
    iconBg: 'bg-gradient-to-br from-blue-500 to-purple-500',
    iconColor: 'text-white',
    statValue: 'text-blue-600 dark:text-blue-400',
    accent: 'bg-gradient-to-r from-blue-500 to-purple-500'
  },
  
  neon: {
    container: 'bg-black',
    card: 'bg-gray-900 border border-cyan-500 shadow-[0_0_20px_rgba(0,255,255,0.3)]',
    title: 'text-cyan-300',
    heading: 'text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text',
    iconBg: 'bg-black border-2 border-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.8)]',
    iconColor: 'text-cyan-400',
    statValue: 'text-cyan-400',
    accent: 'bg-gradient-to-r from-cyan-400 to-purple-400'
  }
};

/**
 * Connector line styles
 */
export const connectorStyles: Record<ConnectorStyle, string> = {
  solid: 'bg-gray-300 dark:bg-gray-700',
  dashed: 'bg-gradient-to-b from-gray-300 to-gray-300 dark:from-gray-700 dark:to-gray-700 bg-size-[2px_8px] bg-repeat-y',
  dotted: 'bg-gradient-to-b from-gray-400 to-transparent dark:from-gray-600 bg-size-[2px_4px] bg-repeat-y',
  gradient: 'bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500',
  animated: 'bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 animate-pulse',
  none: ''
};

/**
 * Icon size classes
 */
export const iconSizes = {
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-20 h-20'
};

/**
 * Animation classes
 */
export const animationClasses = {
  fade: 'timeline-fade',
  slide: 'timeline-slide',
  zoom: 'timeline-zoom',
  bounce: 'timeline-bounce'
};

/**
 * Complete variants export
 */
export const timelineVariants: TimelineVariants = {
  layout: layoutVariants as any,
  style: styleVariants,
  connector: connectorStyles
};