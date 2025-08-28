/**
 * @fileoverview Contact component template functions
 * Professional contact templates with forms, contact information, and maps
 */

import { ContactProps, ContactField, ContactMethod, OfficeLocation, TeamContact } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants, 
  spacingVariants,
  fieldWidths,
  contactMethodIcons,
  fieldTypeConfigs,
  teamCardVariants,
  locationCardVariants,
  availabilityIndicators,
  responseTimeBadges
} from './variants';

/**
 * Generates Lucide icon SVG
 */
function generateIcon(iconName: string, className: string = 'w-5 h-5'): string {
  const icons: Record<string, string> = {
    'phone': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`,
    'mail': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 7.89a1 1 0 001.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    'map-pin': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
    'message-circle': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>`,
    'clock': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    'users': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m9 5.197v1M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
    'building': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
    'send': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>`,
    'video': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>`,
    'file-text': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`,
    'share-2': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"/></svg>`,
    'external-link': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`,
    'star': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>`,
    'check': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`,
    'x': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    'upload': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>`,
    'calendar': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
    'chevron-down': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>`,
    'info': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
  };
  
  return icons[iconName] || icons['info'];
}

/**
 * Generates contact form field HTML
 */
function generateFormField(field: ContactField, style: string): string {
  const styleConfig = styleVariants[style as keyof typeof styleVariants];
  const fieldConfig = fieldTypeConfigs[field.type as keyof typeof fieldTypeConfigs];
  const widthClass = fieldWidths[field.width || 'full' as keyof typeof fieldWidths];
  
  let fieldHTML = '';
  
  switch (field.type) {
    case 'textarea':
      fieldHTML = `
        <textarea 
          id="${field.id}"
          name="${field.name}"
          placeholder="${field.placeholder || ''}"
          class="${styleConfig.field}"
          ${field.required ? 'required' : ''}
          ${field.minLength ? `minlength="${field.minLength}"` : ''}
          ${field.maxLength ? `maxlength="${field.maxLength}"` : ''}
          rows="${fieldConfig.rows || 4}"
          autocomplete="${fieldConfig.autocomplete}"></textarea>
      `;
      break;
      
    case 'select':
      fieldHTML = `
        <select 
          id="${field.id}"
          name="${field.name}"
          class="${styleConfig.field}"
          ${field.required ? 'required' : ''}>
          <option value="">${field.placeholder || `Select ${field.label}`}</option>
          ${field.options?.map(option => `
            <option value="${option.value}" ${option.disabled ? 'disabled' : ''}>
              ${option.label}
            </option>
          `).join('') || ''}
        </select>
      `;
      break;
      
    case 'checkbox':
      fieldHTML = `
        <div class="flex items-center space-x-2">
          <input 
            type="checkbox"
            id="${field.id}"
            name="${field.name}"
            value="${field.defaultValue || 'true'}"
            class="w-4 h-4 text-primary border-input rounded focus:ring-primary"
            ${field.required ? 'required' : ''}>
          <label for="${field.id}" class="text-sm text-foreground">
            ${field.label}
          </label>
        </div>
      `;
      break;
      
    case 'radio':
      fieldHTML = `
        <div class="space-y-2">
          ${field.options?.map(option => `
            <div class="flex items-center space-x-2">
              <input 
                type="radio"
                id="${field.id}-${option.value}"
                name="${field.name}"
                value="${option.value}"
                class="w-4 h-4 text-primary border-input focus:ring-primary"
                ${option.disabled ? 'disabled' : ''}
                ${field.required ? 'required' : ''}>
              <label for="${field.id}-${option.value}" class="text-sm text-foreground">
                ${option.label}
              </label>
            </div>
          `).join('') || ''}
        </div>
      `;
      break;
      
    case 'file':
      fieldHTML = `
        <div class="relative">
          <input 
            type="file"
            id="${field.id}"
            name="${field.name}"
            class="hidden"
            ${field.required ? 'required' : ''}>
          <label for="${field.id}" class="${styleConfig.field} cursor-pointer flex items-center justify-center space-x-2">
            ${generateIcon('upload', 'w-5 h-5')}
            <span>${field.placeholder || 'Choose file'}</span>
          </label>
        </div>
      `;
      break;
      
    default:
      fieldHTML = `
        <input 
          type="${fieldConfig.input}"
          id="${field.id}"
          name="${field.name}"
          placeholder="${field.placeholder || ''}"
          class="${styleConfig.field}"
          ${field.required ? 'required' : ''}
          ${field.pattern ? `pattern="${field.pattern}"` : ''}
          ${field.minLength ? `minlength="${field.minLength}"` : ''}
          ${field.maxLength ? `maxlength="${field.maxLength}"` : ''}
          autocomplete="${fieldConfig.autocomplete || 'off'}">
      `;
  }
  
  return `
    <div class="${widthClass} ${field.className || ''}">
      ${field.type !== 'checkbox' && field.type !== 'radio' ? `
        <label for="${field.id}" class="block text-sm font-medium text-foreground mb-2">
          ${field.icon ? generateIcon(field.icon, 'w-4 h-4 inline mr-2') : ''}
          ${field.label}
          ${field.required ? '<span class="text-red-500 ml-1">*</span>' : ''}
        </label>
      ` : ''}
      ${fieldHTML}
      ${field.description ? `
        <p class="mt-1 text-xs text-muted-foreground">${field.description}</p>
      ` : ''}
    </div>
  `;
}

/**
 * Generates contact form HTML
 */
function generateContactForm(form: ContactProps['form'], style: string): string {
  if (!form?.enabled || !form.fields) return '';
  
  const styleConfig = styleVariants[style as keyof typeof styleVariants];
  
  return `
    <div class="${styleConfig.form}">
      ${form.title ? `<h3 class="text-xl font-semibold text-foreground mb-2">${form.title}</h3>` : ''}
      ${form.description ? `<p class="text-muted-foreground mb-6">${form.description}</p>` : ''}
      
      <form action="${form.action || '/contact'}" 
            method="${form.method || 'POST'}" 
            ${form.enctype ? `enctype="${form.enctype}"` : ''}
            class="space-y-6">
        
        <!-- Honeypot field for spam protection -->
        ${form.honeypot ? `
          <input type="text" name="website" class="hidden" tabindex="-1" autocomplete="off">
        ` : ''}
        
        <!-- Form fields grid -->
        <div class="grid grid-cols-12 gap-4">
          ${form.fields.map(field => generateFormField(field, style)).join('')}
        </div>
        
        <!-- CAPTCHA -->
        ${form.captcha?.enabled ? `
          <div class="captcha-container" data-provider="${form.captcha.provider}" data-sitekey="${form.captcha.siteKey}">
            <!-- CAPTCHA will be rendered here -->
          </div>
        ` : ''}
        
        <!-- Submit button -->
        <button type="submit" class="${styleConfig.button}">
          ${form.submitText || 'Send Message'}
        </button>
        
        <!-- Success/Error messages -->
        <div id="form-messages" class="hidden">
          <div id="success-message" class="hidden p-4 bg-green-50 border border-green-200 rounded-lg">
            <div class="flex items-center space-x-2">
              ${generateIcon('check', 'w-5 h-5 text-green-600')}
              <span class="text-green-800">${form.successMessage || 'Thank you! Your message has been sent.'}</span>
            </div>
          </div>
          <div id="error-message" class="hidden p-4 bg-red-50 border border-red-200 rounded-lg">
            <div class="flex items-center space-x-2">
              ${generateIcon('x', 'w-5 h-5 text-red-600')}
              <span class="text-red-800">${form.errorMessage || 'Sorry, there was an error sending your message. Please try again.'}</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  `;
}

/**
 * Generates contact method HTML
 */
function generateContactMethod(method: ContactMethod, style: string): string {
  const styleConfig = styleVariants[style as keyof typeof styleVariants];
  const iconName = contactMethodIcons[method.type as keyof typeof contactMethodIcons] || method.icon || 'info';
  
  let responseTimeBadge = '';
  if (method.responseTime) {
    const badgeType = method.responseTime.includes('instant') ? 'instant' :
                     method.responseTime.includes('minute') ? 'fast' :
                     method.responseTime.includes('hour') ? 'normal' : 'slow';
    responseTimeBadge = `<span class="${responseTimeBadges[badgeType]}">${method.responseTime}</span>`;
  }
  
  let availabilityDot = '';
  if (method.available !== undefined) {
    const status = method.available ? 'available' : 'unavailable';
    availabilityDot = `<div class="${availabilityIndicators[status]}"></div>`;
  }
  
  const content = `
    <div class="flex items-center space-x-3">
      <div class="flex-shrink-0 p-3 bg-primary/10 rounded-lg">
        ${generateIcon(iconName, 'w-6 h-6 text-primary')}
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center space-x-2">
          <h3 class="font-medium text-foreground group-hover:text-primary transition-colors">
            ${method.label}
          </h3>
          ${availabilityDot}
          ${responseTimeBadge}
        </div>
        <p class="text-muted-foreground text-sm mt-1">${method.value}</p>
        ${method.description ? `<p class="text-muted-foreground text-xs mt-1">${method.description}</p>` : ''}
        ${method.hours ? `
          <div class="flex items-center space-x-1 mt-1">
            ${generateIcon('clock', 'w-3 h-3 text-muted-foreground')}
            <span class="text-xs text-muted-foreground">${method.hours}</span>
          </div>
        ` : ''}
      </div>
    </div>
  `;
  
  if (method.href) {
    return `
      <a href="${method.href}" class="${styleConfig.contactMethod}" ${method.type === 'email' ? '' : 'target="_blank" rel="noopener noreferrer"'}>
        ${content}
      </a>
    `;
  } else {
    return `
      <div class="${styleConfig.contactMethod}">
        ${content}
      </div>
    `;
  }
}

/**
 * Generates office location HTML
 */
function generateOfficeLocation(location: OfficeLocation, style: string): string {
  const styleConfig = styleVariants[style as keyof typeof styleVariants];
  
  return `
    <div class="${styleConfig.location} ${location.featured ? 'ring-2 ring-primary' : ''}">
      ${location.image ? `
        <img src="${location.image}" alt="${location.name}" class="w-full h-48 object-cover rounded-t-xl">
      ` : ''}
      
      <div class="space-y-4">
        <div>
          <div class="flex items-center justify-between">
            <h3 class="font-semibold text-foreground">${location.name}</h3>
            ${location.type ? `
              <span class="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full capitalize">
                ${location.type}
              </span>
            ` : ''}
          </div>
          ${location.description ? `<p class="text-sm text-muted-foreground mt-1">${location.description}</p>` : ''}
        </div>
        
        <!-- Address -->
        <div class="flex items-start space-x-2">
          ${generateIcon('map-pin', 'w-4 h-4 text-muted-foreground mt-0.5')}
          <div class="text-sm text-muted-foreground">
            <div>${location.address.street}</div>
            <div>${location.address.city}${location.address.state ? `, ${location.address.state}` : ''} ${location.address.zip || ''}</div>
            <div>${location.address.country}</div>
          </div>
        </div>
        
        <!-- Contact -->
        ${location.contact.phone || location.contact.email ? `
          <div class="space-y-2">
            ${location.contact.phone ? `
              <div class="flex items-center space-x-2">
                ${generateIcon('phone', 'w-4 h-4 text-muted-foreground')}
                <a href="tel:${location.contact.phone}" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ${location.contact.phone}
                </a>
              </div>
            ` : ''}
            ${location.contact.email ? `
              <div class="flex items-center space-x-2">
                ${generateIcon('mail', 'w-4 h-4 text-muted-foreground')}
                <a href="mailto:${location.contact.email}" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ${location.contact.email}
                </a>
              </div>
            ` : ''}
          </div>
        ` : ''}
        
        <!-- Hours -->
        <div class="space-y-1">
          <div class="flex items-center space-x-2">
            ${generateIcon('clock', 'w-4 h-4 text-muted-foreground')}
            <span class="text-sm font-medium text-foreground">Hours</span>
          </div>
          <div class="text-sm text-muted-foreground ml-6">
            ${location.hours.weekdays ? `<div>Mon-Fri: ${location.hours.weekdays}</div>` : ''}
            ${location.hours.saturday ? `<div>Saturday: ${location.hours.saturday}</div>` : ''}
            ${location.hours.sunday ? `<div>Sunday: ${location.hours.sunday}</div>` : ''}
            ${location.hours.timezone ? `<div class="text-xs mt-1">${location.hours.timezone}</div>` : ''}
            ${location.hours.notes ? `<div class="text-xs mt-1 italic">${location.hours.notes}</div>` : ''}
          </div>
        </div>
        
        <!-- Services -->
        ${location.services && location.services.length > 0 ? `
          <div>
            <span class="text-sm font-medium text-foreground">Services:</span>
            <div class="flex flex-wrap gap-1 mt-1">
              ${location.services.map(service => `
                <span class="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                  ${service}
                </span>
              `).join('')}
            </div>
          </div>
        ` : ''}
        
        <!-- Directions link -->
        ${location.directionsUrl ? `
          <a href="${location.directionsUrl}" 
             target="_blank" 
             rel="noopener noreferrer"
             class="inline-flex items-center space-x-1 text-sm text-primary hover:text-primary/80 transition-colors">
            <span>Get Directions</span>
            ${generateIcon('external-link', 'w-3 h-3')}
          </a>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generates team contact HTML
 */
function generateTeamContact(member: TeamContact, style: string): string {
  const styleConfig = styleVariants[style as keyof typeof styleVariants];
  
  return `
    <div class="${styleConfig.team}">
      ${member.photo ? `
        <img src="${member.photo}" alt="${member.name}" class="w-20 h-20 rounded-full mx-auto mb-4 object-cover">
      ` : `
        <div class="w-20 h-20 rounded-full mx-auto mb-4 bg-primary/10 flex items-center justify-center">
          ${generateIcon('users', 'w-8 h-8 text-primary')}
        </div>
      `}
      
      <div class="space-y-3">
        <div>
          <h3 class="font-semibold text-foreground">${member.name}</h3>
          <p class="text-sm text-primary">${member.title}</p>
          ${member.department ? `<p class="text-xs text-muted-foreground">${member.department}</p>` : ''}
        </div>
        
        ${member.bio ? `<p class="text-sm text-muted-foreground">${member.bio}</p>` : ''}
        
        <!-- Contact methods -->
        <div class="space-y-2">
          ${member.contact.email ? `
            <a href="mailto:${member.contact.email}" class="flex items-center justify-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              ${generateIcon('mail', 'w-4 h-4')}
              <span>${member.contact.email}</span>
            </a>
          ` : ''}
          ${member.contact.phone ? `
            <a href="tel:${member.contact.phone}" class="flex items-center justify-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              ${generateIcon('phone', 'w-4 h-4')}
              <span>${member.contact.phone}${member.contact.extension ? ` ext. ${member.contact.extension}` : ''}</span>
            </a>
          ` : ''}
        </div>
        
        <!-- Expertise -->
        ${member.expertise && member.expertise.length > 0 ? `
          <div>
            <p class="text-xs text-muted-foreground mb-1">Expertise:</p>
            <div class="flex flex-wrap gap-1 justify-center">
              ${member.expertise.map(skill => `
                <span class="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                  ${skill}
                </span>
              `).join('')}
            </div>
          </div>
        ` : ''}
        
        <!-- Languages -->
        ${member.languages && member.languages.length > 0 ? `
          <div>
            <p class="text-xs text-muted-foreground">Languages: ${member.languages.join(', ')}</p>
          </div>
        ` : ''}
        
        <!-- Availability -->
        ${member.availability ? `
          <div class="flex items-center justify-center space-x-1">
            ${generateIcon('clock', 'w-3 h-3 text-muted-foreground')}
            <span class="text-xs text-muted-foreground">${member.availability}</span>
          </div>
        ` : ''}
        
        <!-- Social links -->
        ${member.social && member.social.length > 0 ? `
          <div class="flex justify-center space-x-2">
            ${member.social.map(link => `
              <a href="${link.url}" target="_blank" rel="noopener noreferrer" 
                 class="text-muted-foreground hover:text-primary transition-colors">
                ${generateIcon('share-2', 'w-4 h-4')}
              </a>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

/**
 * Generates map HTML
 */
function generateMap(map: ContactProps['map'], locations: OfficeLocation[] = []): string {
  if (!map?.enabled) return '';
  
  const mapCenter = map.center || (locations.length > 0 && locations[0].address.coordinates ? 
    locations[0].address.coordinates : { lat: 40.7128, lng: -74.0060 });
  
  return `
    <div class="${map.className || ''}">
      <div id="contact-map" 
           class="${map.height ? `h-${map.height}` : 'h-64'} w-full rounded-xl overflow-hidden bg-muted"
           data-provider="${map.provider || 'openstreetmap'}"
           data-center-lat="${mapCenter.lat}"
           data-center-lng="${mapCenter.lng}"
           data-zoom="${map.zoom || 12}"
           data-api-key="${map.apiKey || ''}"
           data-style="${map.style || ''}"
           data-show-markers="${map.showMarkers !== false}"
           data-marker-icon="${map.markerIcon || ''}"
           data-enable-directions="${map.enableDirections || false}">
        
        <!-- Fallback content -->
        <div class="flex items-center justify-center h-full">
          <div class="text-center">
            ${generateIcon('map-pin', 'w-12 h-12 text-muted-foreground mx-auto mb-2')}
            <p class="text-muted-foreground">Interactive map will load here</p>
            ${locations.length > 0 ? `
              <a href="https://maps.google.com/maps?q=${encodeURIComponent(locations[0].address.street + ', ' + locations[0].address.city)}" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 class="text-primary hover:text-primary/80 text-sm mt-2 inline-block">
                View on Google Maps
              </a>
            ` : ''}
          </div>
        </div>
        
        <!-- Hidden location data for map initialization -->
        ${locations.map((location, index) => `
          <div class="hidden" 
               data-location-id="${location.id}"
               data-location-name="${location.name}"
               data-location-lat="${location.address.coordinates?.lat || ''}"
               data-location-lng="${location.address.coordinates?.lng || ''}"
               data-location-address="${location.address.street}, ${location.address.city}">
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Main contact template function
 */
export function contactTemplate(props: ContactProps): string {
  const {
    title,
    subtitle,
    description,
    form,
    contactMethods = [],
    locations = [],
    team = [],
    map,
    variant = 'standard',
    style = 'modern',
    theme = 'light',
    showHours = true,
    showResponseTimes = true,
    showSocialLinks = true,
    maxWidth = 'xl',
    centered = false,
    animated = true,
    enableHover = true,
    emergencyContact,
    faqLink,
    supportTickets,
    liveChat,
    spacing,
    responsive,
    analytics,
    containerClassName = '',
    formClassName = '',
    contactMethodClassName = '',
    locationClassName = '',
    teamClassName = '',
    mapClassName = '',
    seo,
    sectionId = 'contact',
    ariaLabel,
    ariaDescribedBy
  } = props;

  // Get variant configurations
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const themeConfig = themeVariants[theme];
  const spacingConfig = spacing ? spacingVariants[spacing.section || 'normal'] : spacingVariants.normal;

  // Build container classes
  let containerClasses = `${layoutConfig.container} ${themeConfig.container} ${styleConfig.container}`;
  if (animated) containerClasses += ' transition-all duration-300';

  return `
    <section class="${containerClasses} ${containerClassName}" 
             ${sectionId ? `id="${sectionId}"` : ''}
             ${ariaLabel ? `aria-label="${ariaLabel}"` : ''}
             ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ''}
             ${seo?.contactSchema ? 'itemscope itemtype="https://schema.org/ContactPage"' : ''}>
      
      <div class="max-w-${maxWidth} mx-auto">
        
        <!-- Header -->
        ${title || subtitle || description ? `
          <div class="text-center mb-12">
            ${title ? `<h2 class="text-3xl font-bold text-foreground mb-4" ${seo?.contactSchema ? 'itemprop="name"' : ''}>${title}</h2>` : ''}
            ${subtitle ? `<p class="text-xl text-muted-foreground mb-4">${subtitle}</p>` : ''}
            ${description ? `<p class="text-muted-foreground max-w-2xl mx-auto" ${seo?.contactSchema ? 'itemprop="description"' : ''}>${description}</p>` : ''}
          </div>
        ` : ''}
        
        <!-- Emergency Contact -->
        ${emergencyContact?.enabled ? `
          <div class="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div class="flex items-center space-x-3">
              ${generateIcon('phone', 'w-5 h-5 text-red-600')}
              <div>
                <h3 class="font-semibold text-red-800">${emergencyContact.label}</h3>
                <p class="text-sm text-red-700">${emergencyContact.description}</p>
                <a href="tel:${emergencyContact.phone}" class="text-red-800 font-bold">
                  ${emergencyContact.phone}
                </a>
                <p class="text-xs text-red-600">${emergencyContact.hours}</p>
              </div>
            </div>
          </div>
        ` : ''}
        
        <!-- Main Content Layout -->
        <div class="${layoutConfig.layout}">
          
          <!-- Contact Form -->
          ${form?.enabled ? `
            <div class="${layoutConfig.form} ${formClassName}">
              ${generateContactForm(form, style)}
            </div>
          ` : ''}
          
          <!-- Contact Information -->
          <div class="${layoutConfig.info}">
            
            <!-- Contact Methods -->
            ${contactMethods.length > 0 ? `
              <div class="space-y-4 ${contactMethodClassName}">
                <h3 class="text-lg font-semibold text-foreground mb-4">Get in Touch</h3>
                ${contactMethods.map(method => generateContactMethod(method, style)).join('')}
              </div>
            ` : ''}
            
            <!-- Live Chat -->
            ${liveChat?.enabled ? `
              <div class="${styleConfig.contactMethod}">
                <div class="flex items-center space-x-3">
                  <div class="flex-shrink-0 p-3 bg-primary/10 rounded-lg">
                    ${generateIcon('message-circle', 'w-6 h-6 text-primary')}
                  </div>
                  <div class="flex-1">
                    <div class="flex items-center space-x-2">
                      <h3 class="font-medium text-foreground">Live Chat</h3>
                      <div class="${availabilityIndicators[liveChat.available ? 'available' : 'unavailable']}"></div>
                      ${liveChat.responseTime ? `<span class="${responseTimeBadges.instant}">${liveChat.responseTime}</span>` : ''}
                    </div>
                    <p class="text-muted-foreground text-sm mt-1">
                      ${liveChat.available ? 'Chat with our support team now' : 'Chat currently unavailable'}
                    </p>
                  </div>
                </div>
              </div>
            ` : ''}
            
            <!-- Support Options -->
            <div class="space-y-3">
              ${faqLink?.enabled ? `
                <a href="${faqLink.href}" class="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors">
                  ${generateIcon('info', 'w-4 h-4')}
                  <span>${faqLink.text}</span>
                </a>
              ` : ''}
              
              ${supportTickets?.enabled ? `
                <a href="${supportTickets.href}" class="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors">
                  ${generateIcon('file-text', 'w-4 h-4')}
                  <span>${supportTickets.text}</span>
                </a>
                ${supportTickets.description ? `<p class="text-xs text-muted-foreground ml-6">${supportTickets.description}</p>` : ''}
              ` : ''}
            </div>
            
          </div>
          
        </div>
        
        <!-- Office Locations -->
        ${locations.length > 0 ? `
          <div class="mt-16">
            <h3 class="text-2xl font-bold text-foreground mb-8 text-center">Our Locations</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${locationClassName}">
              ${locations.map(location => generateOfficeLocation(location, style)).join('')}
            </div>
          </div>
        ` : ''}
        
        <!-- Team Contacts -->
        ${team.length > 0 ? `
          <div class="mt-16">
            <h3 class="text-2xl font-bold text-foreground mb-8 text-center">Meet Our Team</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${teamClassName}">
              ${team.map(member => generateTeamContact(member, style)).join('')}
            </div>
          </div>
        ` : ''}
        
        <!-- Map -->
        ${map?.enabled ? `
          <div class="mt-16 ${mapClassName}">
            <h3 class="text-2xl font-bold text-foreground mb-8 text-center">Find Us</h3>
            ${generateMap(map, locations)}
          </div>
        ` : ''}
        
      </div>
      
    </section>
    
    ${analytics?.trackFormSubmit ? `
      <script>
        document.querySelector('form')?.addEventListener('submit', () => {
          gtag?.('event', 'form_submit', {
            'form_type': 'contact',
            'form_location': '${sectionId}'
          });
        });
      </script>
    ` : ''}
    
    ${analytics?.trackContactClick ? `
      <script>
        document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]').forEach(link => {
          link.addEventListener('click', () => {
            gtag?.('event', 'contact_click', {
              'contact_method': link.href.split(':')[0],
              'contact_value': link.href.split(':')[1]
            });
          });
        });
      </script>
    ` : ''}
  `;
}