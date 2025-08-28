/**
 * @component Command Palette
 * @description Spotlight-style search and command interface with fuzzy search and keyboard navigation
 * @category interactive
 * @usage search, commands, navigation, quick-actions, spotlight, shortcuts
 * @style modern, minimal, glassmorphic, dark, terminal, elegant, playful, neon
 * @responsive mobile-first design, adaptive layouts, touch-friendly
 * @dependencies tailwindcss, JavaScript for interactivity
 * @keywords command, palette, search, spotlight, alfred, quick-action, shortcut, navigation
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { commandPaletteTemplate } from './template';
import { CommandPaletteProps } from './types';
import { paletteVariants } from './variants';

export const commandPaletteComponent: NexiteComponent<CommandPaletteProps> = {
  // Basic Information
  id: 'nx-interactive-command-palette',
  label: 'Command Palette',
  category: 'interactive',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="14" rx="2" ry="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>`,
  description: 'Spotlight-style search and command interface with fuzzy search and keyboard navigation',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A sophisticated command palette component inspired by Spotlight, Alfred, and VS Code. Features fuzzy search, keyboard navigation, command shortcuts, recent items, AI suggestions, grouped commands, modal/inline modes, and extensive customization. Perfect for power users, productivity tools, and modern web applications requiring quick command access.',
    keywords: [
      // Primary keywords
      'command', 'palette', 'search', 'spotlight', 'alfred', 'quick-action',
      
      // Feature keywords
      'fuzzy-search', 'keyboard-navigation', 'shortcuts', 'commands', 'actions',
      'quick-access', 'productivity', 'power-user', 'command-bar', 'omnibar',
      
      // UI keywords
      'modal', 'overlay', 'dropdown', 'search-box', 'command-menu',
      'action-menu', 'quick-launcher', 'universal-search', 'global-search',
      
      // Style keywords
      'modern', 'minimal', 'glassmorphic', 'dark', 'terminal', 'elegant',
      'playful', 'neon', 'spotlight-style', 'alfred-style', 'vscode-style',
      
      // Use case keywords
      'navigation', 'search', 'shortcuts', 'productivity', 'efficiency',
      'quick-actions', 'command-execution', 'app-launcher', 'task-runner'
    ],
    
    useCases: [
      'search', 'commands', 'navigation', 'quick-actions', 'spotlight',
      'shortcuts', 'productivity-tools', 'admin-panels', 'dashboards',
      'developer-tools', 'content-management', 'app-launcher'
    ],
    
    styles: [
      'modern', 'minimal', 'glassmorphic', 'dark', 'terminal',
      'elegant', 'playful', 'neon'
    ],
    
    variants: [
      'modal', 'inline', 'dropdown', 'spotlight', 'alfred',
      'vscode', 'slack', 'notion'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'Add command palette',
      'Create search interface',
      'Add quick actions',
      'Create spotlight search',
      'Add keyboard shortcuts',
      'Create command menu',
      'Add universal search',
      'Create action palette',
      'Add productivity tools',
      'Create quick launcher',
      'Add omnibar',
      'Create command bar'
    ],
    
    industries: [
      'technology', 'saas', 'productivity', 'developer-tools', 'enterprise',
      'dashboard', 'admin-panel', 'content-management', 'project-management'
    ]
  },

  // Template & Rendering
  template: commandPaletteTemplate,
  
  // Default Props
  defaultProps: {
    commands: [
      {
        id: 'home',
        type: 'navigation',
        label: 'Go to Home',
        description: 'Navigate to homepage',
        icon: 'home',
        href: '/',
        shortcut: 'cmd+h',
        keywords: ['home', 'main', 'index']
      },
      {
        id: 'search',
        type: 'action',
        label: 'Search',
        description: 'Search for content',
        icon: 'search',
        action: 'openSearch',
        shortcut: 'cmd+f',
        keywords: ['find', 'search', 'look']
      },
      {
        id: 'settings',
        type: 'navigation',
        label: 'Settings',
        description: 'Open settings panel',
        icon: 'settings',
        href: '/settings',
        shortcut: 'cmd+,',
        keywords: ['preferences', 'config', 'options']
      },
      {
        id: 'profile',
        type: 'navigation',
        label: 'Profile',
        description: 'View your profile',
        icon: 'user',
        href: '/profile',
        keywords: ['account', 'user', 'me']
      },
      {
        id: 'docs',
        type: 'navigation',
        label: 'Documentation',
        description: 'Read the documentation',
        icon: 'document',
        href: '/docs',
        badge: 'New',
        badgeVariant: 'primary',
        keywords: ['help', 'guide', 'manual']
      }
    ],
    variant: 'modal',
    style: 'modern',
    searchBehavior: 'instant',
    placeholder: 'Search for commands...',
    showSearchIcon: true,
    showShortcuts: true,
    showRecent: false,
    showSuggestions: false,
    fuzzySearch: true,
    maxResults: 10,
    keyboardNav: true,
    triggerKey: 'cmd+k,ctrl+k',
    showTriggerHint: true,
    autoFocus: true,
    closeOnSelect: true,
    closeOnEscape: true,
    closeOnOutsideClick: true,
    showFooter: true,
    backdrop: 'blur',
    animated: true,
    animationType: 'scale',
    width: 'lg',
    maxHeight: 'lg'
  },

  // Variants Configuration
  variants: paletteVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: false,
    animations: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: ['commands'],

  // Preview Configuration
  preview: {
    demoProps: {
      commands: [
        {
          id: 'dashboard',
          type: 'navigation',
          label: 'Dashboard',
          description: 'View your dashboard',
          icon: 'home',
          href: '/dashboard',
          shortcut: 'cmd+d',
          featured: true
        },
        {
          id: 'create-project',
          type: 'action',
          label: 'Create New Project',
          description: 'Start a new project',
          icon: 'folder',
          action: 'createProject',
          shortcut: 'cmd+n',
          badge: 'Pro',
          badgeVariant: 'primary'
        },
        {
          id: 'search-files',
          type: 'search',
          label: 'Search Files',
          description: 'Find files in your workspace',
          icon: 'search',
          action: 'searchFiles',
          shortcut: 'cmd+p'
        },
        {
          id: 'separator-1',
          type: 'separator',
          label: ''
        },
        {
          id: 'invite-team',
          type: 'action',
          label: 'Invite Team Members',
          description: 'Add people to your workspace',
          icon: 'user',
          action: 'inviteTeam',
          badge: '3 pending',
          badgeVariant: 'warning'
        },
        {
          id: 'notifications',
          type: 'navigation',
          label: 'Notifications',
          description: 'View all notifications',
          icon: 'bell',
          href: '/notifications',
          badge: '12',
          badgeVariant: 'danger'
        },
        {
          id: 'separator-2',
          type: 'separator',
          label: ''
        },
        {
          id: 'docs',
          type: 'navigation',
          label: 'Documentation',
          description: 'Read the docs',
          icon: 'document',
          href: '/docs',
          shortcut: 'cmd+?'
        },
        {
          id: 'support',
          type: 'navigation',
          label: 'Support',
          description: 'Get help from our team',
          icon: 'help-circle',
          href: '/support'
        },
        {
          id: 'logout',
          type: 'action',
          label: 'Sign Out',
          description: 'Sign out of your account',
          icon: 'logout',
          action: 'signOut',
          shortcut: 'cmd+shift+q'
        }
      ],
      groups: [
        {
          id: 'quick-actions',
          label: 'Quick Actions',
          items: [
            {
              id: 'new-task',
              type: 'action',
              label: 'New Task',
              icon: 'plus',
              action: 'createTask',
              shortcut: 'cmd+t'
            },
            {
              id: 'new-note',
              type: 'action',
              label: 'New Note',
              icon: 'pencil',
              action: 'createNote',
              shortcut: 'cmd+shift+n'
            }
          ]
        },
        {
          id: 'recent',
          label: 'Recent',
          items: [
            {
              id: 'recent-1',
              type: 'recent',
              label: 'Project Alpha',
              description: 'Last edited 2 hours ago',
              icon: 'clock',
              href: '/projects/alpha'
            },
            {
              id: 'recent-2',
              type: 'recent',
              label: 'Meeting Notes',
              description: 'Last edited yesterday',
              icon: 'clock',
              href: '/notes/meeting'
            }
          ]
        }
      ],
      variant: 'spotlight',
      style: 'glassmorphic',
      searchBehavior: 'instant',
      placeholder: 'Type a command or search...',
      showShortcuts: true,
      showRecent: true,
      fuzzySearch: true,
      keyboardNav: true,
      triggerKey: 'cmd+k,ctrl+k',
      showTriggerHint: true,
      emptyState: {
        icon: 'search',
        title: 'No commands found',
        description: 'Try searching for something else'
      },
      footer: {
        left: undefined,
        right: 'Press ESC to close'
      }
    },
    containerClasses: '',
    description: 'Powerful command palette with fuzzy search, keyboard shortcuts, and quick actions'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['command', 'palette', 'search', 'spotlight', 'shortcuts', 'productivity', 'interactive']
};

export default commandPaletteComponent;

// Export types for external use
export type { 
  CommandPaletteProps, 
  CommandItem,
  CommandGroup,
  CommandType,
  CommandPaletteVariant,
  PaletteStyle,
  SearchBehavior
} from './types';
export { paletteVariants } from './variants';
export { commandPaletteTemplate } from './template';