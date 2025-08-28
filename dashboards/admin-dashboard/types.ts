/**
 * @fileoverview TypeScript interfaces for Admin Dashboard component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * User activity data
 */
export interface UserActivity {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  userRole?: string;
  action: string;
  target?: string;
  timestamp: Date | string;
  ip?: string;
  device?: string;
  location?: string;
  status?: 'success' | 'warning' | 'error';
  details?: string;
}

/**
 * System health metrics
 */
export interface SystemHealth {
  id: string;
  name: string;
  status: 'healthy' | 'warning' | 'critical' | 'offline';
  value?: number;
  maxValue?: number;
  unit?: string;
  lastChecked?: Date | string;
  uptime?: number;
  details?: {
    cpu?: number;
    memory?: number;
    disk?: number;
    network?: number;
    requests?: number;
    errors?: number;
  };
}

/**
 * User statistics
 */
export interface UserStats {
  total: number;
  active: number;
  new: number;
  online: number;
  growth: number;
  growthType: 'increase' | 'decrease' | 'stable';
  byRole?: Record<string, number>;
  byStatus?: Record<string, number>;
  byCountry?: Record<string, number>;
  recentSignups?: Array<{
    id: string;
    name: string;
    email: string;
    avatar?: string;
    signupDate: Date | string;
  }>;
}

/**
 * Revenue metrics
 */
export interface RevenueMetrics {
  total: number;
  currency: string;
  growth: number;
  growthType: 'increase' | 'decrease' | 'stable';
  mrr?: number;
  arr?: number;
  arpu?: number;
  ltv?: number;
  churnRate?: number;
  byPeriod?: Array<{
    period: string;
    value: number;
  }>;
  byProduct?: Record<string, number>;
  byRegion?: Record<string, number>;
}

/**
 * Task item
 */
export interface TaskItem {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  assignee?: {
    id: string;
    name: string;
    avatar?: string;
  };
  dueDate?: Date | string;
  tags?: string[];
  progress?: number;
  subtasks?: TaskItem[];
  attachments?: number;
  comments?: number;
}

/**
 * Notification item
 */
export interface NotificationItem {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'message';
  title: string;
  message?: string;
  timestamp: Date | string;
  read: boolean;
  important?: boolean;
  actionUrl?: string;
  actionText?: string;
  sender?: {
    name: string;
    avatar?: string;
  };
  icon?: string;
}

/**
 * Quick action
 */
export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  color?: string;
  description?: string;
  action?: () => void;
  url?: string;
  badge?: {
    value: string | number;
    color?: string;
  };
  disabled?: boolean;
}

/**
 * Team member
 */
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  email?: string;
  department?: string;
  status: 'online' | 'offline' | 'away' | 'busy';
  lastActive?: Date | string;
  performance?: {
    rating: number;
    tasksCompleted: number;
    efficiency: number;
  };
  projects?: number;
}

/**
 * Calendar event
 */
export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startDate: Date | string;
  endDate?: Date | string;
  allDay?: boolean;
  type: 'meeting' | 'deadline' | 'reminder' | 'event' | 'task';
  color?: string;
  attendees?: Array<{
    id: string;
    name: string;
    avatar?: string;
  }>;
  location?: string;
  recurring?: boolean;
}

/**
 * Support ticket
 */
export interface SupportTicket {
  id: string;
  ticketNumber: string;
  subject: string;
  status: 'open' | 'pending' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  customer: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  };
  assignedTo?: {
    id: string;
    name: string;
    avatar?: string;
  };
  createdAt: Date | string;
  updatedAt?: Date | string;
  responseTime?: number;
  messages?: number;
  category?: string;
}

/**
 * Traffic source
 */
export interface TrafficSource {
  id: string;
  name: string;
  visitors: number;
  percentage: number;
  change: number;
  changeType: 'increase' | 'decrease' | 'stable';
  icon?: string;
  color?: string;
}

/**
 * Server metric
 */
export interface ServerMetric {
  id: string;
  name: string;
  region?: string;
  cpu: number;
  memory: number;
  disk: number;
  network: {
    in: number;
    out: number;
  };
  status: 'running' | 'stopped' | 'warning' | 'error';
  uptime: number;
  responseTime: number;
  requestsPerSecond?: number;
  activeConnections?: number;
}

/**
 * Product metric
 */
export interface ProductMetric {
  id: string;
  name: string;
  sales: number;
  revenue: number;
  units: number;
  growth: number;
  growthType: 'increase' | 'decrease' | 'stable';
  rating?: number;
  reviews?: number;
  inventory?: number;
  category?: string;
  image?: string;
}

/**
 * Dashboard widget configuration
 */
export interface DashboardWidget {
  id: string;
  type: 'stats' | 'chart' | 'list' | 'table' | 'calendar' | 'map' | 'custom';
  title?: string;
  subtitle?: string;
  size: 'small' | 'medium' | 'large' | 'full';
  position?: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
  refreshInterval?: number;
  data?: any;
  config?: any;
  visible?: boolean;
}

/**
 * Dashboard layout configuration
 */
export interface DashboardLayout {
  type: 'grid' | 'flex' | 'masonry' | 'custom';
  columns?: number;
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  responsive?: boolean;
  breakpoints?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
}

/**
 * Dashboard theme
 */
export interface DashboardTheme {
  mode: 'light' | 'dark' | 'auto';
  primaryColor?: string;
  accentColor?: string;
  background?: string;
  surface?: string;
  border?: string;
  text?: {
    primary?: string;
    secondary?: string;
    muted?: string;
  };
  charts?: {
    colors?: string[];
    gridColor?: string;
    axisColor?: string;
  };
}

/**
 * Admin Dashboard component properties
 */
export interface AdminDashboardProps extends BaseComponentProps {
  /** Dashboard title */
  title?: string;
  
  /** Dashboard subtitle */
  subtitle?: string;
  
  /** User information */
  user?: {
    id: string;
    name: string;
    email: string;
    role: string;
    avatar?: string;
    lastLogin?: Date | string;
  };
  
  /** User statistics */
  userStats?: UserStats;
  
  /** Revenue metrics */
  revenue?: RevenueMetrics;
  
  /** System health */
  systemHealth?: SystemHealth[];
  
  /** Recent activities */
  activities?: UserActivity[];
  
  /** Tasks */
  tasks?: TaskItem[];
  
  /** Notifications */
  notifications?: NotificationItem[];
  
  /** Quick actions */
  quickActions?: QuickAction[];
  
  /** Team members */
  team?: TeamMember[];
  
  /** Calendar events */
  events?: CalendarEvent[];
  
  /** Support tickets */
  tickets?: SupportTicket[];
  
  /** Traffic sources */
  traffic?: TrafficSource[];
  
  /** Server metrics */
  servers?: ServerMetric[];
  
  /** Product metrics */
  products?: ProductMetric[];
  
  /** Custom widgets */
  widgets?: DashboardWidget[];
  
  /** Layout configuration */
  layout?: DashboardLayout;
  
  /** Theme configuration */
  theme?: DashboardTheme;
  
  /** Show header */
  showHeader?: boolean;
  
  /** Show sidebar */
  showSidebar?: boolean;
  
  /** Show search */
  showSearch?: boolean;
  
  /** Show notifications */
  showNotifications?: boolean;
  
  /** Show profile menu */
  showProfileMenu?: boolean;
  
  /** Show date range picker */
  showDateRange?: boolean;
  
  /** Date range */
  dateRange?: {
    start: Date | string;
    end: Date | string;
    preset?: 'today' | 'yesterday' | 'week' | 'month' | 'quarter' | 'year' | 'custom';
  };
  
  /** Refresh interval (ms) */
  refreshInterval?: number;
  
  /** Enable animations */
  animations?: boolean;
  
  /** Enable real-time updates */
  realtime?: boolean;
  
  /** WebSocket URL for real-time */
  websocketUrl?: string;
  
  /** API endpoints */
  endpoints?: {
    users?: string;
    revenue?: string;
    health?: string;
    activities?: string;
    tasks?: string;
    notifications?: string;
  };
  
  /** Container classes */
  containerClassName?: string;
  
  /** Dashboard ID */
  dashboardId?: string;
  
  /** Event handlers */
  onRefresh?: () => void;
  onDateRangeChange?: (range: { start: Date; end: Date }) => void;
  onWidgetAction?: (widgetId: string, action: string) => void;
  onNotificationClick?: (notification: NotificationItem) => void;
  onTaskUpdate?: (task: TaskItem) => void;
  onQuickAction?: (action: QuickAction) => void;
}