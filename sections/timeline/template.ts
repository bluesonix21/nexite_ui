/**
 * @fileoverview Timeline component template
 * HTML generation functions for timeline, company history, and process step sections
 */

import { TimelineProps, TimelineEvent, ProcessStep, TimelineMilestone, CompanyPhase } from './types';
import { timelineVariants, eventIcons, processIcons, markerSizes, animationStyles } from './variants';

/**
 * Generate individual timeline event HTML
 */
function generateTimelineEvent(
  event: TimelineEvent, 
  index: number,
  style: any, 
  variant: string,
  showDates: boolean,
  showIcons: boolean,
  showImages: boolean,
  showDescriptions: boolean,
  showMetrics: boolean,
  showPeople: boolean,
  animated: boolean
): string {
  const isAlternating = variant === 'alternating';
  const isRight = isAlternating && index % 2 === 1;
  const animationClass = animated ? `${animationStyles.fadeIn} delay-${index * 100}` : '';

  const iconHtml = showIcons && event.icon ? `
    <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
      ${eventIcons[event.icon as keyof typeof eventIcons] || eventIcons.custom}
    </svg>
  ` : '';

  const imageHtml = showImages && event.image ? `
    <div class="relative overflow-hidden rounded-lg mb-4">
      <img 
        src="${event.image.src}" 
        alt="${event.image.alt}"
        class="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
        loading="lazy"
      >
      ${event.image.caption ? `
        <div class="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-2 text-xs">
          ${event.image.caption}
        </div>
      ` : ''}
    </div>
  ` : '';

  const dateHtml = showDates ? `
    <div class="${style.date}">
      ${formatEventDate(event.date)}
      ${event.duration?.end ? ` - ${formatEventDate(event.duration.end)}` : ''}
    </div>
  ` : '';

  const statusBadgeHtml = event.status ? `
    <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}">
      ${event.status.charAt(0).toUpperCase() + event.status.slice(1)}
    </span>
  ` : '';

  const priorityBadgeHtml = event.priority && event.priority !== 'medium' ? `
    <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(event.priority)}">
      ${event.priority.toUpperCase()}
    </span>
  ` : '';

  const metricsHtml = showMetrics && event.metrics ? `
    <div class="grid grid-cols-2 gap-4 mt-4">
      ${event.metrics.map(metric => `
        <div class="text-center">
          <div class="text-lg font-semibold text-foreground">${metric.value}</div>
          <div class="text-xs text-muted-foreground">${metric.label}</div>
          ${metric.change ? `
            <div class="text-xs ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}">
              ${metric.change}
            </div>
          ` : ''}
        </div>
      `).join('')}
    </div>
  ` : '';

  const peopleHtml = showPeople && event.people ? `
    <div class="flex items-center gap-2 mt-4">
      <span class="text-sm text-muted-foreground">Team:</span>
      <div class="flex -space-x-1">
        ${event.people.slice(0, 3).map(person => `
          <div class="relative group">
            ${person.avatar ? `
              <img src="${person.avatar}" alt="${person.name}" class="w-6 h-6 rounded-full border-2 border-background">
            ` : `
              <div class="w-6 h-6 rounded-full border-2 border-background bg-muted flex items-center justify-center">
                <span class="text-xs font-semibold text-muted-foreground">${person.name.charAt(0)}</span>
              </div>
            `}
            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
              ${person.name}${person.role ? ` - ${person.role}` : ''}
            </div>
          </div>
        `).join('')}
        ${event.people.length > 3 ? `
          <div class="w-6 h-6 rounded-full border-2 border-background bg-muted flex items-center justify-center">
            <span class="text-xs text-muted-foreground">+${event.people.length - 3}</span>
          </div>
        ` : ''}
      </div>
    </div>
  ` : '';

  const tagsHtml = event.tags && event.tags.length > 0 ? `
    <div class="flex flex-wrap gap-1 mt-3">
      ${event.tags.map(tag => `
        <span class="inline-flex items-center px-2 py-1 rounded text-xs bg-muted text-muted-foreground">
          #${tag}
        </span>
      `).join('')}
    </div>
  ` : '';

  const highlightsHtml = event.highlights && event.highlights.length > 0 ? `
    <ul class="mt-4 space-y-1">
      ${event.highlights.map(highlight => `
        <li class="flex items-start gap-2 text-sm text-muted-foreground">
          <svg class="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          ${highlight}
        </li>
      `).join('')}
    </ul>
  ` : '';

  const markerHtml = `
    <div class="${style.marker} ${event.color ? `bg-${event.color}-500` : ''} ${animationClass}">
      ${iconHtml}
    </div>
  `;

  const contentHtml = `
    <div class="${style.content} ${isRight ? 'text-right' : ''} ${animationClass}">
      ${imageHtml}
      <div class="flex items-start gap-2 mb-2">
        <h3 class="${style.title}">${event.title}</h3>
        ${statusBadgeHtml}
        ${priorityBadgeHtml}
      </div>
      ${event.subtitle ? `<p class="text-muted-foreground font-medium mb-2">${event.subtitle}</p>` : ''}
      ${dateHtml}
      ${showDescriptions && event.description ? `<p class="${style.description}">${event.description}</p>` : ''}
      ${event.location ? `
        <div class="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          ${event.location}
        </div>
      ` : ''}
      ${highlightsHtml}
      ${metricsHtml}
      ${peopleHtml}
      ${tagsHtml}
      ${event.url ? `
        <a href="${event.url}" class="inline-flex items-center gap-1 mt-4 text-sm text-primary hover:text-primary/80 transition-colors">
          Learn more
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
          </svg>
        </a>
      ` : ''}
    </div>
  `;

  if (variant === 'alternating') {
    return `
      <div class="${style.item} ${isRight ? 'flex-row-reverse' : ''} ${event.className || ''}">
        <div class="flex-1 ${isRight ? 'text-right pr-8' : 'pl-8'}">
          ${contentHtml}
        </div>
        <div class="relative z-10">
          ${markerHtml}
        </div>
        <div class="flex-1"></div>
      </div>
    `;
  }

  return `
    <div class="${style.item} ${event.className || ''}">
      ${variant === 'vertical' ? markerHtml : ''}
      ${contentHtml}
      ${variant === 'horizontal' || variant === 'process' ? markerHtml : ''}
    </div>
  `;
}

/**
 * Generate process step HTML
 */
function generateProcessStep(
  step: ProcessStep, 
  index: number,
  style: any, 
  variant: string,
  showDescriptions: boolean,
  animated: boolean
): string {
  const animationClass = animated ? `${animationStyles.slideUp} delay-${index * 150}` : '';

  const iconHtml = step.icon ? `
    <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
      ${processIcons[step.icon as keyof typeof processIcons] || processIcons.custom}
    </svg>
  ` : `<span class="text-sm font-bold text-white">${step.step}</span>`;

  const statusColor = getStepStatusColor(step.status || 'pending');
  
  const requirementsHtml = step.requirements && step.requirements.length > 0 ? `
    <div class="mt-4">
      <h5 class="text-sm font-medium text-foreground mb-2">Requirements:</h5>
      <ul class="space-y-1">
        ${step.requirements.map(req => `
          <li class="flex items-start gap-2 text-sm text-muted-foreground">
            <svg class="w-3 h-3 text-muted-foreground mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="2"/>
            </svg>
            ${req}
          </li>
        `).join('')}
      </ul>
    </div>
  ` : '';

  const deliverablesHtml = step.deliverables && step.deliverables.length > 0 ? `
    <div class="mt-4">
      <h5 class="text-sm font-medium text-foreground mb-2">Deliverables:</h5>
      <ul class="space-y-1">
        ${step.deliverables.map(deliverable => `
          <li class="flex items-start gap-2 text-sm text-muted-foreground">
            <svg class="w-3 h-3 text-green-500 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            ${deliverable}
          </li>
        `).join('')}
      </ul>
    </div>
  ` : '';

  const toolsHtml = step.tools && step.tools.length > 0 ? `
    <div class="mt-4">
      <h5 class="text-sm font-medium text-foreground mb-2">Tools & Resources:</h5>
      <div class="flex flex-wrap gap-2">
        ${step.tools.map(tool => `
          <div class="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded text-xs">
            ${tool.icon ? `
              <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                ${tool.icon}
              </svg>
            ` : ''}
            ${tool.url ? `<a href="${tool.url}" class="hover:text-primary">${tool.name}</a>` : tool.name}
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';

  const responsibleHtml = step.responsible ? `
    <div class="flex items-center gap-2 mt-4 pt-4 border-t border-border">
      ${step.responsible.avatar ? `
        <img src="${step.responsible.avatar}" alt="${step.responsible.name}" class="w-6 h-6 rounded-full">
      ` : `
        <div class="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
          <span class="text-xs font-semibold text-muted-foreground">${step.responsible.name.charAt(0)}</span>
        </div>
      `}
      <div>
        <div class="text-sm font-medium text-foreground">${step.responsible.name}</div>
        ${step.responsible.role ? `<div class="text-xs text-muted-foreground">${step.responsible.role}</div>` : ''}
      </div>
    </div>
  ` : '';

  const timelineHtml = step.timeline ? `
    <div class="mt-4 text-xs text-muted-foreground">
      ${step.timeline.estimated ? `Estimated: ${step.timeline.estimated}` : ''}
      ${step.timeline.actual ? ` | Actual: ${step.timeline.actual}` : ''}
      ${step.timeline.deadline ? ` | Deadline: ${step.timeline.deadline}` : ''}
    </div>
  ` : '';

  return `
    <div class="${style.item} ${step.className || ''} ${animationClass}">
      <div class="flex items-start gap-4">
        <div class="${style.marker} ${statusColor}">
          ${iconHtml}
        </div>
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="${style.title}">Step ${step.step}: ${step.title}</h3>
            ${step.status ? `
              <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStepStatusColor(step.status)}">
                ${step.status.charAt(0).toUpperCase() + step.status.slice(1)}
              </span>
            ` : ''}
          </div>
          ${showDescriptions && step.description ? `<p class="${style.description}">${step.description}</p>` : ''}
          ${step.duration ? `<div class="text-sm text-muted-foreground mt-2">Duration: ${step.duration}</div>` : ''}
          ${requirementsHtml}
          ${deliverablesHtml}
          ${toolsHtml}
          ${responsibleHtml}
          ${timelineHtml}
        </div>
      </div>
      ${variant === 'process' && index < 3 ? `
        <div class="absolute top-1/2 -right-4 w-8 h-0.5 bg-border transform -translate-y-1/2 hidden md:block"></div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate milestone HTML
 */
function generateMilestone(
  milestone: TimelineMilestone, 
  index: number,
  style: any,
  showDescriptions: boolean,
  showMetrics: boolean,
  animated: boolean
): string {
  const animationClass = animated ? `${animationStyles.scale} delay-${index * 200}` : '';

  const imageHtml = milestone.image ? `
    <div class="relative overflow-hidden rounded-lg mb-4">
      <img 
        src="${milestone.image.src}" 
        alt="${milestone.image.alt}"
        class="w-full h-32 object-cover"
        loading="lazy"
      >
    </div>
  ` : '';

  const iconHtml = milestone.icon ? `
    <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
      ${eventIcons[milestone.icon as keyof typeof eventIcons] || eventIcons.custom}
    </svg>
  ` : '';

  const metricsHtml = showMetrics && milestone.metrics ? `
    <div class="grid grid-cols-2 gap-2 mt-4">
      ${milestone.metrics.map(metric => `
        <div class="text-center">
          <div class="text-lg font-bold text-foreground">${metric.value}${metric.unit || ''}</div>
          <div class="text-xs text-muted-foreground">${metric.label}</div>
        </div>
      `).join('')}
    </div>
  ` : '';

  const linksHtml = milestone.links && milestone.links.length > 0 ? `
    <div class="mt-4 space-y-1">
      ${milestone.links.map(link => `
        <a href="${link.url}" class="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
          </svg>
          ${link.title}
        </a>
      `).join('')}
    </div>
  ` : '';

  return `
    <div class="${style.item} ${animationClass}">
      <div class="text-center">
        <div class="${style.marker} ${milestone.color ? `bg-${milestone.color}-500` : ''} mx-auto mb-4">
          ${iconHtml}
        </div>
        ${imageHtml}
        <div class="${style.date} mb-2">
          ${formatEventDate(milestone.date)}
        </div>
        <h3 class="${style.title} mb-2">${milestone.title}</h3>
        ${showDescriptions && milestone.description ? `<p class="${style.description}">${milestone.description}</p>` : ''}
        ${milestone.achievement ? `<p class="text-sm text-primary font-medium mt-2">${milestone.achievement}</p>` : ''}
        ${milestone.impact ? `<p class="text-sm text-muted-foreground mt-2">${milestone.impact}</p>` : ''}
        ${metricsHtml}
        ${linksHtml}
      </div>
    </div>
  `;
}

/**
 * Generate section header HTML
 */
function generateHeader(title?: string, subtitle?: string, description?: string, centered: boolean = true): string {
  if (!title && !subtitle && !description) return '';

  const alignmentClass = centered ? 'text-center' : 'text-left';

  return `
    <div class="space-y-4 ${alignmentClass} mb-16">
      ${subtitle ? `<div class="text-sm font-semibold text-primary uppercase tracking-wider">${subtitle}</div>` : ''}
      ${title ? `<h2 class="text-3xl md:text-4xl font-bold text-foreground">${title}</h2>` : ''}
      ${description ? `<p class="text-lg text-muted-foreground max-w-3xl ${centered ? 'mx-auto' : ''}">${description}</p>` : ''}
    </div>
  `;
}

/**
 * Generate navigation controls HTML
 */
function generateNavigation(events: any[], currentIndex: number = 0): string {
  if (events.length <= 1) return '';

  return `
    <div class="flex items-center justify-center gap-4 mt-12">
      <button class="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
      </button>
      <div class="flex gap-2">
        ${events.map((_, index) => `
          <button class="w-2 h-2 rounded-full ${index === currentIndex ? 'bg-primary' : 'bg-muted'} transition-colors"></button>
        `).join('')}
      </div>
      <button class="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors ${currentIndex === events.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </button>
    </div>
  `;
}

/**
 * Generate filter controls HTML
 */
function generateFilters(filterOptions: Array<{value: string, label: string, count?: number}>, defaultFilter?: string): string {
  if (!filterOptions || filterOptions.length === 0) return '';

  return `
    <div class="flex flex-wrap items-center gap-2 mb-12 justify-center">
      <span class="text-sm font-medium text-muted-foreground mr-2">Filter by:</span>
      ${filterOptions.map(option => `
        <button class="px-4 py-2 rounded-full text-sm font-medium border border-border hover:bg-muted transition-colors ${option.value === defaultFilter ? 'bg-primary text-primary-foreground' : 'bg-background text-foreground'}">
          ${option.label}${option.count ? ` (${option.count})` : ''}
        </button>
      `).join('')}
    </div>
  `;
}

/**
 * Generate loading skeleton HTML
 */
function generateLoadingSkeleton(variant: string, count: number): string {
  const skeletonItems = Array.from({ length: count }, (_, i) => `
    <div class="flex items-start gap-4">
      <div class="animate-pulse bg-gray-200 w-8 h-8 rounded-full flex-shrink-0"></div>
      <div class="flex-1 space-y-2">
        <div class="animate-pulse bg-gray-200 h-4 w-1/4 rounded"></div>
        <div class="animate-pulse bg-gray-200 h-6 w-3/4 rounded"></div>
        <div class="animate-pulse bg-gray-200 h-4 w-full rounded"></div>
        <div class="animate-pulse bg-gray-200 h-4 w-2/3 rounded"></div>
      </div>
    </div>
  `).join('');

  return `
    <div class="space-y-8">
      ${skeletonItems}
    </div>
  `;
}

/**
 * Utility functions
 */
function formatEventDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
}

function getStatusColor(status: string): string {
  const colors = {
    completed: 'bg-green-100 text-green-800',
    current: 'bg-blue-100 text-blue-800',
    upcoming: 'bg-yellow-100 text-yellow-800',
    cancelled: 'bg-red-100 text-red-800'
  };
  return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
}

function getPriorityColor(priority: string): string {
  const colors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-blue-100 text-blue-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800'
  };
  return colors[priority as keyof typeof colors] || 'bg-gray-100 text-gray-800';
}

function getStepStatusColor(status: string): string {
  const colors = {
    pending: 'bg-gray-500',
    active: 'bg-blue-500',
    completed: 'bg-green-500',
    skipped: 'bg-yellow-500'
  };
  return colors[status as keyof typeof colors] || 'bg-gray-500';
}

/**
 * Main template function
 */
export function timelineTemplate(props: TimelineProps): string {
  const {
    title,
    subtitle,
    description,
    events = [],
    steps = [],
    milestones = [],
    phases = [],
    variant = 'vertical',
    style = 'modern',
    theme = 'light',
    type = 'events',
    showDates = true,
    showIcons = true,
    showImages = true,
    showDescriptions = true,
    showMetrics = false,
    showPeople = false,
    showNavigation = false,
    enableFiltering = false,
    filterOptions = [],
    defaultFilter,
    animated = true,
    loading = false,
    centered = true,
    maxWidth = 'xl',
    spacing = { section: 'normal', items: 'normal' },
    sectionId = 'timeline',
    containerClassName = '',
    ariaLabel,
    ariaDescribedBy
  } = props;

  // Get variant configurations
  const layoutConfig = timelineVariants.layout[variant];
  const styleConfig = timelineVariants.style[style];
  const themeConfig = timelineVariants.theme[theme];
  const spacingConfig = timelineVariants.spacing[spacing.section || 'normal'];

  // Generate max width class
  const maxWidthClass = maxWidth === 'full' ? 'max-w-full' : `max-w-${maxWidth}`;

  // Loading state
  if (loading) {
    return `
      <section id="${sectionId}" class="${layoutConfig.container} ${themeConfig.container} ${containerClassName}" 
               ${ariaLabel ? `aria-label="${ariaLabel}"` : ''} 
               ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}>
        <div class="${layoutConfig.layout.replace('max-w-4xl', maxWidthClass)}">
          ${generateHeader(title, subtitle, description, centered)}
          ${generateLoadingSkeleton(variant, 5)}
        </div>
      </section>
    `;
  }

  // Generate content based on type
  let contentHtml = '';
  const data = type === 'process' ? steps : type === 'milestones' ? milestones : events;

  if (data.length === 0) {
    contentHtml = `
      <div class="text-center py-12">
        <h3 class="text-xl font-semibold text-foreground mb-2">No timeline data available</h3>
        <p class="text-muted-foreground">Check back later for updates.</p>
      </div>
    `;
  } else {
    const itemsHtml = data.map((item, index) => {
      if (type === 'process') {
        return generateProcessStep(item as ProcessStep, index, styleConfig, variant, showDescriptions, animated);
      } else if (type === 'milestones') {
        return generateMilestone(item as TimelineMilestone, index, styleConfig, showDescriptions, showMetrics, animated);
      } else {
        return generateTimelineEvent(item as TimelineEvent, index, styleConfig, variant, showDates, showIcons, showImages, showDescriptions, showMetrics, showPeople, animated);
      }
    }).join('');

    contentHtml = `
      <div class="${layoutConfig.timeline} ${spacingConfig.items}">
        ${variant === 'alternating' || variant === 'centered' ? `<div class="${layoutConfig.connector}"></div>` : ''}
        ${itemsHtml}
      </div>
    `;
  }

  return `
    <section id="${sectionId}" class="${layoutConfig.container} ${themeConfig.container} ${containerClassName}" 
             ${ariaLabel ? `aria-label="${ariaLabel}"` : ''} 
             ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}>
      <div class="${layoutConfig.layout.replace('max-w-4xl', maxWidthClass)}">
        ${generateHeader(title, subtitle, description, centered)}
        ${enableFiltering ? generateFilters(filterOptions, defaultFilter) : ''}
        ${contentHtml}
        ${showNavigation ? generateNavigation(data) : ''}
      </div>
    </section>
  `;
}