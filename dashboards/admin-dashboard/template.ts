/**
 * @fileoverview Admin Dashboard component template generator
 */

import { AdminDashboardProps } from './types';
import { 
  widgetStyles, 
  metricStyles, 
  statusColors, 
  priorityColors,
  activityIcons 
} from './variants';

/**
 * Generate header section
 */
const generateHeader = (props: AdminDashboardProps): string => {
  const { 
    title = 'Admin Dashboard', 
    user, 
    showSearch = true, 
    showNotifications = true, 
    showProfileMenu = true,
    notifications = []
  } = props;
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  return `
    <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
      <div class="px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Left section -->
          <div class="flex items-center">
            <button class="p-2 rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 lg:hidden">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
            <h1 class="ml-4 text-xl font-semibold text-gray-900 dark:text-white">${title}</h1>
          </div>
          
          <!-- Center section - Search -->
          ${showSearch ? `
            <div class="hidden md:block flex-1 max-w-lg mx-8">
              <div class="relative">
                <input
                  type="search"
                  placeholder="Search..."
                  class="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <div class="absolute left-3 top-2.5">
                  <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                </div>
              </div>
            </div>
          ` : ''}
          
          <!-- Right section -->
          <div class="flex items-center space-x-4">
            ${showNotifications ? `
              <button class="relative p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                </svg>
                ${unreadCount > 0 ? `
                  <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                ` : ''}
              </button>
            ` : ''}
            
            ${showProfileMenu && user ? `
              <div class="relative">
                <button class="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                  <img
                    src="${user.avatar || `https://ui-avatars.com/api/?name=${user.name}`}"
                    alt="${user.name}"
                    class="w-8 h-8 rounded-full"
                  />
                  <div class="hidden md:block text-left">
                    <p class="text-sm font-medium text-gray-900 dark:text-white">${user.name}</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">${user.role}</p>
                  </div>
                </button>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    </header>
  `;
};

/**
 * Generate sidebar navigation
 */
const generateSidebar = (props: AdminDashboardProps): string => {
  const { showSidebar = true } = props;
  
  if (!showSidebar) return '';
  
  const menuItems = [
    { icon: '🏠', label: 'Dashboard', active: true },
    { icon: '👥', label: 'Users', badge: '124' },
    { icon: '📊', label: 'Analytics' },
    { icon: '💰', label: 'Revenue' },
    { icon: '📦', label: 'Products' },
    { icon: '🎫', label: 'Support', badge: '8' },
    { icon: '⚙️', label: 'Settings' }
  ];
  
  return `
    <aside class="hidden lg:block w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      <nav class="h-full overflow-y-auto p-4">
        <ul class="space-y-1">
          ${menuItems.map(item => `
            <li>
              <a
                href="#"
                class="flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                  item.active 
                    ? 'bg-primary text-white' 
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }"
              >
                <div class="flex items-center">
                  <span class="text-xl mr-3">${item.icon}</span>
                  <span class="text-sm font-medium">${item.label}</span>
                </div>
                ${item.badge ? `
                  <span class="px-2 py-0.5 text-xs font-medium bg-red-500 text-white rounded-full">
                    ${item.badge}
                  </span>
                ` : ''}
              </a>
            </li>
          `).join('')}
        </ul>
      </nav>
    </aside>
  `;
};

/**
 * Generate metric card
 */
const generateMetricCard = (
  label: string,
  value: string | number,
  change?: number,
  changeType?: 'increase' | 'decrease' | 'stable',
  icon?: string,
  color?: string
): string => {
  const styles = metricStyles.default;
  
  return `
    <div class="${widgetStyles.card} ${styles.container}">
      <div class="flex items-start justify-between">
        <div>
          <p class="${styles.label}">${label}</p>
          <p class="${styles.value} text-gray-900 dark:text-white">${value}</p>
          ${change !== undefined ? `
            <div class="flex items-center mt-2">
              ${changeType === 'increase' ? `
                <svg class="w-4 h-4 text-green-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                </svg>
                <span class="${styles.change} text-green-600 dark:text-green-400">+${change}%</span>
              ` : changeType === 'decrease' ? `
                <svg class="w-4 h-4 text-red-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>
                </svg>
                <span class="${styles.change} text-red-600 dark:text-red-400">${change}%</span>
              ` : `
                <span class="${styles.change} text-gray-600 dark:text-gray-400">0%</span>
              `}
            </div>
          ` : ''}
        </div>
        ${icon ? `
          <div class="${styles.icon} ${color || 'bg-primary/10 text-primary'}">
            ${icon}
          </div>
        ` : ''}
      </div>
    </div>
  `;
};

/**
 * Generate activity feed
 */
const generateActivityFeed = (activities: any[]): string => {
  return `
    <div class="${widgetStyles.card}">
      <div class="p-6 border-b border-gray-200 dark:border-gray-700">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
      </div>
      <div class="max-h-96 overflow-y-auto">
        ${activities.slice(0, 10).map((activity, idx) => `
          <div class="p-4 ${idx > 0 ? 'border-t border-gray-100 dark:border-gray-700' : ''} hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
            <div class="flex items-start space-x-3">
              ${activity.userAvatar ? `
                <img src="${activity.userAvatar}" alt="${activity.userName}" class="w-8 h-8 rounded-full flex-shrink-0">
              ` : `
                <div class="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                  <span class="text-xs font-medium text-gray-600 dark:text-gray-400">
                    ${activity.userName ? activity.userName.charAt(0).toUpperCase() : '?'}
                  </span>
                </div>
              `}
              <div class="flex-1 min-w-0">
                <p class="text-sm text-gray-900 dark:text-white">
                  <span class="font-medium">${activity.userName}</span>
                  <span class="text-gray-600 dark:text-gray-400"> ${activity.action}</span>
                  ${activity.target ? `<span class="font-medium"> ${activity.target}</span>` : ''}
                </p>
                <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  ${new Date(activity.timestamp).toLocaleString()}
                </p>
              </div>
              ${activity.status ? `
                <span class="flex-shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[activity.status]}">
                  ${activity.status}
                </span>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
};

/**
 * Generate quick actions grid
 */
const generateQuickActions = (actions: any[]): string => {
  return `
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      ${actions.map(action => `
        <button
          class="relative p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary hover:shadow-md transition-all group"
          ${action.disabled ? 'disabled' : ''}
        >
          <div class="flex flex-col items-center text-center">
            <div class="w-12 h-12 rounded-lg ${action.color || 'bg-gray-100 dark:bg-gray-700'} text-white flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              ${action.icon}
            </div>
            <span class="text-xs font-medium text-gray-900 dark:text-white">${action.label}</span>
          </div>
          ${action.badge ? `
            <span class="absolute -top-2 -right-2 px-2 py-0.5 text-xs font-bold text-white ${action.badge.color || 'bg-red-500'} rounded-full">
              ${action.badge.value}
            </span>
          ` : ''}
        </button>
      `).join('')}
    </div>
  `;
};

/**
 * Generate tasks list
 */
const generateTasksList = (tasks: any[]): string => {
  return `
    <div class="${widgetStyles.card}">
      <div class="p-6 border-b border-gray-200 dark:border-gray-700">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Tasks</h3>
          <button class="text-sm text-primary hover:underline">View All</button>
        </div>
      </div>
      <div class="divide-y divide-gray-200 dark:divide-gray-700">
        ${tasks.slice(0, 5).map(task => `
          <div class="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
            <div class="flex items-start space-x-3">
              <input
                type="checkbox"
                ${task.status === 'completed' ? 'checked' : ''}
                class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white ${task.status === 'completed' ? 'line-through opacity-50' : ''}">
                  ${task.title}
                </p>
                ${task.description ? `
                  <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">${task.description}</p>
                ` : ''}
                <div class="flex items-center mt-2 space-x-4">
                  <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${priorityColors[task.priority]}">
                    ${task.priority}
                  </span>
                  ${task.dueDate ? `
                    <span class="text-xs text-gray-500 dark:text-gray-400">
                      Due: ${new Date(task.dueDate).toLocaleDateString()}
                    </span>
                  ` : ''}
                  ${task.assignee ? `
                    <div class="flex items-center">
                      <img src="${task.assignee.avatar || `https://ui-avatars.com/api/?name=${task.assignee.name}`}" alt="${task.assignee.name}" class="w-5 h-5 rounded-full">
                      <span class="ml-1 text-xs text-gray-500 dark:text-gray-400">${task.assignee.name}</span>
                    </div>
                  ` : ''}
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
};

/**
 * Generate revenue chart
 */
const generateRevenueChart = (): string => {
  return `
    <div class="${widgetStyles.card}">
      <div class="p-6 border-b border-gray-200 dark:border-gray-700">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Revenue Overview</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Monthly revenue for the last year</p>
          </div>
          <select class="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1 bg-white dark:bg-gray-800">
            <option>Last 12 months</option>
            <option>Last 6 months</option>
            <option>Last 3 months</option>
            <option>This year</option>
          </select>
        </div>
      </div>
      <div class="p-6">
        <canvas id="revenue-chart" height="300"></canvas>
      </div>
    </div>
  `;
};

/**
 * Generate system health monitors
 */
const generateSystemHealth = (health: any[]): string => {
  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      ${health.map(system => {
        const statusColor = system.status === 'healthy' ? 'green' : 
                           system.status === 'warning' ? 'yellow' : 
                           system.status === 'critical' ? 'red' : 'gray';
        const percentage = system.maxValue ? (system.value / system.maxValue) * 100 : 0;
        
        return `
          <div class="${widgetStyles.card} p-4">
            <div class="flex items-center justify-between mb-2">
              <h4 class="text-sm font-medium text-gray-900 dark:text-white">${system.name}</h4>
              <span class="w-2 h-2 rounded-full bg-${statusColor}-500"></span>
            </div>
            ${system.value !== undefined ? `
              <div class="mb-2">
                <div class="flex items-baseline">
                  <span class="text-2xl font-bold text-gray-900 dark:text-white">${system.value}</span>
                  ${system.unit ? `<span class="ml-1 text-sm text-gray-500">${system.unit}</span>` : ''}
                </div>
              </div>
              ${system.maxValue ? `
                <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div class="bg-${statusColor}-500 h-2 rounded-full transition-all duration-500" style="width: ${percentage}%"></div>
                </div>
              ` : ''}
            ` : ''}
            ${system.details ? `
              <div class="mt-3 space-y-1 text-xs">
                ${system.details.cpu !== undefined ? `
                  <div class="flex justify-between">
                    <span class="text-gray-500">CPU</span>
                    <span class="font-medium text-gray-700 dark:text-gray-300">${system.details.cpu}%</span>
                  </div>
                ` : ''}
                ${system.details.memory !== undefined ? `
                  <div class="flex justify-between">
                    <span class="text-gray-500">Memory</span>
                    <span class="font-medium text-gray-700 dark:text-gray-300">${system.details.memory}%</span>
                  </div>
                ` : ''}
                ${system.details.disk !== undefined ? `
                  <div class="flex justify-between">
                    <span class="text-gray-500">Disk</span>
                    <span class="font-medium text-gray-700 dark:text-gray-300">${system.details.disk}%</span>
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
};

/**
 * Admin Dashboard template generator
 */
export const adminDashboardTemplate = (props: AdminDashboardProps): string => {
  const {
    userStats,
    revenue,
    systemHealth = [],
    activities = [],
    tasks = [],
    quickActions = [],
    showDateRange = true,
    theme = { mode: 'light' }
  } = props;
  
  return `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900" data-theme="${theme.mode}">
      ${generateHeader(props)}
      
      <div class="flex h-[calc(100vh-4rem)]">
        ${generateSidebar(props)}
        
        <!-- Main Content -->
        <main class="flex-1 overflow-y-auto">
          <div class="p-6 space-y-6">
            <!-- Date Range & Actions -->
            ${showDateRange ? `
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div class="flex items-center space-x-4">
                  <button class="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                    <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    Last 30 days
                  </button>
                  <button class="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90">
                    <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                    </svg>
                    Export Report
                  </button>
                </div>
              </div>
            ` : ''}
            
            <!-- Quick Actions -->
            ${quickActions.length > 0 ? generateQuickActions(quickActions) : ''}
            
            <!-- Stats Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              ${userStats ? generateMetricCard(
                'Total Users',
                userStats.total.toLocaleString(),
                userStats.growth,
                userStats.growthType,
                '👥',
                'bg-blue-100 text-blue-600'
              ) : ''}
              ${userStats ? generateMetricCard(
                'Active Users',
                userStats.active.toLocaleString(),
                undefined,
                undefined,
                '🟢',
                'bg-green-100 text-green-600'
              ) : ''}
              ${revenue ? generateMetricCard(
                'Revenue',
                `${revenue.currency}${(revenue.total / 1000).toFixed(1)}k`,
                revenue.growth,
                revenue.growthType,
                '💰',
                'bg-purple-100 text-purple-600'
              ) : ''}
              ${systemHealth.length > 0 ? generateMetricCard(
                'System Health',
                `${systemHealth.filter(s => s.status === 'healthy').length}/${systemHealth.length}`,
                undefined,
                undefined,
                '❤️',
                'bg-red-100 text-red-600'
              ) : ''}
            </div>
            
            <!-- System Health -->
            ${systemHealth.length > 0 ? `
              <div>
                <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">System Health</h2>
                ${generateSystemHealth(systemHealth)}
              </div>
            ` : ''}
            
            <!-- Main Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <!-- Revenue Chart - 2 columns -->
              <div class="lg:col-span-2">
                ${generateRevenueChart()}
              </div>
              
              <!-- Activity Feed - 1 column -->
              <div class="lg:col-span-1">
                ${activities.length > 0 ? generateActivityFeed(activities) : ''}
              </div>
              
              <!-- Tasks List - Full width -->
              <div class="lg:col-span-3">
                ${tasks.length > 0 ? generateTasksList(tasks) : ''}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    
    <script>
      // Initialize chart
      document.addEventListener('DOMContentLoaded', function() {
        const ctx = document.getElementById('revenue-chart');
        if (ctx) {
          // Chart initialization would go here
          console.log('Revenue chart initialized');
        }
      });
      
      // Handle real-time updates
      if (${props.realtime}) {
        const ws = new WebSocket('${props.websocketUrl || 'wss://example.com/ws'}');
        ws.onmessage = function(event) {
          console.log('Real-time update:', event.data);
        };
      }
    </script>
  `;
};

export default adminDashboardTemplate;