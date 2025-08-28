/**
 * @fileoverview Newsletter component HTML template generator
 */

import { NewsletterProps } from './types';
import { layoutVariants, sizeVariants, themeVariants } from './variants';

/**
 * Generate HTML template for newsletter component
 */
export const newsletterTemplate = (props: NewsletterProps): string => {
  const {
    title,
    description,
    placeholder = 'Enter your email address',
    buttonText = 'Subscribe',
    variant = 'stacked',
    size = 'md',
    theme = 'light',
    showIcon = true,
    required = true,
    privacyText = 'We respect your privacy. Unsubscribe at any time.',
    showPrivacy = true,
    containerClassName = '',
    titleClassName = '',
    descriptionClassName = '',
    inputClassName = '',
    buttonClassName = '',
    action = '#',
    method = 'POST',
    inputName = 'email',
    formId = 'newsletter-form',
    className = ''
  } = props;

  // Get variant styles
  const layoutStyle = layoutVariants[variant] || layoutVariants.stacked;
  const sizeStyle = sizeVariants[size] || sizeVariants.md;
  const themeStyle = themeVariants[theme] || themeVariants.light;

  // Combine classes
  const containerClasses = [
    layoutStyle.container,
    sizeStyle.container,
    themeStyle.container,
    containerClassName,
    className
  ].filter(Boolean).join(' ');

  const titleClasses = [
    layoutStyle.title,
    sizeStyle.title,
    themeStyle.title,
    titleClassName
  ].filter(Boolean).join(' ');

  const descriptionClasses = [
    layoutStyle.description,
    sizeStyle.description,
    themeStyle.description,
    descriptionClassName
  ].filter(Boolean).join(' ');

  const formClasses = [
    layoutStyle.form,
    sizeStyle.spacing
  ].filter(Boolean).join(' ');

  const inputClasses = [
    layoutStyle.input,
    sizeStyle.input,
    themeStyle.input,
    inputClassName
  ].filter(Boolean).join(' ');

  const buttonClasses = [
    layoutStyle.button,
    sizeStyle.button,
    themeStyle.button,
    buttonClassName
  ].filter(Boolean).join(' ');

  const privacyClasses = [
    layoutStyle.privacy,
    themeStyle.privacy
  ].filter(Boolean).join(' ');

  // Mail icon SVG
  const mailIcon = showIcon ? `
    <svg class="inline-block w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ` : '';

  return `
    <div class="${containerClasses}" 
         data-nexite-component="newsletter"
         data-nexite-version="1.0.0">
      
      <!-- Newsletter Header -->
      <div class="newsletter-header">
        <h2 class="${titleClasses}">
          ${showIcon && variant === 'minimal' ? mailIcon : ''}${title}
        </h2>
        ${description ? `
          <p class="${descriptionClasses}">
            ${description}
          </p>
        ` : ''}
      </div>

      <!-- Newsletter Form -->
      <form class="${formClasses}" 
            action="${action}" 
            method="${method}"
            id="${formId}"
            data-newsletter-form>
        
        <div class="input-group ${variant === 'inline' ? 'flex-1' : ''}">
          <label for="newsletter-email" class="sr-only">Email address</label>
          <input type="email" 
                 id="newsletter-email"
                 name="${inputName}"
                 class="${inputClasses}"
                 placeholder="${placeholder}"
                 ${required ? 'required' : ''}
                 aria-describedby="newsletter-description">
        </div>
        
        <button type="submit" 
                class="${buttonClasses}"
                aria-describedby="newsletter-description">
          ${showIcon && variant !== 'minimal' ? mailIcon : ''}
          ${buttonText}
        </button>
      </form>

      <!-- Privacy Notice -->
      ${showPrivacy && privacyText ? `
        <p class="${privacyClasses}" id="newsletter-description">
          ${privacyText}
        </p>
      ` : ''}

      <!-- Success/Error States (Hidden by default, shown via JavaScript) -->
      <div class="newsletter-messages" style="display: none;">
        <div class="success-message text-green-600 text-sm mt-3" style="display: none;">
          ✓ Thank you for subscribing! Please check your email to confirm.
        </div>
        <div class="error-message text-red-600 text-sm mt-3" style="display: none;">
          ⚠ Please enter a valid email address.
        </div>
        <div class="loading-message text-gray-600 text-sm mt-3" style="display: none;">
          ⏳ Subscribing...
        </div>
      </div>
    </div>

    <!-- Optional JavaScript for enhanced functionality -->
    <script>
      (function() {
        const form = document.getElementById('${formId}');
        if (!form) return;
        
        const input = form.querySelector('input[type="email"]');
        const button = form.querySelector('button[type="submit"]');
        const messages = form.parentNode.querySelector('.newsletter-messages');
        const successMsg = messages?.querySelector('.success-message');
        const errorMsg = messages?.querySelector('.error-message');
        const loadingMsg = messages?.querySelector('.loading-message');
        
        form.addEventListener('submit', function(e) {
          e.preventDefault();
          
          const email = input?.value.trim();
          if (!email || !isValidEmail(email)) {
            showMessage('error');
            return;
          }
          
          showMessage('loading');
          
          // Simulate API call
          setTimeout(() => {
            showMessage('success');
            form.reset();
          }, 1500);
        });
        
        function isValidEmail(email) {
          return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
        }
        
        function showMessage(type) {
          if (!messages) return;
          
          // Hide all messages
          messages.style.display = 'block';
          successMsg.style.display = 'none';
          errorMsg.style.display = 'none';
          loadingMsg.style.display = 'none';
          
          // Show specific message
          if (type === 'success' && successMsg) {
            successMsg.style.display = 'block';
          } else if (type === 'error' && errorMsg) {
            errorMsg.style.display = 'block';
          } else if (type === 'loading' && loadingMsg) {
            loadingMsg.style.display = 'block';
          }
          
          // Hide messages after delay (except loading)
          if (type !== 'loading') {
            setTimeout(() => {
              messages.style.display = 'none';
            }, 5000);
          }
        }
      })();
    </script>
  `.trim();
};