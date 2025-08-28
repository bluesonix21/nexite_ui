/**
 * @fileoverview Header Minimal component template
 * HTML generation functions for clean minimalist header
 */

import { HeaderMinimalProps } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants,
  paddingStyles,
  containerWidths,
  typographyStyles,
  animationStyles,
  spacingStyles,
  mobileMenuStyles,
  borderStyles,
  ctaStyles,
  logoSizes,
  navItemStyles
} from './variants';

/**
 * Generate logo HTML
 */
function generateLogo(logo: any, style: any, typography: any): string {
  if (!logo) return '';

  const size = logoSizes[logo.size || 'medium'];
  const weight = typographyStyles.weight[logo.weight || typography?.weight || 'normal'];
  
  if (logo.type === 'image' && logo.image) {
    return `
      <a href="${logo.url || '/'}" class="block">
        <img 
          src="${logo.image.src}" 
          alt="${logo.image.alt || 'Logo'}"
          class="h-6 md:h-8"
          ${logo.image.width ? `width="${logo.image.width}"` : ''}
          ${logo.image.height ? `height="${logo.image.height}"` : ''}
        >
      </a>
    `;
  }

  if (logo.type === 'wordmark') {
    return `
      <a href="${logo.url || '/'}" class="${style.logo} ${size} ${weight} ${
        typography?.letterSpacing ? typographyStyles.letterSpacing[typography.letterSpacing] : ''
      } ${typography?.textTransform ? typographyStyles.textTransform[typography.textTransform] : ''}">
        ${logo.text?.split('').map((char: string, i: number) => 
          `<span class="inline-block ${i === 0 ? 'text-black' : ''}">${char}</span>`
        ).join('') || 'LOGO'}
      </a>
    `;
  }

  return `
    <a href="${logo.url || '/'}" class="${style.logo} ${size} ${weight} ${
      typography?.letterSpacing ? typographyStyles.letterSpacing[typography.letterSpacing] : ''
    } ${typography?.textTransform ? typographyStyles.textTransform[typography.textTransform] : ''}">
      ${logo.text || 'LOGO'}
    </a>
  `;
}

/**
 * Generate navigation HTML
 */
function generateNavigation(navigation: any[], style: any, spacing: any, typography: any, animation: any): string {
  if (!navigation || navigation.length === 0) return '';

  const navSpacing = spacingStyles.navItems[spacing?.navItems || 'normal'];
  const itemAnimation = animationStyles.hover[animation?.hover || 'none'];
  const transition = animationStyles.transition[animation?.transition || 'normal'];
  
  return `
    <nav class="flex items-center ${navSpacing}">
      ${navigation.map(item => {
        const itemClass = item.active ? style.navItemActive : style.navItem;
        const itemStyle = navItemStyles[item.style || 'normal'];
        
        return `
          <a href="${item.url || '#'}" class="${itemClass} ${itemStyle} ${itemAnimation} ${transition} ${
            typography?.textTransform ? typographyStyles.textTransform[typography.textTransform] : ''
          } ${typography?.letterSpacing ? typographyStyles.letterSpacing[typography.letterSpacing] : ''} text-sm">
            ${item.label}
          </a>
        `;
      }).join('')}
    </nav>
  `;
}

/**
 * Generate CTA button HTML
 */
function generateCTA(cta: any, style: any): string {
  if (!cta) return '';

  const size = ctaStyles.size[cta.size || 'medium'];
  const buttonStyle = 
    cta.style === 'text' ? style.ctaText :
    cta.style === 'outline' ? style.ctaOutline :
    style.ctaSolid;

  return `
    <a href="${cta.url}" class="${buttonStyle} ${size} inline-block transition-all duration-200">
      ${cta.text}
    </a>
  `;
}

/**
 * Generate mobile menu HTML
 */
function generateMobileMenu(props: any, style: any): string {
  const { navigation, cta, mobileMenuStyle = 'slide' } = props;
  const menuStyle = mobileMenuStyles[mobileMenuStyle];
  
  if (!props.showMobileMenu) return '';

  return `
    <!-- Mobile Menu Button -->
    <button 
      id="mobile-menu-button" 
      class="p-2 ${style.mobileButton}"
      aria-label="Open menu"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
      </svg>
    </button>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="${menuStyle.container}">
      ${mobileMenuStyle === 'slide' ? `
        <div class="${menuStyle.overlay}"></div>
      ` : ''}
      
      <div class="${menuStyle.content}">
        ${mobileMenuStyle !== 'minimal' ? `
          <!-- Close Button -->
          <button id="close-mobile-menu" class="self-end p-2 -mr-2 -mt-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        ` : ''}
        
        <!-- Mobile Navigation -->
        ${navigation?.length ? `
          <nav class="${mobileMenuStyle === 'fade' ? 'space-y-6' : 'space-y-4'} ${
            mobileMenuStyle === 'fade' ? 'text-center' : ''
          }">
            ${navigation.map((item: any) => `
              <a href="${item.url || '#'}" class="block ${
                mobileMenuStyle === 'fade' ? 'text-2xl' : 'text-base'
              } ${item.active ? 'font-medium' : ''} text-gray-900 hover:text-gray-600">
                ${item.label}
              </a>
            `).join('')}
          </nav>
        ` : ''}
        
        ${cta && mobileMenuStyle !== 'minimal' ? `
          <div class="${mobileMenuStyle === 'fade' ? 'mt-8' : 'mt-6'}">
            <a href="${cta.url}" class="inline-block px-6 py-3 bg-black text-white hover:bg-gray-900">
              ${cta.text}
            </a>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Main template function
 */
export function headerMinimalTemplate(props: HeaderMinimalProps): string {
  const {
    logo = { text: 'MINIMAL', type: 'text' },
    navigation = [],
    cta,
    showMobileMenu = true,
    mobileMenuStyle = 'slide',
    variant = 'default',
    style = 'clean',
    theme = 'light',
    fixed = false,
    transparent = false,
    showBorder = true,
    borderStyle = 'solid',
    padding = 'normal',
    containerWidth = '7xl',
    typography,
    animation,
    alignment,
    spacing
  } = props;

  // Get variant configurations
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const themeConfig = themeVariants[theme];
  
  // Generate container classes
  const containerClasses = [
    transparent ? 'bg-transparent' : themeConfig.background,
    fixed ? 'fixed top-0 left-0 right-0 z-50' : '',
    showBorder ? `border-b ${themeConfig.border} ${borderStyles[borderStyle]}` : ''
  ].filter(Boolean).join(' ');

  // Generate wrapper classes
  const wrapperClasses = [
    containerWidths[containerWidth],
    paddingStyles[padding],
    'px-4 md:px-6',
    layoutConfig.container
  ].join(' ');

  return `
    <!-- Header Minimal Component -->
    <header class="${containerClasses}">
      <div class="${wrapperClasses}">
        <!-- Logo -->
        <div class="${layoutConfig.logo} ${
          alignment?.logo ? `text-${alignment.logo}` : ''
        }">
          ${generateLogo(logo, styleConfig, typography)}
        </div>
        
        <!-- Navigation -->
        <div class="${layoutConfig.navigation} ${
          alignment?.nav ? `justify-${alignment.nav}` : ''
        }">
          ${generateNavigation(navigation, styleConfig, spacing, typography, animation)}
        </div>
        
        <!-- CTA -->
        ${cta ? `
          <div class="${layoutConfig.cta} ${
            alignment?.cta ? `text-${alignment.cta}` : ''
          }">
            ${generateCTA(cta, styleConfig)}
          </div>
        ` : ''}
        
        <!-- Mobile Menu -->
        ${showMobileMenu ? `
          <div class="${layoutConfig.mobile}">
            ${generateMobileMenu(props, styleConfig)}
          </div>
        ` : ''}
      </div>
    </header>

    ${showMobileMenu ? `
      <script>
        // Mobile menu toggle
        document.addEventListener('DOMContentLoaded', function() {
          const menuButton = document.getElementById('mobile-menu-button');
          const mobileMenu = document.getElementById('mobile-menu');
          const closeButton = document.getElementById('close-mobile-menu');
          const overlay = mobileMenu?.querySelector('.fixed.inset-0');
          
          if (menuButton && mobileMenu) {
            menuButton.addEventListener('click', function() {
              const style = '${mobileMenuStyle}';
              if (style === 'slide') {
                mobileMenu.classList.remove('translate-x-full');
              } else if (style === 'fade') {
                mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
              } else {
                mobileMenu.classList.toggle('hidden');
              }
            });
          }
          
          if (closeButton && mobileMenu) {
            closeButton.addEventListener('click', function() {
              const style = '${mobileMenuStyle}';
              if (style === 'slide') {
                mobileMenu.classList.add('translate-x-full');
              } else if (style === 'fade') {
                mobileMenu.classList.add('opacity-0', 'pointer-events-none');
              }
            });
          }
          
          if (overlay) {
            overlay.addEventListener('click', function() {
              mobileMenu.classList.add('translate-x-full');
            });
          }
          
          // Close minimal menu when clicking outside
          if ('${mobileMenuStyle}' === 'minimal') {
            document.addEventListener('click', function(e) {
              if (!menuButton.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.add('hidden');
              }
            });
          }
          
          ${fixed ? `
            // Add scroll shadow effect
            window.addEventListener('scroll', function() {
              const header = document.querySelector('header');
              if (window.scrollY > 0) {
                header.classList.add('shadow-sm');
              } else {
                header.classList.remove('shadow-sm');
              }
            });
          ` : ''}
        });
      </script>
    ` : ''}
  `;
}