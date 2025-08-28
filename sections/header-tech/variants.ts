/**
 * @fileoverview Header Tech component variants configuration
 * Styling variants for technology-focused header
 */

import { 
  HeaderTechVariant, 
  HeaderTechStyle, 
  HeaderTechTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderTechVariant, any> = {
  default: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-8 mx-auto',
    actions: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  terminal: {
    container: 'flex flex-col',
    topBar: 'flex items-center justify-between pb-2 border-b border-green-500/30',
    logo: 'font-mono text-green-500',
    navigation: 'hidden lg:flex items-center space-x-6 pt-2',
    actions: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  developer: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0 flex items-center space-x-2',
    navigation: 'hidden lg:flex items-center space-x-6 flex-1 ml-12',
    actions: 'hidden lg:flex items-center space-x-3',
    mobile: 'lg:hidden'
  },
  
  startup: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-8 ml-12',
    actions: 'hidden lg:flex items-center space-x-4 ml-auto',
    mobile: 'lg:hidden'
  },
  
  enterprise: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-10 mx-auto',
    actions: 'hidden lg:flex items-center space-x-6',
    mobile: 'lg:hidden'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderTechStyle, any> = {
  dark: {
    background: 'bg-gray-900',
    logo: 'text-white font-bold',
    navItem: 'text-gray-300 hover:text-white transition-colors duration-200',
    navItemActive: 'text-blue-400',
    ctaButton: 'bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors',
    border: 'border-gray-800',
    mobileButton: 'text-white'
  },
  
  matrix: {
    background: 'bg-black',
    logo: 'text-green-400 font-mono drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]',
    navItem: 'text-green-500/70 hover:text-green-400 font-mono transition-all duration-300 hover:drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]',
    navItemActive: 'text-green-300 drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]',
    ctaButton: 'border border-green-500 text-green-400 hover:bg-green-500/10 px-4 py-2 font-mono transition-all duration-300',
    border: 'border-green-900/30',
    mobileButton: 'text-green-400'
  },
  
  cyberpunk: {
    background: 'bg-gray-950',
    logo: 'text-cyan-400 font-black uppercase tracking-wider drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]',
    navItem: 'text-gray-400 hover:text-cyan-400 uppercase text-sm font-medium tracking-wide transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]',
    navItemActive: 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]',
    ctaButton: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2.5 clip-path-polygon hover:from-cyan-400 hover:to-blue-500 transition-all duration-300',
    border: 'border-cyan-900/40',
    mobileButton: 'text-cyan-400'
  },
  
  minimal: {
    background: 'bg-white dark:bg-gray-900',
    logo: 'text-gray-900 dark:text-white font-medium',
    navItem: 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200',
    navItemActive: 'text-blue-600 dark:text-blue-400',
    ctaButton: 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 px-4 py-2 rounded transition-colors',
    border: 'border-gray-200 dark:border-gray-800',
    mobileButton: 'text-gray-900 dark:text-white'
  },
  
  hologram: {
    background: 'bg-black/90 backdrop-blur-xl',
    logo: 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 font-bold animate-gradient',
    navItem: 'text-blue-300/70 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400 transition-all duration-300',
    navItemActive: 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400',
    ctaButton: 'border border-blue-400/50 text-blue-400 hover:bg-blue-400/10 backdrop-blur px-4 py-2 rounded-lg transition-all duration-300 shadow-[0_0_20px_rgba(96,165,250,0.3)]',
    border: 'border-blue-500/20',
    mobileButton: 'text-blue-400'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<HeaderTechTheme, any> = {
  dark: {
    wrapper: 'bg-gray-900 text-white',
    overlay: 'bg-gray-900/95 backdrop-blur-lg',
    text: 'text-white',
    textMuted: 'text-gray-400',
    accent: 'text-blue-400'
  },
  
  light: {
    wrapper: 'bg-white text-gray-900',
    overlay: 'bg-white/95 backdrop-blur-lg',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    accent: 'text-blue-600'
  },
  
  matrix: {
    wrapper: 'bg-black text-green-400',
    overlay: 'bg-black/95 backdrop-blur-lg',
    text: 'text-green-400',
    textMuted: 'text-green-600',
    accent: 'text-green-300'
  },
  
  cyber: {
    wrapper: 'bg-gray-950 text-cyan-400',
    overlay: 'bg-gray-950/95 backdrop-blur-lg',
    text: 'text-cyan-400',
    textMuted: 'text-cyan-600',
    accent: 'text-cyan-300'
  },
  
  custom: {
    wrapper: 'bg-gradient-to-r from-gray-900 to-gray-800 text-white',
    overlay: 'bg-gray-900/90 backdrop-blur-xl',
    text: 'text-white',
    textMuted: 'text-gray-300',
    accent: 'text-indigo-400'
  }
};

/**
 * Terminal styles
 */
export const terminalStyles = {
  dark: {
    background: 'bg-gray-950',
    text: 'text-gray-300',
    prompt: 'text-green-500',
    cursor: 'bg-green-500 animate-pulse'
  },
  light: {
    background: 'bg-gray-100',
    text: 'text-gray-800',
    prompt: 'text-blue-600',
    cursor: 'bg-blue-600 animate-pulse'
  },
  matrix: {
    background: 'bg-black',
    text: 'text-green-400',
    prompt: 'text-green-300',
    cursor: 'bg-green-400 animate-pulse'
  },
  cyberpunk: {
    background: 'bg-gray-950',
    text: 'text-cyan-300',
    prompt: 'text-pink-500',
    cursor: 'bg-pink-500 animate-pulse'
  }
};

/**
 * Code block styles
 */
export const codeStyles = {
  dark: {
    background: 'bg-gray-900 rounded-lg',
    text: 'text-gray-300',
    keyword: 'text-purple-400',
    string: 'text-green-400',
    comment: 'text-gray-500'
  },
  light: {
    background: 'bg-gray-50 rounded-lg',
    text: 'text-gray-800',
    keyword: 'text-purple-600',
    string: 'text-green-600',
    comment: 'text-gray-500'
  },
  monokai: {
    background: 'bg-[#272822] rounded-lg',
    text: 'text-[#F8F8F2]',
    keyword: 'text-[#F92672]',
    string: 'text-[#E6DB74]',
    comment: 'text-[#75715E]'
  },
  dracula: {
    background: 'bg-[#282A36] rounded-lg',
    text: 'text-[#F8F8F2]',
    keyword: 'text-[#FF79C6]',
    string: 'text-[#F1FA8C]',
    comment: 'text-[#6272A4]'
  }
};

/**
 * Animation styles
 */
export const animationStyles = {
  typing: 'animate-typing',
  glitch: 'animate-glitch',
  matrix: 'animate-matrix-rain',
  pulse: 'animate-pulse',
  scan: 'animate-scan',
  glow: 'hover:drop-shadow-[0_0_10px_currentColor]',
  decrypt: 'animate-decrypt',
  scramble: 'animate-scramble'
};

/**
 * Background effects
 */
export const backgroundEffects = {
  matrix: 'matrix-rain',
  particles: 'particle-field',
  grid: 'tech-grid',
  circuit: 'circuit-board',
  stars: 'starfield'
};

/**
 * CTA button styles
 */
export const ctaStyles = {
  terminal: 'bg-black border border-green-500 text-green-400 font-mono px-4 py-2 hover:bg-green-500/10',
  matrix: 'bg-green-500/10 border border-green-500 text-green-400 font-mono px-4 py-2 hover:bg-green-500/20',
  hologram: 'bg-transparent border border-blue-400/50 text-blue-400 px-4 py-2 hover:bg-blue-400/10 backdrop-blur',
  cyber: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2.5 clip-path-cyber hover:from-cyan-400 hover:to-blue-500',
  neon: 'bg-transparent border-2 border-cyan-400 text-cyan-400 px-4 py-2 shadow-neon hover:bg-cyan-400/10'
};

/**
 * Typography styles
 */
export const typographyStyles = {
  font: {
    mono: 'font-mono',
    sans: 'font-sans',
    tech: 'font-tech',
    code: 'font-code'
  },
  size: {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg'
  },
  weight: {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    bold: 'font-bold'
  }
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 right-0 w-80 bg-gray-900 shadow-2xl z-50 transform translate-x-full transition-transform duration-300',
    content: 'h-full p-6 space-y-4',
    navItem: 'block text-gray-300 hover:text-white py-2 transition-colors'
  },
  terminal: {
    container: 'fixed inset-0 bg-black z-50 font-mono opacity-0 pointer-events-none transition-opacity duration-300',
    content: 'h-full p-8 space-y-2 text-green-400',
    navItem: 'block hover:bg-green-500/10 py-1 px-2 transition-colors'
  },
  fullscreen: {
    container: 'fixed inset-0 bg-gray-950 z-50 transform scale-0 transition-transform duration-500 origin-top-right',
    content: 'flex flex-col items-center justify-center h-full space-y-8',
    navItem: 'text-3xl text-gray-300 hover:text-white transition-colors'
  }
};

/**
 * Dev tools styles
 */
export const devToolsStyles = {
  github: 'flex items-center space-x-2 text-gray-400 hover:text-white transition-colors',
  status: 'flex items-center space-x-1 text-sm',
  statusOnline: 'w-2 h-2 bg-green-500 rounded-full animate-pulse',
  statusOffline: 'w-2 h-2 bg-red-500 rounded-full',
  version: 'text-xs text-gray-500 font-mono'
};

/**
 * Search styles
 */
export const searchStyles = {
  container: 'relative',
  input: 'bg-gray-800 text-white placeholder-gray-500 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
  aiButton: 'absolute right-2 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-300',
  shortcut: 'text-xs text-gray-500 absolute right-10 top-1/2 -translate-y-1/2'
};

/**
 * Command palette styles
 */
export const commandPaletteStyles = {
  backdrop: 'fixed inset-0 bg-black/50 backdrop-blur-sm z-50',
  container: 'fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl bg-gray-900 rounded-xl shadow-2xl border border-gray-800',
  input: 'w-full bg-transparent text-white placeholder-gray-500 p-4 border-b border-gray-800 focus:outline-none',
  list: 'max-h-96 overflow-y-auto p-2',
  item: 'flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 cursor-pointer transition-colors'
};

/**
 * Notification styles
 */
export const notificationStyles = {
  badge: 'absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center',
  dropdown: 'absolute top-full right-0 mt-2 w-80 bg-gray-900 rounded-xl shadow-2xl border border-gray-800',
  item: 'p-4 hover:bg-gray-800 transition-colors border-b border-gray-800 last:border-0',
  unread: 'bg-blue-500/5'
};