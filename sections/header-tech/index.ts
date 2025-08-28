/**
 * @component Header Tech Section
 * @description Technology-focused header with developer features, terminal mode, and modern tech aesthetics
 * @category sections
 * @usage tech-company, developer-tools, saas-platform, startup, api-documentation, tech-blog, software-product
 * @style dark, matrix, cyberpunk, minimal, hologram, terminal, futuristic, tech-modern
 * @responsive mobile-first design, responsive navigation, touch-optimized, mobile terminal mode
 * @dependencies tailwindcss, terminal-emulator, code-highlighter, matrix-effects, tech-animations
 * @keywords header, tech, developer, terminal, matrix, code, cyberpunk, hologram, api, github, command-palette
 * @difficulty intermediate
 * @performance optimized, lazy-loading, code-splitting, gpu-accelerated, efficient-animations
 * @accessibility AAA compliant, keyboard-navigation, screen-reader-support, focus-management, aria-labels
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

/**
 * @fileoverview Header Tech section component
 * Technology-focused header with developer-friendly features
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerTechTemplate } from './template';
import { 
  HeaderTechProps, 
  HeaderTechVariant, 
  HeaderTechStyle, 
  HeaderTechTheme 
} from './types';

/**
 * Header Tech section component for technology companies and developer tools
 * 
 * Features:
 * - Terminal mode interface
 * - Code syntax highlighting
 * - Matrix rain effects
 * - Command palette
 * - GitHub integration
 * - API status monitoring
 * - Developer tools
 * - Search with AI
 * - Dark/light theme switcher
 * - Notifications system
 * - User authentication menu
 * - Multiple layout variants (default, terminal, developer, startup, enterprise)
 * - Multiple style variants (dark, matrix, cyberpunk, minimal, hologram)
 * - Keyboard shortcuts
 * - Command line interface
 * - Code snippets display
 * - Version management
 * - Documentation links
 * - Multi-language support
 * - Responsive design
 * - Mobile terminal mode
 * - Accessibility features
 * - Performance optimized
 */
export const headerTechComponent: NexiteComponent<HeaderTechProps> = {
  id: 'nx-sections-header-tech',
  label: 'Header – Tech',
  icon: 'header',
  version: '1.0.0',
  category: 'sections',
  description: 'Technology-focused header with developer features and terminal mode',
  
  template: headerTechTemplate,
  
  // Default props
  defaultProps: {
    logo: {
      text: 'TechCo',
      type: 'terminal',
      url: '/',
      animation: 'typing',
      showCursor: true
    },
    navigation: [
      { 
        label: 'Products', 
        url: '/products',
        icon: '📦',
        submenu: [
          { label: 'API Platform', url: '/api', description: 'RESTful & GraphQL APIs', badge: 'v2.0' },
          { label: 'SDK', url: '/sdk', description: 'Multi-language SDKs', isNew: true },
          { label: 'CLI Tools', url: '/cli', description: 'Command line interface' },
          { label: 'Cloud Services', url: '/cloud', description: 'Scalable infrastructure' }
        ]
      },
      { 
        label: 'Developers', 
        url: '/developers',
        icon: '👩‍💻',
        command: 'dev',
        submenu: [
          { label: 'Documentation', url: '/docs', icon: '📚' },
          { label: 'API Reference', url: '/api-ref', icon: '🔍' },
          { label: 'Tutorials', url: '/tutorials', icon: '📖' },
          { label: 'Code Examples', url: '/examples', icon: '💻' }
        ]
      },
      { 
        label: 'Solutions', 
        url: '/solutions',
        icon: '🚀'
      },
      { 
        label: 'Pricing', 
        url: '/pricing',
        icon: '💳'
      },
      { 
        label: 'Resources', 
        url: '/resources',
        icon: '📚',
        submenu: [
          { label: 'Blog', url: '/blog', description: 'Tech insights & updates' },
          { label: 'Case Studies', url: '/cases', description: 'Success stories' },
          { label: 'Community', url: '/community', description: 'Join our community' },
          { label: 'Support', url: '/support', description: '24/7 technical support' }
        ]
      }
    ],
    cta: {
      text: 'Get Started',
      url: '/signup',
      style: 'terminal',
      animation: 'pulse',
      asCommand: true
    },
    secondaryCTA: {
      text: 'View Docs',
      url: '/docs',
      style: 'outline'
    },
    terminal: {
      enabled: false,
      prefix: '$',
      theme: 'dark',
      showHelp: true,
      commands: {
        help: { description: 'Show available commands', action: 'showHelp' },
        docs: { description: 'Open documentation', action: 'openDocs' },
        api: { description: 'View API reference', action: 'openAPI' },
        clear: { description: 'Clear terminal', action: 'clearTerminal' }
      }
    },
    code: {
      enabled: false,
      language: 'javascript',
      theme: 'dark',
      syntaxHighlight: true,
      snippets: [
        `// Quick start with our API
const api = new TechAPI({
  apiKey: 'your-api-key',
  version: 'v2'
});

const response = await api.query({
  endpoint: '/data',
  method: 'GET'
});`
      ]
    },
    devTools: {
      github: {
        url: 'https://github.com/techco',
        stars: 1250,
        showStats: true
      },
      apiStatus: {
        enabled: true,
        showLatency: true
      },
      version: {
        current: 'v2.0.3',
        showChangelog: true
      },
      docs: {
        url: '/docs',
        label: 'Documentation'
      }
    },
    animations: {
      enabled: true,
      background: 'grid',
      text: 'typing',
      hover: 'glow',
      cursor: 'terminal'
    },
    variant: 'default',
    style: 'dark',
    theme: 'dark',
    fixed: false,
    transparent: false,
    blurBackground: true,
    showBorder: true,
    containerWidth: '7xl',
    padding: 'normal',
    typography: {
      font: 'mono',
      size: 'medium',
      weight: 'normal'
    },
    search: {
      enabled: true,
      placeholder: 'Search docs...',
      aiPowered: true,
      shortcuts: true
    },
    commandPalette: {
      enabled: true,
      shortcut: 'cmd+k',
      commands: [
        { id: 'search', label: 'Search documentation', action: 'search', icon: '🔍' },
        { id: 'api', label: 'API Reference', action: 'navigate:/api', icon: '📡' },
        { id: 'github', label: 'View on GitHub', action: 'external:github', icon: '🐙' },
        { id: 'support', label: 'Get Support', action: 'navigate:/support', icon: '💬' }
      ]
    },
    themeSwitcher: {
      enabled: true,
      options: ['dark', 'light', 'matrix'],
      showIcon: true
    },
    notifications: {
      enabled: true,
      count: 3,
      items: [
        { id: '1', title: 'New API version released', description: 'v2.1 is now available', time: '2h ago', read: false },
        { id: '2', title: 'Scheduled maintenance', description: 'Dec 15, 2:00 AM UTC', time: '5h ago', read: false },
        { id: '3', title: 'Welcome to TechCo!', description: 'Get started with our docs', time: '1d ago', read: true }
      ]
    },
    userMenu: {
      enabled: false,
      user: {
        name: 'John Doe',
        email: 'john@example.com',
        avatar: '/avatar.jpg',
        role: 'Developer'
      },
      items: [
        { label: 'Dashboard', url: '/dashboard', icon: '📊' },
        { label: 'API Keys', url: '/api-keys', icon: '🔑' },
        { label: 'Settings', url: '/settings', icon: '⚙️' },
        { label: 'Logout', url: '/logout', icon: '🚪' }
      ]
    },
    language: {
      current: 'en',
      options: [
        { code: 'en', label: 'English' },
        { code: 'es', label: 'Español' },
        { code: 'fr', label: 'Français' },
        { code: 'de', label: 'Deutsch' },
        { code: 'ja', label: '日本語' }
      ]
    },
    mobileMenu: {
      style: 'terminal',
      animation: 'slide'
    },
    accessibility: {
      skipLink: true,
      keyboardShortcuts: true,
      screenReaderText: true
    },
    analytics: {
      trackClicks: true,
      trackCommands: true,
      trackSearch: true
    }
  } as Partial<HeaderTechProps>,
  
  // Available variants
  variants: {
    layout: [
      'default',
      'terminal',
      'developer',
      'startup',
      'enterprise'
    ] as HeaderTechVariant[],
    
    style: [
      'dark',
      'matrix',
      'cyberpunk',
      'minimal',
      'hologram'
    ] as HeaderTechStyle[],
    
    theme: [
      'dark',
      'light',
      'matrix',
      'cyber',
      'custom'
    ] as HeaderTechTheme[]
  },
  
  // Props interface
  props: {} as HeaderTechProps,
  
  // Component metadata
  difficulty: 'intermediate',
  performance: 'optimized',
  accessibility: 'AAA',
  browserSupport: 'modern',
  
  // AI Integration Metadata
  ai: {
    description: 'Technology-focused header with developer features, terminal mode, matrix effects, and modern tech aesthetics for tech companies and developer tools.',
    difficulty: 'intermediate',
    keywords: [
      'technology', 'software', 'developer-focused', 'technical', 'coding', 'innovation', 'cyber',
      'terminal', 'command-line', 'matrix', 'cyberpunk', 'hologram', 'api', 'github', 'command-palette',
      'dark-mode', 'monospace-font', 'code-style', 'terminal-green', 'neon-glow', 'futuristic-design',
      'keyboard-shortcuts', 'search-functionality', 'ai-search', 'notifications', 'user-menu',
      'api-monitoring', 'status-indicator', 'version-badge', 'code-snippets', 'technical-docs',
      'typing-animation', 'glitch-effect', 'matrix-rain', 'glow-hover', 'terminal-cursor',
      'tech-company', 'software-product', 'developer-platform', 'api-service', 'saas-application',
      'fast-loading', 'optimized-animations', 'code-splitting', 'performance-focused',
      'keyboard-navigation', 'screen-reader', 'aria-labels', 'wcag-compliant'
    ],
    intents: [
      'Add tech header',
      'Create developer header',
      'Add terminal navigation',
      'Create command palette',
      'Add matrix header',
      'Create cyberpunk navigation',
      'Add developer tools header',
      'Create API platform header',
      'Add code editor header',
      'Create GitHub integration',
      'Add developer documentation nav',
      'Create terminal-style menu',
      'Add holographic header',
      'Create futuristic navigation',
      'Add keyboard shortcuts menu',
      'Create dark mode header',
      'Add API status monitoring',
      'Create tech company header',
      'Add software product nav',
      'Create hacker-style header'
    ],
    industries: [
      'technology', 'software', 'developer-tools', 'api-platforms', 'saas',
      'cloud-computing', 'cybersecurity', 'devops', 'blockchain', 'artificial-intelligence',
      'fintech', 'gaming', 'data-science', 'machine-learning', 'web3'
    ],
    useCases: [
      'developer-portal', 'api-documentation', 'tech-startup', 'software-product',
      'saas-platform', 'developer-tools', 'technical-blog', 'code-repository',
      'cloud-service', 'tech-community', 'hackathon-site', 'ai-platform'
    ]
  },
  
  // Preview configuration
  preview: {
    demoProps: {
      logo: {
        text: 'DevPlatform',
        type: 'terminal',
        url: '/',
        animation: 'typing',
        showCursor: true
      },
      navigation: [
        { label: 'API', url: '/api', icon: '📡', command: 'api' },
        { label: 'Docs', url: '/docs', icon: '📚', command: 'docs' },
        { label: 'GitHub', url: '/github', icon: '🐙' },
        { label: 'Pricing', url: '/pricing', icon: '💳' }
      ],
      cta: {
        text: 'Get Started',
        url: '/signup',
        style: 'terminal',
        asCommand: true
      },
      terminal: {
        enabled: true,
        prefix: '$',
        theme: 'dark',
        showHelp: true
      },
      devTools: {
        github: {
          url: 'https://github.com/devplatform',
          stars: 2400,
          showStats: true
        },
        apiStatus: {
          enabled: true,
          showLatency: true
        },
        version: {
          current: 'v3.1.2',
          showChangelog: true
        }
      },
      variant: 'developer',
      style: 'matrix',
      theme: 'dark'
    }
  }
};

// Export as default for compatibility
export default headerTechComponent;
