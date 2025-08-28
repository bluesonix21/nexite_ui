/**
 * @fileoverview Floating Cards template generator
 * Creates interactive 3D cards with hover effects
 */

import { FloatingCardsProps, FloatingCard } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  hoverEffects,
  animationClasses,
  cardSizes,
  gapClasses,
  shadowClasses
} from './variants';

/**
 * Generates card background
 */
function generateBackground(card: FloatingCard, style: string): string {
  if (card.background) {
    if (card.background.type === 'gradient') {
      return `background: ${card.background.value};`;
    } else if (card.background.type === 'image') {
      return `background-image: url('${card.background.value}'); background-size: cover; background-position: center;`;
    } else {
      return `background-color: ${card.background.value};`;
    }
  }
  
  // Default gradients based on style
  const defaultGradients = {
    modern: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    glassmorphic: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
    neumorphic: '#e0e5ec',
    brutalist: '#ffeb3b',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    neon: 'linear-gradient(135deg, #00ffff 0%, #ff00ff 100%)',
    minimal: '#ffffff',
    holographic: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
  };
  
  return `background: ${defaultGradients[style] || defaultGradients.modern};`;
}

/**
 * Generates card icon
 */
function generateIcon(icon: string | undefined, color?: string): string {
  if (!icon) return '';
  
  const iconMap: Record<string, string> = {
    'star': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>',
    'heart': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>',
    'lightning': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>',
    'rocket': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z"/>'
  };
  
  const iconContent = icon.startsWith('<') ? icon : (iconMap[icon] || iconMap['star']);
  const colorClass = color || 'text-white';
  
  return `
    <div class="mb-4">
      <svg class="w-12 h-12 ${colorClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        ${iconContent}
      </svg>
    </div>
  `;
}

/**
 * Generates badge HTML
 */
function generateBadge(badge: FloatingCard['badge']): string {
  if (!badge) return '';
  
  const variants = {
    'default': 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    'primary': 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
    'success': 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
    'warning': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
    'danger': 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
  };
  
  return `
    <span class="absolute top-4 right-4 px-3 py-1 text-xs font-semibold rounded-full 
      ${variants[badge.variant || 'default']}">
      ${badge.text}
    </span>
  `;
}

/**
 * Generates single floating card
 */
function generateCard(card: FloatingCard, props: FloatingCardsProps, index: number): string {
  const style = props.style || 'modern';
  const hoverEffect = props.hoverEffect || 'tilt';
  const cardSize = props.cardSize || 'md';
  const variant = props.variant || 'standard';
  
  const styleConfig = styleVariants[style];
  const hoverClass = hoverEffects[hoverEffect];
  const sizeClass = cardSizes[cardSize];
  const layoutConfig = layoutVariants[variant];
  
  const delay = card.delay || index * 0.1;
  const depth = card.depth || 0;
  
  // Positional styles for scattered/stacked variants
  const positionStyles = variant === 'scattered' ? `
    transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) 
      rotate(${Math.random() * 10 - 5}deg);
  ` : variant === 'stacked' ? `
    transform: translateZ(${depth * 50}px);
  ` : '';
  
  const wrapperTag = card.href ? 'a' : 'div';
  const wrapperAttrs = card.href ? `href="${card.href}"` : '';
  
  const isFlipCard = hoverEffect === 'flip';
  
  return `
    <${wrapperTag} ${wrapperAttrs}
      class="${layoutConfig.card} ${styleConfig.card} ${sizeClass} ${hoverClass} 
        ${props.shadows ? shadowClasses[props.shadowIntensity || 'medium'] : ''} 
        ${card.featured ? 'ring-2 ring-blue-500' : ''} 
        ${card.className || ''}"
      style="animation-delay: ${delay}s; ${positionStyles} ${generateBackground(card, style)}"
      data-floating-card="${card.id}"
      data-index="${index}"
      data-tilt="${hoverEffect === 'tilt' ? 'true' : 'false'}"
      ${props.onCardClick ? `onclick="${props.onCardClick}('${card.id}')"` : ''}
      ${props.onCardHover ? `onmouseenter="${props.onCardHover}('${card.id}')"` : ''}>
      
      ${isFlipCard ? `
        <!-- Flip Card Structure -->
        <div class="card-flipper">
          <div class="card-front ${styleConfig.front}">
      ` : `
        <div class="${layoutConfig.inner}">
      `}
      
        ${generateBadge(card.badge)}
        
        ${card.image && !isFlipCard ? `
          <div class="mb-4 -mx-6 -mt-6">
            <img src="${card.image}" alt="${card.title}" 
              class="w-full h-48 object-cover rounded-t-xl" />
          </div>
        ` : ''}
        
        ${card.icon ? generateIcon(card.icon, card.iconColor) : ''}
        
        <h3 class="text-xl font-bold mb-2 ${styleConfig.title}">
          ${card.title}
        </h3>
        
        ${card.description ? `
          <p class="text-sm mb-4 ${styleConfig.description}">
            ${card.description}
          </p>
        ` : ''}
        
        ${card.tags && card.tags.length > 0 ? `
          <div class="flex flex-wrap gap-2 mb-4">
            ${card.tags.map(tag => `
              <span class="px-2 py-1 text-xs font-medium ${styleConfig.tag}">
                ${tag}
              </span>
            `).join('')}
          </div>
        ` : ''}
        
        ${card.stats && card.stats.length > 0 ? `
          <div class="grid grid-cols-${Math.min(card.stats.length, 3)} gap-2 mb-4">
            ${card.stats.map(stat => `
              <div class="text-center">
                <div class="text-lg font-bold ${styleConfig.statValue}">${stat.value}</div>
                <div class="text-xs ${styleConfig.statLabel}">${stat.label}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}
        
        ${card.author ? `
          <div class="flex items-center gap-3 mt-4 pt-4 border-t ${styleConfig.border}">
            ${card.author.avatar ? `
              <img src="${card.author.avatar}" alt="${card.author.name}" 
                class="w-8 h-8 rounded-full object-cover" />
            ` : ''}
            <div>
              <p class="text-sm font-medium ${styleConfig.authorName}">${card.author.name}</p>
              ${card.author.role ? `
                <p class="text-xs ${styleConfig.authorRole}">${card.author.role}</p>
              ` : ''}
            </div>
          </div>
        ` : ''}
        
        ${card.cta && !isFlipCard ? `
          <button class="mt-4 px-4 py-2 text-sm font-medium rounded-lg transition-colors
            ${card.cta.variant === 'primary' 
              ? styleConfig.ctaPrimary
              : card.cta.variant === 'outline'
              ? styleConfig.ctaOutline
              : styleConfig.ctaSecondary}">
            ${card.cta.text}
          </button>
        ` : ''}
      
      ${isFlipCard ? `
          </div>
          <div class="card-back ${styleConfig.back}">
            ${card.content ? `
              <div class="prose prose-sm">
                ${card.content}
              </div>
            ` : `
              <p class="text-center">
                ${card.description || 'Learn more about ' + card.title}
              </p>
            `}
            ${card.cta ? `
              <button class="mt-4 px-4 py-2 text-sm font-medium rounded-lg
                ${styleConfig.ctaPrimary}">
                ${card.cta.text}
              </button>
            ` : ''}
          </div>
        </div>
      ` : `
        </div>
      `}
      
      ${props.glow ? `
        <div class="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity
          blur-xl bg-gradient-to-r ${props.glowColor || 'from-blue-400 to-purple-400'}"></div>
      ` : ''}
    </${wrapperTag}>
  `;
}

/**
 * Generates particles background
 */
function generateParticles(props: FloatingCardsProps): string {
  if (!props.particles?.enabled) return '';
  
  const particleCount = props.particles.density === 'high' ? 50 : props.particles.density === 'medium' ? 30 : 15;
  const particleType = props.particles.type || 'stars';
  const particleColor = props.particles.color || 'rgba(255, 255, 255, 0.5)';
  
  return `
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      ${Array.from({ length: particleCount }, (_, i) => `
        <div class="particle particle-${particleType}" 
          style="
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
            animation-duration: ${10 + Math.random() * 20}s;
            width: ${particleType === 'stars' ? '2px' : '4px'};
            height: ${particleType === 'stars' ? '2px' : '4px'};
            background: ${particleColor};
            ${particleType === 'stars' ? 'border-radius: 50%;' : ''}
          ">
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Generates JavaScript for 3D effects
 */
function generateScript(props: FloatingCardsProps): string {
  if (!props.mouseTracking && props.hoverEffect !== 'tilt') return '';
  
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-floating-cards]');
        const cards = container.querySelectorAll('[data-floating-card]');
        
        ${props.hoverEffect === 'tilt' ? `
          // 3D Tilt Effect
          cards.forEach(card => {
            if (card.dataset.tilt !== 'true') return;
            
            card.addEventListener('mousemove', (e) => {
              const rect = card.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              
              const centerX = rect.width / 2;
              const centerY = rect.height / 2;
              
              const rotateX = (y - centerY) / 10;
              const rotateY = (centerX - x) / 10;
              
              card.style.transform = \`perspective(1000px) rotateX(\${rotateX}deg) rotateY(\${rotateY}deg) scale(1.05)\`;
            });
            
            card.addEventListener('mouseleave', () => {
              card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            });
          });
        ` : ''}
        
        ${props.mouseTracking ? `
          // Mouse tracking for parallax
          container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            
            cards.forEach((card, index) => {
              const depth = parseFloat(card.dataset.index) || 0;
              const moveX = (x - 0.5) * depth * 20;
              const moveY = (y - 0.5) * depth * 20;
              
              card.style.transform = \`translate(\${moveX}px, \${moveY}px)\`;
            });
          });
        ` : ''}
        
        ${props.autoRotate ? `
          // Auto-rotate animation
          let rotation = 0;
          const speed = ${props.rotationSpeed === 'fast' ? 2 : props.rotationSpeed === 'slow' ? 0.5 : 1};
          
          function rotate() {
            rotation += speed;
            cards.forEach((card, index) => {
              const angle = (rotation + index * (360 / cards.length)) * Math.PI / 180;
              const x = Math.cos(angle) * 100;
              const z = Math.sin(angle) * 100;
              
              card.style.transform = \`translateX(\${x}px) translateZ(\${z}px)\`;
            });
            
            requestAnimationFrame(rotate);
          }
          
          rotate();
        ` : ''}
        
        ${props.blurOthers ? `
          // Blur non-hovered cards
          cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
              cards.forEach(otherCard => {
                if (otherCard !== card) {
                  otherCard.style.filter = 'blur(2px)';
                  otherCard.style.opacity = '0.7';
                }
              });
            });
            
            card.addEventListener('mouseleave', () => {
              cards.forEach(otherCard => {
                otherCard.style.filter = '';
                otherCard.style.opacity = '';
              });
            });
          });
        ` : ''}
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function floatingCardsTemplate(props: FloatingCardsProps): string {
  const variant = props.variant || 'standard';
  const style = props.style || 'modern';
  const animation = props.animation || 'float';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'xl';
  const gap = props.gap || 'normal';
  const columns = props.columns || 3;
  
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const animationClass = animationClasses[animation];
  const gapClass = gapClasses[gap];
  
  const paddingClasses = {
    'none': '',
    'sm': 'py-8 px-4',
    'md': 'py-12 px-6',
    'lg': 'py-16 px-8',
    'xl': 'py-20 px-12'
  };
  
  const maxWidthClasses = {
    'md': 'max-w-3xl',
    'lg': 'max-w-5xl',
    'xl': 'max-w-7xl',
    '2xl': 'max-w-[1536px]',
    'full': 'max-w-full'
  };
  
  const gridColumns = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
    6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6'
  };
  
  const backgroundStyles = props.background ? {
    'color': `background-color: ${props.background.value}`,
    'gradient': `background: ${props.background.value}`,
    'pattern': `background-image: url('${props.background.value}')`,
    'animated': `background: ${props.background.value}; animation: gradient-shift 10s ease infinite;`
  }[props.background.type] : '';
  
  // Filter cards if needed
  let displayCards = props.cards;
  if (props.filters?.enabled && props.filters.activeCategory) {
    displayCards = props.cards.filter(card => 
      card.tags?.includes(props.filters!.activeCategory!)
    );
  }
  
  return `
    <section id="${props.sectionId || 'floating-cards'}" 
      class="${paddingClasses[padding]} ${styleConfig.container} ${props.containerClassName || ''} 
        ${props.perspective ? 'perspective-1000' : ''}"
      style="${backgroundStyles}"
      data-floating-cards>
      
      ${generateParticles(props)}
      
      <div class="${maxWidthClasses[maxWidth]} mx-auto relative">
        ${props.title || props.subtitle || props.description ? `
          <div class="text-center mb-12 lg:mb-16">
            ${props.subtitle ? `
              <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                ${props.subtitle}
              </p>
            ` : ''}
            ${props.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 ${styleConfig.heading}">
                ${props.title}
              </h2>
            ` : ''}
            ${props.description ? `
              <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                ${props.description}
              </p>
            ` : ''}
          </div>
        ` : ''}
        
        ${props.filters?.enabled ? `
          <div class="flex flex-wrap items-center justify-center gap-2 mb-8">
            <button 
              class="px-4 py-2 text-sm font-medium rounded-full transition-colors
                ${!props.filters.activeCategory 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}"
              data-filter="all">
              All
            </button>
            ${props.filters.categories.map(cat => `
              <button 
                class="px-4 py-2 text-sm font-medium rounded-full transition-colors
                  ${props.filters?.activeCategory === cat 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'}"
                data-filter="${cat}">
                ${cat}
              </button>
            `).join('')}
          </div>
        ` : ''}
        
        <div class="${layoutConfig.container} ${variant === 'grid' ? `grid ${gridColumns[columns]} ${gapClass}` : ''} 
          ${animationClass} ${props.gridClassName || ''}">
          ${displayCards.map((card, index) => generateCard(card, props, index)).join('')}
        </div>
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-20px); }
      }
      
      @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
      
      @keyframes wave {
        0% { transform: translateX(0) translateY(0); }
        25% { transform: translateX(10px) translateY(-10px); }
        50% { transform: translateX(0) translateY(0); }
        75% { transform: translateX(-10px) translateY(-10px); }
        100% { transform: translateX(0) translateY(0); }
      }
      
      @keyframes orbit {
        from { transform: rotate(0deg) translateX(100px) rotate(0deg); }
        to { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
      }
      
      @keyframes gradient-shift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }
      
      .perspective-1000 {
        perspective: 1000px;
      }
      
      .card-flipper {
        transition: transform 0.6s;
        transform-style: preserve-3d;
        position: relative;
        height: 100%;
      }
      
      .group:hover .card-flipper {
        transform: rotateY(180deg);
      }
      
      .card-front, .card-back {
        -webkit-backface-visibility: hidden;
        backface-visibility: hidden;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
      }
      
      .card-back {
        transform: rotateY(180deg);
      }
      
      .particle {
        position: absolute;
        animation: particle-float 20s infinite linear;
      }
      
      @keyframes particle-float {
        from { transform: translateY(100vh) rotate(0deg); }
        to { transform: translateY(-100vh) rotate(360deg); }
      }
    </style>
  `;
}