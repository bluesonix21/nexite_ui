// dashboards/admin-dashboard/variants.ts
var dashboardThemes = {
  light: {
    mode: "light",
    primaryColor: "#6366f1",
    accentColor: "#10b981",
    background: "#f9fafb",
    surface: "#ffffff",
    border: "#e5e7eb",
    text: {
      primary: "#111827",
      secondary: "#6b7280",
      muted: "#9ca3af"
    },
    charts: {
      colors: ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16"],
      gridColor: "#e5e7eb",
      axisColor: "#9ca3af"
    }
  },
  dark: {
    mode: "dark",
    primaryColor: "#818cf8",
    accentColor: "#34d399",
    background: "#0f172a",
    surface: "#1e293b",
    border: "#334155",
    text: {
      primary: "#f1f5f9",
      secondary: "#cbd5e1",
      muted: "#94a3b8"
    },
    charts: {
      colors: ["#818cf8", "#34d399", "#fbbf24", "#f87171", "#a78bfa", "#f472b6", "#22d3ee", "#a3e635"],
      gridColor: "#334155",
      axisColor: "#64748b"
    }
  },
  midnight: {
    mode: "dark",
    primaryColor: "#3b82f6",
    accentColor: "#06b6d4",
    background: "#020617",
    surface: "#0f172a",
    border: "#1e293b",
    text: {
      primary: "#f8fafc",
      secondary: "#e2e8f0",
      muted: "#94a3b8"
    },
    charts: {
      colors: ["#3b82f6", "#06b6d4", "#14b8a6", "#22c55e", "#eab308", "#f97316", "#ef4444", "#ec4899"],
      gridColor: "#1e293b",
      axisColor: "#475569"
    }
  },
  corporate: {
    mode: "light",
    primaryColor: "#1e40af",
    accentColor: "#0891b2",
    background: "#f8fafc",
    surface: "#ffffff",
    border: "#cbd5e1",
    text: {
      primary: "#0f172a",
      secondary: "#475569",
      muted: "#94a3b8"
    },
    charts: {
      colors: ["#1e40af", "#0891b2", "#0d9488", "#059669", "#84cc16", "#facc15", "#fb923c", "#dc2626"],
      gridColor: "#e2e8f0",
      axisColor: "#94a3b8"
    }
  }
};
var dashboardLayouts = {
  default: {
    type: "grid",
    columns: 12,
    gap: "lg",
    responsive: true,
    breakpoints: {
      mobile: 1,
      tablet: 6,
      desktop: 12
    }
  },
  compact: {
    type: "grid",
    columns: 12,
    gap: "md",
    responsive: true,
    breakpoints: {
      mobile: 1,
      tablet: 4,
      desktop: 12
    }
  },
  spacious: {
    type: "grid",
    columns: 12,
    gap: "xl",
    responsive: true,
    breakpoints: {
      mobile: 1,
      tablet: 6,
      desktop: 12
    }
  },
  flex: {
    type: "flex",
    gap: "lg",
    responsive: true
  },
  masonry: {
    type: "masonry",
    columns: 4,
    gap: "lg",
    responsive: true
  }
};
var quickActionPresets = [
  {
    id: "add-user",
    label: "Add User",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
    </svg>`,
    color: "bg-blue-500",
    description: "Create a new user account"
  },
  {
    id: "generate-report",
    label: "Generate Report",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v1a1 1 0 001 1h4a1 1 0 001-1v-1m3-2V8a2 2 0 00-2-2H8a2 2 0 00-2 2v8m5-4h4"/>
    </svg>`,
    color: "bg-green-500",
    description: "Export analytics report"
  },
  {
    id: "system-backup",
    label: "Backup",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
    </svg>`,
    color: "bg-purple-500",
    description: "Create system backup"
  },
  {
    id: "send-notification",
    label: "Send Notification",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
    </svg>`,
    color: "bg-yellow-500",
    description: "Broadcast notification",
    badge: { value: "3", color: "bg-red-500" }
  },
  {
    id: "settings",
    label: "Settings",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>`,
    color: "bg-gray-500",
    description: "System configuration"
  },
  {
    id: "deploy",
    label: "Deploy",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
    </svg>`,
    color: "bg-indigo-500",
    description: "Deploy to production"
  }
];
var widgetStyles = {
  card: `
    bg-white dark:bg-gray-800
    rounded-xl
    border border-gray-200 dark:border-gray-700
    shadow-sm hover:shadow-md
    transition-all duration-200
    overflow-hidden
  `,
  glass: `
    bg-white/80 dark:bg-gray-900/80
    backdrop-blur-lg
    rounded-xl
    border border-gray-200/50 dark:border-gray-700/50
    shadow-lg
    overflow-hidden
  `,
  flat: `
    bg-gray-50 dark:bg-gray-900
    rounded-lg
    p-4
    overflow-hidden
  `,
  bordered: `
    bg-transparent
    rounded-lg
    border-2 border-gray-300 dark:border-gray-600
    p-4
    overflow-hidden
  `
};
var chartConfigs = {
  line: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "bottom"
      },
      tooltip: {
        mode: "index",
        intersect: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        grid: {
          borderDash: [3, 3]
        }
      }
    }
  },
  bar: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        grid: {
          borderDash: [3, 3]
        }
      }
    }
  },
  pie: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "right"
      }
    }
  },
  area: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "bottom"
      },
      tooltip: {
        mode: "index",
        intersect: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        grid: {
          borderDash: [3, 3]
        }
      }
    },
    elements: {
      line: {
        tension: 0.4
      }
    }
  }
};
var metricStyles = {
  default: {
    container: "p-6",
    value: "text-3xl font-bold",
    label: "text-sm text-gray-500 dark:text-gray-400",
    change: "text-sm font-medium",
    icon: "w-12 h-12 rounded-lg flex items-center justify-center"
  },
  compact: {
    container: "p-4",
    value: "text-2xl font-semibold",
    label: "text-xs text-gray-500 dark:text-gray-400",
    change: "text-xs font-medium",
    icon: "w-10 h-10 rounded-lg flex items-center justify-center"
  },
  large: {
    container: "p-8",
    value: "text-4xl font-bold",
    label: "text-base text-gray-500 dark:text-gray-400",
    change: "text-base font-medium",
    icon: "w-16 h-16 rounded-xl flex items-center justify-center"
  }
};
var statusColors = {
  success: "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20",
  warning: "text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20",
  error: "text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20",
  info: "text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/20",
  default: "text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20"
};
var priorityColors = {
  low: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
  medium: "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400",
  high: "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400",
  urgent: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400"
};
var activityIcons = {
  user_created: "\u{1F464}",
  user_updated: "\u270F\uFE0F",
  user_deleted: "\u{1F5D1}\uFE0F",
  login: "\u{1F510}",
  logout: "\u{1F6AA}",
  payment: "\u{1F4B3}",
  error: "\u274C",
  warning: "\u26A0\uFE0F",
  success: "\u2705",
  deployment: "\u{1F680}",
  backup: "\u{1F4BE}",
  email: "\u{1F4E7}",
  file: "\u{1F4C1}",
  download: "\u2B07\uFE0F",
  upload: "\u2B06\uFE0F",
  settings: "\u2699\uFE0F"
};
var defaultWidgets = [
  {
    id: "user-stats",
    type: "stats",
    title: "User Statistics",
    size: "medium",
    position: { x: 0, y: 0, w: 3, h: 2 }
  },
  {
    id: "revenue",
    type: "stats",
    title: "Revenue",
    size: "medium",
    position: { x: 3, y: 0, w: 3, h: 2 }
  },
  {
    id: "system-health",
    type: "stats",
    title: "System Health",
    size: "medium",
    position: { x: 6, y: 0, w: 3, h: 2 }
  },
  {
    id: "notifications",
    type: "list",
    title: "Notifications",
    size: "medium",
    position: { x: 9, y: 0, w: 3, h: 2 }
  },
  {
    id: "revenue-chart",
    type: "chart",
    title: "Revenue Overview",
    size: "large",
    position: { x: 0, y: 2, w: 8, h: 4 }
  },
  {
    id: "activities",
    type: "list",
    title: "Recent Activities",
    size: "large",
    position: { x: 8, y: 2, w: 4, h: 4 }
  },
  {
    id: "tasks",
    type: "list",
    title: "Tasks",
    size: "medium",
    position: { x: 0, y: 6, w: 4, h: 3 }
  },
  {
    id: "team",
    type: "list",
    title: "Team Members",
    size: "medium",
    position: { x: 4, y: 6, w: 4, h: 3 }
  },
  {
    id: "traffic",
    type: "chart",
    title: "Traffic Sources",
    size: "medium",
    position: { x: 8, y: 6, w: 4, h: 3 }
  }
];
var generateSampleActivities = (count = 10) => {
  const actions = ["created", "updated", "deleted", "logged in", "deployed", "backed up"];
  const targets = ["user account", "product", "order", "server", "database", "configuration"];
  const names = ["John Doe", "Jane Smith", "Mike Johnson", "Sarah Wilson", "Tom Brown"];
  return Array.from({ length: count }, (_, i) => ({
    id: `activity-${i}`,
    userId: `user-${i}`,
    userName: names[Math.floor(Math.random() * names.length)],
    userAvatar: `https://i.pravatar.cc/150?img=${i + 1}`,
    action: actions[Math.floor(Math.random() * actions.length)],
    target: targets[Math.floor(Math.random() * targets.length)],
    timestamp: new Date(Date.now() - Math.random() * 864e5),
    status: Math.random() > 0.8 ? "error" : Math.random() > 0.5 ? "warning" : "success"
  }));
};
var adminDashboardVariants = {
  themes: dashboardThemes,
  layouts: dashboardLayouts,
  quickActions: quickActionPresets,
  styles: {
    widgets: widgetStyles,
    metrics: metricStyles,
    status: statusColors,
    priority: priorityColors
  },
  charts: chartConfigs,
  icons: activityIcons,
  widgets: defaultWidgets,
  generators: {
    activities: generateSampleActivities
  }
};

// dashboards/admin-dashboard/template.ts
var generateHeader = (props) => {
  const {
    title = "Admin Dashboard",
    user,
    showSearch = true,
    showNotifications = true,
    showProfileMenu = true,
    notifications = []
  } = props;
  const unreadCount = notifications.filter((n) => !n.read).length;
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
          ` : ""}
          
          <!-- Right section -->
          <div class="flex items-center space-x-4">
            ${showNotifications ? `
              <button class="relative p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                </svg>
                ${unreadCount > 0 ? `
                  <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                ` : ""}
              </button>
            ` : ""}
            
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
            ` : ""}
          </div>
        </div>
      </div>
    </header>
  `;
};
var generateSidebar = (props) => {
  const { showSidebar = true } = props;
  if (!showSidebar) return "";
  const menuItems = [
    { icon: "\u{1F3E0}", label: "Dashboard", active: true },
    { icon: "\u{1F465}", label: "Users", badge: "124" },
    { icon: "\u{1F4CA}", label: "Analytics" },
    { icon: "\u{1F4B0}", label: "Revenue" },
    { icon: "\u{1F4E6}", label: "Products" },
    { icon: "\u{1F3AB}", label: "Support", badge: "8" },
    { icon: "\u2699\uFE0F", label: "Settings" }
  ];
  return `
    <aside class="hidden lg:block w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      <nav class="h-full overflow-y-auto p-4">
        <ul class="space-y-1">
          ${menuItems.map((item) => `
            <li>
              <a
                href="#"
                class="flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${item.active ? "bg-primary text-white" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}"
              >
                <div class="flex items-center">
                  <span class="text-xl mr-3">${item.icon}</span>
                  <span class="text-sm font-medium">${item.label}</span>
                </div>
                ${item.badge ? `
                  <span class="px-2 py-0.5 text-xs font-medium bg-red-500 text-white rounded-full">
                    ${item.badge}
                  </span>
                ` : ""}
              </a>
            </li>
          `).join("")}
        </ul>
      </nav>
    </aside>
  `;
};
var generateMetricCard = (label, value, change, changeType, icon, color) => {
  const styles = metricStyles.default;
  return `
    <div class="${widgetStyles.card} ${styles.container}">
      <div class="flex items-start justify-between">
        <div>
          <p class="${styles.label}">${label}</p>
          <p class="${styles.value} text-gray-900 dark:text-white">${value}</p>
          ${change !== void 0 ? `
            <div class="flex items-center mt-2">
              ${changeType === "increase" ? `
                <svg class="w-4 h-4 text-green-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                </svg>
                <span class="${styles.change} text-green-600 dark:text-green-400">+${change}%</span>
              ` : changeType === "decrease" ? `
                <svg class="w-4 h-4 text-red-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>
                </svg>
                <span class="${styles.change} text-red-600 dark:text-red-400">${change}%</span>
              ` : `
                <span class="${styles.change} text-gray-600 dark:text-gray-400">0%</span>
              `}
            </div>
          ` : ""}
        </div>
        ${icon ? `
          <div class="${styles.icon} ${color || "bg-primary/10 text-primary"}">
            ${icon}
          </div>
        ` : ""}
      </div>
    </div>
  `;
};
var generateActivityFeed = (activities) => {
  return `
    <div class="${widgetStyles.card}">
      <div class="p-6 border-b border-gray-200 dark:border-gray-700">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
      </div>
      <div class="max-h-96 overflow-y-auto">
        ${activities.slice(0, 10).map((activity, idx) => `
          <div class="p-4 ${idx > 0 ? "border-t border-gray-100 dark:border-gray-700" : ""} hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
            <div class="flex items-start space-x-3">
              ${activity.userAvatar ? `
                <img src="${activity.userAvatar}" alt="${activity.userName}" class="w-8 h-8 rounded-full flex-shrink-0">
              ` : `
                <div class="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                  <span class="text-xs font-medium text-gray-600 dark:text-gray-400">
                    ${activity.userName ? activity.userName.charAt(0).toUpperCase() : "?"}
                  </span>
                </div>
              `}
              <div class="flex-1 min-w-0">
                <p class="text-sm text-gray-900 dark:text-white">
                  <span class="font-medium">${activity.userName}</span>
                  <span class="text-gray-600 dark:text-gray-400"> ${activity.action}</span>
                  ${activity.target ? `<span class="font-medium"> ${activity.target}</span>` : ""}
                </p>
                <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  ${new Date(activity.timestamp).toLocaleString()}
                </p>
              </div>
              ${activity.status ? `
                <span class="flex-shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[activity.status]}">
                  ${activity.status}
                </span>
              ` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
};
var generateQuickActions = (actions) => {
  return `
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      ${actions.map((action) => `
        <button
          class="relative p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary hover:shadow-md transition-all group"
          ${action.disabled ? "disabled" : ""}
        >
          <div class="flex flex-col items-center text-center">
            <div class="w-12 h-12 rounded-lg ${action.color || "bg-gray-100 dark:bg-gray-700"} text-white flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              ${action.icon}
            </div>
            <span class="text-xs font-medium text-gray-900 dark:text-white">${action.label}</span>
          </div>
          ${action.badge ? `
            <span class="absolute -top-2 -right-2 px-2 py-0.5 text-xs font-bold text-white ${action.badge.color || "bg-red-500"} rounded-full">
              ${action.badge.value}
            </span>
          ` : ""}
        </button>
      `).join("")}
    </div>
  `;
};
var generateTasksList = (tasks) => {
  return `
    <div class="${widgetStyles.card}">
      <div class="p-6 border-b border-gray-200 dark:border-gray-700">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Tasks</h3>
          <button class="text-sm text-primary hover:underline">View All</button>
        </div>
      </div>
      <div class="divide-y divide-gray-200 dark:divide-gray-700">
        ${tasks.slice(0, 5).map((task) => `
          <div class="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
            <div class="flex items-start space-x-3">
              <input
                type="checkbox"
                ${task.status === "completed" ? "checked" : ""}
                class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white ${task.status === "completed" ? "line-through opacity-50" : ""}">
                  ${task.title}
                </p>
                ${task.description ? `
                  <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">${task.description}</p>
                ` : ""}
                <div class="flex items-center mt-2 space-x-4">
                  <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${priorityColors[task.priority]}">
                    ${task.priority}
                  </span>
                  ${task.dueDate ? `
                    <span class="text-xs text-gray-500 dark:text-gray-400">
                      Due: ${new Date(task.dueDate).toLocaleDateString()}
                    </span>
                  ` : ""}
                  ${task.assignee ? `
                    <div class="flex items-center">
                      <img src="${task.assignee.avatar || `https://ui-avatars.com/api/?name=${task.assignee.name}`}" alt="${task.assignee.name}" class="w-5 h-5 rounded-full">
                      <span class="ml-1 text-xs text-gray-500 dark:text-gray-400">${task.assignee.name}</span>
                    </div>
                  ` : ""}
                </div>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
};
var generateRevenueChart = () => {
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
var generateSystemHealth = (health) => {
  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      ${health.map((system) => {
    const statusColor = system.status === "healthy" ? "green" : system.status === "warning" ? "yellow" : system.status === "critical" ? "red" : "gray";
    const percentage = system.maxValue ? system.value / system.maxValue * 100 : 0;
    return `
          <div class="${widgetStyles.card} p-4">
            <div class="flex items-center justify-between mb-2">
              <h4 class="text-sm font-medium text-gray-900 dark:text-white">${system.name}</h4>
              <span class="w-2 h-2 rounded-full bg-${statusColor}-500"></span>
            </div>
            ${system.value !== void 0 ? `
              <div class="mb-2">
                <div class="flex items-baseline">
                  <span class="text-2xl font-bold text-gray-900 dark:text-white">${system.value}</span>
                  ${system.unit ? `<span class="ml-1 text-sm text-gray-500">${system.unit}</span>` : ""}
                </div>
              </div>
              ${system.maxValue ? `
                <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div class="bg-${statusColor}-500 h-2 rounded-full transition-all duration-500" style="width: ${percentage}%"></div>
                </div>
              ` : ""}
            ` : ""}
            ${system.details ? `
              <div class="mt-3 space-y-1 text-xs">
                ${system.details.cpu !== void 0 ? `
                  <div class="flex justify-between">
                    <span class="text-gray-500">CPU</span>
                    <span class="font-medium text-gray-700 dark:text-gray-300">${system.details.cpu}%</span>
                  </div>
                ` : ""}
                ${system.details.memory !== void 0 ? `
                  <div class="flex justify-between">
                    <span class="text-gray-500">Memory</span>
                    <span class="font-medium text-gray-700 dark:text-gray-300">${system.details.memory}%</span>
                  </div>
                ` : ""}
                ${system.details.disk !== void 0 ? `
                  <div class="flex justify-between">
                    <span class="text-gray-500">Disk</span>
                    <span class="font-medium text-gray-700 dark:text-gray-300">${system.details.disk}%</span>
                  </div>
                ` : ""}
              </div>
            ` : ""}
          </div>
        `;
  }).join("")}
    </div>
  `;
};
var adminDashboardTemplate = (props) => {
  const {
    userStats,
    revenue,
    systemHealth = [],
    activities = [],
    tasks = [],
    quickActions = [],
    showDateRange = true,
    theme = { mode: "light" }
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
            ` : ""}
            
            <!-- Quick Actions -->
            ${quickActions.length > 0 ? generateQuickActions(quickActions) : ""}
            
            <!-- Stats Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              ${userStats ? generateMetricCard(
    "Total Users",
    userStats.total.toLocaleString(),
    userStats.growth,
    userStats.growthType,
    "\u{1F465}",
    "bg-blue-100 text-blue-600"
  ) : ""}
              ${userStats ? generateMetricCard(
    "Active Users",
    userStats.active.toLocaleString(),
    void 0,
    void 0,
    "\u{1F7E2}",
    "bg-green-100 text-green-600"
  ) : ""}
              ${revenue ? generateMetricCard(
    "Revenue",
    `${revenue.currency}${(revenue.total / 1e3).toFixed(1)}k`,
    revenue.growth,
    revenue.growthType,
    "\u{1F4B0}",
    "bg-purple-100 text-purple-600"
  ) : ""}
              ${systemHealth.length > 0 ? generateMetricCard(
    "System Health",
    `${systemHealth.filter((s) => s.status === "healthy").length}/${systemHealth.length}`,
    void 0,
    void 0,
    "\u2764\uFE0F",
    "bg-red-100 text-red-600"
  ) : ""}
            </div>
            
            <!-- System Health -->
            ${systemHealth.length > 0 ? `
              <div>
                <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">System Health</h2>
                ${generateSystemHealth(systemHealth)}
              </div>
            ` : ""}
            
            <!-- Main Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <!-- Revenue Chart - 2 columns -->
              <div class="lg:col-span-2">
                ${generateRevenueChart()}
              </div>
              
              <!-- Activity Feed - 1 column -->
              <div class="lg:col-span-1">
                ${activities.length > 0 ? generateActivityFeed(activities) : ""}
              </div>
              
              <!-- Tasks List - Full width -->
              <div class="lg:col-span-3">
                ${tasks.length > 0 ? generateTasksList(tasks) : ""}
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
        const ws = new WebSocket('${props.websocketUrl || "wss://example.com/ws"}');
        ws.onmessage = function(event) {
          console.log('Real-time update:', event.data);
        };
      }
    </script>
  `;
};

// dashboards/admin-dashboard/examples.ts
var fullAdminDashboard = {
  title: "\u{1F3AF} Admin Dashboard",
  subtitle: "Welcome back, Admin",
  user: {
    id: "admin-1",
    name: "John Doe",
    email: "admin@example.com",
    role: "Super Admin",
    avatar: "https://i.pravatar.cc/150?img=1",
    lastLogin: /* @__PURE__ */ new Date()
  },
  userStats: {
    total: 45678,
    active: 12345,
    new: 234,
    online: 1567,
    growth: 12.5,
    growthType: "increase",
    byRole: {
      admin: 10,
      moderator: 50,
      user: 45618
    },
    recentSignups: [
      {
        id: "user-1",
        name: "Alice Johnson",
        email: "alice@example.com",
        avatar: "https://i.pravatar.cc/150?img=10",
        signupDate: new Date(Date.now() - 36e5)
      },
      {
        id: "user-2",
        name: "Bob Smith",
        email: "bob@example.com",
        avatar: "https://i.pravatar.cc/150?img=11",
        signupDate: new Date(Date.now() - 72e5)
      }
    ]
  },
  revenue: {
    total: 2456789,
    currency: "$",
    growth: 23.4,
    growthType: "increase",
    mrr: 205e3,
    arr: 246e4,
    arpu: 53.75,
    ltv: 645,
    churnRate: 2.3,
    byPeriod: [
      { period: "Jan", value: 18e4 },
      { period: "Feb", value: 195e3 },
      { period: "Mar", value: 205e3 },
      { period: "Apr", value: 198e3 },
      { period: "May", value: 215e3 },
      { period: "Jun", value: 225e3 }
    ]
  },
  systemHealth: [
    {
      id: "server-1",
      name: "Main Server",
      status: "healthy",
      value: 45,
      maxValue: 100,
      unit: "%",
      lastChecked: /* @__PURE__ */ new Date(),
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
      id: "database-1",
      name: "Database",
      status: "healthy",
      value: 68,
      maxValue: 100,
      unit: "%",
      details: {
        cpu: 35,
        memory: 68,
        disk: 72
      }
    },
    {
      id: "cdn-1",
      name: "CDN",
      status: "warning",
      value: 85,
      maxValue: 100,
      unit: "%",
      details: {
        network: 850,
        requests: 45678
      }
    },
    {
      id: "backup-1",
      name: "Backup System",
      status: "healthy",
      value: 100,
      maxValue: 100,
      unit: "%"
    }
  ],
  activities: generateSampleActivities(20),
  tasks: [
    {
      id: "task-1",
      title: "Review security audit report",
      description: "Q4 2024 security audit findings",
      priority: "high",
      status: "in-progress",
      assignee: {
        id: "user-1",
        name: "Sarah Chen",
        avatar: "https://i.pravatar.cc/150?img=5"
      },
      dueDate: new Date(Date.now() + 864e5),
      progress: 65,
      tags: ["security", "audit"]
    },
    {
      id: "task-2",
      title: "Deploy v2.5.0 to production",
      description: "New features and bug fixes",
      priority: "urgent",
      status: "pending",
      assignee: {
        id: "user-2",
        name: "Mike Johnson",
        avatar: "https://i.pravatar.cc/150?img=3"
      },
      dueDate: new Date(Date.now() + 36e5),
      tags: ["deployment", "release"]
    },
    {
      id: "task-3",
      title: "Update user documentation",
      priority: "medium",
      status: "pending",
      dueDate: new Date(Date.now() + 1728e5),
      tags: ["docs"]
    },
    {
      id: "task-4",
      title: "Optimize database queries",
      description: "Performance improvements for user queries",
      priority: "medium",
      status: "completed",
      assignee: {
        id: "user-3",
        name: "Emma Wilson",
        avatar: "https://i.pravatar.cc/150?img=9"
      },
      progress: 100,
      tags: ["database", "performance"]
    },
    {
      id: "task-5",
      title: "Set up monitoring alerts",
      priority: "low",
      status: "pending",
      tags: ["monitoring", "alerts"]
    }
  ],
  notifications: [
    {
      id: "notif-1",
      type: "error",
      title: "Server Error",
      message: "High CPU usage detected on server-3",
      timestamp: new Date(Date.now() - 6e5),
      read: false,
      important: true,
      icon: "\u{1F6A8}"
    },
    {
      id: "notif-2",
      type: "success",
      title: "Backup Complete",
      message: "Daily backup completed successfully",
      timestamp: new Date(Date.now() - 18e5),
      read: false,
      icon: "\u2705"
    },
    {
      id: "notif-3",
      type: "info",
      title: "New User Signup",
      message: "15 new users signed up today",
      timestamp: new Date(Date.now() - 36e5),
      read: true,
      icon: "\u{1F465}"
    }
  ],
  quickActions: quickActionPresets,
  team: [
    {
      id: "team-1",
      name: "Sarah Chen",
      role: "Lead Developer",
      avatar: "https://i.pravatar.cc/150?img=5",
      email: "sarah@example.com",
      department: "Engineering",
      status: "online",
      lastActive: /* @__PURE__ */ new Date(),
      performance: {
        rating: 4.8,
        tasksCompleted: 145,
        efficiency: 92
      },
      projects: 5
    },
    {
      id: "team-2",
      name: "Mike Johnson",
      role: "DevOps Engineer",
      avatar: "https://i.pravatar.cc/150?img=3",
      email: "mike@example.com",
      department: "Operations",
      status: "away",
      lastActive: new Date(Date.now() - 18e5),
      performance: {
        rating: 4.6,
        tasksCompleted: 98,
        efficiency: 88
      },
      projects: 3
    },
    {
      id: "team-3",
      name: "Emma Wilson",
      role: "UI/UX Designer",
      avatar: "https://i.pravatar.cc/150?img=9",
      email: "emma@example.com",
      department: "Design",
      status: "online",
      lastActive: /* @__PURE__ */ new Date(),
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
      id: "traffic-1",
      name: "Organic Search",
      visitors: 45678,
      percentage: 42,
      change: 12.5,
      changeType: "increase",
      icon: "\u{1F50D}",
      color: "#10b981"
    },
    {
      id: "traffic-2",
      name: "Direct",
      visitors: 32456,
      percentage: 30,
      change: -3.2,
      changeType: "decrease",
      icon: "\u{1F517}",
      color: "#6366f1"
    },
    {
      id: "traffic-3",
      name: "Social Media",
      visitors: 18234,
      percentage: 17,
      change: 28.7,
      changeType: "increase",
      icon: "\u{1F4F1}",
      color: "#f59e0b"
    },
    {
      id: "traffic-4",
      name: "Referral",
      visitors: 11890,
      percentage: 11,
      change: 5.4,
      changeType: "increase",
      icon: "\u{1F504}",
      color: "#8b5cf6"
    }
  ],
  servers: [
    {
      id: "srv-1",
      name: "Web Server 1",
      region: "US-East",
      cpu: 45,
      memory: 62,
      disk: 38,
      network: { in: 120, out: 85 },
      status: "running",
      uptime: 720,
      responseTime: 45,
      requestsPerSecond: 1234,
      activeConnections: 567
    },
    {
      id: "srv-2",
      name: "Web Server 2",
      region: "EU-West",
      cpu: 38,
      memory: 55,
      disk: 42,
      network: { in: 98, out: 76 },
      status: "running",
      uptime: 680,
      responseTime: 52,
      requestsPerSecond: 987,
      activeConnections: 432
    }
  ],
  layout: {
    type: "grid",
    columns: 12,
    gap: "lg",
    responsive: true
  },
  theme: {
    mode: "light",
    primaryColor: "#6366f1",
    accentColor: "#10b981"
  },
  showHeader: true,
  showSidebar: true,
  showSearch: true,
  showNotifications: true,
  showProfileMenu: true,
  showDateRange: true,
  dateRange: {
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1e3),
    end: /* @__PURE__ */ new Date(),
    preset: "month"
  },
  refreshInterval: 3e4,
  animations: true,
  realtime: false
};
var minimalAdminDashboard = {
  title: "Dashboard",
  user: {
    id: "admin-1",
    name: "Admin",
    email: "admin@example.com",
    role: "Administrator"
  },
  userStats: {
    total: 1234,
    active: 567,
    new: 45,
    online: 89,
    growth: 5.2,
    growthType: "increase"
  },
  revenue: {
    total: 98765,
    currency: "$",
    growth: 8.7,
    growthType: "increase"
  },
  systemHealth: [
    {
      id: "system-1",
      name: "System",
      status: "healthy",
      value: 98,
      maxValue: 100,
      unit: "%"
    }
  ],
  activities: generateSampleActivities(5),
  layout: {
    type: "grid",
    columns: 12,
    gap: "md",
    responsive: true
  },
  theme: {
    mode: "light"
  },
  showHeader: true,
  showSidebar: false,
  showSearch: false,
  showDateRange: false
};
var darkThemeDashboard = {
  ...fullAdminDashboard,
  title: "\u{1F319} Dark Admin Dashboard",
  theme: {
    mode: "dark",
    primaryColor: "#818cf8",
    accentColor: "#34d399",
    background: "#0f172a",
    surface: "#1e293b",
    border: "#334155"
  }
};
var ecommerceAdminDashboard = {
  title: "\u{1F6CD}\uFE0F Store Admin",
  subtitle: "E-commerce Management",
  user: {
    id: "store-admin",
    name: "Store Manager",
    email: "manager@store.com",
    role: "Store Admin"
  },
  userStats: {
    total: 8976,
    active: 2345,
    new: 123,
    online: 234,
    growth: 15.8,
    growthType: "increase",
    byRole: {
      customer: 8900,
      vendor: 50,
      admin: 26
    }
  },
  revenue: {
    total: 567890,
    currency: "$",
    growth: 28.5,
    growthType: "increase",
    mrr: 47324,
    byProduct: {
      "Electronics": 234567,
      "Clothing": 123456,
      "Home & Garden": 98765,
      "Sports": 67890,
      "Other": 43212
    }
  },
  products: [
    {
      id: "prod-1",
      name: "Wireless Headphones",
      sales: 1234,
      revenue: 98765,
      units: 567,
      growth: 23.4,
      growthType: "increase",
      rating: 4.5,
      reviews: 234,
      inventory: 89,
      category: "Electronics"
    },
    {
      id: "prod-2",
      name: "Smart Watch",
      sales: 987,
      revenue: 87654,
      units: 432,
      growth: 15.6,
      growthType: "increase",
      rating: 4.3,
      reviews: 156,
      inventory: 45,
      category: "Electronics"
    },
    {
      id: "prod-3",
      name: "Running Shoes",
      sales: 654,
      revenue: 45678,
      units: 321,
      growth: -5.2,
      growthType: "decrease",
      rating: 4.7,
      reviews: 89,
      inventory: 234,
      category: "Sports"
    }
  ],
  quickActions: [
    {
      id: "add-product",
      label: "Add Product",
      icon: "\u{1F4E6}",
      color: "bg-blue-500"
    },
    {
      id: "process-orders",
      label: "Process Orders",
      icon: "\u{1F4CB}",
      color: "bg-green-500",
      badge: { value: "12", color: "bg-red-500" }
    },
    {
      id: "manage-inventory",
      label: "Inventory",
      icon: "\u{1F4CA}",
      color: "bg-purple-500"
    },
    {
      id: "view-customers",
      label: "Customers",
      icon: "\u{1F465}",
      color: "bg-yellow-500"
    },
    {
      id: "promotions",
      label: "Promotions",
      icon: "\u{1F381}",
      color: "bg-pink-500"
    },
    {
      id: "reports",
      label: "Reports",
      icon: "\u{1F4C8}",
      color: "bg-indigo-500"
    }
  ],
  theme: {
    mode: "light",
    primaryColor: "#10b981",
    accentColor: "#f59e0b"
  }
};
var saasAdminDashboard = {
  title: "\u2601\uFE0F SaaS Platform Admin",
  subtitle: "Subscription Management",
  user: {
    id: "saas-admin",
    name: "Platform Admin",
    email: "admin@saas.com",
    role: "Platform Administrator"
  },
  userStats: {
    total: 15678,
    active: 12345,
    new: 456,
    online: 2345,
    growth: 18.9,
    growthType: "increase",
    byRole: {
      "Free": 8e3,
      "Basic": 5e3,
      "Pro": 2e3,
      "Enterprise": 678
    }
  },
  revenue: {
    total: 1234567,
    currency: "$",
    growth: 32.1,
    growthType: "increase",
    mrr: 102880,
    arr: 1234560,
    arpu: 82.95,
    ltv: 995.4,
    churnRate: 3.2
  },
  tickets: [
    {
      id: "ticket-1",
      ticketNumber: "SUP-2024-001",
      subject: "Cannot access dashboard",
      status: "open",
      priority: "high",
      customer: {
        id: "cust-1",
        name: "John Smith",
        email: "john@company.com",
        avatar: "https://i.pravatar.cc/150?img=20"
      },
      createdAt: new Date(Date.now() - 36e5),
      messages: 3,
      category: "Technical"
    },
    {
      id: "ticket-2",
      ticketNumber: "SUP-2024-002",
      subject: "Billing question",
      status: "pending",
      priority: "medium",
      customer: {
        id: "cust-2",
        name: "Jane Doe",
        email: "jane@business.com",
        avatar: "https://i.pravatar.cc/150?img=21"
      },
      assignedTo: {
        id: "support-1",
        name: "Support Agent",
        avatar: "https://i.pravatar.cc/150?img=30"
      },
      createdAt: new Date(Date.now() - 72e5),
      messages: 5,
      category: "Billing"
    }
  ],
  theme: {
    mode: "light",
    primaryColor: "#8b5cf6",
    accentColor: "#06b6d4"
  }
};
var adminDashboardExamples = {
  full: fullAdminDashboard,
  minimal: minimalAdminDashboard,
  dark: darkThemeDashboard,
  ecommerce: ecommerceAdminDashboard,
  saas: saasAdminDashboard
};

// dashboards/admin-dashboard/index.ts
var adminDashboardComponent = {
  // Basic Information
  id: "nx-dashboards-admin",
  label: "Admin Dashboard",
  category: "dashboards",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="7" height="7"/>
    <rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/>
  </svg>`,
  description: "Full-featured administrative dashboard with comprehensive management tools",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive admin dashboard component featuring user management statistics, revenue metrics, system health monitoring, real-time activity feeds, task management, team overview, quick actions, notifications system, traffic analytics, server monitoring, product metrics, support ticket tracking, customizable widgets, responsive sidebar navigation, date range filtering, export capabilities, dark/light theme support, real-time WebSocket updates, chart visualizations, and complete administrative controls. Perfect for SaaS platforms, e-commerce admin panels, enterprise management systems, and any application requiring comprehensive administrative oversight.",
    keywords: [
      // Primary keywords
      "admin-dashboard",
      "dashboard",
      "admin-panel",
      "control-panel",
      "management-dashboard",
      "administrative-interface",
      "admin-ui",
      // Features
      "user-management",
      "user-statistics",
      "user-analytics",
      "revenue-tracking",
      "revenue-metrics",
      "financial-dashboard",
      "system-monitoring",
      "system-health",
      "server-monitoring",
      "activity-feed",
      "activity-log",
      "audit-trail",
      "task-management",
      "task-tracking",
      "todo-management",
      "team-overview",
      "team-management",
      "employee-dashboard",
      "notifications",
      "alerts",
      "real-time-updates",
      "quick-actions",
      "shortcuts",
      "admin-tools",
      // Analytics
      "traffic-analytics",
      "visitor-tracking",
      "user-behavior",
      "conversion-metrics",
      "performance-metrics",
      "kpi-tracking",
      "data-visualization",
      "charts",
      "graphs",
      "reports",
      // Technical
      "real-time-dashboard",
      "websocket-updates",
      "live-data",
      "responsive-dashboard",
      "mobile-admin",
      "adaptive-layout",
      "dark-mode",
      "theme-switching",
      "customizable-ui",
      // Industries
      "saas-admin",
      "ecommerce-admin",
      "enterprise-dashboard",
      "platform-management",
      "business-intelligence",
      "analytics-platform",
      "crm-dashboard",
      "erp-dashboard",
      "cms-admin",
      // Monitoring
      "server-status",
      "uptime-monitoring",
      "error-tracking",
      "performance-monitoring",
      "resource-usage",
      "system-metrics",
      "database-monitoring",
      "api-monitoring",
      "service-health",
      // Management
      "content-management",
      "product-management",
      "order-management",
      "customer-management",
      "inventory-management",
      "project-management",
      "support-tickets",
      "helpdesk",
      "customer-service"
    ],
    useCases: [
      "admin-dashboard",
      "management-panel",
      "control-center",
      "monitoring-dashboard",
      "analytics-dashboard",
      "business-dashboard",
      "saas-admin",
      "ecommerce-admin",
      "platform-admin",
      "enterprise-management",
      "team-management",
      "project-oversight",
      "system-monitoring",
      "performance-tracking",
      "user-analytics"
    ],
    styles: [
      "default",
      "dark",
      "midnight",
      "corporate",
      "minimal",
      "glass",
      "modern",
      "professional",
      "colorful",
      "monochrome"
    ],
    variants: [
      "full-featured",
      "minimal",
      "analytics-focused",
      "ecommerce",
      "saas",
      "enterprise",
      "startup",
      "monitoring",
      "support",
      "content-management"
    ],
    difficulty: "advanced",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [
      "nx-data-statistics-dashboard"
    ],
    intents: [
      "I need an admin dashboard",
      "Create admin panel",
      "Build management dashboard",
      "Make control panel",
      "Add administrative interface",
      "Create user management dashboard",
      "Build system monitoring dashboard",
      "Make analytics dashboard",
      "Add revenue tracking dashboard",
      "Create team management panel",
      "Build task management dashboard",
      "Make support ticket system",
      "Add server monitoring panel",
      "Create business intelligence dashboard",
      "Build SaaS admin panel",
      "Make e-commerce admin",
      "Add enterprise dashboard",
      "Create platform management",
      "Build comprehensive admin UI",
      "Make full-featured dashboard"
    ],
    industries: [
      "technology",
      "saas",
      "e-commerce",
      "finance",
      "healthcare",
      "education",
      "enterprise",
      "startup",
      "consulting",
      "marketing",
      "retail",
      "manufacturing",
      "logistics",
      "hospitality",
      "government",
      "non-profit"
    ]
  },
  // Template & Rendering
  template: adminDashboardTemplate,
  // Default Props
  defaultProps: {
    title: "Admin Dashboard",
    subtitle: "System Overview",
    user: {
      id: "admin-1",
      name: "Administrator",
      email: "admin@example.com",
      role: "Admin"
    },
    userStats: {
      total: 1234,
      active: 567,
      new: 45,
      online: 89,
      growth: 12.5,
      growthType: "increase"
    },
    revenue: {
      total: 98765,
      currency: "$",
      growth: 8.7,
      growthType: "increase"
    },
    systemHealth: [
      {
        id: "server-1",
        name: "Main Server",
        status: "healthy",
        value: 72,
        maxValue: 100,
        unit: "%",
        details: {
          cpu: 45,
          memory: 72,
          disk: 38
        }
      },
      {
        id: "database-1",
        name: "Database",
        status: "healthy",
        value: 58,
        maxValue: 100,
        unit: "%"
      }
    ],
    activities: generateSampleActivities(10),
    tasks: [
      {
        id: "task-1",
        title: "Review system logs",
        priority: "medium",
        status: "pending",
        dueDate: new Date(Date.now() + 864e5)
      },
      {
        id: "task-2",
        title: "Update user permissions",
        priority: "high",
        status: "in-progress",
        progress: 50
      }
    ],
    quickActions: quickActionPresets.slice(0, 6),
    layout: {
      type: "grid",
      columns: 12,
      gap: "lg",
      responsive: true
    },
    theme: {
      mode: "light",
      primaryColor: "#6366f1",
      accentColor: "#10b981"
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
  dependencies: ["tailwindcss", "charts"],
  responsive: true,
  requiredProps: [],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "\u{1F3AF} Admin Dashboard",
      subtitle: "Welcome back, Admin",
      user: {
        id: "demo-admin",
        name: "John Doe",
        email: "admin@nexite.com",
        role: "Super Admin",
        avatar: "https://i.pravatar.cc/150?img=1",
        lastLogin: /* @__PURE__ */ new Date()
      },
      userStats: {
        total: 45678,
        active: 12345,
        new: 234,
        online: 1567,
        growth: 15.8,
        growthType: "increase",
        byRole: {
          admin: 12,
          moderator: 56,
          user: 45610
        }
      },
      revenue: {
        total: 2456789,
        currency: "$",
        growth: 23.4,
        growthType: "increase",
        mrr: 205e3,
        arr: 246e4,
        arpu: 53.75,
        ltv: 645,
        churnRate: 2.3
      },
      systemHealth: [
        {
          id: "server-main",
          name: "Main Server",
          status: "healthy",
          value: 45,
          maxValue: 100,
          unit: "%",
          lastChecked: /* @__PURE__ */ new Date(),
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
          id: "db-primary",
          name: "Primary Database",
          status: "healthy",
          value: 68,
          maxValue: 100,
          unit: "%",
          details: {
            cpu: 35,
            memory: 68,
            disk: 72
          }
        },
        {
          id: "cdn",
          name: "CDN",
          status: "warning",
          value: 85,
          maxValue: 100,
          unit: "%",
          details: {
            network: 850,
            requests: 45678
          }
        },
        {
          id: "backup",
          name: "Backup System",
          status: "healthy",
          value: 100,
          maxValue: 100,
          unit: "%"
        }
      ],
      activities: [
        {
          id: "act-1",
          userId: "user-1",
          userName: "Sarah Chen",
          userAvatar: "https://i.pravatar.cc/150?img=5",
          userRole: "Admin",
          action: "deployed",
          target: "v2.5.0 to production",
          timestamp: new Date(Date.now() - 6e5),
          status: "success",
          details: "Deployment completed successfully"
        },
        {
          id: "act-2",
          userId: "user-2",
          userName: "Mike Johnson",
          userAvatar: "https://i.pravatar.cc/150?img=3",
          userRole: "Developer",
          action: "updated",
          target: "user permissions",
          timestamp: new Date(Date.now() - 18e5),
          status: "success"
        },
        {
          id: "act-3",
          userId: "user-3",
          userName: "Emma Wilson",
          userAvatar: "https://i.pravatar.cc/150?img=9",
          userRole: "Support",
          action: "resolved",
          target: "critical support ticket",
          timestamp: new Date(Date.now() - 36e5),
          status: "success"
        },
        {
          id: "act-4",
          userId: "system",
          userName: "System",
          action: "detected",
          target: "high CPU usage",
          timestamp: new Date(Date.now() - 72e5),
          status: "warning",
          details: "CPU usage exceeded 90% threshold"
        },
        {
          id: "act-5",
          userId: "user-4",
          userName: "David Kim",
          userAvatar: "https://i.pravatar.cc/150?img=7",
          userRole: "Admin",
          action: "created",
          target: "backup snapshot",
          timestamp: new Date(Date.now() - 108e5),
          status: "success"
        }
      ],
      tasks: [
        {
          id: "task-demo-1",
          title: "Review Q4 security audit",
          description: "Complete security audit review and implement recommendations",
          priority: "high",
          status: "in-progress",
          assignee: {
            id: "user-1",
            name: "Sarah Chen",
            avatar: "https://i.pravatar.cc/150?img=5"
          },
          dueDate: new Date(Date.now() + 864e5),
          progress: 65,
          tags: ["security", "audit", "compliance"],
          attachments: 3,
          comments: 12
        },
        {
          id: "task-demo-2",
          title: "Deploy v2.6.0",
          description: "Production deployment with new features",
          priority: "urgent",
          status: "pending",
          assignee: {
            id: "user-2",
            name: "Mike Johnson",
            avatar: "https://i.pravatar.cc/150?img=3"
          },
          dueDate: new Date(Date.now() + 36e5),
          tags: ["deployment", "release"]
        },
        {
          id: "task-demo-3",
          title: "Update API documentation",
          description: "Document new API endpoints",
          priority: "medium",
          status: "pending",
          dueDate: new Date(Date.now() + 1728e5),
          tags: ["documentation", "api"]
        },
        {
          id: "task-demo-4",
          title: "Database optimization",
          description: "Optimize slow queries identified in performance review",
          priority: "medium",
          status: "completed",
          assignee: {
            id: "user-3",
            name: "Emma Wilson",
            avatar: "https://i.pravatar.cc/150?img=9"
          },
          progress: 100,
          tags: ["database", "performance", "optimization"]
        },
        {
          id: "task-demo-5",
          title: "Configure monitoring alerts",
          description: "Set up alerts for critical system metrics",
          priority: "low",
          status: "pending",
          tags: ["monitoring", "alerts", "devops"]
        }
      ],
      notifications: [
        {
          id: "notif-1",
          type: "error",
          title: "Server Alert",
          message: "High memory usage detected on production server",
          timestamp: new Date(Date.now() - 3e5),
          read: false,
          important: true,
          icon: "\u{1F6A8}",
          actionUrl: "/servers",
          actionText: "View Details"
        },
        {
          id: "notif-2",
          type: "success",
          title: "Deployment Complete",
          message: "Version 2.5.0 successfully deployed to production",
          timestamp: new Date(Date.now() - 9e5),
          read: false,
          icon: "\u2705"
        },
        {
          id: "notif-3",
          type: "info",
          title: "New Users",
          message: "47 new users signed up today",
          timestamp: new Date(Date.now() - 18e5),
          read: false,
          icon: "\u{1F465}",
          actionUrl: "/users",
          actionText: "View Users"
        },
        {
          id: "notif-4",
          type: "warning",
          title: "Backup Warning",
          message: "Backup storage is 85% full",
          timestamp: new Date(Date.now() - 36e5),
          read: true,
          icon: "\u26A0\uFE0F"
        }
      ],
      quickActions: quickActionPresets,
      team: [
        {
          id: "team-1",
          name: "Sarah Chen",
          role: "Lead Developer",
          avatar: "https://i.pravatar.cc/150?img=5",
          email: "sarah@nexite.com",
          department: "Engineering",
          status: "online",
          lastActive: /* @__PURE__ */ new Date(),
          performance: {
            rating: 4.8,
            tasksCompleted: 145,
            efficiency: 92
          },
          projects: 5
        },
        {
          id: "team-2",
          name: "Mike Johnson",
          role: "DevOps Engineer",
          avatar: "https://i.pravatar.cc/150?img=3",
          email: "mike@nexite.com",
          department: "Operations",
          status: "away",
          lastActive: new Date(Date.now() - 18e5),
          performance: {
            rating: 4.6,
            tasksCompleted: 98,
            efficiency: 88
          },
          projects: 3
        },
        {
          id: "team-3",
          name: "Emma Wilson",
          role: "UI/UX Designer",
          avatar: "https://i.pravatar.cc/150?img=9",
          email: "emma@nexite.com",
          department: "Design",
          status: "online",
          lastActive: /* @__PURE__ */ new Date(),
          performance: {
            rating: 4.9,
            tasksCompleted: 76,
            efficiency: 95
          },
          projects: 4
        },
        {
          id: "team-4",
          name: "David Kim",
          role: "Product Manager",
          avatar: "https://i.pravatar.cc/150?img=7",
          email: "david@nexite.com",
          department: "Product",
          status: "busy",
          lastActive: /* @__PURE__ */ new Date(),
          performance: {
            rating: 4.7,
            tasksCompleted: 89,
            efficiency: 90
          },
          projects: 6
        }
      ],
      layout: {
        type: "grid",
        columns: 12,
        gap: "lg",
        responsive: true
      },
      theme: {
        mode: "light",
        primaryColor: "#6366f1",
        accentColor: "#10b981"
      },
      showHeader: true,
      showSidebar: true,
      showSearch: true,
      showNotifications: true,
      showProfileMenu: true,
      showDateRange: true,
      dateRange: {
        start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1e3),
        end: /* @__PURE__ */ new Date(),
        preset: "month"
      },
      refreshInterval: 3e4,
      animations: true,
      realtime: false
    },
    containerClasses: "min-h-screen",
    description: "Comprehensive admin dashboard with full management capabilities"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["admin", "dashboard", "management", "monitoring", "analytics", "control-panel"]
};

// dashboards/analytics-realtime/variants.ts
var dashboardThemes2 = {
  light: {
    background: "bg-gray-50",
    surface: "bg-white",
    text: "text-gray-900",
    border: "border-gray-200",
    hover: "hover:bg-gray-50"
  },
  dark: {
    background: "bg-gray-900",
    surface: "bg-gray-800",
    text: "text-white",
    border: "border-gray-700",
    hover: "hover:bg-gray-700"
  },
  midnight: {
    background: "bg-slate-950",
    surface: "bg-slate-900",
    text: "text-slate-100",
    border: "border-slate-800",
    hover: "hover:bg-slate-800"
  }
};
var metricCardStyles = {
  default: `
    p-6 bg-white dark:bg-gray-800 rounded-xl
    border border-gray-200 dark:border-gray-700
    hover:shadow-lg transition-all duration-200
  `,
  glass: `
    p-6 bg-white/80 dark:bg-gray-900/80
    backdrop-blur-lg rounded-xl
    border border-gray-200/50 dark:border-gray-700/50
    shadow-xl
  `,
  gradient: `
    p-6 rounded-xl
    bg-gradient-to-br from-primary/10 to-secondary/10
    border border-primary/20
    hover:from-primary/20 hover:to-secondary/20
    transition-all duration-200
  `,
  minimal: `
    p-4 bg-transparent
    border-b border-gray-200 dark:border-gray-700
  `
};
var chartColorSchemes = {
  default: ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16"],
  vibrant: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E2"],
  monochrome: ["#1a1a1a", "#333333", "#4d4d4d", "#666666", "#808080", "#999999", "#b3b3b3", "#cccccc"],
  ocean: ["#006BA6", "#0496FF", "#38B6FF", "#5CE1E6", "#7ED7C1", "#B6E5D8", "#D4F1F4", "#EAF9FF"],
  sunset: ["#FF6B35", "#F77B71", "#FF9F1C", "#FFBF69", "#CBF3F0", "#2EC4B6", "#264653", "#2A9D8F"],
  neon: ["#FF00FF", "#00FFFF", "#FFFF00", "#FF00AA", "#00FF00", "#FF5500", "#AA00FF", "#00AAFF"]
};
var animations = {
  pulse: "animate-pulse",
  spin: "animate-spin",
  bounce: "animate-bounce",
  fadeIn: "animate-fade-in",
  slideUp: "animate-slide-up",
  scaleIn: "animate-scale-in",
  shimmer: "animate-shimmer"
};
var statusIndicators = {
  live: `
    <span class="flex items-center">
      <span class="relative flex h-3 w-3 mr-2">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
      </span>
      <span class="text-xs font-medium text-green-600 dark:text-green-400">LIVE</span>
    </span>
  `,
  streaming: `
    <span class="flex items-center">
      <svg class="animate-spin h-4 w-4 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span class="text-xs font-medium text-blue-600 dark:text-blue-400">Streaming</span>
    </span>
  `,
  updating: `
    <span class="flex items-center">
      <span class="mr-2">
        <span class="block w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
      </span>
      <span class="text-xs font-medium text-yellow-600 dark:text-yellow-400">Updating</span>
    </span>
  `,
  paused: `
    <span class="flex items-center">
      <span class="mr-2">
        <span class="block w-2 h-2 bg-gray-500 rounded-full"></span>
      </span>
      <span class="text-xs font-medium text-gray-600 dark:text-gray-400">Paused</span>
    </span>
  `
};
var performanceColors = {
  healthy: "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20",
  degraded: "text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20",
  unhealthy: "text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20"
};
var sampleMetrics = [
  {
    id: "active-users",
    name: "Active Users",
    value: 1234,
    previousValue: 1156,
    change: 6.7,
    changeType: "increase",
    trend: [1100, 1120, 1150, 1156, 1180, 1200, 1234],
    sparkline: true,
    updateInterval: 5e3,
    status: "normal"
  },
  {
    id: "requests-per-second",
    name: "Requests/sec",
    value: 8456,
    unit: "req/s",
    threshold: { warning: 1e4, critical: 15e3 },
    status: "normal",
    updateInterval: 1e3
  },
  {
    id: "response-time",
    name: "Avg Response Time",
    value: 145,
    unit: "ms",
    previousValue: 152,
    change: -4.6,
    changeType: "decrease",
    threshold: { warning: 200, critical: 500 },
    status: "normal",
    updateInterval: 2e3
  },
  {
    id: "error-rate",
    name: "Error Rate",
    value: 0.23,
    unit: "%",
    previousValue: 0.45,
    change: -48.9,
    changeType: "decrease",
    threshold: { warning: 1, critical: 5 },
    status: "normal",
    updateInterval: 5e3
  }
];
var sampleCharts = [
  {
    id: "traffic-flow",
    type: "line",
    title: "Real-time Traffic Flow",
    subtitle: "Requests per second over time",
    data: {
      labels: Array.from({ length: 20 }, (_, i) => `${i}s ago`).reverse(),
      datasets: [
        {
          id: "requests",
          label: "Requests",
          data: Array.from({ length: 20 }, () => Math.floor(Math.random() * 5e3) + 5e3),
          color: "#6366f1",
          streaming: true
        }
      ]
    },
    config: {
      showLegend: false,
      showGrid: true,
      smooth: true,
      animated: true
    },
    refreshRate: 1e3,
    maxDataPoints: 60,
    animated: true
  },
  {
    id: "response-distribution",
    type: "bar",
    title: "Response Time Distribution",
    subtitle: "Last 60 seconds",
    data: {
      labels: ["0-50ms", "50-100ms", "100-200ms", "200-500ms", "500ms+"],
      datasets: [
        {
          id: "distribution",
          label: "Requests",
          data: [2345, 3456, 1234, 456, 89],
          backgroundColor: "#10b981"
        }
      ]
    },
    refreshRate: 5e3,
    animated: true
  }
];
var samplePerformance = [
  {
    id: "api-gateway",
    category: "api",
    name: "API Gateway",
    responseTime: 45,
    throughput: 12345,
    errorRate: 0.12,
    successRate: 99.88,
    p50: 35,
    p95: 85,
    p99: 145,
    availability: 99.99,
    trend: "stable",
    health: "healthy"
  },
  {
    id: "database-primary",
    category: "database",
    name: "Primary Database",
    responseTime: 12,
    throughput: 8976,
    errorRate: 0.01,
    successRate: 99.99,
    p50: 8,
    p95: 18,
    p99: 35,
    availability: 100,
    trend: "improving",
    health: "healthy"
  },
  {
    id: "cache-redis",
    category: "cache",
    name: "Redis Cache",
    responseTime: 2,
    throughput: 45678,
    errorRate: 0,
    successRate: 100,
    p50: 1,
    p95: 3,
    p99: 5,
    availability: 100,
    trend: "stable",
    health: "healthy"
  },
  {
    id: "cdn-cloudflare",
    category: "cdn",
    name: "CloudFlare CDN",
    responseTime: 18,
    throughput: 98765,
    errorRate: 0.05,
    successRate: 99.95,
    availability: 99.99,
    trend: "stable",
    health: "healthy"
  }
];
var sampleFunnel = [
  {
    id: "landing",
    name: "Landing Page",
    value: 1e4,
    percentage: 100,
    icon: "\u{1F3E0}",
    color: "#6366f1"
  },
  {
    id: "signup",
    name: "Sign Up",
    value: 3500,
    percentage: 35,
    dropoff: 65,
    icon: "\u270D\uFE0F",
    color: "#10b981"
  },
  {
    id: "activation",
    name: "Activation",
    value: 2100,
    percentage: 21,
    dropoff: 40,
    icon: "\u{1F680}",
    color: "#f59e0b"
  },
  {
    id: "purchase",
    name: "Purchase",
    value: 840,
    percentage: 8.4,
    dropoff: 60,
    icon: "\u{1F4B3}",
    color: "#ef4444"
  },
  {
    id: "retention",
    name: "Retention",
    value: 672,
    percentage: 6.72,
    dropoff: 20,
    icon: "\u{1F504}",
    color: "#8b5cf6"
  }
];
var generateEventStream = (count = 20) => {
  const eventTypes = ["page_view", "click", "form_submit", "purchase", "error", "api_call"];
  const categories = ["user", "system", "performance", "security", "business"];
  const severities = ["info", "warning", "error", "critical"];
  return Array.from({ length: count }, (_, i) => ({
    id: `event-${i}`,
    type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
    action: `Action ${i}`,
    value: Math.random() * 1e3,
    userId: `user-${Math.floor(Math.random() * 100)}`,
    sessionId: `session-${Math.floor(Math.random() * 50)}`,
    timestamp: new Date(Date.now() - Math.random() * 36e5),
    severity: severities[Math.floor(Math.random() * severities.length)]
  }));
};
var widgetLayouts = {
  default: [
    { id: "metrics", x: 0, y: 0, w: 12, h: 2 },
    { id: "main-chart", x: 0, y: 2, w: 8, h: 4 },
    { id: "events", x: 8, y: 2, w: 4, h: 4 },
    { id: "performance", x: 0, y: 6, w: 6, h: 3 },
    { id: "funnel", x: 6, y: 6, w: 6, h: 3 }
  ],
  compact: [
    { id: "metrics", x: 0, y: 0, w: 12, h: 1 },
    { id: "charts", x: 0, y: 1, w: 12, h: 3 },
    { id: "tables", x: 0, y: 4, w: 12, h: 2 }
  ],
  focused: [
    { id: "main-metric", x: 0, y: 0, w: 12, h: 1 },
    { id: "main-visualization", x: 0, y: 1, w: 12, h: 6 },
    { id: "supporting-data", x: 0, y: 7, w: 12, h: 2 }
  ]
};
var timeRangePresets = {
  realtime: { label: "Real-time", value: "realtime", interval: 1e3 },
  "1h": { label: "Last Hour", value: "1h", interval: 5e3 },
  "24h": { label: "Last 24 Hours", value: "24h", interval: 6e4 },
  "7d": { label: "Last 7 Days", value: "7d", interval: 3e5 },
  "30d": { label: "Last 30 Days", value: "30d", interval: 9e5 }
};
var exportFormats = [
  { id: "pdf", label: "PDF Report", icon: "\u{1F4C4}" },
  { id: "csv", label: "CSV Data", icon: "\u{1F4CA}" },
  { id: "json", label: "JSON Export", icon: "{ }" },
  { id: "png", label: "PNG Image", icon: "\u{1F5BC}\uFE0F" }
];
var realtimeAnalyticsVariants = {
  themes: dashboardThemes2,
  styles: {
    metricCards: metricCardStyles,
    status: statusIndicators,
    performance: performanceColors,
    animations
  },
  colorSchemes: chartColorSchemes,
  data: {
    metrics: sampleMetrics,
    charts: sampleCharts,
    performance: samplePerformance,
    funnel: sampleFunnel,
    eventStream: generateEventStream
  },
  layouts: widgetLayouts,
  presets: {
    timeRanges: timeRangePresets,
    exports: exportFormats
  }
};

// dashboards/analytics-realtime/template.ts
var generateHeader2 = (props) => {
  const {
    title = "Real-time Analytics",
    subtitle,
    showTimeRange = true,
    showRefresh = true,
    showFullscreen = true,
    showExport = true,
    realtime = true
  } = props;
  return `
    <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center">
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">${title}</h1>
          ${subtitle ? `<p class="ml-4 text-gray-500 dark:text-gray-400">${subtitle}</p>` : ""}
          ${realtime ? `
            <div class="ml-4">
              ${statusIndicators.live}
            </div>
          ` : ""}
        </div>
        
        <div class="flex items-center space-x-4">
          ${showTimeRange ? `
            <select class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm">
              <option value="realtime">Real-time</option>
              <option value="1h">Last Hour</option>
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          ` : ""}
          
          ${showRefresh ? `
            <button class="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
              </svg>
            </button>
          ` : ""}
          
          ${showFullscreen ? `
            <button class="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-5h-4m4 0v4m0-4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>
              </svg>
            </button>
          ` : ""}
          
          ${showExport ? `
            <button class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
              <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              Export
            </button>
          ` : ""}
        </div>
      </div>
    </header>
  `;
};
var generateMetricCard2 = (metric) => {
  const changeIcon = metric.changeType === "increase" ? '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>' : metric.changeType === "decrease" ? '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/></svg>' : '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14"/></svg>';
  const statusColor = metric.status === "warning" ? "yellow" : metric.status === "critical" ? "red" : "green";
  return `
    <div class="${metricCardStyles.glass} relative overflow-hidden group">
      <div class="absolute top-2 right-2">
        <span class="w-2 h-2 bg-${statusColor}-500 rounded-full inline-block ${animations.pulse}"></span>
      </div>
      
      <div class="relative z-10">
        <p class="text-sm text-gray-500 dark:text-gray-400 mb-1">${metric.name}</p>
        <div class="flex items-baseline space-x-2">
          <span class="text-3xl font-bold text-gray-900 dark:text-white">
            ${typeof metric.value === "number" ? metric.value.toLocaleString() : metric.value}
          </span>
          ${metric.unit ? `<span class="text-sm text-gray-500">${metric.unit}</span>` : ""}
        </div>
        
        ${metric.change !== void 0 ? `
          <div class="flex items-center mt-2 space-x-1">
            <span class="${metric.changeType === "increase" ? "text-green-500" : metric.changeType === "decrease" ? "text-red-500" : "text-gray-500"}">
              ${changeIcon}
            </span>
            <span class="text-sm font-medium ${metric.changeType === "increase" ? "text-green-600" : metric.changeType === "decrease" ? "text-red-600" : "text-gray-600"}">
              ${metric.change > 0 ? "+" : ""}${metric.change}%
            </span>
            ${metric.previousValue !== void 0 ? `
              <span class="text-xs text-gray-500">from ${metric.previousValue}</span>
            ` : ""}
          </div>
        ` : ""}
        
        ${metric.sparkline && metric.trend ? `
          <div class="mt-3 h-12">
            <svg class="w-full h-full" viewBox="0 0 100 40">
              <polyline
                fill="none"
                stroke="url(#gradient-${metric.id})"
                stroke-width="2"
                points="${metric.trend.map(
    (v, i) => `${i / (metric.trend.length - 1) * 100},${40 - v / Math.max(...metric.trend) * 40}`
  ).join(" ")}"
              />
              <defs>
                <linearGradient id="gradient-${metric.id}" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style="stop-color:#6366f1;stop-opacity:0.8" />
                  <stop offset="100%" style="stop-color:#10b981;stop-opacity:1" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        ` : ""}
      </div>
      
      ${metric.threshold ? `
        <div class="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700">
          <div 
            class="h-full transition-all duration-500 ${metric.value > metric.threshold.critical ? "bg-red-500" : metric.value > metric.threshold.warning ? "bg-yellow-500" : "bg-green-500"}"
            style="width: ${Math.min(metric.value / metric.threshold.critical * 100, 100)}%"
          ></div>
        </div>
      ` : ""}
    </div>
  `;
};
var generateLiveChart = (chart) => {
  return `
    <div class="${metricCardStyles.default}">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">${chart.title}</h3>
          ${chart.subtitle ? `<p class="text-sm text-gray-500 dark:text-gray-400">${chart.subtitle}</p>` : ""}
        </div>
        ${chart.data.streaming ? `
          <div>${statusIndicators.streaming}</div>
        ` : ""}
      </div>
      
      <div class="relative h-64">
        <canvas id="chart-${chart.id}" class="w-full h-full"></canvas>
        ${chart.animated ? `
          <div class="absolute top-0 right-0 w-full h-full pointer-events-none">
            <div class="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-white dark:from-gray-800 to-transparent"></div>
          </div>
        ` : ""}
      </div>
    </div>
  `;
};
var generatePerformanceTable = (metrics) => {
  return `
    <div class="${metricCardStyles.default}">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">System Performance</h3>
      
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-200 dark:border-gray-700">
              <th class="text-left py-2 text-gray-600 dark:text-gray-400">Service</th>
              <th class="text-right py-2 text-gray-600 dark:text-gray-400">Response</th>
              <th class="text-right py-2 text-gray-600 dark:text-gray-400">Throughput</th>
              <th class="text-right py-2 text-gray-600 dark:text-gray-400">Success</th>
              <th class="text-center py-2 text-gray-600 dark:text-gray-400">Health</th>
            </tr>
          </thead>
          <tbody>
            ${metrics.map((metric) => `
              <tr class="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <td class="py-3">
                  <div class="flex items-center">
                    <span class="w-2 h-2 rounded-full mr-2 bg-${metric.health === "healthy" ? "green" : metric.health === "degraded" ? "yellow" : "red"}-500"></span>
                    <span class="font-medium text-gray-900 dark:text-white">${metric.name}</span>
                  </div>
                </td>
                <td class="text-right py-3 text-gray-700 dark:text-gray-300">${metric.responseTime}ms</td>
                <td class="text-right py-3 text-gray-700 dark:text-gray-300">${metric.throughput?.toLocaleString()}/s</td>
                <td class="text-right py-3">
                  <span class="${metric.successRate > 99 ? "text-green-600" : metric.successRate > 95 ? "text-yellow-600" : "text-red-600"}">
                    ${metric.successRate}%
                  </span>
                </td>
                <td class="text-center py-3">
                  <span class="inline-flex px-2 py-1 text-xs font-medium rounded-full ${performanceColors[metric.health]}">
                    ${metric.health}
                  </span>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
};
var generateFunnel = (stages) => {
  return `
    <div class="${metricCardStyles.default}">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Conversion Funnel</h3>
      
      <div class="space-y-4">
        ${stages.map((stage, idx) => `
          <div class="relative">
            <div class="flex items-center justify-between mb-1">
              <div class="flex items-center">
                <span class="text-xl mr-2">${stage.icon || "\u{1F3AF}"}</span>
                <span class="text-sm font-medium text-gray-700 dark:text-gray-300">${stage.name}</span>
              </div>
              <div class="text-right">
                <span class="text-sm font-bold text-gray-900 dark:text-white">${stage.value.toLocaleString()}</span>
                <span class="text-xs text-gray-500 ml-2">${stage.percentage}%</span>
              </div>
            </div>
            
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-6 overflow-hidden">
              <div 
                class="h-full rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-2"
                style="width: ${stage.percentage}%; background: linear-gradient(90deg, ${stage.color || "#6366f1"} 0%, ${stage.color || "#6366f1"}88 100%);"
              >
                ${stage.dropoff ? `
                  <span class="text-xs text-white font-medium">-${stage.dropoff}%</span>
                ` : ""}
              </div>
            </div>
            
            ${idx < stages.length - 1 ? `
              <div class="absolute left-6 top-full h-4 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
            ` : ""}
          </div>
        `).join("")}
      </div>
    </div>
  `;
};
var generateEventStream2 = (events) => {
  const severityColors = {
    info: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
    warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
    error: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
    critical: "bg-red-500 text-white"
  };
  return `
    <div class="${metricCardStyles.default} h-full">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Event Stream</h3>
        <div>${statusIndicators.live}</div>
      </div>
      
      <div class="space-y-2 max-h-96 overflow-y-auto">
        ${events.slice(0, 15).map((event) => `
          <div class="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${animations.fadeIn}">
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center space-x-2">
                  <span class="inline-flex px-2 py-0.5 text-xs font-medium rounded ${severityColors[event.severity || "info"]}">
                    ${event.type}
                  </span>
                  <span class="text-xs text-gray-500">
                    ${new Date(event.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <p class="text-sm text-gray-700 dark:text-gray-300 mt-1">${event.action}</p>
                ${event.userId ? `
                  <p class="text-xs text-gray-500 mt-1">User: ${event.userId}</p>
                ` : ""}
              </div>
              ${event.value !== void 0 ? `
                <span class="text-sm font-medium text-gray-900 dark:text-white ml-4">
                  ${typeof event.value === "number" ? event.value.toFixed(2) : event.value}
                </span>
              ` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
};
var generateTrafficOverview = (traffic) => {
  if (!traffic) return "";
  return `
    <div class="${metricCardStyles.default}">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Traffic Overview</h3>
      
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="text-center">
          <p class="text-3xl font-bold text-gray-900 dark:text-white ${animations.pulse}">
            ${traffic.currentVisitors?.toLocaleString() || 0}
          </p>
          <p class="text-xs text-gray-500 mt-1">Current Visitors</p>
        </div>
        
        <div class="text-center">
          <p class="text-3xl font-bold text-gray-900 dark:text-white">
            ${traffic.pageViews?.toLocaleString() || 0}
          </p>
          <p class="text-xs text-gray-500 mt-1">Page Views</p>
        </div>
        
        <div class="text-center">
          <p class="text-3xl font-bold text-gray-900 dark:text-white">
            ${traffic.bounceRate?.toFixed(1) || 0}%
          </p>
          <p class="text-xs text-gray-500 mt-1">Bounce Rate</p>
        </div>
        
        <div class="text-center">
          <p class="text-3xl font-bold text-gray-900 dark:text-white">
            ${Math.floor(traffic.avgSessionDuration / 60) || 0}m ${traffic.avgSessionDuration % 60 || 0}s
          </p>
          <p class="text-xs text-gray-500 mt-1">Avg Session</p>
        </div>
      </div>
      
      ${traffic.devices ? `
        <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Device Distribution</p>
          <div class="flex space-x-2">
            <div class="flex-1">
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs text-gray-500">Desktop</span>
                <span class="text-xs font-medium">${traffic.devices.desktop}%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-blue-500 h-2 rounded-full" style="width: ${traffic.devices.desktop}%"></div>
              </div>
            </div>
            
            <div class="flex-1">
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs text-gray-500">Mobile</span>
                <span class="text-xs font-medium">${traffic.devices.mobile}%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-green-500 h-2 rounded-full" style="width: ${traffic.devices.mobile}%"></div>
              </div>
            </div>
            
            <div class="flex-1">
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs text-gray-500">Tablet</span>
                <span class="text-xs font-medium">${traffic.devices.tablet}%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-purple-500 h-2 rounded-full" style="width: ${traffic.devices.tablet}%"></div>
              </div>
            </div>
          </div>
        </div>
      ` : ""}
    </div>
  `;
};
var realtimeAnalyticsDashboardTemplate = (props) => {
  const {
    metrics = [],
    charts = [],
    performance = [],
    traffic,
    funnels = [],
    events = [],
    theme = "light",
    realtime = true,
    animations: enableAnimations = true
  } = props;
  return `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors" data-theme="${theme}">
      ${generateHeader2(props)}
      
      <main class="p-6">
        <!-- Metrics Row -->
        ${metrics.length > 0 ? `
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            ${metrics.map((metric) => generateMetricCard2(metric)).join("")}
          </div>
        ` : ""}
        
        <!-- Main Charts Section -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <!-- Main Chart Area -->
          <div class="lg:col-span-2">
            ${charts.length > 0 ? charts.slice(0, 2).map((chart) => generateLiveChart(chart)).join("") : ""}
            
            <!-- Performance Metrics -->
            ${performance.length > 0 ? generatePerformanceTable(performance) : ""}
          </div>
          
          <!-- Side Panel -->
          <div class="lg:col-span-1 space-y-6">
            <!-- Event Stream -->
            ${events.length > 0 ? generateEventStream2(events) : ""}
            
            <!-- Conversion Funnel -->
            ${funnels.length > 0 ? generateFunnel(funnels) : ""}
          </div>
        </div>
        
        <!-- Traffic Overview -->
        ${traffic ? generateTrafficOverview(traffic) : ""}
        
        <!-- Additional Charts -->
        ${charts.length > 2 ? `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            ${charts.slice(2).map((chart) => generateLiveChart(chart)).join("")}
          </div>
        ` : ""}
      </main>
      
      ${realtime ? `
        <script>
          // WebSocket connection for real-time updates
          const ws = new WebSocket('${props.websocketUrl || "wss://analytics.example.com/ws"}');
          
          ws.onopen = () => {
            console.log('Connected to real-time analytics');
          };
          
          ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            updateMetrics(data);
            updateCharts(data);
          };
          
          ws.onerror = (error) => {
            console.error('WebSocket error:', error);
          };
          
          // Update functions
          function updateMetrics(data) {
            // Update metric values
            if (data.metrics) {
              data.metrics.forEach(metric => {
                const element = document.getElementById(\`metric-\${metric.id}\`);
                if (element) {
                  element.textContent = metric.value.toLocaleString();
                  // Add animation
                  element.classList.add('${animations.scaleIn}');
                  setTimeout(() => element.classList.remove('${animations.scaleIn}'), 500);
                }
              });
            }
          }
          
          function updateCharts(data) {
            // Update chart data
            if (data.charts) {
              data.charts.forEach(chart => {
                const canvas = document.getElementById(\`chart-\${chart.id}\`);
                if (canvas) {
                  // Chart update logic would go here
                  console.log('Updating chart:', chart.id);
                }
              });
            }
          }
          
          // Auto-refresh
          ${props.updateInterval ? `
            setInterval(() => {
              fetchLatestData();
            }, ${props.updateInterval});
          ` : ""}
          
          // Cleanup on unload
          window.addEventListener('beforeunload', () => {
            ws.close();
          });
        </script>
      ` : ""}
    </div>
  `;
};

// dashboards/analytics-realtime/examples.ts
var fullRealtimeAnalytics = {
  title: "\u{1F4CA} Real-time Analytics",
  subtitle: "Live data streaming",
  metrics: [
    {
      id: "active-users",
      name: "Active Users",
      value: 3456,
      previousValue: 3123,
      change: 10.66,
      changeType: "increase",
      trend: [2800, 2900, 3e3, 3123, 3200, 3350, 3456],
      sparkline: true,
      updateInterval: 2e3,
      status: "normal"
    },
    {
      id: "page-views",
      name: "Page Views/min",
      value: 12456,
      unit: "views",
      previousValue: 11234,
      change: 10.88,
      changeType: "increase",
      threshold: { warning: 15e3, critical: 2e4 },
      status: "normal",
      updateInterval: 1e3
    },
    {
      id: "avg-load-time",
      name: "Avg Load Time",
      value: 234,
      unit: "ms",
      previousValue: 256,
      change: -8.59,
      changeType: "decrease",
      threshold: { warning: 300, critical: 500 },
      status: "normal",
      updateInterval: 3e3
    },
    {
      id: "conversion-rate",
      name: "Conversion Rate",
      value: 3.45,
      unit: "%",
      previousValue: 3.12,
      change: 10.58,
      changeType: "increase",
      trend: [2.8, 2.9, 3, 3.12, 3.25, 3.38, 3.45],
      sparkline: true,
      updateInterval: 5e3
    }
  ],
  charts: [
    {
      id: "realtime-traffic",
      type: "line",
      title: "\u{1F4C8} Live Traffic Flow",
      subtitle: "Requests per second",
      data: {
        labels: Array.from({ length: 60 }, (_, i) => `${60 - i}s`),
        datasets: [
          {
            id: "requests",
            label: "Requests",
            data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 1e3) + 8e3),
            color: "#6366f1",
            streaming: true,
            buffer: []
          },
          {
            id: "responses",
            label: "Responses",
            data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 1e3) + 7800),
            color: "#10b981",
            streaming: true,
            buffer: []
          }
        ]
      },
      config: {
        showLegend: true,
        showGrid: true,
        smooth: true,
        animated: true
      },
      refreshRate: 1e3,
      maxDataPoints: 60,
      animated: true,
      interactive: true
    },
    {
      id: "geo-distribution",
      type: "heatmap",
      title: "\u{1F5FA}\uFE0F Geographic Distribution",
      subtitle: "Active users by region",
      data: {
        datasets: [
          {
            id: "geo",
            label: "Users",
            data: [
              1234,
              2345,
              3456,
              876,
              567,
              4567,
              3456,
              2345,
              1234,
              987
            ]
          }
        ]
      },
      refreshRate: 1e4,
      animated: true
    },
    {
      id: "performance-gauge",
      type: "gauge",
      title: "\u26A1 System Performance",
      subtitle: "Overall health score",
      data: {
        datasets: [
          {
            id: "performance",
            label: "Score",
            data: [94.5]
          }
        ]
      },
      config: {
        showLegend: false
      },
      refreshRate: 5e3,
      animated: true
    }
  ],
  performance: [
    {
      id: "api-gateway",
      category: "api",
      name: "API Gateway",
      responseTime: 45,
      throughput: 15678,
      errorRate: 0.08,
      successRate: 99.92,
      p50: 35,
      p95: 85,
      p99: 145,
      availability: 99.99,
      trend: "stable",
      health: "healthy"
    },
    {
      id: "database",
      category: "database",
      name: "Primary Database",
      responseTime: 12,
      throughput: 9876,
      errorRate: 0.01,
      successRate: 99.99,
      p50: 8,
      p95: 18,
      p99: 35,
      availability: 100,
      trend: "improving",
      health: "healthy"
    },
    {
      id: "cache",
      category: "cache",
      name: "Redis Cache",
      responseTime: 2,
      throughput: 56789,
      errorRate: 0,
      successRate: 100,
      p50: 1,
      p95: 3,
      p99: 5,
      availability: 100,
      trend: "stable",
      health: "healthy"
    },
    {
      id: "cdn",
      category: "cdn",
      name: "CloudFlare CDN",
      responseTime: 22,
      throughput: 123456,
      errorRate: 0.03,
      successRate: 99.97,
      availability: 99.99,
      trend: "stable",
      health: "healthy"
    },
    {
      id: "search",
      category: "api",
      name: "Search Service",
      responseTime: 89,
      throughput: 3456,
      errorRate: 0.15,
      successRate: 99.85,
      p50: 65,
      p95: 120,
      p99: 180,
      availability: 99.95,
      trend: "degrading",
      health: "degraded"
    }
  ],
  traffic: {
    currentVisitors: 8456,
    pageViews: 234567,
    uniqueVisitors: 45678,
    bounceRate: 32.5,
    avgSessionDuration: 342,
    pagesPerSession: 4.5,
    newVsReturning: {
      new: 65,
      returning: 35
    },
    devices: {
      desktop: 58,
      mobile: 35,
      tablet: 7
    },
    browsers: {
      "Chrome": 65,
      "Safari": 18,
      "Firefox": 10,
      "Edge": 5,
      "Other": 2
    },
    countries: {
      "United States": 35,
      "United Kingdom": 12,
      "Germany": 8,
      "France": 6,
      "Canada": 5,
      "Other": 34
    },
    referrers: [
      { source: "Google", count: 12345, percentage: 45 },
      { source: "Direct", count: 8765, percentage: 32 },
      { source: "Facebook", count: 3456, percentage: 13 },
      { source: "Twitter", count: 1876, percentage: 7 },
      { source: "Other", count: 876, percentage: 3 }
    ],
    topPages: [
      { path: "/", views: 45678, uniqueViews: 34567, avgTime: 145 },
      { path: "/products", views: 34567, uniqueViews: 23456, avgTime: 234 },
      { path: "/blog", views: 23456, uniqueViews: 18765, avgTime: 456 },
      { path: "/about", views: 12345, uniqueViews: 9876, avgTime: 123 },
      { path: "/contact", views: 8765, uniqueViews: 6543, avgTime: 89 }
    ]
  },
  funnels: [
    {
      id: "conversion",
      name: "Homepage",
      value: 5e4,
      percentage: 100,
      icon: "\u{1F3E0}",
      color: "#6366f1"
    },
    {
      id: "product-view",
      name: "Product View",
      value: 2e4,
      percentage: 40,
      dropoff: 60,
      icon: "\u{1F441}\uFE0F",
      color: "#10b981"
    },
    {
      id: "add-to-cart",
      name: "Add to Cart",
      value: 8e3,
      percentage: 16,
      dropoff: 60,
      icon: "\u{1F6D2}",
      color: "#f59e0b"
    },
    {
      id: "checkout",
      name: "Checkout",
      value: 4e3,
      percentage: 8,
      dropoff: 50,
      icon: "\u{1F4B3}",
      color: "#ef4444"
    },
    {
      id: "purchase",
      name: "Purchase",
      value: 2500,
      percentage: 5,
      dropoff: 37.5,
      icon: "\u2705",
      color: "#8b5cf6"
    }
  ],
  events: generateEventStream(50),
  alerts: [
    {
      id: "high-traffic",
      name: "High Traffic Alert",
      metric: "page_views",
      condition: "above",
      threshold: 1e5,
      duration: 300,
      enabled: true,
      notifications: {
        email: true,
        push: true
      }
    },
    {
      id: "slow-response",
      name: "Slow Response Time",
      metric: "response_time",
      condition: "above",
      threshold: 500,
      duration: 60,
      enabled: true,
      notifications: {
        email: true,
        sms: true,
        webhook: true
      }
    },
    {
      id: "error-rate",
      name: "High Error Rate",
      metric: "error_rate",
      condition: "above",
      threshold: 5,
      duration: 120,
      enabled: true,
      notifications: {
        email: true,
        sms: true,
        push: true
      },
      lastTriggered: new Date(Date.now() - 36e5)
    }
  ],
  realtime: true,
  updateInterval: 1e3,
  websocketUrl: "wss://analytics.example.com/realtime",
  theme: "light",
  showHeader: true,
  showFilters: true,
  showTimeRange: true,
  showRefresh: true,
  showFullscreen: true,
  showExport: true,
  animations: true,
  interactions: true
};
var performanceMonitoring = {
  title: "\u26A1 Performance Monitoring",
  subtitle: "System health and metrics",
  metrics: [
    {
      id: "cpu-usage",
      name: "CPU Usage",
      value: 67,
      unit: "%",
      threshold: { warning: 70, critical: 90 },
      status: "normal",
      updateInterval: 1e3,
      trend: [55, 58, 62, 65, 63, 66, 67],
      sparkline: true
    },
    {
      id: "memory-usage",
      name: "Memory Usage",
      value: 4.2,
      unit: "GB",
      threshold: { warning: 6, critical: 7.5 },
      status: "normal",
      updateInterval: 2e3
    },
    {
      id: "disk-io",
      name: "Disk I/O",
      value: 124,
      unit: "MB/s",
      updateInterval: 1e3
    },
    {
      id: "network-throughput",
      name: "Network",
      value: 856,
      unit: "Mbps",
      updateInterval: 500
    }
  ],
  performance: samplePerformance,
  charts: [
    {
      id: "system-metrics",
      type: "line",
      title: "System Metrics",
      subtitle: "Real-time monitoring",
      data: {
        labels: Array.from({ length: 30 }, (_, i) => `${30 - i}s`),
        datasets: [
          {
            id: "cpu",
            label: "CPU %",
            data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 30) + 50),
            color: "#ef4444",
            streaming: true
          },
          {
            id: "memory",
            label: "Memory %",
            data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 20) + 60),
            color: "#3b82f6",
            streaming: true
          }
        ]
      },
      refreshRate: 1e3,
      animated: true
    }
  ],
  realtime: true,
  updateInterval: 1e3,
  theme: "dark"
};
var ecommerceAnalytics = {
  title: "\u{1F6CD}\uFE0F E-commerce Analytics",
  subtitle: "Real-time sales tracking",
  metrics: [
    {
      id: "revenue-today",
      name: "Revenue Today",
      value: 125430,
      unit: "$",
      previousValue: 98765,
      change: 27.01,
      changeType: "increase",
      updateInterval: 5e3
    },
    {
      id: "orders",
      name: "Orders",
      value: 456,
      previousValue: 398,
      change: 14.57,
      changeType: "increase",
      updateInterval: 3e3
    },
    {
      id: "cart-abandonment",
      name: "Cart Abandonment",
      value: 23.4,
      unit: "%",
      previousValue: 28.6,
      change: -18.18,
      changeType: "decrease",
      updateInterval: 1e4
    },
    {
      id: "avg-order-value",
      name: "Avg Order Value",
      value: 275,
      unit: "$",
      previousValue: 248,
      change: 10.89,
      changeType: "increase",
      updateInterval: 5e3
    }
  ],
  funnels: [
    {
      id: "shopping",
      name: "Product Browse",
      value: 25e3,
      percentage: 100,
      icon: "\u{1F50D}",
      color: "#6366f1"
    },
    {
      id: "product-detail",
      name: "Product Detail",
      value: 15e3,
      percentage: 60,
      dropoff: 40,
      icon: "\u{1F4E6}",
      color: "#10b981"
    },
    {
      id: "add-cart",
      name: "Add to Cart",
      value: 6e3,
      percentage: 24,
      dropoff: 60,
      icon: "\u{1F6D2}",
      color: "#f59e0b"
    },
    {
      id: "checkout-start",
      name: "Checkout",
      value: 3e3,
      percentage: 12,
      dropoff: 50,
      icon: "\u{1F4DD}",
      color: "#ef4444"
    },
    {
      id: "payment",
      name: "Payment",
      value: 2100,
      percentage: 8.4,
      dropoff: 30,
      icon: "\u{1F4B3}",
      color: "#8b5cf6"
    },
    {
      id: "confirmation",
      name: "Order Complete",
      value: 1890,
      percentage: 7.56,
      dropoff: 10,
      icon: "\u2705",
      color: "#10b981"
    }
  ],
  traffic: {
    currentVisitors: 3456,
    pageViews: 45678,
    uniqueVisitors: 12345,
    bounceRate: 28.5,
    avgSessionDuration: 456,
    pagesPerSession: 6.7,
    newVsReturning: {
      new: 45,
      returning: 55
    },
    devices: {
      desktop: 42,
      mobile: 48,
      tablet: 10
    },
    browsers: {},
    countries: {},
    referrers: [
      { source: "Google Shopping", count: 5678, percentage: 35 },
      { source: "Facebook Ads", count: 4567, percentage: 28 },
      { source: "Instagram", count: 3456, percentage: 21 },
      { source: "Email Campaign", count: 2345, percentage: 14 },
      { source: "Direct", count: 345, percentage: 2 }
    ],
    topPages: [
      { path: "/products/bestseller-1", views: 8765, uniqueViews: 6543, avgTime: 234 },
      { path: "/products/new-arrival", views: 6543, uniqueViews: 5432, avgTime: 189 },
      { path: "/sale", views: 5432, uniqueViews: 4321, avgTime: 167 },
      { path: "/categories/electronics", views: 4321, uniqueViews: 3210, avgTime: 145 },
      { path: "/cart", views: 3210, uniqueViews: 2345, avgTime: 89 }
    ]
  },
  realtime: true,
  theme: "light"
};
var socialMediaAnalytics = {
  title: "\u{1F4F1} Social Media Analytics",
  subtitle: "Real-time engagement tracking",
  metrics: [
    {
      id: "followers",
      name: "Total Followers",
      value: 125678,
      previousValue: 124890,
      change: 0.63,
      changeType: "increase",
      updateInterval: 1e4
    },
    {
      id: "engagement-rate",
      name: "Engagement Rate",
      value: 4.8,
      unit: "%",
      previousValue: 4.2,
      change: 14.29,
      changeType: "increase",
      trend: [3.8, 4, 4.2, 4.3, 4.5, 4.7, 4.8],
      sparkline: true,
      updateInterval: 5e3
    },
    {
      id: "mentions",
      name: "Mentions/hr",
      value: 234,
      previousValue: 198,
      change: 18.18,
      changeType: "increase",
      updateInterval: 2e3
    },
    {
      id: "sentiment",
      name: "Sentiment Score",
      value: 82,
      unit: "/100",
      status: "normal",
      threshold: { warning: 60, critical: 40 },
      updateInterval: 5e3
    }
  ],
  events: Array.from({ length: 30 }, (_, i) => ({
    id: `social-${i}`,
    type: ["like", "share", "comment", "mention", "follow"][Math.floor(Math.random() * 5)],
    category: "social",
    action: `User interaction ${i}`,
    userId: `user-${Math.floor(Math.random() * 1e3)}`,
    sessionId: `session-${Math.floor(Math.random() * 100)}`,
    timestamp: new Date(Date.now() - Math.random() * 36e5),
    severity: "info"
  })),
  charts: [
    {
      id: "engagement-timeline",
      type: "area",
      title: "Engagement Timeline",
      subtitle: "Interactions per minute",
      data: {
        labels: Array.from({ length: 60 }, (_, i) => `${60 - i}m`),
        datasets: [
          {
            id: "likes",
            label: "Likes",
            data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 100) + 200),
            backgroundColor: "#ef4444",
            streaming: true
          },
          {
            id: "shares",
            label: "Shares",
            data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 50) + 50),
            backgroundColor: "#3b82f6",
            streaming: true
          },
          {
            id: "comments",
            label: "Comments",
            data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 30) + 20),
            backgroundColor: "#10b981",
            streaming: true
          }
        ]
      },
      config: {
        stacked: true,
        smooth: true,
        gradient: true
      },
      refreshRate: 2e3,
      animated: true
    }
  ],
  realtime: true,
  updateInterval: 2e3,
  theme: "dark"
};
var minimalRealtimeDashboard = {
  title: "Analytics",
  metrics: sampleMetrics.slice(0, 2),
  charts: sampleCharts.slice(0, 1),
  realtime: true,
  updateInterval: 5e3,
  theme: "light",
  showHeader: true,
  showTimeRange: false,
  showFilters: false,
  showRefresh: false,
  showExport: false
};
var realtimeAnalyticsExamples = {
  full: fullRealtimeAnalytics,
  performance: performanceMonitoring,
  ecommerce: ecommerceAnalytics,
  social: socialMediaAnalytics,
  minimal: minimalRealtimeDashboard
};

// dashboards/analytics-realtime/index.ts
var realtimeAnalyticsDashboardComponent = {
  // Basic Information
  id: "nx-dashboards-analytics-realtime",
  label: "Real-time Analytics Dashboard",
  category: "dashboards",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    <circle cx="12" cy="12" r="1" class="animate-pulse"/>
  </svg>`,
  description: "Real-time analytics dashboard with live data streaming",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A sophisticated real-time analytics dashboard featuring live data streaming, real-time metrics with sparklines and thresholds, interactive charts (line, bar, area, heatmap, gauge, radar), performance monitoring with latency metrics, traffic analytics with geographic distribution, conversion funnel visualization, event stream monitoring, WebSocket support for live updates, customizable refresh intervals, alert configurations, A/B testing results, user behavior flows, device and browser analytics, responsive grid layouts, dark/light theme support, data export capabilities, fullscreen mode, and comprehensive filtering options. Perfect for monitoring applications, analytics platforms, e-commerce tracking, performance monitoring, and any system requiring real-time data visualization.",
    keywords: [
      // Primary keywords
      "real-time-analytics",
      "analytics-dashboard",
      "live-dashboard",
      "streaming-dashboard",
      "real-time-data",
      "live-analytics",
      "monitoring-dashboard",
      "metrics-dashboard",
      // Features
      "live-streaming",
      "websocket-data",
      "real-time-updates",
      "live-charts",
      "streaming-charts",
      "animated-charts",
      "sparklines",
      "threshold-monitoring",
      "alert-system",
      "performance-metrics",
      "latency-tracking",
      "throughput-monitoring",
      "error-rate-tracking",
      "availability-monitoring",
      // Analytics types
      "traffic-analytics",
      "user-analytics",
      "behavior-analytics",
      "conversion-funnel",
      "funnel-analysis",
      "drop-off-analysis",
      "event-tracking",
      "event-stream",
      "activity-monitoring",
      "geographic-analytics",
      "geo-distribution",
      "heatmap-analytics",
      // Metrics
      "active-users",
      "page-views",
      "bounce-rate",
      "session-duration",
      "conversion-rate",
      "engagement-metrics",
      "performance-indicators",
      "response-time",
      "error-rate",
      "success-rate",
      "uptime",
      "p50-p95-p99",
      "percentile-metrics",
      "sla-monitoring",
      // Visualization
      "real-time-charts",
      "live-graphs",
      "streaming-visualization",
      "gauge-charts",
      "radar-charts",
      "heatmaps",
      "time-series",
      "trend-analysis",
      "sparkline-charts",
      "mini-charts",
      // Technical
      "websocket",
      "server-sent-events",
      "polling",
      "streaming-api",
      "auto-refresh",
      "data-pipeline",
      "event-driven",
      "push-updates",
      "real-time-processing",
      "stream-processing",
      "live-connection",
      // Industries
      "saas-analytics",
      "ecommerce-analytics",
      "social-media-analytics",
      "iot-monitoring",
      "devops-monitoring",
      "apm-dashboard",
      "business-intelligence",
      "operational-intelligence",
      // Use cases
      "application-monitoring",
      "infrastructure-monitoring",
      "user-behavior-tracking",
      "sales-tracking",
      "marketing-analytics",
      "social-engagement",
      "content-analytics",
      "campaign-tracking"
    ],
    useCases: [
      "real-time-monitoring",
      "analytics-dashboard",
      "performance-monitoring",
      "traffic-analytics",
      "user-analytics",
      "conversion-tracking",
      "event-monitoring",
      "system-monitoring",
      "application-monitoring",
      "business-analytics",
      "operational-dashboard",
      "kpi-tracking",
      "live-reporting",
      "streaming-analytics",
      "iot-monitoring"
    ],
    styles: [
      "default",
      "dark",
      "midnight",
      "glass",
      "minimal",
      "modern",
      "vibrant",
      "monochrome",
      "neon",
      "professional"
    ],
    variants: [
      "full-featured",
      "performance-focused",
      "ecommerce",
      "social-media",
      "minimal",
      "traffic-analytics",
      "conversion-focused",
      "event-driven",
      "geographic"
    ],
    difficulty: "advanced",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [],
    intents: [
      "I need real-time analytics",
      "Create live dashboard",
      "Build streaming analytics",
      "Make real-time monitoring",
      "Add live metrics dashboard",
      "Create performance monitoring",
      "Build traffic analytics",
      "Make conversion funnel",
      "Add event stream monitoring",
      "Create live data visualization",
      "Build websocket dashboard",
      "Make streaming charts",
      "Add real-time updates",
      "Create activity monitoring",
      "Build user analytics",
      "Make engagement tracking",
      "Add system monitoring",
      "Create APM dashboard",
      "Build IoT monitoring",
      "Make operational dashboard"
    ],
    industries: [
      "technology",
      "saas",
      "e-commerce",
      "finance",
      "media",
      "gaming",
      "iot",
      "telecommunications",
      "healthcare",
      "logistics",
      "retail",
      "marketing",
      "social-media",
      "streaming",
      "cloud-services",
      "devops"
    ]
  },
  // Template & Rendering
  template: realtimeAnalyticsDashboardTemplate,
  // Default Props
  defaultProps: {
    title: "Real-time Analytics",
    subtitle: "Live data streaming",
    metrics: sampleMetrics.slice(0, 4),
    charts: sampleCharts.slice(0, 2),
    performance: samplePerformance.slice(0, 3),
    funnels: sampleFunnel,
    events: generateEventStream(20),
    traffic: {
      currentVisitors: 1234,
      pageViews: 45678,
      uniqueVisitors: 12345,
      bounceRate: 35.6,
      avgSessionDuration: 234,
      pagesPerSession: 3.4,
      newVsReturning: {
        new: 60,
        returning: 40
      },
      devices: {
        desktop: 55,
        mobile: 38,
        tablet: 7
      },
      browsers: {},
      countries: {},
      referrers: [],
      topPages: []
    },
    realtime: true,
    updateInterval: 2e3,
    theme: "light",
    showHeader: true,
    showTimeRange: true,
    showRefresh: true,
    showFullscreen: true,
    showExport: true,
    animations: true,
    interactions: true
  },
  // Variants Configuration
  variants: realtimeAnalyticsVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    charts: true,
    metrics: true,
    themes: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss", "charts", "websocket"],
  responsive: true,
  requiredProps: [],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "\u{1F4CA} Real-time Analytics Dashboard",
      subtitle: "Live streaming data visualization",
      metrics: [
        {
          id: "online-users",
          name: "Online Users",
          value: 12456,
          previousValue: 11234,
          change: 10.88,
          changeType: "increase",
          trend: [1e4, 10500, 11e3, 11234, 11500, 12e3, 12456],
          sparkline: true,
          updateInterval: 1e3,
          status: "normal"
        },
        {
          id: "requests-sec",
          name: "Requests/sec",
          value: 8976,
          unit: "req/s",
          threshold: { warning: 1e4, critical: 15e3 },
          status: "normal",
          updateInterval: 500
        },
        {
          id: "response-time",
          name: "Response Time",
          value: 89,
          unit: "ms",
          previousValue: 95,
          change: -6.32,
          changeType: "decrease",
          threshold: { warning: 150, critical: 300 },
          status: "normal",
          updateInterval: 1e3
        },
        {
          id: "error-rate",
          name: "Error Rate",
          value: 0.12,
          unit: "%",
          previousValue: 0.18,
          change: -33.33,
          changeType: "decrease",
          threshold: { warning: 1, critical: 5 },
          status: "normal",
          updateInterval: 2e3
        }
      ],
      charts: [
        {
          id: "traffic-flow",
          type: "line",
          title: "\u{1F4C8} Live Traffic Flow",
          subtitle: "Real-time request monitoring",
          data: {
            labels: Array.from({ length: 60 }, (_, i) => `${60 - i}s`),
            datasets: [
              {
                id: "incoming",
                label: "Incoming",
                data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 2e3) + 7e3),
                color: "#6366f1",
                streaming: true,
                buffer: []
              },
              {
                id: "processed",
                label: "Processed",
                data: Array.from({ length: 60 }, () => Math.floor(Math.random() * 2e3) + 6800),
                color: "#10b981",
                streaming: true,
                buffer: []
              }
            ]
          },
          config: {
            showLegend: true,
            showGrid: true,
            smooth: true,
            animated: true,
            gradient: true
          },
          refreshRate: 1e3,
          maxDataPoints: 60,
          animated: true,
          interactive: true
        },
        {
          id: "geo-heatmap",
          type: "heatmap",
          title: "\u{1F5FA}\uFE0F Geographic Activity",
          subtitle: "User distribution by region",
          data: {
            datasets: [
              {
                id: "geo-data",
                label: "Active Users",
                data: Array.from({ length: 50 }, () => Math.floor(Math.random() * 5e3))
              }
            ]
          },
          refreshRate: 5e3,
          animated: true
        },
        {
          id: "system-gauge",
          type: "gauge",
          title: "\u26A1 System Health",
          subtitle: "Overall performance score",
          data: {
            datasets: [
              {
                id: "health-score",
                label: "Health",
                data: [96.5]
              }
            ]
          },
          config: {
            showLegend: false
          },
          refreshRate: 3e3,
          animated: true
        }
      ],
      performance: [
        {
          id: "api",
          category: "api",
          name: "API Gateway",
          responseTime: 32,
          throughput: 18945,
          errorRate: 0.05,
          successRate: 99.95,
          p50: 25,
          p95: 65,
          p99: 125,
          availability: 99.99,
          trend: "stable",
          health: "healthy"
        },
        {
          id: "db",
          category: "database",
          name: "PostgreSQL",
          responseTime: 8,
          throughput: 12456,
          errorRate: 0.01,
          successRate: 99.99,
          p50: 5,
          p95: 12,
          p99: 25,
          availability: 100,
          trend: "improving",
          health: "healthy"
        },
        {
          id: "cache",
          category: "cache",
          name: "Redis",
          responseTime: 1,
          throughput: 89456,
          errorRate: 0,
          successRate: 100,
          p50: 0.5,
          p95: 2,
          p99: 4,
          availability: 100,
          trend: "stable",
          health: "healthy"
        },
        {
          id: "cdn",
          category: "cdn",
          name: "CloudFlare",
          responseTime: 15,
          throughput: 234567,
          errorRate: 0.02,
          successRate: 99.98,
          availability: 99.99,
          trend: "stable",
          health: "healthy"
        },
        {
          id: "ml-api",
          category: "api",
          name: "ML Service",
          responseTime: 156,
          throughput: 2345,
          errorRate: 0.8,
          successRate: 99.2,
          p50: 120,
          p95: 250,
          p99: 450,
          availability: 99.5,
          trend: "degrading",
          health: "degraded"
        }
      ],
      traffic: {
        currentVisitors: 15678,
        pageViews: 456789,
        uniqueVisitors: 89456,
        bounceRate: 28.5,
        avgSessionDuration: 456,
        pagesPerSession: 5.6,
        newVsReturning: {
          new: 58,
          returning: 42
        },
        devices: {
          desktop: 52,
          mobile: 41,
          tablet: 7
        },
        browsers: {
          "Chrome": 68,
          "Safari": 15,
          "Firefox": 9,
          "Edge": 6,
          "Other": 2
        },
        countries: {
          "United States": 38,
          "United Kingdom": 14,
          "Germany": 9,
          "Canada": 7,
          "Australia": 5,
          "Other": 27
        },
        referrers: [
          { source: "Google", count: 45678, percentage: 48 },
          { source: "Direct", count: 28456, percentage: 30 },
          { source: "Social Media", count: 12345, percentage: 13 },
          { source: "Email", count: 6789, percentage: 7 },
          { source: "Other", count: 1890, percentage: 2 }
        ],
        topPages: [
          { path: "/dashboard", views: 89456, uniqueViews: 67890, avgTime: 234 },
          { path: "/analytics", views: 67890, uniqueViews: 45678, avgTime: 345 },
          { path: "/reports", views: 45678, uniqueViews: 34567, avgTime: 456 },
          { path: "/settings", views: 23456, uniqueViews: 18765, avgTime: 123 },
          { path: "/profile", views: 12345, uniqueViews: 9876, avgTime: 89 }
        ]
      },
      funnels: [
        {
          id: "visit",
          name: "Site Visit",
          value: 1e5,
          percentage: 100,
          icon: "\u{1F310}",
          color: "#6366f1"
        },
        {
          id: "engagement",
          name: "Engagement",
          value: 45e3,
          percentage: 45,
          dropoff: 55,
          icon: "\u{1F446}",
          color: "#10b981"
        },
        {
          id: "signup",
          name: "Sign Up",
          value: 15e3,
          percentage: 15,
          dropoff: 66.67,
          icon: "\u270D\uFE0F",
          color: "#f59e0b"
        },
        {
          id: "activation",
          name: "Activation",
          value: 9e3,
          percentage: 9,
          dropoff: 40,
          icon: "\u{1F680}",
          color: "#ef4444"
        },
        {
          id: "retention",
          name: "Retention",
          value: 7200,
          percentage: 7.2,
          dropoff: 20,
          icon: "\u{1F504}",
          color: "#8b5cf6"
        }
      ],
      events: generateEventStream(100),
      alerts: [
        {
          id: "traffic-spike",
          name: "Traffic Spike Detection",
          metric: "page_views",
          condition: "above",
          threshold: 5e5,
          duration: 300,
          enabled: true,
          notifications: {
            email: true,
            push: true,
            webhook: true
          }
        },
        {
          id: "high-error-rate",
          name: "High Error Rate",
          metric: "error_rate",
          condition: "above",
          threshold: 2,
          duration: 60,
          enabled: true,
          notifications: {
            email: true,
            sms: true,
            push: true
          }
        },
        {
          id: "slow-response",
          name: "Slow Response Time",
          metric: "response_time",
          condition: "above",
          threshold: 300,
          duration: 120,
          enabled: true,
          notifications: {
            email: true,
            webhook: true
          }
        }
      ],
      realtime: true,
      updateInterval: 1e3,
      websocketUrl: "wss://analytics.nexite.io/realtime",
      theme: "light",
      colorScheme: ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16"],
      showHeader: true,
      showFilters: true,
      showTimeRange: true,
      timeRange: {
        preset: "realtime"
      },
      showRefresh: true,
      showFullscreen: true,
      showExport: true,
      animations: true,
      interactions: true,
      autoPlay: true
    },
    containerClasses: "min-h-screen",
    description: "Advanced real-time analytics with live data streaming and visualizations"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["analytics", "real-time", "dashboard", "monitoring", "streaming", "live", "websocket"]
};

export { adminDashboardComponent, adminDashboardExamples, adminDashboardTemplate, adminDashboardVariants, generateEventStream, generateSampleActivities, quickActionPresets, realtimeAnalyticsDashboardComponent, realtimeAnalyticsDashboardTemplate, realtimeAnalyticsExamples, realtimeAnalyticsVariants, sampleCharts, sampleFunnel, sampleMetrics, samplePerformance };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map