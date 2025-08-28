/**
 * @fileoverview Header Dashboard component examples
 * Comprehensive examples showcasing different dashboard header configurations
 */

import { HeaderDashboardProps } from './types';

/**
 * Default admin dashboard header
 */
export const defaultAdminHeader: HeaderDashboardProps = {
  logo: {
    text: 'AdminPro',
    icon: '🎯',
    url: '/dashboard'
  },
  user: {
    name: 'Emily Johnson',
    email: 'emily.johnson@company.com',
    role: 'Super Admin',
    avatar: '/emily-avatar.jpg',
    status: 'online',
    menu: [
      { label: 'My Profile', url: '/profile', icon: '👤' },
      { label: 'Account Settings', url: '/settings', icon: '⚙️' },
      { label: 'Team Members', url: '/team', icon: '👥' },
      { divider: true },
      { label: 'Billing & Plans', url: '/billing', icon: '💳' },
      { label: 'API Keys', url: '/api-keys', icon: '🔑' },
      { divider: true },
      { label: 'Sign Out', url: '/logout', icon: '🚪' }
    ]
  },
  notifications: {
    enabled: true,
    showBadge: true,
    items: [
      {
        id: '1',
        title: 'New order received',
        message: 'Order #12345 has been placed',
        type: 'success',
        time: '2 min ago',
        read: false,
        icon: '🛍️'
      },
      {
        id: '2',
        title: 'Server maintenance',
        message: 'Scheduled for tonight at 2 AM',
        type: 'warning',
        time: '1 hour ago',
        read: false,
        icon: '🔧'
      }
    ]
  },
  search: {
    enabled: true,
    placeholder: 'Search everything...',
    global: true,
    shortcuts: true
  },
  quickActions: [
    { label: 'New', icon: '➕', url: '/create' },
    { label: 'Stats', icon: '📊', url: '/stats', badge: 5 },
    { label: 'Tasks', icon: '✅', url: '/tasks', badge: 12 }
  ],
  breadcrumbs: [
    { label: 'Dashboard', url: '/dashboard', icon: '🏠' },
    { label: 'Analytics', active: true }
  ],
  variant: 'default',
  style: 'light',
  theme: 'blue',
  fixed: true,
  sidebarToggle: true
};

/**
 * Dark mode enterprise dashboard
 */
export const enterpriseDarkHeader: HeaderDashboardProps = {
  logo: {
    text: 'Enterprise Suite',
    image: {
      src: '/enterprise-logo.png',
      alt: 'Enterprise',
      width: 150,
      height: 40
    }
  },
  user: {
    name: 'Michael Chen',
    email: 'michael.chen@enterprise.com',
    role: 'IT Administrator',
    status: 'busy',
    menu: [
      { label: 'Profile', url: '/profile' },
      { label: 'Security Settings', url: '/security' },
      { label: 'Audit Logs', url: '/audit' },
      { divider: true },
      { label: 'System Health', url: '/health' },
      { label: 'Documentation', url: '/docs' },
      { divider: true },
      { label: 'Logout', url: '/logout' }
    ]
  },
  notifications: {
    enabled: true,
    items: [
      {
        id: '1',
        title: 'System Alert',
        message: 'CPU usage above 80%',
        type: 'error',
        time: 'Just now',
        read: false,
        icon: '🚨'
      },
      {
        id: '2',
        title: 'Backup Complete',
        message: 'Daily backup successful',
        type: 'success',
        time: '30 min ago',
        read: true,
        icon: '✅'
      }
    ]
  },
  variant: 'enterprise',
  style: 'dark',
  theme: 'purple',
  pageTitle: {
    enabled: true,
    title: 'System Overview',
    subtitle: 'Real-time monitoring',
    icon: '🖥️'
  },
  apps: {
    enabled: true,
    items: [
      { name: 'Monitoring', url: '/monitor', icon: '📡', color: '#FF6B6B' },
      { name: 'Database', url: '/database', icon: '🗄️', color: '#4ECDC4' },
      { name: 'Security', url: '/security', icon: '🔒', color: '#45B7D1' },
      { name: 'Logs', url: '/logs', icon: '📝', color: '#96CEB4' },
      { name: 'Backup', url: '/backup', icon: '💾', color: '#DDA0DD' },
      { name: 'Network', url: '/network', icon: '🌐', color: '#98D8C8' }
    ]
  }
};

/**
 * SaaS application dashboard
 */
export const saasAppHeader: HeaderDashboardProps = {
  logo: {
    text: 'CloudApp',
    icon: '☁️'
  },
  user: {
    name: 'Sarah Williams',
    email: 'sarah@cloudapp.io',
    role: 'Product Manager',
    avatar: '/sarah.jpg',
    status: 'online'
  },
  search: {
    enabled: true,
    placeholder: 'Search projects, tasks, users...',
    suggestions: [
      {
        category: 'Projects',
        items: [
          { label: 'Website Redesign', url: '/project/1' },
          { label: 'Mobile App', url: '/project/2' },
          { label: 'API Development', url: '/project/3' }
        ]
      },
      {
        category: 'Recent',
        items: [
          { label: 'User Analytics', url: '/analytics' },
          { label: 'Team Settings', url: '/settings/team' }
        ]
      }
    ]
  },
  tasks: {
    enabled: true,
    count: 8,
    items: [
      {
        id: '1',
        title: 'Review design mockups',
        priority: 'high',
        dueDate: 'Today',
        completed: false
      },
      {
        id: '2',
        title: 'Update project timeline',
        priority: 'medium',
        dueDate: 'Tomorrow',
        completed: false
      }
    ]
  },
  messages: {
    enabled: true,
    count: 3
  },
  variant: 'sidebar',
  style: 'colored',
  theme: 'blue',
  sidebarToggle: true
};

/**
 * E-commerce admin dashboard
 */
export const ecommerceAdminHeader: HeaderDashboardProps = {
  logo: {
    text: 'ShopAdmin',
    icon: '🛒'
  },
  user: {
    name: 'Alex Turner',
    role: 'Store Manager',
    status: 'online'
  },
  notifications: {
    enabled: true,
    items: [
      {
        id: '1',
        title: 'New Order',
        message: 'Order #5432 - $1,234.56',
        type: 'info',
        time: '1 min ago',
        read: false,
        icon: '📦'
      },
      {
        id: '2',
        title: 'Low Stock Alert',
        message: 'Product SKU-123 is running low',
        type: 'warning',
        time: '15 min ago',
        read: false,
        icon: '⚠️'
      },
      {
        id: '3',
        title: 'Payment Received',
        message: '$5,678.90 from Customer #789',
        type: 'success',
        time: '1 hour ago',
        read: true,
        icon: '💰'
      }
    ]
  },
  quickActions: [
    { label: 'Orders', icon: '📦', url: '/orders', badge: 23 },
    { label: 'Products', icon: '📱', url: '/products' },
    { label: 'Customers', icon: '👥', url: '/customers' },
    { label: 'Reports', icon: '📈', url: '/reports' }
  ],
  variant: 'default',
  style: 'flat',
  theme: 'green'
};

/**
 * Analytics dashboard header
 */
export const analyticsDashboardHeader: HeaderDashboardProps = {
  logo: {
    text: 'Analytics',
    icon: '📊'
  },
  user: {
    name: 'David Kim',
    role: 'Data Analyst',
    status: 'away'
  },
  breadcrumbs: [
    { label: 'Home', url: '/', icon: '🏠' },
    { label: 'Reports', url: '/reports' },
    { label: 'Revenue', url: '/reports/revenue' },
    { label: 'Q4 2023', active: true }
  ],
  search: {
    enabled: true,
    placeholder: 'Search metrics, reports, data...',
    global: true
  },
  pageTitle: {
    enabled: true,
    title: 'Revenue Analytics',
    subtitle: 'Q4 2023 Performance',
    icon: '💹'
  },
  variant: 'minimal',
  style: 'glass',
  theme: 'default'
};

/**
 * CRM system header
 */
export const crmSystemHeader: HeaderDashboardProps = {
  logo: {
    text: 'CRM Pro',
    icon: '🤝'
  },
  user: {
    name: 'Lisa Anderson',
    email: 'lisa@crmpro.com',
    role: 'Sales Manager',
    avatar: '/lisa.jpg',
    status: 'online'
  },
  notifications: {
    enabled: true,
    items: [
      {
        id: '1',
        title: 'New Lead',
        message: 'John Smith from ABC Corp',
        type: 'info',
        time: '5 min ago',
        read: false
      },
      {
        id: '2',
        title: 'Deal Closed',
        message: '$50,000 deal with XYZ Inc',
        type: 'success',
        time: '1 hour ago',
        read: false
      }
    ]
  },
  quickActions: [
    { label: 'Leads', icon: '👤', url: '/leads', badge: 15 },
    { label: 'Deals', icon: '💼', url: '/deals', badge: 8 },
    { label: 'Contacts', icon: '📇', url: '/contacts' },
    { label: 'Calendar', icon: '📅', url: '/calendar' }
  ],
  variant: 'compact',
  style: 'light',
  theme: 'blue'
};

/**
 * Project management dashboard
 */
export const projectManagementHeader: HeaderDashboardProps = {
  logo: {
    text: 'ProjectHub',
    icon: '📋'
  },
  user: {
    name: 'Tom Wilson',
    role: 'Project Lead',
    status: 'busy'
  },
  tasks: {
    enabled: true,
    count: 15,
    items: [
      {
        id: '1',
        title: 'Sprint planning meeting',
        priority: 'high',
        dueDate: 'Today 3 PM',
        completed: false
      },
      {
        id: '2',
        title: 'Code review',
        priority: 'medium',
        dueDate: 'Tomorrow',
        completed: false
      },
      {
        id: '3',
        title: 'Update documentation',
        priority: 'low',
        dueDate: 'This week',
        completed: true
      }
    ]
  },
  apps: {
    enabled: true,
    items: [
      { name: 'Kanban', url: '/kanban', icon: '📊' },
      { name: 'Gantt', url: '/gantt', icon: '📈' },
      { name: 'Timeline', url: '/timeline', icon: '📅' },
      { name: 'Resources', url: '/resources', icon: '👥' }
    ]
  },
  variant: 'sidebar',
  style: 'colored',
  theme: 'purple',
  sidebarToggle: true
};

/**
 * Healthcare dashboard header
 */
export const healthcareDashboardHeader: HeaderDashboardProps = {
  logo: {
    text: 'MediCare',
    icon: '🏥'
  },
  user: {
    name: 'Dr. Rachel Green',
    email: 'rachel.green@medicare.com',
    role: 'Chief Medical Officer',
    status: 'online'
  },
  notifications: {
    enabled: true,
    items: [
      {
        id: '1',
        title: 'Patient Alert',
        message: 'Critical lab results for Patient #456',
        type: 'error',
        time: 'Just now',
        read: false,
        icon: '🚨'
      },
      {
        id: '2',
        title: 'Appointment Reminder',
        message: '3 appointments scheduled for today',
        type: 'info',
        time: '1 hour ago',
        read: true,
        icon: '📅'
      }
    ]
  },
  quickActions: [
    { label: 'Patients', icon: '👤', url: '/patients' },
    { label: 'Schedule', icon: '📅', url: '/schedule' },
    { label: 'Records', icon: '📋', url: '/records' },
    { label: 'Emergency', icon: '🚨', url: '/emergency' }
  ],
  variant: 'default',
  style: 'light',
  theme: 'green',
  language: {
    enabled: true,
    current: 'en',
    options: [
      { code: 'en', label: 'English' },
      { code: 'es', label: 'Español' },
      { code: 'fr', label: 'Français' }
    ]
  }
};

/**
 * Education platform header
 */
export const educationPlatformHeader: HeaderDashboardProps = {
  logo: {
    text: 'EduLearn',
    icon: '🎓'
  },
  user: {
    name: 'Prof. James Miller',
    role: 'Instructor',
    avatar: '/james.jpg',
    status: 'online'
  },
  search: {
    enabled: true,
    placeholder: 'Search courses, students, materials...'
  },
  messages: {
    enabled: true,
    count: 7,
    items: [
      {
        id: '1',
        from: 'Student: Alice Brown',
        message: 'Question about Assignment 3',
        time: '10 min ago',
        read: false
      },
      {
        id: '2',
        from: 'Admin',
        message: 'New course approval needed',
        time: '2 hours ago',
        read: true
      }
    ]
  },
  variant: 'default',
  style: 'flat',
  theme: 'blue',
  help: {
    enabled: true,
    items: [
      { label: 'User Guide', url: '/guide' },
      { label: 'Video Tutorials', url: '/tutorials' },
      { label: 'FAQs', url: '/faqs' },
      { label: 'Contact Support', url: '/support' }
    ]
  }
};

/**
 * Minimal dashboard header
 */
export const minimalDashboardHeader: HeaderDashboardProps = {
  logo: {
    text: 'M',
    compact: true
  },
  user: {
    name: 'User',
    status: 'online'
  },
  search: {
    enabled: true,
    placeholder: 'Search...'
  },
  variant: 'minimal',
  style: 'light',
  theme: 'default',
  showBorder: false
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerDashboardAIUsageExamples = {
  admin: {
    context: 'Admin panel dashboard',
    aiPrompt: 'Create an admin dashboard header with notifications',
    expectedContent: 'user profile, notifications, search, quick actions, settings',
    businessValue: 'efficient management, quick access, real-time updates'
  },
  
  saas: {
    context: 'SaaS application',
    aiPrompt: 'Design a SaaS dashboard header with user features',
    expectedContent: 'user menu, tasks, messages, app launcher, theme switcher',
    businessValue: 'user engagement, productivity, multi-tenant support'
  },
  
  ecommerce: {
    context: 'E-commerce admin',
    aiPrompt: 'Build an e-commerce admin header with metrics',
    expectedContent: 'order notifications, stock alerts, quick stats, reports',
    businessValue: 'sales monitoring, inventory management, quick decisions'
  },
  
  analytics: {
    context: 'Analytics platform',
    aiPrompt: 'Create analytics dashboard header with breadcrumbs',
    expectedContent: 'breadcrumb navigation, page title, search, data filters',
    businessValue: 'data navigation, context awareness, efficient analysis'
  },
  
  enterprise: {
    context: 'Enterprise system',
    aiPrompt: 'Design enterprise dashboard with security features',
    expectedContent: 'role-based menu, audit logs, system health, multi-language',
    businessValue: 'security compliance, system monitoring, global support'
  }
};

/**
 * Performance metrics for dashboard headers
 */
export const headerDashboardPerformanceMetrics = {
  loadTime: '< 100ms initial render',
  searchLatency: '< 200ms response',
  notificationUpdate: 'Real-time WebSocket',
  menuInteraction: '< 50ms response',
  mobileOptimization: 'Touch-optimized',
  dataFetching: 'Lazy loading',
  caching: 'Local storage for preferences',
  accessibility: 'WCAG AA compliant',
  keyboardNav: 'Full keyboard support',
  responsiveness: 'Breakpoint optimized'
};