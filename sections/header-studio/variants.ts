/**
 * @fileoverview Header Studio component variants configuration
 * Styling variants for design studio and creative agency headers
 */

import { 
  HeaderStudioVariant, 
  HeaderStudioStyle,
  HeaderStudioAnimation 
} from './types';

/**
 * Layout variants for different studio presentations
 */
export const layoutVariants: Record<HeaderStudioVariant, any> = {
  creative: {
    container: 'relative',
    wrapper: 'flex items-center justify-between py-6',
    logo: 'flex items-center space-x-3',
    navigation: 'hidden lg:flex items-center space-x-8',
    actions: 'flex items-center space-x-6',
    mobile: 'lg:hidden',
    dropdown: 'absolute top-full left-0 mt-4 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0'
  },
  
  minimal: {
    container: 'relative',
    wrapper: 'flex items-center justify-between py-8',
    logo: 'font-light tracking-wider',
    navigation: 'hidden lg:flex items-center space-x-12',
    actions: 'flex items-center space-x-4',
    mobile: 'lg:hidden',
    dropdown: 'hidden'
  },
  
  bold: {
    container: 'relative overflow-hidden',
    wrapper: 'flex items-center justify-between py-4',
    logo: 'flex items-center space-x-2 font-black uppercase',
    navigation: 'hidden lg:flex items-center space-x-6',
    actions: 'flex items-center space-x-4',
    mobile: 'lg:hidden',
    dropdown: 'absolute top-full left-0 mt-2 w-72 bg-black text-white p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all'
  },
  
  elegant: {
    container: 'relative',
    wrapper: 'flex items-center justify-between py-6',
    logo: 'flex items-center space-x-4 font-serif',
    navigation: 'hidden lg:flex items-center space-x-10',
    actions: 'flex items-center space-x-8',
    mobile: 'lg:hidden',
    dropdown: 'absolute top-full left-0 mt-6 w-80 bg-white shadow-2xl p-8 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500'
  },
  
  experimental: {
    container: 'relative',
    wrapper: 'grid grid-cols-3 items-center py-6',
    logo: 'justify-self-start',
    navigation: 'justify-self-center hidden lg:flex items-center space-x-8',
    actions: 'justify-self-end flex items-center space-x-4',
    mobile: 'lg:hidden col-start-3',
    dropdown: 'fixed top-0 left-0 w-screen h-screen bg-white z-50 hidden group-hover:flex items-center justify-center'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderStudioStyle, any> = {
  light: {
    background: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    border: 'border-gray-200',
    hover: 'hover:text-gray-900',
    accent: 'text-blue-600',
    button: 'bg-gray-900 text-white hover:bg-gray-800',
    dropdown: 'bg-white shadow-xl border border-gray-100'
  },
  
  dark: {
    background: 'bg-gray-900',
    text: 'text-white',
    muted: 'text-gray-400',
    border: 'border-gray-800',
    hover: 'hover:text-white',
    accent: 'text-yellow-400',
    button: 'bg-white text-gray-900 hover:bg-gray-100',
    dropdown: 'bg-gray-800 shadow-2xl border border-gray-700'
  },
  
  monochrome: {
    background: 'bg-black',
    text: 'text-white',
    muted: 'text-gray-500',
    border: 'border-white',
    hover: 'hover:text-gray-300',
    accent: 'text-white',
    button: 'bg-white text-black hover:bg-gray-200',
    dropdown: 'bg-black border-2 border-white'
  },
  
  gradient: {
    background: 'bg-gradient-to-r from-purple-600 via-pink-600 to-red-600',
    text: 'text-white',
    muted: 'text-white/80',
    border: 'border-white/20',
    hover: 'hover:text-white',
    accent: 'text-yellow-300',
    button: 'bg-white/20 backdrop-blur text-white hover:bg-white/30',
    dropdown: 'bg-gradient-to-br from-purple-600 to-pink-600 backdrop-blur'
  },
  
  neon: {
    background: 'bg-black',
    text: 'text-cyan-400',
    muted: 'text-pink-400',
    border: 'border-cyan-400',
    hover: 'hover:text-yellow-400 hover:drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]',
    accent: 'text-yellow-400',
    button: 'bg-cyan-400 text-black hover:bg-yellow-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)]',
    dropdown: 'bg-black border-2 border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.5)]'
  }
};

/**
 * Animation styles for different interaction levels
 */
export const animationStyles: Record<HeaderStudioAnimation, any> = {
  none: {
    logo: '',
    nav: '',
    button: '',
    dropdown: '',
    hover: ''
  },
  
  subtle: {
    logo: 'transition-transform duration-300 hover:scale-105',
    nav: 'transition-colors duration-200',
    button: 'transition-all duration-200',
    dropdown: 'transition-opacity duration-300',
    hover: 'transition-all duration-200'
  },
  
  smooth: {
    logo: 'transition-all duration-500 ease-in-out hover:scale-105',
    nav: 'transition-all duration-300 hover:translate-y-[-2px]',
    button: 'transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg',
    dropdown: 'transition-all duration-500 ease-out',
    hover: 'transition-all duration-300 ease-in-out'
  },
  
  dynamic: {
    logo: 'transition-all duration-300 hover:rotate-3 hover:scale-110',
    nav: 'transition-all duration-200 hover:translate-x-2',
    button: 'transition-all duration-200 hover:scale-105 hover:rotate-1',
    dropdown: 'transition-all duration-400 ease-out animate-slideDown',
    hover: 'transition-all duration-200 hover:skew-x-2'
  },
  
  playful: {
    logo: 'transition-all duration-500 hover:rotate-[360deg] hover:scale-110',
    nav: 'transition-all duration-300 hover:translate-y-[-4px] hover:rotate-2',
    button: 'transition-all duration-300 hover:scale-110 hover:rotate-[-2deg] hover:shadow-2xl',
    dropdown: 'transition-all duration-500 animate-bounce-in',
    hover: 'transition-all duration-300 hover:scale-105 hover:rotate-1'
  }
};

/**
 * Typography styles for studio headers
 */
export const typographyStyles = {
  creative: {
    logo: 'text-2xl font-bold',
    nav: 'text-sm font-medium uppercase tracking-wider',
    button: 'text-sm font-semibold',
    dropdown: 'text-sm',
    heading: 'text-lg font-bold',
    body: 'text-sm'
  },
  
  minimal: {
    logo: 'text-xl font-light tracking-widest',
    nav: 'text-sm font-light tracking-wide',
    button: 'text-xs font-medium tracking-wider uppercase',
    dropdown: 'text-sm font-light',
    heading: 'text-base font-medium',
    body: 'text-sm font-light'
  },
  
  bold: {
    logo: 'text-3xl font-black uppercase',
    nav: 'text-base font-bold uppercase',
    button: 'text-sm font-black uppercase',
    dropdown: 'text-base font-bold',
    heading: 'text-xl font-black uppercase',
    body: 'text-sm font-medium'
  },
  
  elegant: {
    logo: 'text-2xl font-light font-serif italic',
    nav: 'text-sm font-normal',
    button: 'text-xs font-medium tracking-widest uppercase',
    dropdown: 'text-sm font-light',
    heading: 'text-lg font-serif',
    body: 'text-sm font-light leading-relaxed'
  },
  
  experimental: {
    logo: 'text-4xl font-variable',
    nav: 'text-base font-medium',
    button: 'text-sm font-bold',
    dropdown: 'text-2xl font-light',
    heading: 'text-xl font-bold',
    body: 'text-base'
  }
};

/**
 * Portfolio showcase styles
 */
export const portfolioStyles = {
  grid: {
    container: 'grid grid-cols-3 gap-4',
    item: 'aspect-square overflow-hidden rounded-lg group cursor-pointer',
    image: 'w-full h-full object-cover transition-transform duration-500 group-hover:scale-110',
    overlay: 'absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center',
    title: 'text-white font-bold text-lg'
  },
  
  carousel: {
    container: 'flex space-x-4 overflow-x-auto scrollbar-hide',
    item: 'flex-shrink-0 w-64 h-48 rounded-xl overflow-hidden group cursor-pointer',
    image: 'w-full h-full object-cover transition-all duration-500 group-hover:scale-105',
    overlay: 'absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300',
    title: 'absolute bottom-4 left-4 text-white font-semibold'
  },
  
  masonry: {
    container: 'columns-3 gap-4',
    item: 'break-inside-avoid mb-4 rounded-lg overflow-hidden group cursor-pointer',
    image: 'w-full h-auto transition-all duration-500 group-hover:brightness-110',
    overlay: 'absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300',
    title: 'absolute bottom-3 left-3 right-3 text-white font-medium text-sm'
  }
};

/**
 * Service/capability card styles
 */
export const serviceStyles = {
  container: 'grid grid-cols-4 gap-6',
  card: 'group cursor-pointer',
  icon: 'text-3xl mb-3 transition-transform duration-300 group-hover:scale-110',
  title: 'font-semibold mb-2',
  description: 'text-sm opacity-80',
  examples: 'text-xs mt-2 opacity-60'
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 right-0 w-80 bg-white shadow-2xl z-50 transform translate-x-full transition-transform duration-300',
    overlay: 'fixed inset-0 bg-black/50 z-40 opacity-0 invisible transition-opacity duration-300',
    content: 'h-full overflow-y-auto p-8'
  },
  
  fullscreen: {
    container: 'fixed inset-0 bg-white z-50 transform scale-0 transition-transform duration-500 origin-center',
    overlay: 'hidden',
    content: 'h-full flex flex-col items-center justify-center p-8'
  },
  
  minimal: {
    container: 'absolute top-full left-0 right-0 bg-white shadow-lg mt-4 opacity-0 invisible transition-all duration-300',
    overlay: 'fixed inset-0 bg-transparent z-30',
    content: 'p-6'
  }
};

/**
 * Contact CTA styles
 */
export const ctaStyles = {
  button: 'px-8 py-3 rounded-full font-semibold transition-all duration-300',
  link: 'font-medium underline underline-offset-4 transition-all duration-200 hover:underline-offset-8',
  animated: 'relative px-8 py-3 font-semibold overflow-hidden group'
};

/**
 * Award badge styles
 */
export const awardStyles = {
  container: 'flex items-center space-x-4',
  badge: 'flex items-center space-x-2 px-3 py-1 rounded-full bg-black/5 text-sm',
  icon: 'text-lg',
  text: 'font-medium'
};

/**
 * Client logo styles
 */
export const clientStyles = {
  container: 'flex items-center space-x-8 opacity-60',
  logo: 'h-8 w-auto grayscale hover:grayscale-0 transition-all duration-300'
};

/**
 * Background effect configurations
 */
export const backgroundEffects = {
  particles: {
    class: 'absolute inset-0 overflow-hidden pointer-events-none',
    content: '<div class="particles-bg"></div>'
  },
  
  gradient: {
    class: 'absolute inset-0 bg-gradient-to-br opacity-10 pointer-events-none',
    content: ''
  },
  
  mesh: {
    class: 'absolute inset-0 overflow-hidden pointer-events-none',
    content: '<div class="mesh-gradient"></div>'
  },
  
  video: {
    class: 'absolute inset-0 overflow-hidden pointer-events-none',
    content: '<video autoplay muted loop class="w-full h-full object-cover opacity-20"></video>'
  },
  
  canvas: {
    class: 'absolute inset-0 pointer-events-none',
    content: '<canvas id="bg-canvas"></canvas>'
  }
};

/**
 * Cursor effect styles
 */
export const cursorEffects = {
  follow: 'cursor-follower',
  blend: 'mix-blend-difference',
  custom: 'custom-cursor'
};