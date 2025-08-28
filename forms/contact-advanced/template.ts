/**
 * @fileoverview Advanced Contact Form component template generator
 */

import { ContactFormProps, ContactFormField, FormStep } from './types';
import { 
  inputStyles, 
  labelStyles, 
  buttonStyles, 
  errorStyles,
  fieldIcons,
  stepStyles,
  progressBarStyles,
  validationMessages
} from './variants';

/**
 * Generate field HTML
 */
const generateField = (field: ContactFormField, variant: string = 'default'): string => {
  const fieldId = `field-${field.id}`;
  const inputClass = inputStyles[variant as keyof typeof inputStyles] || inputStyles.default;
  const labelClass = labelStyles[field.type === 'checkbox' || field.type === 'radio' ? 'default' : 'default'];
  
  // Field icon
  const icon = field.icon || fieldIcons[field.type as keyof typeof fieldIcons] || '';
  
  // Field wrapper
  const wrapperClass = `
    field-wrapper
    ${field.width === 'half' ? 'col-span-6' : ''}
    ${field.width === 'third' ? 'col-span-4' : ''}
    ${field.width === 'quarter' ? 'col-span-3' : ''}
    ${field.width === 'full' || !field.width ? 'col-span-12' : ''}
  `;
  
  // Base field HTML
  let fieldHTML = '';
  
  switch (field.type) {
    case 'text':
    case 'email':
    case 'tel':
    case 'url':
    case 'number':
    case 'date':
    case 'time':
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<label for="${fieldId}" class="${labelClass}">${field.label}${field.required ? ' *' : ''}</label>` : ''}
          <div class="relative">
            ${icon ? `<div class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">${icon}</div>` : ''}
            <input
              type="${field.type}"
              id="${fieldId}"
              name="${field.name}"
              class="${inputClass} w-full rounded-lg ${icon ? 'pl-10' : ''}"
              placeholder="${field.placeholder || ''}"
              ${field.value ? `value="${field.value}"` : ''}
              ${field.required ? 'required' : ''}
              ${field.disabled ? 'disabled' : ''}
              ${field.readonly ? 'readonly' : ''}
              ${field.min !== undefined ? `min="${field.min}"` : ''}
              ${field.max !== undefined ? `max="${field.max}"` : ''}
              ${field.step !== undefined ? `step="${field.step}"` : ''}
              ${field.pattern ? `pattern="${field.pattern}"` : ''}
              ${field.autoComplete ? `autocomplete="${field.autoComplete}"` : ''}
            />
          </div>
          ${field.helpText ? `<p class="mt-1 text-sm text-gray-500">${field.helpText}</p>` : ''}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ''}
        </div>
      `;
      break;
      
    case 'textarea':
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<label for="${fieldId}" class="${labelClass}">${field.label}${field.required ? ' *' : ''}</label>` : ''}
          <div class="relative">
            ${icon ? `<div class="absolute left-3 top-3 text-gray-400">${icon}</div>` : ''}
            <textarea
              id="${fieldId}"
              name="${field.name}"
              class="${inputClass} w-full rounded-lg ${icon ? 'pl-10' : ''}"
              placeholder="${field.placeholder || ''}"
              rows="${field.rows || 4}"
              ${field.required ? 'required' : ''}
              ${field.disabled ? 'disabled' : ''}
              ${field.readonly ? 'readonly' : ''}
            >${field.value || ''}</textarea>
          </div>
          ${field.helpText ? `<p class="mt-1 text-sm text-gray-500">${field.helpText}</p>` : ''}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ''}
        </div>
      `;
      break;
      
    case 'select':
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<label for="${fieldId}" class="${labelClass}">${field.label}${field.required ? ' *' : ''}</label>` : ''}
          <div class="relative">
            ${icon ? `<div class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">${icon}</div>` : ''}
            <select
              id="${fieldId}"
              name="${field.name}"
              class="${inputClass} w-full rounded-lg appearance-none ${icon ? 'pl-10' : ''} pr-10"
              ${field.required ? 'required' : ''}
              ${field.disabled ? 'disabled' : ''}
              ${field.multiple ? 'multiple' : ''}
            >
              ${field.placeholder ? `<option value="">${field.placeholder}</option>` : ''}
              ${field.options?.map(option => `
                <option 
                  value="${option.value}"
                  ${option.disabled ? 'disabled' : ''}
                  ${field.value === option.value ? 'selected' : ''}
                >
                  ${option.label}
                </option>
              `).join('') || ''}
            </select>
            <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </div>
          </div>
          ${field.helpText ? `<p class="mt-1 text-sm text-gray-500">${field.helpText}</p>` : ''}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ''}
        </div>
      `;
      break;
      
    case 'radio':
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<div class="${labelClass}">${field.label}${field.required ? ' *' : ''}</div>` : ''}
          <div class="space-y-2 mt-2">
            ${field.options?.map((option, idx) => `
              <label class="flex items-start cursor-pointer group">
                <input
                  type="radio"
                  id="${fieldId}-${idx}"
                  name="${field.name}"
                  value="${option.value}"
                  class="mt-1 w-4 h-4 text-primary border-gray-300 focus:ring-primary"
                  ${field.value === option.value ? 'checked' : ''}
                  ${field.required ? 'required' : ''}
                  ${option.disabled ? 'disabled' : ''}
                />
                <div class="ml-3">
                  <span class="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    ${option.icon ? `<span class="inline-block mr-2">${option.icon}</span>` : ''}
                    ${option.label}
                  </span>
                  ${option.description ? `<p class="text-sm text-gray-500">${option.description}</p>` : ''}
                </div>
              </label>
            `).join('') || ''}
          </div>
          ${field.helpText ? `<p class="mt-2 text-sm text-gray-500">${field.helpText}</p>` : ''}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ''}
        </div>
      `;
      break;
      
    case 'checkbox':
      if (field.options && field.options.length > 1) {
        // Multiple checkboxes
        fieldHTML = `
          <div class="${wrapperClass}">
            ${field.label ? `<div class="${labelClass}">${field.label}${field.required ? ' *' : ''}</div>` : ''}
            <div class="space-y-2 mt-2">
              ${field.options.map((option, idx) => `
                <label class="flex items-start cursor-pointer group">
                  <input
                    type="checkbox"
                    id="${fieldId}-${idx}"
                    name="${field.name}[]"
                    value="${option.value}"
                    class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                    ${Array.isArray(field.value) && field.value.includes(option.value) ? 'checked' : ''}
                    ${option.disabled ? 'disabled' : ''}
                  />
                  <div class="ml-3">
                    <span class="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                      ${option.icon ? `<span class="inline-block mr-2">${option.icon}</span>` : ''}
                      ${option.label}
                    </span>
                    ${option.description ? `<p class="text-sm text-gray-500">${option.description}</p>` : ''}
                  </div>
                </label>
              `).join('') || ''}
            </div>
            ${field.helpText ? `<p class="mt-2 text-sm text-gray-500">${field.helpText}</p>` : ''}
            ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ''}
          </div>
        `;
      } else {
        // Single checkbox
        fieldHTML = `
          <div class="${wrapperClass}">
            <label class="flex items-start cursor-pointer">
              <input
                type="checkbox"
                id="${fieldId}"
                name="${field.name}"
                class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                ${field.value ? 'checked' : ''}
                ${field.required ? 'required' : ''}
                ${field.disabled ? 'disabled' : ''}
              />
              <div class="ml-3">
                <span class="text-sm font-medium text-gray-700">
                  ${field.label}${field.required ? ' *' : ''}
                </span>
                ${field.helpText ? `<p class="text-sm text-gray-500">${field.helpText}</p>` : ''}
              </div>
            </label>
            ${field.errorMessage ? `<p class="mt-1 ml-7 text-sm text-red-600">${field.errorMessage}</p>` : ''}
          </div>
        `;
      }
      break;
      
    case 'file':
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<label for="${fieldId}" class="${labelClass}">${field.label}${field.required ? ' *' : ''}</label>` : ''}
          <div class="mt-1">
            <div class="flex items-center justify-center w-full">
              <label for="${fieldId}" class="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                  ${fieldIcons.upload}
                  <p class="mb-2 text-sm text-gray-500">
                    <span class="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p class="text-xs text-gray-500">${field.accept || 'Any file type'}</p>
                </div>
                <input
                  type="file"
                  id="${fieldId}"
                  name="${field.name}"
                  class="hidden"
                  accept="${field.accept || ''}"
                  ${field.multiple ? 'multiple' : ''}
                  ${field.required ? 'required' : ''}
                  ${field.disabled ? 'disabled' : ''}
                />
              </label>
            </div>
          </div>
          ${field.helpText ? `<p class="mt-1 text-sm text-gray-500">${field.helpText}</p>` : ''}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ''}
        </div>
      `;
      break;
      
    case 'toggle':
      fieldHTML = `
        <div class="${wrapperClass}">
          <label class="flex items-center justify-between cursor-pointer">
            <div>
              <span class="text-sm font-medium text-gray-700">
                ${field.label}${field.required ? ' *' : ''}
              </span>
              ${field.helpText ? `<p class="text-sm text-gray-500">${field.helpText}</p>` : ''}
            </div>
            <button
              type="button"
              role="switch"
              aria-checked="${field.value ? 'true' : 'false'}"
              class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${field.value ? 'bg-primary' : 'bg-gray-200'}"
              onclick="this.setAttribute('aria-checked', this.getAttribute('aria-checked') === 'true' ? 'false' : 'true'); this.classList.toggle('bg-primary'); this.classList.toggle('bg-gray-200'); this.querySelector('span').classList.toggle('translate-x-5'); this.querySelector('span').classList.toggle('translate-x-0');"
            >
              <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${field.value ? 'translate-x-5' : 'translate-x-1'}"></span>
            </button>
          </label>
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ''}
        </div>
      `;
      break;
      
    case 'rating':
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<div class="${labelClass}">${field.label}${field.required ? ' *' : ''}</div>` : ''}
          <div class="flex items-center space-x-1 mt-2">
            ${Array.from({ length: field.max || 5 }, (_, i) => `
              <button
                type="button"
                class="text-2xl transition-colors hover:text-yellow-400 ${i < (field.value || 0) ? 'text-yellow-400' : 'text-gray-300'}"
                onclick="
                  const stars = this.parentElement.querySelectorAll('button');
                  const rating = ${i + 1};
                  stars.forEach((star, idx) => {
                    star.classList.toggle('text-yellow-400', idx < rating);
                    star.classList.toggle('text-gray-300', idx >= rating);
                  });
                "
              >
                ★
              </button>
            `).join('')}
          </div>
          <input type="hidden" name="${field.name}" value="${field.value || 0}" />
          ${field.helpText ? `<p class="mt-1 text-sm text-gray-500">${field.helpText}</p>` : ''}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ''}
        </div>
      `;
      break;
      
    default:
      fieldHTML = `
        <div class="${wrapperClass}">
          <p class="text-sm text-gray-500">Unsupported field type: ${field.type}</p>
        </div>
      `;
  }
  
  return fieldHTML;
};

/**
 * Generate step indicator
 */
const generateStepIndicator = (steps: FormStep[], currentStep: number): string => {
  return `
    <div class="flex items-center justify-between mb-8">
      ${steps.map((step, idx) => `
        <div class="flex items-center ${idx < steps.length - 1 ? 'flex-1' : ''}">
          <div class="relative">
            <div class="${stepStyles.default} ${idx === currentStep ? stepStyles.active : idx < currentStep ? stepStyles.completed : ''}">
              ${idx < currentStep ? '✓' : idx + 1}
            </div>
            <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <p class="text-xs font-medium ${idx === currentStep ? 'text-primary' : 'text-gray-500'}">
                ${step.title}
              </p>
            </div>
          </div>
          ${idx < steps.length - 1 ? `
            <div class="flex-1 h-0.5 mx-2 ${idx < currentStep ? 'bg-primary' : 'bg-gray-300'}"></div>
          ` : ''}
        </div>
      `).join('')}
    </div>
  `;
};

/**
 * Generate progress bar
 */
const generateProgressBar = (current: number, total: number): string => {
  const percentage = (current / total) * 100;
  return `
    <div class="${progressBarStyles.default}">
      <div class="${progressBarStyles.fill}" style="width: ${percentage}%"></div>
    </div>
  `;
};

/**
 * Generate form navigation buttons
 */
const generateNavButtons = (currentStep: number, totalSteps: number, submitText: string): string => {
  return `
    <div class="flex items-center justify-between mt-8">
      ${currentStep > 0 ? `
        <button
          type="button"
          class="px-6 py-2 text-gray-600 hover:text-gray-900 transition-colors"
          onclick="previousStep()"
        >
          ← Previous
        </button>
      ` : '<div></div>'}
      
      ${currentStep < totalSteps - 1 ? `
        <button
          type="button"
          class="${buttonStyles.primary}"
          onclick="nextStep()"
        >
          Next →
        </button>
      ` : `
        <button
          type="submit"
          class="${buttonStyles.primary}"
        >
          ${submitText}
        </button>
      `}
    </div>
  `;
};

/**
 * Advanced Contact Form template generator
 */
export const contactFormTemplate = (props: ContactFormProps): string => {
  const {
    title,
    subtitle,
    description,
    fields = [],
    steps,
    layout = { type: 'single', columns: 1, gap: 'lg', labelPosition: 'top', alignment: 'left' },
    style = { variant: 'default', colorScheme: 'light', size: 'md' },
    captcha,
    submitText = 'Submit',
    submitIcon,
    loadingText = 'Sending...',
    successMessage = 'Thank you! Your message has been sent successfully.',
    errorMessage = 'Sorry, there was an error sending your message. Please try again.',
    showProgress = false,
    showStepNumbers = true,
    termsAndConditions,
    privacyPolicy,
    containerClassName = '',
    formId = 'contact-form'
  } = props;
  
  // Determine if multi-step form
  const isMultiStep = steps && steps.length > 0;
  const currentStep = 0; // Default to first step
  
  // Get fields for current view
  const currentFields = isMultiStep && steps ? steps[currentStep].fields : fields;
  
  // Layout classes
  const layoutClasses = layout.type === 'multi-column' ? `grid grid-cols-${layout.columns * 4 || 12} gap-${layout.gap || 4}` : 'space-y-6';
  
  // Generate form HTML
  return `
    <div class="contact-form-container ${containerClassName}">
      ${title || subtitle || description ? `
        <div class="mb-8">
          ${title ? `<h2 class="text-3xl font-bold text-gray-900 dark:text-white">${title}</h2>` : ''}
          ${subtitle ? `<p class="text-lg text-gray-600 dark:text-gray-400 mt-2">${subtitle}</p>` : ''}
          ${description ? `<p class="text-sm text-gray-500 dark:text-gray-500 mt-4">${description}</p>` : ''}
        </div>
      ` : ''}
      
      ${isMultiStep && showProgress && steps ? generateProgressBar(currentStep + 1, steps.length) : ''}
      ${isMultiStep && showStepNumbers && steps ? generateStepIndicator(steps, currentStep) : ''}
      
      <form id="${formId}" class="space-y-6 ${isMultiStep ? 'mt-12' : ''}">
        ${isMultiStep && steps ? `
          <div class="step-container" data-step="${currentStep}">
            ${steps[currentStep].title ? `
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                ${steps[currentStep].icon || ''} ${steps[currentStep].title}
              </h3>
            ` : ''}
            ${steps[currentStep].subtitle ? `
              <p class="text-gray-600 dark:text-gray-400 mb-6">${steps[currentStep].subtitle}</p>
            ` : ''}
            ${steps[currentStep].description ? `
              <p class="text-sm text-gray-500 dark:text-gray-500 mb-6">${steps[currentStep].description}</p>
            ` : ''}
            <div class="${layoutClasses}">
              ${steps[currentStep].fields.map(field => generateField(field, style.variant)).join('')}
            </div>
          </div>
        ` : `
          <div class="${layoutClasses}">
            ${currentFields.map(field => generateField(field, style.variant)).join('')}
          </div>
        `}
        
        ${captcha?.enabled ? `
          <div class="captcha-container">
            ${captcha.type === 'math' ? `
              <div class="flex items-center space-x-4">
                <label class="text-sm font-medium text-gray-700">
                  Verify you're human: <span id="math-challenge">2 + 3 = ?</span>
                </label>
                <input
                  type="text"
                  name="captcha"
                  class="${inputStyles.default} w-20"
                  required
                />
              </div>
            ` : captcha.type === 'recaptcha' ? `
              <div class="g-recaptcha" data-sitekey="${captcha.siteKey || ''}"></div>
            ` : captcha.type === 'hcaptcha' ? `
              <div class="h-captcha" data-sitekey="${captcha.siteKey || ''}"></div>
            ` : ''}
          </div>
        ` : ''}
        
        ${termsAndConditions?.enabled || privacyPolicy?.enabled ? `
          <div class="space-y-3">
            ${termsAndConditions?.enabled ? `
              <label class="flex items-start">
                <input
                  type="checkbox"
                  name="terms"
                  class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                  ${termsAndConditions.required ? 'required' : ''}
                />
                <span class="ml-2 text-sm text-gray-600">
                  ${termsAndConditions.text || 'I agree to the'}
                  ${termsAndConditions.link ? `
                    <a href="${termsAndConditions.link}" target="_blank" class="text-primary hover:underline">
                      Terms and Conditions
                    </a>
                  ` : 'Terms and Conditions'}
                </span>
              </label>
            ` : ''}
            
            ${privacyPolicy?.enabled ? `
              <label class="flex items-start">
                <input
                  type="checkbox"
                  name="privacy"
                  class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <span class="ml-2 text-sm text-gray-600">
                  ${privacyPolicy.text || 'I have read and accept the'}
                  ${privacyPolicy.link ? `
                    <a href="${privacyPolicy.link}" target="_blank" class="text-primary hover:underline">
                      Privacy Policy
                    </a>
                  ` : 'Privacy Policy'}
                </span>
              </label>
            ` : ''}
          </div>
        ` : ''}
        
        ${isMultiStep && steps ? 
          generateNavButtons(currentStep, steps.length, submitText) : `
          <div class="flex items-center justify-end space-x-4">
            <button
              type="button"
              class="px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors"
              onclick="this.closest('form').reset()"
            >
              Reset
            </button>
            <button
              type="submit"
              class="${buttonStyles.primary} flex items-center"
            >
              ${submitIcon ? `<span class="mr-2">${submitIcon}</span>` : ''}
              <span class="submit-text">${submitText}</span>
              <span class="loading-text hidden">${loadingText}</span>
            </button>
          </div>
        `}
      </form>
      
      <!-- Success/Error Messages -->
      <div id="form-message" class="hidden mt-6 p-4 rounded-lg">
        <div class="success-message hidden bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg">
          <div class="flex items-center">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <span>${successMessage}</span>
          </div>
        </div>
        <div class="error-message hidden bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg">
          <div class="flex items-center">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
            </svg>
            <span>${errorMessage}</span>
          </div>
        </div>
      </div>
      
      ${isMultiStep ? `
        <script>
          let currentStep = 0;
          const totalSteps = ${steps?.length || 1};
          
          function nextStep() {
            if (currentStep < totalSteps - 1) {
              // Validate current step
              const stepContainer = document.querySelector(\`[data-step="\${currentStep}"]\`);
              const inputs = stepContainer.querySelectorAll('input[required], textarea[required], select[required]');
              let valid = true;
              
              inputs.forEach(input => {
                if (!input.value) {
                  input.classList.add('border-red-500');
                  valid = false;
                } else {
                  input.classList.remove('border-red-500');
                }
              });
              
              if (valid) {
                // Hide current step
                stepContainer.style.display = 'none';
                
                // Show next step
                currentStep++;
                const nextContainer = document.querySelector(\`[data-step="\${currentStep}"]\`);
                nextContainer.style.display = 'block';
                
                // Update progress and indicators
                updateProgress();
              }
            }
          }
          
          function previousStep() {
            if (currentStep > 0) {
              // Hide current step
              const stepContainer = document.querySelector(\`[data-step="\${currentStep}"]\`);
              stepContainer.style.display = 'none';
              
              // Show previous step
              currentStep--;
              const prevContainer = document.querySelector(\`[data-step="\${currentStep}"]\`);
              prevContainer.style.display = 'block';
              
              // Update progress and indicators
              updateProgress();
            }
          }
          
          function updateProgress() {
            // Update progress bar
            const progressBar = document.querySelector('.progress-fill');
            if (progressBar) {
              const percentage = ((currentStep + 1) / totalSteps) * 100;
              progressBar.style.width = percentage + '%';
            }
            
            // Update step indicators
            const indicators = document.querySelectorAll('.step-indicator');
            indicators.forEach((indicator, idx) => {
              if (idx === currentStep) {
                indicator.classList.add('active');
                indicator.classList.remove('completed');
              } else if (idx < currentStep) {
                indicator.classList.add('completed');
                indicator.classList.remove('active');
              } else {
                indicator.classList.remove('active', 'completed');
              }
            });
          }
        </script>
      ` : ''}
      
      <script>
        document.getElementById('${formId}').addEventListener('submit', function(e) {
          e.preventDefault();
          
          // Show loading state
          const submitBtn = this.querySelector('button[type="submit"]');
          const submitText = submitBtn.querySelector('.submit-text');
          const loadingText = submitBtn.querySelector('.loading-text');
          
          if (submitText && loadingText) {
            submitText.classList.add('hidden');
            loadingText.classList.remove('hidden');
          }
          submitBtn.disabled = true;
          
          // Simulate form submission
          setTimeout(() => {
            // Show success message
            const messageContainer = document.getElementById('form-message');
            const successMessage = messageContainer.querySelector('.success-message');
            
            messageContainer.classList.remove('hidden');
            successMessage.classList.remove('hidden');
            
            // Reset form
            this.reset();
            
            // Reset button state
            if (submitText && loadingText) {
              submitText.classList.remove('hidden');
              loadingText.classList.add('hidden');
            }
            submitBtn.disabled = false;
            
            // Hide message after 5 seconds
            setTimeout(() => {
              messageContainer.classList.add('hidden');
              successMessage.classList.add('hidden');
            }, 5000);
          }, 2000);
        });
      </script>
    </div>
  `;
};

export default contactFormTemplate;