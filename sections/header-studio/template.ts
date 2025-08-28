/**
 * @fileoverview Header Studio component template
 * Template generation for design studio and creative agency header
 */

import { HeaderStudioProps } from './types';
import {
  layoutVariants,
  styleVariants,
  animationStyles,
  typographyStyles,
  portfolioStyles,
  serviceStyles,
  mobileMenuStyles,
  ctaStyles,
  awardStyles,
  clientStyles,
  backgroundEffects,
  cursorEffects
} from './variants';

/**
 * Generates HTML template for Header Studio component
 */
export function headerStudioTemplate(props: HeaderStudioProps): string {
  const {
    logo,
    navigation = [],
    services = [],
    portfolio = {},
    team = {},
    stats = {},
    process = {},
    contact = {},
    social = [],
    awards = {},
    clients = {},
    manifesto = {},
    availability = {},
    language = {},
    themeSwitcher = {},
    variant = 'creative',
    style = 'light',
    animation = 'smooth',
    sticky = false,
    transparent = false,
    fullWidth = false,
    showBorder = false,
    mobileMenu = 'slide',
    backgroundEffect = {},
    cursorEffect = {},
    soundEffects = {},
    id,
    className = ''
  } = props;

  // Get variant styles
  const layout = layoutVariants[variant];
  const styles = styleVariants[style];
  const animations = animationStyles[animation];
  const typography = typographyStyles[variant];
  const mobileStyles = mobileMenuStyles[mobileMenu];

  // Container classes
  const containerClasses = [
    sticky ? 'sticky top-0 z-50' : 'relative',
    transparent ? 'bg-transparent' : styles.background,
    showBorder ? `border-b ${styles.border}` : '',
    cursorEffect?.enabled ? cursorEffects[cursorEffect.type || 'follow'] : '',
    className
  ].filter(Boolean).join(' ');

  // Wrapper classes
  const wrapperClasses = [
    fullWidth ? 'px-6' : 'max-w-7xl mx-auto px-6',
    layout.wrapper
  ].join(' ');

  // Background effect
  const backgroundEffectHTML = backgroundEffect?.enabled ? 
    renderBackgroundEffect(backgroundEffect, backgroundEffects) : '';

  // Main navigation
  const navigationHTML = renderNavigation({
    navigation,
    layout,
    styles,
    animations,
    typography,
    variant
  });

  // Logo section
  const logoHTML = renderLogo({
    logo,
    layout,
    styles,
    animations,
    typography
  });

  // Actions section
  const actionsHTML = renderActions({
    contact,
    social,
    language,
    themeSwitcher,
    availability,
    layout,
    styles,
    animations,
    typography,
    ctaStyles
  });

  // Mobile menu button
  const mobileMenuButton = renderMobileMenuButton(layout, styles);

  // Mobile menu
  const mobileMenuHTML = renderMobileMenu({
    mobileStyles,
    navigation,
    services,
    contact,
    social,
    styles,
    typography
  });

  // Additional sections
  const portfolioSection = portfolio?.enabled ? 
    renderPortfolioSection(portfolio, portfolioStyles, styles, animations) : '';

  const servicesSection = services.length > 0 ? 
    renderServicesSection(services, serviceStyles, styles, typography) : '';

  const statsSection = stats?.enabled ? 
    renderStatsSection(stats, styles, animations) : '';

  const processSection = process?.enabled ? 
    renderProcessSection(process, styles, typography) : '';

  const awardsSection = awards?.enabled ? 
    renderAwardsSection(awards, awardStyles, styles) : '';

  const clientsSection = clients?.enabled ? 
    renderClientsSection(clients, clientStyles) : '';

  const manifestoSection = manifesto?.enabled ? 
    renderManifestoSection(manifesto, styles, typography) : '';

  const teamSection = team?.enabled ? 
    renderTeamSection(team, styles, typography) : '';

  return `
    <header id="${id || 'header-studio'}" class="${containerClasses}">
      ${backgroundEffectHTML}
      <div class="${wrapperClasses}">
        ${logoHTML}
        ${navigationHTML}
        ${actionsHTML}
        ${mobileMenuButton}
      </div>
      ${portfolioSection}
      ${servicesSection}
      ${statsSection}
      ${processSection}
      ${awardsSection}
      ${clientsSection}
      ${manifestoSection}
      ${teamSection}
      ${mobileMenuHTML}
      ${soundEffects?.enabled ? renderSoundEffects(soundEffects) : ''}
    </header>
  `;
}

/**
 * Renders logo section
 */
function renderLogo(config: any): string {
  const { logo, layout, styles, animations, typography } = config;
  
  const logoContent = [];

  if (logo.mark) {
    logoContent.push(`
      <span class="text-3xl ${animations.logo}">${logo.mark}</span>
    `);
  }

  if (logo.image) {
    logoContent.push(`
      <img 
        src="${logo.image.src}" 
        alt="${logo.image.alt}"
        width="${logo.image.width || 120}"
        height="${logo.image.height || 40}"
        class="h-10 w-auto ${animations.logo}"
      />
    `);
  }

  if (logo.text) {
    logoContent.push(`
      <span class="${typography.logo} ${styles.text} ${animations.logo}">
        ${logo.text}
      </span>
    `);
  }

  return `
    <div class="${layout.logo}">
      <a href="${logo.url || '/'}" class="flex items-center space-x-3">
        ${logoContent.join('')}
      </a>
    </div>
  `;
}

/**
 * Renders navigation
 */
function renderNavigation(config: any): string {
  const { navigation, layout, styles, animations, typography, variant } = config;
  
  if (!navigation || navigation.length === 0) return '';

  const navItems = navigation.map((item: any) => {
    const hasDropdown = item.dropdown && item.dropdown.length > 0;
    
    if (hasDropdown) {
      return `
        <div class="relative group">
          <a href="${item.url}" class="${typography.nav} ${styles.text} ${animations.nav} ${item.highlight ? styles.accent : styles.hover}">
            ${item.label}
            <svg class="inline-block w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </a>
          <div class="${layout.dropdown} ${styles.dropdown} rounded-lg p-6">
            ${item.dropdown.map((subItem: any) => `
              <a href="${subItem.url}" class="block py-2 ${animations.hover}">
                <span class="${typography.heading} ${styles.text}">${subItem.label}</span>
                ${subItem.description ? `
                  <p class="${typography.body} ${styles.muted} mt-1">${subItem.description}</p>
                ` : ''}
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }

    return `
      <a href="${item.url}" class="${typography.nav} ${styles.text} ${animations.nav} ${item.highlight ? styles.accent : styles.hover}">
        ${item.label}
      </a>
    `;
  }).join('');

  return `
    <nav class="${layout.navigation}">
      ${navItems}
    </nav>
  `;
}

/**
 * Renders actions section
 */
function renderActions(config: any): string {
  const { contact, social, language, themeSwitcher, availability, layout, styles, animations, typography, ctaStyles } = config;
  
  const actions = [];

  // Availability status
  if (availability?.enabled) {
    const statusColors = {
      available: 'bg-green-500',
      busy: 'bg-yellow-500',
      offline: 'bg-gray-400'
    };
    
    actions.push(`
      <div class="flex items-center space-x-2">
        <span class="w-2 h-2 rounded-full ${statusColors[availability.status || 'available']} animate-pulse"></span>
        <span class="${typography.body} ${styles.muted}">${availability.message || 'Available'}</span>
      </div>
    `);
  }

  // Language selector
  if (language?.enabled) {
    actions.push(`
      <select class="bg-transparent ${styles.text} ${typography.body} focus:outline-none cursor-pointer">
        ${language.options.map(lang => `
          <option value="${lang.code}" ${lang.code === language.current ? 'selected' : ''}>
            ${lang.label}
          </option>
        `).join('')}
      </select>
    `);
  }

  // Theme switcher
  if (themeSwitcher?.enabled) {
    actions.push(`
      <button class="${styles.text} ${animations.hover}" data-theme-toggle>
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
    `);
  }

  // Social links
  if (social && social.length > 0) {
    actions.push(`
      <div class="flex items-center space-x-3">
        ${social.map(link => `
          <a href="${link.url}" class="${styles.text} ${animations.hover}" title="${link.platform}">
            ${link.icon || renderSocialIcon(link.platform)}
          </a>
        `).join('')}
      </div>
    `);
  }

  // Contact CTA
  if (contact?.enabled && contact.cta) {
    const ctaClass = ctaStyles[contact.cta.style || 'button'];
    actions.push(`
      <a href="${contact.cta.url}" class="${ctaClass} ${styles.button} ${animations.button}">
        ${contact.cta.style === 'animated' ? `
          <span class="relative z-10">${contact.cta.text}</span>
          <span class="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
        ` : contact.cta.text}
      </a>
    `);
  }

  return `
    <div class="${layout.actions}">
      ${actions.join('')}
    </div>
  `;
}

/**
 * Renders portfolio section
 */
function renderPortfolioSection(portfolio: any, portfolioStyles: any, styles: any, animations: any): string {
  if (!portfolio.items || portfolio.items.length === 0) return '';
  
  const style = portfolioStyles[portfolio.style || 'grid'];
  
  return `
    <div class="mt-8 px-6">
      <div class="${style.container}">
        ${portfolio.items.map((item: any) => `
          <a href="${item.url}" class="${style.item} relative">
            <img src="${item.thumbnail}" alt="${item.title}" class="${style.image}" />
            <div class="${style.overlay}">
              <div class="${style.title}">${item.title}</div>
              ${item.category ? `<p class="text-sm opacity-80">${item.category}</p>` : ''}
            </div>
          </a>
        `).join('')}
      </div>
      ${portfolio.viewAllUrl ? `
        <div class="text-center mt-6">
          <a href="${portfolio.viewAllUrl}" class="${styles.text} ${animations.hover} font-medium">
            View All Projects →
          </a>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Renders services section
 */
function renderServicesSection(services: any[], serviceStyles: any, styles: any, typography: any): string {
  return `
    <div class="mt-12 px-6">
      <div class="${serviceStyles.container}">
        ${services.map(service => `
          <div class="${serviceStyles.card}">
            ${service.icon ? `<div class="${serviceStyles.icon}">${service.icon}</div>` : ''}
            <h3 class="${serviceStyles.title} ${styles.text}">${service.name}</h3>
            ${service.description ? `
              <p class="${serviceStyles.description} ${styles.muted}">${service.description}</p>
            ` : ''}
            ${service.examples && service.examples.length > 0 ? `
              <div class="${serviceStyles.examples} ${styles.muted}">
                ${service.examples.join(' • ')}
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Renders stats section
 */
function renderStatsSection(stats: any, styles: any, animations: any): string {
  return `
    <div class="mt-8 px-6 py-4 ${styles.background}">
      <div class="flex items-center justify-center space-x-12">
        ${stats.items.map((stat: any) => `
          <div class="text-center ${stats.animated ? 'animate-count-up' : ''}">
            ${stat.icon ? `<div class="text-2xl mb-1">${stat.icon}</div>` : ''}
            <div class="text-2xl font-bold ${styles.text}">${stat.value}${stat.suffix || ''}</div>
            <div class="text-sm ${styles.muted}">${stat.label}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Renders process section
 */
function renderProcessSection(process: any, styles: any, typography: any): string {
  return `
    <div class="mt-12 px-6">
      <div class="flex items-center justify-between">
        ${process.steps.map((step: any, index: number) => `
          <div class="flex-1 text-center ${index > 0 ? 'border-l ' + styles.border : ''}">
            <div class="text-3xl font-bold ${styles.accent}">${step.number}</div>
            <h4 class="${typography.heading} ${styles.text} mt-2">${step.title}</h4>
            ${step.description ? `
              <p class="${typography.body} ${styles.muted} mt-1">${step.description}</p>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Renders awards section
 */
function renderAwardsSection(awards: any, awardStyles: any, styles: any): string {
  return `
    <div class="mt-8 px-6">
      <div class="${awardStyles.container}">
        ${awards.items.map((award: any) => `
          <div class="${awardStyles.badge}">
            ${award.icon ? `<span class="${awardStyles.icon}">${award.icon}</span>` : ''}
            <span class="${awardStyles.text} ${styles.text}">${award.name}</span>
            ${award.year ? `<span class="${styles.muted}">${award.year}</span>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Renders clients section
 */
function renderClientsSection(clients: any, clientStyles: any): string {
  return `
    <div class="mt-8 px-6">
      ${clients.title ? `<p class="text-center text-sm opacity-60 mb-4">${clients.title}</p>` : ''}
      <div class="${clientStyles.container}">
        ${clients.logos.map((client: any) => `
          ${client.url ? `<a href="${client.url}">` : ''}
            <img src="${client.image}" alt="${client.name}" class="${clientStyles.logo}" />
          ${client.url ? '</a>' : ''}
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Renders manifesto section
 */
function renderManifestoSection(manifesto: any, styles: any, typography: any): string {
  return `
    <div class="mt-8 px-6 text-center">
      <blockquote class="text-2xl ${typography.heading} ${styles.text} italic">
        "${manifesto.text}"
      </blockquote>
      ${manifesto.author ? `
        <cite class="${typography.body} ${styles.muted} mt-2 block">— ${manifesto.author}</cite>
      ` : ''}
    </div>
  `;
}

/**
 * Renders team section
 */
function renderTeamSection(team: any, styles: any, typography: any): string {
  return `
    <div class="mt-12 px-6">
      ${team.title ? `<h3 class="text-center ${typography.heading} ${styles.text} mb-6">${team.title}</h3>` : ''}
      <div class="grid grid-cols-4 gap-6">
        ${team.members.map((member: any) => `
          <div class="text-center">
            ${member.avatar ? `
              <img src="${member.avatar}" alt="${member.name}" class="w-20 h-20 rounded-full mx-auto mb-3" />
            ` : `
              <div class="w-20 h-20 rounded-full bg-gray-200 mx-auto mb-3"></div>
            `}
            <h4 class="${typography.heading} ${styles.text}">${member.name}</h4>
            <p class="${typography.body} ${styles.muted}">${member.role}</p>
            ${member.social && member.social.length > 0 ? `
              <div class="flex items-center justify-center space-x-2 mt-2">
                ${member.social.map((link: any) => `
                  <a href="${link.url}" class="${styles.muted} hover:${styles.accent}">
                    ${renderSocialIcon(link.platform, 'w-4 h-4')}
                  </a>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Renders background effect
 */
function renderBackgroundEffect(effect: any, backgroundEffects: any): string {
  const config = backgroundEffects[effect.type || 'gradient'];
  return `
    <div class="${config.class}">
      ${effect.content || config.content}
    </div>
  `;
}

/**
 * Renders sound effects script
 */
function renderSoundEffects(soundEffects: any): string {
  return `
    <script>
      const hoverSound = new Audio('${soundEffects.hover || '/sounds/hover.mp3'}');
      const clickSound = new Audio('${soundEffects.click || '/sounds/click.mp3'}');
      
      document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', () => hoverSound.play());
        el.addEventListener('click', () => clickSound.play());
      });
    </script>
  `;
}

/**
 * Renders mobile menu button
 */
function renderMobileMenuButton(layout: any, styles: any): string {
  return `
    <button class="${layout.mobile} ${styles.text}" data-mobile-menu-toggle>
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </button>
  `;
}

/**
 * Renders mobile menu
 */
function renderMobileMenu(config: any): string {
  const { mobileStyles, navigation, services, contact, social, styles, typography } = config;
  
  return `
    <div class="${mobileStyles.container}" data-mobile-menu>
      <div class="${mobileStyles.overlay}"></div>
      <div class="${mobileStyles.content}">
        <button class="absolute top-6 right-6 ${styles.text}" data-mobile-menu-close>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        
        <nav class="space-y-4">
          ${navigation.map((item: any) => `
            <a href="${item.url}" class="block text-2xl ${styles.text} hover:${styles.accent}">
              ${item.label}
            </a>
          `).join('')}
        </nav>
        
        ${services.length > 0 ? `
          <div class="mt-8 pt-8 border-t ${styles.border}">
            <h3 class="${typography.heading} ${styles.text} mb-4">Services</h3>
            <div class="space-y-2">
              ${services.map((service: any) => `
                <div class="${styles.muted}">${service.name}</div>
              `).join('')}
            </div>
          </div>
        ` : ''}
        
        ${contact?.enabled ? `
          <div class="mt-8 pt-8 border-t ${styles.border}">
            ${contact.email ? `<p class="${styles.text}">${contact.email}</p>` : ''}
            ${contact.phone ? `<p class="${styles.text}">${contact.phone}</p>` : ''}
            ${contact.address ? `<p class="${styles.muted} text-sm mt-2">${contact.address}</p>` : ''}
          </div>
        ` : ''}
        
        ${social.length > 0 ? `
          <div class="flex items-center space-x-4 mt-8">
            ${social.map((link: any) => `
              <a href="${link.url}" class="${styles.text} hover:${styles.accent}">
                ${link.icon || renderSocialIcon(link.platform)}
              </a>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Renders social media icon
 */
function renderSocialIcon(platform: string, sizeClass: string = 'w-5 h-5'): string {
  const icons: Record<string, string> = {
    behance: `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/></svg>`,
    dribbble: `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 24c-6.627 0-12-5.373-12-12s5.373-12 12-12 12 5.373 12 12-5.373 12-12 12zm10.219-12c-.064-3.431-1.849-6.536-4.653-8.464-.305.371-.654.785-1.043 1.234-1.143 1.318-2.606 2.773-4.286 4.113-.219-.466-.437-.932-.652-1.397 2.092-1.165 3.969-2.559 5.393-4.13-1.527-.851-3.278-1.356-5.141-1.356-1.855 0-3.595.497-5.113 1.336 1.444 1.585 3.336 2.999 5.453 4.171-.219.473-.442.948-.668 1.425-1.693-1.344-3.163-2.809-4.312-4.135-.396-.457-.752-.88-1.064-1.258-2.818 1.925-4.61 5.043-4.674 8.485.237-.011.484-.017.74-.017 1.775 0 3.898.264 6.064.74.234.517.475 1.035.722 1.554-2.356-.541-4.603-.844-6.455-.844-.107 0-.212.002-.316.005.349 3.321 2.104 6.311 4.804 8.201.306-.608.651-1.256 1.031-1.933 1.03-1.835 2.329-3.808 3.81-5.676.223.473.451.947.684 1.421-1.578 1.933-2.885 3.993-3.942 5.879-.359.641-.685 1.255-.975 1.835 1.483.772 3.168 1.213 4.953 1.213 1.793 0 3.486-.447 4.975-1.227-.288-.574-.611-1.183-.966-1.819-1.043-1.868-2.347-3.916-3.915-5.837.238-.481.471-.961.699-1.44 1.468 1.856 2.762 3.825 3.784 5.649.375.671.717 1.313 1.021 1.917 2.678-1.896 4.423-4.861 4.772-8.161-1.883 0-4.154.306-6.541.856.242-.515.48-1.029.712-1.541 2.139-.468 4.243-.727 5.999-.727.251 0 .493.005.725.016z"/></svg>`,
    instagram: `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/></svg>`,
    linkedin: `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`,
    twitter: `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>`,
    github: `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
    vimeo: `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.977 6.416c-.105 2.338-1.739 5.543-4.894 9.609-3.268 4.247-6.026 6.374-8.29 6.374-1.409 0-2.578-1.294-3.553-3.881l-1.971-7.196c-.731-2.589-1.521-3.881-2.361-3.881-.183 0-.823.384-1.922 1.142l-1.145-1.466c1.206-.998 2.389-2.041 3.551-3.121 1.613-1.382 2.816-2.108 3.619-2.175 1.892-.182 3.054 1.107 3.49 3.871.466 2.991.786 4.855.967 5.585.536 2.415 1.128 3.631 1.768 3.631.498 0 1.25-.786 2.249-2.36 1.002-1.579 1.538-2.774 1.614-3.589.145-1.342-.384-2.011-1.614-2.011-.576 0-1.167.13-1.777.387 1.186-3.868 3.431-5.748 6.761-5.637 2.464.074 3.628 1.664 3.493 4.764l-.015.078z"/></svg>`,
    default: `<svg class="${sizeClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>`
  };
  
  return icons[platform.toLowerCase()] || icons.default;
}