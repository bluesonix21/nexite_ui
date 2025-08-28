/**
 * @fileoverview Interactive Feature Cards component HTML template generator
 */

import { FeatureCardsProps, FeatureCard } from './types';
import { 
  cardVariantStyles,
  hoverEffectStyles,
  badgeStyles,
  iconAnimationStyles,
  backgroundPatterns,
  themeVariants,
  defaultIcons
} from './variants';

/**
 * Generate icon HTML
 */
function generateIcon(card: FeatureCard, cardStyle: any, animation: any): string {
  if (!card.icon) return '';
  
  const iconAnimation = animation?.iconAnimation ? iconAnimationStyles[animation.iconAnimation] : '';
  const iconSizeClasses = {
    sm: 'w-8 h-8 text-2xl',
    md: 'w-12 h-12 text-3xl',
    lg: 'w-16 h-16 text-4xl',
    xl: 'w-20 h-20 text-5xl',
    xxl: 'w-24 h-24 text-6xl'
  };
  const iconSize = iconSizeClasses[cardStyle.iconSize || 'lg'];
  
  // Icon container based on position
  const positionClasses = {
    top: 'mb-4',
    left: 'mr-4',
    right: 'ml-4',
    center: 'mx-auto mb-4',
    background: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10'
  };
  const positionClass = positionClasses[cardStyle.iconPosition || 'top'];
  
  // Icon style
  const iconStyleClasses = {
    flat: '',
    outlined: 'border-2 border-current p-3 rounded-lg',
    filled: 'bg-primary/10 p-3 rounded-lg',
    gradient: 'bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent',
    '3d': 'shadow-2xl'
  };
  const iconStyleClass = iconStyleClasses[cardStyle.iconStyle || 'flat'];
  
  return `
    <div class="${iconSize} ${positionClass} ${iconStyleClass} ${iconAnimation}">
      ${card.iconType === 'emoji' || !card.iconType ? card.icon : `
        <div class="w-full h-full">${card.icon}</div>
      `}
    </div>
  `;
}

/**
 * Generate badge HTML
 */
function generateBadge(card: FeatureCard): string {
  if (!card.badge) return '';
  
  const badgeClass = badgeStyles[card.badgeStyle || 'default'];
  
  return `
    <div class="absolute top-4 right-4 z-10">
      <span class="${badgeClass}">${card.badge}</span>
    </div>
  `;
}

/**
 * Generate stats HTML
 */
function generateStats(stats: any[]): string {
  if (!stats || stats.length === 0) return '';
  
  return `
    <div class="grid grid-cols-${Math.min(stats.length, 3)} gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
      ${stats.map(stat => `
        <div class="text-center">
          <div class="text-2xl font-bold ${stat.trend === 'up' ? 'text-green-500' : stat.trend === 'down' ? 'text-red-500' : ''}">
            ${stat.value}
            ${stat.trend ? `
              <span class="text-sm ml-1">
                ${stat.trend === 'up' ? '↑' : stat.trend === 'down' ? '↓' : ''}
              </span>
            ` : ''}
          </div>
          <div class="text-xs text-muted-foreground">${stat.label}</div>
          ${stat.change ? `
            <div class="text-xs ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}">
              ${stat.change}
            </div>
          ` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Generate feature card HTML
 */
function generateFeatureCard(
  card: FeatureCard,
  index: number,
  cardStyle: any,
  animation: any,
  interaction: any,
  theme: any,
  showOptions: any
): string {
  const {
    title,
    description,
    image,
    videoUrl,
    cta,
    features,
    stats,
    tags,
    learnMore,
    gradient,
    pattern,
    featured,
    comingSoon,
    disabled,
    tilt,
    animationDelay = index * 100
  } = card;
  
  // Get styles
  const variantClass = cardVariantStyles[cardStyle.variant || 'solid'];
  const hoverClass = hoverEffectStyles[cardStyle.hoverEffect || 'lift'];
  
  // Radius classes
  const radiusClasses = {
    none: '',
    sm: 'rounded',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    full: 'rounded-3xl'
  };
  const radiusClass = radiusClasses[cardStyle.radius || 'lg'];
  
  // Shadow classes
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    colored: 'shadow-2xl shadow-primary/20',
    neon: 'shadow-[0_0_30px_rgba(var(--primary-rgb),0.5)]'
  };
  const shadowClass = shadowClasses[cardStyle.shadow || 'lg'];
  
  // Animation class
  const animationClass = animation?.enabled ? `animate-${animation.type}-in` : '';
  
  // Build card classes
  const cardClasses = [
    variantClass,
    hoverClass,
    radiusClass,
    shadowClass,
    animationClass,
    'relative overflow-hidden p-6 flex flex-col',
    featured ? 'ring-2 ring-primary scale-105' : '',
    disabled ? 'opacity-60 pointer-events-none' : '',
    interaction?.clickable ? 'cursor-pointer' : '',
    tilt?.enabled ? 'transform-style-preserve-3d' : ''
  ].filter(Boolean).join(' ');
  
  // Gradient background
  const gradientStyle = gradient 
    ? `background: linear-gradient(135deg, ${gradient.join(', ')});`
    : '';
    
  // Pattern background
  const patternStyle = pattern && pattern !== 'none'
    ? backgroundPatterns[pattern] || ''
    : '';
  
  // Flip card structure
  const isFlipCard = cardStyle.hoverEffect === 'flip' || interaction?.flipCard;
  
  const cardContent = `
    <!-- Badge -->
    ${showOptions.showBadges ? generateBadge(card) : ''}
    
    <!-- Coming Soon Overlay -->
    ${comingSoon ? `
      <div class="absolute inset-0 bg-black/50 backdrop-blur-sm z-20 flex items-center justify-center">
        <span class="text-white font-semibold text-lg">Coming Soon</span>
      </div>
    ` : ''}
    
    <!-- Background Pattern -->
    ${pattern ? `
      <div class="absolute inset-0 opacity-5 -z-10" style="${patternStyle}"></div>
    ` : ''}
    
    <!-- Card Content -->
    <div class="${isFlipCard ? 'card-front' : ''} flex flex-col h-full">
      <!-- Header with Icon -->
      ${cardStyle.iconPosition === 'left' || cardStyle.iconPosition === 'right' ? `
        <div class="flex items-start ${cardStyle.iconPosition === 'right' ? 'flex-row-reverse' : ''}">
          ${showOptions.showIcons ? generateIcon(card, cardStyle, animation) : ''}
          <div class="flex-1">
      ` : ''}
      
      ${cardStyle.iconPosition === 'background' ? generateIcon(card, cardStyle, animation) : ''}
      ${cardStyle.iconPosition === 'top' || cardStyle.iconPosition === 'center' ? (showOptions.showIcons ? generateIcon(card, cardStyle, animation) : '') : ''}
      
      <!-- Image/Video -->
      ${image && !videoUrl ? `
        <div class="mb-4 -mx-6 -mt-6">
          <img src="${image}" alt="${title}" class="w-full h-48 object-cover" />
        </div>
      ` : ''}
      
      ${videoUrl ? `
        <div class="mb-4 -mx-6 -mt-6">
          <video autoplay muted loop playsinline class="w-full h-48 object-cover">
            <source src="${videoUrl}" type="video/mp4">
          </video>
        </div>
      ` : ''}
      
      <!-- Title & Description -->
      <h3 class="text-xl font-bold ${theme.text} mb-2">${title}</h3>
      <p class="text-sm ${theme.muted} mb-4 flex-grow">${description}</p>
      
      ${cardStyle.iconPosition === 'left' || cardStyle.iconPosition === 'right' ? `
          </div>
        </div>
      ` : ''}
      
      <!-- Features List -->
      ${features && features.length > 0 ? `
        <ul class="space-y-2 mb-4">
          ${features.slice(0, 3).map(feature => `
            <li class="flex items-center gap-2 text-sm ${theme.muted}">
              <svg class="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              ${feature}
            </li>
          `).join('')}
        </ul>
      ` : ''}
      
      <!-- Stats -->
      ${stats ? generateStats(stats) : ''}
      
      <!-- Tags -->
      ${tags && tags.length > 0 ? `
        <div class="flex flex-wrap gap-2 mb-4">
          ${tags.map(tag => `
            <span class="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-800 ${theme.muted}">
              ${tag}
            </span>
          `).join('')}
        </div>
      ` : ''}
      
      <!-- Actions -->
      <div class="mt-auto flex items-center justify-between">
        ${showOptions.showCTAs && cta ? `
          <button class="px-4 py-2 rounded-lg font-medium transition-colors ${
            cta.style === 'primary' ? 'bg-primary text-primary-foreground hover:bg-primary/90' :
            cta.style === 'secondary' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90' :
            cta.style === 'outline' ? 'border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground' :
            cta.style === 'ghost' ? 'text-primary hover:bg-primary/10' :
            'bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90'
          }">
            ${cta.text}
            ${cta.icon ? `<span class="ml-2">${cta.icon}</span>` : ''}
          </button>
        ` : ''}
        
        ${showOptions.showLearnMore && learnMore ? `
          <a href="${learnMore.url}" class="text-sm ${theme.accent} hover:underline inline-flex items-center gap-1">
            ${learnMore.text}
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </a>
        ` : ''}
      </div>
    </div>
    
    <!-- Back Side (for flip cards) -->
    ${isFlipCard ? `
      <div class="card-back absolute inset-0 p-6 ${variantClass} ${radiusClass} flex flex-col justify-center">
        <h4 class="text-lg font-bold ${theme.text} mb-4">More Details</h4>
        ${features && features.length > 0 ? `
          <ul class="space-y-2">
            ${features.map(feature => `
              <li class="flex items-center gap-2 text-sm ${theme.muted}">
                <span class="text-green-500">✓</span> ${feature}
              </li>
            `).join('')}
          </ul>
        ` : `
          <p class="${theme.muted}">${description}</p>
        `}
      </div>
    ` : ''}
  `;
  
  return `
    <div class="${cardClasses}"
         style="${gradientStyle} animation-delay: ${animationDelay}ms"
         data-card-id="${card.id}"
         ${featured ? 'data-featured="true"' : ''}
         ${interaction?.selectable ? 'data-selectable="true"' : ''}
         ${tilt?.enabled ? `
           data-tilt
           data-tilt-max="${tilt.maxTilt || 25}"
           data-tilt-scale="${tilt.scale || 1.05}"
           data-tilt-speed="${tilt.speed || 300}"
           ${tilt.glare ? `data-tilt-glare data-tilt-max-glare="${tilt.maxGlare || 0.5}"` : ''}
         ` : ''}>
      ${cardContent}
    </div>
  `;
}

/**
 * Generate layout container
 */
function generateLayoutContainer(
  cards: FeatureCard[],
  layout: any,
  cardStyle: any,
  animation: any,
  interaction: any,
  theme: any,
  showOptions: any
): string {
  const layoutType = layout.type || 'grid';
  
  switch (layoutType) {
    case 'grid':
      const cols = layout.columns || { mobile: 1, tablet: 2, desktop: 3 };
      const gapClasses = {
        none: 'gap-0',
        sm: 'gap-4',
        md: 'gap-6',
        lg: 'gap-8',
        xl: 'gap-12'
      };
      const gapClass = gapClasses[layout.gap || 'lg'];
      
      return `
        <div class="grid ${gapClass} grid-cols-${cols.mobile} sm:grid-cols-${cols.tablet} lg:grid-cols-${cols.desktop}">
          ${cards.map((card, index) => generateFeatureCard(card, index, cardStyle, animation, interaction, theme, showOptions)).join('')}
        </div>
      `;
      
    case 'masonry':
      return `
        <div class="columns-1 sm:columns-2 lg:columns-3 gap-6">
          ${cards.map((card, index) => `
            <div class="break-inside-avoid mb-6">
              ${generateFeatureCard(card, index, cardStyle, animation, interaction, theme, showOptions)}
            </div>
          `).join('')}
        </div>
      `;
      
    case 'carousel':
      return `
        <div class="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4">
          ${cards.map((card, index) => `
            <div class="flex-shrink-0 snap-center w-80">
              ${generateFeatureCard(card, index, cardStyle, animation, interaction, theme, showOptions)}
            </div>
          `).join('')}
        </div>
      `;
      
    case 'bento':
      return `
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          ${cards.map((card, index) => {
            const sizes = ['col-span-1 row-span-1', 'col-span-2 row-span-1', 'col-span-1 row-span-2', 'col-span-2 row-span-2'];
            const size = card.featured ? sizes[3] : sizes[index % 3];
            return `
              <div class="${size}">
                ${generateFeatureCard(card, index, cardStyle, animation, interaction, theme, showOptions)}
              </div>
            `;
          }).join('')}
        </div>
      `;
      
    case 'hexagon':
      return `
        <div class="hexagon-grid">
          ${cards.map((card, index) => `
            <div class="hexagon-item">
              ${generateFeatureCard(card, index, cardStyle, animation, interaction, theme, showOptions)}
            </div>
          `).join('')}
        </div>
      `;
      
    case 'circular':
      const radius = 250;
      const angleStep = (2 * Math.PI) / cards.length;
      
      return `
        <div class="relative mx-auto" style="width: 600px; height: 600px;">
          ${cards.map((card, index) => {
            const angle = angleStep * index - Math.PI / 2;
            const x = 300 + radius * Math.cos(angle);
            const y = 300 + radius * Math.sin(angle);
            
            return `
              <div class="absolute w-48" style="left: ${x}px; top: ${y}px; transform: translate(-50%, -50%);">
                ${generateFeatureCard(card, index, cardStyle, animation, interaction, theme, showOptions)}
              </div>
            `;
          }).join('')}
        </div>
      `;
      
    case 'stacked':
      return `
        <div class="relative">
          ${cards.map((card, index) => `
            <div class="relative ${index > 0 ? 'mt-4' : ''}" 
                 style="z-index: ${cards.length - index}; transform: translateY(${index * 20}px) scale(${1 - index * 0.02});">
              ${generateFeatureCard(card, index, cardStyle, animation, interaction, theme, showOptions)}
            </div>
          `).join('')}
        </div>
      `;
      
    default:
      return '';
  }
}

/**
 * Generate HTML template for Interactive Feature Cards component
 */
export const featureCardsTemplate = (props: FeatureCardsProps): string => {
  const {
    title,
    subtitle,
    tagline,
    cards,
    layout = { type: 'grid' },
    cardStyle = { variant: 'solid' },
    animation = { enabled: true, type: 'fade', stagger: 100 },
    interaction = {},
    background = { type: 'none' },
    theme = 'light',
    showNumbers = false,
    showBadges = true,
    showIcons = true,
    showCTAs = true,
    showLearnMore = false,
    containerClassName = '',
    sectionId = 'features',
    className = ''
  } = props;
  
  // Get theme styles
  const themeStyle = themeVariants[theme] || themeVariants.light;
  
  // Build container classes
  const containerClasses = [
    themeStyle.container,
    'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24',
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Show options
  const showOptions = {
    showNumbers,
    showBadges,
    showIcons,
    showCTAs,
    showLearnMore
  };
  
  // Background
  const bgStyle = background.type !== 'none' && background.pattern
    ? backgroundPatterns[background.pattern] || ''
    : '';
    
  return `
    <!-- Interactive Feature Cards Section -->
    <section id="${sectionId}"
             class="${containerClasses}"
             data-nexite-component="feature-cards"
             data-nexite-layout="${layout.type}"
             data-nexite-version="1.0.0"
             role="region"
             aria-label="Features">
      
      <!-- Background -->
      ${background.type !== 'none' ? `
        <div class="absolute inset-0 -z-10 ${background.blur ? 'backdrop-blur-sm' : ''}"
             style="${bgStyle} opacity: ${background.opacity || 0.1}">
        </div>
      ` : ''}
      
      <!-- Header -->
      ${title || subtitle || tagline ? `
        <div class="text-center mb-12 lg:mb-16">
          ${tagline ? `
            <p class="text-sm font-medium ${themeStyle.accent} uppercase tracking-wide mb-2">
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
      
      <!-- Cards Container -->
      ${generateLayoutContainer(cards, layout, cardStyle, animation, interaction, themeStyle, showOptions)}
      
      <!-- Comparison Mode -->
      ${interaction?.comparison ? `
        <div class="fixed bottom-4 right-4 z-50 hidden" data-comparison-panel>
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-4">
            <h3 class="font-semibold mb-2">Compare Features</h3>
            <div class="flex gap-2" data-comparison-items></div>
            <button class="mt-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg">
              Compare
            </button>
          </div>
        </div>
      ` : ''}
    </section>
    
    <!-- Styles and Animations -->
    <style>
      @keyframes fade-in {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      @keyframes slide-in {
        from { opacity: 0; transform: translateX(-30px); }
        to { opacity: 1; transform: translateX(0); }
      }
      
      @keyframes scale-in {
        from { opacity: 0; transform: scale(0.8); }
        to { opacity: 1; transform: scale(1); }
      }
      
      @keyframes rotate-in {
        from { opacity: 0; transform: rotate(-10deg); }
        to { opacity: 1; transform: rotate(0); }
      }
      
      @keyframes flip-in {
        from { opacity: 0; transform: rotateY(-90deg); }
        to { opacity: 1; transform: rotateY(0); }
      }
      
      @keyframes bounce-in {
        0% { opacity: 0; transform: scale(0.3); }
        50% { transform: scale(1.05); }
        70% { transform: scale(0.9); }
        100% { opacity: 1; transform: scale(1); }
      }
      
      @keyframes float-in {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      @keyframes 3d-in {
        from { 
          opacity: 0; 
          transform: perspective(1000px) rotateX(-90deg);
        }
        to { 
          opacity: 1; 
          transform: perspective(1000px) rotateX(0);
        }
      }
      
      .animate-fade-in { animation: fade-in 0.6s ease-out forwards; opacity: 0; }
      .animate-slide-in { animation: slide-in 0.6s ease-out forwards; opacity: 0; }
      .animate-scale-in { animation: scale-in 0.5s ease-out forwards; opacity: 0; }
      .animate-rotate-in { animation: rotate-in 0.6s ease-out forwards; opacity: 0; }
      .animate-flip-in { animation: flip-in 0.7s ease-out forwards; opacity: 0; }
      .animate-bounce-in { animation: bounce-in 0.8s ease-out forwards; opacity: 0; }
      .animate-float-in { animation: float-in 0.6s ease-out forwards; opacity: 0; }
      .animate-3d-in { animation: 3d-in 0.8s ease-out forwards; opacity: 0; }
      
      /* Float animation */
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      
      /* Shake animation */
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
      }
      
      /* 3D card styles */
      .transform-style-preserve-3d {
        transform-style: preserve-3d;
      }
      
      .perspective-1000 {
        perspective: 1000px;
      }
      
      /* Flip card styles */
      .card-flip {
        transform-style: preserve-3d;
        transition: transform 0.6s;
      }
      
      .card-flip:hover {
        transform: rotateY(180deg);
      }
      
      .card-front,
      .card-back {
        backface-visibility: hidden;
      }
      
      .card-back {
        transform: rotateY(180deg);
      }
      
      /* Hexagon grid */
      .hexagon-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        grid-auto-rows: calc(200px * 0.866);
        grid-gap: 30px;
        padding-bottom: calc(200px * 0.288);
      }
      
      .hexagon-item {
        clip-path: polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%);
      }
      
      .hexagon-grid > *:nth-child(even) {
        transform: translateY(calc(200px * 0.433));
      }
      
      /* Selection state */
      [data-selectable][data-selected="true"] {
        outline: 3px solid rgb(var(--primary));
        outline-offset: 2px;
      }
      
      /* Responsive adjustments */
      @media (max-width: 640px) {
        .hexagon-grid {
          grid-template-columns: repeat(2, 1fr);
        }
        
        [data-nexite-layout="circular"] {
          transform: scale(0.6);
        }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        [data-card-id] {
          border: 2px solid currentColor;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        * {
          animation: none !important;
          transition: none !important;
        }
      }
    </style>
    
    <!-- Interactive Scripts -->
    <script>
      (function() {
        // Tilt effect
        ${cardStyle?.variant === '3d' || cards.some(c => c.tilt?.enabled) ? `
          const tiltCards = document.querySelectorAll('[data-tilt]');
          
          tiltCards.forEach(card => {
            let bounds;
            
            function rotateToMouse(e) {
              const mouseX = e.clientX;
              const mouseY = e.clientY;
              const leftX = mouseX - bounds.x;
              const topY = mouseY - bounds.y;
              const center = {
                x: leftX - bounds.width / 2,
                y: topY - bounds.height / 2
              };
              const distance = Math.sqrt(center.x**2 + center.y**2);
              
              card.style.transform = \`
                scale3d(1.07, 1.07, 1.07)
                rotate3d(
                  \${center.y / 100},
                  \${-center.x / 100},
                  0,
                  \${Math.log(distance) * 2}deg
                )
              \`;
              
              if (card.dataset.tiltGlare) {
                card.style.backgroundImage = \`
                  radial-gradient(
                    circle at \${center.x * 2 + bounds.width / 2}px \${center.y * 2 + bounds.height / 2}px,
                    rgba(255, 255, 255, \${card.dataset.tiltMaxGlare || 0.5}),
                    transparent
                  )
                \`;
              }
            }
            
            card.addEventListener('mouseenter', () => {
              bounds = card.getBoundingClientRect();
              document.addEventListener('mousemove', rotateToMouse);
            });
            
            card.addEventListener('mouseleave', () => {
              document.removeEventListener('mousemove', rotateToMouse);
              card.style.transform = '';
              card.style.backgroundImage = '';
            });
          });
        ` : ''}
        
        // Selection functionality
        ${interaction?.selectable ? `
          const selectableCards = document.querySelectorAll('[data-selectable]');
          const selectedCards = new Set();
          const maxSelections = ${interaction.maxSelections || 999};
          
          selectableCards.forEach(card => {
            card.addEventListener('click', () => {
              const cardId = card.dataset.cardId;
              
              if (selectedCards.has(cardId)) {
                selectedCards.delete(cardId);
                card.dataset.selected = 'false';
              } else if (selectedCards.size < maxSelections) {
                selectedCards.add(cardId);
                card.dataset.selected = 'true';
              }
              
              console.log('Selected cards:', Array.from(selectedCards));
            });
          });
        ` : ''}
        
        // Comparison functionality
        ${interaction?.comparison ? `
          const comparisonPanel = document.querySelector('[data-comparison-panel]');
          const comparisonItems = document.querySelector('[data-comparison-items]');
          const compareCards = [];
          
          document.querySelectorAll('[data-card-id]').forEach(card => {
            const compareBtn = document.createElement('button');
            compareBtn.className = 'absolute top-2 left-2 p-1 bg-white/80 rounded-full';
            compareBtn.innerHTML = '+';
            compareBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              const cardId = card.dataset.cardId;
              
              if (compareCards.includes(cardId)) {
                compareCards.splice(compareCards.indexOf(cardId), 1);
              } else if (compareCards.length < 3) {
                compareCards.push(cardId);
              }
              
              if (compareCards.length > 0) {
                comparisonPanel.classList.remove('hidden');
                comparisonItems.innerHTML = compareCards.map(id => \`
                  <div class="px-2 py-1 bg-gray-100 rounded">\${id}</div>
                \`).join('');
              } else {
                comparisonPanel.classList.add('hidden');
              }
            });
            card.appendChild(compareBtn);
          });
        ` : ''}
        
        // Click handlers
        ${interaction?.clickable ? `
          document.querySelectorAll('[data-card-id]').forEach(card => {
            card.addEventListener('click', () => {
              const cardId = card.dataset.cardId;
              console.log('Card clicked:', cardId);
            });
          });
        ` : ''}
        
        // Auto-rotate for 3D cards
        ${animation?.autoRotate && animation?.enable3D ? `
          const rotatingCards = document.querySelectorAll('[data-card-id]');
          let rotation = 0;
          
          setInterval(() => {
            rotation += ${animation.rotationSpeed || 1};
            rotatingCards.forEach(card => {
              card.style.transform = \`perspective(1000px) rotateY(\${rotation}deg)\`;
            });
          }, 50);
        ` : ''}
      })();
    </script>
  `.trim();
};