/**
 * @fileoverview Cookie Consent Banner component template generator
 */

import { CookieConsentProps, CookieCategory } from './types';
import { 
  containerStyles, 
  buttonStyles, 
  toggleStyles,
  animationStyles,
  iconSets
} from './variants';

/**
 * Generate category toggle
 */
const generateCategoryToggle = (category: CookieCategory, index: number): string => {
  const isRequired = category.required || false;
  const isEnabled = category.defaultEnabled || false;
  
  return `
    <div class="category-item py-4 ${index > 0 ? 'border-t border-gray-200 dark:border-gray-700' : ''}">
      <div class="flex items-start justify-between">
        <div class="flex-1 pr-4">
          <div class="flex items-center mb-1">
            ${category.icon ? `<span class="mr-2 text-lg">${category.icon}</span>` : ''}
            <h4 class="text-sm font-semibold text-gray-900 dark:text-white">
              ${category.name}
              ${isRequired ? '<span class="ml-2 text-xs text-gray-500">(Required)</span>' : ''}
            </h4>
          </div>
          <p class="text-xs text-gray-600 dark:text-gray-400 mb-2">
            ${category.description}
          </p>
          ${category.cookies && category.cookies.length > 0 ? `
            <details class="text-xs">
              <summary class="cursor-pointer text-primary hover:underline">
                View ${category.cookies.length} cookie${category.cookies.length > 1 ? 's' : ''}
              </summary>
              <div class="mt-2 space-y-1 pl-4">
                ${category.cookies.map(cookie => `
                  <div class="py-1">
                    <strong>${cookie.name}</strong>
                    ${cookie.provider ? `<span class="text-gray-500"> (${cookie.provider})</span>` : ''}
                    ${cookie.purpose ? `<br><span class="text-gray-600">${cookie.purpose}</span>` : ''}
                    ${cookie.expiry ? `<br><span class="text-gray-500">Expires: ${cookie.expiry}</span>` : ''}
                  </div>
                `).join('')}
              </div>
            </details>
          ` : ''}
        </div>
        <div class="flex-shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked="${isEnabled}"
            aria-label="Toggle ${category.name} cookies"
            data-category="${category.id}"
            class="${toggleStyles.default} ${isRequired ? toggleStyles.required : isEnabled ? toggleStyles.enabled : toggleStyles.disabled}"
            ${isRequired ? 'disabled' : ''}
            onclick="${isRequired ? '' : `toggleCategory('${category.id}')`}"
          >
            <span class="${toggleStyles.knob} ${isEnabled ? toggleStyles.knobEnabled : toggleStyles.knobDisabled}"></span>
          </button>
        </div>
      </div>
    </div>
  `;
};

/**
 * Generate preferences modal
 */
const generatePreferencesModal = (props: CookieConsentProps): string => {
  const { categories = [], legalLinks, logo } = props;
  
  return `
    <div id="cookie-preferences-modal" class="hidden fixed inset-0 z-[60] overflow-y-auto">
      <div class="flex min-h-screen items-center justify-center p-4">
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm" onclick="closePreferences()"></div>
        <div class="relative bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
          <!-- Modal Header -->
          <div class="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                ${logo ? `<img src="${logo.src}" alt="${logo.alt || ''}" class="h-8 w-auto mr-3">` : ''}
                <h3 class="text-xl font-bold text-gray-900 dark:text-white">Cookie Preferences</h3>
              </div>
              <button
                type="button"
                onclick="closePreferences()"
                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                ${iconSets.close}
              </button>
            </div>
          </div>
          
          <!-- Modal Body -->
          <div class="overflow-y-auto max-h-[60vh] px-6 py-4">
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-6">
              When you visit our website, we may store or retrieve information on your browser, mostly in the form of cookies. 
              This information might be about you, your preferences, or your device and is mostly used to make the site work as you expect it to.
              You can choose not to allow some types of cookies. Click on the different category headings to find out more and change our default settings.
            </p>
            
            <!-- Categories -->
            <div class="space-y-0">
              ${categories.map((category, idx) => generateCategoryToggle(category, idx)).join('')}
            </div>
            
            ${legalLinks ? `
              <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  For more information, please read our
                  ${legalLinks.privacyPolicy ? `
                    <a href="${legalLinks.privacyPolicy.url}" target="${legalLinks.privacyPolicy.target || '_blank'}" class="text-primary hover:underline">
                      ${legalLinks.privacyPolicy.text}
                    </a>
                  ` : ''}
                  ${legalLinks.cookiePolicy ? `
                    ${legalLinks.privacyPolicy ? ' and ' : ''}
                    <a href="${legalLinks.cookiePolicy.url}" target="${legalLinks.cookiePolicy.target || '_blank'}" class="text-primary hover:underline">
                      ${legalLinks.cookiePolicy.text}
                    </a>
                  ` : ''}.
                </p>
              </div>
            ` : ''}
          </div>
          
          <!-- Modal Footer -->
          <div class="sticky bottom-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-6 py-4">
            <div class="flex flex-col sm:flex-row gap-3 justify-end">
              <button
                type="button"
                onclick="rejectAllCookies()"
                class="${buttonStyles.ghost}"
              >
                Reject All
              </button>
              <button
                type="button"
                onclick="savePreferences()"
                class="${buttonStyles.secondary}"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onclick="acceptAllCookies()"
                class="${buttonStyles.primary}"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
};

/**
 * Cookie Consent Banner template generator
 */
export const cookieConsentTemplate = (props: CookieConsentProps): string => {
  const {
    title = 'We use cookies',
    description = 'We use cookies to enhance your browsing experience and analyze our traffic.',
    categories = [],
    position = { type: 'bottom' },
    style = { variant: 'minimal' },
    buttons = {},
    legalLinks,
    logo,
    icon,
    showDetails = false,
    showCookieCount = false,
    showLastUpdated = false,
    lastUpdated,
    dismissible = false,
    showBackdrop = false,
    backdropBlur = false,
    containerClassName = '',
    bannerId = 'cookie-consent-banner'
  } = props;
  
  // Get container style based on variant
  const containerClass = containerStyles[style.variant as keyof typeof containerStyles] || containerStyles.minimal;
  const animationClass = animationStyles[style.animation || 'slide'] || '';
  
  // Count total cookies
  const totalCookies = categories.reduce((total, cat) => total + (cat.cookies?.length || 0), 0);
  
  // Generate main banner
  const mainBanner = `
    <div id="${bannerId}" class="${containerClass} ${animationClass} ${containerClassName}">
      <div class="container mx-auto">
        ${style.variant === 'modal' || style.variant === 'sidebar' ? `
          <!-- Header -->
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center">
              ${icon || logo ? `
                <div class="mr-3">
                  ${logo ? `<img src="${logo.src}" alt="${logo.alt || ''}" class="h-10 w-auto">` : icon}
                </div>
              ` : ''}
              <div>
                <h2 class="text-lg font-bold text-gray-900 dark:text-white">
                  ${title}
                </h2>
                ${showCookieCount && totalCookies > 0 ? `
                  <p class="text-xs text-gray-500">
                    This site uses ${totalCookies} cookies
                  </p>
                ` : ''}
              </div>
            </div>
            ${dismissible ? `
              <button
                type="button"
                onclick="dismissBanner()"
                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                ${iconSets.close}
              </button>
            ` : ''}
          </div>
        ` : ''}
        
        <!-- Content -->
        <div class="${style.variant === 'bar' || style.variant === 'minimal' ? 'flex flex-col sm:flex-row items-center gap-4' : ''}">
          <!-- Text Content -->
          <div class="${style.variant === 'bar' || style.variant === 'minimal' ? 'flex-1' : 'mb-6'}">
            ${style.variant !== 'modal' && style.variant !== 'sidebar' ? `
              <div class="flex items-center mb-2">
                ${icon || logo ? `
                  <div class="mr-3">
                    ${logo ? `<img src="${logo.src}" alt="${logo.alt || ''}" class="h-8 w-auto">` : icon}
                  </div>
                ` : ''}
                <h2 class="text-base font-semibold text-gray-900 dark:text-white">
                  ${title}
                </h2>
              </div>
            ` : ''}
            <p class="text-sm text-gray-600 dark:text-gray-400">
              ${description}
              ${legalLinks ? `
                ${legalLinks.privacyPolicy ? `
                  <a href="${legalLinks.privacyPolicy.url}" target="${legalLinks.privacyPolicy.target || '_blank'}" class="text-primary hover:underline ml-1">
                    ${legalLinks.privacyPolicy.text}
                  </a>
                ` : ''}
                ${legalLinks.cookiePolicy ? `
                  <a href="${legalLinks.cookiePolicy.url}" target="${legalLinks.cookiePolicy.target || '_blank'}" class="text-primary hover:underline ml-1">
                    ${legalLinks.cookiePolicy.text}
                  </a>
                ` : ''}
              ` : ''}
            </p>
            ${showLastUpdated && lastUpdated ? `
              <p class="text-xs text-gray-500 mt-1">
                Last updated: ${typeof lastUpdated === 'string' ? lastUpdated : lastUpdated.toLocaleDateString()}
              </p>
            ` : ''}
          </div>
          
          <!-- Categories (if shown inline) -->
          ${showDetails && categories.length > 0 && style.variant !== 'minimal' && style.variant !== 'bar' ? `
            <div class="my-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-3">Cookie Categories</h3>
              <div class="space-y-2">
                ${categories.map((category, idx) => generateCategoryToggle(category, idx)).join('')}
              </div>
            </div>
          ` : ''}
          
          <!-- Buttons -->
          <div class="flex flex-wrap gap-2 ${style.variant === 'bar' || style.variant === 'minimal' ? 'flex-shrink-0' : 'justify-end'}">
            ${buttons.rejectAll ? `
              <button
                type="button"
                onclick="rejectAllCookies()"
                class="${buttonStyles[buttons.rejectAll.style || 'outline']} text-sm"
              >
                ${buttons.rejectAll.icon || ''} ${buttons.rejectAll.text}
              </button>
            ` : ''}
            
            ${buttons.manage ? `
              <button
                type="button"
                onclick="openPreferences()"
                class="${buttonStyles[buttons.manage.style || 'ghost']} text-sm"
              >
                ${buttons.manage.icon || ''} ${buttons.manage.text}
              </button>
            ` : ''}
            
            ${buttons.acceptSelected ? `
              <button
                type="button"
                onclick="savePreferences()"
                class="${buttonStyles[buttons.acceptSelected.style || 'secondary']} text-sm"
              >
                ${buttons.acceptSelected.icon || ''} ${buttons.acceptSelected.text}
              </button>
            ` : ''}
            
            ${buttons.acceptAll ? `
              <button
                type="button"
                onclick="acceptAllCookies()"
                class="${buttonStyles[buttons.acceptAll.style || 'primary']} text-sm"
              >
                ${buttons.acceptAll.icon || ''} ${buttons.acceptAll.text}
              </button>
            ` : ''}
            
            ${buttons.close && dismissible ? `
              <button
                type="button"
                onclick="dismissBanner()"
                class="${buttonStyles[buttons.close.style || 'ghost']} text-sm"
              >
                ${buttons.close.icon || iconSets.close}
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Generate backdrop if needed
  const backdrop = showBackdrop ? `
    <div id="${bannerId}-backdrop" class="fixed inset-0 z-[49] bg-black/50 ${backdropBlur ? 'backdrop-blur-sm' : ''}"></div>
  ` : '';
  
  // Generate preferences modal
  const preferencesModal = generatePreferencesModal(props);
  
  // JavaScript for functionality
  const script = `
    <script>
      // Cookie consent state
      let cookiePreferences = {
        necessary: true,
        functional: ${categories.find(c => c.id === 'functional')?.defaultEnabled || false},
        analytics: ${categories.find(c => c.id === 'analytics')?.defaultEnabled || false},
        marketing: ${categories.find(c => c.id === 'marketing')?.defaultEnabled || false}
      };
      
      // Check if consent already given
      function checkExistingConsent() {
        const consent = localStorage.getItem('cookie-consent');
        if (consent) {
          const preferences = JSON.parse(consent);
          cookiePreferences = preferences;
          hideBanner();
          applyPreferences(preferences);
        }
      }
      
      // Accept all cookies
      function acceptAllCookies() {
        const categories = ${JSON.stringify(categories.map(c => c.id))};
        categories.forEach(cat => {
          cookiePreferences[cat] = true;
        });
        saveConsent(cookiePreferences);
        hideBanner();
        applyPreferences(cookiePreferences);
        if (window.onCookieConsentAcceptAll) {
          window.onCookieConsentAcceptAll(cookiePreferences);
        }
      }
      
      // Reject all optional cookies
      function rejectAllCookies() {
        const categories = ${JSON.stringify(categories.map(c => ({ id: c.id, required: c.required })))};
        categories.forEach(cat => {
          cookiePreferences[cat.id] = cat.required || false;
        });
        saveConsent(cookiePreferences);
        hideBanner();
        applyPreferences(cookiePreferences);
        if (window.onCookieConsentRejectAll) {
          window.onCookieConsentRejectAll(cookiePreferences);
        }
      }
      
      // Save current preferences
      function savePreferences() {
        const toggles = document.querySelectorAll('[data-category]');
        toggles.forEach(toggle => {
          const category = toggle.dataset.category;
          cookiePreferences[category] = toggle.getAttribute('aria-checked') === 'true';
        });
        saveConsent(cookiePreferences);
        hideBanner();
        closePreferences();
        applyPreferences(cookiePreferences);
        if (window.onCookieConsentSavePreferences) {
          window.onCookieConsentSavePreferences(cookiePreferences);
        }
      }
      
      // Toggle category
      function toggleCategory(categoryId) {
        const toggle = document.querySelector(\`[data-category="\${categoryId}"]\`);
        const isEnabled = toggle.getAttribute('aria-checked') === 'true';
        const newState = !isEnabled;
        
        toggle.setAttribute('aria-checked', newState);
        toggle.classList.toggle('${toggleStyles.enabled}', newState);
        toggle.classList.toggle('${toggleStyles.disabled}', !newState);
        
        const knob = toggle.querySelector('span');
        knob.classList.toggle('${toggleStyles.knobEnabled}', newState);
        knob.classList.toggle('${toggleStyles.knobDisabled}', !newState);
        
        if (window.onCookieConsentChange) {
          window.onCookieConsentChange(categoryId, newState);
        }
      }
      
      // Open preferences modal
      function openPreferences() {
        const modal = document.getElementById('cookie-preferences-modal');
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        if (window.onCookieConsentManagePreferences) {
          window.onCookieConsentManagePreferences();
        }
      }
      
      // Close preferences modal
      function closePreferences() {
        const modal = document.getElementById('cookie-preferences-modal');
        modal.classList.add('hidden');
        document.body.style.overflow = '';
      }
      
      // Hide banner
      function hideBanner() {
        const banner = document.getElementById('${bannerId}');
        const backdrop = document.getElementById('${bannerId}-backdrop');
        if (banner) banner.style.display = 'none';
        if (backdrop) backdrop.style.display = 'none';
        if (window.onCookieConsentHide) {
          window.onCookieConsentHide();
        }
      }
      
      // Dismiss banner (without saving preferences)
      function dismissBanner() {
        hideBanner();
        if (window.onCookieConsentClose) {
          window.onCookieConsentClose();
        }
      }
      
      // Save consent to storage
      function saveConsent(preferences) {
        preferences.timestamp = new Date().toISOString();
        preferences.version = '1.0.0';
        localStorage.setItem('cookie-consent', JSON.stringify(preferences));
      }
      
      // Apply preferences (load/unload scripts)
      function applyPreferences(preferences) {
        // This is where you would enable/disable tracking scripts based on preferences
        console.log('Cookie preferences applied:', preferences);
        
        // Example: Enable Google Analytics if analytics cookies accepted
        if (preferences.analytics && window.gtag) {
          window.gtag('consent', 'update', {
            'analytics_storage': 'granted'
          });
        }
        
        // Example: Enable Facebook Pixel if marketing cookies accepted
        if (preferences.marketing && window.fbq) {
          window.fbq('consent', 'grant');
        }
      }
      
      // Initialize on load
      document.addEventListener('DOMContentLoaded', function() {
        checkExistingConsent();
        if (window.onCookieConsentShow) {
          window.onCookieConsentShow();
        }
      });
    </script>
  `;
  
  return `
    ${backdrop}
    ${mainBanner}
    ${preferencesModal}
    ${script}
  `;
};

export default cookieConsentTemplate;