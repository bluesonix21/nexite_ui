/**
 * @fileoverview Floating Cards variants configuration
 * Style presets for 3D card layouts
 */

import { FloatingCardsVariants, FloatingCardVariant, FloatingCardStyle, HoverEffect, AnimationType } from './types';

/**
 * Layout variants for different card presentations
 */
export const layoutVariants: Record<FloatingCardVariant, any> = {
  standard: {
    container: 'relative',
    card: 'group relative transition-all duration-500 cursor-pointer',
    inner: 'p-6 h-full',
    front: 'p-6',
    back: 'p-6',
    shadow: ''
  },
  
  stacked: {
    container: 'relative transform-style-preserve-3d',
    card: 'absolute top-0 left-0 group transition-all duration-500 cursor-pointer',
    inner: 'p-6 h-full',
    front: 'p-6',
    back: 'p-6',
    shadow: ''
  },
  
  scattered: {
    container: 'relative h-[600px]',
    card: 'absolute group transition-all duration-500 cursor-pointer',
    inner: 'p-6 h-full',
    front: 'p-6',
    back: 'p-6',
    shadow: ''
  },
  
  grid: {
    container: '',
    card: 'group relative transition-all duration-500 cursor-pointer',
    inner: 'p-6 h-full',
    front: 'p-6',
    back: 'p-6',
    shadow: ''
  },
  
  masonry: {
    container: 'columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4',
    card: 'break-inside-avoid mb-4 group transition-all duration-500 cursor-pointer',
    inner: 'p-6',
    front: 'p-6',
    back: 'p-6',
    shadow: ''
  },
  
  carousel: {
    container: 'flex overflow-x-auto gap-6 snap-x snap-mandatory',
    card: 'flex-shrink-0 snap-center group transition-all duration-500 cursor-pointer',
    inner: 'p-6 h-full',
    front: 'p-6',
    back: 'p-6',
    shadow: ''
  },
  
  helix: {
    container: 'relative h-[800px] transform-style-preserve-3d',
    card: 'absolute group transition-all duration-500 cursor-pointer',
    inner: 'p-6',
    front: 'p-6',
    back: 'p-6',
    shadow: ''
  },
  
  wave: {
    container: 'relative',
    card: 'group inline-block transition-all duration-500 cursor-pointer',
    inner: 'p-6',
    front: 'p-6',
    back: 'p-6',
    shadow: ''
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<FloatingCardStyle, any> = {
  modern: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    card: 'bg-white dark:bg-gray-800 rounded-xl overflow-hidden',
    front: 'bg-white dark:bg-gray-800 rounded-xl',
    back: 'bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl flex items-center justify-center',
    title: 'text-gray-900 dark:text-white',
    description: 'text-gray-600 dark:text-gray-400',
    tag: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full',
    statValue: 'text-blue-600 dark:text-blue-400',
    statLabel: 'text-gray-500 dark:text-gray-500',
    border: 'border-gray-200 dark:border-gray-700',
    authorName: 'text-gray-900 dark:text-white',
    authorRole: 'text-gray-500 dark:text-gray-400',
    ctaPrimary: 'bg-blue-600 text-white hover:bg-blue-700',
    ctaOutline: 'border border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20',
    ctaSecondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200'
  },
  
  glassmorphic: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    card: 'backdrop-blur-xl bg-white/10 dark:bg-white/5 rounded-2xl overflow-hidden border border-white/20 dark:border-white/10',
    front: 'backdrop-blur-xl bg-white/10 dark:bg-white/5 rounded-2xl',
    back: 'backdrop-blur-xl bg-white/20 dark:bg-white/10 rounded-2xl flex items-center justify-center',
    title: 'text-gray-900 dark:text-white',
    description: 'text-gray-700 dark:text-gray-300',
    tag: 'bg-white/20 dark:bg-white/10 text-gray-800 dark:text-gray-200 rounded-full backdrop-blur-sm',
    statValue: 'text-blue-600 dark:text-blue-400',
    statLabel: 'text-gray-600 dark:text-gray-400',
    border: 'border-white/20 dark:border-white/10',
    authorName: 'text-gray-900 dark:text-white',
    authorRole: 'text-gray-600 dark:text-gray-400',
    ctaPrimary: 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm',
    ctaOutline: 'border border-white/30 text-white hover:bg-white/10',
    ctaSecondary: 'bg-white/10 text-white hover:bg-white/20'
  },
  
  neumorphic: {
    container: 'bg-gray-100 dark:bg-gray-900',
    heading: 'text-gray-900 dark:text-white',
    card: 'bg-gray-100 dark:bg-gray-900 rounded-2xl',
    front: 'bg-gray-100 dark:bg-gray-900 rounded-2xl',
    back: 'bg-gray-100 dark:bg-gray-900 rounded-2xl flex items-center justify-center',
    title: 'text-gray-900 dark:text-white',
    description: 'text-gray-600 dark:text-gray-400',
    tag: 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full',
    statValue: 'text-gray-800 dark:text-gray-200',
    statLabel: 'text-gray-500 dark:text-gray-500',
    border: 'border-gray-200 dark:border-gray-800',
    authorName: 'text-gray-900 dark:text-white',
    authorRole: 'text-gray-500 dark:text-gray-400',
    ctaPrimary: 'bg-gray-800 text-white hover:bg-gray-900 dark:bg-gray-100 dark:text-gray-900',
    ctaOutline: 'border border-gray-400 text-gray-700 hover:bg-gray-200',
    ctaSecondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300'
  },
  
  brutalist: {
    container: '',
    heading: 'text-black dark:text-white font-black uppercase',
    card: 'bg-yellow-400 border-4 border-black dark:border-white',
    front: 'bg-yellow-400',
    back: 'bg-red-500 text-white flex items-center justify-center font-bold',
    title: 'text-black dark:text-white font-black uppercase',
    description: 'text-black dark:text-white font-bold',
    tag: 'bg-black text-yellow-400 dark:bg-white dark:text-black font-bold uppercase px-3 py-1',
    statValue: 'text-black dark:text-white font-black',
    statLabel: 'text-black dark:text-white font-bold uppercase',
    border: 'border-black dark:border-white border-4',
    authorName: 'text-black dark:text-white font-bold',
    authorRole: 'text-black dark:text-white',
    ctaPrimary: 'bg-black text-yellow-400 hover:bg-gray-900 font-black uppercase',
    ctaOutline: 'border-4 border-black text-black hover:bg-black hover:text-yellow-400 font-black uppercase',
    ctaSecondary: 'bg-red-500 text-white hover:bg-red-600 font-black uppercase'
  },
  
  gradient: {
    container: '',
    heading: 'bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent',
    card: 'bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl overflow-hidden text-white',
    front: 'bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl',
    back: 'bg-gradient-to-br from-pink-500 to-orange-500 text-white rounded-2xl flex items-center justify-center',
    title: 'text-white font-bold',
    description: 'text-white/90',
    tag: 'bg-white/20 text-white rounded-full backdrop-blur-sm',
    statValue: 'text-white font-bold',
    statLabel: 'text-white/80',
    border: 'border-white/30',
    authorName: 'text-white',
    authorRole: 'text-white/80',
    ctaPrimary: 'bg-white text-purple-600 hover:bg-white/90 font-semibold',
    ctaOutline: 'border-2 border-white text-white hover:bg-white/20',
    ctaSecondary: 'bg-white/20 text-white hover:bg-white/30'
  },
  
  neon: {
    container: 'bg-black',
    heading: 'text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text',
    card: 'bg-black border border-cyan-400 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(0,255,255,0.5)]',
    front: 'bg-black border border-cyan-400 rounded-xl',
    back: 'bg-black border border-purple-400 rounded-xl flex items-center justify-center shadow-[inset_0_0_20px_rgba(147,51,234,0.5)]',
    title: 'text-cyan-300 text-shadow-neon',
    description: 'text-cyan-200/80',
    tag: 'bg-cyan-400/20 text-cyan-300 rounded-full border border-cyan-400/50',
    statValue: 'text-cyan-400 text-shadow-neon',
    statLabel: 'text-cyan-300/60',
    border: 'border-cyan-400/50',
    authorName: 'text-cyan-300',
    authorRole: 'text-cyan-300/60',
    ctaPrimary: 'bg-cyan-400 text-black hover:bg-cyan-300 font-bold shadow-[0_0_10px_rgba(0,255,255,0.8)]',
    ctaOutline: 'border border-cyan-400 text-cyan-400 hover:bg-cyan-400/20',
    ctaSecondary: 'bg-purple-500 text-white hover:bg-purple-400 shadow-[0_0_10px_rgba(147,51,234,0.8)]'
  },
  
  minimal: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    card: 'bg-white dark:bg-gray-900 rounded-lg overflow-hidden',
    front: 'bg-white dark:bg-gray-900 rounded-lg',
    back: 'bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center',
    title: 'text-gray-900 dark:text-white',
    description: 'text-gray-600 dark:text-gray-400',
    tag: 'text-gray-500 dark:text-gray-500 text-xs',
    statValue: 'text-gray-900 dark:text-white',
    statLabel: 'text-gray-500 dark:text-gray-500',
    border: 'border-gray-200 dark:border-gray-800',
    authorName: 'text-gray-900 dark:text-white',
    authorRole: 'text-gray-500 dark:text-gray-500',
    ctaPrimary: 'text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium',
    ctaOutline: 'text-gray-600 hover:text-gray-900 dark:text-gray-400',
    ctaSecondary: 'text-gray-500 hover:text-gray-700'
  },
  
  holographic: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    card: 'bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 rounded-2xl overflow-hidden',
    front: 'bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 rounded-2xl backdrop-blur-sm',
    back: 'bg-gradient-to-br from-indigo-400 via-purple-300 to-pink-300 rounded-2xl flex items-center justify-center',
    title: 'text-white font-bold drop-shadow-lg',
    description: 'text-white/90 drop-shadow',
    tag: 'bg-white/30 text-white rounded-full backdrop-blur-sm',
    statValue: 'text-white font-bold drop-shadow-lg',
    statLabel: 'text-white/80',
    border: 'border-white/40',
    authorName: 'text-white drop-shadow',
    authorRole: 'text-white/80',
    ctaPrimary: 'bg-white/30 text-white hover:bg-white/40 backdrop-blur-sm font-semibold',
    ctaOutline: 'border-2 border-white/50 text-white hover:bg-white/20',
    ctaSecondary: 'bg-white/20 text-white hover:bg-white/30'
  }
};

/**
 * Hover effect configurations
 */
export const hoverEffects: Record<HoverEffect, string> = {
  tilt: 'hover:scale-105 transition-transform duration-300',
  lift: 'hover:-translate-y-4 hover:shadow-2xl transition-all duration-300',
  rotate: 'hover:rotate-3 hover:scale-105 transition-all duration-300',
  flip: 'transform-style-preserve-3d',
  zoom: 'hover:scale-110 hover:z-10 transition-all duration-300',
  glitch: 'hover:animate-glitch',
  morph: 'hover:rounded-3xl hover:scale-105 transition-all duration-500',
  parallax: 'transform-gpu transition-transform duration-300'
};

/**
 * Animation classes
 */
export const animationClasses: Record<AnimationType, string> = {
  float: '[&>*]:animate-float',
  bounce: '[&>*]:animate-bounce',
  pulse: '[&>*]:animate-pulse',
  wave: '[&>*]:animate-wave',
  orbit: '[&>*]:animate-orbit',
  none: ''
};

/**
 * Card size classes
 */
export const cardSizes = {
  sm: 'w-64 h-64',
  md: 'w-80 h-80',
  lg: 'w-96 h-96',
  xl: 'w-[28rem] h-[28rem]'
};

/**
 * Gap classes
 */
export const gapClasses = {
  none: 'gap-0',
  tight: 'gap-2',
  normal: 'gap-4 lg:gap-6',
  relaxed: 'gap-6 lg:gap-8',
  loose: 'gap-8 lg:gap-12'
};

/**
 * Shadow classes
 */
export const shadowClasses = {
  light: 'shadow-md hover:shadow-lg',
  medium: 'shadow-lg hover:shadow-xl',
  heavy: 'shadow-xl hover:shadow-2xl'
};

/**
 * Complete variants export
 */
export const floatingCardsVariants: FloatingCardsVariants = {
  layout: layoutVariants as any,
  style: styleVariants,
  hover: hoverEffects,
  animation: animationClasses
};