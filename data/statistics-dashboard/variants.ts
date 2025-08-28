/**
 * @fileoverview Statistics Dashboard component variants and styling configurations
 */

import { DashboardPreset, DashboardLayout, DashboardTheme, WidgetStyle } from './types';

/**
 * Dashboard layout presets
 */
export const layoutPresets: Record<string, DashboardLayout> = {
  grid: {
    type: 'grid',
    columns: 12,
    gap: 'lg',
    breakpoints: {
      mobile: 1,
      tablet: 6,
      desktop: 12
    },
    resizable: false,
    draggable: false,
    compact: false
  },
  
  flex: {
    type: 'flex',
    gap: 'md',
    breakpoints: {
      mobile: 1,
      tablet: 2,
      desktop: 4
    },
    resizable: false,
    draggable: false,
    compact: false
  },
  
  masonry: {
    type: 'masonry',
    columns: 4,
    gap: 'lg',
    breakpoints: {
      mobile: 1,
      tablet: 2,
      desktop: 4
    },
    resizable: false,
    draggable: false,
    compact: true
  },
  
  fixed: {
    type: 'fixed',
    columns: 12,
    gap: 'md',
    resizable: false,
    draggable: false,
    compact: false
  },
  
  responsive: {
    type: 'responsive',
    columns: 12,
    gap: 'lg',
    breakpoints: {
      mobile: 1,
      tablet: 6,
      desktop: 12
    },
    resizable: true,
    draggable: true,
    compact: false
  }
};

/**
 * Dashboard theme presets
 */
export const themePresets: Record<string, DashboardTheme> = {
  light: {
    colorScheme: 'light',
    primaryColor: '#6366f1',
    accentColors: ['#10b981', '#f59e0b', '#ef4444', '#8b5cf6'],
    chartColors: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'],
    successColor: '#10b981',
    warningColor: '#f59e0b',
    errorColor: '#ef4444',
    neutralColor: '#6b7280',
    fontFamily: 'Inter, sans-serif'
  },
  
  dark: {
    colorScheme: 'dark',
    primaryColor: '#818cf8',
    accentColors: ['#34d399', '#fbbf24', '#f87171', '#a78bfa'],
    chartColors: ['#818cf8', '#34d399', '#fbbf24', '#f87171', '#a78bfa', '#f472b6', '#22d3ee', '#a3e635'],
    successColor: '#34d399',
    warningColor: '#fbbf24',
    errorColor: '#f87171',
    neutralColor: '#9ca3af',
    fontFamily: 'Inter, sans-serif'
  },
  
  colorful: {
    colorScheme: 'light',
    primaryColor: '#8b5cf6',
    accentColors: ['#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'],
    chartColors: ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#6366f1', '#84cc16'],
    successColor: '#10b981',
    warningColor: '#f59e0b',
    errorColor: '#ef4444',
    neutralColor: '#6b7280',
    fontFamily: 'Inter, sans-serif'
  },
  
  monochrome: {
    colorScheme: 'light',
    primaryColor: '#111827',
    accentColors: ['#374151', '#6b7280', '#9ca3af', '#d1d5db'],
    chartColors: ['#111827', '#374151', '#6b7280', '#9ca3af', '#d1d5db', '#e5e7eb', '#f3f4f6', '#f9fafb'],
    successColor: '#059669',
    warningColor: '#d97706',
    errorColor: '#dc2626',
    neutralColor: '#6b7280',
    fontFamily: 'Inter, sans-serif'
  }
};

/**
 * Widget style presets
 */
export const widgetStylePresets: Record<string, WidgetStyle> = {
  default: {
    background: 'white',
    border: true,
    shadow: 'sm',
    radius: 'lg',
    padding: 'md',
    glass: false,
    dark: false
  },
  
  minimal: {
    background: 'transparent',
    border: false,
    shadow: 'none',
    radius: 'none',
    padding: 'sm',
    glass: false,
    dark: false
  },
  
  card: {
    background: 'white',
    border: false,
    shadow: 'md',
    radius: 'xl',
    padding: 'lg',
    glass: false,
    dark: false
  },
  
  glass: {
    background: 'white/20',
    border: true,
    shadow: 'xl',
    radius: 'xl',
    padding: 'lg',
    glass: true,
    dark: false
  },
  
  dark: {
    background: 'gray-800',
    border: true,
    shadow: 'lg',
    radius: 'lg',
    padding: 'md',
    glass: false,
    dark: true
  },
  
  flat: {
    background: 'gray-50',
    border: false,
    shadow: 'none',
    radius: 'md',
    padding: 'md',
    glass: false,
    dark: false
  }
};

/**
 * Metric card styles
 */
export const metricCardStyles = {
  default: `
    bg-white dark:bg-gray-800
    border border-gray-200 dark:border-gray-700
    rounded-lg
    p-6
    transition-all duration-300
  `,
  
  minimal: `
    bg-transparent
    p-4
    transition-all duration-300
  `,
  
  colored: `
    bg-gradient-to-br
    text-white
    rounded-xl
    p-6
    shadow-lg
    transition-all duration-300
  `,
  
  glass: `
    bg-white/10 dark:bg-black/10
    backdrop-blur-md
    border border-white/20 dark:border-white/10
    rounded-xl
    p-6
    transition-all duration-300
  `,
  
  neumorphic: `
    bg-gray-100 dark:bg-gray-800
    rounded-xl
    p-6
    shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]
    dark:shadow-[20px_20px_60px_#1a1a1a,-20px_-20px_60px_#2e2e2e]
    transition-all duration-300
  `
};

/**
 * Chart container styles
 */
export const chartContainerStyles = {
  default: `
    bg-white dark:bg-gray-800
    border border-gray-200 dark:border-gray-700
    rounded-lg
    p-4
  `,
  
  minimal: `
    bg-transparent
    p-2
  `,
  
  card: `
    bg-white dark:bg-gray-800
    rounded-xl
    shadow-md
    p-6
  `,
  
  glass: `
    bg-white/10 dark:bg-black/10
    backdrop-blur-md
    border border-white/20 dark:border-white/10
    rounded-xl
    p-6
  `
};

/**
 * Progress bar styles
 */
export const progressBarStyles = {
  default: `
    bg-gray-200 dark:bg-gray-700
    rounded-full
    overflow-hidden
  `,
  
  striped: `
    bg-gray-200 dark:bg-gray-700
    rounded-full
    overflow-hidden
    relative
    after:absolute after:inset-0
    after:bg-stripes after:animate-slide
  `,
  
  gradient: `
    bg-gray-200 dark:bg-gray-700
    rounded-full
    overflow-hidden
  `
};

/**
 * Table styles
 */
export const tableStyles = {
  default: `
    w-full
    divide-y divide-gray-200 dark:divide-gray-700
  `,
  
  striped: `
    w-full
    divide-y divide-gray-200 dark:divide-gray-700
    [&_tbody_tr:nth-child(even)]:bg-gray-50 dark:[&_tbody_tr:nth-child(even)]:bg-gray-800/50
  `,
  
  bordered: `
    w-full
    border border-gray-200 dark:border-gray-700
    divide-y divide-gray-200 dark:divide-gray-700
  `,
  
  hoverable: `
    w-full
    divide-y divide-gray-200 dark:divide-gray-700
    [&_tbody_tr]:hover:bg-gray-50 dark:[&_tbody_tr]:hover:bg-gray-800/50
    [&_tbody_tr]:transition-colors
  `
};

/**
 * Activity feed styles
 */
export const activityStyles = {
  feed: `
    space-y-4
  `,
  
  timeline: `
    relative
    before:absolute before:left-8 before:top-0 before:bottom-0
    before:w-0.5 before:bg-gray-300 dark:before:bg-gray-700
    space-y-6
  `,
  
  compact: `
    divide-y divide-gray-200 dark:divide-gray-700
  `
};

/**
 * Color palettes for charts
 */
export const chartColorPalettes = {
  default: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'],
  pastel: ['#c7d2fe', '#a5f3fc', '#fde68a', '#fca5a5', '#ddd6fe', '#fbcfe8', '#bfdbfe', '#d9f99d'],
  vibrant: ['#4f46e5', '#059669', '#d97706', '#dc2626', '#7c3aed', '#db2777', '#0891b2', '#65a30d'],
  monochrome: ['#111827', '#374151', '#6b7280', '#9ca3af', '#d1d5db', '#e5e7eb', '#f3f4f6', '#f9fafb'],
  ocean: ['#0e7490', '#0891b2', '#06b6d4', '#22d3ee', '#67e8f9', '#a5f3fc', '#cffafe', '#ecfeff'],
  sunset: ['#991b1b', '#dc2626', '#ef4444', '#f87171', '#fca5a5', '#fecaca', '#fee2e2', '#fef2f2'],
  forest: ['#14532d', '#166534', '#15803d', '#16a34a', '#22c55e', '#4ade80', '#86efac', '#bbf7d0']
};

/**
 * Number format utilities
 */
export const formatters = {
  number: (value: number, decimals: number = 0) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  },
  
  currency: (value: number, currency: string = 'USD', decimals: number = 2) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  },
  
  percentage: (value: number, decimals: number = 1) => {
    return `${(value * 100).toFixed(decimals)}%`;
  },
  
  compact: (value: number) => {
    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      compactDisplay: 'short'
    }).format(value);
  },
  
  time: (value: number, unit: string = 'ms') => {
    if (unit === 'ms') {
      if (value < 1000) return `${value}ms`;
      if (value < 60000) return `${(value / 1000).toFixed(1)}s`;
      if (value < 3600000) return `${(value / 60000).toFixed(1)}m`;
      return `${(value / 3600000).toFixed(1)}h`;
    }
    return `${value}${unit}`;
  }
};

/**
 * Chart type icons
 */
export const chartIcons = {
  line: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>
  </svg>`,
  
  bar: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
  </svg>`,
  
  pie: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/>
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/>
  </svg>`,
  
  area: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
  </svg>`,
  
  gauge: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`
};

/**
 * Trend indicators
 */
export const trendIndicators = {
  up: `<svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
  </svg>`,
  
  down: `<svg class="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>
  </svg>`,
  
  neutral: `<svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14"/>
  </svg>`
};

/**
 * Widget icons
 */
export const widgetIcons = {
  metric: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
  </svg>`,
  
  chart: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>
  </svg>`,
  
  table: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
  </svg>`,
  
  list: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/>
  </svg>`,
  
  progress: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`,
  
  activity: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`
};

/**
 * Complete dashboard presets
 */
export const dashboardPresets: Record<string, DashboardPreset> = {
  analytics: {
    name: 'Analytics Dashboard',
    description: 'Comprehensive analytics with metrics and charts',
    config: {
      layout: layoutPresets.grid,
      theme: themePresets.light,
      defaultWidgets: []
    }
  },
  
  sales: {
    name: 'Sales Dashboard',
    description: 'Sales performance metrics and trends',
    config: {
      layout: layoutPresets.responsive,
      theme: themePresets.colorful,
      defaultWidgets: []
    }
  },
  
  marketing: {
    name: 'Marketing Dashboard',
    description: 'Marketing campaign performance',
    config: {
      layout: layoutPresets.masonry,
      theme: themePresets.light,
      defaultWidgets: []
    }
  },
  
  operations: {
    name: 'Operations Dashboard',
    description: 'Operational metrics and KPIs',
    config: {
      layout: layoutPresets.grid,
      theme: themePresets.dark,
      defaultWidgets: []
    }
  },
  
  minimal: {
    name: 'Minimal Dashboard',
    description: 'Clean and simple metrics display',
    config: {
      layout: layoutPresets.flex,
      theme: themePresets.monochrome,
      defaultWidgets: []
    }
  }
};

export const statisticsDashboardVariants = {
  layouts: layoutPresets,
  themes: themePresets,
  widgetStyles: widgetStylePresets,
  presets: dashboardPresets,
  components: {
    metricCards: metricCardStyles,
    chartContainers: chartContainerStyles,
    progressBars: progressBarStyles,
    tables: tableStyles,
    activities: activityStyles,
    colorPalettes: chartColorPalettes,
    formatters,
    icons: {
      charts: chartIcons,
      trends: trendIndicators,
      widgets: widgetIcons
    }
  }
};