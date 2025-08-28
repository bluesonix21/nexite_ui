/**
 * @fileoverview Header Magazine component variants configuration
 * Styling variants for magazine and blog header layouts
 */

import { 
  HeaderMagazineVariant, 
  HeaderMagazineStyle 
} from './types';

/**
 * Layout variants for different magazine presentations
 */
export const layoutVariants: Record<HeaderMagazineVariant, any> = {
  classic: {
    container: 'flex flex-col',
    topBar: 'border-b border-gray-200 py-2',
    mainHeader: 'py-6 border-b-4 border-double border-gray-900',
    navigation: 'py-3 border-b border-gray-200',
    categoriesBar: 'py-2 bg-gray-50',
    breakingNews: 'bg-red-600 text-white py-2',
    logoStyle: 'text-center',
    navStyle: 'flex justify-center space-x-8',
    searchPosition: 'absolute top-4 right-4'
  },
  
  modern: {
    container: 'flex flex-col',
    topBar: 'bg-gray-900 text-white py-2',
    mainHeader: 'py-4',
    navigation: 'flex items-center justify-between',
    categoriesBar: 'border-t border-b border-gray-200 py-3',
    breakingNews: 'bg-gradient-to-r from-red-600 to-red-700 text-white py-2',
    logoStyle: 'flex items-center',
    navStyle: 'flex items-center space-x-6',
    searchPosition: 'relative ml-auto'
  },
  
  newspaper: {
    container: 'flex flex-col',
    topBar: 'border-b border-gray-300 py-1 text-xs',
    mainHeader: 'py-8 border-b-8 border-double border-gray-800',
    navigation: 'bg-gray-900 text-white py-2',
    categoriesBar: 'bg-gray-100 py-2 border-b border-gray-300',
    breakingNews: 'bg-yellow-400 text-black py-2 font-bold',
    logoStyle: 'text-center font-serif',
    navStyle: 'flex justify-center space-x-6 uppercase',
    searchPosition: 'hidden'
  },
  
  minimal: {
    container: 'flex flex-col',
    topBar: 'hidden',
    mainHeader: 'py-6',
    navigation: 'flex items-center justify-between border-b border-gray-200 py-4',
    categoriesBar: 'hidden',
    breakingNews: 'hidden',
    logoStyle: 'font-light',
    navStyle: 'flex items-center space-x-8',
    searchPosition: 'relative'
  },
  
  editorial: {
    container: 'flex flex-col',
    topBar: 'bg-black text-white py-2',
    mainHeader: 'py-8 bg-white',
    navigation: 'border-t border-b-2 border-gray-900 py-3',
    categoriesBar: 'bg-gray-50 py-3',
    breakingNews: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2',
    logoStyle: 'text-center italic',
    navStyle: 'flex justify-center space-x-10 font-serif',
    searchPosition: 'absolute top-6 right-6'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderMagazineStyle, any> = {
  light: {
    background: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50',
    accent: 'text-blue-600',
    categoryBg: 'bg-gray-100',
    searchBg: 'bg-gray-50',
    breakingBg: 'bg-red-600'
  },
  
  dark: {
    background: 'bg-gray-900',
    text: 'text-white',
    muted: 'text-gray-400',
    border: 'border-gray-700',
    hover: 'hover:bg-gray-800',
    accent: 'text-blue-400',
    categoryBg: 'bg-gray-800',
    searchBg: 'bg-gray-800',
    breakingBg: 'bg-red-700'
  },
  
  sepia: {
    background: 'bg-amber-50',
    text: 'text-amber-900',
    muted: 'text-amber-700',
    border: 'border-amber-200',
    hover: 'hover:bg-amber-100',
    accent: 'text-amber-600',
    categoryBg: 'bg-amber-100',
    searchBg: 'bg-amber-100',
    breakingBg: 'bg-amber-800'
  },
  
  contrast: {
    background: 'bg-black',
    text: 'text-white',
    muted: 'text-gray-300',
    border: 'border-white',
    hover: 'hover:bg-gray-900',
    accent: 'text-yellow-400',
    categoryBg: 'bg-gray-900',
    searchBg: 'bg-gray-900',
    breakingBg: 'bg-yellow-400 text-black'
  },
  
  colorful: {
    background: 'bg-gradient-to-br from-purple-50 to-pink-50',
    text: 'text-gray-900',
    muted: 'text-gray-700',
    border: 'border-purple-200',
    hover: 'hover:bg-purple-100',
    accent: 'text-purple-600',
    categoryBg: 'bg-gradient-to-r from-purple-100 to-pink-100',
    searchBg: 'bg-white/80',
    breakingBg: 'bg-gradient-to-r from-purple-600 to-pink-600'
  }
};

/**
 * Category color schemes
 */
export const categoryColors = {
  politics: 'bg-red-500 text-white',
  technology: 'bg-blue-500 text-white',
  business: 'bg-green-500 text-white',
  entertainment: 'bg-purple-500 text-white',
  sports: 'bg-orange-500 text-white',
  health: 'bg-teal-500 text-white',
  science: 'bg-indigo-500 text-white',
  lifestyle: 'bg-pink-500 text-white',
  travel: 'bg-yellow-500 text-white',
  food: 'bg-amber-500 text-white',
  fashion: 'bg-rose-500 text-white',
  culture: 'bg-cyan-500 text-white',
  default: 'bg-gray-500 text-white'
};

/**
 * Typography styles for magazine headers
 */
export const typographyStyles = {
  classic: {
    logo: 'font-serif text-5xl font-bold tracking-tight',
    tagline: 'font-serif text-sm italic text-gray-600 mt-1',
    nav: 'font-serif text-base',
    category: 'font-sans text-sm font-medium uppercase tracking-wide',
    breaking: 'font-sans text-sm font-bold uppercase'
  },
  
  modern: {
    logo: 'font-sans text-3xl font-bold',
    tagline: 'font-sans text-xs text-gray-500 ml-3',
    nav: 'font-sans text-sm font-medium',
    category: 'font-sans text-xs font-semibold uppercase tracking-wider',
    breaking: 'font-sans text-sm'
  },
  
  newspaper: {
    logo: 'font-serif text-6xl font-black uppercase tracking-tighter',
    tagline: 'font-serif text-xs uppercase tracking-widest mt-2',
    nav: 'font-sans text-xs font-bold uppercase tracking-wider',
    category: 'font-sans text-xs uppercase',
    breaking: 'font-sans text-xs uppercase tracking-wide'
  },
  
  minimal: {
    logo: 'font-sans text-2xl font-light tracking-wide',
    tagline: 'font-sans text-xs text-gray-400',
    nav: 'font-sans text-sm',
    category: 'font-sans text-xs uppercase tracking-wider',
    breaking: 'font-sans text-sm'
  },
  
  editorial: {
    logo: 'font-serif text-4xl italic font-light',
    tagline: 'font-serif text-sm italic text-gray-500 mt-2',
    nav: 'font-serif text-base',
    category: 'font-sans text-xs uppercase tracking-widest',
    breaking: 'font-sans text-sm italic'
  }
};

/**
 * Search bar styles
 */
export const searchStyles = {
  classic: 'absolute top-4 right-4 w-64',
  modern: 'relative w-80',
  newspaper: 'hidden',
  minimal: 'relative w-64',
  editorial: 'absolute top-6 right-6 w-72'
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 left-0 w-80 bg-white shadow-2xl z-50 transform -translate-x-full transition-transform',
    overlay: 'fixed inset-0 bg-black/50 z-40 hidden',
    content: 'h-full overflow-y-auto p-6'
  },
  
  dropdown: {
    container: 'absolute top-full left-0 right-0 bg-white shadow-xl border-t',
    overlay: 'fixed inset-0 bg-transparent z-40 hidden',
    content: 'max-h-96 overflow-y-auto p-4'
  },
  
  fullscreen: {
    container: 'fixed inset-0 bg-white z-50 transform scale-0 transition-transform origin-top',
    overlay: 'hidden',
    content: 'h-full overflow-y-auto p-8'
  }
};

/**
 * Newsletter form styles
 */
export const newsletterStyles = {
  container: 'flex items-center space-x-2',
  input: 'flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
  button: 'px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors',
  success: 'text-green-600 text-sm mt-2'
};

/**
 * Breaking news ticker styles
 */
export const breakingNewsStyles = {
  container: 'relative overflow-hidden',
  label: 'inline-block px-3 py-1 bg-black/20 text-white font-bold uppercase text-xs',
  ticker: 'inline-flex animate-scroll-left',
  item: 'whitespace-nowrap px-8'
};

/**
 * Social media icon styles
 */
export const socialIconStyles = {
  facebook: 'text-blue-600',
  twitter: 'text-blue-400',
  instagram: 'text-pink-600',
  linkedin: 'text-blue-700',
  youtube: 'text-red-600',
  pinterest: 'text-red-500',
  tiktok: 'text-black',
  reddit: 'text-orange-600',
  default: 'text-gray-600'
};

/**
 * Mega menu styles
 */
export const megaMenuStyles = {
  container: 'absolute top-full left-0 right-0 bg-white shadow-2xl border-t z-50 hidden group-hover:block',
  content: 'max-w-7xl mx-auto p-8',
  grid: 'grid grid-cols-4 gap-8',
  column: 'space-y-4',
  heading: 'font-bold text-sm uppercase tracking-wider text-gray-900 mb-3',
  link: 'block text-gray-600 hover:text-gray-900 py-1',
  featured: 'bg-gray-50 p-4 rounded-lg'
};

/**
 * Container width styles
 */
export const containerWidths = {
  full: 'w-full',
  boxed: 'max-w-6xl mx-auto',
  wide: 'max-w-7xl mx-auto'
};