/**
 * @fileoverview Newsletter Signup template generator
 * Creates professional newsletter subscription forms
 */

import { NewsletterSignupProps, NewsletterField } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  sizeVariants,
  fieldTypeConfig,
  iconPresets,
  paddingPresets,
  maxWidthClasses
} from './variants';

/**
 * Generates form field HTML
 */
function generateField(field: NewsletterField, props: NewsletterSignupProps, index: number): string {
  const style = props.style || 'modern';
  const size = props.size || 'md';
  const layout = props.layout || 'stacked';
  
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  const layoutConfig = layoutVariants[layout];
  
  const fieldConfig = fieldTypeConfig[field.type as keyof typeof fieldTypeConfig] || { type: 'text' };
  const isFloating = style === 'floating';
  
  const fieldId = `${props.sectionId || 'newsletter'}-${field.name}`;
  const labelText = field.label + (field.required && props.showRequired ? ` ${props.requiredIndicator || '*'}` : '');
  
  return `
    <div class="${layoutConfig.field} ${field.className || ''} ${field.width ? `w-${field.width}` : ''}"
      data-field="${field.name}">
      
      ${field.type === 'checkbox' ? `
        <label class="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" 
            id="${fieldId}"
            name="${field.name}"
            ${field.required ? 'required' : ''}
            ${field.defaultValue === 'true' ? 'checked' : ''}
            class="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 focus:ring-2">
          <span class="${styleConfig.label} ${sizeConfig.description}">${labelText}</span>
        </label>
      ` : field.type === 'select' ? `
        ${!isFloating && field.label ? `
          <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle}">
            ${labelText}
          </label>
        ` : ''}
        
        <div class="relative">
          ${field.icon ? `
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              ${field.icon}
            </div>
          ` : ''}
          
          <select id="${fieldId}"
            name="${field.name}"
            ${field.required ? 'required' : ''}
            class="${styleConfig.field} ${sizeConfig.field} ${field.icon ? 'pl-10' : ''} ${props.fieldClassName || ''}">
            
            ${!field.required ? `<option value="">${field.placeholder || 'Select an option'}</option>` : ''}
            
            ${field.options?.map(option => `
              <option value="${option.value}" ${option.value === field.defaultValue ? 'selected' : ''}>
                ${option.label}
              </option>
            `).join('') || ''}
          </select>
        </div>
      ` : `
        ${!isFloating && field.label ? `
          <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle}">
            ${labelText}
          </label>
        ` : ''}
        
        <div class="relative">
          ${field.icon ? `
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              ${field.icon}
            </div>
          ` : ''}
          
          <input type="${fieldConfig.type || field.type}"
            id="${fieldId}"
            name="${field.name}"
            placeholder="${field.placeholder || fieldConfig.placeholder || ''}"
            ${field.required ? 'required' : ''}
            ${field.defaultValue ? `value="${field.defaultValue}"` : ''}
            ${field.validation?.pattern ? `pattern="${field.validation.pattern}"` : fieldConfig.pattern ? `pattern="${fieldConfig.pattern}"` : ''}
            ${field.validation?.minLength ? `minlength="${field.validation.minLength}"` : ''}
            ${field.validation?.maxLength ? `maxlength="${field.validation.maxLength}"` : ''}
            ${props.autoFocus && index === 0 ? 'autofocus' : ''}
            class="${styleConfig.field} ${sizeConfig.field} ${field.icon ? 'pl-10' : ''} ${props.fieldClassName || ''} peer"
            data-field-input="${field.name}">
          
          ${isFloating && field.label ? `
            <label for="${fieldId}" class="${styleConfig.label}">
              ${labelText}
            </label>
          ` : ''}
        </div>
      `}
      
      ${field.description ? `
        <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
          ${field.description}
        </p>
      ` : ''}
      
      <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
    </div>
  `;
}

/**
 * Generates form fields container
 */
function generateFields(props: NewsletterSignupProps): string {
  const defaultFields: NewsletterField[] = [
    {
      type: 'email',
      name: 'email',
      label: 'Email Address',
      placeholder: 'Enter your email address',
      required: true,
      icon: fieldTypeConfig.email.icon
    }
  ];
  
  const fields = props.fields || defaultFields;
  const layout = props.layout || 'stacked';
  const layoutConfig = layoutVariants[layout];
  
  return `
    <div class="${layoutConfig.fieldsContainer}">
      ${fields.map((field, index) => generateField(field, props, index)).join('')}
    </div>
  `;
}

/**
 * Generates submit button
 */
function generateSubmitButton(props: NewsletterSignupProps): string {
  const style = props.style || 'modern';
  const size = props.size || 'md';
  const layout = props.layout || 'stacked';
  
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  const layoutConfig = layoutVariants[layout];
  
  const submitText = props.submitText || 'Subscribe';
  const loadingText = props.loadingText || 'Subscribing...';
  
  return `
    <button type="submit" 
      class="${styleConfig.button} ${sizeConfig.button} ${layoutConfig.button} ${props.buttonClassName || ''} newsletter-submit-btn"
      data-submit-button>
      
      <span class="submit-text flex items-center justify-center gap-2">
        ${props.submitIcon ? props.submitIcon : iconPresets.submit}
        ${submitText}
      </span>
      
      <span class="loading-text hidden flex items-center justify-center gap-2">
        ${iconPresets.loading}
        ${loadingText}
      </span>
    </button>
  `;
}

/**
 * Generates benefits/features list
 */
function generateBenefits(props: NewsletterSignupProps): string {
  if (!props.showBenefits || !props.benefits?.length) return '';
  
  const style = props.style || 'modern';
  const styleConfig = styleVariants[style];
  
  return `
    <div class="benefits-list space-y-2">
      ${props.benefits.map(benefit => `
        <div class="flex items-center gap-2 ${styleConfig.description}">
          ${iconPresets.success}
          <span>${benefit}</span>
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Generates social proof
 */
function generateSocialProof(props: NewsletterSignupProps): string {
  if (!props.showSocialProof) return '';
  
  const style = props.style || 'modern';
  const styleConfig = styleVariants[style];
  
  const subscriberText = props.subscriberCount 
    ? `Join ${props.subscriberCount.toLocaleString()}+ subscribers`
    : props.socialProofText || 'Join thousands of subscribers';
  
  return `
    <div class="social-proof text-center ${styleConfig.description}">
      <div class="flex items-center justify-center gap-2">
        <div class="flex -space-x-1">
          <div class="w-6 h-6 rounded-full bg-blue-500 border-2 border-white dark:border-gray-800"></div>
          <div class="w-6 h-6 rounded-full bg-green-500 border-2 border-white dark:border-gray-800"></div>
          <div class="w-6 h-6 rounded-full bg-purple-500 border-2 border-white dark:border-gray-800"></div>
        </div>
        <span>${subscriberText}</span>
      </div>
    </div>
  `;
}

/**
 * Generates privacy/terms links
 */
function generatePrivacyTerms(props: NewsletterSignupProps): string {
  if (!props.privacyText && !props.termsText && !props.gdpr?.enabled) return '';
  
  const style = props.style || 'modern';
  const styleConfig = styleVariants[style];
  
  return `
    <div class="privacy-terms text-center ${styleConfig.privacy}">
      ${props.gdpr?.enabled ? `
        <label class="flex items-center justify-center gap-2 mb-2">
          <input type="checkbox" 
            name="gdpr-consent"
            ${props.gdpr.required ? 'required' : ''}
            class="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500">
          <span>${props.gdpr.consentText}</span>
        </label>
      ` : ''}
      
      <div class="flex items-center justify-center gap-4 flex-wrap">
        ${props.privacyText ? `
          <a href="${props.privacyUrl || '#'}" 
            class="hover:underline"
            target="_blank"
            rel="noopener noreferrer">
            ${props.privacyText}
          </a>
        ` : ''}
        
        ${props.termsText ? `
          <a href="${props.termsUrl || '#'}" 
            class="hover:underline"
            target="_blank"
            rel="noopener noreferrer">
            ${props.termsText}
          </a>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generates success message
 */
function generateSuccessMessage(props: NewsletterSignupProps): string {
  if (!props.successConfig) return '';
  
  const style = props.style || 'modern';
  const styleConfig = styleVariants[style];
  
  return `
    <div class="success-message hidden text-center space-y-4" data-success-message>
      <div class="flex items-center justify-center">
        <div class="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
          ${iconPresets.success}
        </div>
      </div>
      
      <div>
        <h3 class="${styleConfig.title} ${styleConfig.success} mb-2">
          Success!
        </h3>
        <p class="${styleConfig.description}">
          ${props.successConfig.message}
        </p>
      </div>
      
      ${props.successConfig.buttons?.length ? `
        <div class="flex items-center justify-center gap-3">
          ${props.successConfig.buttons.map(button => `
            <button class="${button.style === 'secondary' ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' : styleConfig.button} px-4 py-2 rounded-lg transition-colors"
              onclick="${button.action}">
              ${button.label}
            </button>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates JavaScript for form interactions
 */
function generateScript(props: NewsletterSignupProps): string {
  return `
    <script>
      (function() {
        const form = document.querySelector('[data-newsletter-form]');
        const submitButton = form?.querySelector('[data-submit-button]');
        const successMessage = form?.querySelector('[data-success-message]');
        
        if (!form) return;
        
        // Form validation
        function validateField(field, value) {
          const fieldConfig = {
            email: {
              pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/,
              message: 'Please enter a valid email address'
            },
            phone: {
              pattern: /^[\\+]?[1-9][\\d]{0,15}$/,
              message: 'Please enter a valid phone number'
            }
          };
          
          const config = fieldConfig[field.type] || {};
          
          if (field.hasAttribute('required') && !value.trim()) {
            return 'This field is required';
          }
          
          if (config.pattern && value && !config.pattern.test(value)) {
            return config.message;
          }
          
          if (field.minLength && value.length < field.minLength) {
            return \`Minimum length is \${field.minLength} characters\`;
          }
          
          if (field.maxLength && value.length > field.maxLength) {
            return \`Maximum length is \${field.maxLength} characters\`;
          }
          
          return null;
        }
        
        function showFieldError(fieldName, message) {
          const errorElement = form.querySelector(\`[data-error="\${fieldName}"]\`);
          if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.remove('hidden');
          }
        }
        
        function hideFieldError(fieldName) {
          const errorElement = form.querySelector(\`[data-error="\${fieldName}"]\`);
          if (errorElement) {
            errorElement.classList.add('hidden');
          }
        }
        
        // Real-time validation
        ${props.validation?.realtime ? `
          form.querySelectorAll('[data-field-input]').forEach(field => {
            field.addEventListener('blur', () => {
              const error = validateField(field, field.value);
              if (error) {
                showFieldError(field.name, error);
              } else {
                hideFieldError(field.name);
              }
            });
            
            field.addEventListener('input', () => {
              if (field.classList.contains('error')) {
                const error = validateField(field, field.value);
                if (!error) {
                  hideFieldError(field.name);
                  field.classList.remove('error');
                }
              }
            });
          });
        ` : ''}
        
        // Form submission
        form.addEventListener('submit', async (e) => {
          e.preventDefault();
          
          // Clear previous errors
          form.querySelectorAll('.error-message').forEach(el => el.classList.add('hidden'));
          
          // Validate all fields
          let isValid = true;
          const formData = new FormData(form);
          
          form.querySelectorAll('[data-field-input]').forEach(field => {
            const error = validateField(field, field.value);
            if (error) {
              showFieldError(field.name, error);
              field.classList.add('error');
              isValid = false;
            } else {
              field.classList.remove('error');
            }
          });
          
          if (!isValid) return;
          
          // Show loading state
          if (submitButton) {
            submitButton.disabled = true;
            submitButton.querySelector('.submit-text')?.classList.add('hidden');
            submitButton.querySelector('.loading-text')?.classList.remove('hidden');
          }
          
          try {
            ${props.submission?.ajax ? `
              // AJAX submission
              const response = await fetch('${props.submission.action || '#'}', {
                method: '${props.submission.method || 'POST'}',
                body: formData,
                headers: {
                  'X-Requested-With': 'XMLHttpRequest'
                }
              });
              
              if (response.ok) {
                // Success
                form.classList.add('hidden');
                successMessage?.classList.remove('hidden');
                
                ${props.submission.onSuccess ? `
                  if (window.${props.submission.onSuccess}) {
                    window.${props.submission.onSuccess}(formData);
                  }
                ` : ''}
                
                ${props.successConfig?.autoHide ? `
                  setTimeout(() => {
                    form.classList.remove('hidden');
                    successMessage?.classList.add('hidden');
                    form.reset();
                  }, ${props.successConfig.autoHide});
                ` : ''}
              } else {
                throw new Error('Submission failed');
              }
            ` : `
              // Standard form submission
              ${props.submission?.onSubmit ? `
                if (window.${props.submission.onSubmit}) {
                  const result = window.${props.submission.onSubmit}(formData);
                  if (result === false) return;
                }
              ` : ''}
              
              form.submit();
            `}
          } catch (error) {
            console.error('Newsletter signup error:', error);
            
            ${props.submission?.onError ? `
              if (window.${props.submission.onError}) {
                window.${props.submission.onError}(error);
              }
            ` : ''}
          } finally {
            // Reset loading state
            if (submitButton) {
              submitButton.disabled = false;
              submitButton.querySelector('.submit-text')?.classList.remove('hidden');
              submitButton.querySelector('.loading-text')?.classList.add('hidden');
            }
          }
        });
        
        ${props.keyboardShortcuts ? `
          // Keyboard shortcuts
          document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              form.dispatchEvent(new Event('submit'));
            }
          });
        ` : ''}
        
        // Modal functionality
        ${props.layout === 'modal' ? `
          const modal = form.closest('.modal-container');
          const closeBtn = modal?.querySelector('[data-close-modal]');
          
          closeBtn?.addEventListener('click', () => {
            modal.classList.add('hidden');
          });
          
          modal?.addEventListener('click', (e) => {
            if (e.target === modal) {
              modal.classList.add('hidden');
            }
          });
        ` : ''}
        
        // Popup auto-show
        ${props.layout === 'popup' ? `
          setTimeout(() => {
            form.classList.add('animate-slide-up');
          }, 3000);
        ` : ''}
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function newsletterSignupTemplate(props: NewsletterSignupProps): string {
  const layout = props.layout || 'stacked';
  const style = props.style || 'modern';
  const size = props.size || 'md';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'md';
  const alignment = props.alignment || 'center';
  
  const layoutConfig = layoutVariants[layout];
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
  
  const alignmentClass = {
    'left': 'text-left',
    'center': 'text-center',
    'right': 'text-right'
  }[alignment];
  
  return `
    <section id="${props.sectionId || 'newsletter'}" 
      class="${paddingClass} ${props.containerClassName || ''}"
      style="${backgroundStyles}"
      data-newsletter-signup>
      
      <div class="${maxWidthClass} mx-auto ${alignmentClass}">
        ${props.loading ? `
          <div class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ` : props.error ? `
          <div class="text-center py-12">
            <div class="text-red-600 dark:text-red-400 mb-4">
              ${iconPresets.error}
              <p class="mt-2">${props.error}</p>
            </div>
          </div>
        ` : `
          <div class="${layoutConfig.container} ${styleConfig.container} ${sizeConfig.container} ${props.enableAnimations ? 'transition-all duration-300' : ''}">
            ${layout === 'modal' ? `
              <button class="absolute top-4 right-4 text-gray-400 hover:text-gray-600" data-close-modal>
                ${iconPresets.close}
              </button>
            ` : ''}
            
            <div class="${layoutConfig.content}">
              ${props.title || props.subtitle || props.description ? `
                <div class="${layoutConfig.text} ${sizeConfig.spacing}">
                  ${props.subtitle ? `
                    <p class="${styleConfig.subtitle} ${sizeConfig.subtitle} mb-2">
                      ${props.subtitle}
                    </p>
                  ` : ''}
                  ${props.title ? `
                    <h2 class="${styleConfig.title} ${sizeConfig.title} mb-4">
                      ${props.title}
                    </h2>
                  ` : ''}
                  ${props.description ? `
                    <p class="${styleConfig.description} ${sizeConfig.description}">
                      ${props.description}
                    </p>
                  ` : ''}
                </div>
              ` : ''}
              
              ${generateSocialProof(props)}
              ${generateBenefits(props)}
              
              <form class="${layoutConfig.form} ${props.formClassName || ''}"
                action="${props.submission?.action || '#'}"
                method="${props.submission?.method || 'POST'}"
                data-newsletter-form>
                
                ${generateFields(props)}
                ${generateSubmitButton(props)}
                ${generatePrivacyTerms(props)}
              </form>
              
              ${generateSuccessMessage(props)}
            </div>
          </div>
        `}
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      ${props.enableAnimations ? `
        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); opacity: 1; }
        }
        
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-bounce-in { animation: bounce-in 0.5s ease-out; }
      ` : ''}
      
      .error-message:not(.hidden) + input,
      .error-message:not(.hidden) + select {
        border-color: #ef4444;
        --tw-ring-color: #ef4444;
      }
      
      ${layout === 'modal' ? `
        .modal-container {
          backdrop-filter: blur(4px);
        }
      ` : ''}
    </style>
  `;
}