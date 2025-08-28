/**
 * @fileoverview Pricing Tables template generator
 * Creates professional pricing comparison tables
 */

import { PricingTablesProps, PricingPlan, PricingFeature } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  hoverEffects,
  gapClasses,
  paddingPresets,
  maxWidthClasses
} from './variants';

/**
 * Generates feature icon
 */
function generateFeatureIcon(included: boolean, showIcon: boolean): string {
  if (!showIcon) return '';
  
  if (included) {
    return `<svg class="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
    </svg>`;
  } else {
    return `<svg class="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
    </svg>`;
  }
}

/**
 * Generates plan badge
 */
function generateBadge(plan: PricingPlan, style: any): string {
  if (plan.isPopular) {
    return `<div class="absolute -top-4 left-1/2 -translate-x-1/2">
      <span class="${style.badge}">Most Popular</span>
    </div>`;
  }
  
  if (plan.badge) {
    return `<div class="absolute -top-4 left-1/2 -translate-x-1/2">
      <span class="${style.badge}" ${plan.badge.color ? `style="background-color: ${plan.badge.color}"` : ''}>
        ${plan.badge.text}
      </span>
    </div>`;
  }
  
  return '';
}

/**
 * Generates single pricing card
 */
function generatePricingCard(plan: PricingPlan, props: PricingTablesProps, index: number): string {
  const layout = props.layout || 'cards';
  const style = props.style || 'modern';
  const hoverEffect = props.hoverEffect || 'none';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const hoverClass = hoverEffects[hoverEffect];
  
  const isPopular = plan.isPopular || plan.isFeatured;
  const popularClass = isPopular ? styleConfig.popular : '';
  const featuredScale = layout === 'featured' && isPopular ? layoutConfig.featuredScale : '';
  
  return `
    <div class="${layoutConfig.card} ${styleConfig.card} ${popularClass} ${featuredScale} ${hoverClass} ${plan.className || ''} relative"
      data-plan="${plan.id}"
      ${plan.disabled ? 'data-disabled="true"' : ''}>
      
      ${generateBadge(plan, styleConfig)}
      
      <!-- Header -->
      <div class="${layoutConfig.header} ${styleConfig.header}">
        ${plan.icon ? `
          <div class="text-4xl mb-4">${plan.icon}</div>
        ` : ''}
        
        <h3 class="text-xl font-bold mb-2 text-gray-900 dark:text-white">
          ${plan.name}
        </h3>
        
        ${plan.description ? `
          <p class="text-gray-600 dark:text-gray-400 mb-4">
            ${plan.description}
          </p>
        ` : ''}
        
        <div class="${layoutConfig.price}">
          ${plan.originalPrice ? `
            <span class="line-through text-gray-400 text-2xl mr-2">
              ${props.billingToggle?.monthly.discount || plan.currency || '$'}${plan.originalPrice}
            </span>
          ` : ''}
          
          <span class="${styleConfig.currency}">
            ${plan.currency || '$'}
          </span>
          <span class="${styleConfig.price}">
            ${plan.price === 0 || plan.price === 'Free' ? 'Free' : plan.price}
          </span>
          
          ${plan.period && plan.price !== 0 && plan.price !== 'Free' ? `
            <span class="${styleConfig.period}">
              /${plan.periodLabel || plan.period}
            </span>
          ` : ''}
        </div>
      </div>
      
      <!-- Features -->
      <div class="${layoutConfig.features} ${styleConfig.features}">
        <ul class="space-y-3">
          ${plan.features.map(feature => `
            <li class="flex items-start gap-3 ${!feature.included ? 'opacity-50' : ''}">
              ${generateFeatureIcon(feature.included, props.showFeatureIcons !== false)}
              <span class="${feature.highlight ? 'font-semibold' : ''}">
                ${feature.text}
                ${feature.badge ? `
                  <span class="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full
                    ${feature.badge === 'new' ? 'bg-green-100 text-green-700' :
                      feature.badge === 'hot' ? 'bg-red-100 text-red-700' :
                      feature.badge === 'pro' ? 'bg-purple-100 text-purple-700' :
                      'bg-gray-100 text-gray-700'}">
                    ${feature.badge.toUpperCase()}
                  </span>
                ` : ''}
                ${feature.tooltip ? `
                  <button class="ml-1 text-gray-400 hover:text-gray-600" data-tooltip="${feature.tooltip}">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </button>
                ` : ''}
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      
      <!-- Footer -->
      <div class="${layoutConfig.footer}">
        <button class="${styleConfig.button} ${plan.disabled ? 'opacity-50 cursor-not-allowed' : ''}"
          data-plan-button="${plan.id}"
          ${plan.disabled ? 'disabled' : ''}>
          ${plan.buttonText || 'Get Started'}
        </button>
        
        ${props.showGuarantee && props.guaranteeText ? `
          <p class="text-xs text-center text-gray-500 dark:text-gray-400 mt-4">
            ${props.guaranteeText}
          </p>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generates billing toggle
 */
function generateBillingToggle(props: PricingTablesProps): string {
  if (!props.showBillingToggle || !props.billingToggle) return '';
  
  return `
    <div class="flex items-center justify-center mb-8">
      <span class="text-gray-700 dark:text-gray-300 mr-3">
        ${props.billingToggle.monthly.label}
      </span>
      <label class="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" class="sr-only peer" 
          ${props.defaultBilling === 'yearly' ? 'checked' : ''}
          data-billing-toggle>
        <div class="w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer 
          dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white 
          after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
          after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all 
          peer-checked:bg-blue-600"></div>
      </label>
      <span class="text-gray-700 dark:text-gray-300 ml-3">
        ${props.billingToggle.yearly.label}
        ${props.billingToggle.yearly.discount ? `
          <span class="ml-2 text-green-600 font-semibold">
            ${props.billingToggle.yearly.discount}
          </span>
        ` : ''}
      </span>
    </div>
  `;
}

/**
 * Generates comparison table
 */
function generateComparisonTable(props: PricingTablesProps): string {
  if (!props.showComparison || props.layout !== 'comparison') return '';
  
  const style = styleVariants[props.style || 'modern'];
  
  return `
    <div class="overflow-x-auto mt-12">
      <table class="w-full">
        <thead>
          <tr class="${style.header}">
            <th class="text-left p-4">Features</th>
            ${props.plans.map(plan => `
              <th class="text-center p-4">
                <div class="${plan.isPopular ? 'font-bold' : ''}">
                  ${plan.name}
                  ${plan.isPopular ? `
                    <span class="block text-xs text-blue-600 mt-1">Recommended</span>
                  ` : ''}
                </div>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          ${props.featureCategories?.map(category => `
            <tr class="border-t border-gray-200 dark:border-gray-700">
              <td colspan="${props.plans.length + 1}" class="p-4 bg-gray-50 dark:bg-gray-800">
                <strong>${category.name}</strong>
              </td>
            </tr>
            ${category.features.map((feature, idx) => `
              <tr class="${idx % 2 === 0 ? 'bg-gray-50/50 dark:bg-gray-800/50' : ''}">
                <td class="p-4">${feature}</td>
                ${props.plans.map(plan => {
                  const planFeature = plan.features.find(f => f.text === feature);
                  return `
                    <td class="text-center p-4">
                      ${planFeature?.included ? 
                        '<svg class="w-5 h-5 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>' :
                        '<svg class="w-5 h-5 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>'
                      }
                    </td>
                  `;
                }).join('')}
              </tr>
            `).join('')}
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

/**
 * Generates trust badges
 */
function generateTrustBadges(props: PricingTablesProps): string {
  if (!props.showTrustBadges || !props.trustBadges) return '';
  
  return `
    <div class="flex flex-wrap items-center justify-center gap-8 mt-12 pt-12 border-t border-gray-200 dark:border-gray-700">
      ${props.trustBadges.map(badge => `
        <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <span class="text-2xl">${badge.icon}</span>
          <span class="text-sm font-medium">${badge.text}</span>
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Generates JavaScript for interactions
 */
function generateScript(props: PricingTablesProps): string {
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-pricing-container]');
        
        // Billing toggle
        ${props.showBillingToggle ? `
          const billingToggle = container.querySelector('[data-billing-toggle]');
          if (billingToggle) {
            billingToggle.addEventListener('change', (e) => {
              const isYearly = e.target.checked;
              const billing = isYearly ? 'yearly' : 'monthly';
              
              // Update prices
              container.querySelectorAll('[data-plan]').forEach(card => {
                const planId = card.dataset.plan;
                // In real implementation, update prices based on billing period
              });
              
              ${props.onBillingToggle ? `
                if (window.${props.onBillingToggle}) {
                  window.${props.onBillingToggle}(billing);
                }
              ` : ''}
            });
          }
        ` : ''}
        
        // Plan selection
        container.querySelectorAll('[data-plan-button]').forEach(button => {
          button.addEventListener('click', () => {
            const planId = button.dataset.planButton;
            const plan = container.querySelector(\`[data-plan="\${planId}"]\`);
            
            ${props.onPlanSelect ? `
              if (window.${props.onPlanSelect}) {
                window.${props.onPlanSelect}(planId);
              }
            ` : ''}
          });
        });
        
        // Tooltips
        container.querySelectorAll('[data-tooltip]').forEach(element => {
          element.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'absolute z-50 bg-gray-900 text-white text-xs rounded px-2 py-1 -mt-8';
            tooltip.textContent = e.target.dataset.tooltip;
            e.target.appendChild(tooltip);
          });
          
          element.addEventListener('mouseleave', (e) => {
            const tooltip = e.target.querySelector('div');
            if (tooltip) tooltip.remove();
          });
        });
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function pricingTablesTemplate(props: PricingTablesProps): string {
  const layout = props.layout || 'cards';
  const style = props.style || 'modern';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'xl';
  const gap = props.gap || 'normal';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  const gapClass = gapClasses[gap];
  
  const backgroundStyles = props.background ? {
    'color': `background-color: ${props.background.value}`,
    'gradient': `background: ${props.background.value}`,
    'pattern': `background-image: url('${props.background.value}')`,
    'image': `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`
  }[props.background.type] : '';
  
  return `
    <section id="${props.sectionId || 'pricing'}" 
      class="${paddingClass} ${styleConfig.container} ${props.containerClassName || ''}"
      style="${backgroundStyles}"
      data-pricing-container>
      
      <div class="${maxWidthClass} mx-auto">
        ${props.title || props.subtitle || props.description ? `
          <div class="text-center mb-12">
            ${props.subtitle ? `
              <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                ${props.subtitle}
              </p>
            ` : ''}
            ${props.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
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
        
        ${generateBillingToggle(props)}
        
        <div class="${layoutConfig.container} ${gapClass}">
          ${props.plans.map((plan, index) => generatePricingCard(plan, props, index)).join('')}
        </div>
        
        ${generateComparisonTable(props)}
        
        ${generateTrustBadges(props)}
        
        ${props.showTestimonial && props.testimonial ? `
          <div class="mt-16 bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 lg:p-12 text-center">
            <blockquote class="text-xl italic text-gray-700 dark:text-gray-300 mb-6">
              "${props.testimonial.text}"
            </blockquote>
            <div class="flex items-center justify-center gap-4">
              ${props.testimonial.avatar ? `
                <img src="${props.testimonial.avatar}" alt="${props.testimonial.author}" 
                  class="w-12 h-12 rounded-full">
              ` : ''}
              <div class="text-left">
                <div class="font-semibold text-gray-900 dark:text-white">
                  ${props.testimonial.author}
                </div>
                ${props.testimonial.role ? `
                  <div class="text-sm text-gray-600 dark:text-gray-400">
                    ${props.testimonial.role}
                    ${props.testimonial.company ? ` at ${props.testimonial.company}` : ''}
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      ${props.enableAnimations ? `
        @keyframes pulse-badge {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        [data-plan] .${styleConfig.badge} {
          animation: pulse-badge 2s infinite;
        }
      ` : ''}
    </style>
  `;
}