/**
 * @fileoverview Feature Comparison template generator
 * Creates interactive feature comparison tables and grids
 */

import { FeatureComparisonProps, Feature, ComparisonPlan, FeatureValue } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  sizeVariants,
  featureIcons,
  importanceColors,
  planColors,
  paddingPresets,
  maxWidthClasses
} from './variants';

/**
 * Formats feature value for display
 */
function formatFeatureValue(value: FeatureValue, feature: Feature): { display: string; icon: string; className: string } {
  if (typeof value === 'boolean') {
    return {
      display: '',
      icon: value ? featureIcons.included : featureIcons.notIncluded,
      className: value ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
    };
  }
  
  if (typeof value === 'string') {
    if (value.toLowerCase() === 'unlimited' || value.toLowerCase() === '∞') {
      return {
        display: 'Unlimited',
        icon: featureIcons.unlimited,
        className: 'text-green-600 dark:text-green-400'
      };
    }
    return {
      display: value,
      icon: '',
      className: 'text-gray-900 dark:text-white'
    };
  }
  
  if (typeof value === 'number') {
    return {
      display: value.toLocaleString(),
      icon: '',
      className: 'text-gray-900 dark:text-white'
    };
  }
  
  if (typeof value === 'object' && value !== null) {
    return {
      display: value.display || value.value.toString(),
      icon: value.icon || '',
      className: value.color || 'text-gray-900 dark:text-white'
    };
  }
  
  return {
    display: 'N/A',
    icon: featureIcons.notIncluded,
    className: 'text-gray-400 dark:text-gray-600'
  };
}

/**
 * Generates table layout
 */
function generateTableLayout(props: FeatureComparisonProps): string {
  const style = props.style || 'modern';
  const size = props.size || 'md';
  
  const layoutConfig = layoutVariants.table;
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  
  const features = props.features || [];
  const plans = props.plans || [];
  
  return `
    <div class="${layoutConfig.container}">
      <table class="${layoutConfig.table} ${styleConfig.table} ${sizeConfig.container}">
        <thead class="${layoutConfig.thead} ${styleConfig.header}">
          <tr class="${layoutConfig.headerRow}">
            <th class="${layoutConfig.headerCell} ${sizeConfig.headerCell}">
              <div class="flex items-center gap-2">
                <span class="font-semibold">Features</span>
                ${props.enableFiltering ? `
                  <button class="text-sm text-blue-600 hover:text-blue-700" data-toggle-filters>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
                    </svg>
                  </button>
                ` : ''}
              </div>
            </th>
            ${plans.map(plan => `
              <th class="${layoutConfig.planCell} ${sizeConfig.planCell} ${plan.popular ? styleConfig.popularPlan : styleConfig.planHeader} ${plan.className || ''}" 
                data-plan="${plan.id}">
                <div class="space-y-2">
                  ${plan.badge ? `
                    <span class="inline-block px-2 py-1 text-xs font-semibold bg-yellow-100 text-yellow-800 rounded-full">
                      ${plan.badge}
                    </span>
                  ` : ''}
                  
                  <div class="flex items-center justify-center gap-2">
                    ${plan.icon ? `<div class="w-6 h-6">${plan.icon}</div>` : ''}
                    <h3 class="font-bold text-lg">${plan.name}</h3>
                  </div>
                  
                  ${plan.description ? `
                    <p class="text-sm opacity-90">${plan.description}</p>
                  ` : ''}
                  
                  ${props.showPrices && plan.price ? `
                    <div class="space-y-1">
                      <div class="flex items-baseline justify-center gap-1">
                        ${plan.price.originalAmount ? `
                          <span class="text-sm line-through opacity-60">
                            ${plan.price.currency || '$'}${plan.price.originalAmount}
                          </span>
                        ` : ''}
                        <span class="text-2xl font-bold">
                          ${plan.price.currency || '$'}${plan.price.amount}
                        </span>
                        ${plan.price.period ? `
                          <span class="text-sm opacity-80">/${plan.price.period}</span>
                        ` : ''}
                      </div>
                    </div>
                  ` : ''}
                  
                  ${props.showCTA && plan.cta ? `
                    <button class="${styleConfig.button} ${sizeConfig.button} mt-4"
                      ${plan.cta.onClick ? `onclick="${plan.cta.onClick}('${plan.id}')"` : ''}
                      ${plan.cta.url ? `onclick="window.open('${plan.cta.url}', '_blank')"` : ''}
                      ${plan.cta.disabled ? 'disabled' : ''}>
                      ${plan.cta.text}
                    </button>
                  ` : ''}
                </div>
              </th>
            `).join('')}
          </tr>
        </thead>
        
        <tbody class="${layoutConfig.tbody}">
          ${features.map((feature, featureIndex) => `
            <tr class="${layoutConfig.row} ${props.style === 'striped' ? (featureIndex % 2 === 0 ? styleConfig.evenRow : styleConfig.oddRow) : ''}"
              data-feature="${feature.id}"
              data-category="${feature.category || ''}"
              data-importance="${feature.importance || ''}">
              
              <td class="${layoutConfig.featureCell} ${sizeConfig.cell} ${styleConfig.feature}">
                <div class="flex items-center gap-3">
                  ${props.showIcons && feature.icon ? `
                    <div class="w-5 h-5 text-gray-600 dark:text-gray-400">
                      ${feature.icon}
                    </div>
                  ` : ''}
                  
                  <div class="flex-grow">
                    <div class="flex items-center gap-2">
                      <span class="font-medium">${feature.name}</span>
                      ${feature.importance ? `
                        <span class="w-2 h-2 rounded-full ${importanceColors[feature.importance]}"></span>
                      ` : ''}
                      ${props.showTooltips && feature.tooltip ? `
                        <button class="text-gray-400 hover:text-gray-600" data-tooltip="${feature.tooltip}">
                          ${featureIcons.info}
                        </button>
                      ` : ''}
                    </div>
                    ${props.showDescriptions && feature.description ? `
                      <p class="text-sm text-gray-500 dark:text-gray-500 mt-1">${feature.description}</p>
                    ` : ''}
                  </div>
                </div>
              </td>
              
              ${plans.map(plan => {
                const featureValue = plan.features[feature.id];
                const formattedValue = formatFeatureValue(featureValue, feature);
                
                return `
                  <td class="${layoutConfig.valueCell} ${sizeConfig.cell} ${styleConfig.value}"
                    data-plan="${plan.id}"
                    data-feature="${feature.id}">
                    <div class="flex items-center justify-center gap-2">
                      ${formattedValue.icon ? `
                        <div class="${formattedValue.className}">
                          ${formattedValue.icon}
                        </div>
                      ` : ''}
                      ${formattedValue.display ? `
                        <span class="${formattedValue.className}">
                          ${formattedValue.display}
                        </span>
                      ` : ''}
                    </div>
                  </td>
                `;
              }).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

/**
 * Generates cards layout
 */
function generateCardsLayout(props: FeatureComparisonProps): string {
  const style = props.style || 'modern';
  const size = props.size || 'md';
  
  const layoutConfig = layoutVariants.cards;
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  
  const features = props.features || [];
  const plans = props.plans || [];
  
  return `
    <div class="${layoutConfig.container}">
      <div class="${layoutConfig.grid}">
        ${plans.map(plan => {
          const planColorConfig = planColors[plan.color || 'blue'];
          
          return `
            <div class="${layoutConfig.card} ${plan.popular ? 'ring-2 ring-blue-500' : ''} ${plan.className || ''}"
              data-plan="${plan.id}">
              
              <div class="${layoutConfig.header}">
                ${plan.badge ? `
                  <span class="inline-block px-3 py-1 text-sm font-semibold ${planColorConfig.badge} rounded-full mb-4">
                    ${plan.badge}
                  </span>
                ` : ''}
                
                <div class="flex items-center justify-center gap-3 mb-4">
                  ${plan.icon ? `<div class="w-8 h-8">${plan.icon}</div>` : ''}
                  <h3 class="text-xl font-bold text-gray-900 dark:text-white">${plan.name}</h3>
                </div>
                
                ${plan.description ? `
                  <p class="text-gray-600 dark:text-gray-400 mb-4">${plan.description}</p>
                ` : ''}
                
                ${props.showPrices && plan.price ? `
                  <div class="text-center">
                    <div class="flex items-baseline justify-center gap-1">
                      ${plan.price.originalAmount ? `
                        <span class="text-lg line-through text-gray-400">
                          ${plan.price.currency || '$'}${plan.price.originalAmount}
                        </span>
                      ` : ''}
                      <span class="text-4xl font-bold text-gray-900 dark:text-white">
                        ${plan.price.currency || '$'}${plan.price.amount}
                      </span>
                      ${plan.price.period ? `
                        <span class="text-gray-600 dark:text-gray-400">/${plan.price.period}</span>
                      ` : ''}
                    </div>
                  </div>
                ` : ''}
              </div>
              
              <div class="${layoutConfig.features}">
                ${features.map(feature => {
                  const featureValue = plan.features[feature.id];
                  const formattedValue = formatFeatureValue(featureValue, feature);
                  
                  return `
                    <div class="${layoutConfig.feature}"
                      data-feature="${feature.id}">
                      <div class="flex items-center gap-3">
                        ${props.showIcons && feature.icon ? `
                          <div class="w-4 h-4 text-gray-600 dark:text-gray-400">
                            ${feature.icon}
                          </div>
                        ` : ''}
                        <span class="text-gray-700 dark:text-gray-300">${feature.name}</span>
                      </div>
                      
                      <div class="flex items-center gap-2">
                        ${formattedValue.icon ? `
                          <div class="${formattedValue.className}">
                            ${formattedValue.icon}
                          </div>
                        ` : ''}
                        ${formattedValue.display ? `
                          <span class="${formattedValue.className} text-sm font-medium">
                            ${formattedValue.display}
                          </span>
                        ` : ''}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
              
              ${props.showCTA && plan.cta ? `
                <div class="${layoutConfig.cta}">
                  <button class="${planColorConfig.button} ${sizeConfig.button} w-full"
                    ${plan.cta.onClick ? `onclick="${plan.cta.onClick}('${plan.id}')"` : ''}
                    ${plan.cta.url ? `onclick="window.open('${plan.cta.url}', '_blank')"` : ''}
                    ${plan.cta.disabled ? 'disabled' : ''}>
                    ${plan.cta.text}
                  </button>
                </div>
              ` : ''}
              
              ${props.showDetails && plan.details?.length ? `
                <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    ${plan.details.map(detail => `
                      <li class="flex items-center gap-2">
                        ${featureIcons.included}
                        ${detail}
                      </li>
                    `).join('')}
                  </ul>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

/**
 * Generates filters and search
 */
function generateFiltersAndSearch(props: FeatureComparisonProps): string {
  if (!props.enableFiltering && !props.enableSearch) return '';
  
  return `
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
      data-filters-container>
      
      <div class="flex flex-wrap items-center gap-4">
        ${props.enableSearch ? `
          <div class="relative">
            <input type="text" 
              class="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 w-64"
              placeholder="${props.searchPlaceholder || 'Search features...'}"
              data-feature-search>
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" 
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>
        ` : ''}
        
        ${props.enableFiltering && props.filters ? `
          ${props.filters.map(filter => `
            <select class="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
              data-filter="${filter.key}">
              <option value="">${filter.label}</option>
              ${filter.options.map(option => `
                <option value="${option.value}" ${option.value === filter.defaultValue ? 'selected' : ''}>
                  ${option.label} ${option.count ? `(${option.count})` : ''}
                </option>
              `).join('')}
            </select>
          `).join('')}
        ` : ''}
      </div>
      
      <div class="flex items-center gap-3">
        ${props.showOnlyDifferences ? `
          <label class="flex items-center gap-2 text-sm">
            <input type="checkbox" class="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
              data-show-differences>
            <span class="text-gray-700 dark:text-gray-300">Show only differences</span>
          </label>
        ` : ''}
        
        ${props.enableComparison ? `
          <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            data-compare-selected>
            Compare Selected
          </button>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generates JavaScript for interactions
 */
function generateScript(props: FeatureComparisonProps): string {
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-feature-comparison]');
        if (!container) return;
        
        // Feature search
        ${props.enableSearch ? `
          const searchInput = container.querySelector('[data-feature-search]');
          searchInput?.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const features = container.querySelectorAll('[data-feature]');
            
            features.forEach(feature => {
              const featureName = feature.querySelector('.font-medium')?.textContent.toLowerCase() || '';
              const featureDesc = feature.querySelector('.text-sm')?.textContent.toLowerCase() || '';
              
              if (featureName.includes(query) || featureDesc.includes(query)) {
                feature.style.display = '';
              } else {
                feature.style.display = 'none';
              }
            });
            
            ${props.onSearchChange ? `
              if (window.${props.onSearchChange}) {
                window.${props.onSearchChange}(query);
              }
            ` : ''}
          });
        ` : ''}
        
        // Feature filtering
        ${props.enableFiltering ? `
          const filterSelects = container.querySelectorAll('[data-filter]');
          filterSelects.forEach(select => {
            select.addEventListener('change', (e) => {
              const filterKey = select.dataset.filter;
              const filterValue = e.target.value;
              const features = container.querySelectorAll('[data-feature]');
              
              features.forEach(feature => {
                if (!filterValue || feature.dataset[filterKey] === filterValue) {
                  feature.style.display = '';
                } else {
                  feature.style.display = 'none';
                }
              });
              
              ${props.onFilterChange ? `
                if (window.${props.onFilterChange}) {
                  window.${props.onFilterChange}(filterKey, filterValue);
                }
              ` : ''}
            });
          });
        ` : ''}
        
        // Show only differences
        ${props.showOnlyDifferences ? `
          const showDifferencesCheckbox = container.querySelector('[data-show-differences]');
          showDifferencesCheckbox?.addEventListener('change', (e) => {
            const showOnlyDiff = e.target.checked;
            const features = container.querySelectorAll('[data-feature]');
            
            features.forEach(feature => {
              if (!showOnlyDiff) {
                feature.style.display = '';
                return;
              }
              
              // Check if all plans have the same value for this feature
              const values = Array.from(feature.querySelectorAll('[data-plan]')).map(cell => {
                return cell.textContent.trim();
              });
              
              const allSame = values.every(value => value === values[0]);
              feature.style.display = allSame ? 'none' : '';
            });
          });
        ` : ''}
        
        // Plan comparison
        ${props.enableComparison ? `
          let selectedPlans = [];
          const maxComparisons = ${props.maxComparisons || 3};
          
          function updateCompareButton() {
            const compareBtn = container.querySelector('[data-compare-selected]');
            if (compareBtn) {
              compareBtn.textContent = \`Compare Selected (\${selectedPlans.length})\`;
              compareBtn.disabled = selectedPlans.length < 2;
            }
          }
          
          container.querySelectorAll('[data-plan]').forEach(planElement => {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'absolute top-4 right-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500';
            checkbox.dataset.planSelect = planElement.dataset.plan;
            
            planElement.style.position = 'relative';
            planElement.appendChild(checkbox);
            
            checkbox.addEventListener('change', (e) => {
              const planId = e.target.dataset.planSelect;
              
              if (e.target.checked) {
                if (selectedPlans.length < maxComparisons) {
                  selectedPlans.push(planId);
                } else {
                  e.target.checked = false;
                  alert(\`You can only compare up to \${maxComparisons} plans\`);
                }
              } else {
                selectedPlans = selectedPlans.filter(id => id !== planId);
              }
              
              updateCompareButton();
            });
          });
          
          const compareBtn = container.querySelector('[data-compare-selected]');
          compareBtn?.addEventListener('click', () => {
            ${props.onCompareToggle ? `
              if (window.${props.onCompareToggle}) {
                window.${props.onCompareToggle}(selectedPlans);
              }
            ` : ''}
          });
          
          updateCompareButton();
        ` : ''}
        
        // Tooltips
        ${props.showTooltips ? `
          container.querySelectorAll('[data-tooltip]').forEach(trigger => {
            trigger.addEventListener('mouseenter', (e) => {
              const tooltip = document.createElement('div');
              tooltip.className = 'absolute z-50 bg-gray-900 text-white text-sm rounded-lg px-3 py-2 max-w-xs';
              tooltip.textContent = e.target.dataset.tooltip;
              
              document.body.appendChild(tooltip);
              
              const rect = e.target.getBoundingClientRect();
              tooltip.style.left = rect.left + 'px';
              tooltip.style.top = (rect.bottom + 5) + 'px';
              
              e.target._tooltip = tooltip;
            });
            
            trigger.addEventListener('mouseleave', (e) => {
              if (e.target._tooltip) {
                e.target._tooltip.remove();
                delete e.target._tooltip;
              }
            });
          });
        ` : ''}
        
        // CTA clicks
        container.querySelectorAll('button[onclick*="window.open"]').forEach(button => {
          button.addEventListener('click', (e) => {
            const planElement = e.target.closest('[data-plan]');
            const planId = planElement?.dataset.plan;
            
            ${props.onCTAClick ? `
              if (window.${props.onCTAClick} && planId) {
                window.${props.onCTAClick}(planId, e.target.textContent);
              }
            ` : ''}
          });
        });
        
        // Plan selection
        container.querySelectorAll('[data-plan]').forEach(planElement => {
          planElement.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') return;
            
            const planId = planElement.dataset.plan;
            
            ${props.onPlanSelect ? `
              if (window.${props.onPlanSelect}) {
                window.${props.onPlanSelect}(planId);
              }
            ` : ''}
          });
        });
        
        // Feature toggle
        container.querySelectorAll('[data-feature]').forEach(featureElement => {
          featureElement.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') return;
            
            const featureId = featureElement.dataset.feature;
            featureElement.classList.toggle('bg-blue-50');
            featureElement.classList.toggle('dark:bg-blue-900/30');
            
            ${props.onFeatureToggle ? `
              if (window.${props.onFeatureToggle}) {
                window.${props.onFeatureToggle}(featureId);
              }
            ` : ''}
          });
        });
        
        // Responsive handling
        ${props.responsiveStacking ? `
          function handleResponsive() {
            const table = container.querySelector('table');
            if (!table) return;
            
            if (window.innerWidth < 768) {
              // Convert to stacked cards on mobile
              // Implementation would depend on specific requirements
            }
          }
          
          window.addEventListener('resize', handleResponsive);
          handleResponsive();
        ` : ''}
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function featureComparisonTemplate(props: FeatureComparisonProps): string {
  const layout = props.layout || 'table';
  const style = props.style || 'modern';
  const size = props.size || 'md';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'xl';
  
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  
  const backgroundStyles = props.background ? {
    'color': `background-color: ${props.background.value}`,
    'gradient': `background: ${props.background.value}`,
    'pattern': `background-image: url('${props.background.value}')`,
    'image': `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`
  }[props.background.type] : '';
  
  // Generate layout-specific content
  let layoutContent = '';
  switch (layout) {
    case 'cards':
      layoutContent = generateCardsLayout(props);
      break;
    case 'table':
    default:
      layoutContent = generateTableLayout(props);
      break;
  }
  
  return `
    <section id="${props.sectionId || 'feature-comparison'}" 
      class="${paddingClass} ${props.containerClassName || ''}"
      style="${backgroundStyles}"
      data-feature-comparison>
      
      <div class="${maxWidthClass} mx-auto">
        ${props.loading ? `
          <div class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ` : props.error ? `
          <div class="text-center py-12">
            <div class="text-red-600 dark:text-red-400 mb-4">
              <svg class="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              ${props.error}
            </div>
          </div>
        ` : !props.features?.length || !props.plans?.length ? `
          <div class="text-center py-12 text-gray-500 dark:text-gray-400">
            ${props.emptyMessage || 'No features or plans available for comparison'}
          </div>
        ` : `
          ${props.title || props.subtitle || props.description ? `
            <div class="text-center mb-12">
              ${props.subtitle ? `
                <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                  ${props.subtitle}
                </p>
              ` : ''}
              ${props.title ? `
                <h2 class="${sizeConfig.title} font-bold mb-4 text-gray-900 dark:text-white">
                  ${props.title}
                </h2>
              ` : ''}
              ${props.description ? `
                <p class="${sizeConfig.description} text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                  ${props.description}
                </p>
              ` : ''}
            </div>
          ` : ''}
          
          ${generateFiltersAndSearch(props)}
          
          <div class="relative ${props.enableAnimations ? 'transition-all duration-300' : ''}">
            ${layoutContent}
          </div>
        `}
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      ${props.enableAnimations ? `
        @keyframes feature-highlight {
          0% { background-color: transparent; }
          50% { background-color: rgba(59, 130, 246, 0.1); }
          100% { background-color: transparent; }
        }
        
        [data-feature]:hover {
          animation: feature-highlight 0.3s ease-in-out;
        }
        
        [data-plan]:hover {
          transform: translateY(-2px);
          transition: transform 0.2s ease-in-out;
        }
      ` : ''}
      
      ${props.stickyHeaders ? `
        thead th {
          position: sticky;
          top: 0;
          z-index: 10;
        }
      ` : ''}
      
      /* Tooltip styles */
      .tooltip {
        pointer-events: none;
        z-index: 9999;
      }
      
      /* Responsive table scrolling */
      @media (max-width: 768px) {
        .table-container {
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }
      }
      
      /* Plan color themes */
      ${Object.entries(planColors).map(([color, config]) => `
        [data-plan-color="${color}"] {
          ${config.highlight ? `border-color: ${config.highlight};` : ''}
        }
      `).join('')}
    </style>
  `;
}