/**
 * @fileoverview Parallax Hero template generator
 * Creates hero sections with parallax scrolling effects
 */

import { ParallaxHeroProps, ParallaxLayer, CTAButton } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  heightPresets,
  paddingPresets,
  particleConfigs,
  scrollIndicatorStyles,
  textAnimations
} from './variants';

/**
 * Generates parallax layer HTML
 */
function generateLayer(layer: ParallaxLayer, index: number): string {
  const positionX = layer.position?.x || '50%';
  const positionY = layer.position?.y || '50%';
  const width = layer.size?.width || 'auto';
  const height = layer.size?.height || 'auto';
  
  const baseClasses = `absolute ${layer.className || ''}`;
  const style = `
    left: ${positionX};
    top: ${positionY};
    transform: translate(-50%, -50%);
    width: ${width};
    height: ${height};
    opacity: ${layer.opacity || 1};
    ${layer.blur ? `filter: blur(${layer.blur}px);` : ''}
    z-index: ${layer.depth};
  `;
  
  const animationClass = layer.animation ? `animate-${layer.animation.type}` : '';
  const responsiveClasses = `
    ${layer.responsive?.mobile === false ? 'hidden sm:block' : ''}
    ${layer.responsive?.tablet === false ? 'hidden lg:block' : ''}
    ${layer.responsive?.desktop === false ? 'lg:hidden' : ''}
  `;
  
  switch (layer.type) {
    case 'image':
      return `
        <div class="${baseClasses} ${animationClass} ${responsiveClasses}"
          style="${style}"
          data-parallax-layer="${layer.id}"
          data-parallax-speed="${layer.speed}">
          <img src="${layer.content}" alt="" class="w-full h-full object-cover" />
        </div>
      `;
      
    case 'video':
      return `
        <div class="${baseClasses} ${animationClass} ${responsiveClasses}"
          style="${style}"
          data-parallax-layer="${layer.id}"
          data-parallax-speed="${layer.speed}">
          <video autoplay muted loop playsinline class="w-full h-full object-cover">
            <source src="${layer.content}" type="video/mp4">
          </video>
        </div>
      `;
      
    case 'text':
      return `
        <div class="${baseClasses} ${animationClass} ${responsiveClasses} text-center"
          style="${style}"
          data-parallax-layer="${layer.id}"
          data-parallax-speed="${layer.speed}">
          ${layer.content}
        </div>
      `;
      
    case 'shape':
      return `
        <div class="${baseClasses} ${animationClass} ${responsiveClasses}"
          style="${style}"
          data-parallax-layer="${layer.id}"
          data-parallax-speed="${layer.speed}">
          <div class="w-full h-full ${layer.content}"></div>
        </div>
      `;
      
    case 'particle':
      return `
        <div class="${baseClasses} ${responsiveClasses}"
          style="${style}"
          data-parallax-layer="${layer.id}"
          data-parallax-speed="${layer.speed}"
          data-particle-container>
        </div>
      `;
      
    default:
      return `
        <div class="${baseClasses} ${animationClass} ${responsiveClasses}"
          style="${style}"
          data-parallax-layer="${layer.id}"
          data-parallax-speed="${layer.speed}">
          ${layer.content}
        </div>
      `;
  }
}

/**
 * Generates CTA buttons
 */
function generateButtons(buttons: CTAButton[], style: any): string {
  if (!buttons || buttons.length === 0) return '';
  
  return buttons.map(button => {
    const variant = style.button[button.variant || 'primary'];
    const sizeClasses = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
      xl: 'px-10 py-5 text-xl'
    };
    const size = sizeClasses[button.size || 'md'];
    
    return `
      <a href="${button.href}" 
        class="${variant} ${size} inline-flex items-center gap-2 ${button.className || ''}"
        ${button.variant === 'gradient' ? 'data-gradient-button' : ''}>
        ${button.icon && button.iconPosition === 'left' ? `
          <span>${button.icon}</span>
        ` : ''}
        ${button.text}
        ${button.icon && button.iconPosition === 'right' ? `
          <span>${button.icon}</span>
        ` : ''}
      </a>
    `;
  }).join('');
}

/**
 * Generates particles
 */
function generateParticles(config: any): string {
  if (!config || !config.enabled) return '';
  
  const particleConfig = particleConfigs[config.type] || particleConfigs.stars;
  const particles = [];
  
  for (let i = 0; i < config.count; i++) {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = Math.random() * (particleConfig.size[1] - particleConfig.size[0]) + particleConfig.size[0];
    const opacity = Math.random() * (particleConfig.opacity[1] - particleConfig.opacity[0]) + particleConfig.opacity[0];
    const delay = Math.random() * 10;
    
    particles.push(`
      <div class="particle particle-${config.type}" 
        style="
          left: ${x}%;
          top: ${y}%;
          width: ${size}px;
          height: ${size}px;
          background: ${config.color || particleConfig.color};
          opacity: ${opacity};
          animation-delay: ${delay}s;
        ">
      </div>
    `);
  }
  
  return `
    <div class="absolute inset-0 overflow-hidden pointer-events-none" data-particles>
      ${particles.join('')}
    </div>
  `;
}

/**
 * Generates JavaScript for parallax effects
 */
function generateScript(props: ParallaxHeroProps): string {
  if (!props.parallaxEnabled && !props.mouseParallax && !props.gyroParallax) return '';
  
  return `
    <script>
      (function() {
        const hero = document.querySelector('[data-parallax-hero]');
        const layers = hero.querySelectorAll('[data-parallax-layer]');
        const particles = hero.querySelector('[data-particles]');
        
        let ticking = false;
        let mouseX = 0;
        let mouseY = 0;
        
        // Parallax on scroll
        ${props.parallaxEnabled ? `
          function updateParallaxScroll() {
            const scrolled = window.pageYOffset;
            const heroRect = hero.getBoundingClientRect();
            const heroCenter = heroRect.top + heroRect.height / 2;
            const windowCenter = window.innerHeight / 2;
            const offset = (heroCenter - windowCenter) / window.innerHeight;
            
            layers.forEach(layer => {
              const speed = parseFloat(layer.dataset.parallaxSpeed) || 1;
              const yPos = -(scrolled * speed * ${props.parallaxIntensity || 1});
              layer.style.transform = \`translate(-50%, calc(-50% + \${yPos}px))\`;
            });
            
            if (particles) {
              const particleSpeed = 0.5;
              particles.style.transform = \`translateY(\${scrolled * particleSpeed}px)\`;
            }
          }
          
          window.addEventListener('scroll', () => {
            if (!ticking) {
              window.requestAnimationFrame(() => {
                updateParallaxScroll();
                ticking = false;
              });
              ticking = true;
            }
          });
        ` : ''}
        
        // Mouse parallax
        ${props.mouseParallax ? `
          function updateParallaxMouse(e) {
            const heroRect = hero.getBoundingClientRect();
            mouseX = (e.clientX - heroRect.left - heroRect.width / 2) / heroRect.width;
            mouseY = (e.clientY - heroRect.top - heroRect.height / 2) / heroRect.height;
            
            layers.forEach(layer => {
              const speed = parseFloat(layer.dataset.parallaxSpeed) || 1;
              const x = mouseX * 50 * speed;
              const y = mouseY * 50 * speed;
              layer.style.transform = \`translate(calc(-50% + \${x}px), calc(-50% + \${y}px))\`;
            });
          }
          
          hero.addEventListener('mousemove', updateParallaxMouse);
          hero.addEventListener('mouseleave', () => {
            layers.forEach(layer => {
              layer.style.transform = 'translate(-50%, -50%)';
            });
          });
        ` : ''}
        
        // Gyroscope parallax (mobile)
        ${props.gyroParallax ? `
          if (window.DeviceOrientationEvent) {
            window.addEventListener('deviceorientation', (e) => {
              const x = e.gamma / 90; // -1 to 1
              const y = e.beta / 180; // -1 to 1
              
              layers.forEach(layer => {
                const speed = parseFloat(layer.dataset.parallaxSpeed) || 1;
                const translateX = x * 30 * speed;
                const translateY = y * 30 * speed;
                layer.style.transform = \`translate(calc(-50% + \${translateX}px), calc(-50% + \${translateY}px))\`;
              });
            });
          }
        ` : ''}
        
        // Text animations
        ${props.textAnimation?.enabled ? `
          const animateElements = hero.querySelectorAll('[data-animate]');
          const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
              }
            });
          }, { threshold: 0.1 });
          
          animateElements.forEach(el => observer.observe(el));
        ` : ''}
        
        // Scroll indicator click
        ${props.scrollIndicator ? `
          const scrollIndicator = hero.querySelector('[data-scroll-indicator]');
          if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
              const nextSection = hero.nextElementSibling;
              if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
              }
              ${props.onScrollDown ? `
                if (window.${props.onScrollDown}) {
                  window.${props.onScrollDown}();
                }
              ` : ''}
            });
          }
        ` : ''}
        
        // Video button
        ${props.videoButton?.enabled ? `
          const videoButton = hero.querySelector('[data-video-button]');
          if (videoButton) {
            videoButton.addEventListener('click', () => {
              // Open video modal or play video
              console.log('Play video:', '${props.videoButton?.videoUrl}');
            });
          }
        ` : ''}
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function parallaxHeroTemplate(props: ParallaxHeroProps): string {
  const layout = props.layout || 'centered';
  const style = props.style || 'modern';
  const height = props.height || 'screen';
  const padding = props.padding || 'lg';
  const alignment = props.alignment || 'left';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const heightClass = typeof height === 'string' && height in heightPresets 
    ? heightPresets[height as keyof typeof heightPresets] 
    : height;
  const paddingClass = paddingPresets[padding];
  
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
    justify: 'text-justify'
  };
  
  const titleTag = props.titleTag || 'h1';
  const TitleTag = titleTag;
  
  return `
    <section id="${props.sectionId || 'parallax-hero'}" 
      class="relative overflow-hidden ${heightClass} ${paddingClass} ${styleConfig.container} 
        ${props.containerClassName || ''}"
      style="${props.minHeight ? `min-height: ${props.minHeight}` : ''}; 
             ${props.maxHeight ? `max-height: ${props.maxHeight}` : ''};"
      data-parallax-hero>
      
      ${props.backgroundImage ? `
        <div class="absolute inset-0 z-0">
          <img src="${props.backgroundImage}" alt="" 
            class="w-full h-full object-cover" />
        </div>
      ` : ''}
      
      ${props.backgroundVideo ? `
        <div class="absolute inset-0 z-0">
          <video autoplay muted loop playsinline class="w-full h-full object-cover">
            <source src="${props.backgroundVideo}" type="video/mp4">
          </video>
        </div>
      ` : ''}
      
      ${props.backgroundColor ? `
        <div class="absolute inset-0 z-0" 
          style="background: ${props.backgroundColor}"></div>
      ` : ''}
      
      ${props.layers ? props.layers.map((layer, index) => generateLayer(layer, index)).join('') : ''}
      
      ${props.particles ? generateParticles(props.particles) : ''}
      
      ${props.overlay?.enabled ? `
        <div class="${layoutConfig.overlay} ${styleConfig.overlay} z-10"
          style="opacity: ${props.overlay.opacity}; 
                 ${props.overlay.type === 'gradient' ? `background: ${props.overlay.value}` : ''};
                 ${props.overlay.type === 'color' ? `background-color: ${props.overlay.value}` : ''};
                 ${props.overlay.blendMode ? `mix-blend-mode: ${props.overlay.blendMode}` : ''};">
        </div>
      ` : ''}
      
      <div class="${layoutConfig.container} relative z-20 h-full">
        <div class="${layoutConfig.content} ${alignmentClasses[alignment]} ${props.contentClassName || ''}">
          
          ${props.badge ? `
            <span class="inline-block px-3 py-1 mb-4 text-sm font-semibold rounded-full
              ${props.badge.variant === 'primary' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' :
                props.badge.variant === 'success' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                props.badge.variant === 'warning' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' :
                props.badge.variant === 'danger' ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' :
                'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}"
              ${props.textAnimation?.enabled ? 'data-animate' : ''}>
              ${props.badge.text}
            </span>
          ` : ''}
          
          ${props.subtitle ? `
            <p class="${layoutConfig.subtitle} ${styleConfig.subtitle}"
              ${props.textAnimation?.enabled ? 'data-animate data-delay="100"' : ''}>
              ${props.subtitle}
            </p>
          ` : ''}
          
          <${TitleTag} class="${layoutConfig.title} ${styleConfig.title} 
            text-4xl lg:text-5xl xl:text-6xl ${props.titleClassName || ''}"
            ${props.textAnimation?.enabled ? 'data-animate data-delay="200"' : ''}>
            ${props.title}
          </${TitleTag}>
          
          ${props.description ? `
            <p class="${layoutConfig.description} ${styleConfig.description} text-lg"
              ${props.textAnimation?.enabled ? 'data-animate data-delay="300"' : ''}>
              ${props.description}
            </p>
          ` : ''}
          
          ${props.features && props.features.length > 0 ? `
            <ul class="flex flex-wrap gap-4 mb-8 ${alignment === 'center' ? 'justify-center' : ''}"
              ${props.textAnimation?.enabled ? 'data-animate data-delay="400"' : ''}>
              ${props.features.map(feature => `
                <li class="flex items-center gap-2 ${styleConfig.description}">
                  <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  ${feature}
                </li>
              `).join('')}
            </ul>
          ` : ''}
          
          ${props.buttons && props.buttons.length > 0 ? `
            <div class="${layoutConfig.buttons}"
              ${props.textAnimation?.enabled ? 'data-animate data-delay="500"' : ''}>
              ${generateButtons(props.buttons, styleConfig)}
            </div>
          ` : ''}
          
          ${props.videoButton?.enabled ? `
            <button class="inline-flex items-center gap-3 mt-6 group"
              data-video-button
              ${props.textAnimation?.enabled ? 'data-animate data-delay="600"' : ''}>
              <div class="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <svg class="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                </svg>
              </div>
              ${props.videoButton.text ? `
                <span class="${styleConfig.description}">${props.videoButton.text}</span>
              ` : ''}
            </button>
          ` : ''}
          
          ${props.stats && props.stats.length > 0 ? `
            <div class="grid grid-cols-2 md:grid-cols-${props.stats.length} gap-8 mt-12"
              ${props.textAnimation?.enabled ? 'data-animate data-delay="700"' : ''}>
              ${props.stats.map(stat => `
                <div class="${alignment === 'center' ? 'text-center' : ''}">
                  <div class="text-3xl font-bold ${styleConfig.title}">${stat.value}</div>
                  <div class="text-sm ${styleConfig.description}">${stat.label}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
          
          ${props.socialLinks && props.socialLinks.length > 0 ? `
            <div class="flex gap-4 mt-8 ${alignment === 'center' ? 'justify-center' : ''}"
              ${props.textAnimation?.enabled ? 'data-animate data-delay="800"' : ''}>
              ${props.socialLinks.map(link => `
                <a href="${link.url}" 
                  class="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
                  target="_blank" rel="noopener noreferrer">
                  ${link.icon || link.platform}
                </a>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>
      
      ${props.scrollIndicator ? `
        <button class="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 ${styleConfig.scrollIndicator} cursor-pointer"
          data-scroll-indicator>
          ${scrollIndicatorStyles[props.scrollIndicatorStyle || 'arrow']}
        </button>
      ` : ''}
    </section>
    
    ${generateScript(props)}
    
    <style>
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-20px); }
      }
      
      @keyframes rotate-float {
        0% { transform: rotate(0deg) translateY(0); }
        50% { transform: rotate(180deg) translateY(-20px); }
        100% { transform: rotate(360deg) translateY(0); }
      }
      
      @keyframes twinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
      }
      
      @keyframes fall {
        from { transform: translateY(-100vh); }
        to { transform: translateY(100vh); }
      }
      
      @keyframes glow-move {
        0%, 100% { 
          opacity: 0.4;
          transform: translate(0, 0);
        }
        25% { 
          opacity: 1;
          transform: translate(10px, -10px);
        }
        50% { 
          opacity: 0.6;
          transform: translate(-10px, 10px);
        }
        75% { 
          opacity: 0.8;
          transform: translate(5px, 5px);
        }
      }
      
      @keyframes scroll {
        0% { top: 8px; opacity: 1; }
        100% { top: 20px; opacity: 0; }
      }
      
      .animate-float { animation: float 6s ease-in-out infinite; }
      .animate-rotate { animation: rotate-float 10s linear infinite; }
      .animate-scale { animation: pulse 2s ease-in-out infinite; }
      .animate-fade { animation: fade-in 1s ease-out; }
      .animate-slide { animation: slide-up 1s ease-out; }
      
      .particle-stars { 
        border-radius: 50%;
        animation: twinkle 3s ease-in-out infinite;
      }
      
      .particle-snow {
        border-radius: 50%;
        animation: fall 10s linear infinite;
      }
      
      .particle-bubbles {
        border-radius: 50%;
        animation: float 8s ease-in-out infinite;
      }
      
      .particle-fireflies {
        border-radius: 50%;
        box-shadow: 0 0 10px currentColor;
        animation: glow-move 6s ease-in-out infinite;
      }
      
      .particle-geometric {
        clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
        animation: rotate-float 20s linear infinite;
      }
      
      ${props.textAnimation?.enabled ? `
        [data-animate] {
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.8s ease-out;
        }
        
        [data-animate].animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        
        [data-delay="100"] { transition-delay: 0.1s; }
        [data-delay="200"] { transition-delay: 0.2s; }
        [data-delay="300"] { transition-delay: 0.3s; }
        [data-delay="400"] { transition-delay: 0.4s; }
        [data-delay="500"] { transition-delay: 0.5s; }
        [data-delay="600"] { transition-delay: 0.6s; }
        [data-delay="700"] { transition-delay: 0.7s; }
        [data-delay="800"] { transition-delay: 0.8s; }
      ` : ''}
      
      .clip-path-tech {
        clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
      }
    </style>
  `;
}