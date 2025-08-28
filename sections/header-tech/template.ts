/**
 * @fileoverview Header Tech component template
 * Template generation for technology-focused header
 */

import { HeaderTechProps } from './types';
import {
  layoutVariants,
  styleVariants,
  themeVariants,
  terminalStyles,
  codeStyles,
  animationStyles,
  ctaStyles,
  typographyStyles,
  mobileMenuStyles,
  devToolsStyles,
  searchStyles,
  commandPaletteStyles,
  notificationStyles
} from './variants';

/**
 * Generates HTML template for Header Tech component
 */
export function headerTechTemplate(props: HeaderTechProps): string {
  const {
    logo = {},
    navigation = [],
    cta,
    secondaryCTA,
    terminal = {},
    code = {},
    devTools = {},
    animations = {},
    variant = 'default',
    style = 'dark',
    theme = 'dark',
    fixed = false,
    transparent = false,
    blurBackground = false,
    showBorder = true,
    containerWidth = '7xl',
    padding = 'normal',
    typography = {},
    search = {},
    commandPalette = {},
    themeSwitcher = {},
    notifications = {},
    userMenu = {},
    language,
    mobileMenu = {},
    accessibility = {},
    id,
    className = ''
  } = props;

  // Get variant styles
  const layout = layoutVariants[variant];
  const styles = styleVariants[style];
  const themeStyles = themeVariants[theme];
  const typoStyles = typographyStyles;
  const mobileStyles = mobileMenuStyles[mobileMenu.style || 'slide'];

  // Container classes
  const containerClasses = [
    fixed ? 'fixed top-0 left-0 right-0 z-50' : 'relative',
    transparent ? 'bg-transparent' : themeStyles.wrapper,
    blurBackground && 'backdrop-blur-xl',
    showBorder && 'border-b',
    showBorder && styles.border,
    padding === 'tight' ? 'py-2' : padding === 'loose' ? 'py-6' : 'py-4',
    animations.background && `tech-bg-${animations.background}`
  ].filter(Boolean).join(' ');

  // Inner container classes
  const innerContainerClasses = [
    containerWidth === 'full' ? 'w-full' : `max-w-${containerWidth} mx-auto`,
    'px-4 sm:px-6 lg:px-8',
    layout.container
  ].join(' ');

  // Logo HTML
  const logoHTML = renderLogo(logo, styles, animations, terminal.enabled);

  // Navigation HTML
  const navigationHTML = renderNavigation(navigation, styles, layout, animations);

  // Actions HTML
  const actionsHTML = renderActions({
    search,
    commandPalette,
    devTools,
    notifications,
    themeSwitcher,
    userMenu,
    language,
    cta,
    secondaryCTA,
    styles,
    layout
  });

  // Mobile menu button
  const mobileMenuButton = renderMobileMenuButton(styles);

  // Mobile menu
  const mobileMenuHTML = renderMobileMenu(navigation, mobileStyles, cta);

  // Terminal overlay (if enabled)
  const terminalOverlay = terminal.enabled ? renderTerminalOverlay(terminal, terminalStyles) : '';

  // Code display (if enabled)
  const codeDisplay = code.enabled ? renderCodeDisplay(code, codeStyles) : '';

  // Command palette overlay
  const commandPaletteOverlay = commandPalette.enabled ? renderCommandPalette(commandPalette, commandPaletteStyles) : '';

  return `
    <header id="${id || 'header-tech'}" class="${containerClasses} ${className}">
      <div class="${innerContainerClasses}">
        ${variant === 'terminal' ? `
          <div class="${layout.topBar}">
            ${logoHTML}
            <div class="${layout.actions}">
              ${actionsHTML}
            </div>
            <div class="${layout.mobile}">
              ${mobileMenuButton}
            </div>
          </div>
          <nav class="${layout.navigation}">
            ${navigationHTML}
          </nav>
        ` : `
          ${logoHTML}
          <nav class="${layout.navigation}">
            ${navigationHTML}
          </nav>
          <div class="${layout.actions}">
            ${actionsHTML}
          </div>
          <div class="${layout.mobile}">
            ${mobileMenuButton}
          </div>
        `}
      </div>
      
      ${codeDisplay}
      ${terminalOverlay}
      ${mobileMenuHTML}
      ${commandPaletteOverlay}
    </header>
  `;
}

/**
 * Renders logo element
 */
function renderLogo(
  logo: HeaderTechProps['logo'],
  styles: any,
  animations: HeaderTechProps['animations'],
  isTerminal?: boolean
): string {
  const { text, icon, image, url = '/', type = 'text', animation, showCursor } = logo || {};

  const logoClasses = [
    styles.logo,
    animation && animationStyles[animation],
    showCursor && 'terminal-cursor'
  ].filter(Boolean).join(' ');

  if (image) {
    return `
      <a href="${url}" class="flex items-center space-x-2">
        <img src="${image.src}" alt="${image.alt}" width="${image.width || 40}" height="${image.height || 40}" class="h-10 w-auto" />
      </a>
    `;
  }

  if (type === 'terminal') {
    return `
      <a href="${url}" class="${logoClasses}">
        <span class="text-green-500">$</span> ${text || 'tech'}${showCursor ? '<span class="animate-blink">_</span>' : ''}
      </a>
    `;
  }

  if (type === 'code') {
    return `
      <a href="${url}" class="${logoClasses}">
        <span class="text-gray-500">&lt;</span>${text || 'Tech'}<span class="text-gray-500">/&gt;</span>
      </a>
    `;
  }

  if (type === 'matrix') {
    return `
      <a href="${url}" class="${logoClasses} matrix-text">
        ${text || 'TECH'}
      </a>
    `;
  }

  if (type === 'binary') {
    return `
      <a href="${url}" class="${logoClasses}">
        <span class="text-xs opacity-50">01010100</span> ${text || 'TECH'}
      </a>
    `;
  }

  return `
    <a href="${url}" class="${logoClasses}">
      ${icon ? `<span class="mr-2">${icon}</span>` : ''}
      ${text || 'Tech'}
    </a>
  `;
}

/**
 * Renders navigation items
 */
function renderNavigation(
  navigation: HeaderTechProps['navigation'],
  styles: any,
  layout: any,
  animations: HeaderTechProps['animations']
): string {
  return (navigation || []).map(item => {
    const { label, url = '#', icon, active, submenu, command, hoverEffect } = item;

    const itemClasses = [
      active ? styles.navItemActive : styles.navItem,
      hoverEffect && animationStyles[hoverEffect],
      submenu && 'relative group'
    ].filter(Boolean).join(' ');

    if (command) {
      return `
        <button class="${itemClasses}" data-command="${command}">
          ${icon ? `<span class="mr-1">${icon}</span>` : ''}
          <span class="font-mono">$ ${label.toLowerCase()}</span>
        </button>
      `;
    }

    if (submenu && submenu.length > 0) {
      return `
        <div class="relative group">
          <button class="${itemClasses}">
            ${icon ? `<span class="mr-1">${icon}</span>` : ''}
            ${label}
            <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div class="absolute top-full left-0 mt-2 w-64 bg-gray-900 rounded-lg shadow-xl border border-gray-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            ${submenu.map(subItem => `
              <a href="${subItem.url}" class="block px-4 py-3 hover:bg-gray-800 transition-colors first:rounded-t-lg last:rounded-b-lg">
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-2">
                    ${subItem.icon ? `<span>${subItem.icon}</span>` : ''}
                    <span>${subItem.label}</span>
                  </div>
                  ${subItem.badge ? `<span class="text-xs bg-blue-600 text-white px-2 py-0.5 rounded">${subItem.badge}</span>` : ''}
                  ${subItem.isNew ? '<span class="text-xs text-green-400">NEW</span>' : ''}
                </div>
                ${subItem.description ? `<p class="text-xs text-gray-500 mt-1">${subItem.description}</p>` : ''}
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }

    return `
      <a href="${url}" class="${itemClasses}">
        ${icon ? `<span class="mr-1">${icon}</span>` : ''}
        ${label}
      </a>
    `;
  }).join('');
}

/**
 * Renders action buttons and tools
 */
function renderActions(config: any): string {
  const { search, commandPalette, devTools, notifications, themeSwitcher, userMenu, language, cta, secondaryCTA, styles, layout } = config;
  const items = [];

  // Search
  if (search?.enabled) {
    items.push(`
      <div class="${searchStyles.container}">
        <input 
          type="text" 
          placeholder="${search.placeholder || 'Search...'}"
          class="${searchStyles.input}"
        />
        ${search.aiPowered ? `<button class="${searchStyles.aiButton}">✨</button>` : ''}
        ${search.shortcuts ? `<span class="${searchStyles.shortcut}">⌘K</span>` : ''}
      </div>
    `);
  }

  // Command palette trigger
  if (commandPalette?.enabled) {
    items.push(`
      <button class="text-gray-400 hover:text-white transition-colors" data-command-palette>
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
        </svg>
      </button>
    `);
  }

  // Dev tools
  if (devTools?.github) {
    items.push(`
      <a href="${devTools.github.url}" class="${devToolsStyles.github}" target="_blank">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
        ${devTools.github.showStats && devTools.github.stars ? `
          <span class="text-sm">${devTools.github.stars}</span>
        ` : ''}
      </a>
    `);
  }

  // API Status
  if (devTools?.apiStatus?.enabled) {
    items.push(`
      <div class="${devToolsStyles.status}">
        <div class="${devToolsStyles.statusOnline}"></div>
        <span class="text-xs text-gray-500">API</span>
      </div>
    `);
  }

  // Notifications
  if (notifications?.enabled) {
    items.push(`
      <button class="relative text-gray-400 hover:text-white transition-colors">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
        </svg>
        ${notifications.count ? `
          <span class="${notificationStyles.badge}">${notifications.count}</span>
        ` : ''}
      </button>
    `);
  }

  // Theme switcher
  if (themeSwitcher?.enabled) {
    items.push(`
      <button class="text-gray-400 hover:text-white transition-colors" data-theme-switcher>
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
        </svg>
      </button>
    `);
  }

  // User menu
  if (userMenu?.enabled && userMenu.user) {
    items.push(`
      <button class="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
        ${userMenu.user.avatar ? `
          <img src="${userMenu.user.avatar}" alt="${userMenu.user.name}" class="w-8 h-8 rounded-full" />
        ` : `
          <div class="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
            <span class="text-sm font-medium">${userMenu.user.name.charAt(0)}</span>
          </div>
        `}
      </button>
    `);
  }

  // Secondary CTA
  if (secondaryCTA) {
    const secondaryClasses = secondaryCTA.style === 'outline' 
      ? 'border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400'
      : 'text-gray-400 hover:text-white';
    items.push(`
      <a href="${secondaryCTA.url}" class="${secondaryClasses} px-4 py-2 rounded-lg transition-colors">
        ${secondaryCTA.text}
      </a>
    `);
  }

  // Primary CTA
  if (cta) {
    const ctaClasses = ctaStyles[cta.style || 'terminal'];
    items.push(`
      <a href="${cta.url}" class="${ctaClasses} ${cta.animation ? animationStyles[cta.animation] : ''} transition-all duration-300">
        ${cta.icon ? `<span class="mr-2">${cta.icon}</span>` : ''}
        ${cta.asCommand ? '$ ' : ''}${cta.text}
      </a>
    `);
  }

  return items.join('');
}

/**
 * Renders mobile menu button
 */
function renderMobileMenuButton(styles: any): string {
  return `
    <button class="${styles.mobileButton}" data-mobile-menu-toggle>
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </button>
  `;
}

/**
 * Renders mobile menu
 */
function renderMobileMenu(
  navigation: HeaderTechProps['navigation'],
  mobileStyles: any,
  cta?: HeaderTechProps['cta']
): string {
  return `
    <div class="${mobileStyles.container}" data-mobile-menu>
      <div class="${mobileStyles.content}">
        <button class="absolute top-4 right-4 text-gray-400" data-mobile-menu-close>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        
        ${(navigation || []).map(item => `
          <a href="${item.url || '#'}" class="${mobileStyles.navItem}">
            ${item.command ? '$ ' : ''}${item.label}
          </a>
        `).join('')}
        
        ${cta ? `
          <a href="${cta.url}" class="block bg-blue-600 text-white px-4 py-3 rounded-lg text-center mt-6">
            ${cta.text}
          </a>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Renders terminal overlay
 */
function renderTerminalOverlay(terminal: HeaderTechProps['terminal'], terminalStyles: any): string {
  const style = terminalStyles[terminal.theme || 'dark'];
  return `
    <div class="hidden fixed inset-0 ${style.background} z-40" data-terminal-overlay>
      <div class="max-w-4xl mx-auto p-8 h-full">
        <div class="font-mono">
          <div class="${style.prompt}">$ <span class="${style.text}">Welcome to Tech Terminal</span></div>
          ${terminal.showHelp ? `
            <div class="${style.text} mt-4">
              Available commands:
              ${terminal.commands ? Object.entries(terminal.commands).map(([cmd, info]) => `
                <div class="mt-2">
                  <span class="${style.prompt}">${cmd}</span> - ${info.description}
                </div>
              `).join('') : ''}
            </div>
          ` : ''}
          <div class="mt-4">
            <span class="${style.prompt}">$ </span>
            <input type="text" class="bg-transparent ${style.text} outline-none" placeholder="Type a command..." />
            <span class="${style.cursor} inline-block w-2 h-4 ml-1"></span>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders code display
 */
function renderCodeDisplay(code: HeaderTechProps['code'], codeStyles: any): string {
  const style = codeStyles[code.theme || 'dark'];
  return `
    <div class="hidden absolute top-full left-0 right-0 ${style.background} p-4 shadow-lg" data-code-display>
      <pre class="${style.text}">
        <code>
          ${code.snippets ? code.snippets[0] : '// Code snippet here'}
        </code>
      </pre>
    </div>
  `;
}

/**
 * Renders command palette
 */
function renderCommandPalette(commandPalette: any, styles: any): string {
  return `
    <div class="${styles.backdrop} hidden" data-command-palette-overlay>
      <div class="${styles.container}">
        <input 
          type="text" 
          placeholder="Type a command or search..."
          class="${styles.input}"
          data-command-input
        />
        <div class="${styles.list}">
          ${(commandPalette.commands || []).map((cmd: any) => `
            <div class="${styles.item}" data-command="${cmd.id}">
              ${cmd.icon ? `<span>${cmd.icon}</span>` : ''}
              <span>${cmd.label}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}