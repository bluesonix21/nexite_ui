/**
 * @fileoverview Team component template
 * HTML generation functions for team and company sections
 */

import { TeamProps } from './types';
import { layoutVariants, styleVariants, themeVariants, spacingVariants, gridConfigurations } from './variants';

/**
 * Generate Lucide icon SVG
 */
function generateIcon(name: string, className: string = 'w-6 h-6'): string {
  const icons: Record<string, string> = {
    'user': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`,
    'users': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
    'building': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
    'heart': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`,
    'target': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
    'star': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>`,
    'award': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>`,
    'mail': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    'phone': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`,
    'linkedin': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    'twitter': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>`,
    'github': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
    'globe': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>`,
    'external-link': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`,
    'map-pin': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
    'calendar': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
    'briefcase': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0v6a2 2 0 002 2h2a2 2 0 002-2V6a2 2 0 00-2-2h-2zm-8 0a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V8a2 2 0 00-2-2H8z"/></svg>`,
    'lightbulb': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`,
    'trending-up': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`
  };
  return icons[name] || icons['user'];
}

/**
 * Generate team member card
 */
function generateTeamMember(member: any, variant: string, styleConfig: any, props: TeamProps): string {
  const isListLayout = variant === 'list';
  const isMinimal = variant === 'minimal' || variant === 'compact';
  const isDetailed = variant === 'detailed';
  
  const photoSize = variant === 'compact' ? 'w-12 h-12' : 
                   variant === 'detailed' ? 'w-32 h-32' : 
                   isMinimal ? 'w-16 h-16' : 'w-24 h-24';
  
  const photo = member.photo ? `
    <div class="flex-shrink-0 ${isListLayout ? '' : 'mx-auto mb-4'}">
      <img 
        src="${member.photo}" 
        alt="${member.name}"
        class="${photoSize} ${styleConfig.photo} object-cover"
        loading="lazy"
      />
    </div>
  ` : `
    <div class="flex-shrink-0 ${isListLayout ? '' : 'mx-auto mb-4'}">
      <div class="${photoSize} ${styleConfig.photo} bg-muted flex items-center justify-center">
        ${generateIcon('user', 'w-8 h-8 text-muted-foreground')}
      </div>
    </div>
  `;
  
  const nameElement = `<h3 class="${styleConfig.name} ${variant === 'compact' ? 'text-sm' : isDetailed ? 'text-2xl' : 'text-xl'} font-semibold">${member.name}</h3>`;
  
  const titleElement = member.title ? `<p class="${styleConfig.title} ${variant === 'compact' ? 'text-xs' : 'text-sm'}">${member.title}</p>` : '';
  
  const departmentElement = member.department && !isMinimal ? `<p class="text-xs text-muted-foreground">${member.department}</p>` : '';
  
  const locationElement = member.location && isDetailed ? `
    <div class="flex items-center text-sm text-muted-foreground">
      ${generateIcon('map-pin', 'w-4 h-4 mr-1')}
      ${member.location}
    </div>
  ` : '';
  
  const tenureElement = member.tenure && isDetailed ? `
    <div class="flex items-center text-sm text-muted-foreground">
      ${generateIcon('calendar', 'w-4 h-4 mr-1')}
      ${member.tenure} years with company
    </div>
  ` : '';
  
  const bioElement = member.bio && !isMinimal && props.showBio !== false ? `
    <p class="${styleConfig.bio} leading-relaxed ${variant === 'compact' ? 'text-xs' : 'text-sm'}">${member.bio}</p>
  ` : '';
  
  const expertiseElement = member.expertise && member.expertise.length > 0 && props.showExpertise !== false ? `
    <div class="flex flex-wrap gap-2 ${variant === 'compact' ? 'mt-2' : 'mt-4'}">
      ${member.expertise.slice(0, isMinimal ? 2 : isDetailed ? 8 : 4).map((skill: string) => `
        <span class="${styleConfig.expertise} ${variant === 'compact' ? 'text-xs px-2 py-1' : 'text-xs px-3 py-1'} rounded-full">${skill}</span>
      `).join('')}
    </div>
  ` : '';
  
  const contactLinks = member.contact && props.showMemberContact !== false ? `
    <div class="flex items-center justify-center space-x-3 ${variant === 'compact' ? 'mt-2' : 'mt-4'}">
      ${member.contact.email ? `
        <a href="mailto:${member.contact.email}" class="${styleConfig.contact}" aria-label="Email ${member.name}">
          ${generateIcon('mail', 'w-4 h-4')}
        </a>
      ` : ''}
      ${member.contact.phone ? `
        <a href="tel:${member.contact.phone}" class="${styleConfig.contact}" aria-label="Call ${member.name}">
          ${generateIcon('phone', 'w-4 h-4')}
        </a>
      ` : ''}
      ${member.contact.linkedin ? `
        <a href="${member.contact.linkedin}" target="_blank" rel="noopener noreferrer" class="${styleConfig.contact}" aria-label="${member.name} on LinkedIn">
          ${generateIcon('linkedin', 'w-4 h-4')}
        </a>
      ` : ''}
      ${member.contact.twitter ? `
        <a href="${member.contact.twitter}" target="_blank" rel="noopener noreferrer" class="${styleConfig.contact}" aria-label="${member.name} on Twitter">
          ${generateIcon('twitter', 'w-4 h-4')}
        </a>
      ` : ''}
      ${member.contact.github ? `
        <a href="${member.contact.github}" target="_blank" rel="noopener noreferrer" class="${styleConfig.contact}" aria-label="${member.name} on GitHub">
          ${generateIcon('github', 'w-4 h-4')}
        </a>
      ` : ''}
    </div>
  ` : '';
  
  if (isListLayout) {
    return `
      <div class="${styleConfig.member}" data-member-id="${member.id}">
        ${photo}
        <div class="flex-1 space-y-3">
          <div>
            ${nameElement}
            ${titleElement}
            ${departmentElement}
            ${locationElement}
            ${tenureElement}
          </div>
          ${bioElement}
          ${expertiseElement}
          ${contactLinks}
        </div>
      </div>
    `;
  }
  
  return `
    <div class="${styleConfig.member}" data-member-id="${member.id}">
      ${photo}
      <div class="space-y-${variant === 'compact' ? '1' : '3'}">
        ${nameElement}
        ${titleElement}
        ${departmentElement}
        ${locationElement}
        ${tenureElement}
        ${bioElement}
        ${expertiseElement}
        ${contactLinks}
      </div>
    </div>
  `;
}

/**
 * Generate company values section
 */
function generateCompanyValues(values: any[], styleConfig: any): string {
  if (!values || values.length === 0) return '';
  
  return `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      ${values.map(value => `
        <div class="text-center space-y-4 p-6 bg-card rounded-xl border border-border">
          ${value.icon ? `
            <div class="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center">
              ${generateIcon(value.icon, 'w-6 h-6 text-primary')}
            </div>
          ` : ''}
          <h3 class="text-xl font-semibold text-foreground">${value.title}</h3>
          <p class="text-muted-foreground leading-relaxed">${value.description}</p>
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Generate company statistics
 */
function generateCompanyStats(stats: any[]): string {
  if (!stats || stats.length === 0) return '';
  
  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      ${stats.map(stat => `
        <div class="text-center space-y-2">
          ${stat.icon ? `
            <div class="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-4">
              ${generateIcon(stat.icon, 'w-6 h-6 text-primary')}
            </div>
          ` : ''}
          <div class="text-3xl font-bold text-foreground">${stat.value}</div>
          <div class="text-sm font-medium text-primary">${stat.label}</div>
          ${stat.description ? `<div class="text-xs text-muted-foreground">${stat.description}</div>` : ''}
          ${stat.trend ? `
            <div class="flex items-center justify-center text-xs ${stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-gray-600'}">
              ${stat.trend === 'up' ? generateIcon('trending-up', 'w-3 h-3 mr-1') : ''}
              ${stat.trend === 'up' ? 'Growing' : stat.trend === 'down' ? 'Declining' : 'Stable'}
            </div>
          ` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Generate company awards
 */
function generateCompanyAwards(awards: any[]): string {
  if (!awards || awards.length === 0) return '';
  
  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      ${awards.map(award => `
        <div class="bg-card rounded-xl border border-border p-6 text-center space-y-4 hover:shadow-lg transition-shadow">
          ${award.image ? `
            <img src="${award.image}" alt="${award.title}" class="w-16 h-16 mx-auto object-contain">
          ` : `
            <div class="w-16 h-16 mx-auto bg-yellow-100 rounded-xl flex items-center justify-center">
              ${generateIcon('award', 'w-8 h-8 text-yellow-600')}
            </div>
          `}
          <div>
            <h3 class="font-semibold text-foreground">${award.title}</h3>
            <p class="text-sm text-muted-foreground">${award.organization}</p>
            <p class="text-xs text-muted-foreground">${award.year}</p>
          </div>
          ${award.description ? `<p class="text-sm text-muted-foreground leading-relaxed">${award.description}</p>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Generate company milestones
 */
function generateCompanyMilestones(milestones: any[]): string {
  if (!milestones || milestones.length === 0) return '';
  
  return `
    <div class="space-y-8">
      ${milestones.map((milestone, index) => `
        <div class="flex items-start space-x-6">
          <div class="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
            ${String(milestone.year).slice(-2)}
          </div>
          <div class="flex-1 space-y-2">
            <h3 class="text-xl font-semibold text-foreground">${milestone.title}</h3>
            <p class="text-muted-foreground leading-relaxed">${milestone.description}</p>
            ${milestone.image ? `
              <img src="${milestone.image}" alt="${milestone.title}" class="w-full max-w-md rounded-lg border border-border">
            ` : ''}
          </div>
        </div>
        ${index < milestones.length - 1 ? '<div class="border-l-2 border-border ml-6 h-8"></div>' : ''}
      `).join('')}
    </div>
  `;
}

/**
 * Generate company offices
 */
function generateCompanyOffices(offices: any[]): string {
  if (!offices || offices.length === 0) return '';
  
  return `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      ${offices.map(office => `
        <div class="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
          ${office.image ? `
            <img src="${office.image}" alt="${office.name}" class="w-full h-48 object-cover">
          ` : ''}
          <div class="p-6 space-y-3">
            <h3 class="text-xl font-semibold text-foreground">${office.name}</h3>
            <p class="text-sm text-muted-foreground">${office.address}</p>
            ${office.employees ? `
              <div class="flex items-center text-sm text-muted-foreground">
                ${generateIcon('users', 'w-4 h-4 mr-2')}
                ${office.employees} employees
              </div>
            ` : ''}
            ${office.description ? `<p class="text-sm text-muted-foreground leading-relaxed">${office.description}</p>` : ''}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Main template function
 */
export function teamTemplate(props: TeamProps): string {
  const variant = props.variant || 'grid';
  const style = props.style || 'modern';
  const theme = props.theme || 'light';
  const spacing = props.spacing?.section || 'normal';
  
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const themeConfig = themeVariants[theme];
  const spacingConfig = spacingVariants[spacing];
  
  const containerClasses = `${layoutConfig.container} ${styleConfig.container} ${themeConfig.container} ${props.containerClassName || ''}`;
  
  // Company information section
  const companySection = props.company && props.showCompanyInfo !== false ? `
    <div class="${layoutConfig.company} ${styleConfig.company}">
      ${props.title ? `<h2 class="text-4xl font-bold text-center ${themeConfig.text} mb-4">${props.title}</h2>` : ''}
      ${props.subtitle ? `<p class="text-xl text-center ${themeConfig.accent} font-medium mb-6">${props.subtitle}</p>` : ''}
      ${props.description ? `<p class="text-lg text-center ${themeConfig.text} max-w-3xl mx-auto mb-8">${props.description}</p>` : ''}
      
      ${props.company.mission ? `
        <div class="text-center space-y-4 mb-12">
          <h3 class="text-2xl font-bold ${themeConfig.text}">Our Mission</h3>
          <p class="text-lg ${themeConfig.text} max-w-4xl mx-auto leading-relaxed">${props.company.mission}</p>
        </div>
      ` : ''}
      
      ${props.company.vision ? `
        <div class="text-center space-y-4 mb-12">
          <h3 class="text-2xl font-bold ${themeConfig.text}">Our Vision</h3>
          <p class="text-lg ${themeConfig.text} max-w-4xl mx-auto leading-relaxed">${props.company.vision}</p>
        </div>
      ` : ''}
      
      ${props.company.values && props.showValues !== false ? `
        <div class="space-y-8 mb-16">
          <h3 class="text-3xl font-bold text-center ${themeConfig.text}">Our Values</h3>
          ${generateCompanyValues(props.company.values, styleConfig)}
        </div>
      ` : ''}
      
      ${props.company.stats && props.showStats !== false ? `
        <div class="space-y-8 mb-16">
          <h3 class="text-3xl font-bold text-center ${themeConfig.text}">By the Numbers</h3>
          ${generateCompanyStats(props.company.stats)}
        </div>
      ` : ''}
      
      ${props.company.awards && props.showAwards !== false ? `
        <div class="space-y-8 mb-16">
          <h3 class="text-3xl font-bold text-center ${themeConfig.text}">Awards & Recognition</h3>
          ${generateCompanyAwards(props.company.awards)}
        </div>
      ` : ''}
      
      ${props.company.milestones && props.showMilestones !== false ? `
        <div class="space-y-8 mb-16">
          <h3 class="text-3xl font-bold text-center ${themeConfig.text}">Our Journey</h3>
          <div class="max-w-4xl mx-auto">
            ${generateCompanyMilestones(props.company.milestones)}
          </div>
        </div>
      ` : ''}
      
      ${props.company.offices ? `
        <div class="space-y-8">
          <h3 class="text-3xl font-bold text-center ${themeConfig.text}">Our Offices</h3>
          ${generateCompanyOffices(props.company.offices)}
        </div>
      ` : ''}
    </div>
  ` : '';
  
  // Team sections
  const teamSections = props.sections && props.showTeam !== false ? 
    props.sections.map(section => `
      <div class="space-y-8">
        <div class="text-center space-y-4">
          <h3 class="text-3xl font-bold ${themeConfig.text}">${section.title}</h3>
          ${section.description ? `<p class="text-lg ${themeConfig.text} max-w-3xl mx-auto">${section.description}</p>` : ''}
        </div>
        <div class="${layoutConfig.grid}">
          ${section.members.map(member => generateTeamMember(member, variant, styleConfig, props)).join('')}
        </div>
      </div>
    `).join('') : '';
  
  // All team members (if no sections)
  const allMembers = props.members && !props.sections && props.showTeam !== false ? `
    <div class="space-y-8">
      ${!props.company || props.showCompanyInfo === false ? `
        <div class="text-center space-y-4">
          ${props.title ? `<h2 class="text-4xl font-bold ${themeConfig.text}">${props.title}</h2>` : ''}
          ${props.subtitle ? `<p class="text-xl ${themeConfig.accent} font-medium">${props.subtitle}</p>` : ''}
          ${props.description ? `<p class="text-lg ${themeConfig.text} max-w-3xl mx-auto">${props.description}</p>` : ''}
        </div>
      ` : ''}
      <div class="${layoutConfig.grid}">
        ${props.members.slice(0, props.initialMemberCount || props.members.length).map(member => 
          generateTeamMember(member, variant, styleConfig, props)
        ).join('')}
      </div>
      ${props.enableLoadMore && props.members.length > (props.initialMemberCount || 12) ? `
        <div class="text-center">
          <button class="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Load More Team Members
          </button>
        </div>
      ` : ''}
    </div>
  ` : '';
  
  // Analytics tracking
  const analyticsScript = props.analytics ? `
    <script>
      document.addEventListener('DOMContentLoaded', function() {
        ${props.analytics.trackMemberClick ? `
          document.querySelectorAll('[data-member-id]').forEach(function(member) {
            member.addEventListener('click', function() {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'team_member_click', {
                  member_id: this.dataset.memberId
                });
              }
            });
          });
        ` : ''}
        
        ${props.analytics.trackSocialClick ? `
          document.querySelectorAll('a[href*="linkedin"], a[href*="twitter"], a[href*="github"]').forEach(function(link) {
            link.addEventListener('click', function() {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'social_link_click', {
                  platform: this.href.includes('linkedin') ? 'linkedin' : 
                           this.href.includes('twitter') ? 'twitter' : 
                           this.href.includes('github') ? 'github' : 'other',
                  url: this.href
                });
              }
            });
          });
        ` : ''}
      });
    </script>
  ` : '';
  
  // Structured data for SEO
  const structuredData = props.seo?.structuredData ? `
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "${props.company?.name || 'Our Company'}",
      ${props.company?.description ? `"description": "${props.company.description}",` : ''}
      ${props.company?.website ? `"url": "${props.company.website}",` : ''}
      ${props.company?.founded ? `"foundingDate": "${props.company.founded}",` : ''}
      "employee": [
        ${props.members ? props.members.map(member => `
          {
            "@type": "Person",
            "name": "${member.name}",
            "jobTitle": "${member.title || ''}",
            ${member.bio ? `"description": "${member.bio}",` : ''}
            ${member.contact?.email ? `"email": "${member.contact.email}",` : ''}
            "worksFor": {
              "@type": "Organization",
              "name": "${props.company?.name || 'Our Company'}"
            }
          }
        `).join(',') : ''}
      ]
    }
    </script>
  ` : '';
  
  return `
    <section 
      class="${containerClasses}" 
      ${props.sectionId ? `id="${props.sectionId}"` : ''}
      ${props.ariaLabel ? `aria-label="${props.ariaLabel}"` : ''}
      ${props.ariaDescribedBy ? `aria-describedby="${props.ariaDescribedBy}"` : ''}
    >
      <div class="${layoutConfig.layout}">
        ${companySection}
        ${teamSections}
        ${allMembers}
      </div>
      ${analyticsScript}
      ${structuredData}
    </section>
  `;
}