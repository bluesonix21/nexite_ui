/**
 * @fileoverview Header Tech component examples
 * Comprehensive examples showcasing different tech header configurations
 */

import { HeaderTechProps } from './types';

/**
 * Default tech company header
 */
export const techCompanyHeader: HeaderTechProps = {
  logo: {
    text: 'TechCorp',
    type: 'terminal',
    url: '/',
    animation: 'typing',
    showCursor: true
  },
  navigation: [
    { 
      label: 'Products', 
      url: '/products',
      icon: '💻',
      submenu: [
        { label: 'Cloud Platform', url: '/cloud', description: 'Scalable infrastructure', badge: 'Popular' },
        { label: 'DevOps Tools', url: '/devops', description: 'CI/CD pipeline', isNew: true },
        { label: 'Analytics', url: '/analytics', description: 'Real-time insights' },
        { label: 'Security', url: '/security', description: 'Enterprise protection' }
      ]
    },
    { 
      label: 'Developers', 
      url: '/developers',
      icon: '🛠️',
      command: 'dev',
      active: true
    },
    { 
      label: 'Solutions', 
      url: '/solutions',
      icon: '🎯'
    },
    { 
      label: 'Pricing', 
      url: '/pricing',
      icon: '💰'
    },
    { 
      label: 'Docs', 
      url: '/docs',
      icon: '📚',
      command: 'docs'
    }
  ],
  cta: {
    text: 'Start Free Trial',
    url: '/trial',
    style: 'terminal',
    animation: 'pulse',
    asCommand: true
  },
  secondaryCTA: {
    text: 'Book Demo',
    url: '/demo',
    style: 'outline'
  },
  devTools: {
    github: {
      url: 'https://github.com/techcorp',
      stars: 5420,
      showStats: true
    },
    apiStatus: {
      enabled: true,
      showLatency: true
    },
    version: {
      current: 'v3.2.1',
      showChangelog: true
    }
  },
  search: {
    enabled: true,
    placeholder: 'Search documentation...',
    aiPowered: true,
    shortcuts: true
  },
  commandPalette: {
    enabled: true,
    shortcut: 'cmd+k'
  },
  themeSwitcher: {
    enabled: true,
    showIcon: true
  },
  variant: 'default',
  style: 'dark',
  theme: 'dark',
  fixed: true,
  blurBackground: true
};

/**
 * Matrix-style hacker header
 */
export const matrixHackerHeader: HeaderTechProps = {
  logo: {
    text: 'MATRIX',
    type: 'matrix',
    url: '/',
    animation: 'glitch'
  },
  navigation: [
    { label: 'SYSTEMS', url: '/systems', command: 'ls -la', hoverEffect: 'matrix' },
    { label: 'NETWORK', url: '/network', command: 'netstat', hoverEffect: 'matrix' },
    { label: 'DATABASE', url: '/database', command: 'mysql', hoverEffect: 'matrix' },
    { label: 'TERMINAL', url: '/terminal', command: 'bash', hoverEffect: 'matrix' }
  ],
  cta: {
    text: 'ACCESS',
    url: '/login',
    style: 'matrix',
    animation: 'glitch',
    icon: '🔓'
  },
  terminal: {
    enabled: true,
    prefix: 'root@matrix:~$',
    theme: 'matrix',
    showHelp: true,
    commands: {
      hack: { description: 'Initialize hacking sequence', action: 'hack' },
      scan: { description: 'Scan network', action: 'scan' },
      breach: { description: 'Breach firewall', action: 'breach' },
      exit: { description: 'Exit matrix', action: 'exit' }
    }
  },
  animations: {
    enabled: true,
    background: 'matrix',
    text: 'glitch',
    hover: 'matrix',
    cursor: 'terminal'
  },
  variant: 'terminal',
  style: 'matrix',
  theme: 'matrix',
  transparent: true
};

/**
 * Cyberpunk tech header
 */
export const cyberpunkTechHeader: HeaderTechProps = {
  logo: {
    text: 'CYBERTECH',
    type: 'code',
    url: '/',
    animation: 'scan'
  },
  navigation: [
    { 
      label: 'AUGMENTS', 
      url: '/augments',
      icon: '🤖',
      hoverEffect: 'glow'
    },
    { 
      label: 'NEURAL', 
      url: '/neural',
      icon: '🧠',
      hoverEffect: 'scan'
    },
    { 
      label: 'QUANTUM', 
      url: '/quantum',
      icon: '⚛️',
      hoverEffect: 'glow'
    },
    { 
      label: 'CRYPTO', 
      url: '/crypto',
      icon: '🔐',
      hoverEffect: 'scan'
    }
  ],
  cta: {
    text: 'JACK IN',
    url: '/connect',
    style: 'cyber',
    animation: 'pulse',
    icon: '⚡'
  },
  animations: {
    enabled: true,
    background: 'circuit',
    text: 'scramble',
    hover: 'glow'
  },
  variant: 'default',
  style: 'cyberpunk',
  theme: 'cyber',
  fixed: true,
  blurBackground: true
};

/**
 * Developer platform header
 */
export const developerPlatformHeader: HeaderTechProps = {
  logo: {
    text: 'DevHub',
    icon: '🚀',
    type: 'text',
    url: '/'
  },
  navigation: [
    { 
      label: 'APIs', 
      url: '/apis',
      submenu: [
        { label: 'REST API', url: '/api/rest', icon: '🔌', description: 'RESTful endpoints' },
        { label: 'GraphQL', url: '/api/graphql', icon: '🎯', description: 'Query language' },
        { label: 'WebSocket', url: '/api/websocket', icon: '🔄', description: 'Real-time connection' },
        { label: 'Webhooks', url: '/api/webhooks', icon: '🪝', description: 'Event notifications' }
      ]
    },
    { 
      label: 'SDKs', 
      url: '/sdks',
      submenu: [
        { label: 'JavaScript', url: '/sdk/js', icon: '🟨' },
        { label: 'Python', url: '/sdk/python', icon: '🐍' },
        { label: 'Go', url: '/sdk/go', icon: '🐹' },
        { label: 'Rust', url: '/sdk/rust', icon: '🦀' }
      ]
    },
    { 
      label: 'Docs', 
      url: '/docs',
      icon: '📖'
    },
    { 
      label: 'Community', 
      url: '/community',
      icon: '👥',
      badge: { text: '5.2k', color: 'purple' }
    },
    { 
      label: 'Blog', 
      url: '/blog',
      icon: '✍️',
      badge: { text: 'NEW', color: 'green', animated: true }
    }
  ],
  cta: {
    text: 'Get API Key',
    url: '/api-key',
    style: 'hologram',
    icon: '🔑'
  },
  secondaryCTA: {
    text: 'Sign In',
    url: '/signin',
    style: 'text'
  },
  devTools: {
    github: {
      url: 'https://github.com/devhub',
      stars: 12500,
      showStats: true
    },
    apiStatus: {
      enabled: true,
      endpoint: '/status',
      showLatency: true
    },
    docs: {
      url: '/docs',
      label: 'Documentation'
    }
  },
  code: {
    enabled: true,
    language: 'javascript',
    theme: 'dracula',
    syntaxHighlight: true,
    snippets: [
      `// Initialize SDK
import { DevHub } from '@devhub/sdk';

const client = new DevHub({
  apiKey: process.env.DEVHUB_API_KEY,
  environment: 'production'
});

// Make API call
const response = await client.api.call({
  method: 'GET',
  endpoint: '/users'
});`
    ]
  },
  search: {
    enabled: true,
    placeholder: 'Search docs, APIs, guides...',
    aiPowered: true
  },
  notifications: {
    enabled: true,
    count: 2
  },
  variant: 'developer',
  style: 'minimal',
  theme: 'dark'
};

/**
 * Tech startup header
 */
export const techStartupHeader: HeaderTechProps = {
  logo: {
    text: 'StartupAI',
    icon: '🤖',
    type: 'text',
    url: '/',
    animation: 'pulse'
  },
  navigation: [
    { label: 'Product', url: '/product' },
    { label: 'Features', url: '/features' },
    { label: 'Pricing', url: '/pricing' },
    { label: 'About', url: '/about' },
    { label: 'Blog', url: '/blog' }
  ],
  cta: {
    text: 'Start Building',
    url: '/signup',
    style: 'hologram',
    animation: 'glow',
    icon: '✨'
  },
  secondaryCTA: {
    text: 'Watch Demo',
    url: '/demo',
    style: 'outline'
  },
  animations: {
    enabled: true,
    background: 'particles',
    text: 'typing',
    hover: 'glow'
  },
  variant: 'startup',
  style: 'hologram',
  theme: 'dark',
  transparent: true,
  search: {
    enabled: true,
    placeholder: 'Ask AI anything...',
    aiPowered: true
  }
};

/**
 * Enterprise software header
 */
export const enterpriseSoftwareHeader: HeaderTechProps = {
  logo: {
    text: 'Enterprise Suite',
    type: 'text',
    url: '/'
  },
  navigation: [
    { 
      label: 'Products', 
      url: '/products',
      submenu: [
        { label: 'ERP System', url: '/erp', description: 'Enterprise resource planning' },
        { label: 'CRM Platform', url: '/crm', description: 'Customer relationship management' },
        { label: 'Analytics Suite', url: '/analytics', description: 'Business intelligence' },
        { label: 'Security Center', url: '/security', description: 'Cybersecurity solutions' }
      ]
    },
    { 
      label: 'Industries', 
      url: '/industries',
      submenu: [
        { label: 'Healthcare', url: '/healthcare', icon: '🏥' },
        { label: 'Finance', url: '/finance', icon: '🏦' },
        { label: 'Manufacturing', url: '/manufacturing', icon: '🏭' },
        { label: 'Retail', url: '/retail', icon: '🛍️' }
      ]
    },
    { label: 'Services', url: '/services' },
    { label: 'Partners', url: '/partners' },
    { label: 'Support', url: '/support' },
    { label: 'Resources', url: '/resources' }
  ],
  cta: {
    text: 'Request Demo',
    url: '/demo',
    style: 'minimal'
  },
  secondaryCTA: {
    text: 'Contact Sales',
    url: '/contact',
    style: 'outline'
  },
  userMenu: {
    enabled: true,
    user: {
      name: 'Admin User',
      email: 'admin@enterprise.com',
      role: 'Administrator'
    },
    items: [
      { label: 'Dashboard', url: '/dashboard', icon: '📊' },
      { label: 'Settings', url: '/settings', icon: '⚙️' },
      { label: 'Support', url: '/support', icon: '💬' },
      { label: 'Sign Out', url: '/logout', icon: '🚪' }
    ]
  },
  variant: 'enterprise',
  style: 'minimal',
  theme: 'light',
  fixed: true
};

/**
 * API documentation header
 */
export const apiDocumentationHeader: HeaderTechProps = {
  logo: {
    text: 'API Docs',
    type: 'code',
    url: '/',
    showCursor: true
  },
  navigation: [
    { label: 'Guides', url: '/guides', command: 'guide' },
    { label: 'Reference', url: '/reference', command: 'ref' },
    { label: 'Examples', url: '/examples', command: 'example' },
    { label: 'SDKs', url: '/sdks', command: 'sdk' },
    { label: 'Support', url: '/support', command: 'help' }
  ],
  cta: {
    text: 'Get API Key',
    url: '/api-key',
    style: 'terminal',
    asCommand: true
  },
  terminal: {
    enabled: true,
    prefix: 'api>',
    theme: 'dark',
    commands: {
      test: { description: 'Test API endpoint', action: 'testAPI' },
      auth: { description: 'Authenticate', action: 'authenticate' },
      list: { description: 'List endpoints', action: 'listEndpoints' }
    }
  },
  code: {
    enabled: true,
    language: 'typescript',
    theme: 'monokai',
    syntaxHighlight: true
  },
  devTools: {
    github: {
      url: 'https://github.com/api-docs',
      showStats: true
    },
    apiStatus: {
      enabled: true,
      showLatency: true
    },
    version: {
      current: 'v2.5.0'
    }
  },
  search: {
    enabled: true,
    placeholder: 'Search API docs...',
    shortcuts: true
  },
  variant: 'terminal',
  style: 'dark',
  theme: 'dark',
  typography: {
    font: 'mono',
    size: 'small'
  }
};

/**
 * Cloud platform header
 */
export const cloudPlatformHeader: HeaderTechProps = {
  logo: {
    text: 'CloudOS',
    icon: '☁️',
    type: 'text',
    url: '/'
  },
  navigation: [
    { 
      label: 'Compute', 
      url: '/compute',
      icon: '🖥️',
      submenu: [
        { label: 'Virtual Machines', url: '/vms', badge: 'Popular' },
        { label: 'Containers', url: '/containers', isNew: true },
        { label: 'Serverless', url: '/serverless' },
        { label: 'Kubernetes', url: '/k8s' }
      ]
    },
    { 
      label: 'Storage', 
      url: '/storage',
      icon: '💾'
    },
    { 
      label: 'Network', 
      url: '/network',
      icon: '🌐'
    },
    { 
      label: 'AI/ML', 
      url: '/ai',
      icon: '🤖',
      badge: { text: 'Beta', color: 'blue' }
    },
    { 
      label: 'Console', 
      url: '/console',
      icon: '🎛️'
    }
  ],
  cta: {
    text: 'Launch Console',
    url: '/console',
    style: 'hologram',
    icon: '🚀'
  },
  notifications: {
    enabled: true,
    count: 5
  },
  userMenu: {
    enabled: true,
    user: {
      name: 'Cloud Admin',
      avatar: '/avatar.png'
    }
  },
  variant: 'default',
  style: 'hologram',
  theme: 'dark',
  animations: {
    enabled: true,
    background: 'stars',
    hover: 'glow'
  }
};

/**
 * Minimal tech header
 */
export const minimalTechHeader: HeaderTechProps = {
  logo: {
    text: 'minimal',
    type: 'text',
    url: '/'
  },
  navigation: [
    { label: 'products', url: '/products' },
    { label: 'developers', url: '/developers' },
    { label: 'company', url: '/company' },
    { label: 'blog', url: '/blog' }
  ],
  cta: {
    text: 'get started',
    url: '/start',
    style: 'minimal'
  },
  variant: 'default',
  style: 'minimal',
  theme: 'light',
  typography: {
    font: 'sans',
    size: 'small',
    weight: 'light'
  }
};

/**
 * Blockchain platform header
 */
export const blockchainPlatformHeader: HeaderTechProps = {
  logo: {
    text: 'CHAINTECH',
    type: 'binary',
    url: '/',
    animation: 'scan'
  },
  navigation: [
    { label: 'BLOCKCHAIN', url: '/blockchain', icon: '⛓️', command: 'chain' },
    { label: 'SMART CONTRACTS', url: '/contracts', icon: '📜', command: 'deploy' },
    { label: 'DEFI', url: '/defi', icon: '💎', command: 'stake' },
    { label: 'NFT', url: '/nft', icon: '🎨', badge: { text: 'HOT', color: 'red', animated: true } },
    { label: 'DAO', url: '/dao', icon: '🏛️', command: 'vote' }
  ],
  cta: {
    text: 'CONNECT WALLET',
    url: '#',
    style: 'neon',
    animation: 'pulse',
    icon: '🔗'
  },
  animations: {
    enabled: true,
    background: 'circuit',
    text: 'decrypt',
    hover: 'scan'
  },
  variant: 'default',
  style: 'cyberpunk',
  theme: 'dark',
  devTools: {
    github: {
      url: 'https://github.com/chaintech',
      showStats: true
    }
  },
  terminal: {
    enabled: true,
    prefix: 'web3>',
    theme: 'cyberpunk',
    commands: {
      mine: { description: 'Start mining', action: 'mine' },
      wallet: { description: 'Check wallet', action: 'wallet' },
      gas: { description: 'Gas prices', action: 'gas' }
    }
  }
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerTechAIUsageExamples = {
  techCompany: {
    context: 'Technology company website',
    aiPrompt: 'Create a modern tech header with developer tools',
    expectedContent: 'terminal logo, API status, GitHub integration, command palette',
    businessValue: 'developer credibility, technical transparency, power user features'
  },
  
  apiPlatform: {
    context: 'API documentation site',
    aiPrompt: 'Design a header for API docs with code examples',
    expectedContent: 'code snippets, search, version info, terminal mode',
    businessValue: 'developer experience, quick navigation, API discoverability'
  },
  
  cloudService: {
    context: 'Cloud platform dashboard',
    aiPrompt: 'Build a cloud service header with console access',
    expectedContent: 'service navigation, user menu, notifications, console button',
    businessValue: 'platform navigation, user management, service monitoring'
  },
  
  startup: {
    context: 'Tech startup landing',
    aiPrompt: 'Create a modern startup header with hologram effects',
    expectedContent: 'animated logo, AI search, particle background, CTAs',
    businessValue: 'modern appeal, innovation showcase, conversion focus'
  },
  
  enterprise: {
    context: 'Enterprise software',
    aiPrompt: 'Design an enterprise header with multi-level navigation',
    expectedContent: 'mega menus, user auth, language selector, support',
    businessValue: 'professional trust, comprehensive navigation, enterprise features'
  }
};

/**
 * Performance metrics for tech headers
 */
export const headerTechPerformanceMetrics = {
  loadTime: '< 100ms initial render',
  animationFPS: '60fps consistent',
  searchLatency: '< 50ms response',
  commandPalette: '< 20ms open',
  mobilePerformance: 'Touch optimized',
  codeHighlighting: 'Async processing',
  terminalResponse: '< 10ms input',
  accessibility: 'WCAG AAA compliant',
  browserSupport: 'Modern browsers',
  assetSize: '< 40KB gzipped'
};