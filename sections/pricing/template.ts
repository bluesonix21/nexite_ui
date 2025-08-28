/**
 * @fileoverview Pricing component HTML template generator
 * Professional-grade template with comprehensive pricing features
 */

import { PricingProps, PricingPlan, PricingFeature, BillingCycle } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants, 
  spacingVariants,
  gridLayouts,
  featureVariants,
  badgeVariants,
  billingToggleVariants
} from './variants';

/**
 * Generate Lucide icon SVG
 */
function generateIcon(iconName: string, className: string = 'w-5 h-5'): string {
  const icons: Record<string, string> = {
    // Check and success icons
    'check': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`,
    'check-circle': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    'shield-check': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
    
    // Close and negative icons
    'x': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    'minus': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/></svg>`,
    
    // Info and help icons
    'info': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    'help-circle': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    
    // Business and feature icons
    'star': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
    'crown': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"/></svg>`,
    'rocket': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2a3 3 0 11-6 0c0-.94.94-3 3-3h3m0-3V7a3 3 0 116 0c0 .94-.94 3-3 3H12m0 0v5"/></svg>`,
    'zap': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
    'infinity': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12a5 5 0 015-5v0a5 5 0 015 5v0a5 5 0 01-5 5v0a5 5 0 01-5-5v0z"/></svg>`,
    
    // Arrow icons
    'arrow-right': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>`,
    'chevron-down': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>`,
    'chevron-up': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/></svg>`,
    
    // Money and pricing icons
    'dollar-sign': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/></svg>`,
    'credit-card': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>`,
    
    // Security icons
    'lock': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2a3 3 0 11-6 0c0-.94.94-3 3-3h3m0-3V7a3 3 0 116 0c0 .94-.94 3-3 3H12m0 0v5"/></svg>`,
    
    // Other icons
    'phone': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`
  };
  
  return icons[iconName] || generateIcon('check', className);
}

/**
 * Generate feature icon based on inclusion status
 */
function generateFeatureIcon(included: PricingFeature['included']): string {
  if (included === true || included === 'unlimited') {
    return generateIcon('check', 'w-5 h-5 text-green-500');
  } else if (included === 'partial') {
    return generateIcon('minus', 'w-5 h-5 text-orange-500');
  } else if (typeof included === 'string' && included !== 'false') {
    return generateIcon('info', 'w-5 h-5 text-blue-500');
  } else {
    return generateIcon('x', 'w-5 h-5 text-gray-300');
  }
}

/**
 * Generate billing cycle toggle
 */
function generateBillingToggle(billingCycles: BillingCycle[], defaultCycle: string): string {
  if (!billingCycles || billingCycles.length <= 1) return '';
  
  const toggleStyle = billingToggleVariants.tabs;
  
  return `
    <div class="${toggleStyle.container}" data-billing-toggle>
      <div class="${toggleStyle.wrapper}">
        ${billingCycles.map((cycle, index) => `
          <button class="${toggleStyle.button} ${cycle.period === defaultCycle ? toggleStyle.buttonActive : toggleStyle.buttonInactive}"
                  data-cycle="${cycle.period}"
                  onclick="switchBillingCycle('${cycle.period}')">
            ${cycle.label}
            ${cycle.discount ? `
              <span class="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                -${cycle.discount}%
              </span>
            ` : ''}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Generate plan badge
 */
function generatePlanBadge(plan: PricingPlan): string {
  if (!plan.popular && !plan.featured && !plan.badge) return '';
  
  let badgeConfig;
  let badgeText;
  
  if (plan.popular) {
    badgeConfig = badgeVariants.popular;
    badgeText = plan.badge || badgeConfig.text;
  } else if (plan.featured) {
    badgeConfig = badgeVariants.featured;
    badgeText = plan.badge || badgeConfig.text;
  } else {
    badgeConfig = badgeVariants.popular;
    badgeText = plan.badge;
  }
  
  return `
    <div class="${badgeConfig.position}">
      <span class="${badgeConfig.style}">
        ${badgeText}
      </span>
    </div>
  `;
}

/**
 * Generate price display
 */
function generatePriceDisplay(plan: PricingPlan, currency: string = '$'): string {
  const { price, originalPrice, period, currency: planCurrency } = plan;
  const displayCurrency = planCurrency || currency;
  
  let priceText = '';
  if (typeof price === 'string') {
    priceText = price;
  } else if (price === 0) {
    priceText = 'Free';
  } else {
    priceText = `${displayCurrency}${price}`;
  }
  
  const periodText = period && period !== 'one-time' ? `/${period}` : '';
  
  return `
    <div class="flex items-baseline justify-center space-x-2">
      ${originalPrice && originalPrice !== price ? `
        <span class="text-lg text-muted-foreground line-through">
          ${typeof originalPrice === 'string' ? originalPrice : `${displayCurrency}${originalPrice}`}
        </span>
      ` : ''}
      <span class="text-4xl font-bold" data-price="${price}" data-period="${period}">
        ${priceText}
      </span>
      ${periodText ? `
        <span class="text-lg text-muted-foreground">
          ${periodText}
        </span>
      ` : ''}
    </div>
  `;
}

/**
 * Generate features list
 */
function generateFeaturesList(features: PricingFeature[], variant: string = 'list'): string {
  if (!features || features.length === 0) return '';
  
  const config = featureVariants[variant] || featureVariants.list;
  
  return `
    <div class="${config.container}">
      ${features.map(feature => {
        const icon = feature.icon ? generateIcon(feature.icon) : generateFeatureIcon(feature.included);
        const includedText = typeof feature.included === 'string' && feature.included !== 'true' && feature.included !== 'false' 
          ? ` (${feature.included})` : '';
        
        return `
          <div class="${config.item} ${feature.highlight ? 'bg-primary/5 rounded-lg p-2 -m-2' : ''}"
               ${feature.tooltip ? `title="${feature.tooltip}"` : ''}>
            ${icon}
            <div class="flex-1">
              <span class="${config.text}">
                ${feature.name}${includedText}
              </span>
              ${feature.description && variant === 'detailed' ? `
                <div class="${config.description}">
                  ${feature.description}
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

/**
 * Generate CTA button
 */
function generateCTAButton(plan: PricingPlan): string {
  const { cta } = plan;
  const buttonClasses = [
    'w-full inline-flex items-center justify-center px-6 py-3 text-base font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
    cta.variant === 'primary' ? 'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary' :
    cta.variant === 'secondary' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90 focus:ring-secondary' :
    cta.variant === 'outline' ? 'border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground focus:ring-primary' :
    'text-primary hover:bg-primary/10 focus:ring-primary'
  ].join(' ');
  
  if (plan.comingSoon) {
    return `
      <button class="w-full px-6 py-3 text-base font-semibold rounded-lg bg-gray-100 text-gray-400 cursor-not-allowed" disabled>
        Coming Soon
      </button>
    `;
  }
  
  if (!plan.available) {
    return `
      <button class="w-full px-6 py-3 text-base font-semibold rounded-lg bg-gray-100 text-gray-400 cursor-not-allowed" disabled>
        Not Available
      </button>
    `;
  }
  
  const buttonElement = cta.href ? 'a' : 'button';
  const buttonAttrs = cta.href 
    ? `href="${cta.href}"` 
    : `type="button" ${cta.onClick ? `onclick="${cta.onClick}"` : ''}`;
  
  return `
    <${buttonElement} class="${buttonClasses}" 
                     ${buttonAttrs}
                     ${cta.disabled ? 'disabled' : ''}
                     data-plan-id="${plan.id}"
                     data-plan-name="${plan.name}">
      ${cta.loading ? `
        <svg class="w-5 h-5 mr-2 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
        </svg>
      ` : ''}
      ${cta.text}
      ${generateIcon('arrow-right', 'w-5 h-5 ml-2')}
    </${buttonElement}>
  `;
}

/**
 * Generate individual plan HTML
 */
function generatePlanHTML(
  plan: PricingPlan,
  index: number,
  variantConfig: any,
  styleConfig: any,
  themeConfig: any,
  props: PricingProps
): string {
  const { currency = '$', animated = true } = props;
  
  const planClasses = [
    variantConfig.plan,
    styleConfig.plan,
    themeConfig.plan,
    plan.popular ? themeConfig.popular : '',
    plan.className || ''
  ].filter(Boolean).join(' ');
  
  const animationDelay = animated ? `style="animation-delay: ${index * 0.1}s"` : '';
  
  return `
    <div class="${planClasses} ${animated ? 'animate-fade-in-up' : ''}" 
         ${animationDelay}
         data-plan-id="${plan.id}"
         data-plan-popular="${plan.popular || false}">
      
      <!-- Badge -->
      ${generatePlanBadge(plan)}
      
      <!-- Plan Header -->
      <div class="${variantConfig.header} ${styleConfig.header}">
        <h3 class="text-xl font-bold text-center">${plan.name}</h3>
        ${plan.description ? `
          <p class="text-sm text-muted-foreground text-center mt-2">
            ${plan.description}
          </p>
        ` : ''}
        
        <!-- Price -->
        <div class="mt-6 text-center ${styleConfig.price}">
          ${generatePriceDisplay(plan, currency)}
        </div>
        
        ${plan.additionalInfo ? `
          <p class="text-xs text-muted-foreground text-center mt-2">
            ${plan.additionalInfo}
          </p>
        ` : ''}
      </div>
      
      <!-- Features -->
      <div class="${variantConfig.features} ${styleConfig.features}">
        ${generateFeaturesList(plan.features)}
      </div>
      
      <!-- CTA -->
      <div class="${variantConfig.cta} ${styleConfig.cta}">
        ${generateCTAButton(plan)}
      </div>
    </div>
  `;
}

/**
 * Generate section header HTML
 */
function generateHeader(props: PricingProps, headerClasses: string): string {
  const { title, subtitle, description, billingCycles, defaultBillingCycle, showBillingToggle } = props;
  
  if (!title && !subtitle && !description) return '';
  
  return `
    <div class="${headerClasses}">
      ${title ? `
        <h2 class="text-3xl sm:text-4xl font-bold text-foreground mb-4 animate-fade-in-up">
          ${title}
        </h2>
      ` : ''}
      
      ${subtitle ? `
        <p class="text-xl text-muted-foreground mb-6 animate-fade-in-up" style="animation-delay: 0.1s">
          ${subtitle}
        </p>
      ` : ''}
      
      ${description ? `
        <p class="text-lg text-muted-foreground leading-relaxed animate-fade-in-up" style="animation-delay: 0.2s">
          ${description}
        </p>
      ` : ''}
      
      <!-- Billing Toggle -->
      ${showBillingToggle && billingCycles ? generateBillingToggle(billingCycles, defaultBillingCycle || 'month') : ''}
    </div>
  `;
}

/**
 * Generate enterprise section
 */
function generateEnterpriseSection(enterprise: PricingProps['enterprise']): string {
  if (!enterprise) return '';
  
  return `
    <div class="mt-16 text-center">
      <div class="max-w-2xl mx-auto bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
        <h3 class="text-2xl font-bold text-foreground mb-4">
          ${enterprise.title}
        </h3>
        <p class="text-muted-foreground mb-6">
          ${enterprise.description}
        </p>
        <a href="${enterprise.cta.href || '#'}" 
           class="inline-flex items-center px-6 py-3 text-base font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
           ${enterprise.cta.onClick ? `onclick="${enterprise.cta.onClick}"` : ''}>
          ${enterprise.cta.text}
          ${generateIcon('arrow-right', 'w-5 h-5 ml-2')}
        </a>
      </div>
    </div>
  `;
}

/**
 * Generate guarantee section
 */
function generateGuaranteeSection(guarantee: PricingProps['guarantee']): string {
  if (!guarantee) return '';
  
  return `
    <div class="mt-12 text-center">
      <div class="inline-flex items-center space-x-3 px-6 py-3 bg-green-50 text-green-800 rounded-full">
        ${generateIcon('shield-check', 'w-6 h-6')}
        <span class="font-medium">
          ${guarantee.text || `${guarantee.days}-day money-back guarantee`}
        </span>
      </div>
    </div>
  `;
}

/**
 * Main template generator function
 */
export const pricingTemplate = (props: PricingProps): string => {
  const {
    plans,
    variant = 'cards',
    style = 'modern',
    theme = 'light',
    spacing = { section: 'normal' },
    animated = true,
    enterprise,
    guarantee,
    containerClassName = '',
    sectionId = 'pricing',
    ariaLabel,
    ariaDescribedBy,
    className = ''
  } = props;
  
  if (!plans || plans.length === 0) {
    return '<!-- No pricing plans provided -->';
  }
  
  // Get variant configurations
  const variantConfig = layoutVariants[variant] || layoutVariants.cards;
  const styleConfig = styleVariants[style] || styleVariants.modern;
  const themeConfig = themeVariants[theme] || themeVariants.light;
  
  // Section classes
  const sectionClasses = [
    'relative',
    variantConfig.container,
    styleConfig.container,
    themeConfig.container,
    spacing.section ? spacingVariants[spacing.section].section : spacingVariants.normal.section,
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Plans container classes
  const plansClasses = [
    variantConfig.plans,
    variant === 'cards' || variant === 'comparison' ? gridLayouts[Math.min(plans.length, 6) as keyof typeof gridLayouts] : '',
    spacing.plans ? spacingVariants[spacing.plans].plans : spacingVariants.normal.plans
  ].filter(Boolean).join(' ');
  
  // Header classes
  const headerClasses = variantConfig.header;
  
  return `
    <!-- Pricing Section -->
    <section id="${sectionId}"
             class="${sectionClasses}"
             data-nexite-component="pricing"
             data-nexite-variant="${variant}"
             data-nexite-version="1.0.0"
             ${ariaLabel ? `aria-label="${ariaLabel}"` : ''}
             ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}
             role="region">
      
      <!-- Header -->
      ${generateHeader(props, headerClasses)}
      
      <!-- Pricing Plans -->
      <div class="${plansClasses}" data-pricing-plans>
        ${plans.map((plan, index) => 
          generatePlanHTML(plan, index, variantConfig, styleConfig, themeConfig, props)
        ).join('')}
      </div>
      
      <!-- Enterprise Section -->
      ${generateEnterpriseSection(enterprise)}
      
      <!-- Guarantee -->
      ${generateGuaranteeSection(guarantee)}
    </section>
    
    <!-- Pricing Animations & Functionality -->
    <style>
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes fadeInUp {
        from { 
          opacity: 0; 
          transform: translateY(20px); 
        }
        to { 
          opacity: 1; 
          transform: translateY(0); 
        }
      }
      
      @keyframes scaleIn {
        from { 
          opacity: 0; 
          transform: scale(0.95); 
        }
        to { 
          opacity: 1; 
          transform: scale(1); 
        }
      }
      
      .animate-fade-in {
        animation: fadeIn 0.6s ease-out forwards;
        opacity: 0;
      }
      
      .animate-fade-in-up {
        animation: fadeInUp 0.6s ease-out forwards;
        opacity: 0;
      }
      
      .animate-scale-in {
        animation: scaleIn 0.6s ease-out forwards;
        opacity: 0;
      }
      
      /* Hide scrollbar for slider */
      .scrollbar-hide {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
      .scrollbar-hide::-webkit-scrollbar {
        display: none;
      }
      
      /* Hover effects */
      [data-nexite-component="pricing"] [data-plan-id]:hover {
        transform: translateY(-4px);
      }
      
      /* Focus styles for accessibility */
      [data-nexite-component="pricing"] button:focus,
      [data-nexite-component="pricing"] a:focus {
        outline: 2px solid hsl(var(--ring));
        outline-offset: 2px;
      }
      
      /* Popular plan highlighting */
      [data-plan-popular="true"] {
        z-index: 10;
      }
      
      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        .animate-fade-in,
        .animate-fade-in-up,
        .animate-scale-in {
          animation: none !important;
          opacity: 1 !important;
          transform: none !important;
        }
        
        [data-nexite-component="pricing"] [data-plan-id]:hover {
          transform: none !important;
        }
      }
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        [data-nexite-component="pricing"] [data-plan-id] {
          border: 2px solid currentColor;
        }
      }
    </style>
    
    <!-- Pricing JavaScript -->
    <script>
      document.addEventListener('DOMContentLoaded', function() {
        const pricingSection = document.getElementById('${sectionId}');
        if (!pricingSection) return;
        
        // Billing cycle switching
        window.switchBillingCycle = function(cycle) {
          const buttons = pricingSection.querySelectorAll('[data-cycle]');
          const plans = pricingSection.querySelectorAll('[data-plan-id]');
          
          // Update button states
          buttons.forEach(button => {
            const isActive = button.getAttribute('data-cycle') === cycle;
            button.className = button.className.replace(/bg-background|text-foreground|shadow-sm/g, '');
            button.className = button.className.replace(/text-muted-foreground|hover:text-foreground/g, '');
            
            if (isActive) {
              button.className += ' bg-background text-foreground shadow-sm';
            } else {
              button.className += ' text-muted-foreground hover:text-foreground';
            }
          });
          
          // Update pricing based on cycle
          plans.forEach(plan => {
            const priceElement = plan.querySelector('[data-price]');
            if (priceElement) {
              // This would update prices based on billing cycle
              // Implementation depends on how prices are structured
              console.log('Switching to cycle:', cycle, 'for plan:', plan.getAttribute('data-plan-id'));
            }
          });
        };
        
        // Analytics tracking
        const ctaButtons = pricingSection.querySelectorAll('[data-plan-id] a, [data-plan-id] button');
        ctaButtons.forEach(button => {
          button.addEventListener('click', function() {
            const planId = this.getAttribute('data-plan-id');
            const planName = this.getAttribute('data-plan-name');
            
            // Google Analytics 4
            if (typeof gtag !== 'undefined') {
              gtag('event', 'select_plan', {
                currency: 'USD',
                value: 0, // Add actual plan value here
                plan_id: planId,
                plan_name: planName
              });
            }
            
            // Custom analytics
            if (typeof window.analytics !== 'undefined') {
              window.analytics.track('Plan Selected', {
                planId: planId,
                planName: planName,
                source: 'pricing_page'
              });
            }
          });
        });
        
        // Feature tooltips
        const featureItems = pricingSection.querySelectorAll('[title]');
        featureItems.forEach(item => {
          item.addEventListener('mouseenter', function() {
            // Show tooltip implementation
          });
        });
      });
    </script>
  `.trim();
};