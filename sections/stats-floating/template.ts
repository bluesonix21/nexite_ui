/**
 * @fileoverview Floating Stats component HTML template generator
 */

import { FloatingStatsProps, FloatingStat } from './types';
import { layoutVariants, cardStyleVariants, sizeVariants, themeVariants, animations, backgroundEffects } from './variants';

/**
 * Get icon SVG by name
 */
function getIconSVG(iconName: string): string {
  const icons: Record<string, string> = {
    'users': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>',
    'chart': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>',
    'dollar': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    'rocket': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>',
    'star': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>',
    'lightning': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>',
    'heart': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>',
    'fire': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/>',
    'target': '<circle cx="12" cy="12" r="10" stroke-width="2"/><circle cx="12" cy="12" r="6" stroke-width="2"/><circle cx="12" cy="12" r="2" stroke-width="2"/>',
    'trophy': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v6m-3 0h6M7 3h10v8a5 5 0 01-10 0V3zM5 3a2 2 0 00-2 2v1a2 2 0 002 2h2V3H5zM17 3h2a2 2 0 012 2v1a2 2 0 01-2 2h-2V3z"/>',
    'trending-up': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>',
    'trending-down': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>'
  };
  
  return icons[iconName] || icons.chart;
}

/**
 * Generate trend indicator HTML
 */
function generateTrendIndicator(trend: FloatingStat['trend']): string {
  if (!trend) return '';
  
  const { value, direction, text } = trend;
  const color = direction === 'up' ? 'text-green-500' : direction === 'down' ? 'text-red-500' : 'text-gray-500';
  const icon = direction === 'up' ? 'trending-up' : direction === 'down' ? 'trending-down' : 'minus';
  
  return `
    <div class="flex items-center gap-1 text-sm ${color}">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        ${getIconSVG(icon)}
      </svg>
      <span class="font-medium">${value > 0 ? '+' : ''}${value}%</span>
      ${text ? `<span class="text-muted-foreground">${text}</span>` : ''}
    </div>
  `;
}

/**
 * Generate stat card HTML
 */
function generateStatCard(
  stat: FloatingStat,
  index: number,
  cardStyle: string,
  sizeStyle: any,
  showOptions: any,
  animation: any,
  variant: string
): string {
  const {
    value,
    label,
    prefix = '',
    suffix = '',
    icon,
    color,
    gradient,
    trend,
    description,
    animateCount = true,
    countDuration = 2000,
    decimals = 0,
    className = '',
    featured = false,
    floatSpeed = 5,
    floatDelay = index * 200,
    hoverEffect = 'scale'
  } = stat;
  
  // Animation variables
  const animationClass = animation?.enabled ? `animate-${animation.type}` : '';
  const animationStyle = `
    --duration: ${floatSpeed}s;
    --delay: ${floatDelay}ms;
    --rotate: ${Math.random() * 10 - 5}deg;
    ${color ? `--glow-color: ${color};` : ''}
  `;
  
  // Gradient background if specified
  const gradientStyle = gradient ? 
    `background: linear-gradient(135deg, ${gradient[0]}, ${gradient[1]});` : '';
  
  // Position for floating/scattered variants
  const positionStyle = variant === 'orbit' ? 
    `--orbit-radius: ${150 + index * 30}px; --orbit-delay: ${index * 2}s;` : '';
  
  return `
    <div class="${cardStyle} ${animationClass} ${featured ? 'scale-110 z-10' : ''} ${className}"
         style="${animationStyle} ${gradientStyle} ${positionStyle}"
         data-stat-index="${index}"
         data-hover-effect="${hoverEffect}">
      
      ${featured ? '<div class="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full">Featured</div>' : ''}
      
      <!-- Icon -->
      ${showOptions.showIcons && icon ? `
        <div class="mb-4">
          <div class="${sizeStyle.icon} ${color ? '' : 'text-primary'} opacity-80"
               ${color ? `style="color: ${color}"` : ''}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              ${getIconSVG(icon)}
            </svg>
          </div>
        </div>
      ` : ''}
      
      <!-- Value -->
      <div class="${sizeStyle.value} font-bold ${color ? '' : 'text-foreground'}"
           ${color ? `style="color: ${color}"` : ''}
           ${animateCount ? `data-count="${value}" data-decimals="${decimals}" data-duration="${countDuration}"` : ''}>
        <span class="inline-block">${prefix}</span>
        <span class="inline-block" data-count-value>${animateCount ? '0' : value}</span>
        <span class="inline-block">${suffix}</span>
      </div>
      
      <!-- Label -->
      <div class="${sizeStyle.label} font-medium text-muted-foreground mt-2">
        ${label}
      </div>
      
      <!-- Trend -->
      ${showOptions.showTrends && trend ? `
        <div class="mt-3">
          ${generateTrendIndicator(trend)}
        </div>
      ` : ''}
      
      <!-- Description -->
      ${showOptions.showDescriptions && description ? `
        <div class="mt-3 text-sm text-muted-foreground">
          ${description}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate background effect
 */
function generateBackgroundEffect(background: FloatingStatsProps['background']): string {
  if (!background || background.type === 'none') return '';
  
  const { type, gradientColors, blurAmount, particleCount, opacity = 1 } = background;
  
  switch (type) {
    case 'gradient':
      return `
        <div class="absolute inset-0 -z-10 opacity-${Math.round(opacity * 100)}"
             style="background: linear-gradient(135deg, ${gradientColors?.join(', ') || '#667eea, #764ba2'})">
        </div>
      `;
      
    case 'mesh':
      return `
        <div class="absolute inset-0 -z-10 opacity-${Math.round(opacity * 100)}"
             style="${backgroundEffects.mesh}">
        </div>
      `;
      
    case 'aurora':
      return `
        <div class="absolute inset-0 -z-10 opacity-${Math.round(opacity * 100)}"
             style="${backgroundEffects.aurora}">
        </div>
      `;
      
    case 'particles':
      return `
        <div class="absolute inset-0 -z-10">
          ${Array.from({ length: particleCount || 50 }).map((_, i) => `
            <div class="particle absolute w-1 h-1 bg-white/30 rounded-full"
                 style="
                   top: ${Math.random() * 100}%;
                   left: ${Math.random() * 100}%;
                   animation: float ${10 + Math.random() * 10}s ease-in-out infinite;
                   animation-delay: ${Math.random() * 5}s;
                 "></div>
          `).join('')}
        </div>
      `;
      
    case 'blur':
      return `
        <div class="absolute inset-0 -z-10">
          <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[${blurAmount || 100}px]"></div>
          <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-[${blurAmount || 100}px]"></div>
        </div>
      `;
      
    default:
      return '';
  }
}

/**
 * Generate grid columns class
 */
function getGridColumns(columns: number): string {
  const columnClasses: Record<number, string> = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
    6: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6'
  };
  
  return columnClasses[columns] || columnClasses[4];
}

/**
 * Generate HTML template for Floating Stats component
 */
export const floatingStatsTemplate = (props: FloatingStatsProps): string => {
  const {
    title,
    subtitle,
    tagline,
    stats,
    variant = 'floating',
    columns = 4,
    size = 'md',
    theme = 'light',
    cardStyle = { type: 'glass' },
    animation = { enabled: true, type: 'float' },
    background = { type: 'none' },
    gap = 'md',
    showIcons = true,
    showTrends = true,
    showDescriptions = false,
    enableCountAnimation = true,
    countDuration = 2000,
    enableHover = true,
    containerClassName = '',
    cardClassName = '',
    sectionId = 'stats',
    autoRotate = false,
    rotationSpeed = 20,
    enable3D = false,
    perspectiveDepth = 1000,
    className = ''
  } = props;
  
  // Get variant styles
  const layoutStyle = layoutVariants[variant] || layoutVariants.floating;
  const cardStyleConfig = cardStyleVariants[cardStyle.type] || cardStyleVariants.glass;
  const sizeStyle = sizeVariants[size] || sizeVariants.md;
  const themeStyle = themeVariants[theme] || themeVariants.light;
  
  // Build card classes
  const cardClasses = [
    cardStyleConfig.base,
    enableHover ? cardStyleConfig.hover : '',
    cardStyleConfig.border,
    cardStyleConfig.shadow,
    cardStyleConfig.background,
    sizeStyle.card,
    layoutStyle.card,
    cardClassName
  ].filter(Boolean).join(' ');
  
  // Build container classes
  const containerClasses = [
    layoutStyle.container,
    sizeStyle.container,
    themeStyle.container,
    enable3D ? 'perspective-3d' : '',
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Build wrapper classes
  const wrapperClasses = [
    layoutStyle.wrapper,
    variant === 'grid' ? getGridColumns(columns) : '',
    layoutStyle.animation
  ].filter(Boolean).join(' ');
  
  // Show options
  const showOptions = {
    showIcons,
    showTrends,
    showDescriptions
  };
  
  // Generate stat cards
  const statCards = stats.map((stat, index) => 
    generateStatCard(stat, index, cardClasses, sizeStyle, showOptions, animation, variant)
  ).join('');
  
  return `
    <!-- Floating Stats Section -->
    <section id="${sectionId}" 
             class="${containerClasses}"
             data-nexite-component="stats-floating"
             data-nexite-variant="${variant}"
             data-nexite-version="1.0.0"
             role="region"
             aria-label="Statistics">
      
      <!-- Background Effect -->
      ${generateBackgroundEffect(background)}
      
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
      
      <!-- Stats Container -->
      <div class="${wrapperClasses}" 
           ${variant === 'orbit' ? `data-auto-rotate="${autoRotate}" data-rotation-speed="${rotationSpeed}"` : ''}
           ${enable3D ? `style="perspective: ${perspectiveDepth}px"` : ''}>
        ${statCards}
      </div>
    </section>
    
    <!-- Styles and Animations -->
    <style>
      ${animations}
      
      /* Aurora background animation */
      @keyframes aurora {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      
      /* Hover effects */
      [data-hover-effect="scale"]:hover {
        transform: scale(1.05) translateZ(50px);
      }
      
      [data-hover-effect="glow"]:hover {
        box-shadow: 0 0 30px var(--glow-color, rgba(59, 130, 246, 0.5));
      }
      
      [data-hover-effect="tilt"]:hover {
        transform: rotateY(10deg) rotateX(-10deg) translateZ(50px);
      }
      
      /* Orbit positioning */
      [data-nexite-variant="orbit"] [data-stat-index] {
        --angle: calc(360deg / ${stats.length} * var(--index));
        transform: rotate(var(--angle)) translateX(var(--orbit-radius, 200px)) rotate(calc(-1 * var(--angle)));
      }
      
      ${stats.map((_, index) => `
        [data-stat-index="${index}"] {
          --index: ${index};
        }
      `).join('')}
      
      /* Parallax scrolling */
      @supports (animation-timeline: scroll()) {
        .parallax {
          animation: parallax linear;
          animation-timeline: scroll();
        }
      }
      
      /* Responsive adjustments */
      @media (max-width: 640px) {
        [data-nexite-variant="floating"] [data-stat-index],
        [data-nexite-variant="scattered"] [data-stat-index] {
          position: relative !important;
          top: auto !important;
          left: auto !important;
          right: auto !important;
          bottom: auto !important;
          transform: none !important;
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
        .animate-float,
        .animate-pulse,
        .animate-bounce,
        .animate-orbit,
        .animate-wave {
          animation: none !important;
        }
      }
    </style>
    
    <!-- Count Animation Script -->
    ${enableCountAnimation ? `
      <script>
        (function() {
          const countElements = document.querySelectorAll('[data-count]');
          
          const animateCount = (element) => {
            const target = parseFloat(element.dataset.count);
            const decimals = parseInt(element.dataset.decimals) || 0;
            const duration = parseInt(element.dataset.duration) || 2000;
            const start = 0;
            const increment = target / (duration / 16);
            let current = start;
            
            const valueElement = element.querySelector('[data-count-value]');
            if (!valueElement) return;
            
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              valueElement.textContent = current.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            }, 16);
          };
          
          // Intersection Observer for triggering animation
          const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting && !entry.target.dataset.animated) {
                animateCount(entry.target);
                entry.target.dataset.animated = 'true';
              }
            });
          }, { threshold: 0.5 });
          
          countElements.forEach(element => observer.observe(element));
          
          // Auto-rotation for orbit variant
          ${variant === 'orbit' && autoRotate ? `
            const orbitContainer = document.querySelector('[data-auto-rotate="true"]');
            if (orbitContainer) {
              let rotation = 0;
              const speed = ${rotationSpeed};
              setInterval(() => {
                rotation += 0.5;
                orbitContainer.style.transform = \`rotate(\${rotation}deg)\`;
                orbitContainer.querySelectorAll('[data-stat-index]').forEach(card => {
                  card.style.transform = \`rotate(\${-rotation}deg)\`;
                });
              }, speed);
            }
          ` : ''}
        })();
      </script>
    ` : ''}
  `.trim();
};