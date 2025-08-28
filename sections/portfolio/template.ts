/**
 * @fileoverview Portfolio component template
 * HTML generation functions for portfolio and gallery sections
 */

import { PortfolioProps } from './types';
import { layoutVariants, styleVariants, themeVariants, spacingVariants, gridConfigurations } from './variants';

/**
 * Generate Lucide icon SVG
 */
function generateIcon(name: string, className: string = 'w-6 h-6'): string {
  const icons: Record<string, string> = {
    'external-link': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`,
    'eye': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>`,
    'heart': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`,
    'star': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>`,
    'play': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1M12 2l3.464 2L20 4l-1.5 3.464L21 12l-2.036 4.464L20 20l-4.464 1.5L12 22l-3.464-2.036L4 20l1.5-3.464L3 12l2.036-4.464L4 4l4.464-1.5L12 2z"/></svg>`,
    'code': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`,
    'github': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
    'link': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>`,
    'calendar': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
    'tag': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>`,
    'user': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`,
    'users': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
    'clock': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    'award': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>`,
    'building': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
    'trending-up': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`,
    'x': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    'chevron-left': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>`,
    'chevron-right': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`,
    'maximize': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>`,
    'filter': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"/></svg>`,
    'search': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`
  };
  return icons[name] || icons['external-link'];
}

/**
 * Generate category filters
 */
function generateCategoryFilters(categories: any[], activeCategory: string = 'all'): string {
  if (!categories || categories.length === 0) return '';
  
  const allButton = `
    <button 
      class="portfolio-filter px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
        activeCategory === 'all' ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
      }" 
      data-filter="all"
    >
      All Projects
    </button>
  `;
  
  const categoryButtons = categories.map(category => `
    <button 
      class="portfolio-filter px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
        activeCategory === category.id ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
      }" 
      data-filter="${category.id}"
    >
      ${category.icon ? generateIcon(category.icon, 'w-4 h-4 mr-2') : ''}
      ${category.name}
      ${category.count ? `<span class="ml-2 text-xs opacity-70">(${category.count})</span>` : ''}
    </button>
  `).join('');
  
  return allButton + categoryButtons;
}

/**
 * Generate project metrics
 */
function generateProjectMetrics(metrics: any[]): string {
  if (!metrics || metrics.length === 0) return '';
  
  return `
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      ${metrics.map(metric => `
        <div class="text-center space-y-2">
          ${metric.icon ? `
            <div class="w-8 h-8 mx-auto bg-primary/10 rounded-lg flex items-center justify-center">
              ${generateIcon(metric.icon, 'w-4 h-4 text-primary')}
            </div>
          ` : ''}
          <div class="text-2xl font-bold text-foreground">${metric.value}</div>
          <div class="text-sm text-muted-foreground">${metric.label}</div>
          ${metric.description ? `<div class="text-xs text-muted-foreground">${metric.description}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Generate team members for project
 */
function generateProjectTeam(team: any[]): string {
  if (!team || team.length === 0) return '';
  
  return `
    <div class="space-y-4">
      <h4 class="text-lg font-semibold text-foreground">Project Team</h4>
      <div class="flex flex-wrap gap-4">
        ${team.map(member => `
          <div class="flex items-center space-x-3 bg-muted/50 rounded-lg p-3">
            ${member.photo ? `
              <img src="${member.photo}" alt="${member.name}" class="w-10 h-10 rounded-full object-cover">
            ` : `
              <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                ${generateIcon('user', 'w-5 h-5 text-primary')}
              </div>
            `}
            <div>
              <div class="font-medium text-foreground">${member.name}</div>
              <div class="text-sm text-muted-foreground">${member.role}</div>
            </div>
            ${member.linkedin ? `
              <a href="${member.linkedin}" target="_blank" rel="noopener noreferrer" class="text-muted-foreground hover:text-primary transition-colors">
                ${generateIcon('external-link', 'w-4 h-4')}
              </a>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Generate project testimonial
 */
function generateProjectTestimonial(testimonial: any): string {
  if (!testimonial) return '';
  
  return `
    <div class="bg-muted/30 rounded-xl p-6 space-y-4">
      <div class="text-lg italic text-foreground leading-relaxed">"${testimonial.quote}"</div>
      <div class="flex items-center space-x-4">
        ${testimonial.photo ? `
          <img src="${testimonial.photo}" alt="${testimonial.author}" class="w-12 h-12 rounded-full object-cover">
        ` : `
          <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            ${generateIcon('user', 'w-6 h-6 text-primary')}
          </div>
        `}
        <div>
          <div class="font-semibold text-foreground">${testimonial.author}</div>
          <div class="text-sm text-muted-foreground">${testimonial.title}${testimonial.company ? ` at ${testimonial.company}` : ''}</div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Generate portfolio project card
 */
function generateProjectCard(project: any, variant: string, styleConfig: any, props: PortfolioProps): string {
  const isListLayout = variant === 'list';
  const isFeaturedLayout = variant === 'featured';
  const isMinimal = variant === 'minimal';
  const isShowcase = variant === 'showcase';
  
  const mainImage = project.images && project.images.length > 0 ? project.images[0] : null;
  const imageUrl = project.thumbnail || (mainImage ? mainImage.src : '');
  const imageAlt = mainImage ? mainImage.alt : project.title;
  
  const imageElement = imageUrl ? `
    <div class="relative overflow-hidden ${isListLayout ? 'w-64 h-48 flex-shrink-0' : isMinimal ? '' : 'aspect-video'} ${isShowcase ? 'max-w-3xl mx-auto' : ''}">
      <img 
        src="${imageUrl}" 
        alt="${imageAlt}"
        class="${styleConfig.image} ${props.lazyLoad ? 'loading-lazy' : ''}"
        ${props.lazyLoad ? 'loading="lazy"' : ''}
      />
      <div class="${styleConfig.overlay}">
        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div class="flex space-x-3">
            ${project.url ? `
              <a href="${project.url}" target="_blank" rel="noopener noreferrer" 
                 class="w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-900 transition-colors"
                 aria-label="View project">
                ${generateIcon('external-link', 'w-5 h-5')}
              </a>
            ` : ''}
            ${props.enableLightbox && project.images && project.images.length > 0 ? `
              <button class="w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-900 transition-colors lightbox-trigger"
                      data-project-id="${project.id}"
                      aria-label="View gallery">
                ${generateIcon('eye', 'w-5 h-5')}
              </button>
            ` : ''}
            ${project.demoUrl ? `
              <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" 
                 class="w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-900 transition-colors"
                 aria-label="View demo">
                ${generateIcon('play', 'w-5 h-5')}
              </a>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  ` : '';
  
  const categoryElement = project.category && props.showCategories !== false ? `
    <span class="${styleConfig.category}">${project.category}</span>
  ` : '';
  
  const titleElement = `<h3 class="${styleConfig.title} ${isShowcase ? 'text-3xl' : isMinimal ? 'text-lg' : 'text-xl'} font-semibold">${project.title}</h3>`;
  
  const subtitleElement = project.subtitle && !isMinimal ? `
    <p class="text-muted-foreground font-medium">${project.subtitle}</p>
  ` : '';
  
  const descriptionElement = project.description && props.showProjectDetails !== false ? `
    <p class="${styleConfig.description} ${isShowcase ? 'text-lg max-w-2xl mx-auto' : ''}">${project.description}</p>
  ` : '';
  
  const clientElement = project.client && props.showClientInfo !== false ? `
    <div class="flex items-center space-x-3 text-sm text-muted-foreground">
      ${project.client.logo ? `
        <img src="${project.client.logo}" alt="${project.client.name}" class="w-6 h-6 object-contain">
      ` : `
        ${generateIcon('building', 'w-4 h-4')}
      `}
      <span>Client: ${project.client.name}</span>
    </div>
  ` : '';
  
  const technologiesElement = project.technologies && project.technologies.length > 0 && props.showTechnologies !== false ? `
    <div class="flex flex-wrap gap-2">
      ${project.technologies.slice(0, isMinimal ? 3 : 6).map((tech: string) => `
        <span class="${styleConfig.tags}">${tech}</span>
      `).join('')}
    </div>
  ` : '';
  
  const tagsElement = project.tags && project.tags.length > 0 && !isMinimal ? `
    <div class="flex flex-wrap gap-2">
      ${project.tags.slice(0, 5).map((tag: string) => `
        <span class="${styleConfig.tags}">
          ${generateIcon('tag', 'w-3 h-3 mr-1')}
          ${tag}
        </span>
      `).join('')}
    </div>
  ` : '';
  
  const timelineElement = project.timeline && !isMinimal ? `
    <div class="flex items-center space-x-4 text-sm text-muted-foreground">
      ${generateIcon('calendar', 'w-4 h-4')}
      <span>${project.timeline.duration || 'Ongoing'}</span>
      ${project.timeline.status ? `
        <span class="px-2 py-1 rounded-full text-xs bg-primary/10 text-primary capitalize">${project.timeline.status}</span>
      ` : ''}
    </div>
  ` : '';
  
  const metricsElement = project.metrics && props.showMetrics !== false && !isMinimal ? generateProjectMetrics(project.metrics) : '';
  
  const testimonialElement = project.testimonial && props.showTestimonials !== false && !isMinimal ? 
    generateProjectTestimonial(project.testimonial) : '';
  
  const teamElement = project.team && props.showTeam !== false && !isMinimal ? 
    generateProjectTeam(project.team) : '';
  
  const featuresElement = project.features && project.features.length > 0 && !isMinimal ? `
    <div class="space-y-2">
      <h4 class="font-semibold text-foreground">Key Features</h4>
      <ul class="space-y-1">
        ${project.features.slice(0, 5).map((feature: string) => `
          <li class="flex items-center space-x-2 text-sm text-muted-foreground">
            <div class="w-1.5 h-1.5 bg-primary rounded-full"></div>
            <span>${feature}</span>
          </li>
        `).join('')}
      </ul>
    </div>
  ` : '';
  
  const awardsElement = project.awards && project.awards.length > 0 && !isMinimal ? `
    <div class="space-y-2">
      <h4 class="font-semibold text-foreground">Awards</h4>
      <div class="space-y-2">
        ${project.awards.map((award: any) => `
          <div class="flex items-center space-x-2 text-sm">
            ${generateIcon('award', 'w-4 h-4 text-yellow-500')}
            <span class="text-foreground">${award.title}</span>
            <span class="text-muted-foreground">• ${award.year}</span>
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';
  
  const actionButtons = !isMinimal ? `
    <div class="flex space-x-3 pt-4">
      ${project.url ? `
        <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="${styleConfig.button}">
          ${generateIcon('external-link', 'w-4 h-4 mr-2')}
          View Project
        </a>
      ` : ''}
      ${project.sourceUrl ? `
        <a href="${project.sourceUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-4 py-2 border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-border transition-colors">
          ${generateIcon('github', 'w-4 h-4 mr-2')}
          Source Code
        </a>
      ` : ''}
      ${project.caseStudyUrl ? `
        <a href="${project.caseStudyUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-4 py-2 border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-border transition-colors">
          ${generateIcon('external-link', 'w-4 h-4 mr-2')}
          Case Study
        </a>
      ` : ''}
    </div>
  ` : '';
  
  if (isListLayout) {
    return `
      <div class="${styleConfig.item}" data-project-id="${project.id}" data-category="${project.category || 'all'}">
        ${imageElement}
        <div class="flex-1 space-y-4">
          <div class="space-y-2">
            ${categoryElement}
            ${titleElement}
            ${subtitleElement}
            ${descriptionElement}
          </div>
          ${clientElement}
          ${timelineElement}
          ${technologiesElement}
          ${tagsElement}
          ${actionButtons}
        </div>
      </div>
    `;
  }
  
  if (isShowcase) {
    return `
      <div class="${styleConfig.item}" data-project-id="${project.id}" data-category="${project.category || 'all'}">
        ${imageElement}
        <div class="space-y-6">
          <div class="space-y-4">
            ${categoryElement}
            ${titleElement}
            ${subtitleElement}
            ${descriptionElement}
          </div>
          ${clientElement}
          ${technologiesElement}
          ${metricsElement}
          ${testimonialElement}
          ${teamElement}
          ${featuresElement}
          ${awardsElement}
          ${actionButtons}
        </div>
      </div>
    `;
  }
  
  return `
    <div class="${styleConfig.item}" data-project-id="${project.id}" data-category="${project.category || 'all'}">
      ${imageElement}
      <div class="p-6 space-y-4">
        <div class="space-y-2">
          ${categoryElement}
          ${titleElement}
          ${subtitleElement}
          ${!isMinimal ? descriptionElement : ''}
        </div>
        ${!isMinimal ? clientElement : ''}
        ${!isMinimal ? timelineElement : ''}
        ${technologiesElement}
        ${!isMinimal ? tagsElement : ''}
        ${!isMinimal ? actionButtons : ''}
      </div>
    </div>
  `;
}

/**
 * Generate gallery image
 */
function generateGalleryImage(image: any, styleConfig: any, props: PortfolioProps): string {
  return `
    <div class="${styleConfig.item} gallery-item" data-image-id="${image.id}" data-category="${image.category || 'all'}">
      <img 
        src="${image.thumbnail || image.src}" 
        alt="${image.alt}"
        class="${styleConfig.image} cursor-pointer"
        ${props.lazyLoad ? 'loading="lazy"' : ''}
        data-lightbox-src="${image.src}"
        data-lightbox-caption="${image.caption || image.title || ''}"
      />
      ${image.title || image.caption ? `
        <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          ${image.title ? `<h3 class="text-white font-semibold">${image.title}</h3>` : ''}
          ${image.caption ? `<p class="text-white/80 text-sm">${image.caption}</p>` : ''}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate lightbox modal
 */
function generateLightboxModal(): string {
  return `
    <div id="portfolio-lightbox" class="fixed inset-0 bg-black/90 z-50 hidden items-center justify-center p-4">
      <div class="relative max-w-7xl max-h-full w-full">
        <button id="lightbox-close" class="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors z-10">
          ${generateIcon('x', 'w-6 h-6')}
        </button>
        
        <button id="lightbox-prev" class="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors">
          ${generateIcon('chevron-left', 'w-6 h-6')}
        </button>
        
        <button id="lightbox-next" class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors">
          ${generateIcon('chevron-right', 'w-6 h-6')}
        </button>
        
        <button id="lightbox-fullscreen" class="absolute top-4 right-20 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors">
          ${generateIcon('maximize', 'w-6 h-6')}
        </button>
        
        <div id="lightbox-content" class="text-center">
          <img id="lightbox-image" src="" alt="" class="w-full h-auto max-h-[90vh] object-contain rounded-lg">
          <div id="lightbox-info" class="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-4 text-white">
            <h3 id="lightbox-title" class="font-semibold mb-1"></h3>
            <p id="lightbox-caption" class="text-sm opacity-80"></p>
          </div>
        </div>
        
        <div id="lightbox-thumbnails" class="flex space-x-2 mt-4 overflow-x-auto justify-center">
          <!-- Thumbnails will be inserted here -->
        </div>
      </div>
    </div>
  `;
}

/**
 * Main template function
 */
export function portfolioTemplate(props: PortfolioProps): string {
  const variant = props.variant || 'grid';
  const style = props.style || 'modern';
  const theme = props.theme || 'light';
  const spacing = props.spacing?.section || 'normal';
  
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const themeConfig = themeVariants[theme];
  const spacingConfig = spacingVariants[spacing];
  
  const containerClasses = `${layoutConfig.container} ${styleConfig.container} ${themeConfig.container} ${props.containerClassName || ''}`;
  
  // Header section
  const headerSection = (props.title || props.subtitle || props.description) ? `
    <div class="text-center space-y-4 mb-12">
      ${props.title ? `<h2 class="text-4xl font-bold ${themeConfig.text}">${props.title}</h2>` : ''}
      ${props.subtitle ? `<p class="text-xl ${themeConfig.accent} font-medium">${props.subtitle}</p>` : ''}
      ${props.description ? `<p class="text-lg ${themeConfig.text} max-w-3xl mx-auto">${props.description}</p>` : ''}
    </div>
  ` : '';
  
  // Category filters
  const categoryFilters = props.enableFiltering && props.categories ? `
    <div class="${layoutConfig.filter}">
      ${generateCategoryFilters(props.categories)}
    </div>
  ` : '';
  
  // Search bar
  const searchBar = props.showSearch ? `
    <div class="max-w-md mx-auto mb-8">
      <div class="relative">
        <input 
          type="text" 
          placeholder="Search projects..." 
          class="w-full px-4 py-3 pl-10 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          id="portfolio-search"
        >
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          ${generateIcon('search', 'w-5 h-5 text-muted-foreground')}
        </div>
      </div>
    </div>
  ` : '';
  
  // Projects grid
  const projectsGrid = props.projects ? `
    <div class="${layoutConfig.grid}" id="portfolio-grid">
      ${props.projects.slice(0, props.itemsPerPage || props.projects.length).map(project => 
        generateProjectCard(project, variant, styleConfig, props)
      ).join('')}
    </div>
  ` : '';
  
  // Gallery grid
  const galleryGrid = props.images ? `
    <div class="${layoutConfig.grid}" id="gallery-grid">
      ${props.images.slice(0, props.itemsPerPage || props.images.length).map(image => 
        generateGalleryImage(image, styleConfig, props)
      ).join('')}
    </div>
  ` : '';
  
  // Load more button
  const loadMoreButton = props.enableLoadMore && (props.projects?.length || props.images?.length || 0) > (props.itemsPerPage || 12) ? `
    <div class="text-center mt-12">
      <button id="load-more-btn" class="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
        Load More
      </button>
    </div>
  ` : '';
  
  // Pagination
  const pagination = props.enablePagination ? `
    <div class="flex justify-center items-center space-x-4 mt-12">
      <button id="prev-page" class="px-4 py-2 border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-border transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
        ${generateIcon('chevron-left', 'w-4 h-4 mr-1')}
        Previous
      </button>
      <div id="page-numbers" class="flex space-x-2">
        <!-- Page numbers will be inserted here -->
      </div>
      <button id="next-page" class="px-4 py-2 border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-border transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
        Next
        ${generateIcon('chevron-right', 'w-4 h-4 ml-1')}
      </button>
    </div>
  ` : '';
  
  // Lightbox modal
  const lightboxModal = props.enableLightbox ? generateLightboxModal() : '';
  
  // Analytics tracking script
  const analyticsScript = props.analytics ? `
    <script>
      document.addEventListener('DOMContentLoaded', function() {
        ${props.analytics.trackProjectView ? `
          document.querySelectorAll('[data-project-id]').forEach(function(project) {
            project.addEventListener('click', function() {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'portfolio_project_view', {
                  project_id: this.dataset.projectId
                });
              }
            });
          });
        ` : ''}
        
        ${props.analytics.trackImageView ? `
          document.querySelectorAll('.gallery-item').forEach(function(image) {
            image.addEventListener('click', function() {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'gallery_image_view', {
                  image_id: this.dataset.imageId
                });
              }
            });
          });
        ` : ''}
        
        ${props.analytics.trackFilterUsage ? `
          document.querySelectorAll('.portfolio-filter').forEach(function(filter) {
            filter.addEventListener('click', function() {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'portfolio_filter_use', {
                  filter_value: this.dataset.filter
                });
              }
            });
          });
        ` : ''}
        
        ${props.analytics.trackLightboxUsage ? `
          document.querySelectorAll('.lightbox-trigger').forEach(function(trigger) {
            trigger.addEventListener('click', function() {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'portfolio_lightbox_open', {
                  project_id: this.dataset.projectId
                });
              }
            });
          });
        ` : ''}
      });
    </script>
  ` : '';
  
  // Structured data for SEO
  const structuredData = props.seo?.structuredData && props.projects ? `
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "name": "${props.title || 'Portfolio'}",
      ${props.description ? `"description": "${props.description}",` : ''}
      "creator": {
        "@type": "Person",
        "name": "Portfolio Owner"
      },
      "workExample": [
        ${props.projects.map(project => `
          {
            "@type": "CreativeWork",
            "name": "${project.title}",
            ${project.description ? `"description": "${project.description}",` : ''}
            ${project.url ? `"url": "${project.url}",` : ''}
            ${project.client ? `"client": "${project.client.name}",` : ''}
            ${project.category ? `"genre": "${project.category}",` : ''}
            "image": "${project.thumbnail || (project.images && project.images[0] ? project.images[0].src : '')}"
          }
        `).join(',\n        ')}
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
        ${headerSection}
        ${searchBar}
        ${categoryFilters}
        ${projectsGrid}
        ${galleryGrid}
        ${loadMoreButton}
        ${pagination}
      </div>
      ${lightboxModal}
      ${analyticsScript}
      ${structuredData}
    </section>
  `;
}