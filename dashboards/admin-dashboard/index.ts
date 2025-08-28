/**
 * @component Admin Dashboard
 * @description Comprehensive administrative dashboard with user management and system monitoring
 * @category dashboards
 * @usage admin, dashboard, management, monitoring, analytics, users, system
 * @style default, dark, midnight, corporate, minimal, glass
 * @responsive mobile-first design, responsive grid, adaptive layouts
 * @dependencies tailwindcss, charts, metrics, real-time, websocket
 * @keywords admin, dashboard, management, monitoring, analytics, system, users
 * @difficulty advanced
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { adminDashboardTemplate } from './template';
import { AdminDashboardProps } from './types';
import { adminDashboardVariants, quickActionPresets, generateSampleActivities } from './variants';

export const adminDashboardComponent: NexiteComponent<AdminDashboardProps> = {
  // Basic Information
  id: 'nx-dashboards-admin',
  label: 'Admin Dashboard',
  category: 'dashboards',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="7" height="7"/>
    <rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/>
  </svg>`,
  description: 'Full-featured administrative dashboard with comprehensive management tools',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive admin dashboard component featuring user management statistics, revenue metrics, system health monitoring, real-time activity feeds, task management, team overview, quick actions, notifications system, traffic analytics, server monitoring, product metrics, support ticket tracking, customizable widgets, responsive sidebar navigation, date range filtering, export capabilities, dark/light theme support, real-time WebSocket updates, chart visualizations, and complete administrative controls. Perfect for SaaS platforms, e-commerce admin panels, enterprise management systems, and any application requiring comprehensive administrative oversight.',
    
    keywords: [
      // Primary keywords
      'admin-dashboard', 'dashboard', 'admin-panel', 'control-panel',
      'management-dashboard', 'administrative-interface', 'admin-ui',
      
      // Features
      'user-management', 'user-statistics', 'user-analytics',
      'revenue-tracking', 'revenue-metrics', 'financial-dashboard',
      'system-monitoring', 'system-health', 'server-monitoring',
      'activity-feed', 'activity-log', 'audit-trail',
      'task-management', 'task-tracking', 'todo-management',
      'team-overview', 'team-management', 'employee-dashboard',
      'notifications', 'alerts', 'real-time-updates',
      'quick-actions', 'shortcuts', 'admin-tools',
      
      // Analytics
      'traffic-analytics', 'visitor-tracking', 'user-behavior',
      'conversion-metrics', 'performance-metrics', 'kpi-tracking',
      'data-visualization', 'charts', 'graphs', 'reports',
      
      // Technical
      'real-time-dashboard', 'websocket-updates', 'live-data',
      'responsive-dashboard', 'mobile-admin', 'adaptive-layout',
      'dark-mode', 'theme-switching', 'customizable-ui',
      
      // Industries
      'saas-admin', 'ecommerce-admin', 'enterprise-dashboard',
      'platform-management', 'business-intelligence', 'analytics-platform',
      'crm-dashboard', 'erp-dashboard', 'cms-admin',
      
      // Monitoring
      'server-status', 'uptime-monitoring', 'error-tracking',
      'performance-monitoring', 'resource-usage', 'system-metrics',
      'database-monitoring', 'api-monitoring', 'service-health',
      
      // Management
      'content-management', 'product-management', 'order-management',
      'customer-management', 'inventory-management', 'project-management',
      'support-tickets', 'helpdesk', 'customer-service'
    ],
    
    useCases: [
      'admin-dashboard', 'management-panel', 'control-center',
      'monitoring-dashboard', 'analytics-dashboard', 'business-dashboard',
      'saas-admin', 'ecommerce-admin', 'platform-admin',
      'enterprise-management', 'team-management', 'project-oversight',
      'system-monitoring', 'performance-tracking', 'user-analytics'
    ],
    
    styles: [
      'default', 'dark', 'midnight', 'corporate',
      'minimal', 'glass', 'modern', 'professional',
      'colorful', 'monochrome'
    ],
    
    variants: [
      'full-featured', 'minimal', 'analytics-focused',
      'ecommerce', 'saas', 'enterprise', 'startup',
      'monitoring', 'support', 'content-management'
    ],
    
    difficulty: 'advanced',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-data-statistics-dashboard'
    ],
    
    intents: [
      'I need an admin dashboard',
      'Create admin panel',
      'Build management dashboard',
      'Make control panel',
      'Add administrative interface',
      'Create user management dashboard',
      'Build system monitoring dashboard',
      'Make analytics dashboard',
      'Add revenue tracking dashboard',
      'Create team management panel',
      'Build task management dashboard',
      'Make support ticket system',
      'Add server monitoring panel',
      'Create business intelligence dashboard',
      'Build SaaS admin panel',
      'Make e-commerce admin',
      'Add enterprise dashboard',
      'Create platform management',
      'Build comprehensive admin UI',
      'Make full-featured dashboard'
    ],
    
    industries: [
      'technology', 'saas', 'e-commerce', 'finance',
      'healthcare', 'education', 'enterprise', 'startup',
      'consulting', 'marketing', 'retail', 'manufacturing',
      'logistics', 'hospitality', 'government', 'non-profit'
    ]
  },

  // Template & Rendering
  template: adminDashboardTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Admin Dashboard',
    subtitle: 'System Overview',
    user: {
      id: 'admin-1',
      name: 'Administrator',
      email: 'admin@example.com',
      role: 'Admin'
    },
    userStats: {
      total: 1234,
      active: 567,
      new: 45,
      online: 89,
      growth: 12.5,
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
        id: 'server-1',
        name: 'Main Server',
        status: 'healthy',
        value: 72,
        maxValue: 100,
        unit: '%',
        details: {
          cpu: 45,
          memory: 72,
          disk: 38
        }
      },
      {
        id: 'database-1',
        name: 'Database',
        status: 'healthy',
        value: 58,
        maxValue: 100,
        unit: '%'
      }
    ],
    activities: generateSampleActivities(10),
    tasks: [
      {
        id: 'task-1',
        title: 'Review system logs',
        priority: 'medium',
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000)
      },
      {
        id: 'task-2',
        title: 'Update user permissions',
        priority: 'high',
        status: 'in-progress',
        progress: 50
      }
    ],
    quickActions: quickActionPresets.slice(0, 6),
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
    animations: true,
    realtime: false
  },

  // Variants Configuration
  variants: adminDashboardVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    widgets: true,
    themes: true,
    navigation: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'charts'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      title: '🎯 Admin Dashboard',
      subtitle: 'Welcome back, Admin',
      user: {
        id: 'demo-admin',
        name: 'John Doe',
        email: 'admin@nexite.com',
        role: 'Super Admin',
        avatar: 'https://i.pravatar.cc/150?img=1',
        lastLogin: new Date()
      },
      userStats: {
        total: 45678,
        active: 12345,
        new: 234,
        online: 1567,
        growth: 15.8,
        growthType: 'increase',
        byRole: {
          admin: 12,
          moderator: 56,
          user: 45610
        }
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
        churnRate: 2.3
      },
      systemHealth: [
        {
          id: 'server-main',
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
          id: 'db-primary',
          name: 'Primary Database',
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
          id: 'cdn',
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
          id: 'backup',
          name: 'Backup System',
          status: 'healthy',
          value: 100,
          maxValue: 100,
          unit: '%'
        }
      ],
      activities: [
        {
          id: 'act-1',
          userId: 'user-1',
          userName: 'Sarah Chen',
          userAvatar: 'https://i.pravatar.cc/150?img=5',
          userRole: 'Admin',
          action: 'deployed',
          target: 'v2.5.0 to production',
          timestamp: new Date(Date.now() - 600000),
          status: 'success',
          details: 'Deployment completed successfully'
        },
        {
          id: 'act-2',
          userId: 'user-2',
          userName: 'Mike Johnson',
          userAvatar: 'https://i.pravatar.cc/150?img=3',
          userRole: 'Developer',
          action: 'updated',
          target: 'user permissions',
          timestamp: new Date(Date.now() - 1800000),
          status: 'success'
        },
        {
          id: 'act-3',
          userId: 'user-3',
          userName: 'Emma Wilson',
          userAvatar: 'https://i.pravatar.cc/150?img=9',
          userRole: 'Support',
          action: 'resolved',
          target: 'critical support ticket',
          timestamp: new Date(Date.now() - 3600000),
          status: 'success'
        },
        {
          id: 'act-4',
          userId: 'system',
          userName: 'System',
          action: 'detected',
          target: 'high CPU usage',
          timestamp: new Date(Date.now() - 7200000),
          status: 'warning',
          details: 'CPU usage exceeded 90% threshold'
        },
        {
          id: 'act-5',
          userId: 'user-4',
          userName: 'David Kim',
          userAvatar: 'https://i.pravatar.cc/150?img=7',
          userRole: 'Admin',
          action: 'created',
          target: 'backup snapshot',
          timestamp: new Date(Date.now() - 10800000),
          status: 'success'
        }
      ],
      tasks: [
        {
          id: 'task-demo-1',
          title: 'Review Q4 security audit',
          description: 'Complete security audit review and implement recommendations',
          priority: 'high',
          status: 'in-progress',
          assignee: {
            id: 'user-1',
            name: 'Sarah Chen',
            avatar: 'https://i.pravatar.cc/150?img=5'
          },
          dueDate: new Date(Date.now() + 86400000),
          progress: 65,
          tags: ['security', 'audit', 'compliance'],
          attachments: 3,
          comments: 12
        },
        {
          id: 'task-demo-2',
          title: 'Deploy v2.6.0',
          description: 'Production deployment with new features',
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
          id: 'task-demo-3',
          title: 'Update API documentation',
          description: 'Document new API endpoints',
          priority: 'medium',
          status: 'pending',
          dueDate: new Date(Date.now() + 172800000),
          tags: ['documentation', 'api']
        },
        {
          id: 'task-demo-4',
          title: 'Database optimization',
          description: 'Optimize slow queries identified in performance review',
          priority: 'medium',
          status: 'completed',
          assignee: {
            id: 'user-3',
            name: 'Emma Wilson',
            avatar: 'https://i.pravatar.cc/150?img=9'
          },
          progress: 100,
          tags: ['database', 'performance', 'optimization']
        },
        {
          id: 'task-demo-5',
          title: 'Configure monitoring alerts',
          description: 'Set up alerts for critical system metrics',
          priority: 'low',
          status: 'pending',
          tags: ['monitoring', 'alerts', 'devops']
        }
      ],
      notifications: [
        {
          id: 'notif-1',
          type: 'error',
          title: 'Server Alert',
          message: 'High memory usage detected on production server',
          timestamp: new Date(Date.now() - 300000),
          read: false,
          important: true,
          icon: '🚨',
          actionUrl: '/servers',
          actionText: 'View Details'
        },
        {
          id: 'notif-2',
          type: 'success',
          title: 'Deployment Complete',
          message: 'Version 2.5.0 successfully deployed to production',
          timestamp: new Date(Date.now() - 900000),
          read: false,
          icon: '✅'
        },
        {
          id: 'notif-3',
          type: 'info',
          title: 'New Users',
          message: '47 new users signed up today',
          timestamp: new Date(Date.now() - 1800000),
          read: false,
          icon: '👥',
          actionUrl: '/users',
          actionText: 'View Users'
        },
        {
          id: 'notif-4',
          type: 'warning',
          title: 'Backup Warning',
          message: 'Backup storage is 85% full',
          timestamp: new Date(Date.now() - 3600000),
          read: true,
          icon: '⚠️'
        }
      ],
      quickActions: quickActionPresets,
      team: [
        {
          id: 'team-1',
          name: 'Sarah Chen',
          role: 'Lead Developer',
          avatar: 'https://i.pravatar.cc/150?img=5',
          email: 'sarah@nexite.com',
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
          email: 'mike@nexite.com',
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
          email: 'emma@nexite.com',
          department: 'Design',
          status: 'online',
          lastActive: new Date(),
          performance: {
            rating: 4.9,
            tasksCompleted: 76,
            efficiency: 95
          },
          projects: 4
        },
        {
          id: 'team-4',
          name: 'David Kim',
          role: 'Product Manager',
          avatar: 'https://i.pravatar.cc/150?img=7',
          email: 'david@nexite.com',
          department: 'Product',
          status: 'busy',
          lastActive: new Date(),
          performance: {
            rating: 4.7,
            tasksCompleted: 89,
            efficiency: 90
          },
          projects: 6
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
    },
    containerClasses: 'min-h-screen',
    description: 'Comprehensive admin dashboard with full management capabilities'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['admin', 'dashboard', 'management', 'monitoring', 'analytics', 'control-panel']
};

export default adminDashboardComponent;

// Export types for external use
export type { 
  AdminDashboardProps,
  UserActivity,
  SystemHealth,
  UserStats,
  RevenueMetrics,
  TaskItem,
  NotificationItem,
  QuickAction,
  TeamMember,
  CalendarEvent,
  SupportTicket,
  TrafficSource,
  ServerMetric,
  ProductMetric,
  DashboardWidget,
  DashboardLayout,
  DashboardTheme
} from './types';
export { adminDashboardVariants, quickActionPresets, generateSampleActivities } from './variants';
export { adminDashboardTemplate } from './template';
export { adminDashboardExamples } from './examples';