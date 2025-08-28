/**
 * @fileoverview Mega Menu Navigation component variants and styling configurations
 */

import { NavigationPreset, NavigationStyle, NavigationLayout } from './types';

/**
 * Navigation style presets
 */
export const navigationStylePresets: Record<string, NavigationStyle> = {
  solid: {
    variant: 'solid',
    colorScheme: 'light',
    height: 'md',
    shadow: 'sm',
    border: 'bottom',
    hoverEffect: 'background',
    activeIndicator: 'underline',
    menuAnimation: 'fade',
    dropdownShadow: 'lg'
  },
  
  minimal: {
    variant: 'minimal',
    colorScheme: 'light',
    height: 'md',
    shadow: 'none',
    border: 'none',
    hoverEffect: 'underline',
    activeIndicator: 'underline',
    menuAnimation: 'fade',
    dropdownShadow: 'md'
  },
  
  glass: {
    variant: 'glass',
    colorScheme: 'dark',
    height: 'lg',
    shadow: 'md',
    border: 'none',
    hoverEffect: 'glow',
    activeIndicator: 'pill',
    menuAnimation: 'slide',
    dropdownShadow: 'xl'
  },
  
  gradient: {
    variant: 'gradient',
    colorScheme: 'dark',
    height: 'lg',
    shadow: 'lg',
    border: 'none',
    hoverEffect: 'scale',
    activeIndicator: 'background',
    menuAnimation: 'scale',
    dropdownShadow: 'xl'
  },
  
  outline: {
    variant: 'outline',
    colorScheme: 'light',
    height: 'md',
    shadow: 'none',
    border: 'full',
    hoverEffect: 'background',
    activeIndicator: 'background',
    menuAnimation: 'slide',
    dropdownShadow: 'lg'
  },
  
  ghost: {
    variant: 'ghost',
    colorScheme: 'auto',
    height: 'md',
    shadow: 'none',
    border: 'none',
    hoverEffect: 'background',
    activeIndicator: 'dot',
    menuAnimation: 'fade',
    dropdownShadow: 'md'
  }
};

/**
 * Layout presets
 */
export const layoutPresets: Record<string, NavigationLayout> = {
  horizontal: {
    type: 'horizontal',
    alignment: 'left',
    sticky: true,
    transparent: false,
    fullWidth: false,
    mobileType: 'drawer',
    mobileBreakpoint: 'lg'
  },
  
  centered: {
    type: 'centered',
    alignment: 'center',
    sticky: false,
    transparent: false,
    fullWidth: false,
    mobileType: 'fullscreen',
    mobileBreakpoint: 'lg'
  },
  
  split: {
    type: 'split',
    alignment: 'justify',
    sticky: true,
    transparent: false,
    fullWidth: true,
    mobileType: 'drawer',
    mobileBreakpoint: 'lg'
  },
  
  vertical: {
    type: 'vertical',
    alignment: 'left',
    sticky: false,
    transparent: false,
    fullWidth: false,
    mobileType: 'accordion',
    mobileBreakpoint: 'md'
  },
  
  sidebar: {
    type: 'sidebar',
    alignment: 'left',
    sticky: true,
    transparent: false,
    fullWidth: false,
    mobileType: 'drawer',
    mobileBreakpoint: 'xl'
  }
};

/**
 * Animation presets
 */
export const animationPresets = {
  none: {
    enabled: false,
    menuAnimation: 'none' as const,
    dropdownDelay: 0,
    hoverAnimation: false,
    mobileAnimation: 'slide' as const,
    scrollAnimation: false
  },
  
  subtle: {
    enabled: true,
    menuAnimation: 'fade' as const,
    dropdownDelay: 200,
    hoverAnimation: true,
    mobileAnimation: 'slide' as const,
    scrollAnimation: false
  },
  
  smooth: {
    enabled: true,
    menuAnimation: 'slide' as const,
    dropdownDelay: 300,
    hoverAnimation: true,
    mobileAnimation: 'push' as const,
    scrollAnimation: true
  },
  
  dynamic: {
    enabled: true,
    menuAnimation: 'scale' as const,
    dropdownDelay: 150,
    hoverAnimation: true,
    mobileAnimation: 'reveal' as const,
    scrollAnimation: true
  },
  
  energetic: {
    enabled: true,
    menuAnimation: 'flip' as const,
    dropdownDelay: 100,
    hoverAnimation: true,
    mobileAnimation: 'slide' as const,
    scrollAnimation: true
  }
};

/**
 * Navigation variant styles
 */
export const navigationVariantStyles = {
  solid: `
    bg-white dark:bg-gray-900
    border-b border-gray-200 dark:border-gray-800
  `,
  
  outline: `
    bg-transparent
    border border-gray-300 dark:border-gray-700
  `,
  
  ghost: `
    bg-transparent
  `,
  
  gradient: `
    bg-gradient-to-r from-purple-600 to-blue-600
    text-white
  `,
  
  glass: `
    bg-white/80 dark:bg-gray-900/80
    backdrop-blur-md
    border-b border-white/20
  `,
  
  minimal: `
    bg-white dark:bg-gray-900
  `
};

/**
 * Menu item styles
 */
export const menuItemStyles = {
  default: `
    px-4 py-2
    text-gray-700 dark:text-gray-300
    hover:text-primary dark:hover:text-primary
    transition-colors
  `,
  
  underline: `
    px-4 py-2
    text-gray-700 dark:text-gray-300
    hover:text-primary dark:hover:text-primary
    relative
    after:absolute after:bottom-0 after:left-0 after:right-0
    after:h-0.5 after:bg-primary
    after:scale-x-0 hover:after:scale-x-100
    after:transition-transform
  `,
  
  background: `
    px-4 py-2
    text-gray-700 dark:text-gray-300
    hover:bg-gray-100 dark:hover:bg-gray-800
    hover:text-primary dark:hover:text-primary
    rounded-lg
    transition-all
  `,
  
  pill: `
    px-4 py-2
    text-gray-700 dark:text-gray-300
    hover:bg-primary hover:text-white
    rounded-full
    transition-all
  `,
  
  glow: `
    px-4 py-2
    text-gray-700 dark:text-gray-300
    hover:text-primary dark:hover:text-primary
    hover:drop-shadow-[0_0_8px_rgba(var(--primary-rgb),0.5)]
    transition-all
  `
};

/**
 * Dropdown styles
 */
export const dropdownStyles = {
  default: `
    bg-white dark:bg-gray-800
    border border-gray-200 dark:border-gray-700
    rounded-lg
    shadow-lg
  `,
  
  glass: `
    bg-white/95 dark:bg-gray-900/95
    backdrop-blur-md
    border border-white/20
    rounded-xl
    shadow-2xl
  `,
  
  minimal: `
    bg-white dark:bg-gray-800
    rounded-lg
    shadow-md
  `,
  
  gradient: `
    bg-gradient-to-br from-white to-gray-50
    dark:from-gray-800 dark:to-gray-900
    border border-gray-200 dark:border-gray-700
    rounded-xl
    shadow-xl
  `
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  drawer: `
    fixed top-0 h-full
    bg-white dark:bg-gray-900
    shadow-2xl
    transform transition-transform
  `,
  
  fullscreen: `
    fixed inset-0
    bg-white dark:bg-gray-900
    z-50
    transform transition-transform
  `,
  
  accordion: `
    bg-white dark:bg-gray-900
    border-t border-gray-200 dark:border-gray-800
  `,
  
  dropdown: `
    absolute top-full left-0 right-0
    bg-white dark:bg-gray-900
    border-b border-gray-200 dark:border-gray-800
    shadow-lg
  `
};

/**
 * Badge styles
 */
export const badgeStyles = {
  default: 'px-1.5 py-0.5 text-xs font-semibold rounded bg-gray-100 text-gray-700',
  new: 'px-1.5 py-0.5 text-xs font-semibold rounded bg-green-100 text-green-700',
  hot: 'px-1.5 py-0.5 text-xs font-semibold rounded bg-red-100 text-red-700',
  beta: 'px-1.5 py-0.5 text-xs font-semibold rounded bg-blue-100 text-blue-700',
  pro: 'px-1.5 py-0.5 text-xs font-semibold rounded bg-purple-100 text-purple-700'
};

/**
 * Theme configurations
 */
export const themeConfigs = {
  light: {
    container: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50',
    dropdown: 'bg-white'
  },
  
  dark: {
    container: 'bg-gray-900',
    text: 'text-white',
    muted: 'text-gray-400',
    border: 'border-gray-800',
    hover: 'hover:bg-gray-800',
    dropdown: 'bg-gray-800'
  },
  
  brand: {
    container: 'bg-primary',
    text: 'text-white',
    muted: 'text-white/80',
    border: 'border-white/20',
    hover: 'hover:bg-white/10',
    dropdown: 'bg-white'
  }
};

/**
 * Complete navigation presets
 */
export const navigationPresets: Record<string, NavigationPreset> = {
  modern: {
    name: 'Modern',
    description: 'Clean modern navigation with subtle animations',
    config: {
      layout: layoutPresets.horizontal,
      style: navigationStylePresets.solid,
      animation: animationPresets.subtle
    }
  },
  
  minimal: {
    name: 'Minimal',
    description: 'Minimalist navigation design',
    config: {
      layout: layoutPresets.horizontal,
      style: navigationStylePresets.minimal,
      animation: animationPresets.none
    }
  },
  
  glass: {
    name: 'Glassmorphism',
    description: 'Frosted glass effect navigation',
    config: {
      layout: layoutPresets.horizontal,
      style: navigationStylePresets.glass,
      animation: animationPresets.smooth
    }
  },
  
  centered: {
    name: 'Centered',
    description: 'Center-aligned navigation',
    config: {
      layout: layoutPresets.centered,
      style: navigationStylePresets.solid,
      animation: animationPresets.subtle
    }
  },
  
  split: {
    name: 'Split',
    description: 'Split navigation with logo in center',
    config: {
      layout: layoutPresets.split,
      style: navigationStylePresets.minimal,
      animation: animationPresets.smooth
    }
  },
  
  sidebar: {
    name: 'Sidebar',
    description: 'Vertical sidebar navigation',
    config: {
      layout: layoutPresets.sidebar,
      style: navigationStylePresets.solid,
      animation: animationPresets.subtle
    }
  },
  
  gradient: {
    name: 'Gradient',
    description: 'Colorful gradient navigation',
    config: {
      layout: layoutPresets.horizontal,
      style: navigationStylePresets.gradient,
      animation: animationPresets.dynamic
    }
  }
};

/**
 * Icon library
 */
export const navigationIcons = {
  menu: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
  </svg>`,
  
  close: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>`,
  
  chevronDown: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
  </svg>`,
  
  search: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
  </svg>`,
  
  user: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
  </svg>`,
  
  cart: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
  </svg>`,
  
  notification: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
  </svg>`,
  
  globe: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
  </svg>`,
  
  moon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
  </svg>`,
  
  sun: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
  </svg>`
};

export const megaMenuVariants = {
  styles: navigationStylePresets,
  layouts: layoutPresets,
  animations: animationPresets,
  presets: navigationPresets,
  components: {
    navigation: navigationVariantStyles,
    menuItems: menuItemStyles,
    dropdowns: dropdownStyles,
    mobileMenues: mobileMenuStyles,
    badges: badgeStyles,
    themes: themeConfigs,
    icons: navigationIcons
  }
};