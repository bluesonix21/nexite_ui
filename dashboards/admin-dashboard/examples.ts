/**
 * @fileoverview Admin Dashboard component usage examples
 */

import { AdminDashboardProps } from './types';
import { quickActionPresets, generateSampleActivities } from './variants';

// Example 1: Full Featured Admin Dashboard
export const fullAdminDashboard: AdminDashboardProps = {
  title: '🎯 Admin Dashboard',
  subtitle: 'Welcome back, Admin',
  user: {
    id: 'admin-1',
    name: 'John Doe',
    email: 'admin@example.com',
    role: 'Super Admin',
    avatar: 'https://i.pravatar.cc/150?img=1',
    lastLogin: new Date()
  },
  userStats: {
    total: 45678,
    active: 12345,
    new: 234,
    online: 1567,
    growth: 12.5,
    growthType: 'increase',
    byRole: {
      admin: 10,
      moderator: 50,
      user: 45618
    },
    recentSignups: [
      {
        id: 'user-1',
        name: 'Alice Johnson',
        email: 'alice@example.com',
        avatar: 'https://i.pravatar.cc/150?img=10',
        signupDate: new Date(Date.now() - 3600000)
      },
      {
        id: 'user-2',
        name: 'Bob Smith',
        email: 'bob@example.com',
        avatar: 'https://i.pravatar.cc/150?img=11',
        signupDate: new Date(Date.now() - 7200000)
      }
    ]
  },
  revenue: {
    total: 2456789,
    currency: '$',
    growth: 23.4,
    growthType: 'increase',
    mrr: 205000,
    arr: 2460000,
    arpu: 53.75,
    ltv: 645,
    churnRate: 2.3,
    byPeriod: [
      { period: 'Jan', value: 180000 },
      { period: 'Feb', value: 195000 },
      { period: 'Mar', value: 205000 },
      { period: 'Apr', value: 198000 },
      { period: 'May', value: 215000 },
      { period: 'Jun', value: 225000 }
    ]
  },
  systemHealth: [
    {
      id: 'server-1',
      name: 'Main Server',
      status: 'healthy',
      value: 45,
      maxValue: 100,
      unit: '%',
      lastChecked: new Date(),
      uptime: 99.99,
      details: {
        cpu: 45,
        memory: 62,
        disk: 38,
        network: 120,
        requests: 1234,
        errors: 2
      }
    },
    {
      id: 'database-1',
      name: 'Database',
      status: 'healthy',
      value: 68,
      maxValue: 100,
      unit: '%',
      details: {
        cpu: 35,
        memory: 68,
        disk: 72
      }
    },
    {
      id: 'cdn-1',
      name: 'CDN',
      status: 'warning',
      value: 85,
      maxValue: 100,
      unit: '%',
      details: {
        network: 850,
        requests: 45678
      }
    },
    {
      id: 'backup-1',
      name: 'Backup System',
      status: 'healthy',
      value: 100,
      maxValue: 100,
      unit: '%'
    }
  ],
  activities: generateSampleActivities(20),
  tasks: [
    {
      id: 'task-1',
      title: 'Review security audit report',
      description: 'Q4 2024 security audit findings',
      priority: 'high',
      status: 'in-progress',
      assignee: {
        id: 'user-1',
        name: 'Sarah Chen',
        avatar: 'https://i.pravatar.cc/150?img=5'
      },
      dueDate: new Date(Date.now() + 86400000),
      progress: 65,
      tags: ['security', 'audit']
    },
    {
      id: 'task-2',
      title: 'Deploy v2.5.0 to production',
      description: 'New features and bug fixes',
      priority: 'urgent',
      status: 'pending',
      assignee: {
        id: 'user-2',
        name: 'Mike Johnson',
        avatar: 'https://i.pravatar.cc/150?img=3'
      },
      dueDate: new Date(Date.now() + 3600000),
      tags: ['deployment', 'release']
    },
    {
      id: 'task-3',
      title: 'Update user documentation',
      priority: 'medium',
      status: 'pending',
      dueDate: new Date(Date.now() + 172800000),
      tags: ['docs']
    },
    {
      id: 'task-4',
      title: 'Optimize database queries',
      description: 'Performance improvements for user queries',
      priority: 'medium',
      status: 'completed',
      assignee: {
        id: 'user-3',
        name: 'Emma Wilson',
        avatar: 'https://i.pravatar.cc/150?img=9'
      },
      progress: 100,
      tags: ['database', 'performance']
    },
    {
      id: 'task-5',
      title: 'Set up monitoring alerts',
      priority: 'low',
      status: 'pending',
      tags: ['monitoring', 'alerts']
    }
  ],
  notifications: [
    {
      id: 'notif-1',
      type: 'error',
      title: 'Server Error',
      message: 'High CPU usage detected on server-3',
      timestamp: new Date(Date.now() - 600000),
      read: false,
      important: true,
      icon: '🚨'
    },
    {
      id: 'notif-2',
      type: 'success',
      title: 'Backup Complete',
      message: 'Daily backup completed successfully',
      timestamp: new Date(Date.now() - 1800000),
      read: false,
      icon: '✅'
    },
    {
      id: 'notif-3',
      type: 'info',
      title: 'New User Signup',
      message: '15 new users signed up today',
      timestamp: new Date(Date.now() - 3600000),
      read: true,
      icon: '👥'
    }
  ],
  quickActions: quickActionPresets,
  team: [
    {
      id: 'team-1',
      name: 'Sarah Chen',
      role: 'Lead Developer',
      avatar: 'https://i.pravatar.cc/150?img=5',
      email: 'sarah@example.com',
      department: 'Engineering',
      status: 'online',
      lastActive: new Date(),
      performance: {
        rating: 4.8,
        tasksCompleted: 145,
        efficiency: 92
      },
      projects: 5
    },
    {
      id: 'team-2',
      name: 'Mike Johnson',
      role: 'DevOps Engineer',
      avatar: 'https://i.pravatar.cc/150?img=3',
      email: 'mike@example.com',
      department: 'Operations',
      status: 'away',
      lastActive: new Date(Date.now() - 1800000),
      performance: {
        rating: 4.6,
        tasksCompleted: 98,
        efficiency: 88
      },
      projects: 3
    },
    {
      id: 'team-3',
      name: 'Emma Wilson',
      role: 'UI/UX Designer',
      avatar: 'https://i.pravatar.cc/150?img=9',
      email: 'emma@example.com',
      department: 'Design',
      status: 'online',
      lastActive: new Date(),
      performance: {
        rating: 4.9,
        tasksCompleted: 76,
        efficiency: 95
      },
      projects: 4
    }
  ],
  traffic: [
    {
      id: 'traffic-1',
      name: 'Organic Search',
      visitors: 45678,
      percentage: 42,
      change: 12.5,
      changeType: 'increase',
      icon: '🔍',
      color: '#10b981'
    },
    {
      id: 'traffic-2',
      name: 'Direct',
      visitors: 32456,
      percentage: 30,
      change: -3.2,
      changeType: 'decrease',
      icon: '🔗',
      color: '#6366f1'
    },
    {
      id: 'traffic-3',
      name: 'Social Media',
      visitors: 18234,
      percentage: 17,
      change: 28.7,
      changeType: 'increase',
      icon: '📱',
      color: '#f59e0b'
    },
    {
      id: 'traffic-4',
      name: 'Referral',
      visitors: 11890,
      percentage: 11,
      change: 5.4,
      changeType: 'increase',
      icon: '🔄',
      color: '#8b5cf6'
    }
  ],
  servers: [
    {
      id: 'srv-1',
      name: 'Web Server 1',
      region: 'US-East',
      cpu: 45,
      memory: 62,
      disk: 38,
      network: { in: 120, out: 85 },
      status: 'running',
      uptime: 720,
      responseTime: 45,
      requestsPerSecond: 1234,
      activeConnections: 567
    },
    {
      id: 'srv-2',
      name: 'Web Server 2',
      region: 'EU-West',
      cpu: 38,
      memory: 55,
      disk: 42,
      network: { in: 98, out: 76 },
      status: 'running',
      uptime: 680,
      responseTime: 52,
      requestsPerSecond: 987,
      activeConnections: 432
    }
  ],
  layout: {
    type: 'grid',
    columns: 12,
    gap: 'lg',
    responsive: true
  },
  theme: {
    mode: 'light',
    primaryColor: '#6366f1',
    accentColor: '#10b981'
  },
  showHeader: true,
  showSidebar: true,
  showSearch: true,
  showNotifications: true,
  showProfileMenu: true,
  showDateRange: true,
  dateRange: {
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    end: new Date(),
    preset: 'month'
  },
  refreshInterval: 30000,
  animations: true,
  realtime: false
};

// Example 2: Minimal Admin Dashboard
export const minimalAdminDashboard: AdminDashboardProps = {
  title: 'Dashboard',
  user: {
    id: 'admin-1',
    name: 'Admin',
    email: 'admin@example.com',
    role: 'Administrator'
  },
  userStats: {
    total: 1234,
    active: 567,
    new: 45,
    online: 89,
    growth: 5.2,
    growthType: 'increase'
  },
  revenue: {
    total: 98765,
    currency: '$',
    growth: 8.7,
    growthType: 'increase'
  },
  systemHealth: [
    {
      id: 'system-1',
      name: 'System',
      status: 'healthy',
      value: 98,
      maxValue: 100,
      unit: '%'
    }
  ],
  activities: generateSampleActivities(5),
  layout: {
    type: 'grid',
    columns: 12,
    gap: 'md',
    responsive: true
  },
  theme: {
    mode: 'light'
  },
  showHeader: true,
  showSidebar: false,
  showSearch: false,
  showDateRange: false
};

// Example 3: Dark Theme Dashboard
export const darkThemeDashboard: AdminDashboardProps = {
  ...fullAdminDashboard,
  title: '🌙 Dark Admin Dashboard',
  theme: {
    mode: 'dark',
    primaryColor: '#818cf8',
    accentColor: '#34d399',
    background: '#0f172a',
    surface: '#1e293b',
    border: '#334155'
  }
};

// Example 4: E-commerce Admin Dashboard
export const ecommerceAdminDashboard: AdminDashboardProps = {
  title: '🛍️ Store Admin',
  subtitle: 'E-commerce Management',
  user: {
    id: 'store-admin',
    name: 'Store Manager',
    email: 'manager@store.com',
    role: 'Store Admin'
  },
  userStats: {
    total: 8976,
    active: 2345,
    new: 123,
    online: 234,
    growth: 15.8,
    growthType: 'increase',
    byRole: {
      customer: 8900,
      vendor: 50,
      admin: 26
    }
  },
  revenue: {
    total: 567890,
    currency: '$',
    growth: 28.5,
    growthType: 'increase',
    mrr: 47324,
    byProduct: {
      'Electronics': 234567,
      'Clothing': 123456,
      'Home & Garden': 98765,
      'Sports': 67890,
      'Other': 43212
    }
  },
  products: [
    {
      id: 'prod-1',
      name: 'Wireless Headphones',
      sales: 1234,
      revenue: 98765,
      units: 567,
      growth: 23.4,
      growthType: 'increase',
      rating: 4.5,
      reviews: 234,
      inventory: 89,
      category: 'Electronics'
    },
    {
      id: 'prod-2',
      name: 'Smart Watch',
      sales: 987,
      revenue: 87654,
      units: 432,
      growth: 15.6,
      growthType: 'increase',
      rating: 4.3,
      reviews: 156,
      inventory: 45,
      category: 'Electronics'
    },
    {
      id: 'prod-3',
      name: 'Running Shoes',
      sales: 654,
      revenue: 45678,
      units: 321,
      growth: -5.2,
      growthType: 'decrease',
      rating: 4.7,
      reviews: 89,
      inventory: 234,
      category: 'Sports'
    }
  ],
  quickActions: [
    {
      id: 'add-product',
      label: 'Add Product',
      icon: '📦',
      color: 'bg-blue-500'
    },
    {
      id: 'process-orders',
      label: 'Process Orders',
      icon: '📋',
      color: 'bg-green-500',
      badge: { value: '12', color: 'bg-red-500' }
    },
    {
      id: 'manage-inventory',
      label: 'Inventory',
      icon: '📊',
      color: 'bg-purple-500'
    },
    {
      id: 'view-customers',
      label: 'Customers',
      icon: '👥',
      color: 'bg-yellow-500'
    },
    {
      id: 'promotions',
      label: 'Promotions',
      icon: '🎁',
      color: 'bg-pink-500'
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: '📈',
      color: 'bg-indigo-500'
    }
  ],
  theme: {
    mode: 'light',
    primaryColor: '#10b981',
    accentColor: '#f59e0b'
  }
};

// Example 5: SaaS Admin Dashboard
export const saasAdminDashboard: AdminDashboardProps = {
  title: '☁️ SaaS Platform Admin',
  subtitle: 'Subscription Management',
  user: {
    id: 'saas-admin',
    name: 'Platform Admin',
    email: 'admin@saas.com',
    role: 'Platform Administrator'
  },
  userStats: {
    total: 15678,
    active: 12345,
    new: 456,
    online: 2345,
    growth: 18.9,
    growthType: 'increase',
    byRole: {
      'Free': 8000,
      'Basic': 5000,
      'Pro': 2000,
      'Enterprise': 678
    }
  },
  revenue: {
    total: 1234567,
    currency: '$',
    growth: 32.1,
    growthType: 'increase',
    mrr: 102880,
    arr: 1234560,
    arpu: 82.95,
    ltv: 995.40,
    churnRate: 3.2
  },
  tickets: [
    {
      id: 'ticket-1',
      ticketNumber: 'SUP-2024-001',
      subject: 'Cannot access dashboard',
      status: 'open',
      priority: 'high',
      customer: {
        id: 'cust-1',
        name: 'John Smith',
        email: 'john@company.com',
        avatar: 'https://i.pravatar.cc/150?img=20'
      },
      createdAt: new Date(Date.now() - 3600000),
      messages: 3,
      category: 'Technical'
    },
    {
      id: 'ticket-2',
      ticketNumber: 'SUP-2024-002',
      subject: 'Billing question',
      status: 'pending',
      priority: 'medium',
      customer: {
        id: 'cust-2',
        name: 'Jane Doe',
        email: 'jane@business.com',
        avatar: 'https://i.pravatar.cc/150?img=21'
      },
      assignedTo: {
        id: 'support-1',
        name: 'Support Agent',
        avatar: 'https://i.pravatar.cc/150?img=30'
      },
      createdAt: new Date(Date.now() - 7200000),
      messages: 5,
      category: 'Billing'
    }
  ],
  theme: {
    mode: 'light',
    primaryColor: '#8b5cf6',
    accentColor: '#06b6d4'
  }
};

// Export all examples
export const adminDashboardExamples = {
  full: fullAdminDashboard,
  minimal: minimalAdminDashboard,
  dark: darkThemeDashboard,
  ecommerce: ecommerceAdminDashboard,
  saas: saasAdminDashboard
};