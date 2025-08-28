/**
 * @fileoverview Interactive Pricing Tables component HTML template generator
 */

import { PricingInteractiveProps, PricingPlan, PricingFeature } from './types';
import { 
  cardVariantStyles,
  hoverEffectStyles,
  badgeStyles,
  featureIconStyles,
  backgroundPatterns,
  themeVariants,
  currencySymbols
} from './variants';

/**
 * Generate billing toggle HTML
 */
function generateBillingToggle(toggle: any): string {
  if (!toggle || !toggle.enabled) return '';
  
  const { options, style = 'switch', showSavings = true } = toggle;
  
  switch (style) {
    case 'switch':
      return `
        <div class="flex items-center justify-center gap-4 mb-8">
          ${options.map((opt, i) => `
            <label class="flex items-center gap-2 cursor-pointer">
              <span class="${i === 0 ? 'font-medium' : 'text-muted-foreground'}">${opt.label}</span>
              ${opt.discount && showSavings ? `
                <span class="px-2 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
                  ${opt.discount}
                </span>
              ` : ''}
            </label>
            ${i === 0 ? `
              <div class="relative w-14 h-7">
                <input type="checkbox" class="sr-only" data-billing-toggle />
                <div class="absolute inset-0 bg-gray-300 rounded-full transition-colors"></div>
                <div class="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform"></div>
              </div>
            ` : ''}
          `).join('')}
        </div>
      `;
      
    case 'tabs':
      return `
        <div class="flex justify-center mb-8">
          <div class="inline-flex rounded-lg bg-gray-100 dark:bg-gray-800 p-1">
            ${options.map((opt, i) => `
              <button class="px-6 py-2 rounded-md text-sm font-medium transition-all
                      ${i === 0 ? 'bg-white dark:bg-gray-700 shadow-sm' : 'text-gray-600 dark:text-gray-400'}"
                      data-billing-option="${opt.id}">
                ${opt.label}
                ${opt.badge ? `
                  <span class="ml-2 px-2 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">
                    ${opt.badge}
                  </span>
                ` : ''}
              </button>
            `).join('')}
          </div>
        </div>
      `;
      
    case 'buttons':
      return `
        <div class="flex justify-center gap-4 mb-8">
          ${options.map((opt, i) => `
            <button class="px-6 py-3 rounded-lg font-medium transition-all
                    ${i === 0 ? 'bg-primary text-primary-foreground' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}"
                    data-billing-option="${opt.id}">
              ${opt.label}
              ${opt.discount ? `
                <span class="ml-2 text-sm opacity-90">(${opt.discount})</span>
              ` : ''}
            </button>
          `).join('')}
        </div>
      `;
      
    default:
      return '';
  }
}

/**
 * Generate feature list HTML
 */
function generateFeatures(features: string[] | undefined, style: string): string {
  if (!features || features.length === 0) return '';
  
  const iconMap = {
    list: featureIconStyles.check,
    grid: featureIconStyles.check,
    icons: featureIconStyles.check,
    checks: featureIconStyles.check
  };
  
  const icon = iconMap[style] || featureIconStyles.check;
  
  switch (style) {
    case 'grid':
      return `
        <div class="grid grid-cols-2 gap-3 mt-6">
          ${features.map(feature => `
            <div class="flex items-start gap-2">
              ${icon}
              <span class="text-sm">${feature}</span>
            </div>
          `).join('')}
        </div>
      `;
      
    default:
      return `
        <ul class="space-y-3 mt-6">
          ${features.map(feature => `
            <li class="flex items-start gap-3">
              ${icon}
              <span class="text-sm">${feature}</span>
            </li>
          `).join('')}
        </ul>
      `;
  }
}

/**
 * Generate pricing card HTML
 */
function generatePricingCard(
  plan: PricingPlan,
  index: number,
  cardStyle: any,
  featuresStyle: string,
  currencyPosition: string,
  animation: any,
  theme: any
): string {
  const {
    name,
    description,
    badge,
    badgeColor,
    price,
    originalPrice,
    currency = '$',
    period = 'monthly',
    features,
    ctaText = 'Get Started',
    ctaUrl = '#',
    ctaStyle = 'primary',
    featured = false,
    gradient,
    icon,
    trial,
    savings,
    disabled = false,
    animationDelay = index * 100
  } = plan;
  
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
    neon: 'shadow-[0_0_30px_rgba(var(--primary-rgb),0.3)]'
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
    'relative overflow-hidden p-6 lg:p-8',
    featured ? 'ring-2 ring-primary scale-105 z-10' : '',
    disabled ? 'opacity-60 pointer-events-none' : ''
  ].filter(Boolean).join(' ');
  
  // Currency display
  const currencySymbol = currencySymbols[currency] || currency;
  const priceDisplay = currencyPosition === 'before' 
    ? `${currencySymbol}${price}`
    : `${price}${currencySymbol}`;
    
  // Gradient background
  const gradientStyle = gradient 
    ? `background: linear-gradient(135deg, ${gradient[0]}, ${gradient[1]});`
    : '';
  
  // CTA button classes
  const ctaClasses = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground',
    ghost: 'text-primary hover:bg-primary/10',
    gradient: 'bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90'
  };
  const ctaClass = ctaClasses[ctaStyle] || ctaClasses.primary;
  
  return `
    <div class="${cardClasses}"
         style="${gradientStyle} animation-delay: ${animationDelay}ms"
         data-plan-id="${plan.id}"
         ${featured ? 'data-featured="true"' : ''}>
      
      <!-- Badge -->
      ${badge ? `
        <div class="absolute -top-0.5 left-1/2 -translate-x-1/2">
          <span class="${badgeStyles.default} ${badgeStyles[badgeColor || 'popular'] || badgeStyles.popular}">
            ${badge}
          </span>
        </div>
      ` : ''}
      
      <!-- Icon -->
      ${icon ? `
        <div class="w-12 h-12 mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
          ${icon}
        </div>
      ` : ''}
      
      <!-- Header -->
      <div class="text-center mb-6">
        <h3 class="text-xl font-bold mb-2">${name}</h3>
        ${description ? `
          <p class="text-sm text-muted-foreground">${description}</p>
        ` : ''}
      </div>
      
      <!-- Pricing -->
      <div class="text-center mb-6">
        ${originalPrice ? `
          <p class="text-sm text-muted-foreground line-through mb-1">
            ${currencyPosition === 'before' ? currencySymbol : ''}${originalPrice}${currencyPosition === 'after' ? currencySymbol : ''}
          </p>
        ` : ''}
        
        <div class="flex items-baseline justify-center gap-1">
          <span class="text-4xl lg:text-5xl font-bold">${priceDisplay}</span>
          <span class="text-muted-foreground">/${period}</span>
        </div>
        
        ${savings ? `
          <p class="text-sm text-green-600 dark:text-green-400 mt-2">
            ${savings}
          </p>
        ` : ''}
        
        ${trial ? `
          <p class="text-sm text-muted-foreground mt-2">
            ${trial}
          </p>
        ` : ''}
      </div>
      
      <!-- CTA Button -->
      <button class="w-full py-3 px-6 rounded-lg font-medium transition-all ${ctaClass}"
              ${disabled ? 'disabled' : ''}
              data-plan-cta="${plan.id}">
        ${ctaText}
      </button>
      
      <!-- Features -->
      ${features && features.length > 0 ? `
        <div class="mt-6 pt-6 border-t ${theme.border}">
          ${generateFeatures(features, featuresStyle)}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate comparison table HTML
 */
function generateComparisonTable(
  plans: PricingPlan[],
  features: PricingFeature[],
  comparison: any,
  theme: any
): string {
  if (!comparison?.enabled) return '';
  
  return `
    <div class="overflow-x-auto mt-12">
      <table class="w-full">
        <thead class="${comparison.stickyHeader ? 'sticky top-0 bg-background z-10' : ''}">
          <tr>
            <th class="text-left p-4">Features</th>
            ${plans.map(plan => `
              <th class="text-center p-4">
                ${plan.name}
                ${plan.featured ? '<span class="ml-2 text-xs text-primary">Popular</span>' : ''}
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          ${features.map((feature, i) => `
            <tr class="${i % 2 === 0 ? 'bg-gray-50 dark:bg-gray-900/50' : ''}">
              <td class="p-4">
                <div class="flex items-center gap-2">
                  <span class="font-medium">${feature.name}</span>
                  ${feature.tooltip && comparison.showTooltips ? `
                    <span class="cursor-help" title="${feature.tooltip}">
                      ${featureIconStyles.info}
                    </span>
                  ` : ''}
                </div>
              </td>
              ${plans.map(plan => {
                const availability = feature.availability?.[plan.id];
                if (availability === true) {
                  return `<td class="text-center p-4">${featureIconStyles.check}</td>`;
                } else if (availability === false) {
                  return `<td class="text-center p-4">${featureIconStyles.cross}</td>`;
                } else if (availability) {
                  return `<td class="text-center p-4">${availability}</td>`;
                } else {
                  return `<td class="text-center p-4">${featureIconStyles.cross}</td>`;
                }
              }).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

/**
 * Generate background pattern
 */
function generateBackground(pattern: string | undefined): string {
  if (!pattern || pattern === 'none') return '';
  
  const patternStyle = backgroundPatterns[pattern] || '';
  
  return `
    <div class="absolute inset-0 -z-10" style="${patternStyle}"></div>
  `;
}

/**
 * Generate HTML template for Interactive Pricing Tables component
 */
export const pricingInteractiveTemplate = (props: PricingInteractiveProps): string => {
  const {
    title,
    subtitle,
    tagline,
    plans,
    layout = { type: 'cards' },
    cardStyle = { variant: 'solid' },
    billingToggle,
    comparison,
    animation = { enabled: true, type: 'fade', stagger: 100 },
    theme = 'light',
    currencyPosition = 'before',
    showFeatures = true,
    featuresStyle = 'list',
    showTestimonial = false,
    testimonial,
    showGuarantee = false,
    guaranteeText = '30-day money-back guarantee',
    showFAQ = false,
    faqItems = [],
    backgroundPattern = 'none',
    containerClassName = '',
    sectionId = 'pricing',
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
  
  // Grid classes for cards layout
  let gridClasses = '';
  if (layout.type === 'cards') {
    const cols = layout.columns || { mobile: 1, tablet: 2, desktop: 3 };
    gridClasses = `grid gap-6 lg:gap-8 grid-cols-${cols.mobile} sm:grid-cols-${cols.tablet} lg:grid-cols-${cols.desktop}`;
  } else if (layout.type === 'slider') {
    gridClasses = 'flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4';
  } else if (layout.type === 'stacked') {
    gridClasses = 'flex flex-col lg:flex-row gap-6 items-center';
  }
  
  // Feature list for comparison
  const allFeatures: PricingFeature[] = [];
  plans.forEach(plan => {
    plan.featureDetails?.forEach(feature => {
      if (!allFeatures.find(f => f.name === feature.name)) {
        allFeatures.push(feature);
      }
    });
  });
  
  return `
    <!-- Interactive Pricing Tables Section -->
    <section id="${sectionId}"
             class="${containerClasses}"
             data-nexite-component="pricing-interactive"
             data-nexite-layout="${layout.type}"
             data-nexite-version="1.0.0"
             role="region"
             aria-label="Pricing Plans">
      
      <!-- Background Pattern -->
      ${generateBackground(backgroundPattern)}
      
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
      
      <!-- Billing Toggle -->
      ${generateBillingToggle(billingToggle)}
      
      <!-- Pricing Cards -->
      <div class="${gridClasses} relative z-10">
        ${plans.map((plan, index) => {
          if (layout.type === 'slider') {
            return `
              <div class="flex-shrink-0 snap-center" style="width: ${layout.cardWidth || '320px'}">
                ${generatePricingCard(plan, index, cardStyle, featuresStyle, currencyPosition, animation, themeStyle)}
              </div>
            `;
          }
          return generatePricingCard(plan, index, cardStyle, featuresStyle, currencyPosition, animation, themeStyle);
        }).join('')}
      </div>
      
      <!-- Comparison Table -->
      ${generateComparisonTable(plans, allFeatures, comparison, themeStyle)}
      
      <!-- Guarantee -->
      ${showGuarantee ? `
        <div class="text-center mt-8">
          <p class="text-sm ${themeStyle.muted}">
            🔒 ${guaranteeText}
          </p>
        </div>
      ` : ''}
      
      <!-- Testimonial -->
      ${showTestimonial && testimonial ? `
        <div class="mt-16 p-8 ${themeStyle.card} ${radiusClass} ${shadowClass}">
          <blockquote class="text-center">
            <p class="text-lg ${themeStyle.text} mb-4">
              "${testimonial.quote}"
            </p>
            <footer>
              ${testimonial.image ? `
                <img src="${testimonial.image}" alt="${testimonial.author}" 
                     class="w-12 h-12 rounded-full mx-auto mb-2" />
              ` : ''}
              <cite class="not-italic">
                <p class="font-semibold ${themeStyle.text}">${testimonial.author}</p>
                ${testimonial.role ? `
                  <p class="text-sm ${themeStyle.muted}">
                    ${testimonial.role}${testimonial.company ? ` at ${testimonial.company}` : ''}
                  </p>
                ` : ''}
              </cite>
            </footer>
          </blockquote>
        </div>
      ` : ''}
      
      <!-- FAQ -->
      ${showFAQ && faqItems.length > 0 ? `
        <div class="mt-16">
          <h3 class="text-2xl font-bold ${themeStyle.text} text-center mb-8">
            Frequently Asked Questions
          </h3>
          <div class="max-w-3xl mx-auto space-y-4">
            ${faqItems.map((item, i) => `
              <details class="group ${themeStyle.card} p-6 ${radiusClass}">
                <summary class="flex justify-between items-center cursor-pointer list-none">
                  <h4 class="font-semibold ${themeStyle.text}">${item.question}</h4>
                  <svg class="w-5 h-5 ${themeStyle.muted} group-open:rotate-180 transition-transform"
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                  </svg>
                </summary>
                <p class="mt-4 ${themeStyle.muted}">${item.answer}</p>
              </details>
            `).join('')}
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
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
      }
      
      @keyframes bounce-in {
        0% { opacity: 0; transform: scale(0.3); }
        50% { transform: scale(1.05); }
        70% { transform: scale(0.9); }
        100% { opacity: 1; transform: scale(1); }
      }
      
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      
      .animate-fade-in { animation: fade-in 0.6s ease-out forwards; opacity: 0; }
      .animate-slide-in { animation: slide-in 0.6s ease-out forwards; opacity: 0; }
      .animate-scale-in { animation: scale-in 0.5s ease-out forwards; opacity: 0; }
      .animate-bounce-in { animation: bounce-in 0.8s ease-out forwards; opacity: 0; }
      .animate-float-in { animation: float 3s ease-in-out infinite; }
      
      /* Billing toggle styles */
      input[data-billing-toggle]:checked ~ div:first-of-type {
        background-color: rgb(var(--primary));
      }
      
      input[data-billing-toggle]:checked ~ div:last-of-type {
        transform: translateX(28px);
      }
      
      /* Responsive adjustments */
      @media (max-width: 640px) {
        .grid-cols-3,
        .grid-cols-4,
        .grid-cols-5 {
          grid-template-columns: repeat(1, 1fr);
        }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        [data-plan-id] {
          border: 2px solid currentColor;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        .animate-fade-in,
        .animate-slide-in,
        .animate-scale-in,
        .animate-bounce-in,
        .animate-float-in {
          animation: none !important;
        }
      }
    </style>
    
    <!-- Interactive Scripts -->
    <script>
      (function() {
        // Billing toggle functionality
        const toggle = document.querySelector('[data-billing-toggle]');
        toggle?.addEventListener('change', (e) => {
          const isYearly = e.target.checked;
          console.log('Billing changed to:', isYearly ? 'yearly' : 'monthly');
          // Update prices logic here
        });
        
        // Tab/button billing options
        const billingOptions = document.querySelectorAll('[data-billing-option]');
        billingOptions.forEach(btn => {
          btn.addEventListener('click', (e) => {
            billingOptions.forEach(b => b.classList.remove('bg-white', 'shadow-sm'));
            e.target.classList.add('bg-white', 'shadow-sm');
            console.log('Selected billing:', e.target.dataset.billingOption);
          });
        });
        
        // CTA click handlers
        const ctaButtons = document.querySelectorAll('[data-plan-cta]');
        ctaButtons.forEach(btn => {
          btn.addEventListener('click', (e) => {
            const planId = e.target.dataset.planCta;
            console.log('Selected plan:', planId);
            // Handle plan selection
          });
        });
        
        // Price counter animation
        ${animation?.counter ? `
          const animateValue = (element, start, end, duration) => {
            const range = end - start;
            const increment = end > start ? 1 : -1;
            const stepTime = Math.abs(Math.floor(duration / range));
            let current = start;
            
            const timer = setInterval(() => {
              current += increment;
              element.textContent = current;
              if (current === end) {
                clearInterval(timer);
              }
            }, stepTime);
          };
          
          // Animate prices on scroll into view
          const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                // Animation logic here
              }
            });
          });
          
          document.querySelectorAll('[data-plan-id]').forEach(el => {
            observer.observe(el);
          });
        ` : ''}
      })();
    </script>
  `.trim();
};