/**
 * @fileoverview Gradient Timeline component HTML template generator
 */

import { GradientTimelineProps, TimelineEvent } from './types';
import { 
  layoutVariants, 
  cardStyleVariants, 
  lineStyleVariants,
  nodeShapeVariants,
  nodeStyleVariants,
  themeVariants, 
  animations,
  backgroundPatterns 
} from './variants';

/**
 * Get icon SVG by name
 */
function getIconSVG(iconName: string): string {
  const icons: Record<string, string> = {
    'milestone': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    'event': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>',
    'release': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>',
    'achievement': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>',
    'update': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
    'announcement': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>',
    'check': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>',
    'clock': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    'star': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>',
    'flag': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"/>',
    'rocket': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>',
    'link': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>'
  };
  
  return icons[iconName] || icons.event;
}

/**
 * Generate timeline node HTML
 */
function generateTimelineNode(
  event: TimelineEvent,
  index: number,
  nodeConfig: any,
  animation: any
): string {
  const { shape = 'circle', size = 'md', style = 'solid', showIcons = true, showNumbers = false } = nodeConfig;
  
  const sizeClasses = {
    sm: 'w-10 h-10 text-xs',
    md: 'w-14 h-14 text-sm',
    lg: 'w-16 h-16 text-base',
    xl: 'w-20 h-20 text-lg'
  };
  
  const nodeClasses = [
    sizeClasses[size],
    nodeShapeVariants[shape],
    nodeStyleVariants[style],
    'flex items-center justify-center font-bold',
    animation?.enabled ? 'animate-scale-in' : ''
  ].join(' ');
  
  const icon = event.icon || (event.type ? event.type : 'event');
  const content = showNumbers ? index + 1 : (showIcons ? `
    <svg class="w-1/2 h-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      ${getIconSVG(icon)}
    </svg>
  ` : '');
  
  return `
    <div class="${nodeClasses}"
         style="animation-delay: ${index * (animation?.stagger || 100)}ms"
         ${event.gradient ? `background: linear-gradient(135deg, ${event.gradient[0]}, ${event.gradient[1]})` : ''}>
      ${content}
    </div>
  `;
}

/**
 * Generate event card HTML
 */
function generateEventCard(
  event: TimelineEvent,
  index: number,
  cardStyle: any,
  showOptions: any,
  animation: any,
  variant: string
): string {
  const {
    title,
    description,
    date,
    timeLabel,
    icon,
    image,
    type,
    color,
    gradient,
    tags,
    links,
    featured,
    status = 'upcoming',
    progress,
    className = '',
    hoverContent
  } = event;
  
  const animationClass = animation?.enabled ? 
    (variant === 'alternating' && index % 2 === 0 ? 'animate-slide-in-right' : 'animate-slide-in-left') : '';
  const animationDelay = animation?.stagger ? `animation-delay: ${index * animation.stagger}ms` : '';
  
  const cardClasses = [
    cardStyle.base,
    cardStyle.hover,
    featured ? cardStyle.featured : '',
    cardStyle.status[status] || '',
    className,
    animationClass
  ].filter(Boolean).join(' ');
  
  return `
    <div class="${cardClasses}"
         style="${animationDelay}; ${gradient ? `background: linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` : ''}"
         data-event-index="${index}"
         data-event-status="${status}"
         ${hoverContent ? `title="${hoverContent}"` : ''}>
      
      ${featured ? '<div class="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full">Featured</div>' : ''}
      
      <!-- Header -->
      <div class="flex items-start justify-between mb-4">
        <div class="flex-1">
          ${showOptions.showDates ? `
            <div class="text-sm font-medium ${color ? '' : 'text-muted-foreground'} mb-1"
                 ${color ? `style="color: ${color}"` : ''}>
              ${date}${showOptions.showTimeLabels && timeLabel ? ` • ${timeLabel}` : ''}
            </div>
          ` : ''}
          
          <h3 class="text-lg font-bold ${color ? '' : 'text-foreground'}"
              ${color ? `style="color: ${color}"` : ''}>
            ${title}
          </h3>
        </div>
        
        ${type ? `
          <div class="ml-4 px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
            ${type}
          </div>
        ` : ''}
      </div>
      
      <!-- Image -->
      ${showOptions.showImages && image ? `
        <div class="mb-4 -mx-6 -mt-2">
          <img src="${image}" 
               alt="${title}" 
               class="w-full h-32 object-cover rounded-t-xl"
               loading="lazy" />
        </div>
      ` : ''}
      
      <!-- Description -->
      ${description ? `
        <p class="text-sm text-muted-foreground mb-4">
          ${description}
        </p>
      ` : ''}
      
      <!-- Progress -->
      ${showOptions.showProgress && progress !== undefined ? `
        <div class="mb-4">
          <div class="flex items-center justify-between text-xs mb-1">
            <span>Progress</span>
            <span>${progress}%</span>
          </div>
          <div class="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div class="h-full bg-primary transition-all duration-500"
                 style="width: ${progress}%"></div>
          </div>
        </div>
      ` : ''}
      
      <!-- Tags -->
      ${showOptions.showTags && tags && tags.length > 0 ? `
        <div class="flex flex-wrap gap-2 mb-4">
          ${tags.map(tag => `
            <span class="text-xs px-2 py-1 bg-muted rounded-full">
              ${tag}
            </span>
          `).join('')}
        </div>
      ` : ''}
      
      <!-- Links -->
      ${showOptions.showLinks && links && links.length > 0 ? `
        <div class="flex flex-wrap gap-3 mt-4 pt-4 border-t border-border">
          ${links.map(link => `
            <a href="${link.url}" 
               class="inline-flex items-center gap-1 text-sm text-primary hover:underline">
              ${link.icon ? `
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  ${getIconSVG(link.icon)}
                </svg>
              ` : ''}
              ${link.text}
            </a>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate timeline line HTML
 */
function generateTimelineLine(lineConfig: any, variant: string, animation: any): string {
  const { style = 'solid', width = 'medium', color, glow, particles, pulse } = lineConfig;
  
  const widthClasses = {
    thin: 'w-0.5',
    medium: 'w-1',
    thick: 'w-2'
  };
  
  const lineClasses = [
    widthClasses[width],
    lineStyleVariants[style] || lineStyleVariants.solid,
    glow ? 'animate-glow-pulse' : '',
    pulse ? 'animate-pulse' : '',
    animation?.drawLine ? 'animate-draw' : ''
  ].filter(Boolean).join(' ');
  
  return `
    <div class="${lineClasses}"
         ${color ? `style="background-color: ${color}"` : ''}>
      ${particles ? `
        <div class="absolute inset-0 overflow-hidden">
          ${Array.from({ length: 5 }).map((_, i) => `
            <div class="absolute w-2 h-2 bg-white rounded-full animate-particle-flow"
                 style="animation-delay: ${i * 2}s; left: 50%; transform: translateX(-50%);">
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate background pattern
 */
function generateBackground(background: any): string {
  if (!background || background.type === 'none') return '';
  
  const { type, colors, opacity = 0.1, animated, blur } = background;
  
  const pattern = backgroundPatterns[type];
  if (!pattern) return '';
  
  return `
    <div class="absolute inset-0 pointer-events-none ${blur ? 'filter blur-sm' : ''}"
         style="opacity: ${opacity}; color: ${colors?.[0] || 'hsl(var(--primary))'}; ${pattern}">
    </div>
  `;
}

/**
 * Calculate spiral positions
 */
function getSpiralPosition(index: number, total: number): string {
  const angle = (index / total) * Math.PI * 4; // 2 full rotations
  const radius = 150 + index * 30;
  const x = 50 + Math.cos(angle) * radius / 5;
  const y = 50 + Math.sin(angle) * radius / 5;
  
  return `left: ${x}%; top: ${y}%;`;
}

/**
 * Generate HTML template for Gradient Timeline component
 */
export const gradientTimelineTemplate = (props: GradientTimelineProps): string => {
  const {
    title,
    subtitle,
    tagline,
    events,
    variant = 'vertical',
    orientation = 'center',
    size = 'md',
    theme = 'light',
    line = { style: 'gradient', width: 'medium', glow: true },
    node = { shape: 'circle', size: 'md', style: 'gradient', showIcons: true },
    animation = { enabled: true, type: 'fade', stagger: 150, drawLine: true },
    background = { type: 'none' },
    cardStyle = 'glass',
    showDates = true,
    showTimeLabels = true,
    showProgress = false,
    showTags = true,
    showLinks = true,
    showImages = false,
    reverseOrder = false,
    maxVisible,
    containerClassName = '',
    cardClassName = '',
    sectionId = 'timeline',
    className = ''
  } = props;
  
  // Get variant styles
  const layoutStyle = layoutVariants[variant] || layoutVariants.vertical;
  const cardStyleConfig = cardStyleVariants[cardStyle] || cardStyleVariants.glass;
  const themeStyle = themeVariants[theme] || themeVariants.light;
  
  // Process events
  const displayEvents = reverseOrder ? [...events].reverse() : events;
  const visibleEvents = maxVisible ? displayEvents.slice(0, maxVisible) : displayEvents;
  
  // Build container classes
  const containerClasses = [
    layoutStyle.container,
    themeStyle.container,
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Show options
  const showOptions = {
    showDates,
    showTimeLabels,
    showProgress,
    showTags,
    showLinks,
    showImages
  };
  
  return `
    <!-- Gradient Timeline Section -->
    <section id="${sectionId}"
             class="${containerClasses}"
             data-nexite-component="timeline-gradient"
             data-nexite-variant="${variant}"
             data-nexite-version="1.0.0"
             role="region"
             aria-label="Timeline">
      
      <!-- Background Pattern -->
      ${generateBackground(background)}
      
      <!-- Header -->
      ${title || subtitle || tagline ? `
        <div class="text-center mb-12 lg:mb-16 relative z-10">
          ${tagline ? `
            <p class="text-sm font-medium text-primary uppercase tracking-wide mb-2">
              ${tagline}
            </p>
          ` : ''}
          
          ${title ? `
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold ${themeStyle.text} mb-4">
              ${title}
            </h2>
          ` : ''}
          
          ${subtitle ? `
            <p class="text-lg sm:text-xl ${themeStyle.muted} max-w-3xl mx-auto">
              ${subtitle}
            </p>
          ` : ''}
        </div>
      ` : ''}
      
      <!-- Timeline Container -->
      <div class="${layoutStyle.wrapper} relative">
        <!-- Timeline Line -->
        ${variant !== 'branched' ? `
          <div class="${layoutStyle.line}">
            ${generateTimelineLine(line, variant, animation)}
          </div>
        ` : ''}
        
        <!-- Timeline Events -->
        ${visibleEvents.map((event, index) => {
          const eventClasses = [
            layoutStyle.event,
            variant === 'spiral' ? '' : '',
            variant === 'alternating' && index % 2 === 0 ? 'lg:flex-row-reverse' : ''
          ].filter(Boolean).join(' ');
          
          const spiralStyle = variant === 'spiral' ? getSpiralPosition(index, visibleEvents.length) : '';
          
          return `
            <div class="${eventClasses}"
                 style="${spiralStyle}"
                 data-timeline-event="${index}">
              
              <!-- Node -->
              <div class="${layoutStyle.node}">
                ${generateTimelineNode(event, index, node, animation)}
              </div>
              
              <!-- Content -->
              <div class="${layoutStyle.content}">
                ${generateEventCard(event, index, cardStyleConfig, showOptions, animation, variant)}
              </div>
            </div>
          `;
        }).join('')}
      </div>
      
      <!-- Load More Button -->
      ${maxVisible && events.length > maxVisible ? `
        <div class="text-center mt-12">
          <button class="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  data-load-more>
            Load More Events
          </button>
        </div>
      ` : ''}
    </section>
    
    <!-- Styles and Animations -->
    <style>
      ${animations}
      
      /* Custom gradient line for horizontal variant */
      [data-nexite-variant="horizontal"] .${layoutStyle.line.split(' ')[0]} {
        width: 100%;
        height: 2px;
      }
      
      /* Curved path for curved variant */
      [data-nexite-variant="curved"] [data-timeline-event] {
        position: absolute;
      }
      
      ${visibleEvents.map((_, index) => {
        if (variant === 'curved') {
          const x = index * 150;
          const y = Math.sin(index * 0.5) * 100 + 200;
          return `
            [data-timeline-event="${index}"] {
              left: ${x}px;
              top: ${y}px;
            }
          `;
        }
        return '';
      }).join('')}
      
      /* Responsive adjustments */
      @media (max-width: 1024px) {
        [data-nexite-variant="alternating"] [data-timeline-event] {
          flex-direction: column !important;
        }
        
        [data-nexite-variant="alternating"] .timeline-content {
          width: 100% !important;
          padding-left: 0 !important;
          padding-right: 0 !important;
        }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        .backdrop-blur-xl {
          backdrop-filter: none;
          background: hsl(var(--card)) !important;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        .animate-draw,
        .animate-flow,
        .animate-glow-pulse,
        .animate-fade-in-up,
        .animate-slide-in-left,
        .animate-slide-in-right,
        .animate-scale-in {
          animation: none !important;
          opacity: 1 !important;
          transform: none !important;
        }
      }
    </style>
    
    <!-- Interactive Scripts -->
    <script>
      (function() {
        // Load more functionality
        const loadMoreBtn = document.querySelector('[data-load-more]');
        if (loadMoreBtn) {
          loadMoreBtn.addEventListener('click', function() {
            // Implementation would load more events
            console.log('Load more events');
          });
        }
        
        // Parallax effect on scroll
        ${animation?.parallax ? `
          const timelineEvents = document.querySelectorAll('[data-timeline-event]');
          window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            timelineEvents.forEach((event, index) => {
              const speed = 0.5 + (index * 0.1);
              event.style.transform = \`translateY(\${scrollY * speed * 0.1}px)\`;
            });
          });
        ` : ''}
      })();
    </script>
  `.trim();
};