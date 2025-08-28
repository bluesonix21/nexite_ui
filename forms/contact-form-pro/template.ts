/**
 * @fileoverview Contact Form Pro template generator
 * Creates advanced contact forms with multiple field types and features
 */

import { ContactFormProProps, ContactField, FormSection } from './types';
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
 * Generates form field HTML based on type
 */
function generateField(field: ContactField, props: ContactFormProProps, index: number): string {
  const style = props.style || 'modern';
  const size = props.size || 'md';
  const layout = props.layout || 'single-column';
  
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  const layoutConfig = layoutVariants[layout];
  
  const fieldConfig = fieldTypeConfig[field.type as keyof typeof fieldTypeConfig] || { type: field.type };
  const isFloating = style === 'floating';
  
  const fieldId = `${props.sectionId || 'contact'}-${field.name}`;
  const labelText = field.label + (field.required && props.validation?.showRequired ? ` ${props.validation.requiredIndicator || '*'}` : '');
  
  const widthClass = field.width ? {
    'full': 'col-span-full',
    'half': 'col-span-1',
    'third': 'col-span-1 lg:col-span-1',
    'quarter': 'col-span-1 lg:col-span-1',
    'two-thirds': 'col-span-2'
  }[field.width] : '';

  // Handle different field types
  switch (field.type) {
    case 'textarea':
      return `
        <div class="${widthClass} ${field.className || ''}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ''}>
          
          ${!isFloating && field.label ? `
            <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle}">
              ${labelText}
            </label>
          ` : ''}
          
          <div class="relative">
            ${field.icon ? `
              <div class="absolute top-3 left-3 text-gray-400">
                ${field.icon}
              </div>
            ` : ''}
            
            <textarea id="${fieldId}"
              name="${field.name}"
              placeholder="${field.placeholder || ''}"
              ${field.required ? 'required' : ''}
              ${field.validation?.minLength ? `minlength="${field.validation.minLength}"` : ''}
              ${field.validation?.maxLength ? `maxlength="${field.validation.maxLength}"` : ''}
              ${props.autoFocus && index === 0 ? 'autofocus' : ''}
              ${field.autoComplete ? `autocomplete="${field.autoComplete}"` : ''}
              rows="4"
              class="${styleConfig.field} ${sizeConfig.field} ${field.icon ? 'pl-10' : ''} ${props.fieldClassName || ''} peer resize-vertical"
              data-field-input="${field.name}"
              ${Object.entries(field.attributes || {}).map(([key, value]) => `${key}="${value}"`).join(' ')}></textarea>
            
            ${isFloating && field.label ? `
              <label for="${fieldId}" class="${styleConfig.label}">
                ${labelText}
              </label>
            ` : ''}
            
            ${field.showCharCount && field.validation?.maxLength ? `
              <div class="absolute bottom-2 right-2 text-xs text-gray-400">
                <span data-char-count="${field.name}">0</span>/${field.validation.maxLength}
              </div>
            ` : ''}
          </div>
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
              ${field.description}
            </p>
          ` : ''}
          
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;

    case 'select':
      return `
        <div class="${widthClass} ${field.className || ''}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ''}>
          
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
              ${field.attributes?.multiple ? 'multiple' : ''}
              class="${styleConfig.field} ${sizeConfig.field} ${field.icon ? 'pl-10' : ''} ${props.fieldClassName || ''}"
              data-field-input="${field.name}"
              ${Object.entries(field.attributes || {}).map(([key, value]) => `${key}="${value}"`).join(' ')}>
              
              ${!field.required ? `<option value="">${field.placeholder || 'Select an option'}</option>` : ''}
              
              ${field.options?.map(option => `
                <option value="${option.value}" 
                  ${option.disabled ? 'disabled' : ''}
                  ${Array.isArray(field.defaultValue) ? 
                    field.defaultValue.includes(option.value) ? 'selected' : '' :
                    option.value === field.defaultValue ? 'selected' : ''}>
                  ${option.label}
                </option>
              `).join('') || ''}
            </select>
          </div>
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
              ${field.description}
            </p>
          ` : ''}
          
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;

    case 'radio':
      return `
        <div class="${widthClass} ${field.className || ''}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ''}>
          
          ${field.label ? `
            <fieldset>
              <legend class="${styleConfig.label} ${sizeConfig.subtitle} mb-3">
                ${labelText}
              </legend>
              
              <div class="space-y-2">
                ${field.options?.map((option, optIndex) => `
                  <label class="flex items-center gap-3 cursor-pointer">
                    <input type="radio" 
                      id="${fieldId}-${optIndex}"
                      name="${field.name}"
                      value="${option.value}"
                      ${option.disabled ? 'disabled' : ''}
                      ${option.value === field.defaultValue ? 'checked' : ''}
                      ${field.required ? 'required' : ''}
                      class="text-blue-600 focus:ring-blue-500"
                      data-field-input="${field.name}">
                    <span class="${styleConfig.description}">${option.label}</span>
                  </label>
                `).join('') || ''}
              </div>
            </fieldset>
          ` : ''}
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-2">
              ${field.description}
            </p>
          ` : ''}
          
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;

    case 'checkbox':
      if (field.options && field.options.length > 1) {
        // Multiple checkboxes
        return `
          <div class="${widthClass} ${field.className || ''}" 
            data-field="${field.name}"
            ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ''}>
            
            ${field.label ? `
              <fieldset>
                <legend class="${styleConfig.label} ${sizeConfig.subtitle} mb-3">
                  ${labelText}
                </legend>
                
                <div class="space-y-2">
                  ${field.options.map((option, optIndex) => `
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" 
                        id="${fieldId}-${optIndex}"
                        name="${field.name}[]"
                        value="${option.value}"
                        ${option.disabled ? 'disabled' : ''}
                        ${Array.isArray(field.defaultValue) && field.defaultValue.includes(option.value) ? 'checked' : ''}
                        class="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                        data-field-input="${field.name}">
                      <span class="${styleConfig.description}">${option.label}</span>
                    </label>
                  `).join('')}
                </div>
              </fieldset>
            ` : ''}
            
            ${field.description ? `
              <p class="${styleConfig.description} ${sizeConfig.description} mt-2">
                ${field.description}
              </p>
            ` : ''}
            
            <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
          </div>
        `;
      } else {
        // Single checkbox
        return `
          <div class="${widthClass} ${field.className || ''}" 
            data-field="${field.name}"
            ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ''}>
            
            <label class="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" 
                id="${fieldId}"
                name="${field.name}"
                value="${field.options?.[0]?.value || 'true'}"
                ${field.required ? 'required' : ''}
                ${field.defaultValue === 'true' || field.defaultValue === field.options?.[0]?.value ? 'checked' : ''}
                class="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                data-field-input="${field.name}">
              <span class="${styleConfig.label} ${sizeConfig.description}">
                ${labelText}
              </span>
            </label>
            
            ${field.description ? `
              <p class="${styleConfig.description} ${sizeConfig.description} mt-1 ml-7">
                ${field.description}
              </p>
            ` : ''}
            
            <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
          </div>
        `;
      }

    case 'file':
      return `
        <div class="${widthClass} ${field.className || ''}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ''}>
          
          ${field.label ? `
            <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle}">
              ${labelText}
            </label>
          ` : ''}
          
          <div class="relative">
            <input type="file" 
              id="${fieldId}"
              name="${field.name}"
              ${field.required ? 'required' : ''}
              ${field.attributes?.multiple ? 'multiple' : ''}
              ${field.validation?.fileTypes ? `accept="${field.validation.fileTypes.join(',')}"` : ''}
              class="${styleConfig.field} ${sizeConfig.field} ${props.fieldClassName || ''} file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              data-field-input="${field.name}"
              ${Object.entries(field.attributes || {}).map(([key, value]) => `${key}="${value}"`).join(' ')}>
            
            ${field.validation?.maxFileSize ? `
              <div class="text-xs text-gray-500 mt-1">
                Max file size: ${field.validation.maxFileSize}MB
              </div>
            ` : ''}
          </div>
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
              ${field.description}
            </p>
          ` : ''}
          
          <div class="file-preview hidden mt-2" data-file-preview="${field.name}"></div>
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;

    case 'range':
      return `
        <div class="${widthClass} ${field.className || ''}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ''}>
          
          ${field.label ? `
            <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle} flex justify-between">
              <span>${labelText}</span>
              <span class="text-blue-600 font-medium" data-range-value="${field.name}">
                ${field.defaultValue || field.validation?.min || 0}
              </span>
            </label>
          ` : ''}
          
          <input type="range" 
            id="${fieldId}"
            name="${field.name}"
            min="${field.validation?.min || 0}"
            max="${field.validation?.max || 100}"
            value="${field.defaultValue || field.validation?.min || 0}"
            ${field.required ? 'required' : ''}
            class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            data-field-input="${field.name}"
            ${Object.entries(field.attributes || {}).map(([key, value]) => `${key}="${value}"`).join(' ')}>
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
              ${field.description}
            </p>
          ` : ''}
          
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;

    default:
      // Standard input fields (text, email, phone, number, url, date, time)
      return `
        <div class="${widthClass} ${field.className || ''}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ''}>
          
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
              placeholder="${field.placeholder || ''}"
              ${field.required ? 'required' : ''}
              ${field.defaultValue ? `value="${field.defaultValue}"` : ''}
              ${field.validation?.pattern ? `pattern="${field.validation.pattern}"` : fieldConfig.pattern ? `pattern="${fieldConfig.pattern}"` : ''}
              ${field.validation?.minLength ? `minlength="${field.validation.minLength}"` : ''}
              ${field.validation?.maxLength ? `maxlength="${field.validation.maxLength}"` : ''}
              ${field.validation?.min ? `min="${field.validation.min}"` : ''}
              ${field.validation?.max ? `max="${field.validation.max}"` : ''}
              ${props.autoFocus && index === 0 ? 'autofocus' : ''}
              ${field.autoComplete ? `autocomplete="${field.autoComplete}"` : ''}
              class="${styleConfig.field} ${sizeConfig.field} ${field.icon ? 'pl-10' : ''} ${props.fieldClassName || ''} peer"
              data-field-input="${field.name}"
              ${Object.entries(field.attributes || {}).map(([key, value]) => `${key}="${value}"`).join(' ')}>
            
            ${isFloating && field.label ? `
              <label for="${fieldId}" class="${styleConfig.label}">
                ${labelText}
              </label>
            ` : ''}
            
            ${field.showCharCount && field.validation?.maxLength ? `
              <div class="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-gray-400">
                <span data-char-count="${field.name}">0</span>/${field.validation.maxLength}
              </div>
            ` : ''}
          </div>
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
              ${field.description}
            </p>
          ` : ''}
          
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;
  }
}

/**
 * Generates form section
 */
function generateSection(section: FormSection, fields: ContactField[], props: ContactFormProProps): string {
  const style = props.style || 'modern';
  const layout = props.layout || 'single-column';
  
  const styleConfig = styleVariants[style];
  const layoutConfig = layoutVariants[layout];
  
  const sectionFields = fields.filter(field => 
    section.fields.includes(field.name)
  );

  if (layout === 'accordion') {
    return `
      <div class="${layoutConfig.section}" data-section="${section.id}">
        <div class="${layoutConfig.sectionHeader}"
          data-section-toggle="${section.id}">
          <div class="flex items-center gap-3">
            ${section.icon ? `
              <div class="text-blue-600 dark:text-blue-400">
                ${section.icon}
              </div>
            ` : ''}
            <div>
              <h3 class="${styleConfig.sectionTitle}">${section.title}</h3>
              ${section.description ? `
                <p class="${styleConfig.description} text-sm mt-1">${section.description}</p>
              ` : ''}
            </div>
          </div>
          <div class="text-gray-400" data-section-icon="${section.id}">
            ${section.collapsed ? iconPresets.expand : iconPresets.collapse}
          </div>
        </div>
        
        <div class="${layoutConfig.sectionContent} ${section.collapsed ? layoutConfig.sectionCollapsed : ''}"
          data-section-content="${section.id}">
          <div class="${layoutConfig.grid}">
            ${sectionFields.map((field, index) => generateField(field, props, index)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="${layoutConfig.section} ${props.sectionClassName || ''}" data-section="${section.id}">
      <div class="${layoutConfig.sectionHeader}">
        <div class="flex items-center gap-3 mb-2">
          ${section.icon ? `
            <div class="text-blue-600 dark:text-blue-400">
              ${section.icon}
            </div>
          ` : ''}
          <h3 class="${styleConfig.sectionTitle}">${section.title}</h3>
        </div>
        ${section.description ? `
          <p class="${styleConfig.description}">${section.description}</p>
        ` : ''}
      </div>
      
      <div class="${layoutConfig.grid}">
        ${sectionFields.map((field, index) => generateField(field, props, index)).join('')}
      </div>
    </div>
  `;
}

/**
 * Generates form buttons
 */
function generateButtons(props: ContactFormProProps): string {
  const style = props.style || 'modern';
  const size = props.size || 'md';
  const layout = props.layout || 'single-column';
  
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  const layoutConfig = layoutVariants[layout];
  
  const submitText = props.submitText || 'Send Message';
  const loadingText = props.loadingText || 'Sending...';
  
  return `
    <div class="${layoutConfig.button} ${layout === 'multi-step' ? 'justify-between' : 'justify-end'} mt-8">
      ${layout === 'multi-step' ? `
        <button type="button" 
          class="${styleConfig.secondaryButton} ${sizeConfig.button} hidden"
          data-prev-step>
          ${iconPresets.prev}
          Previous
        </button>
      ` : ''}
      
      <div class="flex gap-4">
        ${props.resetText ? `
          <button type="reset" 
            class="${styleConfig.secondaryButton} ${sizeConfig.button}"
            data-reset-form>
            ${iconPresets.reset}
            ${props.resetText}
          </button>
        ` : ''}
        
        ${props.enableDraftSave ? `
          <button type="button" 
            class="${styleConfig.secondaryButton} ${sizeConfig.button}"
            data-save-draft>
            ${iconPresets.save}
            ${props.saveDraftText || 'Save Draft'}
          </button>
        ` : ''}
        
        ${layout === 'multi-step' ? `
          <button type="button" 
            class="${styleConfig.button} ${sizeConfig.button}"
            data-next-step>
            Next
            ${iconPresets.next}
          </button>
        ` : ''}
        
        <button type="submit" 
          class="${styleConfig.button} ${sizeConfig.button} ${props.buttonClassName || ''}"
          data-submit-button>
          
          <span class="submit-text flex items-center gap-2">
            ${props.submitIcon ? props.submitIcon : iconPresets.submit}
            ${submitText}
          </span>
          
          <span class="loading-text hidden flex items-center gap-2">
            ${iconPresets.loading}
            ${loadingText}
          </span>
        </button>
      </div>
    </div>
  `;
}

/**
 * Generates success message
 */
function generateSuccessMessage(props: ContactFormProProps): string {
  if (!props.successConfig) return '';
  
  const style = props.style || 'modern';
  const styleConfig = styleVariants[style];
  
  return `
    <div class="success-message hidden text-center space-y-6" data-success-message>
      <div class="flex items-center justify-center">
        <div class="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
          ${props.successConfig.icon || iconPresets.success}
        </div>
      </div>
      
      <div>
        <h3 class="${styleConfig.title} ${styleConfig.success} mb-3">
          Success!
        </h3>
        <p class="${styleConfig.description}">
          ${props.successConfig.message}
        </p>
      </div>
      
      ${props.successConfig.buttons?.length ? `
        <div class="flex items-center justify-center gap-4">
          ${props.successConfig.buttons.map(button => `
            <button class="${button.style === 'secondary' ? styleConfig.secondaryButton : styleConfig.button} px-6 py-3 rounded-lg transition-colors"
              onclick="${button.action}">
              ${button.label}
            </button>
          `).join('')}
        </div>
      ` : ''}
      
      ${props.successConfig.showFormAgain ? `
        <button class="${styleConfig.secondaryButton} px-4 py-2 rounded-lg transition-colors"
          data-show-form-again>
          Send Another Message
        </button>
      ` : ''}
    </div>
  `;
}

/**
 * Generates progress bar for multi-step forms
 */
function generateProgressBar(sections: FormSection[], props: ContactFormProProps): string {
  if (props.layout !== 'multi-step' || !props.stepNavigation?.showProgress) return '';
  
  const style = props.style || 'modern';
  const styleConfig = styleVariants[style];
  
  return `
    <div class="progress-container mb-8" data-progress-container>
      <div class="flex justify-between mb-2">
        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
          Progress
        </span>
        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
          <span data-current-step>1</span> of ${sections.length}
        </span>
      </div>
      
      <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div class="bg-blue-600 h-2 rounded-full transition-all duration-300" 
          style="width: ${100 / sections.length}%"
          data-progress-bar></div>
      </div>
      
      ${props.stepNavigation?.showStepNumbers ? `
        <div class="flex justify-between mt-4">
          ${sections.map((section, index) => `
            <div class="flex flex-col items-center">
              <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors
                ${index === 0 ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}"
                data-step-indicator="${index}">
                ${index + 1}
              </div>
              <span class="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center max-w-20">
                ${section.title}
              </span>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates JavaScript for form interactions
 */
function generateScript(props: ContactFormProProps): string {
  return `
    <script>
      (function() {
        const form = document.querySelector('[data-contact-form]');
        if (!form) return;
        
        const submitButton = form.querySelector('[data-submit-button]');
        const successMessage = form.querySelector('[data-success-message]');
        
        // Form validation logic
        function validateField(field, value) {
          const fieldConfig = {
            email: {
              pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/,
              message: 'Please enter a valid email address'
            },
            phone: {
              pattern: /^[\\+]?[1-9][\\d]{0,15}$/,
              message: 'Please enter a valid phone number'
            },
            url: {
              pattern: /^https?:\\/\\/.+/,
              message: 'Please enter a valid URL'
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
          
          if (field.type === 'file' && field.files.length > 0) {
            const maxSize = parseInt(field.dataset.maxSize) || 10;
            for (let file of field.files) {
              if (file.size > maxSize * 1024 * 1024) {
                return \`File size must be less than \${maxSize}MB\`;
              }
            }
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
        
        // Character count
        ${props.fields?.some(f => f.showCharCount) ? `
          form.querySelectorAll('[data-char-count]').forEach(counter => {
            const fieldName = counter.dataset.charCount;
            const field = form.querySelector(\`[data-field-input="\${fieldName}"]\`);
            if (field) {
              field.addEventListener('input', () => {
                counter.textContent = field.value.length;
              });
            }
          });
        ` : ''}
        
        // Range inputs
        ${props.fields?.some(f => f.type === 'range') ? `
          form.querySelectorAll('input[type="range"]').forEach(range => {
            const valueDisplay = form.querySelector(\`[data-range-value="\${range.name}"]\`);
            if (valueDisplay) {
              range.addEventListener('input', () => {
                valueDisplay.textContent = range.value;
              });
            }
          });
        ` : ''}
        
        // File upload preview
        ${props.enableFileUploads ? `
          form.querySelectorAll('input[type="file"]').forEach(fileInput => {
            fileInput.addEventListener('change', (e) => {
              const preview = form.querySelector(\`[data-file-preview="\${fileInput.name}"]\`);
              if (preview) {
                preview.innerHTML = '';
                preview.classList.remove('hidden');
                
                Array.from(e.target.files).forEach(file => {
                  const fileItem = document.createElement('div');
                  fileItem.className = 'flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400';
                  fileItem.innerHTML = \`
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"/>
                    </svg>
                    <span>\${file.name} (\${(file.size / 1024 / 1024).toFixed(2)}MB)</span>
                  \`;
                  preview.appendChild(fileItem);
                });
              }
            });
          });
        ` : ''}
        
        // Conditional fields
        ${props.fields?.some(f => f.conditional) ? `
          function checkConditionalFields() {
            form.querySelectorAll('[data-conditional]').forEach(field => {
              const conditional = JSON.parse(field.dataset.conditional);
              const dependentField = form.querySelector(\`[name="\${conditional.field}"]\`);
              
              if (dependentField) {
                let dependentValue = dependentField.value;
                if (dependentField.type === 'checkbox') {
                  dependentValue = dependentField.checked ? dependentField.value : '';
                }
                
                let showField = false;
                switch (conditional.operator) {
                  case 'equals':
                    showField = dependentValue === conditional.value;
                    break;
                  case 'not-equals':
                    showField = dependentValue !== conditional.value;
                    break;
                  case 'contains':
                    showField = dependentValue.includes(conditional.value);
                    break;
                  case 'not-contains':
                    showField = !dependentValue.includes(conditional.value);
                    break;
                }
                
                field.style.display = showField ? '' : 'none';
                
                // Clear field if hidden
                if (!showField) {
                  const input = field.querySelector('[data-field-input]');
                  if (input) {
                    input.value = '';
                    hideFieldError(input.name);
                  }
                }
              }
            });
          }
          
          form.addEventListener('change', checkConditionalFields);
          checkConditionalFields();
        ` : ''}
        
        // Multi-step functionality
        ${props.layout === 'multi-step' ? `
          let currentStep = 0;
          const steps = form.querySelectorAll('[data-section]');
          const nextBtn = form.querySelector('[data-next-step]');
          const prevBtn = form.querySelector('[data-prev-step]');
          const submitBtn = form.querySelector('[data-submit-button]');
          const progressBar = form.querySelector('[data-progress-bar]');
          const currentStepSpan = form.querySelector('[data-current-step]');
          
          function showStep(stepIndex) {
            steps.forEach((step, index) => {
              step.style.display = index === stepIndex ? 'block' : 'none';
            });
            
            prevBtn.style.display = stepIndex === 0 ? 'none' : 'inline-flex';
            nextBtn.style.display = stepIndex === steps.length - 1 ? 'none' : 'inline-flex';
            submitBtn.style.display = stepIndex === steps.length - 1 ? 'inline-flex' : 'none';
            
            if (progressBar) {
              const progress = ((stepIndex + 1) / steps.length) * 100;
              progressBar.style.width = progress + '%';
            }
            
            if (currentStepSpan) {
              currentStepSpan.textContent = stepIndex + 1;
            }
            
            // Update step indicators
            form.querySelectorAll('[data-step-indicator]').forEach((indicator, index) => {
              if (index <= stepIndex) {
                indicator.className = indicator.className.replace(/bg-gray-\\d+/, 'bg-blue-600').replace(/text-gray-\\d+/, 'text-white');
              } else {
                indicator.className = indicator.className.replace(/bg-blue-\\d+/, 'bg-gray-200').replace(/text-white/, 'text-gray-500');
              }
            });
          }
          
          nextBtn?.addEventListener('click', () => {
            // Validate current step
            const currentStepElement = steps[currentStep];
            const stepFields = currentStepElement.querySelectorAll('[data-field-input]');
            let isValid = true;
            
            stepFields.forEach(field => {
              const error = validateField(field, field.value);
              if (error) {
                showFieldError(field.name, error);
                isValid = false;
              } else {
                hideFieldError(field.name);
              }
            });
            
            if (isValid && currentStep < steps.length - 1) {
              currentStep++;
              showStep(currentStep);
            }
          });
          
          prevBtn?.addEventListener('click', () => {
            if (currentStep > 0) {
              currentStep--;
              showStep(currentStep);
            }
          });
          
          showStep(0);
        ` : ''}
        
        // Accordion sections
        ${props.layout === 'accordion' ? `
          form.querySelectorAll('[data-section-toggle]').forEach(toggle => {
            toggle.addEventListener('click', () => {
              const sectionId = toggle.dataset.sectionToggle;
              const content = form.querySelector(\`[data-section-content="\${sectionId}"]\`);
              const icon = form.querySelector(\`[data-section-icon="\${sectionId}"]\`);
              
              if (content && icon) {
                const isCollapsed = content.classList.contains('hidden');
                content.classList.toggle('hidden');
                icon.innerHTML = isCollapsed ? '${iconPresets.collapse}' : '${iconPresets.expand}';
              }
            });
          });
        ` : ''}
        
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
        
        // Draft saving
        ${props.enableDraftSave ? `
          const saveDraftBtn = form.querySelector('[data-save-draft]');
          const formId = '${props.sectionId || 'contact'}-form-draft';
          
          function saveDraft() {
            const formData = new FormData(form);
            const draftData = {};
            for (let [key, value] of formData.entries()) {
              draftData[key] = value;
            }
            localStorage.setItem(formId, JSON.stringify(draftData));
            
            ${props.onDraftSave ? `
              if (window.${props.onDraftSave}) {
                window.${props.onDraftSave}(draftData);
              }
            ` : ''}
          }
          
          function loadDraft() {
            const draftData = localStorage.getItem(formId);
            if (draftData) {
              const data = JSON.parse(draftData);
              Object.entries(data).forEach(([name, value]) => {
                const field = form.querySelector(\`[name="\${name}"]\`);
                if (field) {
                  if (field.type === 'checkbox' || field.type === 'radio') {
                    field.checked = field.value === value;
                  } else {
                    field.value = value;
                  }
                }
              });
              
              ${props.onDraftLoad ? `
                if (window.${props.onDraftLoad}) {
                  window.${props.onDraftLoad}(data);
                }
              ` : ''}
            }
          }
          
          saveDraftBtn?.addEventListener('click', saveDraft);
          
          ${props.autoSaveDrafts ? `
            setInterval(saveDraft, ${props.autoSaveInterval || 30000});
          ` : ''}
          
          loadDraft();
        ` : ''}
        
        // Form submission
        form.addEventListener('submit', async (e) => {
          e.preventDefault();
          
          // Clear previous errors
          form.querySelectorAll('.error-message').forEach(el => el.classList.add('hidden'));
          
          // Validate all visible fields
          let isValid = true;
          const formData = new FormData(form);
          
          form.querySelectorAll('[data-field-input]').forEach(field => {
            if (field.offsetParent !== null) { // Only validate visible fields
              const error = validateField(field, field.value);
              if (error) {
                showFieldError(field.name, error);
                field.classList.add('error');
                isValid = false;
              } else {
                field.classList.remove('error');
              }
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
                
                // Clear draft
                ${props.enableDraftSave ? `localStorage.removeItem(formId);` : ''}
                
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
            console.error('Contact form error:', error);
            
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
        
        // Show form again button
        const showFormAgainBtn = form.querySelector('[data-show-form-again]');
        showFormAgainBtn?.addEventListener('click', () => {
          form.classList.remove('hidden');
          successMessage?.classList.add('hidden');
          form.reset();
        });
        
        // Reset form
        const resetBtn = form.querySelector('[data-reset-form]');
        resetBtn?.addEventListener('click', () => {
          form.querySelectorAll('.error-message').forEach(el => el.classList.add('hidden'));
          ${props.enableDraftSave ? `localStorage.removeItem(formId);` : ''}
          
          ${props.onFormReset ? `
            if (window.${props.onFormReset}) {
              window.${props.onFormReset}();
            }
          ` : ''}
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
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function contactFormProTemplate(props: ContactFormProProps): string {
  const layout = props.layout || 'single-column';
  const style = props.style || 'modern';
  const size = props.size || 'md';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'lg';
  const alignment = props.alignment || 'left';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  
  // Default fields if none provided
  const defaultFields: ContactField[] = [
    {
      type: 'text',
      name: 'name',
      label: 'Full Name',
      placeholder: 'Enter your full name',
      required: true,
      width: 'half'
    },
    {
      type: 'email',
      name: 'email',
      label: 'Email Address',
      placeholder: 'Enter your email address',
      required: true,
      width: 'half'
    },
    {
      type: 'text',
      name: 'subject',
      label: 'Subject',
      placeholder: 'Enter message subject',
      required: true,
      width: 'full'
    },
    {
      type: 'textarea',
      name: 'message',
      label: 'Message',
      placeholder: 'Enter your message',
      required: true,
      width: 'full',
      showCharCount: true,
      validation: { maxLength: 1000 }
    }
  ];
  
  const fields = props.fields || defaultFields;
  const sections = props.sections || [];
  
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
    <section id="${props.sectionId || 'contact'}" 
      class="${paddingClass} ${props.containerClassName || ''}"
      style="${backgroundStyles}"
      data-contact-form-section>
      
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
          <div class="${layoutConfig.container} ${styleConfig.container} ${sizeConfig.container}">
            ${props.title || props.subtitle || props.description ? `
              <div class="text-center mb-12">
                ${props.subtitle ? `
                  <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                    ${props.subtitle}
                  </p>
                ` : ''}
                ${props.title ? `
                  <h2 class="${styleConfig.title} ${sizeConfig.title} mb-4">
                    ${props.title}
                  </h2>
                ` : ''}
                ${props.description ? `
                  <p class="${styleConfig.description} ${sizeConfig.description} max-w-2xl mx-auto">
                    ${props.description}
                  </p>
                ` : ''}
              </div>
            ` : ''}
            
            <form class="${layoutConfig.form} ${props.formClassName || ''}"
              action="${props.submission?.action || '#'}"
              method="${props.submission?.method || 'POST'}"
              enctype="${props.enableFileUploads ? 'multipart/form-data' : 'application/x-www-form-urlencoded'}"
              data-contact-form>
              
              ${layout === 'multi-step' && sections.length > 0 ? generateProgressBar(sections, props) : ''}
              
              <div class="${layoutConfig.fieldsContainer}">
                ${props.enableSections && sections.length > 0 ? 
                  sections.map(section => generateSection(section, fields, props)).join('') :
                  fields.map((field, index) => generateField(field, props, index)).join('')
                }
              </div>
              
              ${props.gdpr?.enabled ? `
                <div class="mt-6">
                  <label class="flex items-start gap-3">
                    <input type="checkbox" 
                      name="gdpr-consent"
                      ${props.gdpr.required ? 'required' : ''}
                      class="mt-1 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500">
                    <span class="${styleConfig.description} text-sm">
                      ${props.gdpr.consentText}
                    </span>
                  </label>
                </div>
              ` : ''}
              
              ${generateButtons(props)}
              
              ${props.privacyText || props.termsText ? `
                <div class="text-center mt-6 text-sm ${styleConfig.description}">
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
              ` : ''}
              
              ${props.showFooter && props.footerContent ? `
                <div class="text-center mt-8 text-sm ${styleConfig.description}">
                  ${props.footerContent}
                </div>
              ` : ''}
            </form>
            
            ${generateSuccessMessage(props)}
          </div>
        `}
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      ${props.enableAnimations ? `
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        [data-field]:not([style*="display: none"]) {
          animation: slide-down 0.3s ease-out;
        }
        
        .success-message {
          animation: fade-in 0.5s ease-out;
        }
      ` : ''}
      
      .error-message:not(.hidden) + [data-field-input],
      .error-message:not(.hidden) + div [data-field-input] {
        border-color: #ef4444;
        --tw-ring-color: #ef4444;
      }
      
      .slider::-webkit-slider-thumb {
        appearance: none;
        height: 20px;
        width: 20px;
        border-radius: 50%;
        background: #3b82f6;
        cursor: pointer;
      }
      
      .slider::-moz-range-thumb {
        height: 20px;
        width: 20px;
        border-radius: 50%;
        background: #3b82f6;
        cursor: pointer;
        border: none;
      }
    </style>
  `;
}