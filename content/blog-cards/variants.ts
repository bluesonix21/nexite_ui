/**
 * @fileoverview Blog/Article Cards component variants and styling configurations
 */

import { BlogPreset, CardStyle, CardLayout, ContentDisplay } from './types';

/**
 * Card style presets
 */
export const cardStylePresets: Record<string, CardStyle> = {
  classic: {
    variant: 'classic',
    imagePosition: 'top',
    imageSize: 'md',
    radius: 'lg',
    shadow: 'md',
    border: 'solid',
    hoverEffect: 'lift',
    textAlign: 'left',
    gradientOverlay: false
  },
  
  modern: {
    variant: 'modern',
    imagePosition: 'top',
    imageSize: 'lg',
    radius: 'xl',
    shadow: 'lg',
    border: 'none',
    hoverEffect: 'scale',
    textAlign: 'left',
    gradientOverlay: false
  },
  
  minimal: {
    variant: 'minimal',
    imagePosition: 'none',
    imageSize: 'sm',
    radius: 'none',
    shadow: 'none',
    border: 'none',
    hoverEffect: 'none',
    textAlign: 'left',
    gradientOverlay: false
  },
  
  overlay: {
    variant: 'overlay',
    imagePosition: 'background',
    imageSize: 'cover',
    radius: 'lg',
    shadow: 'xl',
    border: 'none',
    hoverEffect: 'overlay',
    textAlign: 'left',
    gradientOverlay: true
  },
  
  glass: {
    variant: 'glass',
    imagePosition: 'background',
    imageSize: 'cover',
    radius: 'xl',
    shadow: 'xl',
    border: 'none',
    hoverEffect: 'glow',
    textAlign: 'center',
    gradientOverlay: true
  },
  
  neumorphic: {
    variant: 'neumorphic',
    imagePosition: 'top',
    imageSize: 'md',
    radius: 'xl',
    shadow: 'none',
    border: 'none',
    hoverEffect: 'lift',
    textAlign: 'left',
    gradientOverlay: false
  },
  
  material: {
    variant: 'material',
    imagePosition: 'top',
    imageSize: 'lg',
    radius: 'md',
    shadow: 'md',
    border: 'none',
    hoverEffect: 'lift',
    textAlign: 'left',
    gradientOverlay: false
  }
};

/**
 * Layout presets
 */
export const layoutPresets: Record<string, CardLayout> = {
  grid: {
    type: 'grid',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg',
    aspectRatio: 'video',
    featuredFirst: false,
    alternating: false,
    alignment: 'left'
  },
  
  list: {
    type: 'list',
    columns: {
      mobile: 1,
      tablet: 1,
      desktop: 1
    },
    gap: 'md',
    aspectRatio: 'landscape',
    featuredFirst: false,
    alternating: false,
    alignment: 'left'
  },
  
  masonry: {
    type: 'masonry',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg',
    aspectRatio: 'auto',
    featuredFirst: false,
    alternating: false,
    alignment: 'left'
  },
  
  magazine: {
    type: 'magazine',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg',
    aspectRatio: 'auto',
    featuredFirst: true,
    alternating: false,
    alignment: 'left'
  },
  
  minimal: {
    type: 'minimal',
    columns: {
      mobile: 1,
      tablet: 1,
      desktop: 1
    },
    gap: 'xl',
    aspectRatio: 'auto',
    featuredFirst: false,
    alternating: false,
    alignment: 'left'
  },
  
  timeline: {
    type: 'timeline',
    columns: {
      mobile: 1,
      tablet: 1,
      desktop: 1
    },
    gap: 'lg',
    aspectRatio: 'landscape',
    featuredFirst: false,
    alternating: true,
    alignment: 'center'
  },
  
  compact: {
    type: 'compact',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 4
    },
    gap: 'sm',
    aspectRatio: 'square',
    featuredFirst: false,
    alternating: false,
    alignment: 'left'
  }
};

/**
 * Content display presets
 */
export const displayPresets: Record<string, ContentDisplay> = {
  full: {
    showTitle: true,
    titleLines: 2,
    showExcerpt: true,
    excerptLength: 150,
    showAuthor: true,
    authorDisplay: 'both',
    showDate: true,
    dateFormat: 'relative',
    showReadingTime: true,
    showCategories: true,
    showTags: true,
    maxTags: 3,
    showStats: true,
    statsToShow: ['views', 'likes', 'comments'],
    showBadges: true,
    showFormatIcon: true
  },
  
  standard: {
    showTitle: true,
    titleLines: 2,
    showExcerpt: true,
    excerptLength: 120,
    showAuthor: true,
    authorDisplay: 'name',
    showDate: true,
    dateFormat: 'short',
    showReadingTime: true,
    showCategories: true,
    showTags: false,
    showStats: false,
    showBadges: false,
    showFormatIcon: false
  },
  
  minimal: {
    showTitle: true,
    titleLines: 2,
    showExcerpt: false,
    showAuthor: false,
    showDate: true,
    dateFormat: 'relative',
    showReadingTime: false,
    showCategories: false,
    showTags: false,
    showStats: false,
    showBadges: false,
    showFormatIcon: false
  },
  
  detailed: {
    showTitle: true,
    titleLines: 3,
    showExcerpt: true,
    excerptLength: 200,
    showAuthor: true,
    authorDisplay: 'both',
    showDate: true,
    dateFormat: 'long',
    showReadingTime: true,
    showCategories: true,
    showTags: true,
    maxTags: 5,
    showStats: true,
    statsToShow: ['views', 'likes', 'comments', 'shares'],
    showBadges: true,
    showFormatIcon: true
  },
  
  compact: {
    showTitle: true,
    titleLines: 1,
    showExcerpt: false,
    showAuthor: false,
    showDate: false,
    showReadingTime: false,
    showCategories: true,
    showTags: false,
    showStats: false,
    showBadges: false,
    showFormatIcon: false
  }
};

/**
 * Animation presets
 */
export const animationPresets = {
  none: {
    enabled: false
  },
  
  subtle: {
    enabled: true,
    entryAnimation: 'fade' as const,
    stagger: 100,
    hoverAnimation: true,
    imageAnimation: 'none' as const,
    scrollAnimation: false,
    loadingAnimation: 'skeleton' as const
  },
  
  smooth: {
    enabled: true,
    entryAnimation: 'slide' as const,
    stagger: 150,
    hoverAnimation: true,
    imageAnimation: 'zoom' as const,
    scrollAnimation: true,
    loadingAnimation: 'pulse' as const
  },
  
  dynamic: {
    enabled: true,
    entryAnimation: 'scale' as const,
    stagger: 100,
    hoverAnimation: true,
    imageAnimation: 'pan' as const,
    scrollAnimation: true,
    loadingAnimation: 'skeleton' as const
  },
  
  energetic: {
    enabled: true,
    entryAnimation: 'flip' as const,
    stagger: 200,
    hoverAnimation: true,
    imageAnimation: 'parallax' as const,
    scrollAnimation: true,
    loadingAnimation: 'spinner' as const
  }
};

/**
 * Card variant styles
 */
export const cardVariantStyles = {
  classic: `
    bg-white dark:bg-gray-800
    border border-gray-200 dark:border-gray-700
    overflow-hidden
    transition-all duration-300
  `,
  
  modern: `
    bg-white dark:bg-gray-800
    overflow-hidden
    transition-all duration-300
  `,
  
  minimal: `
    bg-transparent
    transition-all duration-300
  `,
  
  overlay: `
    relative
    overflow-hidden
    bg-cover bg-center
    text-white
  `,
  
  glass: `
    bg-white/20 dark:bg-black/20
    backdrop-blur-md
    border border-white/20 dark:border-white/10
    overflow-hidden
  `,
  
  neumorphic: `
    bg-gray-100 dark:bg-gray-800
    shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]
    dark:shadow-[20px_20px_60px_#1a1a1a,-20px_-20px_60px_#2e2e2e]
    overflow-hidden
  `,
  
  material: `
    bg-white dark:bg-gray-800
    overflow-hidden
    transition-all duration-300
  `
};

/**
 * Hover effect styles
 */
export const hoverEffectStyles = {
  none: '',
  
  lift: `
    hover:-translate-y-2
    hover:shadow-2xl
  `,
  
  scale: `
    hover:scale-105
    hover:shadow-xl
  `,
  
  rotate: `
    hover:rotate-1
    hover:shadow-xl
  `,
  
  flip: `
    transform-style: preserve-3d
    hover:rotateY-180
  `,
  
  glow: `
    hover:shadow-[0_0_30px_rgba(var(--primary-rgb),0.3)]
  `,
  
  overlay: `
    hover:before:opacity-100
    before:absolute before:inset-0
    before:bg-gradient-to-t before:from-black/80 before:to-transparent
    before:opacity-0 before:transition-opacity
  `
};

/**
 * Badge styles
 */
export const badgeStyles = {
  featured: 'px-2 py-1 text-xs font-bold bg-yellow-500 text-white rounded',
  new: 'px-2 py-1 text-xs font-bold bg-green-500 text-white rounded',
  sponsored: 'px-2 py-1 text-xs font-bold bg-blue-500 text-white rounded',
  trending: 'px-2 py-1 text-xs font-bold bg-red-500 text-white rounded',
  premium: 'px-2 py-1 text-xs font-bold bg-purple-500 text-white rounded'
};

/**
 * Format icon styles
 */
export const formatIcons = {
  standard: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
  </svg>`,
  
  video: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
  </svg>`,
  
  audio: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>
  </svg>`,
  
  gallery: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
  </svg>`,
  
  quote: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
  </svg>`,
  
  link: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
  </svg>`
};

/**
 * Stat icons
 */
export const statIcons = {
  views: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
  </svg>`,
  
  likes: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
  </svg>`,
  
  comments: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
  </svg>`,
  
  shares: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9.032 4.026a3 3 0 10-4.026-4.026m4.026 4.026a3 3 0 00-4.026-4.026M6 12a3 3 0 110-6 3 3 0 010 6zm12 0a3 3 0 110-6 3 3 0 010 6zm-6 6a3 3 0 110-6 3 3 0 010 6z"/>
  </svg>`
};

/**
 * Theme configurations
 */
export const themeConfigs = {
  light: {
    container: 'bg-gray-50',
    card: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    accent: 'text-primary',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50'
  },
  
  dark: {
    container: 'bg-gray-900',
    card: 'bg-gray-800',
    text: 'text-white',
    muted: 'text-gray-400',
    accent: 'text-primary',
    border: 'border-gray-700',
    hover: 'hover:bg-gray-700'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-purple-50 to-pink-50',
    card: 'bg-white/90 backdrop-blur-sm',
    text: 'text-gray-900',
    muted: 'text-gray-700',
    accent: 'text-purple-600',
    border: 'border-purple-200/50',
    hover: 'hover:bg-white'
  },
  
  auto: {
    container: '',
    card: 'bg-card',
    text: 'text-foreground',
    muted: 'text-muted-foreground',
    accent: 'text-primary',
    border: 'border-border',
    hover: 'hover:bg-muted'
  }
};

/**
 * Loading skeleton styles
 */
export const skeletonStyles = {
  card: `
    animate-pulse
    bg-gray-200 dark:bg-gray-700
    rounded-lg
  `,
  
  image: `
    h-48 w-full
    bg-gray-300 dark:bg-gray-600
    rounded-t-lg
  `,
  
  title: `
    h-6 w-3/4
    bg-gray-300 dark:bg-gray-600
    rounded
    mb-2
  `,
  
  text: `
    h-4 w-full
    bg-gray-300 dark:bg-gray-600
    rounded
    mb-2
  `,
  
  avatar: `
    h-8 w-8
    bg-gray-300 dark:bg-gray-600
    rounded-full
  `
};

/**
 * Complete blog cards presets
 */
export const blogPresets: Record<string, BlogPreset> = {
  modernGrid: {
    name: 'Modern Grid',
    description: 'Clean grid layout with modern cards',
    config: {
      layout: layoutPresets.grid,
      style: cardStylePresets.modern,
      display: displayPresets.standard,
      animation: animationPresets.smooth
    }
  },
  
  minimalList: {
    name: 'Minimal List',
    description: 'Simple list layout with minimal styling',
    config: {
      layout: layoutPresets.list,
      style: cardStylePresets.minimal,
      display: displayPresets.minimal,
      animation: animationPresets.subtle
    }
  },
  
  magazineLayout: {
    name: 'Magazine Layout',
    description: 'Magazine-style layout with featured post',
    config: {
      layout: layoutPresets.magazine,
      style: cardStylePresets.modern,
      display: displayPresets.full,
      animation: animationPresets.dynamic
    }
  },
  
  masonryCards: {
    name: 'Masonry Cards',
    description: 'Pinterest-style masonry layout',
    config: {
      layout: layoutPresets.masonry,
      style: cardStylePresets.material,
      display: displayPresets.standard,
      animation: animationPresets.smooth
    }
  },
  
  overlayCards: {
    name: 'Overlay Cards',
    description: 'Cards with text overlay on images',
    config: {
      layout: layoutPresets.grid,
      style: cardStylePresets.overlay,
      display: displayPresets.minimal,
      animation: animationPresets.dynamic
    }
  },
  
  timeline: {
    name: 'Timeline',
    description: 'Chronological timeline layout',
    config: {
      layout: layoutPresets.timeline,
      style: cardStylePresets.classic,
      display: displayPresets.standard,
      animation: animationPresets.smooth
    }
  },
  
  compactGrid: {
    name: 'Compact Grid',
    description: 'Space-efficient compact grid',
    config: {
      layout: layoutPresets.compact,
      style: cardStylePresets.minimal,
      display: displayPresets.compact,
      animation: animationPresets.subtle
    }
  }
};

export const blogCardsVariants = {
  styles: cardStylePresets,
  layouts: layoutPresets,
  displays: displayPresets,
  animations: animationPresets,
  presets: blogPresets,
  components: {
    cards: cardVariantStyles,
    hovers: hoverEffectStyles,
    badges: badgeStyles,
    formatIcons,
    statIcons,
    themes: themeConfigs,
    skeletons: skeletonStyles
  }
};