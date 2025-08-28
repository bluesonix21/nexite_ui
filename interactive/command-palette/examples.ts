/**
 * @fileoverview Command Palette example configurations
 * Ready-to-use examples for different use cases
 */

import { CommandPaletteProps } from './types';

/**
 * Admin dashboard command palette
 */
export const adminDashboardExample: CommandPaletteProps = {
  commands: [
    {
      id: 'dashboard',
      type: 'navigation',
      label: 'Dashboard',
      description: 'Main dashboard overview',
      icon: 'home',
      href: '/admin',
      shortcut: 'cmd+1',
      featured: true
    },
    {
      id: 'users',
      type: 'navigation',
      label: 'Users',
      description: 'Manage user accounts',
      icon: 'user',
      href: '/admin/users',
      shortcut: 'cmd+2',
      badge: '1,234',
      badgeVariant: 'default'
    },
    {
      id: 'analytics',
      type: 'navigation',
      label: 'Analytics',
      description: 'View site analytics',
      icon: 'chart',
      href: '/admin/analytics',
      shortcut: 'cmd+3'
    },
    {
      id: 'settings',
      type: 'navigation',
      label: 'Settings',
      description: 'System configuration',
      icon: 'settings',
      href: '/admin/settings',
      shortcut: 'cmd+,'
    },
    {
      id: 'create-user',
      type: 'action',
      label: 'Create New User',
      description: 'Add a new user account',
      icon: 'user-plus',
      action: 'createUser',
      shortcut: 'cmd+shift+u'
    },
    {
      id: 'export-data',
      type: 'action',
      label: 'Export Data',
      description: 'Export all data to CSV',
      icon: 'download',
      action: 'exportData',
      shortcut: 'cmd+e'
    },
    {
      id: 'clear-cache',
      type: 'action',
      label: 'Clear Cache',
      description: 'Clear application cache',
      icon: 'trash',
      action: 'clearCache',
      badge: 'Admin',
      badgeVariant: 'danger'
    },
    {
      id: 'toggle-maintenance',
      type: 'action',
      label: 'Toggle Maintenance Mode',
      description: 'Enable/disable maintenance mode',
      icon: 'alert-circle',
      action: 'toggleMaintenance',
      badge: 'Critical',
      badgeVariant: 'danger'
    }
  ],
  groups: [
    {
      id: 'quick-actions',
      label: 'Quick Actions',
      items: [
        {
          id: 'refresh',
          type: 'action',
          label: 'Refresh Data',
          icon: 'refresh',
          action: 'refreshData',
          shortcut: 'cmd+r'
        },
        {
          id: 'search-logs',
          type: 'action',
          label: 'Search Logs',
          icon: 'search',
          action: 'searchLogs',
          shortcut: 'cmd+l'
        }
      ]
    }
  ],
  variant: 'modal',
  style: 'dark',
  placeholder: 'Type a command or search...',
  showShortcuts: true,
  fuzzySearch: true,
  triggerKey: 'cmd+k,ctrl+k'
};

/**
 * Developer tools command palette
 */
export const developerToolsExample: CommandPaletteProps = {
  commands: [
    {
      id: 'new-file',
      type: 'action',
      label: 'New File',
      description: 'Create a new file',
      icon: 'file-plus',
      action: 'newFile',
      shortcut: 'cmd+n'
    },
    {
      id: 'open-file',
      type: 'action',
      label: 'Open File',
      description: 'Open existing file',
      icon: 'folder',
      action: 'openFile',
      shortcut: 'cmd+o'
    },
    {
      id: 'save-file',
      type: 'action',
      label: 'Save File',
      description: 'Save current file',
      icon: 'save',
      action: 'saveFile',
      shortcut: 'cmd+s'
    },
    {
      id: 'git-commit',
      type: 'action',
      label: 'Git: Commit',
      description: 'Commit staged changes',
      icon: 'git-commit',
      action: 'gitCommit',
      shortcut: 'cmd+shift+c'
    },
    {
      id: 'git-push',
      type: 'action',
      label: 'Git: Push',
      description: 'Push to remote',
      icon: 'git-push',
      action: 'gitPush',
      shortcut: 'cmd+shift+p'
    },
    {
      id: 'terminal',
      type: 'action',
      label: 'Open Terminal',
      description: 'Open integrated terminal',
      icon: 'terminal',
      action: 'openTerminal',
      shortcut: 'ctrl+`'
    },
    {
      id: 'format',
      type: 'action',
      label: 'Format Document',
      description: 'Format current document',
      icon: 'code',
      action: 'formatDocument',
      shortcut: 'shift+alt+f'
    },
    {
      id: 'find-replace',
      type: 'action',
      label: 'Find and Replace',
      description: 'Find and replace text',
      icon: 'search',
      action: 'findReplace',
      shortcut: 'cmd+f'
    }
  ],
  variant: 'vscode',
  style: 'terminal',
  placeholder: 'Show All Commands',
  showShortcuts: true,
  fuzzySearch: true,
  triggerKey: 'cmd+shift+p,ctrl+shift+p',
  footer: {
    left: 'Terminal Style',
    right: 'v1.0.0'
  }
};

/**
 * E-commerce command palette
 */
export const ecommerceExample: CommandPaletteProps = {
  commands: [
    {
      id: 'search-products',
      type: 'search',
      label: 'Search Products',
      description: 'Find products in catalog',
      icon: 'search',
      action: 'searchProducts',
      shortcut: 'cmd+f',
      featured: true
    },
    {
      id: 'view-orders',
      type: 'navigation',
      label: 'View Orders',
      description: 'See all orders',
      icon: 'shopping-bag',
      href: '/orders',
      badge: '5 new',
      badgeVariant: 'primary'
    },
    {
      id: 'add-product',
      type: 'action',
      label: 'Add New Product',
      description: 'Add product to inventory',
      icon: 'plus',
      action: 'addProduct',
      shortcut: 'cmd+shift+a'
    },
    {
      id: 'discount-codes',
      type: 'navigation',
      label: 'Discount Codes',
      description: 'Manage discount codes',
      icon: 'tag',
      href: '/discounts'
    },
    {
      id: 'customers',
      type: 'navigation',
      label: 'Customers',
      description: 'View customer list',
      icon: 'users',
      href: '/customers',
      badge: '10,543',
      badgeVariant: 'default'
    },
    {
      id: 'inventory',
      type: 'navigation',
      label: 'Inventory',
      description: 'Manage stock levels',
      icon: 'package',
      href: '/inventory',
      badge: 'Low stock',
      badgeVariant: 'warning'
    },
    {
      id: 'reports',
      type: 'navigation',
      label: 'Sales Reports',
      description: 'View sales analytics',
      icon: 'chart',
      href: '/reports'
    }
  ],
  groups: [
    {
      id: 'recent-orders',
      label: 'Recent Orders',
      items: [
        {
          id: 'order-1234',
          type: 'recent',
          label: 'Order #1234',
          description: '$599.00 - Processing',
          icon: 'shopping-bag',
          href: '/orders/1234'
        },
        {
          id: 'order-1233',
          type: 'recent',
          label: 'Order #1233',
          description: '$89.99 - Shipped',
          icon: 'shopping-bag',
          href: '/orders/1233'
        }
      ]
    }
  ],
  variant: 'modal',
  style: 'modern',
  placeholder: 'Search products, orders, customers...',
  showShortcuts: true,
  showRecent: true,
  fuzzySearch: true
};

/**
 * Content management command palette
 */
export const cmsExample: CommandPaletteProps = {
  commands: [
    {
      id: 'new-post',
      type: 'action',
      label: 'New Post',
      description: 'Create a new blog post',
      icon: 'pencil',
      action: 'createPost',
      shortcut: 'cmd+n',
      featured: true
    },
    {
      id: 'new-page',
      type: 'action',
      label: 'New Page',
      description: 'Create a new page',
      icon: 'document',
      action: 'createPage'
    },
    {
      id: 'media-library',
      type: 'navigation',
      label: 'Media Library',
      description: 'Manage images and files',
      icon: 'image',
      href: '/media'
    },
    {
      id: 'posts',
      type: 'navigation',
      label: 'All Posts',
      description: 'View all blog posts',
      icon: 'list',
      href: '/posts',
      badge: '156',
      badgeVariant: 'default'
    },
    {
      id: 'pages',
      type: 'navigation',
      label: 'All Pages',
      description: 'View all pages',
      icon: 'document',
      href: '/pages'
    },
    {
      id: 'categories',
      type: 'navigation',
      label: 'Categories',
      description: 'Manage categories',
      icon: 'folder',
      href: '/categories'
    },
    {
      id: 'tags',
      type: 'navigation',
      label: 'Tags',
      description: 'Manage tags',
      icon: 'tag',
      href: '/tags'
    },
    {
      id: 'publish',
      type: 'action',
      label: 'Publish Changes',
      description: 'Publish all pending changes',
      icon: 'upload',
      action: 'publishChanges',
      badge: '3 pending',
      badgeVariant: 'warning'
    }
  ],
  variant: 'notion',
  style: 'elegant',
  placeholder: 'Search or type a command...',
  showShortcuts: true,
  fuzzySearch: true,
  emptyState: {
    icon: 'search',
    title: 'No matching content',
    description: 'Try a different search term'
  }
};

/**
 * Project management command palette
 */
export const projectManagementExample: CommandPaletteProps = {
  commands: [
    {
      id: 'new-task',
      type: 'action',
      label: 'Create Task',
      description: 'Add a new task',
      icon: 'check-square',
      action: 'createTask',
      shortcut: 'cmd+t',
      featured: true
    },
    {
      id: 'new-project',
      type: 'action',
      label: 'Create Project',
      description: 'Start a new project',
      icon: 'folder-plus',
      action: 'createProject',
      shortcut: 'cmd+shift+p'
    },
    {
      id: 'assign-task',
      type: 'action',
      label: 'Assign Task',
      description: 'Assign task to team member',
      icon: 'user-plus',
      action: 'assignTask'
    },
    {
      id: 'my-tasks',
      type: 'navigation',
      label: 'My Tasks',
      description: 'View assigned tasks',
      icon: 'list',
      href: '/tasks',
      badge: '12',
      badgeVariant: 'primary'
    },
    {
      id: 'projects',
      type: 'navigation',
      label: 'Projects',
      description: 'View all projects',
      icon: 'folder',
      href: '/projects'
    },
    {
      id: 'team',
      type: 'navigation',
      label: 'Team',
      description: 'View team members',
      icon: 'users',
      href: '/team'
    },
    {
      id: 'calendar',
      type: 'navigation',
      label: 'Calendar',
      description: 'View project calendar',
      icon: 'calendar',
      href: '/calendar'
    },
    {
      id: 'reports',
      type: 'navigation',
      label: 'Reports',
      description: 'View project reports',
      icon: 'chart',
      href: '/reports'
    }
  ],
  variant: 'slack',
  style: 'playful',
  placeholder: 'Jump to...',
  showShortcuts: true,
  fuzzySearch: true,
  triggerKey: 'cmd+j,ctrl+j'
};

/**
 * All examples export
 */
export const commandPaletteExamples = {
  adminDashboard: adminDashboardExample,
  developerTools: developerToolsExample,
  ecommerce: ecommerceExample,
  cms: cmsExample,
  projectManagement: projectManagementExample
};