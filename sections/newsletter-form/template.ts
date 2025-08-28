/**
 * @fileoverview Dynamic Newsletter Form component HTML template generator
 */

import { NewsletterFormProps, FormField } from './types';
import { 
  formVariantStyles,
  inputStyles,
  buttonStyles,
  themeVariants,
  fieldIcons,
  successAnimations,
  loadingAnimations
} from './variants';

/**
 * Generate form field HTML
 */
function generateFormField(
  field: FormField,
  showLabels: boolean,
  showIcons: boolean,
  floatingLabels: boolean,
  inputStyle: string,
  theme: any
): string {
  const {
    name,
    type,
    label,
    placeholder,
    required,
    pattern,
    icon,
    autoComplete,
    options,
    width = 'full'
  } = field;
  
  const widthClasses = {
    full: 'w-full',
    half: 'w-1/2',
    third: 'w-1/3',
    quarter: 'w-1/4'
  };
  const widthClass = widthClasses[width];
  
  const inputClass = inputStyles[inputStyle || 'default'];
  
  // Checkbox field
  if (type === 'checkbox') {
    return `
      <div class="${widthClass} flex items-center gap-2">
        <input
          type="checkbox"
          id="${name}"
          name="${name}"
          ${required ? 'required' : ''}
          class="w-4 h-4 text-primary rounded focus:ring-primary"
        />
        ${label ? `<label for="${name}" class="text-sm ${theme.muted}">${label}</label>` : ''}
      </div>
    `;
  }
  
  // Radio field
  if (type === 'radio' && options) {
    return `
      <div class="${widthClass}">
        ${showLabels && label ? `<label class="block text-sm font-medium ${theme.text} mb-2">${label}</label>` : ''}
        <div class="space-y-2">
          ${options.map(option => `
            <label class="flex items-center gap-2">
              <input
                type="radio"
                name="${name}"
                value="${option.value}"
                ${required ? 'required' : ''}
                class="w-4 h-4 text-primary focus:ring-primary"
              />
              <span class="text-sm ${theme.muted}">${option.label}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `;
  }
  
  // Select field
  if (type === 'select' && options) {
    return `
      <div class="${widthClass} ${floatingLabels ? 'relative' : ''}">
        ${showLabels && label && !floatingLabels ? `
          <label for="${name}" class="block text-sm font-medium ${theme.text} mb-1">
            ${label} ${required ? '<span class="text-red-500">*</span>' : ''}
          </label>
        ` : ''}
        <div class="relative">
          ${showIcons && icon ? `
            <div class="absolute left-3 top-1/2 -translate-y-1/2 ${theme.muted}">
              ${fieldIcons[icon] || icon}
            </div>
          ` : ''}
          <select
            id="${name}"
            name="${name}"
            ${required ? 'required' : ''}
            class="${inputClass} ${showIcons && icon ? 'pl-10' : ''} ${theme.input}"
          >
            <option value="">${placeholder || 'Select...'}</option>
            ${options.map(option => `
              <option value="${option.value}">${option.label}</option>
            `).join('')}
          </select>
        </div>
        ${floatingLabels && label ? `
          <label for="${name}" class="absolute left-3 -top-2.5 bg-white px-1 text-sm ${theme.muted}">
            ${label}
          </label>
        ` : ''}
      </div>
    `;
  }
  
  // Text, email, tel inputs
  return `
    <div class="${widthClass} ${floatingLabels ? 'relative' : ''}">
      ${showLabels && label && !floatingLabels ? `
        <label for="${name}" class="block text-sm font-medium ${theme.text} mb-1">
          ${label} ${required ? '<span class="text-red-500">*</span>' : ''}
        </label>
      ` : ''}
      <div class="relative">
        ${showIcons && icon ? `
          <div class="absolute left-3 top-1/2 -translate-y-1/2 ${theme.muted}">
            ${fieldIcons[icon] || icon}
          </div>
        ` : ''}
        <input
          type="${type}"
          id="${name}"
          name="${name}"
          placeholder="${placeholder || ''}"
          ${required ? 'required' : ''}
          ${pattern ? `pattern="${pattern}"` : ''}
          ${autoComplete ? `autocomplete="${autoComplete}"` : ''}
          class="${inputClass} ${showIcons && icon ? 'pl-10' : ''} ${theme.input}"
        />
      </div>
      ${floatingLabels && label ? `
        <label for="${name}" class="absolute left-3 -top-2.5 bg-white px-1 text-sm ${theme.muted} transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-sm">
          ${label}
        </label>
      ` : ''}
      <span class="hidden text-red-500 text-sm mt-1" data-error="${name}"></span>
    </div>
  `;
}

/**
 * Generate social proof section
 */
function generateSocialProof(socialProof: any, theme: any): string {
  if (!socialProof?.enabled) return '';
  
  const {
    subscriberCount,
    showRecent,
    recentSubscribers,
    testimonials,
    badges,
    stats
  } = socialProof;
  
  return `
    <div class="mb-6 space-y-4">
      ${subscriberCount ? `
        <div class="flex items-center justify-center gap-2">
          <span class="text-2xl">👥</span>
          <span class="${theme.text} font-medium">Join ${subscriberCount}+ subscribers</span>
        </div>
      ` : ''}
      
      ${showRecent && recentSubscribers?.length ? `
        <div class="flex items-center justify-center gap-2 text-sm ${theme.muted}">
          ${recentSubscribers[0].avatar ? `
            <img src="${recentSubscribers[0].avatar}" alt="" class="w-6 h-6 rounded-full" />
          ` : ''}
          <span>${recentSubscribers[0].name || 'Someone'} from ${recentSubscribers[0].location || 'USA'} just subscribed</span>
          <span class="text-green-500">✓</span>
        </div>
      ` : ''}
      
      ${badges?.length ? `
        <div class="flex flex-wrap justify-center gap-4">
          ${badges.map(badge => `
            <div class="flex items-center gap-1 text-sm ${theme.muted}">
              <span>${badge.icon}</span>
              <span>${badge.text}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${stats?.length ? `
        <div class="grid grid-cols-${stats.length} gap-4 text-center">
          ${stats.map(stat => `
            <div>
              <div class="text-2xl font-bold ${theme.text}">${stat.value}</div>
              <div class="text-xs ${theme.muted}">${stat.label}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${testimonials?.length ? `
        <div class="space-y-3">
          ${testimonials[0] ? `
            <blockquote class="text-sm ${theme.muted} italic text-center">
              "${testimonials[0].text}"
              <footer class="mt-2 text-xs">
                — ${testimonials[0].author}
                ${testimonials[0].rating ? `
                  <span class="ml-2">
                    ${'⭐'.repeat(testimonials[0].rating)}
                  </span>
                ` : ''}
              </footer>
            </blockquote>
          ` : ''}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate incentive section
 */
function generateIncentive(incentive: any, theme: any): string {
  if (!incentive?.type || incentive.type === 'none') return '';
  
  const {
    title,
    description,
    image,
    value,
    showPreview
  } = incentive;
  
  return `
    <div class="mb-6">
      ${image ? `
        <img src="${image}" alt="${title}" class="w-full max-w-xs mx-auto mb-4 rounded-lg shadow-lg" />
      ` : ''}
      <div class="text-center">
        <h3 class="text-lg font-bold ${theme.text} mb-2">
          🎁 ${title || 'Free Gift'}
        </h3>
        <p class="text-sm ${theme.muted} mb-2">
          ${description || 'Subscribe and get instant access'}
        </p>
        ${value ? `
          <span class="inline-block px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
            ${value} Value
          </span>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generate privacy section
 */
function generatePrivacy(privacy: any, theme: any): string {
  if (!privacy?.showConsent) return '';
  
  const {
    consentText,
    privacyUrl,
    termsUrl,
    requireConsent,
    showDataUsage,
    showUnsubscribe
  } = privacy;
  
  return `
    <div class="space-y-3 text-xs ${theme.muted}">
      ${showConsent ? `
        <label class="flex items-start gap-2">
          <input
            type="checkbox"
            name="consent"
            ${requireConsent ? 'required' : ''}
            class="w-4 h-4 mt-0.5 text-primary rounded focus:ring-primary"
          />
          <span>
            ${consentText || 'I agree to receive marketing emails'}
            ${privacyUrl ? `
              <a href="${privacyUrl}" class="${theme.accent} hover:underline" target="_blank">Privacy Policy</a>
            ` : ''}
            ${termsUrl ? `
              and <a href="${termsUrl}" class="${theme.accent} hover:underline" target="_blank">Terms</a>
            ` : ''}
          </span>
        </label>
      ` : ''}
      
      ${showDataUsage ? `
        <p>We'll use your information to send you updates and special offers.</p>
      ` : ''}
      
      ${showUnsubscribe ? `
        <p>You can unsubscribe at any time.</p>
      ` : ''}
    </div>
  `;
}

/**
 * Generate success state
 */
function generateSuccessState(successState: any, theme: any): string {
  const {
    message = 'Thank you for subscribing!',
    icon = '✅',
    animation = 'checkmark',
    showShare,
    downloadLink,
    content
  } = successState || {};
  
  return `
    <div class="hidden" data-success-state>
      <div class="text-center py-8">
        <div class="text-6xl mb-4 ${animation === 'confetti' ? 'animate-confetti' : ''}">${icon}</div>
        <h3 class="text-2xl font-bold ${theme.text} mb-2">${message}</h3>
        ${content ? `<p class="${theme.muted} mb-4">${content}</p>` : ''}
        
        ${downloadLink ? `
          <a href="${downloadLink}" class="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
            Download Now
          </a>
        ` : ''}
        
        ${showShare ? `
          <div class="flex justify-center gap-4 mt-6">
            <button class="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </button>
            <button class="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
            </button>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generate form layout
 */
function generateFormLayout(
  fields: FormField[],
  layout: any,
  style: any,
  showLabels: boolean,
  showIcons: boolean,
  floatingLabels: boolean,
  submitText: string,
  submitIcon: string,
  theme: any
): string {
  const inputStyle = style?.inputStyle || 'default';
  const buttonStyle = style?.buttonStyle || 'primary';
  const buttonClass = buttonStyles[buttonStyle];
  
  const layoutType = layout?.type || 'inline';
  
  switch (layoutType) {
    case 'inline':
      return `
        <form class="flex gap-2" data-newsletter-form>
          ${fields.map(field => 
            generateFormField(field, false, showIcons, false, inputStyle, theme)
          ).join('')}
          <button type="submit" class="${buttonClass} whitespace-nowrap rounded-lg">
            ${submitText}
            ${submitIcon ? `<span class="ml-2">${submitIcon}</span>` : ''}
          </button>
        </form>
      `;
      
    case 'stacked':
      return `
        <form class="space-y-4" data-newsletter-form>
          ${fields.map(field => 
            generateFormField(field, showLabels, showIcons, floatingLabels, inputStyle, theme)
          ).join('')}
          <button type="submit" class="${buttonClass} w-full rounded-lg">
            ${submitText}
            ${submitIcon ? `<span class="ml-2">${submitIcon}</span>` : ''}
          </button>
        </form>
      `;
      
    case 'split':
      return `
        <form class="grid grid-cols-1 sm:grid-cols-2 gap-4" data-newsletter-form>
          ${fields.map(field => 
            generateFormField(field, showLabels, showIcons, floatingLabels, inputStyle, theme)
          ).join('')}
          <button type="submit" class="${buttonClass} sm:col-span-2 rounded-lg">
            ${submitText}
            ${submitIcon ? `<span class="ml-2">${submitIcon}</span>` : ''}
          </button>
        </form>
      `;
      
    case 'floating':
      return `
        <form class="flex flex-col sm:flex-row gap-3" data-newsletter-form>
          ${fields.map(field => 
            generateFormField(field, false, showIcons, false, inputStyle, theme)
          ).join('')}
          <button type="submit" class="${buttonClass} rounded-full px-8">
            ${submitText}
            ${submitIcon ? `<span class="ml-2">${submitIcon}</span>` : ''}
          </button>
        </form>
      `;
      
    case 'modal':
    case 'hero':
      return `
        <form class="space-y-4 max-w-md mx-auto" data-newsletter-form>
          ${fields.map(field => 
            generateFormField(field, showLabels, showIcons, floatingLabels, inputStyle, theme)
          ).join('')}
          <button type="submit" class="${buttonClass} w-full py-3 text-lg rounded-lg">
            ${submitText}
            ${submitIcon ? `<span class="ml-2">${submitIcon}</span>` : ''}
          </button>
        </form>
      `;
      
    default:
      return '';
  }
}

/**
 * Generate HTML template for Dynamic Newsletter Form component
 */
export const newsletterFormTemplate = (props: NewsletterFormProps): string => {
  const {
    title,
    subtitle,
    description,
    fields = [
      {
        name: 'email',
        type: 'email' as const,
        placeholder: 'Enter your email',
        required: true,
        icon: 'email'
      }
    ],
    layout = { type: 'inline' },
    style = { variant: 'solid' },
    validation = { enabled: true },
    successState,
    socialProof,
    incentive,
    privacy,
    animation = { enabled: true },
    background = { type: 'solid' },
    theme = 'light',
    submitText = 'Subscribe',
    submitIcon,
    loadingText = 'Subscribing...',
    showLabels = false,
    showIcons = true,
    floatingLabels = false,
    autoFocus = false,
    sticky = false,
    formId = 'newsletter-form',
    containerClassName = '',
    className = ''
  } = props;
  
  // Get theme styles
  const themeStyle = themeVariants[theme] || themeVariants.light;
  
  // Get form variant style
  const variantClass = formVariantStyles[style.variant || 'solid'];
  
  // Radius classes
  const radiusClasses = {
    none: '',
    sm: 'rounded',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    full: 'rounded-3xl'
  };
  const radiusClass = radiusClasses[style.radius || 'lg'];
  
  // Shadow classes
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    colored: 'shadow-2xl shadow-primary/20'
  };
  const shadowClass = shadowClasses[style.shadow || 'lg'];
  
  // Build container classes
  const containerClasses = [
    themeStyle.container,
    variantClass,
    radiusClass,
    shadowClass,
    'relative',
    layout.type === 'floating' && sticky ? 'fixed bottom-0 left-0 right-0 z-50' : '',
    layout.type === 'modal' ? 'fixed inset-0 z-50 flex items-center justify-center bg-black/50' : '',
    'px-6 py-8 sm:px-8 sm:py-10',
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Animation classes
  const animationClass = animation?.enabled && animation?.entryAnimation
    ? `animate-${animation.entryAnimation}-in`
    : '';
  
  return `
    <!-- Dynamic Newsletter Form -->
    <div id="${formId}-container"
         class="${containerClasses} ${animationClass}"
         data-nexite-component="newsletter-form"
         data-nexite-layout="${layout.type}"
         data-nexite-version="1.0.0"
         role="region"
         aria-label="Newsletter Signup">
      
      <!-- Background -->
      ${background?.type === 'gradient' ? `
        <div class="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 opacity-10 -z-10 ${radiusClass}"></div>
      ` : ''}
      
      ${background?.type === 'pattern' ? `
        <div class="absolute inset-0 opacity-5 -z-10" style="background-image: url('data:image/svg+xml,...')"></div>
      ` : ''}
      
      <!-- Close button for modal -->
      ${layout.type === 'modal' ? `
        <button class="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" data-close-modal>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      ` : ''}
      
      <!-- Main Content -->
      <div class="${layout.type === 'modal' ? 'bg-white dark:bg-gray-800 rounded-xl p-8 max-w-lg w-full' : ''}">
        <!-- Header -->
        ${title || subtitle || description ? `
          <div class="text-center mb-6">
            ${title ? `
              <h2 class="text-2xl sm:text-3xl font-bold ${themeStyle.text} mb-2">
                ${title}
              </h2>
            ` : ''}
            
            ${subtitle ? `
              <p class="text-lg ${themeStyle.muted} mb-2">
                ${subtitle}
              </p>
            ` : ''}
            
            ${description ? `
              <p class="text-sm ${themeStyle.muted}">
                ${description}
              </p>
            ` : ''}
          </div>
        ` : ''}
        
        <!-- Incentive -->
        ${generateIncentive(incentive, themeStyle)}
        
        <!-- Social Proof -->
        ${generateSocialProof(socialProof, themeStyle)}
        
        <!-- Form -->
        <div data-form-container>
          ${generateFormLayout(
            fields,
            layout,
            style,
            showLabels,
            showIcons,
            floatingLabels,
            submitText,
            submitIcon,
            themeStyle
          )}
          
          <!-- Loading State -->
          <div class="hidden" data-loading-state>
            <div class="flex items-center justify-center gap-3 py-4">
              <svg class="animate-spin h-5 w-5 ${themeStyle.accent}" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span class="${themeStyle.muted}">${loadingText}</span>
            </div>
          </div>
          
          <!-- Success State -->
          ${generateSuccessState(successState, themeStyle)}
          
          <!-- Error State -->
          <div class="hidden" data-error-state>
            <div class="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
              <p class="font-medium">Oops! Something went wrong.</p>
              <p class="text-sm mt-1" data-error-message></p>
              <button class="mt-3 text-sm underline" data-retry>Try again</button>
            </div>
          </div>
        </div>
        
        <!-- Privacy -->
        ${generatePrivacy(privacy, themeStyle)}
      </div>
    </div>
    
    <!-- Styles -->
    <style>
      @keyframes fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes slide-in {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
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
      
      @keyframes flip-in {
        from { opacity: 0; transform: rotateX(-90deg); }
        to { opacity: 1; transform: rotateX(0); }
      }
      
      .animate-fade-in { animation: fade-in 0.5s ease-out; }
      .animate-slide-in { animation: slide-in 0.6s ease-out; }
      .animate-scale-in { animation: scale-in 0.5s ease-out; }
      .animate-bounce-in { animation: bounce-in 0.8s ease-out; }
      .animate-flip-in { animation: flip-in 0.7s ease-out; }
      
      /* Success animations */
      ${successAnimations[successState?.animation || 'checkmark']}
      
      /* Loading animations */
      ${loadingAnimations[animation?.loadingAnimation || 'spinner']}
      
      /* Float animation */
      ${animation?.formAnimation === 'float' ? `
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        [data-newsletter-form] {
          animation: float 3s ease-in-out infinite;
        }
      ` : ''}
      
      /* Pulse animation */
      ${animation?.formAnimation === 'pulse' ? `
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        [data-newsletter-form] {
          animation: pulse 2s ease-in-out infinite;
        }
      ` : ''}
      
      /* Glow animation */
      ${animation?.formAnimation === 'glow' ? `
        [data-newsletter-form] {
          box-shadow: 0 0 20px rgba(var(--primary-rgb), 0.3);
          animation: pulse 2s ease-in-out infinite;
        }
      ` : ''}
      
      /* Button animations */
      ${animation?.buttonAnimation === 'pulse' ? `
        button[type="submit"] {
          animation: pulse 2s ease-in-out infinite;
        }
      ` : ''}
      
      ${animation?.buttonAnimation === 'gradient' ? `
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        button[type="submit"] {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      ` : ''}
      
      /* Responsive adjustments */
      @media (max-width: 640px) {
        [data-nexite-layout="split"] form {
          grid-template-columns: 1fr;
        }
        
        [data-nexite-layout="inline"] form {
          flex-direction: column;
        }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        [data-newsletter-form] {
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
    
    <!-- Scripts -->
    <script>
      (function() {
        const form = document.querySelector('[data-newsletter-form]');
        const formContainer = document.querySelector('[data-form-container]');
        const loadingState = document.querySelector('[data-loading-state]');
        const successState = document.querySelector('[data-success-state]');
        const errorState = document.querySelector('[data-error-state]');
        const errorMessage = document.querySelector('[data-error-message]');
        const retryBtn = document.querySelector('[data-retry]');
        const closeModalBtn = document.querySelector('[data-close-modal]');
        
        // Form submission
        if (form) {
          form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Validate form
            ${validation?.enabled ? `
              const formData = new FormData(form);
              const errors = {};
              
              // Email validation
              ${validation?.validateEmail !== false ? `
                const email = formData.get('email');
                if (email && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
                  errors.email = 'Please enter a valid email address';
                }
              ` : ''}
              
              // Show errors
              if (Object.keys(errors).length > 0) {
                Object.entries(errors).forEach(([field, message]) => {
                  const errorEl = form.querySelector(\`[data-error="\${field}"]\`);
                  if (errorEl) {
                    errorEl.textContent = message;
                    errorEl.classList.remove('hidden');
                  }
                });
                return;
              }
            ` : ''}
            
            // Show loading state
            form.style.display = 'none';
            loadingState.classList.remove('hidden');
            
            // Simulate API call
            setTimeout(() => {
              loadingState.classList.add('hidden');
              successState.classList.remove('hidden');
              
              // Trigger success animation
              ${successState?.animation === 'confetti' ? `
                // Add confetti animation
                const confettiCount = 50;
                for (let i = 0; i < confettiCount; i++) {
                  const confetti = document.createElement('div');
                  confetti.className = 'absolute w-2 h-2 bg-gradient-to-br from-purple-500 to-pink-500';
                  confetti.style.left = Math.random() * 100 + '%';
                  confetti.style.animationDelay = Math.random() * 3 + 's';
                  confetti.style.animation = 'confetti 3s ease-out forwards';
                  successState.appendChild(confetti);
                }
              ` : ''}
            }, 2000);
          });
        }
        
        // Retry button
        if (retryBtn) {
          retryBtn.addEventListener('click', () => {
            errorState.classList.add('hidden');
            form.style.display = '';
          });
        }
        
        // Close modal
        if (closeModalBtn) {
          closeModalBtn.addEventListener('click', () => {
            document.getElementById('${formId}-container').remove();
          });
        }
        
        // Auto-focus
        ${autoFocus ? `
          const firstInput = form?.querySelector('input:not([type="hidden"])');
          if (firstInput) firstInput.focus();
        ` : ''}
        
        // Floating labels
        ${floatingLabels ? `
          const inputs = form?.querySelectorAll('input, select');
          inputs?.forEach(input => {
            input.classList.add('peer');
          });
        ` : ''}
      })();
    </script>
  `.trim();
};