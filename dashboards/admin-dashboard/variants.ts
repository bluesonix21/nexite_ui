/**
 * @fileoverview Admin Dashboard component variants and styling configurations
 */

import { 
  DashboardTheme, 
  DashboardLayout, 
  QuickAction,
  DashboardWidget 
} from './types';

/**
 * Dashboard themes
 */
export const dashboardThemes: Record<string, DashboardTheme> = {
  light: {
    mode: 'light',
    primaryColor: '#6366f1',
    accentColor: '#10b981',
    background: '#f9fafb',
    surface: '#ffffff',
    border: '#e5e7eb',
    text: {
      primary: '#111827',
      secondary: '#6b7280',
      muted: '#9ca3af'
    },
    charts: {
      colors: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'],
      gridColor: '#e5e7eb',
      axisColor: '#9ca3af'
    }
  },
  
  dark: {
    mode: 'dark',
    primaryColor: '#818cf8',
    accentColor: '#34d399',
    background: '#0f172a',
    surface: '#1e293b',
    border: '#334155',
    text: {
      primary: '#f1f5f9',
      secondary: '#cbd5e1',
      muted: '#94a3b8'
    },
    charts: {
      colors: ['#818cf8', '#34d399', '#fbbf24', '#f87171', '#a78bfa', '#f472b6', '#22d3ee', '#a3e635'],
      gridColor: '#334155',
      axisColor: '#64748b'
    }
  },
  
  midnight: {
    mode: 'dark',
    primaryColor: '#3b82f6',
    accentColor: '#06b6d4',
    background: '#020617',
    surface: '#0f172a',
    border: '#1e293b',
    text: {
      primary: '#f8fafc',
      secondary: '#e2e8f0',
      muted: '#94a3b8'
    },
    charts: {
      colors: ['#3b82f6', '#06b6d4', '#14b8a6', '#22c55e', '#eab308', '#f97316', '#ef4444', '#ec4899'],
      gridColor: '#1e293b',
      axisColor: '#475569'
    }
  },
  
  corporate: {
    mode: 'light',
    primaryColor: '#1e40af',
    accentColor: '#0891b2',
    background: '#f8fafc',
    surface: '#ffffff',
    border: '#cbd5e1',
    text: {
      primary: '#0f172a',
      secondary: '#475569',
      muted: '#94a3b8'
    },
    charts: {
      colors: ['#1e40af', '#0891b2', '#0d9488', '#059669', '#84cc16', '#facc15', '#fb923c', '#dc2626'],
      gridColor: '#e2e8f0',
      axisColor: '#94a3b8'
    }
  }
};

/**
 * Dashboard layouts
 */
export const dashboardLayouts: Record<string, DashboardLayout> = {
  default: {
    type: 'grid',
    columns: 12,
    gap: 'lg',
    responsive: true,
    breakpoints: {
      mobile: 1,
      tablet: 6,
      desktop: 12
    }
  },
  
  compact: {
    type: 'grid',
    columns: 12,
    gap: 'md',
    responsive: true,
    breakpoints: {
      mobile: 1,
      tablet: 4,
      desktop: 12
    }
  },
  
  spacious: {
    type: 'grid',
    columns: 12,
    gap: 'xl',
    responsive: true,
    breakpoints: {
      mobile: 1,
      tablet: 6,
      desktop: 12
    }
  },
  
  flex: {
    type: 'flex',
    gap: 'lg',
    responsive: true
  },
  
  masonry: {
    type: 'masonry',
    columns: 4,
    gap: 'lg',
    responsive: true
  }
};

/**
 * Quick action presets
 */
export const quickActionPresets: QuickAction[] = [
  {
    id: 'add-user',
    label: 'Add User',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
    </svg>`,
    color: 'bg-blue-500',
    description: 'Create a new user account'
  },
  {
    id: 'generate-report',
    label: 'Generate Report',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v1a1 1 0 001 1h4a1 1 0 001-1v-1m3-2V8a2 2 0 00-2-2H8a2 2 0 00-2 2v8m5-4h4"/>
    </svg>`,
    color: 'bg-green-500',
    description: 'Export analytics report'
  },
  {
    id: 'system-backup',
    label: 'Backup',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
    </svg>`,
    color: 'bg-purple-500',
    description: 'Create system backup'
  },
  {
    id: 'send-notification',
    label: 'Send Notification',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
    </svg>`,
    color: 'bg-yellow-500',
    description: 'Broadcast notification',
    badge: { value: '3', color: 'bg-red-500' }
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>`,
    color: 'bg-gray-500',
    description: 'System configuration'
  },
  {
    id: 'deploy',
    label: 'Deploy',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
    </svg>`,
    color: 'bg-indigo-500',
    description: 'Deploy to production'
  }
];

/**
 * Widget style configurations
 */
export const widgetStyles = {
  card: `
    bg-white dark:bg-gray-800
    rounded-xl
    border border-gray-200 dark:border-gray-700
    shadow-sm hover:shadow-md
    transition-all duration-200
    overflow-hidden
  `,
  
  glass: `
    bg-white/80 dark:bg-gray-900/80
    backdrop-blur-lg
    rounded-xl
    border border-gray-200/50 dark:border-gray-700/50
    shadow-lg
    overflow-hidden
  `,
  
  flat: `
    bg-gray-50 dark:bg-gray-900
    rounded-lg
    p-4
    overflow-hidden
  `,
  
  bordered: `
    bg-transparent
    rounded-lg
    border-2 border-gray-300 dark:border-gray-600
    p-4
    overflow-hidden
  `
};

/**
 * Chart configurations
 */
export const chartConfigs = {
  line: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        grid: {
          borderDash: [3, 3]
        }
      }
    }
  },
  
  bar: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        grid: {
          borderDash: [3, 3]
        }
      }
    }
  },
  
  pie: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'right'
      }
    }
  },
  
  area: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        grid: {
          borderDash: [3, 3]
        }
      }
    },
    elements: {
      line: {
        tension: 0.4
      }
    }
  }
};

/**
 * Metric card styles
 */
export const metricStyles = {
  default: {
    container: 'p-6',
    value: 'text-3xl font-bold',
    label: 'text-sm text-gray-500 dark:text-gray-400',
    change: 'text-sm font-medium',
    icon: 'w-12 h-12 rounded-lg flex items-center justify-center'
  },
  
  compact: {
    container: 'p-4',
    value: 'text-2xl font-semibold',
    label: 'text-xs text-gray-500 dark:text-gray-400',
    change: 'text-xs font-medium',
    icon: 'w-10 h-10 rounded-lg flex items-center justify-center'
  },
  
  large: {
    container: 'p-8',
    value: 'text-4xl font-bold',
    label: 'text-base text-gray-500 dark:text-gray-400',
    change: 'text-base font-medium',
    icon: 'w-16 h-16 rounded-xl flex items-center justify-center'
  }
};

/**
 * Status colors
 */
export const statusColors = {
  success: 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20',
  warning: 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20',
  error: 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20',
  info: 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/20',
  default: 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20'
};

/**
 * Priority colors
 */
export const priorityColors = {
  low: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  medium: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
  high: 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
  urgent: 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
};

/**
 * Activity icons
 */
export const activityIcons = {
  user_created: '👤',
  user_updated: '✏️',
  user_deleted: '🗑️',
  login: '🔐',
  logout: '🚪',
  payment: '💳',
  error: '❌',
  warning: '⚠️',
  success: '✅',
  deployment: '🚀',
  backup: '💾',
  email: '📧',
  file: '📁',
  download: '⬇️',
  upload: '⬆️',
  settings: '⚙️'
};

/**
 * Default widget configurations
 */
export const defaultWidgets: DashboardWidget[] = [
  {
    id: 'user-stats',
    type: 'stats',
    title: 'User Statistics',
    size: 'medium',
    position: { x: 0, y: 0, w: 3, h: 2 }
  },
  {
    id: 'revenue',
    type: 'stats',
    title: 'Revenue',
    size: 'medium',
    position: { x: 3, y: 0, w: 3, h: 2 }
  },
  {
    id: 'system-health',
    type: 'stats',
    title: 'System Health',
    size: 'medium',
    position: { x: 6, y: 0, w: 3, h: 2 }
  },
  {
    id: 'notifications',
    type: 'list',
    title: 'Notifications',
    size: 'medium',
    position: { x: 9, y: 0, w: 3, h: 2 }
  },
  {
    id: 'revenue-chart',
    type: 'chart',
    title: 'Revenue Overview',
    size: 'large',
    position: { x: 0, y: 2, w: 8, h: 4 }
  },
  {
    id: 'activities',
    type: 'list',
    title: 'Recent Activities',
    size: 'large',
    position: { x: 8, y: 2, w: 4, h: 4 }
  },
  {
    id: 'tasks',
    type: 'list',
    title: 'Tasks',
    size: 'medium',
    position: { x: 0, y: 6, w: 4, h: 3 }
  },
  {
    id: 'team',
    type: 'list',
    title: 'Team Members',
    size: 'medium',
    position: { x: 4, y: 6, w: 4, h: 3 }
  },
  {
    id: 'traffic',
    type: 'chart',
    title: 'Traffic Sources',
    size: 'medium',
    position: { x: 8, y: 6, w: 4, h: 3 }
  }
];

/**
 * Sample data generators
 */
export const generateSampleActivities = (count: number = 10) => {
  const actions = ['created', 'updated', 'deleted', 'logged in', 'deployed', 'backed up'];
  const targets = ['user account', 'product', 'order', 'server', 'database', 'configuration'];
  const names = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson', 'Tom Brown'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: `activity-${i}`,
    userId: `user-${i}`,
    userName: names[Math.floor(Math.random() * names.length)],
    userAvatar: `https://i.pravatar.cc/150?img=${i + 1}`,
    action: actions[Math.floor(Math.random() * actions.length)],
    target: targets[Math.floor(Math.random() * targets.length)],
    timestamp: new Date(Date.now() - Math.random() * 86400000),
    status: Math.random() > 0.8 ? 'error' : Math.random() > 0.5 ? 'warning' : 'success' as any
  }));
};

export const adminDashboardVariants = {
  themes: dashboardThemes,
  layouts: dashboardLayouts,
  quickActions: quickActionPresets,
  styles: {
    widgets: widgetStyles,
    metrics: metricStyles,
    status: statusColors,
    priority: priorityColors
  },
  charts: chartConfigs,
  icons: activityIcons,
  widgets: defaultWidgets,
  generators: {
    activities: generateSampleActivities
  }
};