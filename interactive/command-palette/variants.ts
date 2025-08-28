/**
 * @fileoverview Command Palette variants configuration
 * Style presets for command palette interfaces
 */

import { PaletteVariants, CommandPaletteVariant, PaletteStyle } from './types';

/**
 * Layout variants for different palette presentations
 */
export const layoutVariants: Record<CommandPaletteVariant, any> = {
  modal: {
    container: 'overflow-y-auto overflow-x-hidden',
    backdrop: '',
    modal: 'relative w-full transform transition-all',
    input: 'w-full',
    list: 'overflow-y-auto',
    item: 'w-full',
    footer: 'border-t'
  },
  
  inline: {
    container: 'w-full',
    backdrop: '',
    modal: 'w-full',
    input: 'w-full',
    list: 'overflow-y-auto',
    item: 'w-full',
    footer: 'border-t'
  },
  
  dropdown: {
    container: 'absolute top-full left-0 right-0 z-50 mt-2',
    backdrop: '',
    modal: 'w-full',
    input: 'w-full',
    list: 'overflow-y-auto',
    item: 'w-full',
    footer: 'border-t'
  },
  
  spotlight: {
    container: 'overflow-hidden',
    backdrop: '',
    modal: 'relative w-full max-w-2xl transform transition-all',
    input: 'w-full',
    list: 'overflow-y-auto',
    item: 'w-full',
    footer: 'border-t'
  },
  
  alfred: {
    container: 'overflow-hidden',
    backdrop: '',
    modal: 'relative w-full max-w-3xl transform transition-all',
    input: 'w-full text-2xl',
    list: 'overflow-y-auto',
    item: 'w-full py-3',
    footer: 'border-t'
  },
  
  vscode: {
    container: 'overflow-hidden font-mono',
    backdrop: '',
    modal: 'relative w-full max-w-2xl transform transition-all',
    input: 'w-full font-mono',
    list: 'overflow-y-auto font-mono',
    item: 'w-full font-mono text-sm',
    footer: 'border-t font-mono text-xs'
  },
  
  slack: {
    container: 'overflow-hidden',
    backdrop: '',
    modal: 'relative w-full max-w-xl transform transition-all',
    input: 'w-full',
    list: 'overflow-y-auto',
    item: 'w-full',
    footer: 'border-t'
  },
  
  notion: {
    container: 'overflow-hidden',
    backdrop: '',
    modal: 'relative w-full max-w-2xl transform transition-all',
    input: 'w-full',
    list: 'overflow-y-auto',
    item: 'w-full',
    footer: 'border-t'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<PaletteStyle, any> = {
  modern: {
    container: 'bg-white dark:bg-gray-900 rounded-lg shadow-2xl overflow-hidden',
    header: 'border-b border-gray-200 dark:border-gray-700',
    input: 'w-full pr-4 py-3 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none',
    list: 'py-2',
    item: 'flex items-center px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors',
    itemTitle: 'text-gray-900 dark:text-white',
    itemDescription: 'text-gray-500 dark:text-gray-400',
    footer: 'px-3 py-2 bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'
  },
  
  minimal: {
    container: 'bg-white dark:bg-gray-900 rounded-lg shadow-xl overflow-hidden',
    header: '',
    input: 'w-full pr-4 py-4 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none text-lg',
    list: 'py-1',
    item: 'flex items-center px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors',
    itemTitle: 'text-gray-800 dark:text-gray-200',
    itemDescription: 'text-gray-500 dark:text-gray-500',
    footer: 'px-4 py-2 text-gray-400 dark:text-gray-600'
  },
  
  glassmorphic: {
    container: 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-xl shadow-2xl overflow-hidden border border-white/20 dark:border-white/10',
    header: 'border-b border-white/10',
    input: 'w-full pr-4 py-3 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none',
    list: 'py-2',
    item: 'flex items-center px-3 py-2 hover:bg-white/20 dark:hover:bg-white/5 transition-all backdrop-blur-sm',
    itemTitle: 'text-gray-900 dark:text-white',
    itemDescription: 'text-gray-600 dark:text-gray-400',
    footer: 'px-3 py-2 bg-white/10 dark:bg-white/5 backdrop-blur-sm border-white/10'
  },
  
  dark: {
    container: 'bg-gray-900 rounded-lg shadow-2xl overflow-hidden border border-gray-800',
    header: 'border-b border-gray-800',
    input: 'w-full pr-4 py-3 bg-transparent text-white placeholder-gray-500 focus:outline-none',
    list: 'py-2',
    item: 'flex items-center px-3 py-2 hover:bg-gray-800 transition-colors',
    itemTitle: 'text-white',
    itemDescription: 'text-gray-400',
    footer: 'px-3 py-2 bg-gray-800/50 border-gray-800'
  },
  
  terminal: {
    container: 'bg-black text-green-400 rounded-lg shadow-2xl overflow-hidden font-mono border border-green-400/30',
    header: 'border-b border-green-400/30',
    input: 'w-full pr-4 py-3 bg-transparent text-green-400 placeholder-green-400/50 focus:outline-none font-mono',
    list: 'py-2',
    item: 'flex items-center px-3 py-2 hover:bg-green-400/10 transition-colors font-mono text-sm',
    itemTitle: 'text-green-400',
    itemDescription: 'text-green-400/60',
    footer: 'px-3 py-2 bg-green-400/5 border-green-400/30 font-mono text-xs'
  },
  
  elegant: {
    container: 'bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 rounded-xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700',
    header: 'border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-transparent via-gray-50 to-transparent dark:via-gray-800',
    input: 'w-full pr-4 py-4 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none text-lg font-light',
    list: 'py-3',
    item: 'flex items-center px-4 py-3 hover:bg-gradient-to-r hover:from-gray-50 hover:to-white dark:hover:from-gray-800 dark:hover:to-gray-850 transition-all',
    itemTitle: 'text-gray-900 dark:text-white font-medium',
    itemDescription: 'text-gray-500 dark:text-gray-400 font-light',
    footer: 'px-4 py-3 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-850 border-gray-200 dark:border-gray-700'
  },
  
  playful: {
    container: 'bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-950 rounded-2xl shadow-2xl overflow-hidden border-2 border-purple-200 dark:border-purple-800',
    header: 'border-b-2 border-purple-200 dark:border-purple-800',
    input: 'w-full pr-4 py-3 bg-transparent text-purple-900 dark:text-purple-100 placeholder-purple-400 dark:placeholder-purple-500 focus:outline-none font-medium',
    list: 'py-2',
    item: 'flex items-center px-3 py-2 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all rounded-lg mx-2 my-1',
    itemTitle: 'text-purple-900 dark:text-purple-100 font-medium',
    itemDescription: 'text-purple-600 dark:text-purple-400',
    footer: 'px-3 py-2 bg-purple-100/50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800'
  },
  
  neon: {
    container: 'bg-black rounded-lg overflow-hidden border border-cyan-500 shadow-[0_0_30px_rgba(0,255,255,0.5)]',
    header: 'border-b border-cyan-500/50',
    input: 'w-full pr-4 py-3 bg-transparent text-cyan-300 placeholder-cyan-500/50 focus:outline-none font-mono text-shadow-neon',
    list: 'py-2',
    item: 'flex items-center px-3 py-2 hover:bg-cyan-500/10 hover:shadow-[inset_0_0_20px_rgba(0,255,255,0.2)] transition-all',
    itemTitle: 'text-cyan-300 text-shadow-neon',
    itemDescription: 'text-cyan-500/60',
    footer: 'px-3 py-2 bg-cyan-500/5 border-cyan-500/50 text-cyan-400/60'
  }
};

/**
 * Backdrop styles
 */
export const backdropStyles = {
  transparent: 'bg-transparent',
  blur: 'bg-gray-900/50 backdrop-blur-sm',
  dark: 'bg-gray-900/75',
  none: ''
};

/**
 * Animation classes
 */
export const animationClasses = {
  fade: 'transition-opacity duration-300 ease-out',
  slide: 'transition-transform duration-300 ease-out',
  scale: 'transition-all duration-200 ease-out',
  bounce: 'animate-bounce-in'
};

/**
 * Width classes
 */
export const widthClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-full'
};

/**
 * Max height classes
 */
export const maxHeightClasses = {
  sm: 'max-h-64',
  md: 'max-h-96',
  lg: 'max-h-[32rem]',
  full: 'max-h-[80vh]'
};

/**
 * Complete variants export
 */
export const paletteVariants: PaletteVariants = {
  layout: layoutVariants as any,
  style: styleVariants,
  backdrop: backdropStyles,
  animation: animationClasses
};