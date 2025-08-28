/**
 * @fileoverview Header Creative component template
 * HTML generation functions for creative agency header
 */

import { HeaderCreativeProps } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants,
  animationStyles,
  typographyStyles,
  mobileMenuStyles,
  ctaStyles,
  borderStyles,
  paddingStyles,
  containerWidths,
  funElementStyles,
  colorAnimations,
  badgeStyles
} from './variants';

/**
 * Generate logo HTML
 */
function generateLogo(logo: any, style: any): string {
  if (!logo) return '';

  const animation = logo.animation ? animationStyles.logo[logo.animation] : '';
  const colorMode = logo.colorMode === 'rainbow' ? colorAnimations.rainbow : 
                   logo.colorMode === 'gradient' ? colorAnimations.gradient : '';

  if (logo.type === 'icon' && logo.icon) {
    return `
      <a href="${logo.url || '/'}" class="flex items-center space-x-2 group">
        <span class="text-4xl ${animation} group-hover:animate-bounce">${logo.icon}</span>
        ${logo.text ? `
          <span class="${style.logo} text-2xl ${colorMode}">
            ${logo.text}
          </span>
        ` : ''}
      </a>
    `;
  }

  if (logo.type === 'image' && logo.image) {
    return `
      <a href="${logo.url || '/'}" class="block group">
        <img 
          src="${logo.image.src}" 
          alt="${logo.image.alt || 'Logo'}"
          class="h-10 ${animation} group-hover:scale-110 transform transition-transform"
          ${logo.image.width ? `width="${logo.image.width}"` : ''}
          ${logo.image.height ? `height="${logo.image.height}"` : ''}
        >
      </a>
    `;
  }

  if (logo.type === 'animated') {
    return `
      <a href="${logo.url || '/'}" class="relative group">
        <span class="${style.logo} text-3xl font-black ${animation} ${colorMode}">
          ${logo.text?.split('').map((char: string, i: number) => 
            `<span class="inline-block hover:animate-bounce" style="animation-delay: ${i * 0.1}s">${char}</span>`
          ).join('') || 'CREATIVE'}
        </span>
      </a>
    `;
  }

  if (logo.type === 'morphing') {
    return `
      <a href="${logo.url || '/'}" class="relative">
        <svg class="w-32 h-12" viewBox="0 0 128 48">
          <defs>
            <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#8B5CF6;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#EC4899;stop-opacity:1" />
            </linearGradient>
          </defs>
          <text x="0" y="36" class="text-4xl font-black" fill="url(#logo-gradient)">
            ${logo.text || 'CREATE'}
          </text>
        </svg>
      </a>
    `;
  }

  return `
    <a href="${logo.url || '/'}" class="group">
      <span class="${style.logo} text-2xl lg:text-3xl ${animation} ${colorMode} group-hover:scale-105 transform transition-transform inline-block">
        ${logo.text || 'Creative'}
      </span>
    </a>
  `;
}

/**
 * Generate navigation HTML
 */
function generateNavigation(navigation: any[], style: any): string {
  if (!navigation || navigation.length === 0) return '';

  return navigation.map((item, index) => {
    const hoverEffect = item.hoverEffect ? animationStyles.hover[item.hoverEffect] : '';
    const itemClass = item.active ? style.navItemActive : style.navItem;
    const customColor = item.color ? `style="color: ${item.color}"` : '';
    
    return `
      <a 
        href="${item.url || '#'}" 
        class="${itemClass} ${hoverEffect} relative group"
        ${customColor}
        style="animation-delay: ${index * 0.1}s"
      >
        ${item.emoji ? `<span class="mr-1">${item.emoji}</span>` : ''}
        ${item.label}
        ${item.badge ? `
          <span class="${badgeStyles[item.badge.animated ? 'animated' : 'default']} ${
            item.badge.color === 'gradient' ? badgeStyles.gradient : `bg-${item.badge.color || 'purple'}-500 text-white`
          } ml-2">
            ${item.badge.text}
          </span>
        ` : ''}
        <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
      </a>
    `;
  }).join('');
}

/**
 * Generate CTA button HTML
 */
function generateCTA(cta: any, style: any): string {
  if (!cta) return '';

  const buttonStyle = ctaStyles[cta.style || 'gradient'];
  const animation = cta.animation ? animationStyles.cta[cta.animation] : '';
  
  return `
    <a 
      href="${cta.url}" 
      class="${buttonStyle} ${animation} inline-flex items-center space-x-2 font-medium transform hover:scale-105 transition-all duration-300 relative overflow-hidden group"
    >
      ${cta.particles ? `
        <span class="absolute inset-0 pointer-events-none">
          <span class="particle-1"></span>
          <span class="particle-2"></span>
          <span class="particle-3"></span>
        </span>
      ` : ''}
      ${cta.icon ? `<span class="text-lg">${cta.icon}</span>` : ''}
      <span class="relative z-10">${cta.text}</span>
      <span class="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></span>
    </a>
  `;
}

/**
 * Generate background animations HTML
 */
function generateBackgroundAnimation(animation: string): string {
  if (!animation) return '';

  switch (animation) {
    case 'gradient':
      return `
        <div class="absolute inset-0 bg-gradient-to-br from-purple-400/10 via-pink-400/10 to-blue-400/10 animate-gradient-x"></div>
      `;
    case 'particles':
      return `
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <div class="particle particle-1"></div>
          <div class="particle particle-2"></div>
          <div class="particle particle-3"></div>
          <div class="particle particle-4"></div>
        </div>
      `;
    case 'waves':
      return `
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <svg class="absolute bottom-0 w-full h-16 animate-wave" preserveAspectRatio="none" viewBox="0 0 1440 100">
            <path fill="currentColor" fill-opacity="0.1" d="M0,50 C150,90 350,10 600,50 C850,90 1050,10 1300,50 C1450,70 1440,50 1440,50 L1440,100 L0,100 Z"></path>
          </svg>
        </div>
      `;
    case 'blob':
      return `
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <div class="absolute -top-10 -right-10 w-40 h-40 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div class="absolute -bottom-10 -left-10 w-40 h-40 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div class="absolute top-1/2 left-1/2 w-40 h-40 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
      `;
    default:
      return '';
  }
}

/**
 * Generate fun elements HTML
 */
function generateFunElements(funElements: any): string {
  if (!funElements) return '';

  let elements = '';

  if (funElements.emojiRain) {
    elements += `
      <div class="emoji-rain fixed inset-0 pointer-events-none z-50 hidden">
        ${['🎨', '✨', '🚀', '💡', '🎭', '🌈'].map((emoji, i) => 
          `<span class="emoji-drop" style="left: ${Math.random() * 100}%; animation-delay: ${Math.random() * 5}s">${emoji}</span>`
        ).join('')}
      </div>
    `;
  }

  if (funElements.mood) {
    const moods = {
      happy: '😊',
      creative: '🎨',
      energetic: '⚡',
      chill: '😎',
      party: '🎉'
    };
    elements += `
      <div class="fixed bottom-4 right-4 z-50">
        <span class="text-2xl animate-bounce" title="Current mood: ${funElements.mood}">
          ${moods[funElements.mood]}
        </span>
      </div>
    `;
  }

  return elements;
}

/**
 * Generate mobile menu HTML
 */
function generateMobileMenu(props: any, style: any): string {
  const { navigation, cta, mobileMenu = { style: 'slide' } } = props;
  const menuStyle = mobileMenuStyles[mobileMenu.style || 'slide'];
  
  return `
    <!-- Mobile Menu Button -->
    <button 
      id="mobile-menu-button" 
      class="relative w-10 h-10 flex items-center justify-center group"
      aria-label="Open menu"
    >
      <span class="sr-only">Open menu</span>
      <div class="space-y-1.5">
        <span class="block w-6 h-0.5 bg-purple-600 group-hover:bg-pink-600 transition-colors"></span>
        <span class="block w-6 h-0.5 bg-purple-600 group-hover:bg-pink-600 transition-colors"></span>
        <span class="block w-6 h-0.5 bg-purple-600 group-hover:bg-pink-600 transition-colors"></span>
      </div>
    </button>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="${menuStyle.container}">
      ${mobileMenu.style === 'fullscreen' || mobileMenu.style === 'creative' ? `
        <button id="close-mobile-menu" class="absolute top-8 right-8 text-white text-4xl hover:rotate-90 transform transition-transform">
          ×
        </button>
      ` : mobileMenu.style === 'slide' ? `
        <button id="close-mobile-menu" class="absolute top-4 right-4 p-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      ` : ''}
      
      <div class="${menuStyle.content}">
        ${navigation?.map((item: any, index: number) => `
          <a 
            href="${item.url || '#'}" 
            class="${menuStyle.navItem}"
            style="animation-delay: ${index * 0.1}s"
          >
            ${item.emoji ? `<span class="mr-2">${item.emoji}</span>` : ''}
            ${item.label}
          </a>
        `).join('') || ''}
        
        ${cta && (mobileMenu.style === 'fullscreen' || mobileMenu.style === 'creative') ? `
          <a href="${cta.url}" class="inline-block px-8 py-4 bg-white/20 backdrop-blur-md text-white rounded-full text-lg font-bold mt-8">
            ${cta.text}
          </a>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generate social links HTML
 */
function generateSocialLinks(social: any[]): string {
  if (!social || social.length === 0) return '';

  return `
    <div class="hidden lg:flex items-center space-x-3">
      ${social.map((item: any) => `
        <a 
          href="${item.url}" 
          class="text-gray-400 hover:text-${item.color || 'purple'}-600 transform hover:scale-125 transition-all duration-300"
          title="${item.platform}"
        >
          <span class="text-xl">${item.icon || '🔗'}</span>
        </a>
      `).join('')}
    </div>
  `;
}

/**
 * Main template function
 */
export function headerCreativeTemplate(props: HeaderCreativeProps): string {
  const {
    logo = { text: 'Creative', type: 'text' },
    navigation = [],
    cta,
    animations = { enabled: true },
    colors,
    funElements,
    variant = 'default',
    style = 'vibrant',
    theme = 'light',
    fixed = false,
    transparent = false,
    blurBackground = false,
    showBorder = true,
    borderStyle = 'solid',
    containerWidth = '7xl',
    padding = 'normal',
    typography,
    mobileMenu,
    social,
    contact,
    languages,
    darkModeToggle = false,
    soundToggle = false,
    analytics
  } = props;

  // Get variant configurations
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const themeConfig = themeVariants[theme];
  
  // Typography
  const fontStyle = typography?.font ? typographyStyles.font[typography.font] : '';
  const fontSize = typography?.size ? typographyStyles.size[typography.size] : '';
  
  // Container classes
  const containerClasses = [
    transparent ? 'bg-transparent' : themeConfig.background,
    fixed ? 'fixed top-0 left-0 right-0 z-50' : '',
    blurBackground ? themeConfig.overlay : '',
    showBorder ? borderStyles[borderStyle] : '',
    'transition-all duration-300'
  ].filter(Boolean).join(' ');

  // Wrapper classes
  const wrapperClasses = [
    containerWidths[containerWidth],
    paddingStyles[padding],
    'px-4 lg:px-8',
    layoutConfig.container,
    'relative'
  ].join(' ');

  return `
    <!-- Header Creative Component -->
    <header class="${containerClasses} ${fontStyle} ${fontSize}" ${analytics?.trackInteractions ? 'data-track="creative-header"' : ''}>
      ${animations?.enabled && animations?.background ? generateBackgroundAnimation(animations.background) : ''}
      
      <div class="${wrapperClasses}">
        <!-- Logo -->
        <div class="${layoutConfig.logo}">
          ${generateLogo(logo, styleConfig)}
        </div>
        
        <!-- Navigation -->
        <nav class="${layoutConfig.navigation}">
          ${generateNavigation(navigation, styleConfig)}
        </nav>
        
        <!-- CTA & Actions -->
        <div class="flex items-center space-x-4">
          ${generateSocialLinks(social || [])}
          
          ${languages ? `
            <select class="bg-transparent text-sm focus:outline-none cursor-pointer hidden lg:block">
              ${languages.options.map((lang: any) => `
                <option value="${lang.code}" ${lang.code === languages.current ? 'selected' : ''}>
                  ${lang.flag || ''} ${lang.label}
                </option>
              `).join('')}
            </select>
          ` : ''}
          
          ${darkModeToggle ? `
            <button id="dark-mode-toggle" class="hidden lg:block p-2 hover:bg-gray-100 rounded-full transition-colors">
              <span class="text-xl">🌙</span>
            </button>
          ` : ''}
          
          ${soundToggle ? `
            <button id="sound-toggle" class="hidden lg:block p-2 hover:bg-gray-100 rounded-full transition-colors">
              <span class="text-xl">🔊</span>
            </button>
          ` : ''}
          
          <div class="${layoutConfig.cta}">
            ${cta ? generateCTA(cta, styleConfig) : ''}
          </div>
          
          <div class="${layoutConfig.mobile}">
            ${generateMobileMenu(props, styleConfig)}
          </div>
        </div>
      </div>
    </header>

    ${generateFunElements(funElements)}

    <style>
      @keyframes gradient-x {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }
      
      @keyframes blob {
        0%, 100% { transform: translate(0px, 0px) scale(1); }
        33% { transform: translate(30px, -50px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.9); }
      }
      
      @keyframes wave {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
      }
      
      @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
      }
      
      .animate-gradient {
        background-size: 200% 200%;
        animation: gradient-x 3s ease infinite;
      }
      
      .animate-blob {
        animation: blob 7s infinite;
      }
      
      .animate-wave {
        animation: wave 3s linear infinite;
      }
      
      .animate-shake {
        animation: shake 0.5s ease-in-out infinite;
      }
      
      .animate-rainbow {
        animation: rainbow 5s linear infinite;
      }
      
      .animate-spin-slow {
        animation: spin 3s linear infinite;
      }
      
      .particle {
        position: absolute;
        width: 4px;
        height: 4px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        animation: float 6s ease-in-out infinite;
      }
      
      .particle-1 { top: 20%; left: 10%; animation-delay: 0s; }
      .particle-2 { top: 60%; left: 80%; animation-delay: 1s; }
      .particle-3 { top: 40%; left: 40%; animation-delay: 2s; }
      .particle-4 { top: 80%; left: 20%; animation-delay: 3s; }
      
      @keyframes float {
        0%, 100% { transform: translateY(0) rotate(0deg); opacity: 1; }
        50% { transform: translateY(-20px) rotate(180deg); opacity: 0.5; }
      }
      
      .emoji-drop {
        position: absolute;
        font-size: 24px;
        animation: fall 5s linear infinite;
      }
      
      @keyframes fall {
        0% { top: -50px; opacity: 1; transform: rotate(0deg); }
        100% { top: 100vh; opacity: 0; transform: rotate(360deg); }
      }
      
      .bg-size-200 {
        background-size: 200% 200%;
      }
      
      .animation-delay-2000 {
        animation-delay: 2s;
      }
      
      .animation-delay-4000 {
        animation-delay: 4s;
      }
    </style>

    <script>
      // Mobile menu toggle
      document.addEventListener('DOMContentLoaded', function() {
        const menuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        const closeButton = document.getElementById('close-mobile-menu');
        
        if (menuButton && mobileMenu) {
          menuButton.addEventListener('click', function() {
            const style = '${mobileMenu?.style || 'slide'}';
            if (style === 'slide') {
              mobileMenu.classList.remove('translate-x-full');
            } else if (style === 'fullscreen' || style === 'circular') {
              mobileMenu.classList.remove('scale-0');
            } else if (style === 'creative') {
              mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
            }
          });
        }
        
        if (closeButton && mobileMenu) {
          closeButton.addEventListener('click', function() {
            const style = '${mobileMenu?.style || 'slide'}';
            if (style === 'slide') {
              mobileMenu.classList.add('translate-x-full');
            } else if (style === 'fullscreen' || style === 'circular') {
              mobileMenu.classList.add('scale-0');
            } else if (style === 'creative') {
              mobileMenu.classList.add('opacity-0', 'pointer-events-none');
            }
          });
        }
        
        ${darkModeToggle ? `
          // Dark mode toggle
          const darkToggle = document.getElementById('dark-mode-toggle');
          if (darkToggle) {
            darkToggle.addEventListener('click', function() {
              document.documentElement.classList.toggle('dark');
              this.querySelector('span').textContent = 
                document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
            });
          }
        ` : ''}
        
        ${soundToggle ? `
          // Sound toggle
          let soundEnabled = false;
          const soundToggleBtn = document.getElementById('sound-toggle');
          if (soundToggleBtn) {
            soundToggleBtn.addEventListener('click', function() {
              soundEnabled = !soundEnabled;
              this.querySelector('span').textContent = soundEnabled ? '🔊' : '🔇';
              
              if (soundEnabled) {
                // Play a subtle click sound
                const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYLGmm98OScTgwOUarm7blmFgU7k9n1
2XwvBSh+zPLWhzYHHWq+8OegTwwMUKzp77RiGAU8lNz13n0vBCheyO7hhjQIHmp68OecSxMMUKvm7bhfGgU7k9fy1nksBSh4yPDfgzYHG2m98OacTw0OUqzn77RjGgU8k9r02H4tBCV9yu3fgjQJHWq+8OacSxMMUKvm7blmGwU6kdn12H4sBSd+yu7fgzcIHGq98OacSxIM
UKzn7blmGgU7k9n01n0sBSh+yu7egTUJHGq88OScTg0OUqzn77NgGgU7lNn02n4tBSd9y+7fgjcHHWq+8OacSxMMUKvm7bllGwU6lNn12H4tBSd9y+7fgzcHHGu88OScSw0PUqzn7blmGwU6lNn12H4tBSh+yu7egTcHHWu98OacSxIMUKzm7bllGwU6lNn12H4tBSh9y+7e
gTQJHWq88OacSxIMU6zm7bllGgU6lNn12H4tBSh+y+7egTcIHWu88OacSxIMUKzm7bllGwU6lNn12H4tBSh+y+7egTcIHWq88OacSxIMUKzm7bllGwU6lNn12H4tBSh+y+7egTcIHWu88OacSxIMUKzm7bllGwU6lNn12H4tBSh+y+7egTcIHWu88OacSxIMUKzm7bllGwU6lNn1
2H4tBSh+y+7egTcIHWu88OacSxIMUKzm7bllGwU6lNn12H4tBSh+y+7egTcIHWu88OacSxIMUKzm7bllGwU6lNn12H4tBSh+y+7egTcIHWu88uqnEABHkszuxH8yDnC47+STPAUCVazc3586Ng0yd7TlvY5eRC9FneG5p0EIDVWw4+mhUw0PXbTuvKROCg5bsN3on1sGCoPH
+/OPQAoGYrvs0IlHCBNvwOvWhDEGHnLH8N+NOAoWa7zt3JdGBBdtv+vXhTAGHnPI8N6MNwsXbL3v3JdGBBdtv+vXhTAGHnPI8N6MNwsXbL3v3JdGBBdtv+vXhTAGHnPI8N6MNwsXbL3v3JdGBBdtv+vXhTAGHnPI8N6MNwsXbL3v3JdGBBdtv+vXhTAGHnPI8N6MNwsXbL3v
3JdGBBdtv+vXhTAGHnPI8N6MNwsXbL3v3JdGBBdtv+vXhTAGHnPI8N6MNwsXbL3v3JdGBBdtv+vXhTAGHnPI8N6MNwsXbL3v3JdGBBdtv+vXhTAHIHPI8N6MNwsXbL3v3JdGBBdtv+vXhTAHIHPI8N6MNwsXbL3v3JdGBBdtv+vXhTAHIHPI8N6MNwsXbL3v3JdGBBZsv+vX
hTAHIHPI8N6MNwoVa73s3JdGBBdtv+vXhTAHIHPI8N6MNwoVa73s3JdGBBdtv+vXhTAGHnPI8N2ONgoUa73s3JdGBBdtv+vXhTAGHnPI8N2ONgoUa73s3JdGBBdtv+vXhTAGHnPI8N2ONgoUa73s3JdGBBdtv+vXhTAGHnPI8N2ONgoUa73s3JdGBBdtv+vXhTAGHnPI8N2O
NgoUa73s3JdGBBdtv+vXhTAGHnPI8N2ONgoUa73s3JdGBBdtv+vXhTAGHnPI8N2ONgoUa73s3JdGBBdtv+vXhTAGHnPI8N2ONgoUa73s3JdGBBdtv+vXhTAGHnPI8N2ONgoUa73s3JdGBBdtv+vXhTAGHnPI8N2ONgoUa73s3JdGBBdtv+vXhTAGHnPI8N2ONgkUa73s3JdG
BBdtv+vXgjMGHnLH8N+OOAoUa73s3JdGBBdtv+vXgjMGHnLH8N+OOAoUa73s3JdGBBdtv+vXgjMGHnLH8N+OOAoUa73s3JdGBBdtv+vXgjMGHnLH8N+OOAoUa73s3JdGBBdtv+vXgjMGHnLH8N+OOAoUa73s3JdGBBdtv+rWgzMGHnLH8N+OOAoUaL3r3JdGBBdtv+rWgzMG
HnLH8N+OOAoUaL3r3JdGBBdtv+rWgzMGHnLH8N+OOAoUaL3r3JdGBBdtv+rWgzMGHnLH8N+OOAoUaL3r3JdGBBdtv+rWgzMGHnLH8N+OOAoUaL3r3JdGBBdtv+rWgzMGHnLH8N+OOAoUaL3r3JdGBBdtv+rWgzMGHnLH8N+OOAoUaL3r3JdGBBdtv+rWgzMGHnLH8N+OOAoU
aL3r3JdGBBdtv+rWgzMGHnLH8N+OOAoUaL3r3JdGBBdtv+rWgzMGHnLH8N+OOAoUaL3r3JdGBBdtv+rWgzMGHnLH8N+OOAoUa73r3JdGBBdtv+rWgzMGHnLH8N+OOAoUa73r3JdGBBdtv+rWgzMGHnLH8N+OOAoUa73r3JdGBBdtv+rWgzMGHnLH8N+OOAoUa73r3JdGBBdt
v+rWgzMGHnLH8N+OOAoUa73r3JdGBBdtv+rWgzMGHnLH8N+OOAoUa73r3JdGBBdtv+rWgzMGHnLH8N+OOAoUa73r3JZGBBdtv+rWgzMGHnLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHnLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHnLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHnLH
8N+OOAoUa73r35ZFBBdtv+rWgzMGHnLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHnLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHnLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHnLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHnLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHnLH8N+OOAoUa73r
35ZFBBdtv+rWgzMGHnLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHnLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHXLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHXLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHXLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHXLH8N+OOAoUa73r35ZFBBdtv+rW
gzMGHXLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHXLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHXLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHXLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHXLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHXLH8N+OOAoUa73r35ZFBBdtv+rWgzMGHXLH8N+O');
              }
            });
          }
        ` : ''}
        
        ${funElements?.emojiRain ? `
          // Emoji rain on special events
          let emojiRainTriggered = false;
          document.querySelector('h1, ${layoutConfig.logo}')?.addEventListener('click', function() {
            if (!emojiRainTriggered) {
              const emojiRain = document.querySelector('.emoji-rain');
              if (emojiRain) {
                emojiRain.classList.remove('hidden');
                emojiRainTriggered = true;
                setTimeout(() => {
                  emojiRain.classList.add('hidden');
                  emojiRainTriggered = false;
                }, 5000);
              }
            }
          });
        ` : ''}
        
        ${funElements?.confetti ? `
          // Confetti on CTA click
          document.querySelector('${layoutConfig.cta} a')?.addEventListener('click', function(e) {
            // Simple confetti effect
            const colors = ['#8B5CF6', '#EC4899', '#10B981', '#F59E0B', '#EF4444'];
            for (let i = 0; i < 50; i++) {
              const confetti = document.createElement('div');
              confetti.style.position = 'fixed';
              confetti.style.width = '10px';
              confetti.style.height = '10px';
              confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
              confetti.style.left = this.offsetLeft + 'px';
              confetti.style.top = this.offsetTop + 'px';
              confetti.style.transform = 'translate(-50%, -50%)';
              confetti.style.pointerEvents = 'none';
              confetti.style.zIndex = '9999';
              document.body.appendChild(confetti);
              
              const angle = (Math.PI * 2 * i) / 50;
              const velocity = 5 + Math.random() * 5;
              let x = Math.cos(angle) * velocity;
              let y = Math.sin(angle) * velocity - 5;
              let opacity = 1;
              
              const animate = () => {
                x *= 0.98;
                y += 0.3;
                opacity *= 0.98;
                confetti.style.transform = \`translate(\${x * 20}px, \${y * 20}px) rotate(\${Math.random() * 360}deg)\`;
                confetti.style.opacity = opacity;
                
                if (opacity > 0.1) {
                  requestAnimationFrame(animate);
                } else {
                  confetti.remove();
                }
              };
              
              requestAnimationFrame(animate);
            }
          });
        ` : ''}
        
        ${analytics?.trackInteractions ? `
          // Track creative interactions
          document.querySelectorAll('[data-track="creative-header"] a').forEach(link => {
            link.addEventListener('click', function() {
              if (typeof gtag !== 'undefined') {
                gtag('event', 'creative_interaction', {
                  event_category: 'header_creative',
                  event_label: this.textContent.trim()
                });
              }
            });
          });
        ` : ''}
      });
    </script>
  `;
}