/**
 * @fileoverview Header Dashboard component template
 * Template generation for admin panel and dashboard header
 */

import { HeaderDashboardProps } from './types';
import {
  layoutVariants,
  styleVariants,
  themeColors,
  sidebarToggleStyles,
  userMenuStyles,
  notificationStyles,
  searchStyles,
  quickActionStyles,
  breadcrumbStyles,
  pageTitleStyles,
  appsMenuStyles,
  messagesStyles,
  tasksStyles,
  settingsStyles,
  mobileMenuStyles,
  paddingStyles,
  containerWidths
} from './variants';

/**
 * Generates HTML template for Header Dashboard component
 */
export function headerDashboardTemplate(props: HeaderDashboardProps): string {
  const {
    logo = {},
    user,
    notifications = {},
    search = {},
    quickActions = [],
    breadcrumbs = [],
    variant = 'default',
    style = 'light',
    theme = 'default',
    fixed = false,
    sidebarToggle = false,
    showBorder = true,
    containerWidth = 'full',
    padding = 'normal',
    pageTitle = {},
    settings = {},
    apps = {},
    messages = {},
    tasks = {},
    language,
    themeSwitcher = {},
    help = {},
    mobileMenu = {},
    id,
    className = ''
  } = props;

  // Get variant styles
  const layout = layoutVariants[variant];
  const styles = styleVariants[style];
  const colors = themeColors[theme];
  const mobileStyles = mobileMenuStyles[mobileMenu.style || 'slide'];

  // Container classes
  const containerClasses = [
    fixed ? 'fixed top-0 left-0 right-0 z-50' : 'relative',
    styles.background,
    showBorder && `border-b ${styles.border}`,
    'shadow-sm'
  ].filter(Boolean).join(' ');

  // Inner container classes
  const innerContainerClasses = [
    containerWidth === 'full' ? 'w-full' : containerWidths[containerWidth],
    'px-4 sm:px-6 lg:px-8',
    paddingStyles[padding]
  ].join(' ');

  // Generate sections
  const leftSection = renderLeftSection({
    sidebarToggle,
    logo,
    breadcrumbs,
    pageTitle,
    styles,
    colors,
    layout
  });

  const centerSection = renderCenterSection({
    search,
    searchStyles,
    styles
  });

  const rightSection = renderRightSection({
    quickActions,
    notifications,
    messages,
    tasks,
    apps,
    settings,
    help,
    language,
    themeSwitcher,
    user,
    styles,
    colors,
    quickActionStyles,
    notificationStyles,
    messagesStyles,
    tasksStyles,
    appsMenuStyles,
    settingsStyles,
    userMenuStyles
  });

  // Mobile menu button
  const mobileMenuButton = renderMobileMenuButton(styles);
  const mobileMenuHTML = renderMobileMenu(mobileStyles, user, quickActions);

  // Build the template based on variant
  if (variant === 'enterprise') {
    return `
      <header id="${id || 'header-dashboard'}" class="${containerClasses} ${className}">
        <div class="${innerContainerClasses}">
          <div class="${layout.topBar}">
            ${renderTopBar({ apps, help, language, themeSwitcher, styles, colors })}
          </div>
          <div class="${layout.mainBar}">
            <div class="${layout.left}">
              ${leftSection}
            </div>
            <div class="${layout.center}">
              ${centerSection}
            </div>
            <div class="${layout.right}">
              ${rightSection}
            </div>
            <div class="${layout.mobile}">
              ${mobileMenuButton}
            </div>
          </div>
        </div>
        ${mobileMenuHTML}
      </header>
    `;
  }

  return `
    <header id="${id || 'header-dashboard'}" class="${containerClasses} ${className}">
      <div class="${innerContainerClasses}">
        <div class="${layout.container}">
          <div class="${layout.left}">
            ${leftSection}
          </div>
          ${layout.center !== 'hidden' ? `
            <div class="${layout.center}">
              ${centerSection}
            </div>
          ` : ''}
          <div class="${layout.right}">
            ${rightSection}
          </div>
          <div class="${layout.mobile}">
            ${mobileMenuButton}
          </div>
        </div>
      </div>
      ${mobileMenuHTML}
    </header>
  `;
}

/**
 * Renders left section
 */
function renderLeftSection(config: any): string {
  const { sidebarToggle, logo, breadcrumbs, pageTitle, styles, colors, layout } = config;
  const items = [];

  // Sidebar toggle
  if (sidebarToggle) {
    items.push(`
      <button class="${sidebarToggleStyles.default} ${styles.text}" data-sidebar-toggle>
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
    `);
  }

  // Logo
  if (logo) {
    items.push(renderLogo(logo, styles));
  }

  // Breadcrumbs
  if (breadcrumbs && breadcrumbs.length > 0) {
    items.push(renderBreadcrumbs(breadcrumbs, breadcrumbStyles));
  }

  // Page title
  if (pageTitle?.enabled) {
    items.push(renderPageTitle(pageTitle, pageTitleStyles, styles));
  }

  return items.join('');
}

/**
 * Renders center section (search)
 */
function renderCenterSection(config: any): string {
  const { search, searchStyles, styles } = config;
  
  if (!search?.enabled) return '';

  return `
    <div class="${searchStyles.container}">
      <svg class="${searchStyles.icon} w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
      </svg>
      <input 
        type="text" 
        placeholder="${search.placeholder || 'Search...'}"
        class="${searchStyles.input} ${styles.input}"
      />
      ${search.shortcuts ? `
        <span class="${searchStyles.shortcut}">⌘K</span>
      ` : ''}
      ${search.suggestions ? `
        <div class="${searchStyles.dropdown} hidden" data-search-dropdown>
          ${search.recent && search.recent.length > 0 ? `
            <div class="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Recent</div>
            ${search.recent.map(item => `
              <div class="px-4 py-2 hover:bg-gray-50 cursor-pointer">${item}</div>
            `).join('')}
          ` : ''}
          ${search.suggestions.map(category => `
            <div>
              <div class="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">${category.category}</div>
              ${category.items.map(item => `
                <a href="${item.url}" class="flex items-center px-4 py-2 hover:bg-gray-50">
                  ${item.icon ? `<span class="mr-2">${item.icon}</span>` : ''}
                  <span>${item.label}</span>
                </a>
              `).join('')}
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Renders right section
 */
function renderRightSection(config: any): string {
  const items = [];

  // Quick actions
  if (config.quickActions && config.quickActions.length > 0) {
    config.quickActions.forEach((action: any) => {
      items.push(renderQuickAction(action, config.quickActionStyles, config.styles));
    });
  }

  // Apps menu
  if (config.apps?.enabled) {
    items.push(renderAppsMenu(config.apps, config.appsMenuStyles, config.styles));
  }

  // Messages
  if (config.messages?.enabled) {
    items.push(renderMessages(config.messages, config.messagesStyles, config.styles));
  }

  // Tasks
  if (config.tasks?.enabled) {
    items.push(renderTasks(config.tasks, config.tasksStyles, config.styles));
  }

  // Notifications
  if (config.notifications?.enabled) {
    items.push(renderNotifications(config.notifications, config.notificationStyles, config.styles));
  }

  // Settings
  if (config.settings?.enabled) {
    items.push(renderSettings(config.settings, config.settingsStyles, config.styles));
  }

  // Help
  if (config.help?.enabled) {
    items.push(renderHelp(config.help, config.styles));
  }

  // Language selector
  if (config.language?.enabled) {
    items.push(renderLanguageSelector(config.language, config.styles));
  }

  // Theme switcher
  if (config.themeSwitcher?.enabled) {
    items.push(renderThemeSwitcher(config.themeSwitcher, config.styles));
  }

  // User menu
  if (config.user) {
    items.push(renderUserMenu(config.user, config.userMenuStyles, config.styles));
  }

  return items.join('');
}

/**
 * Renders logo element
 */
function renderLogo(logo: any, styles: any): string {
  if (logo.image) {
    return `
      <a href="${logo.url || '/'}" class="flex items-center">
        <img src="${logo.image.src}" alt="${logo.image.alt}" width="${logo.image.width || 120}" height="${logo.image.height || 30}" class="h-8 w-auto" />
      </a>
    `;
  }

  return `
    <a href="${logo.url || '/'}" class="flex items-center space-x-2 ${styles.text}">
      ${logo.icon ? `<span class="text-xl">${logo.icon}</span>` : ''}
      ${logo.text ? `<span class="font-semibold text-lg">${logo.text}</span>` : ''}
    </a>
  `;
}

/**
 * Renders breadcrumbs
 */
function renderBreadcrumbs(breadcrumbs: any[], breadcrumbStyles: any): string {
  return `
    <nav class="${breadcrumbStyles.container}">
      ${breadcrumbs.map((item, index) => `
        ${index > 0 ? `<span class="${breadcrumbStyles.separator}">/</span>` : ''}
        <a href="${item.url || '#'}" class="${item.active ? breadcrumbStyles.active : breadcrumbStyles.item}">
          ${item.icon ? `<span class="${breadcrumbStyles.icon}">${item.icon}</span>` : ''}
          <span>${item.label}</span>
        </a>
      `).join('')}
    </nav>
  `;
}

/**
 * Renders page title
 */
function renderPageTitle(pageTitle: any, pageTitleStyles: any, styles: any): string {
  return `
    <div class="${pageTitleStyles.container}">
      ${pageTitle.icon ? `<span class="${pageTitleStyles.icon}">${pageTitle.icon}</span>` : ''}
      <div>
        <h1 class="${pageTitleStyles.title} ${styles.text}">${pageTitle.title || 'Dashboard'}</h1>
        ${pageTitle.subtitle ? `<p class="${pageTitleStyles.subtitle}">${pageTitle.subtitle}</p>` : ''}
      </div>
    </div>
  `;
}

/**
 * Renders quick action button
 */
function renderQuickAction(action: any, quickActionStyles: any, styles: any): string {
  return `
    <button 
      class="${quickActionStyles.button} ${styles.text} group relative"
      ${action.url ? `onclick="window.location.href='${action.url}'"` : ''}
      ${action.action ? `data-action="${action.action}"` : ''}
    >
      <span class="${quickActionStyles.icon}">${action.icon}</span>
      ${action.badge ? `
        <span class="${quickActionStyles.badge}">${action.badge}</span>
      ` : ''}
      ${action.tooltip ? `
        <span class="${quickActionStyles.tooltip} hidden group-hover:block">${action.tooltip}</span>
      ` : ''}
    </button>
  `;
}

/**
 * Renders notifications
 */
function renderNotifications(notifications: any, notificationStyles: any, styles: any): string {
  const unreadCount = notifications.items?.filter((n: any) => !n.read).length || 0;
  
  return `
    <div class="relative group">
      <button class="${notificationStyles.button} ${styles.text}">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
        </svg>
        ${notifications.showBadge && unreadCount > 0 ? `
          <span class="${notificationStyles.badge}">${unreadCount}</span>
        ` : ''}
      </button>
      ${notifications.items && notifications.items.length > 0 ? `
        <div class="${notificationStyles.dropdown} hidden group-hover:block">
          <div class="${notificationStyles.header}">
            <span class="font-semibold">Notifications</span>
            <button class="text-sm text-blue-600 hover:text-blue-700">Mark all as read</button>
          </div>
          <div class="max-h-96 overflow-y-auto">
            ${notifications.items.slice(0, notifications.maxVisible || 5).map((item: any) => `
              <div class="${notificationStyles.item} ${!item.read ? notificationStyles.unread : ''}">
                <div class="flex items-start space-x-3">
                  ${item.icon ? `
                    <span class="text-lg ${notificationStyles.type[item.type || 'info']}">${item.icon}</span>
                  ` : ''}
                  <div class="flex-1">
                    <p class="font-medium ${styles.text}">${item.title}</p>
                    ${item.message ? `<p class="text-sm ${styles.textMuted}">${item.message}</p>` : ''}
                    ${item.time ? `<p class="text-xs ${styles.textMuted} mt-1">${item.time}</p>` : ''}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Renders user menu
 */
function renderUserMenu(user: any, userMenuStyles: any, styles: any): string {
  return `
    <div class="${userMenuStyles.container}">
      <button class="${userMenuStyles.trigger}">
        <div class="relative">
          ${user.avatar ? `
            <img src="${user.avatar}" alt="${user.name}" class="${userMenuStyles.avatar}" />
          ` : `
            <div class="${userMenuStyles.avatar} bg-gray-300 flex items-center justify-center">
              <span class="text-sm font-medium ${styles.text}">${user.name.charAt(0).toUpperCase()}</span>
            </div>
          `}
          ${user.status ? `
            <span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${userMenuStyles.status[user.status]}"></span>
          ` : ''}
        </div>
        <div class="text-left">
          <p class="text-sm font-medium ${styles.text}">${user.name}</p>
          ${user.role ? `<p class="text-xs ${styles.textMuted}">${user.role}</p>` : ''}
        </div>
        <svg class="w-4 h-4 ${styles.textMuted}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      ${user.menu && user.menu.length > 0 ? `
        <div class="${userMenuStyles.dropdown}">
          ${user.email ? `
            <div class="px-4 py-3 border-b ${styles.border}">
              <p class="text-sm ${styles.textMuted}">${user.email}</p>
            </div>
          ` : ''}
          ${user.menu.map((item: any) => item.divider ? `
            <div class="my-1 border-t ${styles.border}"></div>
          ` : `
            <a href="${item.url || '#'}" class="${userMenuStyles.menuItem} ${styles.text}">
              ${item.icon ? `<span class="mr-2">${item.icon}</span>` : ''}
              ${item.label}
            </a>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Renders other dashboard components
 */
function renderAppsMenu(apps: any, appsMenuStyles: any, styles: any): string {
  return `
    <div class="relative group">
      <button class="${appsMenuStyles.button} ${styles.text}">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
        </svg>
      </button>
      ${apps.items && apps.items.length > 0 ? `
        <div class="${appsMenuStyles.dropdown} hidden group-hover:block">
          <div class="${appsMenuStyles.grid}">
            ${apps.items.map((app: any) => `
              <a href="${app.url}" class="${appsMenuStyles.app}">
                <span class="${appsMenuStyles.appIcon}" ${app.color ? `style="color: ${app.color}"` : ''}>${app.icon || '📱'}</span>
                <span class="${appsMenuStyles.appName}">${app.name}</span>
              </a>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderMessages(messages: any, messagesStyles: any, styles: any): string {
  return `
    <div class="relative group">
      <button class="${messagesStyles.button} ${styles.text}">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
        </svg>
        ${messages.count ? `<span class="${messagesStyles.badge}">${messages.count}</span>` : ''}
      </button>
    </div>
  `;
}

function renderTasks(tasks: any, tasksStyles: any, styles: any): string {
  return `
    <div class="relative group">
      <button class="${tasksStyles.button} ${styles.text}">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
        </svg>
        ${tasks.count ? `<span class="${tasksStyles.badge}">${tasks.count}</span>` : ''}
      </button>
    </div>
  `;
}

function renderSettings(settings: any, settingsStyles: any, styles: any): string {
  return `
    <div class="relative group">
      <button class="${settingsStyles.button} ${styles.text}">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
        </svg>
      </button>
    </div>
  `;
}

function renderHelp(help: any, styles: any): string {
  return `
    <button class="p-2 rounded-lg ${styles.hover} ${styles.text}">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
    </button>
  `;
}

function renderLanguageSelector(language: any, styles: any): string {
  return `
    <select class="bg-transparent ${styles.text} text-sm focus:outline-none cursor-pointer">
      ${language.options.map((lang: any) => `
        <option value="${lang.code}" ${lang.code === language.current ? 'selected' : ''}>
          ${lang.flag || ''} ${lang.label}
        </option>
      `).join('')}
    </select>
  `;
}

function renderThemeSwitcher(themeSwitcher: any, styles: any): string {
  return `
    <button class="p-2 rounded-lg ${styles.hover} ${styles.text}" data-theme-toggle>
      ${themeSwitcher.mode === 'dark' ? `
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
        </svg>
      ` : `
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
        </svg>
      `}
    </button>
  `;
}

function renderTopBar(config: any): string {
  const items = [];
  
  if (config.apps?.enabled) {
    items.push('Apps');
  }
  
  if (config.help?.enabled) {
    items.push('Help');
  }
  
  if (config.language?.enabled) {
    items.push('Language');
  }
  
  if (config.themeSwitcher?.enabled) {
    items.push('Theme');
  }
  
  return `
    <div class="flex items-center justify-end space-x-4 text-sm">
      ${items.join(' • ')}
    </div>
  `;
}

/**
 * Renders mobile menu button
 */
function renderMobileMenuButton(styles: any): string {
  return `
    <button class="${styles.text}" data-mobile-menu-toggle>
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </button>
  `;
}

/**
 * Renders mobile menu
 */
function renderMobileMenu(mobileStyles: any, user: any, quickActions: any[]): string {
  return `
    <div class="${mobileStyles.container}" data-mobile-menu>
      <div class="${mobileStyles.content}">
        <button class="absolute top-4 right-4 text-gray-500" data-mobile-menu-close>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        
        ${user ? `
          <div class="pb-4 mb-4 border-b border-gray-200">
            <div class="flex items-center space-x-3">
              ${user.avatar ? `
                <img src="${user.avatar}" alt="${user.name}" class="w-12 h-12 rounded-full" />
              ` : `
                <div class="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                  <span class="text-lg font-medium">${user.name.charAt(0).toUpperCase()}</span>
                </div>
              `}
              <div>
                <p class="font-medium">${user.name}</p>
                ${user.role ? `<p class="text-sm text-gray-600">${user.role}</p>` : ''}
              </div>
            </div>
          </div>
        ` : ''}
        
        ${quickActions.length > 0 ? `
          <div class="grid grid-cols-4 gap-4 mb-6">
            ${quickActions.map(action => `
              <button class="flex flex-col items-center p-2">
                <span class="text-2xl mb-1">${action.icon}</span>
                <span class="text-xs">${action.label}</span>
              </button>
            `).join('')}
          </div>
        ` : ''}
        
        <div class="space-y-2">
          <a href="/dashboard" class="${mobileStyles.item}">Dashboard</a>
          <a href="/profile" class="${mobileStyles.item}">Profile</a>
          <a href="/settings" class="${mobileStyles.item}">Settings</a>
          <a href="/help" class="${mobileStyles.item}">Help</a>
          <a href="/logout" class="${mobileStyles.item}">Sign Out</a>
        </div>
      </div>
    </div>
  `;
}