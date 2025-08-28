/**
 * @fileoverview Data Table variants configuration
 * Style presets for data tables
 */

import { DataTableVariants, TableLayout, TableStyle } from './types';

/**
 * Layout variants for different table presentations
 */
export const layoutVariants: Record<TableLayout, any> = {
  default: {
    container: 'w-full overflow-x-auto',
    table: 'w-full',
    header: '',
    headerCell: 'px-6 py-3 text-left text-xs font-medium uppercase tracking-wider',
    body: 'divide-y divide-gray-200 dark:divide-gray-700',
    row: '',
    cell: 'px-6 py-4 whitespace-nowrap',
    footer: ''
  },
  
  compact: {
    container: 'w-full overflow-x-auto',
    table: 'w-full',
    header: '',
    headerCell: 'px-4 py-2 text-left text-xs font-medium uppercase tracking-wider',
    body: 'divide-y divide-gray-200 dark:divide-gray-700',
    row: '',
    cell: 'px-4 py-2 whitespace-nowrap text-sm',
    footer: ''
  },
  
  comfortable: {
    container: 'w-full overflow-x-auto',
    table: 'w-full',
    header: '',
    headerCell: 'px-8 py-5 text-left text-sm font-semibold',
    body: 'divide-y divide-gray-200 dark:divide-gray-700',
    row: '',
    cell: 'px-8 py-6 whitespace-nowrap',
    footer: ''
  },
  
  striped: {
    container: 'w-full overflow-x-auto',
    table: 'w-full',
    header: '',
    headerCell: 'px-6 py-3 text-left text-xs font-medium uppercase tracking-wider',
    body: '',
    row: 'even:bg-gray-50 dark:even:bg-gray-800/50',
    cell: 'px-6 py-4 whitespace-nowrap',
    footer: ''
  },
  
  bordered: {
    container: 'w-full overflow-x-auto border border-gray-200 dark:border-gray-700 rounded-lg',
    table: 'w-full',
    header: 'border-b border-gray-200 dark:border-gray-700',
    headerCell: 'px-6 py-3 text-left text-xs font-medium uppercase tracking-wider border-r last:border-r-0 border-gray-200 dark:border-gray-700',
    body: '',
    row: 'border-b last:border-b-0 border-gray-200 dark:border-gray-700',
    cell: 'px-6 py-4 whitespace-nowrap border-r last:border-r-0 border-gray-200 dark:border-gray-700',
    footer: 'border-t border-gray-200 dark:border-gray-700'
  },
  
  borderless: {
    container: 'w-full overflow-x-auto',
    table: 'w-full',
    header: '',
    headerCell: 'px-6 py-3 text-left text-xs font-medium uppercase tracking-wider',
    body: '',
    row: '',
    cell: 'px-6 py-4 whitespace-nowrap',
    footer: ''
  },
  
  cards: {
    container: 'w-full',
    table: 'hidden lg:table w-full',
    header: '',
    headerCell: 'px-6 py-3 text-left text-xs font-medium uppercase tracking-wider',
    body: 'divide-y divide-gray-200 dark:divide-gray-700',
    row: '',
    cell: 'px-6 py-4 whitespace-nowrap',
    footer: '',
    mobileCard: 'lg:hidden space-y-4'
  },
  
  list: {
    container: 'w-full',
    table: 'hidden lg:table w-full',
    header: '',
    headerCell: 'px-6 py-3 text-left text-xs font-medium uppercase tracking-wider',
    body: 'divide-y divide-gray-200 dark:divide-gray-700',
    row: '',
    cell: 'px-6 py-4 whitespace-nowrap',
    footer: '',
    mobileList: 'lg:hidden divide-y divide-gray-200 dark:divide-gray-700'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<TableStyle, any> = {
  modern: {
    container: 'bg-white dark:bg-gray-800 shadow rounded-lg',
    table: '',
    header: 'bg-gray-50 dark:bg-gray-900',
    headerCell: 'text-gray-500 dark:text-gray-400',
    headerSortIcon: 'ml-2 text-gray-400',
    body: 'bg-white dark:bg-gray-800',
    row: 'hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors',
    cell: 'text-gray-900 dark:text-white',
    footer: 'bg-gray-50 dark:bg-gray-900',
    pagination: 'bg-white dark:bg-gray-800 px-4 py-3 border-t border-gray-200 dark:border-gray-700',
    searchInput: 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-lg',
    toolbar: 'bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4'
  },
  
  minimal: {
    container: '',
    table: '',
    header: '',
    headerCell: 'text-gray-700 dark:text-gray-300',
    headerSortIcon: 'ml-1 text-gray-400',
    body: '',
    row: 'hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors',
    cell: 'text-gray-900 dark:text-white',
    footer: '',
    pagination: 'py-3',
    searchInput: 'border-0 border-b-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 bg-transparent',
    toolbar: 'pb-4 mb-4 border-b border-gray-200 dark:border-gray-700'
  },
  
  rounded: {
    container: 'bg-white dark:bg-gray-800 shadow-lg rounded-2xl overflow-hidden',
    table: '',
    header: 'bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800',
    headerCell: 'text-gray-600 dark:text-gray-300',
    headerSortIcon: 'ml-2 text-gray-400',
    body: '',
    row: 'hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors',
    cell: 'text-gray-900 dark:text-white',
    footer: 'bg-gray-50 dark:bg-gray-900',
    pagination: 'bg-gray-50 dark:bg-gray-900 px-6 py-4',
    searchInput: 'rounded-full bg-gray-100 dark:bg-gray-700 border-0',
    toolbar: 'bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6 rounded-t-2xl'
  },
  
  shadowed: {
    container: 'bg-white dark:bg-gray-900 shadow-2xl rounded-xl',
    table: '',
    header: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white',
    headerCell: 'text-white',
    headerSortIcon: 'ml-2 text-white/70',
    body: '',
    row: 'hover:shadow-md hover:scale-[1.01] transition-all',
    cell: 'text-gray-900 dark:text-white',
    footer: 'bg-gray-100 dark:bg-gray-800',
    pagination: 'bg-gray-100 dark:bg-gray-800 px-6 py-4',
    searchInput: 'shadow-inner bg-gray-100 dark:bg-gray-800 border-0 rounded-lg',
    toolbar: 'bg-white dark:bg-gray-900 p-6 border-b border-gray-200 dark:border-gray-700'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-xl',
    table: '',
    header: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
    headerCell: 'text-white',
    headerSortIcon: 'ml-2 text-white/80',
    body: 'bg-white/50 dark:bg-gray-800/50',
    row: 'hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 transition-all',
    cell: 'text-gray-900 dark:text-white',
    footer: '',
    pagination: 'bg-white/50 dark:bg-gray-800/50 px-6 py-4',
    searchInput: 'bg-white/50 dark:bg-gray-800/50 backdrop-blur border border-purple-200 dark:border-purple-700 rounded-lg',
    toolbar: 'bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6'
  },
  
  glassmorphic: {
    container: 'backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20',
    table: '',
    header: 'backdrop-blur-lg bg-white/20 dark:bg-gray-800/20',
    headerCell: 'text-gray-700 dark:text-gray-200',
    headerSortIcon: 'ml-2 text-gray-500',
    body: '',
    row: 'hover:bg-white/20 dark:hover:bg-gray-700/20 transition-colors',
    cell: 'text-gray-900 dark:text-white',
    footer: 'backdrop-blur-lg bg-white/20 dark:bg-gray-800/20',
    pagination: 'backdrop-blur-lg bg-white/20 dark:bg-gray-800/20 px-6 py-4',
    searchInput: 'backdrop-blur bg-white/30 dark:bg-gray-800/30 border border-white/30 rounded-lg',
    toolbar: 'backdrop-blur-lg bg-white/20 dark:bg-gray-800/20 p-6'
  },
  
  neon: {
    container: 'bg-gray-900 rounded-lg border border-cyan-500/30',
    table: '',
    header: 'bg-gray-900 border-b border-cyan-500/30',
    headerCell: 'text-cyan-400',
    headerSortIcon: 'ml-2 text-cyan-500',
    body: 'bg-gray-900',
    row: 'hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:bg-cyan-900/20 transition-all border-b border-cyan-500/10',
    cell: 'text-gray-100',
    footer: 'bg-gray-900 border-t border-cyan-500/30',
    pagination: 'bg-gray-900 px-6 py-4 border-t border-cyan-500/30',
    searchInput: 'bg-gray-800 border border-cyan-500/30 text-cyan-400 placeholder-cyan-400/50 focus:shadow-[0_0_10px_rgba(6,182,212,0.5)] rounded',
    toolbar: 'bg-gray-900 p-4 border-b border-cyan-500/30'
  },
  
  brutalist: {
    container: 'bg-white dark:bg-black border-4 border-black dark:border-white',
    table: '',
    header: 'bg-yellow-400 dark:bg-purple-600 border-b-4 border-black dark:border-white',
    headerCell: 'text-black dark:text-white font-black uppercase',
    headerSortIcon: 'ml-2',
    body: 'bg-white dark:bg-black',
    row: 'hover:bg-red-400 dark:hover:bg-green-400 hover:text-white dark:hover:text-black transition-all border-b-2 border-black dark:border-white',
    cell: 'text-black dark:text-white font-bold',
    footer: 'bg-yellow-400 dark:bg-purple-600 border-t-4 border-black dark:border-white',
    pagination: 'bg-yellow-400 dark:bg-purple-600 px-6 py-4 font-black',
    searchInput: 'border-4 border-black dark:border-white bg-white dark:bg-black font-bold uppercase',
    toolbar: 'bg-yellow-400 dark:bg-purple-600 p-4 border-b-4 border-black dark:border-white'
  }
};

/**
 * Status color mappings
 */
export const statusColors = {
  active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  inactive: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  error: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  warning: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  info: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
};

/**
 * Action button styles
 */
export const actionButtonStyles = {
  view: 'text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300',
  edit: 'text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-300',
  delete: 'text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300',
  default: 'text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-300'
};

/**
 * Complete variants export
 */
export const dataTableVariants: DataTableVariants = {
  layout: layoutVariants,
  style: styleVariants
};