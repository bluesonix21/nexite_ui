/**
 * @fileoverview Team Members Grid variants configuration
 * Style presets for team member displays
 */

import { TeamMembersVariants, GridLayout, GridStyle, HoverEffect, AvatarStyle } from './types';

/**
 * Layout variants for different grid presentations
 */
export const layoutVariants: Record<GridLayout, any> = {
  grid: {
    container: 'grid',
    item: '',
    imageWrapper: 'mb-4',
    contentWrapper: '',
    nameSize: 'text-lg',
    roleSize: 'text-sm',
    bioSize: 'text-sm'
  },
  
  cards: {
    container: 'grid',
    item: 'bg-white dark:bg-gray-800 rounded-xl p-6',
    imageWrapper: 'mb-4',
    contentWrapper: '',
    nameSize: 'text-xl',
    roleSize: 'text-sm',
    bioSize: 'text-sm'
  },
  
  list: {
    container: 'space-y-4',
    item: 'flex items-center gap-6 bg-white dark:bg-gray-800 rounded-lg p-4',
    imageWrapper: 'flex-shrink-0',
    contentWrapper: 'flex-grow',
    nameSize: 'text-lg',
    roleSize: 'text-sm',
    bioSize: 'text-sm'
  },
  
  minimal: {
    container: 'grid',
    item: 'text-center',
    imageWrapper: 'mb-3',
    contentWrapper: '',
    nameSize: 'text-base',
    roleSize: 'text-xs',
    bioSize: 'text-xs'
  },
  
  detailed: {
    container: 'grid',
    item: 'bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden',
    imageWrapper: 'relative h-64',
    contentWrapper: 'p-6',
    nameSize: 'text-2xl',
    roleSize: 'text-base',
    bioSize: 'text-sm'
  },
  
  circular: {
    container: 'grid',
    item: 'text-center group',
    imageWrapper: 'mb-4 mx-auto',
    contentWrapper: '',
    nameSize: 'text-lg',
    roleSize: 'text-sm',
    bioSize: 'text-xs'
  },
  
  overlapping: {
    container: 'grid',
    item: 'relative',
    imageWrapper: 'relative z-10',
    contentWrapper: 'bg-white dark:bg-gray-800 rounded-xl p-6 pt-20 -mt-16 relative',
    nameSize: 'text-xl',
    roleSize: 'text-sm',
    bioSize: 'text-sm'
  },
  
  masonry: {
    container: 'columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6',
    item: 'break-inside-avoid mb-6 bg-white dark:bg-gray-800 rounded-xl overflow-hidden',
    imageWrapper: '',
    contentWrapper: 'p-4',
    nameSize: 'text-lg',
    roleSize: 'text-sm',
    bioSize: 'text-sm'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<GridStyle, any> = {
  modern: {
    container: '',
    card: 'bg-white dark:bg-gray-800 rounded-xl',
    image: 'w-full h-full object-cover',
    name: 'font-semibold text-gray-900 dark:text-white',
    role: 'text-gray-600 dark:text-gray-400',
    bio: 'text-gray-600 dark:text-gray-300 mt-3',
    social: 'flex gap-3 mt-4',
    socialIcon: 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors',
    badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 px-2 py-1 rounded-full text-xs font-semibold',
    status: 'absolute top-2 right-2 w-3 h-3 rounded-full'
  },
  
  minimal: {
    container: '',
    card: '',
    image: 'w-full h-full object-cover',
    name: 'font-medium text-gray-900 dark:text-white',
    role: 'text-gray-500 dark:text-gray-500',
    bio: 'text-gray-600 dark:text-gray-400 mt-2',
    social: 'flex gap-2 mt-3 justify-center',
    socialIcon: 'text-gray-400 hover:text-gray-700 dark:hover:text-gray-200',
    badge: 'text-blue-600 dark:text-blue-400 text-xs',
    status: 'absolute bottom-0 right-0 w-3 h-3 rounded-full ring-2 ring-white dark:ring-gray-800'
  },
  
  bordered: {
    container: '',
    card: 'border-2 border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800',
    image: 'w-full h-full object-cover',
    name: 'font-bold text-gray-900 dark:text-white',
    role: 'text-gray-600 dark:text-gray-400',
    bio: 'text-gray-600 dark:text-gray-300 mt-3 pt-3 border-t border-gray-200 dark:border-gray-700',
    social: 'flex gap-3 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700',
    socialIcon: 'text-gray-500 hover:text-blue-600 dark:hover:text-blue-400',
    badge: 'border border-blue-600 text-blue-600 px-2 py-1 rounded text-xs font-semibold',
    status: 'absolute top-2 right-2 w-3 h-3 rounded-full'
  },
  
  shadowed: {
    container: '',
    card: 'bg-white dark:bg-gray-900 rounded-2xl shadow-2xl',
    image: 'w-full h-full object-cover',
    name: 'font-bold text-gray-900 dark:text-white',
    role: 'text-blue-600 dark:text-blue-400 font-medium',
    bio: 'text-gray-600 dark:text-gray-300 mt-4',
    social: 'flex gap-4 mt-6',
    socialIcon: 'text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transform hover:scale-110 transition-all',
    badge: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg',
    status: 'absolute top-3 right-3 w-4 h-4 rounded-full shadow-lg'
  },
  
  gradient: {
    container: '',
    card: 'bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl',
    image: 'w-full h-full object-cover',
    name: 'font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent',
    role: 'text-gray-600 dark:text-gray-400',
    bio: 'text-gray-700 dark:text-gray-300 mt-3',
    social: 'flex gap-3 mt-4',
    socialIcon: 'text-gray-500 hover:text-purple-600 dark:hover:text-purple-400',
    badge: 'bg-gradient-to-r from-orange-400 to-pink-400 text-white px-2 py-1 rounded-full text-xs font-bold',
    status: 'absolute top-2 right-2 w-3 h-3 rounded-full'
  },
  
  glassmorphic: {
    container: 'p-4',
    card: 'backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20',
    image: 'w-full h-full object-cover',
    name: 'font-semibold text-gray-900 dark:text-white',
    role: 'text-gray-700 dark:text-gray-300',
    bio: 'text-gray-700 dark:text-gray-300 mt-3',
    social: 'flex gap-3 mt-4',
    socialIcon: 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white',
    badge: 'backdrop-blur bg-white/30 text-gray-900 px-2 py-1 rounded-full text-xs font-medium',
    status: 'absolute top-2 right-2 w-3 h-3 rounded-full backdrop-blur'
  },
  
  neon: {
    container: 'bg-gray-900',
    card: 'bg-gray-900 border border-cyan-500/30 rounded-lg',
    image: 'w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity',
    name: 'font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text',
    role: 'text-gray-400',
    bio: 'text-gray-500 mt-3',
    social: 'flex gap-3 mt-4',
    socialIcon: 'text-cyan-400/50 hover:text-cyan-400 hover:drop-shadow-[0_0_10px_rgba(6,182,212,0.5)] transition-all',
    badge: 'bg-purple-500 text-white px-2 py-1 rounded text-xs font-bold animate-pulse',
    status: 'absolute top-2 right-2 w-3 h-3 rounded-full'
  },
  
  creative: {
    container: '',
    card: 'relative overflow-hidden bg-white dark:bg-gray-800 rounded-3xl',
    image: 'w-full h-full object-cover transform hover:scale-110 transition-transform duration-500',
    name: 'font-black text-gray-900 dark:text-white text-2xl',
    role: 'text-yellow-500 dark:text-yellow-400 font-bold uppercase text-xs tracking-wider',
    bio: 'text-gray-600 dark:text-gray-300 mt-4',
    social: 'flex gap-4 mt-6',
    socialIcon: 'text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:rotate-12 transition-all',
    badge: 'bg-red-500 text-white px-3 py-1 rounded-full text-xs font-black uppercase rotate-3',
    status: 'absolute top-4 right-4 w-4 h-4 rounded-full'
  }
};

/**
 * Hover effect configurations
 */
export const hoverEffectStyles: Record<HoverEffect, any> = {
  none: {
    card: '',
    image: '',
    overlay: ''
  },
  
  lift: {
    card: 'transition-transform duration-300 hover:-translate-y-2',
    image: '',
    overlay: ''
  },
  
  scale: {
    card: 'transition-transform duration-300 hover:scale-105',
    image: '',
    overlay: ''
  },
  
  flip: {
    card: 'transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180',
    image: '',
    overlay: 'absolute inset-0 backface-hidden rotate-y-180'
  },
  
  slide: {
    card: 'relative overflow-hidden',
    image: '',
    overlay: 'absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300'
  },
  
  fade: {
    card: 'relative group',
    image: 'transition-opacity duration-300 group-hover:opacity-75',
    overlay: 'absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300'
  },
  
  rotate: {
    card: 'transition-transform duration-300 hover:rotate-2',
    image: '',
    overlay: ''
  },
  
  glow: {
    card: 'transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]',
    image: '',
    overlay: ''
  }
};

/**
 * Avatar style classes
 */
export const avatarStyleClasses: Record<AvatarStyle, string> = {
  circle: 'rounded-full',
  square: 'rounded-none',
  rounded: 'rounded-lg',
  hexagon: 'hexagon-clip',
  blob: 'blob-clip'
};

/**
 * Avatar size classes
 */
export const avatarSizeClasses = {
  sm: 'w-16 h-16',
  md: 'w-24 h-24',
  lg: 'w-32 h-32',
  xl: 'w-40 h-40',
  '2xl': 'w-48 h-48'
};

/**
 * Status color classes
 */
export const statusColors = {
  online: 'bg-green-500',
  offline: 'bg-gray-400',
  busy: 'bg-red-500',
  away: 'bg-yellow-500'
};

/**
 * Social icon configurations
 */
export const socialIcons = {
  linkedin: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`,
  twitter: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>`,
  github: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
  facebook: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
  instagram: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/></svg>`,
  dribbble: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.392-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4.006-.816zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.633 6.858zm-2.42-9.142c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z"/></svg>`,
  behance: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 1.295.654 1.97 1.867 1.97.894 0 1.527-.4 1.856-1.188l2.032.837zm-7.773-4.02h4.178c-.096-1.018-.683-1.756-1.71-1.756-1.13 0-1.938.738-2.468 1.756zM0 10h6.279c2.709 0 4.624 1.185 4.624 3.885 0 2.031-1.197 3.352-2.906 3.757l3.458 5.358H7.738l-2.969-4.92H3.28V23H0V10zm3.28 5.472h2.336c.974 0 1.542-.422 1.542-1.284 0-.873-.605-1.284-1.64-1.284H3.28v2.568z"/></svg>`,
  website: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>`,
  email: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`
};

/**
 * Spacing classes
 */
export const spacingClasses = {
  none: 'gap-0',
  tight: 'gap-4',
  normal: 'gap-6',
  relaxed: 'gap-8',
  loose: 'gap-12'
};

/**
 * Padding presets
 */
export const paddingPresets = {
  none: '',
  sm: 'py-12 px-4',
  md: 'py-16 px-6',
  lg: 'py-20 px-8',
  xl: 'py-24 px-12'
};

/**
 * Max width classes
 */
export const maxWidthClasses = {
  sm: 'max-w-4xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  '2xl': 'max-w-[1536px]',
  full: 'max-w-full'
};

/**
 * Card shadow classes
 */
export const cardShadowClasses = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl'
};

/**
 * Complete variants export
 */
export const teamMembersVariants: TeamMembersVariants = {
  layout: layoutVariants,
  style: styleVariants,
  hoverEffect: hoverEffectStyles,
  avatarStyle: avatarStyleClasses
};