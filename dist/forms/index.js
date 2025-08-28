// forms/contact-advanced/variants.ts
var layoutPresets = {
  single: {
    type: "single",
    columns: 1,
    gap: "lg",
    labelPosition: "top",
    alignment: "left",
    responsive: true
  },
  twoColumn: {
    type: "multi-column",
    columns: 2,
    gap: "lg",
    labelPosition: "top",
    alignment: "left",
    responsive: true
  },
  threeColumn: {
    type: "multi-column",
    columns: 3,
    gap: "md",
    labelPosition: "top",
    alignment: "left",
    responsive: true
  },
  stepped: {
    type: "stepped",
    columns: 1,
    gap: "lg",
    labelPosition: "top",
    alignment: "left",
    responsive: true
  },
  tabs: {
    type: "tabs",
    columns: 1,
    gap: "lg",
    labelPosition: "top",
    alignment: "left",
    responsive: true
  },
  floating: {
    type: "floating",
    columns: 1,
    gap: "lg",
    labelPosition: "floating",
    alignment: "left",
    responsive: true
  },
  inline: {
    type: "single",
    columns: 1,
    gap: "md",
    labelPosition: "inline",
    alignment: "left",
    responsive: true
  }
};
var stylePresets = {
  default: {
    variant: "default",
    colorScheme: "light",
    size: "md",
    radius: "md",
    shadow: "sm",
    border: "solid",
    focusStyle: "ring",
    errorStyle: "border",
    successStyle: "border"
  },
  outlined: {
    variant: "outlined",
    colorScheme: "light",
    size: "md",
    radius: "lg",
    shadow: "none",
    border: "solid",
    focusStyle: "border",
    errorStyle: "all",
    successStyle: "border"
  },
  filled: {
    variant: "filled",
    colorScheme: "light",
    size: "lg",
    radius: "lg",
    shadow: "none",
    border: "none",
    focusStyle: "border",
    errorStyle: "background",
    successStyle: "background"
  },
  underlined: {
    variant: "underlined",
    colorScheme: "light",
    size: "md",
    radius: "none",
    shadow: "none",
    border: "none",
    focusStyle: "border",
    errorStyle: "border",
    successStyle: "border"
  },
  ghost: {
    variant: "ghost",
    colorScheme: "light",
    size: "md",
    radius: "md",
    shadow: "none",
    border: "none",
    focusStyle: "shadow",
    errorStyle: "text",
    successStyle: "text"
  },
  glass: {
    variant: "glass",
    colorScheme: "dark",
    size: "lg",
    radius: "xl",
    shadow: "xl",
    border: "none",
    focusStyle: "glow",
    errorStyle: "all",
    successStyle: "all"
  },
  neumorphic: {
    variant: "neumorphic",
    colorScheme: "light",
    size: "lg",
    radius: "xl",
    shadow: "none",
    border: "none",
    focusStyle: "shadow",
    errorStyle: "all",
    successStyle: "all"
  }
};
var inputStyles = {
  default: `
    border border-gray-300 dark:border-gray-600
    bg-white dark:bg-gray-800
    px-4 py-2
    focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
    transition-all duration-200
  `,
  outlined: `
    border-2 border-gray-300 dark:border-gray-600
    bg-transparent
    px-4 py-2
    focus:outline-none focus:border-primary
    transition-all duration-200
  `,
  filled: `
    bg-gray-100 dark:bg-gray-700
    border-2 border-transparent
    px-4 py-3
    focus:outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800
    transition-all duration-200
  `,
  underlined: `
    border-b-2 border-gray-300 dark:border-gray-600
    bg-transparent
    px-0 py-2
    focus:outline-none focus:border-primary
    transition-all duration-200
  `,
  ghost: `
    bg-transparent
    px-4 py-2
    hover:bg-gray-50 dark:hover:bg-gray-800
    focus:outline-none focus:bg-gray-50 dark:focus:bg-gray-800
    transition-all duration-200
  `,
  glass: `
    bg-white/10 dark:bg-black/10
    backdrop-blur-md
    border border-white/20 dark:border-white/10
    px-4 py-3
    focus:outline-none focus:ring-2 focus:ring-white/50
    transition-all duration-200
  `,
  neumorphic: `
    bg-gray-100 dark:bg-gray-800
    px-4 py-3
    shadow-[inset_4px_4px_8px_#bebebe,inset_-4px_-4px_8px_#ffffff]
    dark:shadow-[inset_4px_4px_8px_#1a1a1a,inset_-4px_-4px_8px_#2e2e2e]
    focus:outline-none focus:shadow-[inset_2px_2px_4px_#bebebe,inset_-2px_-2px_4px_#ffffff]
    transition-all duration-200
  `
};
var labelStyles = {
  default: `
    block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1
  `,
  floating: `
    absolute left-4 top-2 text-gray-500 dark:text-gray-400
    transition-all duration-200 pointer-events-none
    peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2
    peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary
  `,
  inline: `
    inline-block text-sm font-medium text-gray-700 dark:text-gray-300 mr-4 min-w-[120px]
  `,
  left: `
    text-sm font-medium text-gray-700 dark:text-gray-300 mr-4 min-w-[150px]
  `
};
var buttonStyles = {
  primary: `
    bg-primary text-primary-foreground
    hover:bg-primary/90
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
    shadow-md hover:shadow-lg
  `,
  secondary: `
    bg-secondary text-secondary-foreground
    hover:bg-secondary/90
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
  `,
  gradient: `
    bg-gradient-to-r from-primary to-secondary
    text-white
    hover:opacity-90
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
    shadow-md hover:shadow-lg
  `,
  outline: `
    border-2 border-primary text-primary
    hover:bg-primary hover:text-primary-foreground
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
  `,
  ghost: `
    text-primary
    hover:bg-primary/10
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
  `,
  glass: `
    bg-white/20 backdrop-blur-md
    border border-white/30
    text-white
    hover:bg-white/30
    px-6 py-3
    font-medium
    rounded-lg
    transition-all duration-200
    shadow-lg
  `
};
var errorStyles = {
  border: `
    border-red-500 focus:border-red-500 focus:ring-red-500
  `,
  background: `
    bg-red-50 dark:bg-red-900/20
  `,
  text: `
    text-red-600 dark:text-red-400
  `,
  all: `
    border-red-500 bg-red-50 dark:bg-red-900/20
    focus:border-red-500 focus:ring-red-500
  `
};
var successStyles = {
  border: `
    border-green-500 focus:border-green-500 focus:ring-green-500
  `,
  background: `
    bg-green-50 dark:bg-green-900/20
  `,
  text: `
    text-green-600 dark:text-green-400
  `,
  all: `
    border-green-500 bg-green-50 dark:bg-green-900/20
    focus:border-green-500 focus:ring-green-500
  `
};
var fieldIcons = {
  text: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
  </svg>`,
  email: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
  </svg>`,
  phone: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
  </svg>`,
  user: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
  </svg>`,
  company: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
  </svg>`,
  message: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
  </svg>`,
  location: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
  </svg>`,
  calendar: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
  </svg>`,
  file: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
  </svg>`,
  upload: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
  </svg>`
};
var stepStyles = {
  default: `
    flex items-center justify-center
    w-10 h-10
    rounded-full
    border-2 border-gray-300
    bg-white dark:bg-gray-800
    text-gray-500
    transition-all duration-200
  `,
  active: `
    border-primary
    bg-primary
    text-white
  `,
  completed: `
    border-green-500
    bg-green-500
    text-white
  `,
  error: `
    border-red-500
    bg-red-500
    text-white
  `
};
var progressBarStyles = {
  default: `
    h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden
  `,
  fill: `
    h-full bg-primary transition-all duration-500 ease-out
  `
};
var validationMessages = {
  required: "This field is required",
  email: "Please enter a valid email address",
  phone: "Please enter a valid phone number",
  url: "Please enter a valid URL",
  minLength: "Must be at least {min} characters",
  maxLength: "Must be no more than {max} characters",
  min: "Must be at least {min}",
  max: "Must be no more than {max}",
  pattern: "Please match the requested format",
  fileSize: "File size must be less than {max}MB",
  fileType: "File type not allowed"
};
var commonFields = {
  name: {
    id: "name",
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "John Doe",
    required: true,
    icon: fieldIcons.user,
    validation: {
      required: { value: true, message: "Name is required" },
      minLength: { value: 2, message: "Name must be at least 2 characters" }
    }
  },
  email: {
    id: "email",
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "john@example.com",
    required: true,
    icon: fieldIcons.email,
    validation: {
      required: { value: true, message: "Email is required" },
      email: { value: true, message: "Please enter a valid email" }
    }
  },
  phone: {
    id: "phone",
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "+1 (555) 123-4567",
    icon: fieldIcons.phone,
    validation: {
      phone: { value: true, message: "Please enter a valid phone number" }
    }
  },
  company: {
    id: "company",
    name: "company",
    label: "Company",
    type: "text",
    placeholder: "Acme Inc.",
    icon: fieldIcons.company
  },
  message: {
    id: "message",
    name: "message",
    label: "Message",
    type: "textarea",
    placeholder: "Tell us more about your inquiry...",
    required: true,
    rows: 5,
    icon: fieldIcons.message,
    validation: {
      required: { value: true, message: "Message is required" },
      minLength: { value: 10, message: "Message must be at least 10 characters" }
    }
  },
  subject: {
    id: "subject",
    name: "subject",
    label: "Subject",
    type: "select",
    placeholder: "Select a subject",
    required: true,
    options: [
      { value: "general", label: "General Inquiry" },
      { value: "support", label: "Technical Support" },
      { value: "sales", label: "Sales Question" },
      { value: "partnership", label: "Partnership Opportunity" },
      { value: "other", label: "Other" }
    ]
  }
};
var formPresets = {
  simple: {
    name: "Simple Contact",
    description: "Basic contact form with essential fields",
    config: {
      layout: layoutPresets.single,
      style: stylePresets.default,
      fields: [
        commonFields.name,
        commonFields.email,
        commonFields.message
      ]
    }
  },
  business: {
    name: "Business Contact",
    description: "Professional contact form with company details",
    config: {
      layout: layoutPresets.twoColumn,
      style: stylePresets.outlined,
      fields: [
        { ...commonFields.name, width: "half" },
        { ...commonFields.email, width: "half" },
        { ...commonFields.phone, width: "half" },
        { ...commonFields.company, width: "half" },
        commonFields.subject,
        commonFields.message
      ]
    }
  },
  support: {
    name: "Support Request",
    description: "Technical support form with priority and attachments",
    config: {
      layout: layoutPresets.single,
      style: stylePresets.filled,
      fields: [
        commonFields.name,
        commonFields.email,
        {
          id: "priority",
          name: "priority",
          label: "Priority",
          type: "radio",
          required: true,
          options: [
            { value: "low", label: "Low", description: "Response within 48 hours" },
            { value: "medium", label: "Medium", description: "Response within 24 hours" },
            { value: "high", label: "High", description: "Response within 4 hours" },
            { value: "urgent", label: "Urgent", description: "Immediate response" }
          ]
        },
        commonFields.subject,
        commonFields.message,
        {
          id: "attachment",
          name: "attachment",
          label: "Attachments",
          type: "file",
          accept: ".pdf,.doc,.docx,.jpg,.png",
          maxFileSize: 5242880,
          // 5MB
          multiple: true,
          helpText: "Max 5MB per file. Allowed: PDF, DOC, DOCX, JPG, PNG"
        }
      ]
    }
  },
  newsletter: {
    name: "Newsletter Signup",
    description: "Email subscription with preferences",
    config: {
      layout: layoutPresets.single,
      style: stylePresets.glass,
      fields: [
        commonFields.email,
        {
          id: "preferences",
          name: "preferences",
          label: "I'm interested in:",
          type: "checkbox",
          options: [
            { value: "news", label: "Company News" },
            { value: "products", label: "Product Updates" },
            { value: "events", label: "Events & Webinars" },
            { value: "resources", label: "Resources & Guides" }
          ]
        }
      ]
    }
  },
  appointment: {
    name: "Appointment Booking",
    description: "Schedule appointment with date and time selection",
    config: {
      layout: layoutPresets.twoColumn,
      style: stylePresets.default,
      fields: [
        { ...commonFields.name, width: "half" },
        { ...commonFields.email, width: "half" },
        { ...commonFields.phone, width: "half" },
        {
          id: "date",
          name: "date",
          label: "Preferred Date",
          type: "date",
          required: true,
          width: "half",
          icon: fieldIcons.calendar
        },
        {
          id: "time",
          name: "time",
          label: "Preferred Time",
          type: "select",
          required: true,
          width: "half",
          options: [
            { value: "09:00", label: "9:00 AM" },
            { value: "10:00", label: "10:00 AM" },
            { value: "11:00", label: "11:00 AM" },
            { value: "14:00", label: "2:00 PM" },
            { value: "15:00", label: "3:00 PM" },
            { value: "16:00", label: "4:00 PM" }
          ]
        },
        {
          id: "service",
          name: "service",
          label: "Service Type",
          type: "select",
          required: true,
          width: "half",
          options: [
            { value: "consultation", label: "Consultation" },
            { value: "demo", label: "Product Demo" },
            { value: "training", label: "Training Session" },
            { value: "support", label: "Technical Support" }
          ]
        },
        commonFields.message
      ]
    }
  }
};
var contactFormVariants = {
  layouts: layoutPresets,
  styles: stylePresets,
  presets: formPresets,
  components: {
    inputs: inputStyles,
    labels: labelStyles,
    buttons: buttonStyles,
    errors: errorStyles,
    success: successStyles,
    steps: stepStyles,
    progress: progressBarStyles,
    icons: fieldIcons,
    messages: validationMessages,
    fields: commonFields
  }
};

// forms/contact-advanced/template.ts
var generateField = (field, variant = "default") => {
  const fieldId = `field-${field.id}`;
  const inputClass = inputStyles[variant] || inputStyles.default;
  const labelClass = labelStyles[field.type === "checkbox" || field.type === "radio" ? "default" : "default"];
  const icon = field.icon || fieldIcons[field.type] || "";
  const wrapperClass = `
    field-wrapper
    ${field.width === "half" ? "col-span-6" : ""}
    ${field.width === "third" ? "col-span-4" : ""}
    ${field.width === "quarter" ? "col-span-3" : ""}
    ${field.width === "full" || !field.width ? "col-span-12" : ""}
  `;
  let fieldHTML = "";
  switch (field.type) {
    case "text":
    case "email":
    case "tel":
    case "url":
    case "number":
    case "date":
    case "time":
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<label for="${fieldId}" class="${labelClass}">${field.label}${field.required ? " *" : ""}</label>` : ""}
          <div class="relative">
            ${icon ? `<div class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">${icon}</div>` : ""}
            <input
              type="${field.type}"
              id="${fieldId}"
              name="${field.name}"
              class="${inputClass} w-full rounded-lg ${icon ? "pl-10" : ""}"
              placeholder="${field.placeholder || ""}"
              ${field.value ? `value="${field.value}"` : ""}
              ${field.required ? "required" : ""}
              ${field.disabled ? "disabled" : ""}
              ${field.readonly ? "readonly" : ""}
              ${field.min !== void 0 ? `min="${field.min}"` : ""}
              ${field.max !== void 0 ? `max="${field.max}"` : ""}
              ${field.step !== void 0 ? `step="${field.step}"` : ""}
              ${field.pattern ? `pattern="${field.pattern}"` : ""}
              ${field.autoComplete ? `autocomplete="${field.autoComplete}"` : ""}
            />
          </div>
          ${field.helpText ? `<p class="mt-1 text-sm text-gray-500">${field.helpText}</p>` : ""}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ""}
        </div>
      `;
      break;
    case "textarea":
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<label for="${fieldId}" class="${labelClass}">${field.label}${field.required ? " *" : ""}</label>` : ""}
          <div class="relative">
            ${icon ? `<div class="absolute left-3 top-3 text-gray-400">${icon}</div>` : ""}
            <textarea
              id="${fieldId}"
              name="${field.name}"
              class="${inputClass} w-full rounded-lg ${icon ? "pl-10" : ""}"
              placeholder="${field.placeholder || ""}"
              rows="${field.rows || 4}"
              ${field.required ? "required" : ""}
              ${field.disabled ? "disabled" : ""}
              ${field.readonly ? "readonly" : ""}
            >${field.value || ""}</textarea>
          </div>
          ${field.helpText ? `<p class="mt-1 text-sm text-gray-500">${field.helpText}</p>` : ""}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ""}
        </div>
      `;
      break;
    case "select":
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<label for="${fieldId}" class="${labelClass}">${field.label}${field.required ? " *" : ""}</label>` : ""}
          <div class="relative">
            ${icon ? `<div class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">${icon}</div>` : ""}
            <select
              id="${fieldId}"
              name="${field.name}"
              class="${inputClass} w-full rounded-lg appearance-none ${icon ? "pl-10" : ""} pr-10"
              ${field.required ? "required" : ""}
              ${field.disabled ? "disabled" : ""}
              ${field.multiple ? "multiple" : ""}
            >
              ${field.placeholder ? `<option value="">${field.placeholder}</option>` : ""}
              ${field.options?.map((option) => `
                <option 
                  value="${option.value}"
                  ${option.disabled ? "disabled" : ""}
                  ${field.value === option.value ? "selected" : ""}
                >
                  ${option.label}
                </option>
              `).join("") || ""}
            </select>
            <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </div>
          </div>
          ${field.helpText ? `<p class="mt-1 text-sm text-gray-500">${field.helpText}</p>` : ""}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ""}
        </div>
      `;
      break;
    case "radio":
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<div class="${labelClass}">${field.label}${field.required ? " *" : ""}</div>` : ""}
          <div class="space-y-2 mt-2">
            ${field.options?.map((option, idx) => `
              <label class="flex items-start cursor-pointer group">
                <input
                  type="radio"
                  id="${fieldId}-${idx}"
                  name="${field.name}"
                  value="${option.value}"
                  class="mt-1 w-4 h-4 text-primary border-gray-300 focus:ring-primary"
                  ${field.value === option.value ? "checked" : ""}
                  ${field.required ? "required" : ""}
                  ${option.disabled ? "disabled" : ""}
                />
                <div class="ml-3">
                  <span class="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    ${option.icon ? `<span class="inline-block mr-2">${option.icon}</span>` : ""}
                    ${option.label}
                  </span>
                  ${option.description ? `<p class="text-sm text-gray-500">${option.description}</p>` : ""}
                </div>
              </label>
            `).join("") || ""}
          </div>
          ${field.helpText ? `<p class="mt-2 text-sm text-gray-500">${field.helpText}</p>` : ""}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ""}
        </div>
      `;
      break;
    case "checkbox":
      if (field.options && field.options.length > 1) {
        fieldHTML = `
          <div class="${wrapperClass}">
            ${field.label ? `<div class="${labelClass}">${field.label}${field.required ? " *" : ""}</div>` : ""}
            <div class="space-y-2 mt-2">
              ${field.options.map((option, idx) => `
                <label class="flex items-start cursor-pointer group">
                  <input
                    type="checkbox"
                    id="${fieldId}-${idx}"
                    name="${field.name}[]"
                    value="${option.value}"
                    class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                    ${Array.isArray(field.value) && field.value.includes(option.value) ? "checked" : ""}
                    ${option.disabled ? "disabled" : ""}
                  />
                  <div class="ml-3">
                    <span class="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                      ${option.icon ? `<span class="inline-block mr-2">${option.icon}</span>` : ""}
                      ${option.label}
                    </span>
                    ${option.description ? `<p class="text-sm text-gray-500">${option.description}</p>` : ""}
                  </div>
                </label>
              `).join("") || ""}
            </div>
            ${field.helpText ? `<p class="mt-2 text-sm text-gray-500">${field.helpText}</p>` : ""}
            ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ""}
          </div>
        `;
      } else {
        fieldHTML = `
          <div class="${wrapperClass}">
            <label class="flex items-start cursor-pointer">
              <input
                type="checkbox"
                id="${fieldId}"
                name="${field.name}"
                class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                ${field.value ? "checked" : ""}
                ${field.required ? "required" : ""}
                ${field.disabled ? "disabled" : ""}
              />
              <div class="ml-3">
                <span class="text-sm font-medium text-gray-700">
                  ${field.label}${field.required ? " *" : ""}
                </span>
                ${field.helpText ? `<p class="text-sm text-gray-500">${field.helpText}</p>` : ""}
              </div>
            </label>
            ${field.errorMessage ? `<p class="mt-1 ml-7 text-sm text-red-600">${field.errorMessage}</p>` : ""}
          </div>
        `;
      }
      break;
    case "file":
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<label for="${fieldId}" class="${labelClass}">${field.label}${field.required ? " *" : ""}</label>` : ""}
          <div class="mt-1">
            <div class="flex items-center justify-center w-full">
              <label for="${fieldId}" class="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                  ${fieldIcons.upload}
                  <p class="mb-2 text-sm text-gray-500">
                    <span class="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p class="text-xs text-gray-500">${field.accept || "Any file type"}</p>
                </div>
                <input
                  type="file"
                  id="${fieldId}"
                  name="${field.name}"
                  class="hidden"
                  accept="${field.accept || ""}"
                  ${field.multiple ? "multiple" : ""}
                  ${field.required ? "required" : ""}
                  ${field.disabled ? "disabled" : ""}
                />
              </label>
            </div>
          </div>
          ${field.helpText ? `<p class="mt-1 text-sm text-gray-500">${field.helpText}</p>` : ""}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ""}
        </div>
      `;
      break;
    case "toggle":
      fieldHTML = `
        <div class="${wrapperClass}">
          <label class="flex items-center justify-between cursor-pointer">
            <div>
              <span class="text-sm font-medium text-gray-700">
                ${field.label}${field.required ? " *" : ""}
              </span>
              ${field.helpText ? `<p class="text-sm text-gray-500">${field.helpText}</p>` : ""}
            </div>
            <button
              type="button"
              role="switch"
              aria-checked="${field.value ? "true" : "false"}"
              class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${field.value ? "bg-primary" : "bg-gray-200"}"
              onclick="this.setAttribute('aria-checked', this.getAttribute('aria-checked') === 'true' ? 'false' : 'true'); this.classList.toggle('bg-primary'); this.classList.toggle('bg-gray-200'); this.querySelector('span').classList.toggle('translate-x-5'); this.querySelector('span').classList.toggle('translate-x-0');"
            >
              <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${field.value ? "translate-x-5" : "translate-x-1"}"></span>
            </button>
          </label>
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ""}
        </div>
      `;
      break;
    case "rating":
      fieldHTML = `
        <div class="${wrapperClass}">
          ${field.label ? `<div class="${labelClass}">${field.label}${field.required ? " *" : ""}</div>` : ""}
          <div class="flex items-center space-x-1 mt-2">
            ${Array.from({ length: field.max || 5 }, (_, i) => `
              <button
                type="button"
                class="text-2xl transition-colors hover:text-yellow-400 ${i < (field.value || 0) ? "text-yellow-400" : "text-gray-300"}"
                onclick="
                  const stars = this.parentElement.querySelectorAll('button');
                  const rating = ${i + 1};
                  stars.forEach((star, idx) => {
                    star.classList.toggle('text-yellow-400', idx < rating);
                    star.classList.toggle('text-gray-300', idx >= rating);
                  });
                "
              >
                \u2605
              </button>
            `).join("")}
          </div>
          <input type="hidden" name="${field.name}" value="${field.value || 0}" />
          ${field.helpText ? `<p class="mt-1 text-sm text-gray-500">${field.helpText}</p>` : ""}
          ${field.errorMessage ? `<p class="mt-1 text-sm text-red-600">${field.errorMessage}</p>` : ""}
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
var generateStepIndicator = (steps, currentStep) => {
  return `
    <div class="flex items-center justify-between mb-8">
      ${steps.map((step, idx) => `
        <div class="flex items-center ${idx < steps.length - 1 ? "flex-1" : ""}">
          <div class="relative">
            <div class="${stepStyles.default} ${idx === currentStep ? stepStyles.active : idx < currentStep ? stepStyles.completed : ""}">
              ${idx < currentStep ? "\u2713" : idx + 1}
            </div>
            <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <p class="text-xs font-medium ${idx === currentStep ? "text-primary" : "text-gray-500"}">
                ${step.title}
              </p>
            </div>
          </div>
          ${idx < steps.length - 1 ? `
            <div class="flex-1 h-0.5 mx-2 ${idx < currentStep ? "bg-primary" : "bg-gray-300"}"></div>
          ` : ""}
        </div>
      `).join("")}
    </div>
  `;
};
var generateProgressBar = (current, total) => {
  const percentage = current / total * 100;
  return `
    <div class="${progressBarStyles.default}">
      <div class="${progressBarStyles.fill}" style="width: ${percentage}%"></div>
    </div>
  `;
};
var generateNavButtons = (currentStep, totalSteps, submitText) => {
  return `
    <div class="flex items-center justify-between mt-8">
      ${"<div></div>"}
      
      ${currentStep < totalSteps - 1 ? `
        <button
          type="button"
          class="${buttonStyles.primary}"
          onclick="nextStep()"
        >
          Next \u2192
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
var contactFormTemplate = (props) => {
  const {
    title,
    subtitle,
    description,
    fields = [],
    steps,
    layout = { type: "single", columns: 1, gap: "lg", labelPosition: "top", alignment: "left" },
    style = { variant: "default", colorScheme: "light", size: "md" },
    captcha,
    submitText = "Submit",
    submitIcon,
    loadingText = "Sending...",
    successMessage = "Thank you! Your message has been sent successfully.",
    errorMessage = "Sorry, there was an error sending your message. Please try again.",
    showProgress = false,
    showStepNumbers = true,
    termsAndConditions,
    privacyPolicy,
    containerClassName = "",
    formId = "contact-form"
  } = props;
  const isMultiStep = steps && steps.length > 0;
  const currentStep = 0;
  const currentFields = isMultiStep && steps ? steps[currentStep].fields : fields;
  const layoutClasses = layout.type === "multi-column" ? `grid grid-cols-${layout.columns * 4 || 12} gap-${layout.gap || 4}` : "space-y-6";
  return `
    <div class="contact-form-container ${containerClassName}">
      ${title || subtitle || description ? `
        <div class="mb-8">
          ${title ? `<h2 class="text-3xl font-bold text-gray-900 dark:text-white">${title}</h2>` : ""}
          ${subtitle ? `<p class="text-lg text-gray-600 dark:text-gray-400 mt-2">${subtitle}</p>` : ""}
          ${description ? `<p class="text-sm text-gray-500 dark:text-gray-500 mt-4">${description}</p>` : ""}
        </div>
      ` : ""}
      
      ${isMultiStep && showProgress && steps ? generateProgressBar(currentStep + 1, steps.length) : ""}
      ${isMultiStep && showStepNumbers && steps ? generateStepIndicator(steps, currentStep) : ""}
      
      <form id="${formId}" class="space-y-6 ${isMultiStep ? "mt-12" : ""}">
        ${isMultiStep && steps ? `
          <div class="step-container" data-step="${currentStep}">
            ${steps[currentStep].title ? `
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                ${steps[currentStep].icon || ""} ${steps[currentStep].title}
              </h3>
            ` : ""}
            ${steps[currentStep].subtitle ? `
              <p class="text-gray-600 dark:text-gray-400 mb-6">${steps[currentStep].subtitle}</p>
            ` : ""}
            ${steps[currentStep].description ? `
              <p class="text-sm text-gray-500 dark:text-gray-500 mb-6">${steps[currentStep].description}</p>
            ` : ""}
            <div class="${layoutClasses}">
              ${steps[currentStep].fields.map((field) => generateField(field, style.variant)).join("")}
            </div>
          </div>
        ` : `
          <div class="${layoutClasses}">
            ${currentFields.map((field) => generateField(field, style.variant)).join("")}
          </div>
        `}
        
        ${captcha?.enabled ? `
          <div class="captcha-container">
            ${captcha.type === "math" ? `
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
            ` : captcha.type === "recaptcha" ? `
              <div class="g-recaptcha" data-sitekey="${captcha.siteKey || ""}"></div>
            ` : captcha.type === "hcaptcha" ? `
              <div class="h-captcha" data-sitekey="${captcha.siteKey || ""}"></div>
            ` : ""}
          </div>
        ` : ""}
        
        ${termsAndConditions?.enabled || privacyPolicy?.enabled ? `
          <div class="space-y-3">
            ${termsAndConditions?.enabled ? `
              <label class="flex items-start">
                <input
                  type="checkbox"
                  name="terms"
                  class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                  ${termsAndConditions.required ? "required" : ""}
                />
                <span class="ml-2 text-sm text-gray-600">
                  ${termsAndConditions.text || "I agree to the"}
                  ${termsAndConditions.link ? `
                    <a href="${termsAndConditions.link}" target="_blank" class="text-primary hover:underline">
                      Terms and Conditions
                    </a>
                  ` : "Terms and Conditions"}
                </span>
              </label>
            ` : ""}
            
            ${privacyPolicy?.enabled ? `
              <label class="flex items-start">
                <input
                  type="checkbox"
                  name="privacy"
                  class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <span class="ml-2 text-sm text-gray-600">
                  ${privacyPolicy.text || "I have read and accept the"}
                  ${privacyPolicy.link ? `
                    <a href="${privacyPolicy.link}" target="_blank" class="text-primary hover:underline">
                      Privacy Policy
                    </a>
                  ` : "Privacy Policy"}
                </span>
              </label>
            ` : ""}
          </div>
        ` : ""}
        
        ${isMultiStep && steps ? generateNavButtons(currentStep, steps.length, submitText) : `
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
              ${submitIcon ? `<span class="mr-2">${submitIcon}</span>` : ""}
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
      ` : ""}
      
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
({
  // Using presets from variants
  presetSimple: formPresets.simple.config,
  presetBusiness: formPresets.business.config,
  presetSupport: formPresets.support.config,
  presetNewsletter: formPresets.newsletter.config,
  presetAppointment: formPresets.appointment.config
});

// forms/contact-advanced/index.ts
var contactFormComponent = {
  // Basic Information
  id: "nx-forms-contact-advanced",
  label: "Advanced Contact Form",
  category: "forms",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>`,
  description: "Advanced contact form with validation and features",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive contact form component featuring multiple field types (text, email, phone, textarea, select, radio, checkbox, file, date, time, toggle, rating), advanced validation rules, multi-step form support, conditional fields, file uploads with drag-and-drop, multiple captcha options (reCAPTCHA, hCAPTCHA, math, custom), form layouts (single, multi-column, stepped, tabs, floating), style variants (default, outlined, filled, underlined, ghost, glass, neumorphic), auto-save functionality, integration support (email, API, webhook, database), notification systems, analytics tracking, and full accessibility compliance. Perfect for contact pages, lead generation, support tickets, job applications, event registration, and any form-based data collection.",
    keywords: [
      // Primary keywords
      "contact-form",
      "form",
      "contact",
      "inquiry",
      "message",
      "feedback",
      "support",
      "application",
      "registration",
      // Form types
      "multi-step-form",
      "wizard-form",
      "stepped-form",
      "tabbed-form",
      "single-page-form",
      "ajax-form",
      "dynamic-form",
      "conditional-form",
      // Field types
      "input-fields",
      "text-input",
      "email-field",
      "phone-field",
      "textarea",
      "select-dropdown",
      "radio-buttons",
      "checkboxes",
      "file-upload",
      "date-picker",
      "time-picker",
      "toggle-switch",
      "rating-stars",
      "number-input",
      "url-field",
      // Features
      "form-validation",
      "field-validation",
      "real-time-validation",
      "captcha",
      "recaptcha",
      "spam-protection",
      "file-upload",
      "drag-drop-upload",
      "multi-file-upload",
      "auto-save",
      "progress-indicator",
      "form-analytics",
      "form-tracking",
      // Layouts
      "responsive-form",
      "mobile-form",
      "grid-layout",
      "column-layout",
      "floating-labels",
      "inline-labels",
      "stacked-form",
      // Use cases
      "contact-us",
      "get-in-touch",
      "send-message",
      "inquiry-form",
      "quote-request",
      "demo-request",
      "callback-form",
      "support-ticket",
      "bug-report",
      "feature-request",
      "job-application",
      "event-registration",
      "newsletter-signup",
      "subscription-form",
      "survey-form",
      "feedback-form",
      // Business
      "lead-generation",
      "lead-capture",
      "sales-inquiry",
      "b2b-form",
      "enterprise-contact",
      "partnership-inquiry",
      "vendor-application"
    ],
    useCases: [
      "contact-form",
      "inquiry-form",
      "support-ticket",
      "feedback-form",
      "application-form",
      "registration-form",
      "newsletter-signup",
      "quote-request",
      "demo-request",
      "survey-form",
      "booking-form",
      "appointment-form",
      "lead-capture",
      "subscription-form"
    ],
    styles: [
      "default",
      "outlined",
      "filled",
      "underlined",
      "ghost",
      "glass",
      "neumorphic",
      "minimal",
      "modern",
      "professional"
    ],
    variants: [
      "simple",
      "business",
      "support",
      "newsletter",
      "appointment",
      "multi-step",
      "wizard",
      "tabbed",
      "floating-label",
      "inline"
    ],
    difficulty: "advanced",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [],
    intents: [
      "I need a contact form",
      "Create contact form",
      "Build inquiry form",
      "Make support form",
      "Add feedback form",
      "Create application form",
      "Build registration form",
      "Make multi-step form",
      "Add form with validation",
      "Create form with file upload",
      "Build form with captcha",
      "Make newsletter signup",
      "Add quote request form",
      "Create demo request form",
      "Build survey form",
      "Make appointment booking",
      "Add lead capture form",
      "Create job application",
      "Build event registration",
      "Make subscription form"
    ],
    industries: [
      "technology",
      "saas",
      "e-commerce",
      "healthcare",
      "education",
      "finance",
      "real-estate",
      "consulting",
      "marketing",
      "legal",
      "non-profit",
      "government",
      "hospitality",
      "retail",
      "manufacturing",
      "services"
    ]
  },
  // Template & Rendering
  template: contactFormTemplate,
  // Default Props
  defaultProps: {
    title: "Contact Us",
    subtitle: "Get in touch with our team",
    fields: [
      {
        id: "name",
        name: "name",
        label: "Full Name",
        type: "text",
        placeholder: "John Doe",
        required: true
      },
      {
        id: "email",
        name: "email",
        label: "Email Address",
        type: "email",
        placeholder: "john@example.com",
        required: true
      },
      {
        id: "subject",
        name: "subject",
        label: "Subject",
        type: "select",
        placeholder: "Select a topic",
        options: [
          { value: "general", label: "General Inquiry" },
          { value: "support", label: "Technical Support" },
          { value: "sales", label: "Sales Question" },
          { value: "other", label: "Other" }
        ]
      },
      {
        id: "message",
        name: "message",
        label: "Message",
        type: "textarea",
        placeholder: "Tell us more about your inquiry...",
        rows: 5,
        required: true
      }
    ],
    layout: {
      type: "single",
      columns: 1,
      gap: "lg",
      labelPosition: "top",
      alignment: "left",
      responsive: true
    },
    style: {
      variant: "default",
      colorScheme: "light",
      size: "md",
      radius: "md",
      shadow: "sm",
      border: "solid",
      focusStyle: "ring",
      errorStyle: "border",
      successStyle: "border"
    },
    submitText: "Send Message",
    submitIcon: "\u{1F4E7}",
    showProgress: false,
    resetOnSuccess: true
  },
  // Variants Configuration
  variants: contactFormVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    fields: true,
    validation: true,
    styling: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss"],
  responsive: true,
  requiredProps: ["fields"],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "\u{1F4EC} Get in Touch",
      subtitle: "We'd love to hear from you",
      description: "Fill out the form below and we'll get back to you within 24 hours",
      fields: [
        {
          id: "firstName",
          name: "firstName",
          label: "First Name",
          type: "text",
          placeholder: "John",
          required: true,
          width: "half",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>`
        },
        {
          id: "lastName",
          name: "lastName",
          label: "Last Name",
          type: "text",
          placeholder: "Doe",
          required: true,
          width: "half"
        },
        {
          id: "email",
          name: "email",
          label: "Email Address",
          type: "email",
          placeholder: "john@example.com",
          required: true,
          width: "half",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>`,
          validation: {
            required: { value: true, message: "Email is required" },
            email: { value: true, message: "Please enter a valid email address" }
          }
        },
        {
          id: "phone",
          name: "phone",
          label: "Phone Number",
          type: "tel",
          placeholder: "+1 (555) 123-4567",
          width: "half",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
          </svg>`
        },
        {
          id: "company",
          name: "company",
          label: "Company",
          type: "text",
          placeholder: "Acme Inc.",
          width: "half",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
          </svg>`
        },
        {
          id: "subject",
          name: "subject",
          label: "How can we help?",
          type: "select",
          placeholder: "Select a topic",
          required: true,
          width: "half",
          options: [
            { value: "general", label: "General Inquiry" },
            { value: "support", label: "Technical Support" },
            { value: "sales", label: "Sales & Pricing" },
            { value: "partnership", label: "Partnership Opportunity" },
            { value: "media", label: "Media & Press" },
            { value: "other", label: "Other" }
          ]
        },
        {
          id: "priority",
          name: "priority",
          label: "Priority",
          type: "radio",
          options: [
            { value: "low", label: "Low", description: "Response within 72 hours" },
            { value: "normal", label: "Normal", description: "Response within 24-48 hours" },
            { value: "high", label: "High", description: "Response within 24 hours" },
            { value: "urgent", label: "Urgent", description: "Response ASAP" }
          ],
          defaultValue: "normal"
        },
        {
          id: "message",
          name: "message",
          label: "Your Message",
          type: "textarea",
          placeholder: "Please provide as much detail as possible about your inquiry...",
          rows: 6,
          required: true,
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
          </svg>`,
          validation: {
            required: { value: true, message: "Message is required" },
            minLength: { value: 20, message: "Please provide at least 20 characters" },
            maxLength: { value: 1e3, message: "Message must be less than 1000 characters" }
          }
        },
        {
          id: "attachments",
          name: "attachments",
          label: "Attachments (optional)",
          type: "file",
          accept: ".pdf,.doc,.docx,.jpg,.png",
          multiple: true,
          maxFileSize: 5242880,
          // 5MB
          helpText: "You can attach up to 3 files (PDF, DOC, DOCX, JPG, PNG). Max 5MB per file."
        },
        {
          id: "newsletter",
          name: "newsletter",
          label: "Keep me updated with news and offers",
          type: "toggle",
          defaultValue: false,
          helpText: "We'll send you occasional updates. You can unsubscribe anytime."
        }
      ],
      layout: {
        type: "multi-column",
        columns: 2,
        gap: "lg",
        labelPosition: "top",
        alignment: "left",
        responsive: true
      },
      style: {
        variant: "outlined",
        colorScheme: "light",
        size: "lg",
        radius: "lg",
        shadow: "md",
        border: "solid",
        focusStyle: "ring",
        errorStyle: "all",
        successStyle: "border"
      },
      captcha: {
        enabled: true,
        type: "math"
      },
      submitText: "Send Message",
      submitIcon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
      </svg>`,
      successMessage: "\u2705 Thank you for contacting us! We'll get back to you soon.",
      errorMessage: "\u274C Oops! Something went wrong. Please try again or email us directly.",
      termsAndConditions: {
        enabled: true,
        required: true,
        text: "I agree to the",
        link: "/terms"
      },
      privacyPolicy: {
        enabled: true,
        text: "I have read and accept the",
        link: "/privacy"
      }
    },
    containerClasses: "max-w-4xl mx-auto p-8 bg-white rounded-xl shadow-lg",
    description: "Advanced contact form with validation, file upload, and captcha protection"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["contact", "form", "validation", "multi-step", "captcha", "file-upload"]
};
var contact_advanced_default = contactFormComponent;

// forms/contact-form-pro/variants.ts
var layoutVariants = {
  "single-column": {
    container: "space-y-8",
    form: "space-y-6",
    fieldsContainer: "space-y-6",
    field: "w-full",
    button: "w-full sm:w-auto",
    section: "space-y-4",
    sectionHeader: "border-b border-gray-200 dark:border-gray-700 pb-3 mb-6",
    grid: "grid grid-cols-1 gap-6"
  },
  "two-column": {
    container: "space-y-8",
    form: "space-y-8",
    fieldsContainer: "grid grid-cols-1 md:grid-cols-2 gap-6",
    field: "",
    button: "col-span-full w-full sm:w-auto",
    section: "col-span-full space-y-4",
    sectionHeader: "col-span-full border-b border-gray-200 dark:border-gray-700 pb-3 mb-6",
    grid: "grid grid-cols-1 md:grid-cols-2 gap-6"
  },
  "multi-step": {
    container: "space-y-8",
    form: "space-y-8",
    fieldsContainer: "space-y-6",
    field: "w-full",
    button: "flex gap-4",
    section: "space-y-6",
    sectionHeader: "mb-8",
    step: "hidden",
    stepActive: "block",
    stepNavigation: "flex items-center justify-between mb-8",
    progressBar: "w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4",
    grid: "grid grid-cols-1 gap-6"
  },
  accordion: {
    container: "space-y-4",
    form: "space-y-4",
    fieldsContainer: "space-y-4",
    field: "w-full",
    button: "w-full",
    section: "border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden",
    sectionHeader: "bg-gray-50 dark:bg-gray-800 px-6 py-4 cursor-pointer flex items-center justify-between",
    sectionContent: "px-6 py-4 space-y-4",
    sectionCollapsed: "hidden",
    grid: "grid grid-cols-1 gap-4"
  },
  tabs: {
    container: "space-y-6",
    form: "space-y-6",
    fieldsContainer: "space-y-6",
    field: "w-full",
    button: "w-full",
    section: "space-y-6",
    sectionHeader: "hidden",
    tabList: "flex border-b border-gray-200 dark:border-gray-700 mb-8",
    tab: "px-6 py-3 text-sm font-medium border-b-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600",
    tabActive: "border-blue-500 text-blue-600 dark:text-blue-400",
    tabContent: "hidden",
    tabContentActive: "block",
    grid: "grid grid-cols-1 gap-6"
  },
  card: {
    container: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-8",
    form: "space-y-6",
    fieldsContainer: "space-y-6",
    field: "w-full",
    button: "w-full",
    section: "bg-gray-50 dark:bg-gray-900 rounded-xl p-6 space-y-4",
    sectionHeader: "mb-6",
    grid: "grid grid-cols-1 gap-6"
  },
  minimal: {
    container: "space-y-6",
    form: "space-y-4",
    fieldsContainer: "space-y-4",
    field: "w-full",
    button: "w-auto",
    section: "space-y-4",
    sectionHeader: "mb-4",
    grid: "grid grid-cols-1 gap-4"
  },
  sidebar: {
    container: "grid grid-cols-1 lg:grid-cols-3 gap-8",
    form: "lg:col-span-2 space-y-6",
    fieldsContainer: "space-y-6",
    field: "w-full",
    button: "w-full",
    section: "space-y-4",
    sectionHeader: "mb-6",
    sidebar: "lg:col-span-1 space-y-6",
    grid: "grid grid-cols-1 gap-6"
  }
};
var styleVariants = {
  modern: {
    container: "",
    field: "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all",
    label: "text-gray-700 dark:text-gray-300 font-medium mb-2 block",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
    secondaryButton: "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors",
    section: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6",
    sectionTitle: "text-lg font-semibold text-gray-900 dark:text-white",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-lg text-gray-600 dark:text-gray-400",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1",
    success: "text-green-600 dark:text-green-400",
    required: "text-red-500"
  },
  minimal: {
    container: "",
    field: "bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-600 px-0 py-3 focus:outline-none focus:border-gray-900 dark:focus:border-white transition-colors",
    label: "text-gray-600 dark:text-gray-400 text-sm font-medium mb-1 block",
    button: "bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium px-8 py-3 transition-colors hover:bg-gray-800 dark:hover:bg-gray-100",
    secondaryButton: "border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium px-8 py-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800",
    section: "border-t border-gray-200 dark:border-gray-700 pt-8",
    sectionTitle: "text-xl font-light text-gray-900 dark:text-white mb-6",
    title: "text-3xl font-light text-gray-900 dark:text-white",
    subtitle: "text-gray-600 dark:text-gray-400 font-light",
    description: "text-gray-500 dark:text-gray-500",
    error: "text-red-500 text-sm mt-1",
    success: "text-green-500",
    required: "text-red-400"
  },
  bordered: {
    container: "border-2 border-gray-200 dark:border-gray-700 rounded-xl p-8",
    field: "border-2 border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400 transition-colors bg-white dark:bg-gray-800",
    label: "text-gray-700 dark:text-gray-300 font-semibold mb-2 block",
    button: "border-2 border-blue-600 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg transition-all",
    secondaryButton: "border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold px-6 py-3 rounded-lg transition-all",
    section: "border-2 border-gray-200 dark:border-gray-700 rounded-lg p-6",
    sectionTitle: "text-lg font-bold text-gray-900 dark:text-white",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-gray-600 dark:text-gray-400 font-medium",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1 font-medium",
    success: "text-green-600 dark:text-green-400 font-medium",
    required: "text-red-600"
  },
  filled: {
    container: "bg-gray-100 dark:bg-gray-800 rounded-2xl p-8",
    field: "bg-white dark:bg-gray-700 rounded-lg px-4 py-3 border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm",
    label: "text-gray-700 dark:text-gray-300 font-medium mb-2 block",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-md hover:shadow-lg",
    secondaryButton: "bg-white dark:bg-gray-600 hover:bg-gray-50 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors shadow-sm",
    section: "bg-white dark:bg-gray-700 rounded-xl p-6 shadow-sm",
    sectionTitle: "text-lg font-semibold text-gray-900 dark:text-white",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-gray-600 dark:text-gray-400",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1",
    success: "text-green-600 dark:text-green-400",
    required: "text-red-500"
  },
  floating: {
    container: "",
    field: "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 peer",
    label: "absolute top-2 left-4 text-xs text-gray-500 dark:text-gray-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-500",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors",
    secondaryButton: "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors",
    section: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6",
    sectionTitle: "text-lg font-semibold text-gray-900 dark:text-white",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-gray-600 dark:text-gray-400",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1",
    success: "text-green-600 dark:text-green-400",
    required: "text-red-500"
  },
  rounded: {
    container: "",
    field: "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all",
    label: "text-gray-700 dark:text-gray-300 font-medium mb-2 block",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-colors",
    secondaryButton: "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium px-8 py-3 rounded-full transition-colors",
    section: "bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-8",
    sectionTitle: "text-lg font-semibold text-gray-900 dark:text-white",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-gray-600 dark:text-gray-400",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1",
    success: "text-green-600 dark:text-green-400",
    required: "text-red-500"
  },
  shadowed: {
    container: "",
    field: "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-md focus:shadow-lg",
    label: "text-gray-700 dark:text-gray-300 font-medium mb-2 block",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all shadow-lg hover:shadow-xl",
    secondaryButton: "bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium px-6 py-3 rounded-lg transition-all shadow-md hover:shadow-lg border border-gray-300 dark:border-gray-600",
    section: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8",
    sectionTitle: "text-lg font-semibold text-gray-900 dark:text-white",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-gray-600 dark:text-gray-400",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1",
    success: "text-green-600 dark:text-green-400",
    required: "text-red-500"
  },
  glassmorphic: {
    container: "backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20 p-8",
    field: "backdrop-blur bg-white/20 dark:bg-gray-800/20 border border-white/30 dark:border-gray-700/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all",
    label: "text-gray-700 dark:text-gray-300 font-medium mb-2 block",
    button: "backdrop-blur bg-blue-600/80 hover:bg-blue-700/80 text-white font-semibold px-6 py-3 rounded-lg transition-colors",
    secondaryButton: "backdrop-blur bg-white/20 dark:bg-gray-800/20 hover:bg-white/30 dark:hover:bg-gray-800/30 text-gray-700 dark:text-gray-300 font-medium px-6 py-3 rounded-lg transition-colors border border-white/30 dark:border-gray-700/30",
    section: "backdrop-blur-lg bg-white/20 dark:bg-gray-800/20 rounded-xl border border-white/30 dark:border-gray-700/30 p-6",
    sectionTitle: "text-lg font-semibold text-gray-900 dark:text-white",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-gray-700 dark:text-gray-300",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1",
    success: "text-green-600 dark:text-green-400",
    required: "text-red-500"
  }
};
var sizeVariants = {
  sm: {
    container: "max-w-md",
    field: "text-sm py-2 px-3",
    button: "text-sm py-2 px-4",
    title: "text-lg",
    subtitle: "text-sm",
    description: "text-sm",
    sectionTitle: "text-base",
    spacing: "space-y-3"
  },
  md: {
    container: "max-w-2xl",
    field: "text-base py-3 px-4",
    button: "text-base py-3 px-6",
    title: "text-xl",
    subtitle: "text-base",
    description: "text-base",
    sectionTitle: "text-lg",
    spacing: "space-y-4"
  },
  lg: {
    container: "max-w-4xl",
    field: "text-lg py-4 px-5",
    button: "text-lg py-4 px-8",
    title: "text-2xl",
    subtitle: "text-lg",
    description: "text-lg",
    sectionTitle: "text-xl",
    spacing: "space-y-6"
  },
  xl: {
    container: "max-w-6xl",
    field: "text-xl py-5 px-6",
    button: "text-xl py-5 px-10",
    title: "text-3xl",
    subtitle: "text-xl",
    description: "text-xl",
    sectionTitle: "text-2xl",
    spacing: "space-y-8"
  }
};
var fieldTypeConfig = {
  text: {
    type: "text",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"/>
    </svg>`
  },
  email: {
    type: "email",
    pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
    </svg>`
  },
  phone: {
    type: "tel",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
    </svg>`
  },
  file: {
    type: "file",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/>
    </svg>`
  },
  date: {
    type: "date",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
    </svg>`
  },
  time: {
    type: "time",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>`
  },
  number: {
    type: "number",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"/>
    </svg>`
  },
  url: {
    type: "url",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
    </svg>`
  }
};
var iconPresets = {
  submit: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
  </svg>`,
  loading: `<svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>`,
  success: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
  </svg>`,
  error: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>`,
  reset: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
  </svg>`,
  save: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/>
  </svg>`,
  next: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
  </svg>`,
  prev: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
  </svg>`,
  expand: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
  </svg>`,
  collapse: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
  </svg>`
};
var paddingPresets = {
  none: "",
  sm: "py-8 px-4",
  md: "py-12 px-6",
  lg: "py-16 px-8",
  xl: "py-20 px-12"
};
var maxWidthClasses = {
  sm: "max-w-md",
  md: "max-w-2xl",
  lg: "max-w-4xl",
  xl: "max-w-6xl",
  "2xl": "max-w-7xl",
  full: "max-w-full"
};
var contactFormProVariants = {
  layout: layoutVariants,
  style: styleVariants,
  size: sizeVariants
};

// forms/contact-form-pro/template.ts
function generateField2(field, props, index) {
  const style = props.style || "modern";
  const size = props.size || "md";
  const layout = props.layout || "single-column";
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  layoutVariants[layout];
  const fieldConfig = fieldTypeConfig[field.type] || { type: field.type };
  const isFloating = style === "floating";
  const fieldId = `${props.sectionId || "contact"}-${field.name}`;
  const labelText = field.label + (field.required && props.validation?.showRequired ? ` ${props.validation.requiredIndicator || "*"}` : "");
  const widthClass = field.width ? {
    "full": "col-span-full",
    "half": "col-span-1",
    "third": "col-span-1 lg:col-span-1",
    "quarter": "col-span-1 lg:col-span-1",
    "two-thirds": "col-span-2"
  }[field.width] : "";
  switch (field.type) {
    case "textarea":
      return `
        <div class="${widthClass} ${field.className || ""}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ""}>
          
          ${!isFloating && field.label ? `
            <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle}">
              ${labelText}
            </label>
          ` : ""}
          
          <div class="relative">
            ${field.icon ? `
              <div class="absolute top-3 left-3 text-gray-400">
                ${field.icon}
              </div>
            ` : ""}
            
            <textarea id="${fieldId}"
              name="${field.name}"
              placeholder="${field.placeholder || ""}"
              ${field.required ? "required" : ""}
              ${field.validation?.minLength ? `minlength="${field.validation.minLength}"` : ""}
              ${field.validation?.maxLength ? `maxlength="${field.validation.maxLength}"` : ""}
              ${props.autoFocus && index === 0 ? "autofocus" : ""}
              ${field.autoComplete ? `autocomplete="${field.autoComplete}"` : ""}
              rows="4"
              class="${styleConfig.field} ${sizeConfig.field} ${field.icon ? "pl-10" : ""} ${props.fieldClassName || ""} peer resize-vertical"
              data-field-input="${field.name}"
              ${Object.entries(field.attributes || {}).map(([key, value]) => `${key}="${value}"`).join(" ")}></textarea>
            
            ${isFloating && field.label ? `
              <label for="${fieldId}" class="${styleConfig.label}">
                ${labelText}
              </label>
            ` : ""}
            
            ${field.showCharCount && field.validation?.maxLength ? `
              <div class="absolute bottom-2 right-2 text-xs text-gray-400">
                <span data-char-count="${field.name}">0</span>/${field.validation.maxLength}
              </div>
            ` : ""}
          </div>
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
              ${field.description}
            </p>
          ` : ""}
          
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;
    case "select":
      return `
        <div class="${widthClass} ${field.className || ""}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ""}>
          
          ${!isFloating && field.label ? `
            <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle}">
              ${labelText}
            </label>
          ` : ""}
          
          <div class="relative">
            ${field.icon ? `
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                ${field.icon}
              </div>
            ` : ""}
            
            <select id="${fieldId}"
              name="${field.name}"
              ${field.required ? "required" : ""}
              ${field.attributes?.multiple ? "multiple" : ""}
              class="${styleConfig.field} ${sizeConfig.field} ${field.icon ? "pl-10" : ""} ${props.fieldClassName || ""}"
              data-field-input="${field.name}"
              ${Object.entries(field.attributes || {}).map(([key, value]) => `${key}="${value}"`).join(" ")}>
              
              ${!field.required ? `<option value="">${field.placeholder || "Select an option"}</option>` : ""}
              
              ${field.options?.map((option) => `
                <option value="${option.value}" 
                  ${option.disabled ? "disabled" : ""}
                  ${Array.isArray(field.defaultValue) ? field.defaultValue.includes(option.value) ? "selected" : "" : option.value === field.defaultValue ? "selected" : ""}>
                  ${option.label}
                </option>
              `).join("") || ""}
            </select>
          </div>
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
              ${field.description}
            </p>
          ` : ""}
          
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;
    case "radio":
      return `
        <div class="${widthClass} ${field.className || ""}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ""}>
          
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
                      ${option.disabled ? "disabled" : ""}
                      ${option.value === field.defaultValue ? "checked" : ""}
                      ${field.required ? "required" : ""}
                      class="text-blue-600 focus:ring-blue-500"
                      data-field-input="${field.name}">
                    <span class="${styleConfig.description}">${option.label}</span>
                  </label>
                `).join("") || ""}
              </div>
            </fieldset>
          ` : ""}
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-2">
              ${field.description}
            </p>
          ` : ""}
          
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;
    case "checkbox":
      if (field.options && field.options.length > 1) {
        return `
          <div class="${widthClass} ${field.className || ""}" 
            data-field="${field.name}"
            ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ""}>
            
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
                        ${option.disabled ? "disabled" : ""}
                        ${Array.isArray(field.defaultValue) && field.defaultValue.includes(option.value) ? "checked" : ""}
                        class="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                        data-field-input="${field.name}">
                      <span class="${styleConfig.description}">${option.label}</span>
                    </label>
                  `).join("")}
                </div>
              </fieldset>
            ` : ""}
            
            ${field.description ? `
              <p class="${styleConfig.description} ${sizeConfig.description} mt-2">
                ${field.description}
              </p>
            ` : ""}
            
            <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
          </div>
        `;
      } else {
        return `
          <div class="${widthClass} ${field.className || ""}" 
            data-field="${field.name}"
            ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ""}>
            
            <label class="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" 
                id="${fieldId}"
                name="${field.name}"
                value="${field.options?.[0]?.value || "true"}"
                ${field.required ? "required" : ""}
                ${field.defaultValue === "true" || field.defaultValue === field.options?.[0]?.value ? "checked" : ""}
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
            ` : ""}
            
            <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
          </div>
        `;
      }
    case "file":
      return `
        <div class="${widthClass} ${field.className || ""}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ""}>
          
          ${field.label ? `
            <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle}">
              ${labelText}
            </label>
          ` : ""}
          
          <div class="relative">
            <input type="file" 
              id="${fieldId}"
              name="${field.name}"
              ${field.required ? "required" : ""}
              ${field.attributes?.multiple ? "multiple" : ""}
              ${field.validation?.fileTypes ? `accept="${field.validation.fileTypes.join(",")}"` : ""}
              class="${styleConfig.field} ${sizeConfig.field} ${props.fieldClassName || ""} file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              data-field-input="${field.name}"
              ${Object.entries(field.attributes || {}).map(([key, value]) => `${key}="${value}"`).join(" ")}>
            
            ${field.validation?.maxFileSize ? `
              <div class="text-xs text-gray-500 mt-1">
                Max file size: ${field.validation.maxFileSize}MB
              </div>
            ` : ""}
          </div>
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
              ${field.description}
            </p>
          ` : ""}
          
          <div class="file-preview hidden mt-2" data-file-preview="${field.name}"></div>
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;
    case "range":
      return `
        <div class="${widthClass} ${field.className || ""}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ""}>
          
          ${field.label ? `
            <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle} flex justify-between">
              <span>${labelText}</span>
              <span class="text-blue-600 font-medium" data-range-value="${field.name}">
                ${field.defaultValue || field.validation?.min || 0}
              </span>
            </label>
          ` : ""}
          
          <input type="range" 
            id="${fieldId}"
            name="${field.name}"
            min="${field.validation?.min || 0}"
            max="${field.validation?.max || 100}"
            value="${field.defaultValue || field.validation?.min || 0}"
            ${field.required ? "required" : ""}
            class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            data-field-input="${field.name}"
            ${Object.entries(field.attributes || {}).map(([key, value]) => `${key}="${value}"`).join(" ")}>
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
              ${field.description}
            </p>
          ` : ""}
          
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;
    default:
      return `
        <div class="${widthClass} ${field.className || ""}" 
          data-field="${field.name}"
          ${field.conditional ? `data-conditional='${JSON.stringify(field.conditional)}'` : ""}>
          
          ${!isFloating && field.label ? `
            <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle}">
              ${labelText}
            </label>
          ` : ""}
          
          <div class="relative">
            ${field.icon ? `
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                ${field.icon}
              </div>
            ` : ""}
            
            <input type="${fieldConfig.type || field.type}"
              id="${fieldId}"
              name="${field.name}"
              placeholder="${field.placeholder || ""}"
              ${field.required ? "required" : ""}
              ${field.defaultValue ? `value="${field.defaultValue}"` : ""}
              ${field.validation?.pattern ? `pattern="${field.validation.pattern}"` : fieldConfig.pattern ? `pattern="${fieldConfig.pattern}"` : ""}
              ${field.validation?.minLength ? `minlength="${field.validation.minLength}"` : ""}
              ${field.validation?.maxLength ? `maxlength="${field.validation.maxLength}"` : ""}
              ${field.validation?.min ? `min="${field.validation.min}"` : ""}
              ${field.validation?.max ? `max="${field.validation.max}"` : ""}
              ${props.autoFocus && index === 0 ? "autofocus" : ""}
              ${field.autoComplete ? `autocomplete="${field.autoComplete}"` : ""}
              class="${styleConfig.field} ${sizeConfig.field} ${field.icon ? "pl-10" : ""} ${props.fieldClassName || ""} peer"
              data-field-input="${field.name}"
              ${Object.entries(field.attributes || {}).map(([key, value]) => `${key}="${value}"`).join(" ")}>
            
            ${isFloating && field.label ? `
              <label for="${fieldId}" class="${styleConfig.label}">
                ${labelText}
              </label>
            ` : ""}
            
            ${field.showCharCount && field.validation?.maxLength ? `
              <div class="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-gray-400">
                <span data-char-count="${field.name}">0</span>/${field.validation.maxLength}
              </div>
            ` : ""}
          </div>
          
          ${field.description ? `
            <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
              ${field.description}
            </p>
          ` : ""}
          
          <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
        </div>
      `;
  }
}
function generateSection(section, fields, props) {
  const style = props.style || "modern";
  const layout = props.layout || "single-column";
  const styleConfig = styleVariants[style];
  const layoutConfig = layoutVariants[layout];
  const sectionFields = fields.filter(
    (field) => section.fields.includes(field.name)
  );
  if (layout === "accordion") {
    return `
      <div class="${layoutConfig.section}" data-section="${section.id}">
        <div class="${layoutConfig.sectionHeader}"
          data-section-toggle="${section.id}">
          <div class="flex items-center gap-3">
            ${section.icon ? `
              <div class="text-blue-600 dark:text-blue-400">
                ${section.icon}
              </div>
            ` : ""}
            <div>
              <h3 class="${styleConfig.sectionTitle}">${section.title}</h3>
              ${section.description ? `
                <p class="${styleConfig.description} text-sm mt-1">${section.description}</p>
              ` : ""}
            </div>
          </div>
          <div class="text-gray-400" data-section-icon="${section.id}">
            ${section.collapsed ? iconPresets.expand : iconPresets.collapse}
          </div>
        </div>
        
        <div class="${layoutConfig.sectionContent} ${section.collapsed ? layoutConfig.sectionCollapsed : ""}"
          data-section-content="${section.id}">
          <div class="${layoutConfig.grid}">
            ${sectionFields.map((field, index) => generateField2(field, props, index)).join("")}
          </div>
        </div>
      </div>
    `;
  }
  return `
    <div class="${layoutConfig.section} ${props.sectionClassName || ""}" data-section="${section.id}">
      <div class="${layoutConfig.sectionHeader}">
        <div class="flex items-center gap-3 mb-2">
          ${section.icon ? `
            <div class="text-blue-600 dark:text-blue-400">
              ${section.icon}
            </div>
          ` : ""}
          <h3 class="${styleConfig.sectionTitle}">${section.title}</h3>
        </div>
        ${section.description ? `
          <p class="${styleConfig.description}">${section.description}</p>
        ` : ""}
      </div>
      
      <div class="${layoutConfig.grid}">
        ${sectionFields.map((field, index) => generateField2(field, props, index)).join("")}
      </div>
    </div>
  `;
}
function generateButtons(props) {
  const style = props.style || "modern";
  const size = props.size || "md";
  const layout = props.layout || "single-column";
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  const layoutConfig = layoutVariants[layout];
  const submitText = props.submitText || "Send Message";
  const loadingText = props.loadingText || "Sending...";
  return `
    <div class="${layoutConfig.button} ${layout === "multi-step" ? "justify-between" : "justify-end"} mt-8">
      ${layout === "multi-step" ? `
        <button type="button" 
          class="${styleConfig.secondaryButton} ${sizeConfig.button} hidden"
          data-prev-step>
          ${iconPresets.prev}
          Previous
        </button>
      ` : ""}
      
      <div class="flex gap-4">
        ${props.resetText ? `
          <button type="reset" 
            class="${styleConfig.secondaryButton} ${sizeConfig.button}"
            data-reset-form>
            ${iconPresets.reset}
            ${props.resetText}
          </button>
        ` : ""}
        
        ${props.enableDraftSave ? `
          <button type="button" 
            class="${styleConfig.secondaryButton} ${sizeConfig.button}"
            data-save-draft>
            ${iconPresets.save}
            ${props.saveDraftText || "Save Draft"}
          </button>
        ` : ""}
        
        ${layout === "multi-step" ? `
          <button type="button" 
            class="${styleConfig.button} ${sizeConfig.button}"
            data-next-step>
            Next
            ${iconPresets.next}
          </button>
        ` : ""}
        
        <button type="submit" 
          class="${styleConfig.button} ${sizeConfig.button} ${props.buttonClassName || ""}"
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
function generateSuccessMessage(props) {
  if (!props.successConfig) return "";
  const style = props.style || "modern";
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
          ${props.successConfig.buttons.map((button) => `
            <button class="${button.style === "secondary" ? styleConfig.secondaryButton : styleConfig.button} px-6 py-3 rounded-lg transition-colors"
              onclick="${button.action}">
              ${button.label}
            </button>
          `).join("")}
        </div>
      ` : ""}
      
      ${props.successConfig.showFormAgain ? `
        <button class="${styleConfig.secondaryButton} px-4 py-2 rounded-lg transition-colors"
          data-show-form-again>
          Send Another Message
        </button>
      ` : ""}
    </div>
  `;
}
function generateProgressBar2(sections, props) {
  if (props.layout !== "multi-step" || !props.stepNavigation?.showProgress) return "";
  const style = props.style || "modern";
  styleVariants[style];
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
                ${index === 0 ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400"}"
                data-step-indicator="${index}">
                ${index + 1}
              </div>
              <span class="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center max-w-20">
                ${section.title}
              </span>
            </div>
          `).join("")}
        </div>
      ` : ""}
    </div>
  `;
}
function generateScript(props) {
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
        ${props.fields?.some((f) => f.showCharCount) ? `
          form.querySelectorAll('[data-char-count]').forEach(counter => {
            const fieldName = counter.dataset.charCount;
            const field = form.querySelector(\`[data-field-input="\${fieldName}"]\`);
            if (field) {
              field.addEventListener('input', () => {
                counter.textContent = field.value.length;
              });
            }
          });
        ` : ""}
        
        // Range inputs
        ${props.fields?.some((f) => f.type === "range") ? `
          form.querySelectorAll('input[type="range"]').forEach(range => {
            const valueDisplay = form.querySelector(\`[data-range-value="\${range.name}"]\`);
            if (valueDisplay) {
              range.addEventListener('input', () => {
                valueDisplay.textContent = range.value;
              });
            }
          });
        ` : ""}
        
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
        ` : ""}
        
        // Conditional fields
        ${props.fields?.some((f) => f.conditional) ? `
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
        ` : ""}
        
        // Multi-step functionality
        ${props.layout === "multi-step" ? `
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
        ` : ""}
        
        // Accordion sections
        ${props.layout === "accordion" ? `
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
        ` : ""}
        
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
        ` : ""}
        
        // Draft saving
        ${props.enableDraftSave ? `
          const saveDraftBtn = form.querySelector('[data-save-draft]');
          const formId = '${props.sectionId || "contact"}-form-draft';
          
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
            ` : ""}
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
              ` : ""}
            }
          }
          
          saveDraftBtn?.addEventListener('click', saveDraft);
          
          ${props.autoSaveDrafts ? `
            setInterval(saveDraft, ${props.autoSaveInterval || 3e4});
          ` : ""}
          
          loadDraft();
        ` : ""}
        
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
              const response = await fetch('${props.submission.action || "#"}', {
                method: '${props.submission.method || "POST"}',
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
                ${props.enableDraftSave ? `localStorage.removeItem(formId);` : ""}
                
                ${props.submission.onSuccess ? `
                  if (window.${props.submission.onSuccess}) {
                    window.${props.submission.onSuccess}(formData);
                  }
                ` : ""}
                
                ${props.successConfig?.autoHide ? `
                  setTimeout(() => {
                    form.classList.remove('hidden');
                    successMessage?.classList.add('hidden');
                    form.reset();
                  }, ${props.successConfig.autoHide});
                ` : ""}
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
              ` : ""}
              
              form.submit();
            `}
          } catch (error) {
            console.error('Contact form error:', error);
            
            ${props.submission?.onError ? `
              if (window.${props.submission.onError}) {
                window.${props.submission.onError}(error);
              }
            ` : ""}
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
          ${props.enableDraftSave ? `localStorage.removeItem(formId);` : ""}
          
          ${props.onFormReset ? `
            if (window.${props.onFormReset}) {
              window.${props.onFormReset}();
            }
          ` : ""}
        });
        
        ${props.keyboardShortcuts ? `
          // Keyboard shortcuts
          document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              form.dispatchEvent(new Event('submit'));
            }
          });
        ` : ""}
      })();
    </script>
  `;
}
function contactFormProTemplate(props) {
  const layout = props.layout || "single-column";
  const style = props.style || "modern";
  const size = props.size || "md";
  const padding = props.padding || "lg";
  const maxWidth = props.maxWidth || "lg";
  const alignment = props.alignment || "left";
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const sizeConfig = sizeVariants[size];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  const defaultFields = [
    {
      type: "text",
      name: "name",
      label: "Full Name",
      placeholder: "Enter your full name",
      required: true,
      width: "half"
    },
    {
      type: "email",
      name: "email",
      label: "Email Address",
      placeholder: "Enter your email address",
      required: true,
      width: "half"
    },
    {
      type: "text",
      name: "subject",
      label: "Subject",
      placeholder: "Enter message subject",
      required: true,
      width: "full"
    },
    {
      type: "textarea",
      name: "message",
      label: "Message",
      placeholder: "Enter your message",
      required: true,
      width: "full",
      showCharCount: true,
      validation: { maxLength: 1e3 }
    }
  ];
  const fields = props.fields || defaultFields;
  const sections = props.sections || [];
  const backgroundStyles = props.background ? {
    "color": `background-color: ${props.background.value}`,
    "gradient": `background: ${props.background.value}`,
    "pattern": `background-image: url('${props.background.value}')`,
    "image": `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`
  }[props.background.type] : "";
  const alignmentClass = {
    "left": "text-left",
    "center": "text-center",
    "right": "text-right"
  }[alignment];
  return `
    <section id="${props.sectionId || "contact"}" 
      class="${paddingClass} ${props.containerClassName || ""}"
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
                ` : ""}
                ${props.title ? `
                  <h2 class="${styleConfig.title} ${sizeConfig.title} mb-4">
                    ${props.title}
                  </h2>
                ` : ""}
                ${props.description ? `
                  <p class="${styleConfig.description} ${sizeConfig.description} max-w-2xl mx-auto">
                    ${props.description}
                  </p>
                ` : ""}
              </div>
            ` : ""}
            
            <form class="${layoutConfig.form} ${props.formClassName || ""}"
              action="${props.submission?.action || "#"}"
              method="${props.submission?.method || "POST"}"
              enctype="${props.enableFileUploads ? "multipart/form-data" : "application/x-www-form-urlencoded"}"
              data-contact-form>
              
              ${layout === "multi-step" && sections.length > 0 ? generateProgressBar2(sections, props) : ""}
              
              <div class="${layoutConfig.fieldsContainer}">
                ${props.enableSections && sections.length > 0 ? sections.map((section) => generateSection(section, fields, props)).join("") : fields.map((field, index) => generateField2(field, props, index)).join("")}
              </div>
              
              ${props.gdpr?.enabled ? `
                <div class="mt-6">
                  <label class="flex items-start gap-3">
                    <input type="checkbox" 
                      name="gdpr-consent"
                      ${props.gdpr.required ? "required" : ""}
                      class="mt-1 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500">
                    <span class="${styleConfig.description} text-sm">
                      ${props.gdpr.consentText}
                    </span>
                  </label>
                </div>
              ` : ""}
              
              ${generateButtons(props)}
              
              ${props.privacyText || props.termsText ? `
                <div class="text-center mt-6 text-sm ${styleConfig.description}">
                  <div class="flex items-center justify-center gap-4 flex-wrap">
                    ${props.privacyText ? `
                      <a href="${props.privacyUrl || "#"}" 
                        class="hover:underline"
                        target="_blank"
                        rel="noopener noreferrer">
                        ${props.privacyText}
                      </a>
                    ` : ""}
                    
                    ${props.termsText ? `
                      <a href="${props.termsUrl || "#"}" 
                        class="hover:underline"
                        target="_blank"
                        rel="noopener noreferrer">
                        ${props.termsText}
                      </a>
                    ` : ""}
                  </div>
                </div>
              ` : ""}
              
              ${props.showFooter && props.footerContent ? `
                <div class="text-center mt-8 text-sm ${styleConfig.description}">
                  ${props.footerContent}
                </div>
              ` : ""}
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
      ` : ""}
      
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

// forms/contact-form-pro/index.ts
var contactFormProComponent = {
  // Basic Information
  id: "nx-forms-contact-form-pro",
  label: "Contact Form Pro",
  category: "forms",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"/>
    <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>
  </svg>`,
  description: "Advanced contact forms with multiple field types and features",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive advanced contact form component with extensive customization options. Features multiple layouts including single-column, two-column, multi-step wizard, accordion sections, and tabs. Supports various field types including text, email, phone, textarea, select, radio, checkbox, file upload, date, time, number, URL, and range inputs. Includes form validation, conditional fields, draft saving, file upload, GDPR compliance, and success states. Perfect for complex contact forms, surveys, application forms, and data collection.",
    keywords: [
      // Primary keywords
      "contact-form",
      "advanced-form",
      "multi-step-form",
      "form-wizard",
      "contact",
      "forms",
      "form-builder",
      "contact-form-pro",
      "professional-form",
      "complex-form",
      // Feature keywords
      "multi-step",
      "wizard-form",
      "step-by-step",
      "progressive-form",
      "conditional-fields",
      "dynamic-form",
      "smart-form",
      "interactive-form",
      "adaptive-form",
      "responsive-form",
      // Field type keywords
      "text-input",
      "email-input",
      "phone-input",
      "textarea",
      "select-dropdown",
      "radio-buttons",
      "checkboxes",
      "file-upload",
      "date-picker",
      "time-picker",
      "number-input",
      "url-input",
      "range-slider",
      "multiple-choice",
      "form-fields",
      // Layout keywords
      "single-column-form",
      "two-column-form",
      "multi-column-form",
      "accordion-form",
      "tabbed-form",
      "sectioned-form",
      "card-form",
      "minimal-form",
      "sidebar-form",
      // Validation keywords
      "form-validation",
      "real-time-validation",
      "field-validation",
      "custom-validation",
      "error-handling",
      "validation-messages",
      "required-fields",
      "pattern-matching",
      // Feature keywords
      "draft-saving",
      "auto-save",
      "progress-tracking",
      "form-progress",
      "step-navigation",
      "conditional-logic",
      "dependent-fields",
      "file-upload",
      "drag-drop-upload",
      // Submission keywords
      "ajax-submission",
      "form-submission",
      "email-notifications",
      "webhook-integration",
      "auto-responder",
      "success-message",
      "form-processing",
      "data-collection",
      // Compliance keywords
      "gdpr-compliant",
      "privacy-policy",
      "data-consent",
      "terms-conditions",
      "accessibility",
      "wcag-compliant",
      "keyboard-navigation",
      "screen-reader",
      // Use case keywords
      "contact-us",
      "inquiry-form",
      "application-form",
      "registration-form",
      "survey-form",
      "feedback-form",
      "support-form",
      "quote-request",
      // Business keywords
      "lead-generation",
      "customer-contact",
      "business-form",
      "professional-contact",
      "enterprise-form",
      "corporate-contact",
      "client-intake",
      "consultation-form"
    ],
    useCases: [
      "contact-form",
      "inquiry-form",
      "application-form",
      "registration-form",
      "survey-form",
      "feedback-form",
      "support-form",
      "quote-request",
      "consultation-form",
      "lead-generation",
      "data-collection"
    ],
    styles: [
      "modern",
      "minimal",
      "bordered",
      "filled",
      "floating",
      "rounded",
      "shadowed",
      "glassmorphic"
    ],
    variants: [
      "single-column",
      "two-column",
      "multi-step",
      "accordion",
      "tabs",
      "card",
      "minimal",
      "sidebar"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [
      "nx-forms-newsletter-signup",
      "nx-sections-cta"
    ],
    intents: [
      "Add contact form",
      "Create inquiry form",
      "Add application form",
      "Create multi-step form",
      "Add form wizard",
      "Create registration form",
      "Add feedback form",
      "Create survey form",
      "Add support form",
      "Create consultation form",
      "Add quote request form",
      "Create lead generation form"
    ],
    industries: [
      "business",
      "professional-services",
      "healthcare",
      "education",
      "legal",
      "real-estate",
      "consulting",
      "finance",
      "technology",
      "agency"
    ]
  },
  // Template & Rendering
  template: contactFormProTemplate,
  // Default Props
  defaultProps: {
    fields: [
      {
        type: "text",
        name: "name",
        label: "Full Name",
        placeholder: "Enter your full name",
        required: true,
        width: "half",
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
        </svg>`
      },
      {
        type: "email",
        name: "email",
        label: "Email Address",
        placeholder: "Enter your email address",
        required: true,
        width: "half",
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
        </svg>`
      },
      {
        type: "phone",
        name: "phone",
        label: "Phone Number",
        placeholder: "Enter your phone number",
        required: false,
        width: "half",
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
        </svg>`
      },
      {
        type: "select",
        name: "subject",
        label: "Subject",
        placeholder: "Select a subject",
        required: true,
        width: "half",
        options: [
          { value: "general", label: "General Inquiry" },
          { value: "support", label: "Technical Support" },
          { value: "sales", label: "Sales Question" },
          { value: "partnership", label: "Partnership Opportunity" },
          { value: "other", label: "Other" }
        ]
      },
      {
        type: "textarea",
        name: "message",
        label: "Message",
        placeholder: "Please describe your inquiry in detail...",
        required: true,
        width: "full",
        showCharCount: true,
        validation: {
          minLength: 10,
          maxLength: 1e3
        },
        description: "Please provide as much detail as possible to help us assist you better."
      }
    ],
    layout: "two-column",
    style: "modern",
    size: "md",
    title: "Get in Touch",
    subtitle: "Contact Us",
    description: "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
    submitText: "Send Message",
    loadingText: "Sending...",
    resetText: "Reset Form",
    autoFocus: true,
    enableAnimations: true,
    validation: {
      realtime: true,
      showErrors: true,
      showRequired: true,
      requiredIndicator: "*"
    },
    submission: {
      method: "POST",
      ajax: true
    },
    successConfig: {
      message: "Thank you for your message! We'll get back to you within 24 hours.",
      icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
      </svg>`,
      autoHide: 5e3,
      showFormAgain: true
    },
    privacyText: "Privacy Policy",
    padding: "lg",
    maxWidth: "lg"
  },
  // Variants Configuration
  variants: contactFormProVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: true,
    animations: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss", "javascript"],
  responsive: true,
  requiredProps: [],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "Professional Contact Form",
      subtitle: "Get in Touch",
      description: "Complete the form below and our team will get back to you within 24 hours. All fields marked with an asterisk (*) are required.",
      fields: [
        {
          type: "text",
          name: "firstName",
          label: "First Name",
          placeholder: "Enter your first name",
          required: true,
          width: "half",
          autoComplete: "given-name"
        },
        {
          type: "text",
          name: "lastName",
          label: "Last Name",
          placeholder: "Enter your last name",
          required: true,
          width: "half",
          autoComplete: "family-name"
        },
        {
          type: "email",
          name: "email",
          label: "Email Address",
          placeholder: "your@company.com",
          required: true,
          width: "half",
          autoComplete: "email"
        },
        {
          type: "phone",
          name: "phone",
          label: "Phone Number",
          placeholder: "+1 (555) 123-4567",
          required: false,
          width: "half",
          autoComplete: "tel"
        },
        {
          type: "text",
          name: "company",
          label: "Company",
          placeholder: "Enter your company name",
          required: false,
          width: "half",
          autoComplete: "organization"
        },
        {
          type: "select",
          name: "businessSize",
          label: "Company Size",
          placeholder: "Select company size",
          required: false,
          width: "half",
          options: [
            { value: "1-10", label: "1-10 employees" },
            { value: "11-50", label: "11-50 employees" },
            { value: "51-200", label: "51-200 employees" },
            { value: "201-1000", label: "201-1000 employees" },
            { value: "1000+", label: "1000+ employees" }
          ]
        },
        {
          type: "select",
          name: "inquiryType",
          label: "Inquiry Type",
          placeholder: "Select inquiry type",
          required: true,
          width: "half",
          options: [
            { value: "sales", label: "Sales Inquiry" },
            { value: "support", label: "Technical Support" },
            { value: "partnership", label: "Partnership" },
            { value: "demo", label: "Request Demo" },
            { value: "other", label: "Other" }
          ]
        },
        {
          type: "range",
          name: "budget",
          label: "Budget Range",
          width: "half",
          validation: {
            min: 1e3,
            max: 1e5
          },
          defaultValue: "10000",
          conditional: {
            field: "inquiryType",
            operator: "equals",
            value: "sales"
          }
        },
        {
          type: "textarea",
          name: "message",
          label: "Message",
          placeholder: "Please provide details about your inquiry...",
          required: true,
          width: "full",
          showCharCount: true,
          validation: {
            minLength: 20,
            maxLength: 2e3
          },
          description: "The more details you provide, the better we can assist you."
        },
        {
          type: "checkbox",
          name: "newsletter",
          label: "Subscribe to our newsletter for updates and insights",
          required: false,
          width: "full"
        },
        {
          type: "file",
          name: "attachments",
          label: "Attachments (Optional)",
          width: "full",
          validation: {
            fileTypes: [".pdf", ".doc", ".docx", ".txt", ".jpg", ".png"],
            maxFileSize: 5
          },
          description: "Upload any relevant documents (PDF, DOC, images). Max 5MB per file.",
          attributes: {
            multiple: "true"
          }
        }
      ],
      layout: "two-column",
      style: "shadowed",
      size: "lg",
      submitText: "Send Inquiry",
      loadingText: "Processing...",
      resetText: "Clear Form",
      enableFileUploads: true,
      validation: {
        realtime: true,
        showErrors: true,
        showRequired: true,
        requiredIndicator: "*"
      },
      submission: {
        ajax: true,
        onSubmit: "handleContactSubmit",
        onSuccess: "trackContactSubmission"
      },
      successConfig: {
        message: "Thank you for your inquiry! We've received your message and will respond within 1 business day.",
        buttons: [
          {
            label: "View Our Services",
            action: "navigateToServices",
            style: "primary"
          },
          {
            label: "Schedule a Call",
            action: "openCalendar",
            style: "secondary"
          }
        ],
        showFormAgain: true
      },
      notifications: {
        email: {
          to: ["contact@company.com"],
          subject: "New Contact Form Submission",
          replyTo: "noreply@company.com"
        },
        autoResponder: {
          enabled: true,
          subject: "Thank you for contacting us"
        }
      },
      gdpr: {
        enabled: true,
        consentText: "I consent to the processing of my personal data for the purpose of this inquiry and agree to the privacy policy.",
        required: true
      },
      privacyText: "Privacy Policy",
      privacyUrl: "/privacy",
      termsText: "Terms of Service",
      termsUrl: "/terms",
      enableAnimations: true,
      enableDraftSave: true,
      autoSaveDrafts: true,
      autoSaveInterval: 3e4,
      keyboardShortcuts: true,
      padding: "xl",
      maxWidth: "xl"
    },
    containerClasses: "",
    description: "Advanced contact form with multi-step wizard, file uploads, conditional fields, and comprehensive validation"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["contact", "forms", "multi-step", "validation", "professional", "advanced", "wizard"]
};
var contact_form_pro_default = contactFormProComponent;

// forms/contact/variants.ts
var layoutVariants2 = {
  standard: {
    container: "py-16 px-4 sm:px-6 lg:px-8",
    layout: "grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto",
    form: "space-y-6",
    info: "space-y-8",
    map: "w-full h-64 rounded-xl overflow-hidden"
  },
  split: {
    container: "py-16 px-4 sm:px-6 lg:px-8",
    layout: "grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto",
    form: "lg:col-span-3 space-y-6",
    info: "lg:col-span-2 space-y-6",
    map: "w-full h-48 rounded-lg overflow-hidden"
  },
  centered: {
    container: "py-16 px-4 sm:px-6 lg:px-8 text-center",
    layout: "max-w-2xl mx-auto space-y-12",
    form: "space-y-6",
    info: "grid grid-cols-1 md:grid-cols-3 gap-6",
    map: "w-full h-64 rounded-xl overflow-hidden mx-auto"
  },
  sidebar: {
    container: "py-16 px-4 sm:px-6 lg:px-8",
    layout: "flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto",
    form: "flex-1 space-y-6",
    info: "lg:w-80 space-y-6 lg:order-first",
    map: "w-full h-48 rounded-lg overflow-hidden"
  },
  cards: {
    container: "py-16 px-4 sm:px-6 lg:px-8",
    layout: "max-w-6xl mx-auto space-y-12",
    form: "bg-background border rounded-2xl p-8 shadow-lg space-y-6",
    info: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
    map: "w-full h-64 rounded-xl overflow-hidden"
  },
  minimal: {
    container: "py-12 px-4 sm:px-6 lg:px-8",
    layout: "max-w-xl mx-auto space-y-8",
    form: "space-y-4",
    info: "text-center space-y-4",
    map: "hidden"
  },
  detailed: {
    container: "py-20 px-4 sm:px-6 lg:px-8",
    layout: "max-w-7xl mx-auto space-y-16",
    form: "max-w-2xl mx-auto space-y-6",
    info: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",
    map: "w-full h-96 rounded-2xl overflow-hidden"
  },
  team: {
    container: "py-16 px-4 sm:px-6 lg:px-8",
    layout: "max-w-6xl mx-auto space-y-12",
    form: "max-w-2xl mx-auto space-y-6",
    info: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
    map: "w-full h-64 rounded-xl overflow-hidden"
  },
  locations: {
    container: "py-16 px-4 sm:px-6 lg:px-8",
    layout: "max-w-7xl mx-auto space-y-12",
    form: "max-w-xl mx-auto space-y-6",
    info: "grid grid-cols-1 lg:grid-cols-2 gap-12",
    map: "w-full h-80 rounded-2xl overflow-hidden"
  },
  embedded: {
    container: "p-6",
    layout: "space-y-6",
    form: "space-y-4",
    info: "space-y-4",
    map: "w-full h-48 rounded-lg overflow-hidden"
  }
};
var styleVariants2 = {
  modern: {
    container: "bg-background",
    form: "bg-card rounded-xl border border-border p-6 shadow-sm",
    field: "w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors",
    button: "w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 px-6 rounded-lg font-medium transition-colors",
    contactMethod: "flex items-center space-x-4 p-4 bg-card rounded-lg border border-border hover:shadow-md transition-all group",
    location: "bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow",
    team: "bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-shadow group"
  },
  classic: {
    container: "bg-slate-50",
    form: "bg-white rounded-lg border border-slate-200 p-8 shadow-sm",
    field: "w-full px-3 py-2 border border-slate-300 rounded bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
    button: "w-full bg-blue-600 text-white hover:bg-blue-700 py-2 px-4 rounded font-semibold transition-colors",
    contactMethod: "flex items-center space-x-3 p-3 bg-white rounded border border-slate-200 hover:border-blue-300 transition-colors",
    location: "bg-white rounded-lg border border-slate-200 p-6 shadow-sm",
    team: "bg-white rounded-lg border border-slate-200 p-6 text-center shadow-sm"
  },
  minimal: {
    container: "bg-background",
    form: "space-y-4",
    field: "w-full px-0 py-3 border-0 border-b-2 border-border bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors",
    button: "w-full text-primary hover:text-primary/80 py-3 font-medium transition-colors border-b-2 border-primary",
    contactMethod: "flex items-center space-x-3 py-3 border-b border-border hover:border-primary transition-colors",
    location: "p-4 border-b border-border",
    team: "text-center py-6 border-b border-border"
  },
  corporate: {
    container: "bg-slate-100",
    form: "bg-white rounded-lg border-2 border-slate-300 p-8 shadow-lg",
    field: "w-full px-4 py-3 border border-slate-400 rounded bg-white text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-700 focus:border-slate-700",
    button: "w-full bg-slate-800 text-white hover:bg-slate-700 py-3 px-6 rounded font-bold uppercase tracking-wider transition-colors",
    contactMethod: "flex items-center space-x-4 p-4 bg-white rounded border-2 border-slate-300 hover:border-slate-600 transition-colors",
    location: "bg-white rounded-lg border-2 border-slate-300 p-6 shadow-lg",
    team: "bg-white rounded-lg border-2 border-slate-300 p-6 text-center shadow-lg"
  },
  creative: {
    container: "bg-gradient-to-br from-purple-50 via-white to-blue-50",
    form: "bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-white/50 p-8 shadow-xl",
    field: "w-full px-4 py-3 border-2 border-purple-200 rounded-xl bg-white/90 text-gray-800 placeholder:text-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500",
    button: "w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 py-3 px-6 rounded-xl font-bold transition-all transform hover:scale-105",
    contactMethod: "flex items-center space-x-4 p-4 bg-white/70 backdrop-blur-sm rounded-xl border border-white/50 hover:bg-white/90 transition-all",
    location: "bg-white/80 backdrop-blur-sm rounded-2xl border border-white/50 p-6 shadow-xl",
    team: "bg-white/80 backdrop-blur-sm rounded-2xl border border-white/50 p-6 text-center shadow-xl"
  },
  tech: {
    container: "bg-black text-green-400",
    form: "bg-gray-900 rounded border border-green-400 p-6 font-mono",
    field: "w-full px-3 py-2 border border-green-400 rounded bg-black text-green-400 placeholder:text-green-600 focus:outline-none focus:ring-1 focus:ring-green-400 font-mono",
    button: "w-full bg-green-400 text-black hover:bg-green-300 py-2 px-4 rounded font-mono font-bold transition-colors",
    contactMethod: "flex items-center space-x-3 p-3 bg-gray-900 rounded border border-green-400 hover:bg-gray-800 transition-colors font-mono",
    location: "bg-gray-900 rounded border border-green-400 p-4 font-mono",
    team: "bg-gray-900 rounded border border-green-400 p-4 text-center font-mono"
  },
  elegant: {
    container: "bg-gray-50",
    form: "bg-white rounded-2xl border border-gray-200 p-10 shadow-sm",
    field: "w-full px-4 py-4 border border-gray-300 rounded-lg bg-white text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-600 focus:border-gray-600 transition-all",
    button: "w-full text-gray-800 hover:text-gray-600 py-4 font-light border-2 border-gray-800 hover:border-gray-600 rounded-lg transition-all",
    contactMethod: "flex items-center space-x-4 p-5 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all",
    location: "bg-white rounded-2xl border border-gray-200 p-8 shadow-sm",
    team: "bg-white rounded-2xl border border-gray-200 p-8 text-center shadow-sm"
  },
  friendly: {
    container: "bg-orange-50",
    form: "bg-white rounded-2xl border-2 border-orange-200 p-8 shadow-lg",
    field: "w-full px-4 py-3 border-2 border-orange-200 rounded-xl bg-white text-gray-800 placeholder:text-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400",
    button: "w-full bg-orange-500 text-white hover:bg-orange-600 py-3 px-6 rounded-xl font-semibold transition-colors",
    contactMethod: "flex items-center space-x-4 p-4 bg-white rounded-xl border-2 border-orange-200 hover:border-orange-400 hover:bg-orange-50 transition-all",
    location: "bg-white rounded-2xl border-2 border-orange-200 p-6 shadow-lg hover:shadow-xl transition-shadow",
    team: "bg-white rounded-2xl border-2 border-orange-200 p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
  }
};
var themeVariants = {
  light: {
    container: "bg-white text-gray-900",
    background: "bg-white",
    text: "text-gray-900",
    accent: "text-blue-600",
    border: "border-gray-200",
    form: "bg-white"
  },
  dark: {
    container: "bg-gray-900 text-white",
    background: "bg-gray-900",
    text: "text-white",
    accent: "text-blue-400",
    border: "border-gray-700",
    form: "bg-gray-800"
  },
  primary: {
    container: "bg-primary/5 text-foreground",
    background: "bg-primary/5",
    text: "text-foreground",
    accent: "text-primary",
    border: "border-primary/20",
    form: "bg-background"
  },
  neutral: {
    container: "bg-gray-100 text-gray-800",
    background: "bg-gray-100",
    text: "text-gray-800",
    accent: "text-gray-600",
    border: "border-gray-300",
    form: "bg-white"
  },
  gradient: {
    container: "bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900",
    background: "bg-gradient-to-br from-blue-50 via-white to-purple-50",
    text: "text-gray-900",
    accent: "text-purple-600",
    border: "border-purple-200",
    form: "bg-white/80 backdrop-blur-sm"
  },
  branded: {
    container: "bg-background text-foreground",
    background: "bg-background",
    text: "text-foreground",
    accent: "text-primary",
    border: "border-border",
    form: "bg-card"
  },
  professional: {
    container: "bg-slate-900 text-slate-100",
    background: "bg-slate-900",
    text: "text-slate-100",
    accent: "text-slate-300",
    border: "border-slate-700",
    form: "bg-slate-800"
  },
  warm: {
    container: "bg-amber-50 text-amber-900",
    background: "bg-amber-50",
    text: "text-amber-900",
    accent: "text-amber-700",
    border: "border-amber-200",
    form: "bg-white"
  }
};
var spacingVariants = {
  tight: {
    section: "py-8",
    form: "space-y-4",
    field: "py-2",
    gap: "gap-4"
  },
  normal: {
    section: "py-16",
    form: "space-y-6",
    field: "py-3",
    gap: "gap-6"
  },
  relaxed: {
    section: "py-20",
    form: "space-y-8",
    field: "py-4",
    gap: "gap-8"
  },
  loose: {
    section: "py-24",
    form: "space-y-10",
    field: "py-5",
    gap: "gap-10"
  }
};
var fieldWidths = {
  full: "col-span-full",
  half: "col-span-full sm:col-span-6",
  third: "col-span-full sm:col-span-4",
  quarter: "col-span-full sm:col-span-3"
};
var contactMethodIcons = {
  phone: "phone",
  email: "mail",
  chat: "message-circle",
  form: "file-text",
  address: "map-pin",
  social: "share-2",
  whatsapp: "message-circle",
  telegram: "send",
  skype: "video"
};
var fieldTypeConfigs = {
  text: {
    input: "text",
    pattern: "",
    autocomplete: "name"
  },
  email: {
    input: "email",
    pattern: "[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$",
    autocomplete: "email"
  },
  tel: {
    input: "tel",
    pattern: "[0-9+\\-\\s\\(\\)]+",
    autocomplete: "tel"
  },
  textarea: {
    input: "textarea",
    rows: 4,
    autocomplete: "off"
  },
  select: {
    input: "select",
    autocomplete: "off"
  },
  checkbox: {
    input: "checkbox",
    autocomplete: "off"
  },
  radio: {
    input: "radio",
    autocomplete: "off"
  },
  file: {
    input: "file",
    autocomplete: "off"
  },
  date: {
    input: "date",
    autocomplete: "bday"
  },
  number: {
    input: "number",
    autocomplete: "off"
  }
};
var availabilityIndicators = {
  available: "w-2 h-2 bg-green-500 rounded-full",
  busy: "w-2 h-2 bg-yellow-500 rounded-full",
  unavailable: "w-2 h-2 bg-red-500 rounded-full",
  unknown: "w-2 h-2 bg-gray-400 rounded-full"
};
var responseTimeBadges = {
  instant: "bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs",
  fast: "bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs",
  normal: "bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs",
  slow: "bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs"
};
var contactVariants = {
  layout: layoutVariants2,
  style: styleVariants2,
  theme: themeVariants,
  spacing: spacingVariants
};

// forms/contact/template.ts
function generateIcon(iconName, className = "w-5 h-5") {
  const icons = {
    "phone": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`,
    "mail": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 7.89a1 1 0 001.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    "map-pin": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
    "message-circle": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>`,
    "clock": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    "users": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m9 5.197v1M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
    "building": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
    "send": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>`,
    "video": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>`,
    "file-text": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`,
    "share-2": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"/></svg>`,
    "external-link": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`,
    "star": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>`,
    "check": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`,
    "x": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    "upload": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>`,
    "calendar": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
    "chevron-down": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>`,
    "info": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
  };
  return icons[iconName] || icons["info"];
}
function generateFormField(field, style) {
  const styleConfig = styleVariants2[style];
  const fieldConfig = fieldTypeConfigs[field.type];
  const widthClass = fieldWidths[field.width || "full"];
  let fieldHTML = "";
  switch (field.type) {
    case "textarea":
      fieldHTML = `
        <textarea 
          id="${field.id}"
          name="${field.name}"
          placeholder="${field.placeholder || ""}"
          class="${styleConfig.field}"
          ${field.required ? "required" : ""}
          ${field.minLength ? `minlength="${field.minLength}"` : ""}
          ${field.maxLength ? `maxlength="${field.maxLength}"` : ""}
          rows="${fieldConfig.rows || 4}"
          autocomplete="${fieldConfig.autocomplete}"></textarea>
      `;
      break;
    case "select":
      fieldHTML = `
        <select 
          id="${field.id}"
          name="${field.name}"
          class="${styleConfig.field}"
          ${field.required ? "required" : ""}>
          <option value="">${field.placeholder || `Select ${field.label}`}</option>
          ${field.options?.map((option) => `
            <option value="${option.value}" ${option.disabled ? "disabled" : ""}>
              ${option.label}
            </option>
          `).join("") || ""}
        </select>
      `;
      break;
    case "checkbox":
      fieldHTML = `
        <div class="flex items-center space-x-2">
          <input 
            type="checkbox"
            id="${field.id}"
            name="${field.name}"
            value="${field.defaultValue || "true"}"
            class="w-4 h-4 text-primary border-input rounded focus:ring-primary"
            ${field.required ? "required" : ""}>
          <label for="${field.id}" class="text-sm text-foreground">
            ${field.label}
          </label>
        </div>
      `;
      break;
    case "radio":
      fieldHTML = `
        <div class="space-y-2">
          ${field.options?.map((option) => `
            <div class="flex items-center space-x-2">
              <input 
                type="radio"
                id="${field.id}-${option.value}"
                name="${field.name}"
                value="${option.value}"
                class="w-4 h-4 text-primary border-input focus:ring-primary"
                ${option.disabled ? "disabled" : ""}
                ${field.required ? "required" : ""}>
              <label for="${field.id}-${option.value}" class="text-sm text-foreground">
                ${option.label}
              </label>
            </div>
          `).join("") || ""}
        </div>
      `;
      break;
    case "file":
      fieldHTML = `
        <div class="relative">
          <input 
            type="file"
            id="${field.id}"
            name="${field.name}"
            class="hidden"
            ${field.required ? "required" : ""}>
          <label for="${field.id}" class="${styleConfig.field} cursor-pointer flex items-center justify-center space-x-2">
            ${generateIcon("upload", "w-5 h-5")}
            <span>${field.placeholder || "Choose file"}</span>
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
          placeholder="${field.placeholder || ""}"
          class="${styleConfig.field}"
          ${field.required ? "required" : ""}
          ${field.pattern ? `pattern="${field.pattern}"` : ""}
          ${field.minLength ? `minlength="${field.minLength}"` : ""}
          ${field.maxLength ? `maxlength="${field.maxLength}"` : ""}
          autocomplete="${fieldConfig.autocomplete || "off"}">
      `;
  }
  return `
    <div class="${widthClass} ${field.className || ""}">
      ${field.type !== "checkbox" && field.type !== "radio" ? `
        <label for="${field.id}" class="block text-sm font-medium text-foreground mb-2">
          ${field.icon ? generateIcon(field.icon, "w-4 h-4 inline mr-2") : ""}
          ${field.label}
          ${field.required ? '<span class="text-red-500 ml-1">*</span>' : ""}
        </label>
      ` : ""}
      ${fieldHTML}
      ${field.description ? `
        <p class="mt-1 text-xs text-muted-foreground">${field.description}</p>
      ` : ""}
    </div>
  `;
}
function generateContactForm(form, style) {
  if (!form?.enabled || !form.fields) return "";
  const styleConfig = styleVariants2[style];
  return `
    <div class="${styleConfig.form}">
      ${form.title ? `<h3 class="text-xl font-semibold text-foreground mb-2">${form.title}</h3>` : ""}
      ${form.description ? `<p class="text-muted-foreground mb-6">${form.description}</p>` : ""}
      
      <form action="${form.action || "/contact"}" 
            method="${form.method || "POST"}" 
            ${form.enctype ? `enctype="${form.enctype}"` : ""}
            class="space-y-6">
        
        <!-- Honeypot field for spam protection -->
        ${form.honeypot ? `
          <input type="text" name="website" class="hidden" tabindex="-1" autocomplete="off">
        ` : ""}
        
        <!-- Form fields grid -->
        <div class="grid grid-cols-12 gap-4">
          ${form.fields.map((field) => generateFormField(field, style)).join("")}
        </div>
        
        <!-- CAPTCHA -->
        ${form.captcha?.enabled ? `
          <div class="captcha-container" data-provider="${form.captcha.provider}" data-sitekey="${form.captcha.siteKey}">
            <!-- CAPTCHA will be rendered here -->
          </div>
        ` : ""}
        
        <!-- Submit button -->
        <button type="submit" class="${styleConfig.button}">
          ${form.submitText || "Send Message"}
        </button>
        
        <!-- Success/Error messages -->
        <div id="form-messages" class="hidden">
          <div id="success-message" class="hidden p-4 bg-green-50 border border-green-200 rounded-lg">
            <div class="flex items-center space-x-2">
              ${generateIcon("check", "w-5 h-5 text-green-600")}
              <span class="text-green-800">${form.successMessage || "Thank you! Your message has been sent."}</span>
            </div>
          </div>
          <div id="error-message" class="hidden p-4 bg-red-50 border border-red-200 rounded-lg">
            <div class="flex items-center space-x-2">
              ${generateIcon("x", "w-5 h-5 text-red-600")}
              <span class="text-red-800">${form.errorMessage || "Sorry, there was an error sending your message. Please try again."}</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  `;
}
function generateContactMethod(method, style) {
  const styleConfig = styleVariants2[style];
  const iconName = contactMethodIcons[method.type] || method.icon || "info";
  let responseTimeBadge = "";
  if (method.responseTime) {
    const badgeType = method.responseTime.includes("instant") ? "instant" : method.responseTime.includes("minute") ? "fast" : method.responseTime.includes("hour") ? "normal" : "slow";
    responseTimeBadge = `<span class="${responseTimeBadges[badgeType]}">${method.responseTime}</span>`;
  }
  let availabilityDot = "";
  if (method.available !== void 0) {
    const status = method.available ? "available" : "unavailable";
    availabilityDot = `<div class="${availabilityIndicators[status]}"></div>`;
  }
  const content = `
    <div class="flex items-center space-x-3">
      <div class="flex-shrink-0 p-3 bg-primary/10 rounded-lg">
        ${generateIcon(iconName, "w-6 h-6 text-primary")}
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
        ${method.description ? `<p class="text-muted-foreground text-xs mt-1">${method.description}</p>` : ""}
        ${method.hours ? `
          <div class="flex items-center space-x-1 mt-1">
            ${generateIcon("clock", "w-3 h-3 text-muted-foreground")}
            <span class="text-xs text-muted-foreground">${method.hours}</span>
          </div>
        ` : ""}
      </div>
    </div>
  `;
  if (method.href) {
    return `
      <a href="${method.href}" class="${styleConfig.contactMethod}" ${method.type === "email" ? "" : 'target="_blank" rel="noopener noreferrer"'}>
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
function generateOfficeLocation(location, style) {
  const styleConfig = styleVariants2[style];
  return `
    <div class="${styleConfig.location} ${location.featured ? "ring-2 ring-primary" : ""}">
      ${location.image ? `
        <img src="${location.image}" alt="${location.name}" class="w-full h-48 object-cover rounded-t-xl">
      ` : ""}
      
      <div class="space-y-4">
        <div>
          <div class="flex items-center justify-between">
            <h3 class="font-semibold text-foreground">${location.name}</h3>
            ${location.type ? `
              <span class="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full capitalize">
                ${location.type}
              </span>
            ` : ""}
          </div>
          ${location.description ? `<p class="text-sm text-muted-foreground mt-1">${location.description}</p>` : ""}
        </div>
        
        <!-- Address -->
        <div class="flex items-start space-x-2">
          ${generateIcon("map-pin", "w-4 h-4 text-muted-foreground mt-0.5")}
          <div class="text-sm text-muted-foreground">
            <div>${location.address.street}</div>
            <div>${location.address.city}${location.address.state ? `, ${location.address.state}` : ""} ${location.address.zip || ""}</div>
            <div>${location.address.country}</div>
          </div>
        </div>
        
        <!-- Contact -->
        ${location.contact.phone || location.contact.email ? `
          <div class="space-y-2">
            ${location.contact.phone ? `
              <div class="flex items-center space-x-2">
                ${generateIcon("phone", "w-4 h-4 text-muted-foreground")}
                <a href="tel:${location.contact.phone}" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ${location.contact.phone}
                </a>
              </div>
            ` : ""}
            ${location.contact.email ? `
              <div class="flex items-center space-x-2">
                ${generateIcon("mail", "w-4 h-4 text-muted-foreground")}
                <a href="mailto:${location.contact.email}" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ${location.contact.email}
                </a>
              </div>
            ` : ""}
          </div>
        ` : ""}
        
        <!-- Hours -->
        <div class="space-y-1">
          <div class="flex items-center space-x-2">
            ${generateIcon("clock", "w-4 h-4 text-muted-foreground")}
            <span class="text-sm font-medium text-foreground">Hours</span>
          </div>
          <div class="text-sm text-muted-foreground ml-6">
            ${location.hours.weekdays ? `<div>Mon-Fri: ${location.hours.weekdays}</div>` : ""}
            ${location.hours.saturday ? `<div>Saturday: ${location.hours.saturday}</div>` : ""}
            ${location.hours.sunday ? `<div>Sunday: ${location.hours.sunday}</div>` : ""}
            ${location.hours.timezone ? `<div class="text-xs mt-1">${location.hours.timezone}</div>` : ""}
            ${location.hours.notes ? `<div class="text-xs mt-1 italic">${location.hours.notes}</div>` : ""}
          </div>
        </div>
        
        <!-- Services -->
        ${location.services && location.services.length > 0 ? `
          <div>
            <span class="text-sm font-medium text-foreground">Services:</span>
            <div class="flex flex-wrap gap-1 mt-1">
              ${location.services.map((service) => `
                <span class="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                  ${service}
                </span>
              `).join("")}
            </div>
          </div>
        ` : ""}
        
        <!-- Directions link -->
        ${location.directionsUrl ? `
          <a href="${location.directionsUrl}" 
             target="_blank" 
             rel="noopener noreferrer"
             class="inline-flex items-center space-x-1 text-sm text-primary hover:text-primary/80 transition-colors">
            <span>Get Directions</span>
            ${generateIcon("external-link", "w-3 h-3")}
          </a>
        ` : ""}
      </div>
    </div>
  `;
}
function generateTeamContact(member, style) {
  const styleConfig = styleVariants2[style];
  return `
    <div class="${styleConfig.team}">
      ${member.photo ? `
        <img src="${member.photo}" alt="${member.name}" class="w-20 h-20 rounded-full mx-auto mb-4 object-cover">
      ` : `
        <div class="w-20 h-20 rounded-full mx-auto mb-4 bg-primary/10 flex items-center justify-center">
          ${generateIcon("users", "w-8 h-8 text-primary")}
        </div>
      `}
      
      <div class="space-y-3">
        <div>
          <h3 class="font-semibold text-foreground">${member.name}</h3>
          <p class="text-sm text-primary">${member.title}</p>
          ${member.department ? `<p class="text-xs text-muted-foreground">${member.department}</p>` : ""}
        </div>
        
        ${member.bio ? `<p class="text-sm text-muted-foreground">${member.bio}</p>` : ""}
        
        <!-- Contact methods -->
        <div class="space-y-2">
          ${member.contact.email ? `
            <a href="mailto:${member.contact.email}" class="flex items-center justify-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              ${generateIcon("mail", "w-4 h-4")}
              <span>${member.contact.email}</span>
            </a>
          ` : ""}
          ${member.contact.phone ? `
            <a href="tel:${member.contact.phone}" class="flex items-center justify-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              ${generateIcon("phone", "w-4 h-4")}
              <span>${member.contact.phone}${member.contact.extension ? ` ext. ${member.contact.extension}` : ""}</span>
            </a>
          ` : ""}
        </div>
        
        <!-- Expertise -->
        ${member.expertise && member.expertise.length > 0 ? `
          <div>
            <p class="text-xs text-muted-foreground mb-1">Expertise:</p>
            <div class="flex flex-wrap gap-1 justify-center">
              ${member.expertise.map((skill) => `
                <span class="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                  ${skill}
                </span>
              `).join("")}
            </div>
          </div>
        ` : ""}
        
        <!-- Languages -->
        ${member.languages && member.languages.length > 0 ? `
          <div>
            <p class="text-xs text-muted-foreground">Languages: ${member.languages.join(", ")}</p>
          </div>
        ` : ""}
        
        <!-- Availability -->
        ${member.availability ? `
          <div class="flex items-center justify-center space-x-1">
            ${generateIcon("clock", "w-3 h-3 text-muted-foreground")}
            <span class="text-xs text-muted-foreground">${member.availability}</span>
          </div>
        ` : ""}
        
        <!-- Social links -->
        ${member.social && member.social.length > 0 ? `
          <div class="flex justify-center space-x-2">
            ${member.social.map((link) => `
              <a href="${link.url}" target="_blank" rel="noopener noreferrer" 
                 class="text-muted-foreground hover:text-primary transition-colors">
                ${generateIcon("share-2", "w-4 h-4")}
              </a>
            `).join("")}
          </div>
        ` : ""}
      </div>
    </div>
  `;
}
function generateMap(map, locations = []) {
  if (!map?.enabled) return "";
  const mapCenter = map.center || (locations.length > 0 && locations[0].address.coordinates ? locations[0].address.coordinates : { lat: 40.7128, lng: -74.006 });
  return `
    <div class="${map.className || ""}">
      <div id="contact-map" 
           class="${map.height ? `h-${map.height}` : "h-64"} w-full rounded-xl overflow-hidden bg-muted"
           data-provider="${map.provider || "openstreetmap"}"
           data-center-lat="${mapCenter.lat}"
           data-center-lng="${mapCenter.lng}"
           data-zoom="${map.zoom || 12}"
           data-api-key="${map.apiKey || ""}"
           data-style="${map.style || ""}"
           data-show-markers="${map.showMarkers !== false}"
           data-marker-icon="${map.markerIcon || ""}"
           data-enable-directions="${map.enableDirections || false}">
        
        <!-- Fallback content -->
        <div class="flex items-center justify-center h-full">
          <div class="text-center">
            ${generateIcon("map-pin", "w-12 h-12 text-muted-foreground mx-auto mb-2")}
            <p class="text-muted-foreground">Interactive map will load here</p>
            ${locations.length > 0 ? `
              <a href="https://maps.google.com/maps?q=${encodeURIComponent(locations[0].address.street + ", " + locations[0].address.city)}" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 class="text-primary hover:text-primary/80 text-sm mt-2 inline-block">
                View on Google Maps
              </a>
            ` : ""}
          </div>
        </div>
        
        <!-- Hidden location data for map initialization -->
        ${locations.map((location, index) => `
          <div class="hidden" 
               data-location-id="${location.id}"
               data-location-name="${location.name}"
               data-location-lat="${location.address.coordinates?.lat || ""}"
               data-location-lng="${location.address.coordinates?.lng || ""}"
               data-location-address="${location.address.street}, ${location.address.city}">
          </div>
        `).join("")}
      </div>
    </div>
  `;
}
function contactTemplate(props) {
  const {
    title,
    subtitle,
    description,
    form,
    contactMethods = [],
    locations = [],
    team = [],
    map,
    variant = "standard",
    style = "modern",
    theme = "light",
    showHours = true,
    showResponseTimes = true,
    showSocialLinks = true,
    maxWidth = "xl",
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
    containerClassName = "",
    formClassName = "",
    contactMethodClassName = "",
    locationClassName = "",
    teamClassName = "",
    mapClassName = "",
    seo,
    sectionId = "contact",
    ariaLabel,
    ariaDescribedBy
  } = props;
  const layoutConfig = layoutVariants2[variant];
  const styleConfig = styleVariants2[style];
  const themeConfig = themeVariants[theme];
  spacing ? spacingVariants[spacing.section || "normal"] : spacingVariants.normal;
  let containerClasses = `${layoutConfig.container} ${themeConfig.container} ${styleConfig.container}`;
  if (animated) containerClasses += " transition-all duration-300";
  return `
    <section class="${containerClasses} ${containerClassName}" 
             ${sectionId ? `id="${sectionId}"` : ""}
             ${ariaLabel ? `aria-label="${ariaLabel}"` : ""}
             ${ariaDescribedBy ? `aria-describedby="${ariaDescribedBy}"` : ""}
             ${seo?.contactSchema ? 'itemscope itemtype="https://schema.org/ContactPage"' : ""}>
      
      <div class="max-w-${maxWidth} mx-auto">
        
        <!-- Header -->
        ${title || subtitle || description ? `
          <div class="text-center mb-12">
            ${title ? `<h2 class="text-3xl font-bold text-foreground mb-4" ${seo?.contactSchema ? 'itemprop="name"' : ""}>${title}</h2>` : ""}
            ${subtitle ? `<p class="text-xl text-muted-foreground mb-4">${subtitle}</p>` : ""}
            ${description ? `<p class="text-muted-foreground max-w-2xl mx-auto" ${seo?.contactSchema ? 'itemprop="description"' : ""}>${description}</p>` : ""}
          </div>
        ` : ""}
        
        <!-- Emergency Contact -->
        ${emergencyContact?.enabled ? `
          <div class="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div class="flex items-center space-x-3">
              ${generateIcon("phone", "w-5 h-5 text-red-600")}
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
        ` : ""}
        
        <!-- Main Content Layout -->
        <div class="${layoutConfig.layout}">
          
          <!-- Contact Form -->
          ${form?.enabled ? `
            <div class="${layoutConfig.form} ${formClassName}">
              ${generateContactForm(form, style)}
            </div>
          ` : ""}
          
          <!-- Contact Information -->
          <div class="${layoutConfig.info}">
            
            <!-- Contact Methods -->
            ${contactMethods.length > 0 ? `
              <div class="space-y-4 ${contactMethodClassName}">
                <h3 class="text-lg font-semibold text-foreground mb-4">Get in Touch</h3>
                ${contactMethods.map((method) => generateContactMethod(method, style)).join("")}
              </div>
            ` : ""}
            
            <!-- Live Chat -->
            ${liveChat?.enabled ? `
              <div class="${styleConfig.contactMethod}">
                <div class="flex items-center space-x-3">
                  <div class="flex-shrink-0 p-3 bg-primary/10 rounded-lg">
                    ${generateIcon("message-circle", "w-6 h-6 text-primary")}
                  </div>
                  <div class="flex-1">
                    <div class="flex items-center space-x-2">
                      <h3 class="font-medium text-foreground">Live Chat</h3>
                      <div class="${availabilityIndicators[liveChat.available ? "available" : "unavailable"]}"></div>
                      ${liveChat.responseTime ? `<span class="${responseTimeBadges.instant}">${liveChat.responseTime}</span>` : ""}
                    </div>
                    <p class="text-muted-foreground text-sm mt-1">
                      ${liveChat.available ? "Chat with our support team now" : "Chat currently unavailable"}
                    </p>
                  </div>
                </div>
              </div>
            ` : ""}
            
            <!-- Support Options -->
            <div class="space-y-3">
              ${faqLink?.enabled ? `
                <a href="${faqLink.href}" class="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors">
                  ${generateIcon("info", "w-4 h-4")}
                  <span>${faqLink.text}</span>
                </a>
              ` : ""}
              
              ${supportTickets?.enabled ? `
                <a href="${supportTickets.href}" class="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors">
                  ${generateIcon("file-text", "w-4 h-4")}
                  <span>${supportTickets.text}</span>
                </a>
                ${supportTickets.description ? `<p class="text-xs text-muted-foreground ml-6">${supportTickets.description}</p>` : ""}
              ` : ""}
            </div>
            
          </div>
          
        </div>
        
        <!-- Office Locations -->
        ${locations.length > 0 ? `
          <div class="mt-16">
            <h3 class="text-2xl font-bold text-foreground mb-8 text-center">Our Locations</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${locationClassName}">
              ${locations.map((location) => generateOfficeLocation(location, style)).join("")}
            </div>
          </div>
        ` : ""}
        
        <!-- Team Contacts -->
        ${team.length > 0 ? `
          <div class="mt-16">
            <h3 class="text-2xl font-bold text-foreground mb-8 text-center">Meet Our Team</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${teamClassName}">
              ${team.map((member) => generateTeamContact(member, style)).join("")}
            </div>
          </div>
        ` : ""}
        
        <!-- Map -->
        ${map?.enabled ? `
          <div class="mt-16 ${mapClassName}">
            <h3 class="text-2xl font-bold text-foreground mb-8 text-center">Find Us</h3>
            ${generateMap(map, locations)}
          </div>
        ` : ""}
        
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
    ` : ""}
    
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
    ` : ""}
  `;
}

// forms/contact/index.ts
var contactComponent = {
  // Basic Information
  id: "nx-forms-contact",
  label: "Contact Forms",
  category: "forms",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
    <path d="m9 14 2 2 4-4"/>
  </svg>`,
  description: "Professional contact sections with forms, contact methods, office locations, team contacts, and map integration",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive contact component designed for modern websites and applications. Features multiple layout variants (standard, split, centered, sidebar, cards, minimal, detailed, team, locations, embedded), extensive form field types, contact method cards, office location displays, team contact cards, map integration, and advanced responsive design. Perfect for business websites, service companies, professional portfolios, and any site requiring customer communication.",
    keywords: [
      // Primary keywords
      "contact",
      "contact-form",
      "contact-us",
      "get-in-touch",
      "contact-page",
      "contact-section",
      // Form keywords
      "contact-form",
      "inquiry-form",
      "feedback-form",
      "lead-form",
      "customer-form",
      "form-fields",
      "form-validation",
      "form-submission",
      "contact-fields",
      // Contact method keywords
      "contact-methods",
      "contact-info",
      "contact-details",
      "phone-contact",
      "email-contact",
      "chat-contact",
      "social-contact",
      "contact-options",
      "contact-channels",
      // Location keywords
      "office-locations",
      "business-address",
      "contact-address",
      "office-info",
      "location-cards",
      "multiple-locations",
      "branch-offices",
      "headquarters",
      // Team keywords
      "team-contacts",
      "team-members",
      "staff-contacts",
      "contact-team",
      "team-cards",
      "employee-contacts",
      "department-contacts",
      "team-info",
      // Map keywords
      "contact-map",
      "location-map",
      "office-map",
      "directions",
      "map-integration",
      "google-maps",
      "interactive-map",
      "map-embed",
      // Business keywords
      "business-contact",
      "company-contact",
      "corporate-contact",
      "professional-contact",
      "customer-service",
      "support-contact",
      "sales-contact",
      "inquiry-contact",
      // Features keywords
      "contact-hours",
      "business-hours",
      "availability",
      "response-time",
      "contact-availability",
      "office-hours",
      "contact-schedule",
      "working-hours",
      // Communication keywords
      "communication",
      "customer-communication",
      "business-communication",
      "contact-communication",
      "reach-out",
      "get-in-touch",
      "connect",
      "contact-options",
      // Lead generation keywords
      "lead-generation",
      "lead-capture",
      "customer-inquiry",
      "business-inquiry",
      "quote-request",
      "consultation-request",
      "contact-request",
      "inquiry-form",
      // Support keywords
      "customer-support",
      "help-contact",
      "support-form",
      "assistance",
      "customer-service",
      "help-desk",
      "support-request",
      "help-form",
      // Style keywords
      "modern-contact",
      "classic-contact",
      "minimal-contact",
      "corporate-contact",
      "creative-contact",
      "tech-contact",
      "elegant-contact",
      "friendly-contact",
      // Layout keywords
      "contact-layout",
      "contact-design",
      "contact-structure",
      "contact-grid",
      "split-contact",
      "sidebar-contact",
      "centered-contact",
      "card-contact",
      // Responsive keywords
      "responsive-contact",
      "mobile-contact",
      "desktop-contact",
      "tablet-contact",
      "adaptive-contact",
      "mobile-first",
      "responsive-form",
      "mobile-form",
      // Accessibility keywords
      "accessible-contact",
      "screen-reader",
      "keyboard-navigation",
      "aria-contact",
      "inclusive-contact",
      "wcag-compliant",
      "a11y-contact",
      "semantic-contact",
      // SEO keywords
      "seo-contact",
      "structured-data",
      "contact-schema",
      "local-business",
      "contact-seo",
      "search-optimized",
      "findable-contact",
      "indexed-contact",
      // Analytics keywords
      "contact-analytics",
      "form-tracking",
      "conversion-tracking",
      "contact-metrics",
      "form-analytics",
      "submission-tracking",
      "contact-conversion",
      "lead-tracking"
    ],
    useCases: [
      "contact-page",
      "contact-form",
      "get-in-touch",
      "business-contact",
      "customer-inquiry",
      "lead-generation",
      "support-contact",
      "office-contact",
      "team-contact",
      "location-contact",
      "service-inquiry",
      "consultation-request"
    ],
    styles: [
      "modern",
      "classic",
      "minimal",
      "corporate",
      "creative",
      "tech",
      "elegant",
      "friendly",
      "professional",
      "approachable"
    ],
    variants: [
      // Layout variants
      "standard",
      "split",
      "centered",
      "sidebar",
      "cards",
      "minimal",
      "detailed",
      "team",
      "locations",
      "embedded",
      // Style variants
      "modern",
      "classic",
      "minimal",
      "corporate",
      "creative",
      "tech",
      "elegant",
      "friendly",
      // Theme variants
      "light",
      "dark",
      "primary",
      "neutral",
      "gradient",
      "branded",
      "professional",
      "warm",
      // Feature variants
      "with-form",
      "with-map",
      "with-team",
      "with-locations",
      "with-hours",
      "with-social",
      "form-only",
      "info-only"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [
      "nx-forms-newsletter",
      "nx-navigation-footer",
      "nx-sections-team"
    ],
    intents: [
      "Add contact form",
      "Create contact page",
      "Add contact section",
      "Create get in touch",
      "Add business contact",
      "Create customer inquiry",
      "Add contact us",
      "Create contact form",
      "Add inquiry form",
      "Create lead form",
      "Add feedback form",
      "Create support form",
      "Add contact methods",
      "Create contact info",
      "Add office locations",
      "Create location cards",
      "Add team contacts",
      "Create team info",
      "Add contact map",
      "Create location map",
      "Add business hours",
      "Create availability info",
      "Add contact details",
      "Create contact information",
      "Add phone contact",
      "Create email contact",
      "Add chat contact",
      "Create social contact",
      "Add office contact",
      "Create headquarters info",
      "Add branch offices",
      "Create multiple locations",
      "Add contact address",
      "Create business address",
      "Add contact communication",
      "Create customer service",
      "Add help contact",
      "Create support contact",
      "Add sales contact",
      "Create consultation form",
      "Add quote request",
      "Create contact request",
      "Add modern contact",
      "Create contemporary contact",
      "Add minimal contact",
      "Create clean contact",
      "Add corporate contact",
      "Create professional contact",
      "Add creative contact",
      "Create unique contact",
      "Add tech contact",
      "Create technology contact",
      "Add elegant contact",
      "Create sophisticated contact",
      "Add friendly contact",
      "Create approachable contact",
      "Add responsive contact",
      "Create mobile contact",
      "Add adaptive contact",
      "Create flexible contact"
    ],
    industries: [
      "business",
      "corporate",
      "professional-services",
      "consulting",
      "healthcare",
      "legal",
      "finance",
      "real-estate",
      "education",
      "technology",
      "saas",
      "startup",
      "agency",
      "nonprofit",
      "government",
      "hospitality",
      "retail",
      "ecommerce",
      "restaurant"
    ],
    contentTypes: [
      "contact-form",
      "contact-information",
      "office-locations",
      "team-contacts",
      "business-hours",
      "contact-methods",
      "customer-service",
      "support-info",
      "inquiry-form",
      "lead-form",
      "consultation-form",
      "feedback-form"
    ]
  },
  // Template & Rendering
  template: contactTemplate,
  // Default Props - User-friendly defaults
  defaultProps: {
    title: "Get in Touch",
    subtitle: "Contact Us",
    description: "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
    form: {
      enabled: true,
      title: "Send us a message",
      description: "Fill out the form below and we'll get back to you within 24 hours.",
      fields: [
        {
          id: "name",
          type: "text",
          label: "Full Name",
          name: "name",
          placeholder: "Enter your full name",
          required: true,
          width: "half",
          icon: "user"
        },
        {
          id: "email",
          type: "email",
          label: "Email Address",
          name: "email",
          placeholder: "Enter your email address",
          required: true,
          width: "half",
          icon: "mail"
        },
        {
          id: "phone",
          type: "tel",
          label: "Phone Number",
          name: "phone",
          placeholder: "Enter your phone number",
          required: false,
          width: "half",
          icon: "phone"
        },
        {
          id: "company",
          type: "text",
          label: "Company",
          name: "company",
          placeholder: "Enter your company name",
          required: false,
          width: "half",
          icon: "building"
        },
        {
          id: "subject",
          type: "select",
          label: "Subject",
          name: "subject",
          placeholder: "Select a subject",
          required: true,
          width: "full",
          options: [
            { value: "general", label: "General Inquiry" },
            { value: "support", label: "Technical Support" },
            { value: "sales", label: "Sales Question" },
            { value: "partnership", label: "Partnership" },
            { value: "feedback", label: "Feedback" },
            { value: "other", label: "Other" }
          ]
        },
        {
          id: "message",
          type: "textarea",
          label: "Message",
          name: "message",
          placeholder: "Tell us more about your inquiry...",
          required: true,
          width: "full",
          icon: "message-square"
        }
      ],
      submitText: "Send Message",
      action: "/contact",
      method: "POST",
      successMessage: "Thank you for your message! We'll get back to you soon.",
      errorMessage: "Sorry, there was an error sending your message. Please try again.",
      honeypot: true,
      captcha: {
        enabled: false,
        provider: "recaptcha"
      }
    },
    contactMethods: [
      {
        id: "email",
        type: "email",
        label: "Email Us",
        value: "hello@yourcompany.com",
        description: "Send us an email anytime",
        icon: "mail",
        href: "mailto:hello@yourcompany.com",
        hours: "24/7",
        responseTime: "Within 2 hours",
        primary: true,
        available: true
      },
      {
        id: "phone",
        type: "phone",
        label: "Call Us",
        value: "+1 (555) 123-4567",
        description: "Speak with our team",
        icon: "phone",
        href: "tel:+15551234567",
        hours: "Mon-Fri 9AM-6PM PST",
        responseTime: "Immediate",
        primary: true,
        available: true
      },
      {
        id: "chat",
        type: "chat",
        label: "Live Chat",
        value: "Chat with us",
        description: "Get instant help",
        icon: "message-circle",
        href: "#chat",
        hours: "Mon-Fri 9AM-6PM PST",
        responseTime: "Instant",
        primary: false,
        available: true
      },
      {
        id: "whatsapp",
        type: "whatsapp",
        label: "WhatsApp",
        value: "+1 (555) 123-4567",
        description: "Message us on WhatsApp",
        icon: "message-circle",
        href: "https://wa.me/15551234567",
        hours: "24/7",
        responseTime: "Within 1 hour",
        primary: false,
        available: true
      }
    ],
    locations: [
      {
        id: "headquarters",
        name: "Headquarters",
        type: "headquarters",
        address: {
          street: "123 Business Street",
          city: "San Francisco",
          state: "CA",
          zip: "94107",
          country: "United States",
          coordinates: {
            lat: 37.7749,
            lng: -122.4194
          }
        },
        contact: {
          phone: "+1 (555) 123-4567",
          email: "sf@yourcompany.com"
        },
        hours: {
          weekdays: "9:00 AM - 6:00 PM",
          saturday: "10:00 AM - 4:00 PM",
          sunday: "Closed",
          timezone: "Pacific Time",
          notes: "Extended hours during product launches"
        },
        description: "Our main office and headquarters",
        services: ["Sales", "Support", "Development"],
        featured: true,
        directionsUrl: "https://maps.google.com/directions"
      }
    ],
    team: [
      {
        id: "sales-manager",
        name: "Sarah Johnson",
        title: "Sales Manager",
        department: "Sales",
        contact: {
          email: "sarah@yourcompany.com",
          phone: "+1 (555) 123-4567",
          extension: "101"
        },
        bio: "Sarah helps businesses find the right solutions for their needs.",
        expertise: ["Sales", "Customer Success", "Product Consulting"],
        languages: ["English", "Spanish"],
        availability: "Mon-Fri 9AM-6PM PST",
        preferredContact: "email"
      },
      {
        id: "support-lead",
        name: "Mike Chen",
        title: "Support Team Lead",
        department: "Support",
        contact: {
          email: "mike@yourcompany.com",
          phone: "+1 (555) 123-4567",
          extension: "102"
        },
        bio: "Mike leads our technical support team and helps solve complex issues.",
        expertise: ["Technical Support", "Troubleshooting", "Product Training"],
        languages: ["English", "Mandarin"],
        availability: "Mon-Fri 8AM-5PM PST",
        preferredContact: "phone"
      }
    ],
    map: {
      enabled: true,
      provider: "google",
      center: {
        lat: 37.7749,
        lng: -122.4194
      },
      zoom: 15,
      showMarkers: true,
      enableDirections: true,
      height: "400px"
    },
    variant: "standard",
    style: "modern",
    theme: "light",
    showHours: true,
    showResponseTimes: true,
    showSocialLinks: false,
    maxWidth: "xl",
    centered: false,
    animated: true,
    enableHover: true,
    spacing: {
      section: "normal",
      form: "normal"
    },
    responsive: {
      mobile: {
        variant: "standard",
        hideMap: false,
        stackLayout: true,
        compactForm: true
      },
      tablet: {
        columns: 2,
        formWidth: "60%"
      }
    },
    analytics: {
      trackFormSubmit: true,
      trackContactClick: true,
      trackMapInteraction: true,
      trackTeamContact: true
    },
    seo: {
      structuredData: true,
      contactSchema: true,
      organizationSchema: true
    },
    sectionId: "contact"
  },
  // Variants Configuration
  variants: contactVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    form: true,
    contactMethods: true,
    locations: true,
    team: true,
    map: true,
    responsive: true,
    animations: true,
    accessibility: true,
    analytics: true,
    seo: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss", "lucide-icons", "forms", "maps", "responsive-design"],
  responsive: true,
  requiredProps: [],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "Get in Touch",
      subtitle: "Contact Nexite",
      description: "Ready to build something amazing? We'd love to hear about your project and help you create the perfect website with our AI-powered platform.",
      form: {
        enabled: true,
        title: "Start Your Project",
        description: "Tell us about your vision and we'll help you bring it to life with Nexite's powerful AI website builder.",
        fields: [
          {
            id: "name",
            type: "text",
            label: "Full Name",
            name: "name",
            placeholder: "Enter your full name",
            required: true,
            width: "half",
            icon: "user"
          },
          {
            id: "email",
            type: "email",
            label: "Email Address",
            name: "email",
            placeholder: "Enter your business email",
            required: true,
            width: "half",
            icon: "mail"
          },
          {
            id: "company",
            type: "text",
            label: "Company",
            name: "company",
            placeholder: "Enter your company name",
            required: false,
            width: "half",
            icon: "building"
          },
          {
            id: "phone",
            type: "tel",
            label: "Phone Number",
            name: "phone",
            placeholder: "Enter your phone number",
            required: false,
            width: "half",
            icon: "phone"
          },
          {
            id: "project_type",
            type: "select",
            label: "Project Type",
            name: "project_type",
            placeholder: "Select your project type",
            required: true,
            width: "full",
            options: [
              { value: "business", label: "Business Website" },
              { value: "ecommerce", label: "E-commerce Store" },
              { value: "portfolio", label: "Portfolio Site" },
              { value: "blog", label: "Blog/Content Site" },
              { value: "saas", label: "SaaS Platform" },
              { value: "landing", label: "Landing Page" },
              { value: "other", label: "Other" }
            ]
          },
          {
            id: "budget",
            type: "select",
            label: "Budget Range",
            name: "budget",
            placeholder: "Select your budget range",
            required: false,
            width: "full",
            options: [
              { value: "under-5k", label: "Under $5,000" },
              { value: "5k-15k", label: "$5,000 - $15,000" },
              { value: "15k-50k", label: "$15,000 - $50,000" },
              { value: "50k-plus", label: "$50,000+" },
              { value: "discuss", label: "Let's discuss" }
            ]
          },
          {
            id: "timeline",
            type: "select",
            label: "Timeline",
            name: "timeline",
            placeholder: "When do you need this completed?",
            required: false,
            width: "full",
            options: [
              { value: "asap", label: "ASAP" },
              { value: "1-month", label: "Within 1 month" },
              { value: "2-3-months", label: "2-3 months" },
              { value: "3-6-months", label: "3-6 months" },
              { value: "flexible", label: "Flexible timeline" }
            ]
          },
          {
            id: "message",
            type: "textarea",
            label: "Project Details",
            name: "message",
            placeholder: "Tell us more about your project, goals, and any specific requirements...",
            required: true,
            width: "full",
            icon: "message-square"
          }
        ],
        submitText: "Start My Project",
        action: "/contact",
        method: "POST",
        successMessage: "Thank you! We'll review your project details and get back to you within 24 hours.",
        errorMessage: "Sorry, there was an error sending your message. Please try again or contact us directly.",
        honeypot: true,
        captcha: {
          enabled: false,
          provider: "recaptcha"
        }
      },
      contactMethods: [
        {
          id: "email",
          type: "email",
          label: "Email Us",
          value: "hello@nexite.com",
          description: "Get a detailed response within 2 hours",
          icon: "mail",
          href: "mailto:hello@nexite.com",
          hours: "24/7",
          responseTime: "Within 2 hours",
          primary: true,
          available: true
        },
        {
          id: "sales",
          type: "phone",
          label: "Sales Team",
          value: "+1 (555) 123-4567",
          description: "Speak with our sales specialists",
          icon: "phone",
          href: "tel:+15551234567",
          hours: "Mon-Fri 9AM-7PM PST",
          responseTime: "Immediate",
          primary: true,
          available: true
        },
        {
          id: "chat",
          type: "chat",
          label: "Live Chat",
          value: "Chat with AI assistant",
          description: "Get instant answers to common questions",
          icon: "message-circle",
          href: "#chat",
          hours: "24/7",
          responseTime: "Instant",
          primary: false,
          available: true
        },
        {
          id: "discord",
          type: "social",
          label: "Discord Community",
          value: "Join our community",
          description: "Connect with other Nexite users",
          icon: "message-circle",
          href: "https://discord.gg/nexite",
          hours: "24/7",
          responseTime: "Community support",
          primary: false,
          available: true
        }
      ],
      locations: [
        {
          id: "sf-headquarters",
          name: "San Francisco HQ",
          type: "headquarters",
          address: {
            street: "123 Innovation Drive",
            city: "San Francisco",
            state: "CA",
            zip: "94107",
            country: "United States",
            coordinates: {
              lat: 37.7749,
              lng: -122.4194
            }
          },
          contact: {
            phone: "+1 (555) 123-4567",
            email: "sf@nexite.com"
          },
          hours: {
            weekdays: "9:00 AM - 6:00 PM",
            saturday: "10:00 AM - 4:00 PM",
            sunday: "Closed",
            timezone: "Pacific Time",
            notes: "Book a visit to see our AI in action"
          },
          description: "Our main headquarters where the magic happens",
          services: ["Product Demo", "Sales Consultation", "Technical Support", "Partnership Meetings"],
          featured: true,
          directionsUrl: "https://maps.google.com/directions"
        },
        {
          id: "ny-office",
          name: "New York Office",
          type: "branch",
          address: {
            street: "456 Tech Avenue",
            city: "New York",
            state: "NY",
            zip: "10001",
            country: "United States",
            coordinates: {
              lat: 40.7589,
              lng: -73.9851
            }
          },
          contact: {
            phone: "+1 (555) 987-6543",
            email: "ny@nexite.com"
          },
          hours: {
            weekdays: "9:00 AM - 6:00 PM",
            saturday: "Closed",
            sunday: "Closed",
            timezone: "Eastern Time",
            notes: "Appointment required for meetings"
          },
          description: "East Coast operations and client services",
          services: ["Client Meetings", "Sales Support", "Training Sessions"],
          featured: false,
          directionsUrl: "https://maps.google.com/directions"
        }
      ],
      team: [
        {
          id: "sales-director",
          name: "Sarah Martinez",
          title: "Sales Director",
          department: "Sales",
          contact: {
            email: "sarah@nexite.com",
            phone: "+1 (555) 123-4567",
            extension: "101"
          },
          bio: "Sarah helps businesses discover how Nexite can transform their web presence.",
          expertise: ["Enterprise Sales", "Digital Strategy", "AI Solutions", "Team Training"],
          languages: ["English", "Spanish", "Portuguese"],
          availability: "Mon-Fri 9AM-7PM PST",
          preferredContact: "email"
        },
        {
          id: "solution-architect",
          name: "David Kim",
          title: "Solution Architect",
          department: "Technical",
          contact: {
            email: "david@nexite.com",
            phone: "+1 (555) 123-4567",
            extension: "102"
          },
          bio: "David designs custom solutions and helps integrate Nexite into complex workflows.",
          expertise: ["Technical Architecture", "API Integration", "Custom Development", "System Design"],
          languages: ["English", "Korean", "Japanese"],
          availability: "Mon-Fri 8AM-6PM PST",
          preferredContact: "phone"
        },
        {
          id: "customer-success",
          name: "Emily Chen",
          title: "Customer Success Manager",
          department: "Customer Success",
          contact: {
            email: "emily@nexite.com",
            phone: "+1 (555) 123-4567",
            extension: "103"
          },
          bio: "Emily ensures our customers achieve their goals and maximize their ROI with Nexite.",
          expertise: ["Customer Success", "Training", "Best Practices", "Performance Optimization"],
          languages: ["English", "Mandarin"],
          availability: "Mon-Fri 7AM-5PM PST",
          preferredContact: "email"
        }
      ],
      map: {
        enabled: true,
        provider: "google",
        center: {
          lat: 37.7749,
          lng: -122.4194
        },
        zoom: 14,
        showMarkers: true,
        enableDirections: true,
        height: "400px"
      },
      emergencyContact: {
        enabled: true,
        phone: "+1 (555) 911-HELP",
        label: "Emergency Support",
        description: "For critical system issues affecting production",
        hours: "24/7"
      },
      faqLink: {
        enabled: true,
        text: "Frequently Asked Questions",
        href: "/faq"
      },
      supportTickets: {
        enabled: true,
        text: "Submit Support Ticket",
        href: "/support/new-ticket",
        description: "For technical issues and detailed support requests"
      },
      liveChat: {
        enabled: true,
        provider: "nexite-ai",
        available: true,
        responseTime: "Instant"
      },
      variant: "standard",
      style: "modern",
      theme: "light",
      showHours: true,
      showResponseTimes: true,
      showSocialLinks: true,
      maxWidth: "xl",
      centered: false,
      animated: true,
      enableHover: true,
      spacing: {
        section: "normal",
        form: "normal"
      },
      responsive: {
        mobile: {
          variant: "standard",
          hideMap: false,
          stackLayout: true,
          compactForm: true
        },
        tablet: {
          columns: 2,
          formWidth: "60%"
        }
      },
      analytics: {
        trackFormSubmit: true,
        trackContactClick: true,
        trackMapInteraction: true,
        trackTeamContact: true
      },
      seo: {
        structuredData: true,
        contactSchema: true,
        organizationSchema: true
      }
    },
    containerClasses: "min-h-screen bg-background flex flex-col",
    description: "Professional contact section with forms, contact methods, team information, and office locations"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["contact", "form", "contact-us", "inquiry", "business", "team", "locations", "professional"]
};
var contact_default = contactComponent;

// forms/newsletter-signup/variants.ts
var layoutVariants3 = {
  inline: {
    container: "flex items-center gap-4",
    form: "flex items-center gap-3 flex-1",
    fieldsContainer: "flex items-center gap-3 flex-1",
    field: "flex-1",
    button: "shrink-0",
    content: "flex items-center gap-6",
    text: "shrink-0"
  },
  stacked: {
    container: "space-y-6",
    form: "space-y-4",
    fieldsContainer: "space-y-4",
    field: "w-full",
    button: "w-full",
    content: "text-center space-y-4",
    text: ""
  },
  card: {
    container: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8",
    form: "space-y-6",
    fieldsContainer: "space-y-4",
    field: "w-full",
    button: "w-full",
    content: "text-center space-y-6",
    text: ""
  },
  modal: {
    container: "fixed inset-0 z-50 flex items-center justify-center bg-black/50",
    form: "bg-white dark:bg-gray-800 rounded-2xl p-8 m-4 max-w-md w-full space-y-6",
    fieldsContainer: "space-y-4",
    field: "w-full",
    button: "w-full",
    content: "text-center space-y-6",
    text: ""
  },
  sidebar: {
    container: "bg-gray-50 dark:bg-gray-900 p-6 rounded-xl",
    form: "space-y-4",
    fieldsContainer: "space-y-3",
    field: "w-full",
    button: "w-full",
    content: "space-y-4",
    text: ""
  },
  footer: {
    container: "bg-gray-900 text-white p-6",
    form: "flex flex-col sm:flex-row gap-4 items-center",
    fieldsContainer: "flex-1 flex flex-col sm:flex-row gap-3",
    field: "flex-1",
    button: "shrink-0",
    content: "space-y-4 sm:space-y-0 sm:flex sm:items-center sm:justify-between",
    text: ""
  },
  popup: {
    container: "fixed bottom-4 right-4 bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-6 max-w-sm",
    form: "space-y-4",
    fieldsContainer: "space-y-3",
    field: "w-full",
    button: "w-full",
    content: "space-y-4",
    text: ""
  },
  embedded: {
    container: "bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6",
    form: "space-y-4",
    fieldsContainer: "space-y-3",
    field: "w-full",
    button: "w-full",
    content: "text-center space-y-4",
    text: ""
  }
};
var styleVariants3 = {
  modern: {
    container: "",
    field: "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all",
    label: "text-gray-700 dark:text-gray-300 font-medium mb-2 block",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-lg text-gray-600 dark:text-gray-400",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1",
    success: "text-green-600 dark:text-green-400",
    privacy: "text-xs text-gray-500 dark:text-gray-500"
  },
  minimal: {
    container: "",
    field: "bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-600 px-0 py-3 focus:outline-none focus:border-gray-900 dark:focus:border-white transition-colors",
    label: "text-gray-600 dark:text-gray-400 text-sm font-medium mb-1 block",
    button: "bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium px-8 py-3 transition-colors hover:bg-gray-800 dark:hover:bg-gray-100",
    title: "text-3xl font-light text-gray-900 dark:text-white",
    subtitle: "text-gray-600 dark:text-gray-400 font-light",
    description: "text-gray-500 dark:text-gray-500",
    error: "text-red-500 text-sm mt-1",
    success: "text-green-500",
    privacy: "text-xs text-gray-400"
  },
  bordered: {
    container: "border-2 border-gray-200 dark:border-gray-700 rounded-xl p-6",
    field: "border-2 border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400 transition-colors bg-white dark:bg-gray-800",
    label: "text-gray-700 dark:text-gray-300 font-semibold mb-2 block",
    button: "border-2 border-blue-600 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg transition-all",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-gray-600 dark:text-gray-400 font-medium",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1 font-medium",
    success: "text-green-600 dark:text-green-400 font-medium",
    privacy: "text-xs text-gray-500 dark:text-gray-500 font-medium"
  },
  filled: {
    container: "bg-gray-100 dark:bg-gray-800 rounded-2xl p-8",
    field: "bg-white dark:bg-gray-700 rounded-lg px-4 py-3 border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm",
    label: "text-gray-700 dark:text-gray-300 font-medium mb-2 block",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-md hover:shadow-lg",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-gray-600 dark:text-gray-400",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1",
    success: "text-green-600 dark:text-green-400",
    privacy: "text-xs text-gray-500 dark:text-gray-500"
  },
  floating: {
    container: "",
    field: "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 peer",
    label: "absolute top-2 left-4 text-xs text-gray-500 dark:text-gray-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-500",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-gray-600 dark:text-gray-400",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1",
    success: "text-green-600 dark:text-green-400",
    privacy: "text-xs text-gray-500 dark:text-gray-500"
  },
  rounded: {
    container: "",
    field: "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all",
    label: "text-gray-700 dark:text-gray-300 font-medium mb-2 block",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-colors",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-gray-600 dark:text-gray-400",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1",
    success: "text-green-600 dark:text-green-400",
    privacy: "text-xs text-gray-500 dark:text-gray-500"
  },
  gradient: {
    container: "bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl p-8",
    field: "bg-white/10 backdrop-blur border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all",
    label: "text-white/90 font-medium mb-2 block",
    button: "bg-white text-blue-600 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-colors",
    title: "text-2xl font-bold text-white",
    subtitle: "text-white/80",
    description: "text-white/70",
    error: "text-red-200 text-sm mt-1",
    success: "text-green-200",
    privacy: "text-xs text-white/60"
  },
  glassmorphic: {
    container: "backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20 p-8",
    field: "backdrop-blur bg-white/20 dark:bg-gray-800/20 border border-white/30 dark:border-gray-700/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all",
    label: "text-gray-700 dark:text-gray-300 font-medium mb-2 block",
    button: "backdrop-blur bg-blue-600/80 hover:bg-blue-700/80 text-white font-semibold px-6 py-3 rounded-lg transition-colors",
    title: "text-2xl font-bold text-gray-900 dark:text-white",
    subtitle: "text-gray-700 dark:text-gray-300",
    description: "text-gray-600 dark:text-gray-400",
    error: "text-red-600 dark:text-red-400 text-sm mt-1",
    success: "text-green-600 dark:text-green-400",
    privacy: "text-xs text-gray-600 dark:text-gray-400"
  }
};
var sizeVariants2 = {
  sm: {
    container: "max-w-sm",
    field: "text-sm py-2 px-3",
    button: "text-sm py-2 px-4",
    title: "text-lg",
    subtitle: "text-sm",
    description: "text-sm",
    spacing: "space-y-3"
  },
  md: {
    container: "max-w-md",
    field: "text-base py-3 px-4",
    button: "text-base py-3 px-6",
    title: "text-xl",
    subtitle: "text-base",
    description: "text-base",
    spacing: "space-y-4"
  },
  lg: {
    container: "max-w-lg",
    field: "text-lg py-4 px-5",
    button: "text-lg py-4 px-8",
    title: "text-2xl",
    subtitle: "text-lg",
    description: "text-lg",
    spacing: "space-y-6"
  },
  xl: {
    container: "max-w-xl",
    field: "text-xl py-5 px-6",
    button: "text-xl py-5 px-10",
    title: "text-3xl",
    subtitle: "text-xl",
    description: "text-xl",
    spacing: "space-y-8"
  }
};
var fieldTypeConfig2 = {
  email: {
    type: "email",
    pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
    placeholder: "Enter your email address",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
    </svg>`
  },
  name: {
    type: "text",
    placeholder: "Enter your name",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
    </svg>`
  },
  phone: {
    type: "tel",
    placeholder: "Enter your phone number",
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
    </svg>`
  }
};
var iconPresets2 = {
  submit: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
  </svg>`,
  loading: `<svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>`,
  success: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
  </svg>`,
  error: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>`,
  close: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>`
};
var paddingPresets2 = {
  none: "",
  sm: "py-8 px-4",
  md: "py-12 px-6",
  lg: "py-16 px-8",
  xl: "py-20 px-12"
};
var maxWidthClasses2 = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  full: "max-w-full"
};
var newsletterSignupVariants = {
  layout: layoutVariants3,
  style: styleVariants3,
  size: sizeVariants2
};

// forms/newsletter-signup/template.ts
function generateField3(field, props, index) {
  const style = props.style || "modern";
  const size = props.size || "md";
  const layout = props.layout || "stacked";
  const styleConfig = styleVariants3[style];
  const sizeConfig = sizeVariants2[size];
  const layoutConfig = layoutVariants3[layout];
  const fieldConfig = fieldTypeConfig2[field.type] || { type: "text" };
  const isFloating = style === "floating";
  const fieldId = `${props.sectionId || "newsletter"}-${field.name}`;
  const labelText = field.label + (field.required && props.showRequired ? ` ${props.requiredIndicator || "*"}` : "");
  return `
    <div class="${layoutConfig.field} ${field.className || ""} ${field.width ? `w-${field.width}` : ""}"
      data-field="${field.name}">
      
      ${field.type === "checkbox" ? `
        <label class="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" 
            id="${fieldId}"
            name="${field.name}"
            ${field.required ? "required" : ""}
            ${field.defaultValue === "true" ? "checked" : ""}
            class="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 focus:ring-2">
          <span class="${styleConfig.label} ${sizeConfig.description}">${labelText}</span>
        </label>
      ` : field.type === "select" ? `
        ${!isFloating && field.label ? `
          <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle}">
            ${labelText}
          </label>
        ` : ""}
        
        <div class="relative">
          ${field.icon ? `
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              ${field.icon}
            </div>
          ` : ""}
          
          <select id="${fieldId}"
            name="${field.name}"
            ${field.required ? "required" : ""}
            class="${styleConfig.field} ${sizeConfig.field} ${field.icon ? "pl-10" : ""} ${props.fieldClassName || ""}">
            
            ${!field.required ? `<option value="">${field.placeholder || "Select an option"}</option>` : ""}
            
            ${field.options?.map((option) => `
              <option value="${option.value}" ${option.value === field.defaultValue ? "selected" : ""}>
                ${option.label}
              </option>
            `).join("") || ""}
          </select>
        </div>
      ` : `
        ${!isFloating && field.label ? `
          <label for="${fieldId}" class="${styleConfig.label} ${sizeConfig.subtitle}">
            ${labelText}
          </label>
        ` : ""}
        
        <div class="relative">
          ${field.icon ? `
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              ${field.icon}
            </div>
          ` : ""}
          
          <input type="${fieldConfig.type || field.type}"
            id="${fieldId}"
            name="${field.name}"
            placeholder="${field.placeholder || fieldConfig.placeholder || ""}"
            ${field.required ? "required" : ""}
            ${field.defaultValue ? `value="${field.defaultValue}"` : ""}
            ${field.validation?.pattern ? `pattern="${field.validation.pattern}"` : fieldConfig.pattern ? `pattern="${fieldConfig.pattern}"` : ""}
            ${field.validation?.minLength ? `minlength="${field.validation.minLength}"` : ""}
            ${field.validation?.maxLength ? `maxlength="${field.validation.maxLength}"` : ""}
            ${props.autoFocus && index === 0 ? "autofocus" : ""}
            class="${styleConfig.field} ${sizeConfig.field} ${field.icon ? "pl-10" : ""} ${props.fieldClassName || ""} peer"
            data-field-input="${field.name}">
          
          ${isFloating && field.label ? `
            <label for="${fieldId}" class="${styleConfig.label}">
              ${labelText}
            </label>
          ` : ""}
        </div>
      `}
      
      ${field.description ? `
        <p class="${styleConfig.description} ${sizeConfig.description} mt-1">
          ${field.description}
        </p>
      ` : ""}
      
      <div class="error-message ${styleConfig.error} hidden" data-error="${field.name}"></div>
    </div>
  `;
}
function generateFields(props) {
  const defaultFields = [
    {
      type: "email",
      name: "email",
      label: "Email Address",
      placeholder: "Enter your email address",
      required: true,
      icon: fieldTypeConfig2.email.icon
    }
  ];
  const fields = props.fields || defaultFields;
  const layout = props.layout || "stacked";
  const layoutConfig = layoutVariants3[layout];
  return `
    <div class="${layoutConfig.fieldsContainer}">
      ${fields.map((field, index) => generateField3(field, props, index)).join("")}
    </div>
  `;
}
function generateSubmitButton(props) {
  const style = props.style || "modern";
  const size = props.size || "md";
  const layout = props.layout || "stacked";
  const styleConfig = styleVariants3[style];
  const sizeConfig = sizeVariants2[size];
  const layoutConfig = layoutVariants3[layout];
  const submitText = props.submitText || "Subscribe";
  const loadingText = props.loadingText || "Subscribing...";
  return `
    <button type="submit" 
      class="${styleConfig.button} ${sizeConfig.button} ${layoutConfig.button} ${props.buttonClassName || ""} newsletter-submit-btn"
      data-submit-button>
      
      <span class="submit-text flex items-center justify-center gap-2">
        ${props.submitIcon ? props.submitIcon : iconPresets2.submit}
        ${submitText}
      </span>
      
      <span class="loading-text hidden flex items-center justify-center gap-2">
        ${iconPresets2.loading}
        ${loadingText}
      </span>
    </button>
  `;
}
function generateBenefits(props) {
  if (!props.showBenefits || !props.benefits?.length) return "";
  const style = props.style || "modern";
  const styleConfig = styleVariants3[style];
  return `
    <div class="benefits-list space-y-2">
      ${props.benefits.map((benefit) => `
        <div class="flex items-center gap-2 ${styleConfig.description}">
          ${iconPresets2.success}
          <span>${benefit}</span>
        </div>
      `).join("")}
    </div>
  `;
}
function generateSocialProof(props) {
  if (!props.showSocialProof) return "";
  const style = props.style || "modern";
  const styleConfig = styleVariants3[style];
  const subscriberText = props.subscriberCount ? `Join ${props.subscriberCount.toLocaleString()}+ subscribers` : props.socialProofText || "Join thousands of subscribers";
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
function generatePrivacyTerms(props) {
  if (!props.privacyText && !props.termsText && !props.gdpr?.enabled) return "";
  const style = props.style || "modern";
  const styleConfig = styleVariants3[style];
  return `
    <div class="privacy-terms text-center ${styleConfig.privacy}">
      ${props.gdpr?.enabled ? `
        <label class="flex items-center justify-center gap-2 mb-2">
          <input type="checkbox" 
            name="gdpr-consent"
            ${props.gdpr.required ? "required" : ""}
            class="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500">
          <span>${props.gdpr.consentText}</span>
        </label>
      ` : ""}
      
      <div class="flex items-center justify-center gap-4 flex-wrap">
        ${props.privacyText ? `
          <a href="${props.privacyUrl || "#"}" 
            class="hover:underline"
            target="_blank"
            rel="noopener noreferrer">
            ${props.privacyText}
          </a>
        ` : ""}
        
        ${props.termsText ? `
          <a href="${props.termsUrl || "#"}" 
            class="hover:underline"
            target="_blank"
            rel="noopener noreferrer">
            ${props.termsText}
          </a>
        ` : ""}
      </div>
    </div>
  `;
}
function generateSuccessMessage2(props) {
  if (!props.successConfig) return "";
  const style = props.style || "modern";
  const styleConfig = styleVariants3[style];
  return `
    <div class="success-message hidden text-center space-y-4" data-success-message>
      <div class="flex items-center justify-center">
        <div class="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
          ${iconPresets2.success}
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
          ${props.successConfig.buttons.map((button) => `
            <button class="${button.style === "secondary" ? "bg-gray-200 text-gray-800 hover:bg-gray-300" : styleConfig.button} px-4 py-2 rounded-lg transition-colors"
              onclick="${button.action}">
              ${button.label}
            </button>
          `).join("")}
        </div>
      ` : ""}
    </div>
  `;
}
function generateScript2(props) {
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
        ` : ""}
        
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
              const response = await fetch('${props.submission.action || "#"}', {
                method: '${props.submission.method || "POST"}',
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
                ` : ""}
                
                ${props.successConfig?.autoHide ? `
                  setTimeout(() => {
                    form.classList.remove('hidden');
                    successMessage?.classList.add('hidden');
                    form.reset();
                  }, ${props.successConfig.autoHide});
                ` : ""}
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
              ` : ""}
              
              form.submit();
            `}
          } catch (error) {
            console.error('Newsletter signup error:', error);
            
            ${props.submission?.onError ? `
              if (window.${props.submission.onError}) {
                window.${props.submission.onError}(error);
              }
            ` : ""}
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
        ` : ""}
        
        // Modal functionality
        ${props.layout === "modal" ? `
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
        ` : ""}
        
        // Popup auto-show
        ${props.layout === "popup" ? `
          setTimeout(() => {
            form.classList.add('animate-slide-up');
          }, 3000);
        ` : ""}
      })();
    </script>
  `;
}
function newsletterSignupTemplate(props) {
  const layout = props.layout || "stacked";
  const style = props.style || "modern";
  const size = props.size || "md";
  const padding = props.padding || "lg";
  const maxWidth = props.maxWidth || "md";
  const alignment = props.alignment || "center";
  const layoutConfig = layoutVariants3[layout];
  const styleConfig = styleVariants3[style];
  const sizeConfig = sizeVariants2[size];
  const paddingClass = paddingPresets2[padding];
  const maxWidthClass = maxWidthClasses2[maxWidth];
  const backgroundStyles = props.background ? {
    "color": `background-color: ${props.background.value}`,
    "gradient": `background: ${props.background.value}`,
    "pattern": `background-image: url('${props.background.value}')`,
    "image": `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`
  }[props.background.type] : "";
  const alignmentClass = {
    "left": "text-left",
    "center": "text-center",
    "right": "text-right"
  }[alignment];
  return `
    <section id="${props.sectionId || "newsletter"}" 
      class="${paddingClass} ${props.containerClassName || ""}"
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
              ${iconPresets2.error}
              <p class="mt-2">${props.error}</p>
            </div>
          </div>
        ` : `
          <div class="${layoutConfig.container} ${styleConfig.container} ${sizeConfig.container} ${props.enableAnimations ? "transition-all duration-300" : ""}">
            ${layout === "modal" ? `
              <button class="absolute top-4 right-4 text-gray-400 hover:text-gray-600" data-close-modal>
                ${iconPresets2.close}
              </button>
            ` : ""}
            
            <div class="${layoutConfig.content}">
              ${props.title || props.subtitle || props.description ? `
                <div class="${layoutConfig.text} ${sizeConfig.spacing}">
                  ${props.subtitle ? `
                    <p class="${styleConfig.subtitle} ${sizeConfig.subtitle} mb-2">
                      ${props.subtitle}
                    </p>
                  ` : ""}
                  ${props.title ? `
                    <h2 class="${styleConfig.title} ${sizeConfig.title} mb-4">
                      ${props.title}
                    </h2>
                  ` : ""}
                  ${props.description ? `
                    <p class="${styleConfig.description} ${sizeConfig.description}">
                      ${props.description}
                    </p>
                  ` : ""}
                </div>
              ` : ""}
              
              ${generateSocialProof(props)}
              ${generateBenefits(props)}
              
              <form class="${layoutConfig.form} ${props.formClassName || ""}"
                action="${props.submission?.action || "#"}"
                method="${props.submission?.method || "POST"}"
                data-newsletter-form>
                
                ${generateFields(props)}
                ${generateSubmitButton(props)}
                ${generatePrivacyTerms(props)}
              </form>
              
              ${generateSuccessMessage2(props)}
            </div>
          </div>
        `}
      </div>
    </section>
    
    ${generateScript2(props)}
    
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
      ` : ""}
      
      .error-message:not(.hidden) + input,
      .error-message:not(.hidden) + select {
        border-color: #ef4444;
        --tw-ring-color: #ef4444;
      }
      
      ${layout === "modal" ? `
        .modal-container {
          backdrop-filter: blur(4px);
        }
      ` : ""}
    </style>
  `;
}

// forms/newsletter-signup/index.ts
var newsletterSignupComponent = {
  // Basic Information
  id: "nx-forms-newsletter-signup",
  label: "Newsletter Signup",
  category: "forms",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>`,
  description: "Professional newsletter subscription forms",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive newsletter signup component for collecting email subscriptions. Features multiple layouts including inline, stacked, card, modal, and popup forms. Includes field validation, GDPR compliance, social proof, benefits listing, and success states. Perfect for building email lists, marketing campaigns, and user engagement.",
    keywords: [
      // Primary keywords
      "newsletter",
      "signup",
      "subscription",
      "email",
      "forms",
      "mailing-list",
      "email-signup",
      "subscribe",
      "newsletter-form",
      "email-form",
      // Feature keywords
      "newsletter-signup",
      "email-subscription",
      "mailing-list-signup",
      "subscribe-form",
      "newsletter-widget",
      "email-capture",
      "lead-generation",
      "email-collection",
      "subscription-form",
      "newsletter-box",
      "signup-widget",
      "email-opt-in",
      // Layout keywords
      "inline-form",
      "modal-signup",
      "popup-newsletter",
      "footer-signup",
      "sidebar-newsletter",
      "embedded-form",
      "card-signup",
      "stacked-form",
      // Style keywords
      "modern-form",
      "minimal-signup",
      "floating-labels",
      "gradient-form",
      "glassmorphic-form",
      "rounded-form",
      "bordered-signup",
      "filled-form",
      // Feature keywords
      "form-validation",
      "real-time-validation",
      "gdpr-compliant",
      "privacy-policy",
      "social-proof",
      "subscriber-count",
      "benefits-list",
      "success-message",
      // Field keywords
      "email-field",
      "name-field",
      "phone-field",
      "multi-field",
      "custom-fields",
      "required-fields",
      "field-icons",
      "field-descriptions",
      "field-validation",
      // Interaction keywords
      "ajax-submission",
      "form-submission",
      "auto-focus",
      "keyboard-shortcuts",
      "loading-states",
      "error-handling",
      "success-states",
      "form-reset",
      // Use case keywords
      "marketing-form",
      "lead-capture",
      "email-marketing",
      "growth-hacking",
      "conversion-optimization",
      "user-engagement",
      "content-marketing"
    ],
    useCases: [
      "newsletter",
      "email-signup",
      "subscription",
      "lead-generation",
      "marketing-form",
      "mailing-list",
      "content-marketing",
      "user-engagement"
    ],
    styles: [
      "modern",
      "minimal",
      "bordered",
      "filled",
      "floating",
      "rounded",
      "gradient",
      "glassmorphic"
    ],
    variants: [
      "inline",
      "stacked",
      "card",
      "modal",
      "sidebar",
      "footer",
      "popup",
      "embedded"
    ],
    difficulty: "beginner",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [
      "nx-forms-contact",
      "nx-sections-cta"
    ],
    intents: [
      "Add newsletter signup",
      "Create subscription form",
      "Add email signup",
      "Create mailing list form",
      "Add newsletter widget",
      "Create email capture",
      "Add subscription box",
      "Create signup modal",
      "Add newsletter popup",
      "Create email form",
      "Add subscribe button",
      "Create opt-in form",
      "Build email list",
      "Add GDPR-compliant form",
      "Create multi-field signup",
      "Add footer newsletter",
      "Create sidebar subscription",
      "Add email collector widget",
      "Create conversion-optimized form",
      "Add lead capture form"
    ],
    industries: [
      "marketing",
      "publishing",
      "e-commerce",
      "saas",
      "blog",
      "media",
      "education",
      "nonprofit",
      "startup",
      "agency"
    ]
  },
  // Template & Rendering
  template: newsletterSignupTemplate,
  // Default Props
  defaultProps: {
    fields: [
      {
        type: "email",
        name: "email",
        label: "Email Address",
        placeholder: "Enter your email address",
        required: true,
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
        </svg>`
      }
    ],
    layout: "stacked",
    style: "modern",
    size: "md",
    title: "Stay Updated",
    description: "Get the latest news and updates delivered to your inbox.",
    submitText: "Subscribe",
    loadingText: "Subscribing...",
    alignment: "center",
    showRequired: true,
    requiredIndicator: "*",
    autoFocus: true,
    enableAnimations: true,
    validation: {
      realtime: true,
      showErrors: true
    },
    submission: {
      method: "POST",
      ajax: true
    },
    successConfig: {
      message: "Thank you for subscribing! Check your email to confirm your subscription.",
      icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
      </svg>`,
      autoHide: 5e3
    },
    privacyText: "Privacy Policy",
    padding: "lg",
    maxWidth: "md"
  },
  // Variants Configuration
  variants: newsletterSignupVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: false,
    animations: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss", "javascript"],
  responsive: true,
  requiredProps: [],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "Join Our Newsletter",
      subtitle: "Weekly Updates",
      description: "Get weekly insights, tips, and exclusive content delivered straight to your inbox. No spam, unsubscribe at any time.",
      fields: [
        {
          type: "name",
          name: "name",
          label: "Full Name",
          placeholder: "Enter your full name",
          required: true,
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>`
        },
        {
          type: "email",
          name: "email",
          label: "Email Address",
          placeholder: "Enter your email address",
          required: true,
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
          </svg>`
        },
        {
          type: "select",
          name: "interest",
          label: "Primary Interest",
          required: false,
          options: [
            { value: "technology", label: "Technology" },
            { value: "business", label: "Business" },
            { value: "design", label: "Design" },
            { value: "marketing", label: "Marketing" }
          ]
        }
      ],
      layout: "card",
      style: "gradient",
      size: "lg",
      submitText: "Join Newsletter",
      showSocialProof: true,
      subscriberCount: 12500,
      showBenefits: true,
      benefits: [
        "Weekly industry insights and trends",
        "Exclusive content and resources",
        "Early access to new features",
        "No spam, unsubscribe anytime"
      ],
      successConfig: {
        message: "Welcome aboard! Check your email to confirm your subscription and get your welcome bonus.",
        buttons: [
          {
            label: "Browse Content",
            action: "navigateToContent",
            style: "primary"
          }
        ]
      },
      gdpr: {
        enabled: true,
        consentText: "I consent to receive marketing emails and agree to the privacy policy.",
        required: true
      },
      privacyText: "Privacy Policy",
      privacyUrl: "/privacy",
      termsText: "Terms of Service",
      termsUrl: "/terms",
      enableAnimations: true,
      validation: {
        realtime: true,
        showErrors: true
      },
      submission: {
        ajax: true,
        onSubmit: "handleNewsletterSubmit",
        onSuccess: "trackNewsletterSignup"
      },
      padding: "xl",
      maxWidth: "lg"
    },
    containerClasses: "",
    description: "Professional newsletter signup form with validation, GDPR compliance, and social proof"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["newsletter", "signup", "email", "subscription", "forms", "marketing", "lead-generation"]
};
var newsletter_signup_default = newsletterSignupComponent;

// forms/newsletter/variants.ts
var layoutVariants4 = {
  inline: {
    container: "w-full max-w-md mx-auto",
    title: "text-lg font-semibold text-gray-900 mb-2",
    description: "text-sm text-gray-600 mb-4",
    form: "flex gap-2",
    input: "flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    button: "px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium",
    privacy: "text-xs text-gray-500 mt-2"
  },
  stacked: {
    container: "w-full max-w-md mx-auto text-center",
    title: "text-xl font-bold text-gray-900 mb-2",
    description: "text-gray-600 mb-6",
    form: "space-y-3",
    input: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    button: "w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold",
    privacy: "text-xs text-gray-500 mt-3"
  },
  centered: {
    container: "w-full max-w-lg mx-auto text-center px-6 py-8",
    title: "text-2xl font-bold text-gray-900 mb-3",
    description: "text-lg text-gray-600 mb-8",
    form: "flex flex-col sm:flex-row gap-3",
    input: "flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center sm:text-left",
    button: "px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold",
    privacy: "text-sm text-gray-500 mt-4"
  },
  card: {
    container: "w-full max-w-md mx-auto bg-white rounded-xl shadow-lg p-6 border border-gray-100",
    title: "text-xl font-bold text-gray-900 mb-2",
    description: "text-gray-600 mb-6",
    form: "space-y-4",
    input: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    button: "w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold",
    privacy: "text-xs text-gray-500 mt-3"
  },
  minimal: {
    container: "w-full max-w-sm mx-auto",
    title: "text-lg font-medium text-gray-900 mb-3",
    description: "text-sm text-gray-600 mb-4",
    form: "space-y-3",
    input: "w-full px-3 py-2 border-b border-gray-300 focus:outline-none focus:border-blue-500 bg-transparent",
    button: "w-full py-2 bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium",
    privacy: "text-xs text-gray-500 mt-2"
  },
  gradient: {
    container: "w-full max-w-lg mx-auto bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 text-center",
    title: "text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3",
    description: "text-gray-700 mb-8",
    form: "flex flex-col sm:flex-row gap-3",
    input: "flex-1 px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm",
    button: "px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-md",
    privacy: "text-sm text-gray-600 mt-4"
  }
};
var sizeVariants3 = {
  sm: {
    container: "max-w-xs",
    title: "text-base",
    description: "text-xs",
    input: "px-3 py-2 text-sm",
    button: "px-3 py-2 text-sm",
    spacing: "space-y-2"
  },
  md: {
    container: "max-w-md",
    title: "text-lg",
    description: "text-sm",
    input: "px-4 py-3 text-base",
    button: "px-4 py-3 text-base",
    spacing: "space-y-3"
  },
  lg: {
    container: "max-w-lg",
    title: "text-xl",
    description: "text-base",
    input: "px-5 py-4 text-lg",
    button: "px-5 py-4 text-lg",
    spacing: "space-y-4"
  }
};
var themeVariants2 = {
  light: {
    container: "bg-white text-gray-900",
    title: "text-gray-900",
    description: "text-gray-600",
    input: "bg-white border-gray-300 text-gray-900 placeholder-gray-500",
    button: "bg-blue-600 text-white hover:bg-blue-700",
    privacy: "text-gray-500"
  },
  dark: {
    container: "bg-gray-900 text-white",
    title: "text-white",
    description: "text-gray-300",
    input: "bg-gray-800 border-gray-700 text-white placeholder-gray-400",
    button: "bg-blue-600 text-white hover:bg-blue-700",
    privacy: "text-gray-400"
  },
  branded: {
    container: "bg-gradient-to-r from-purple-600 to-blue-600 text-white",
    title: "text-white",
    description: "text-purple-100",
    input: "bg-white/10 border-white/20 text-white placeholder-white/60 backdrop-blur-sm",
    button: "bg-white text-purple-600 hover:bg-gray-100 font-semibold",
    privacy: "text-purple-200"
  }
};
var newsletterVariants = {
  layout: layoutVariants4,
  size: sizeVariants3,
  theme: themeVariants2
};

// forms/newsletter/template.ts
var newsletterTemplate = (props) => {
  const {
    title,
    description,
    placeholder = "Enter your email address",
    buttonText = "Subscribe",
    variant = "stacked",
    size = "md",
    theme = "light",
    showIcon = true,
    required = true,
    privacyText = "We respect your privacy. Unsubscribe at any time.",
    showPrivacy = true,
    containerClassName = "",
    titleClassName = "",
    descriptionClassName = "",
    inputClassName = "",
    buttonClassName = "",
    action = "#",
    method = "POST",
    inputName = "email",
    formId = "newsletter-form",
    className = ""
  } = props;
  const layoutStyle = layoutVariants4[variant] || layoutVariants4.stacked;
  const sizeStyle = sizeVariants3[size] || sizeVariants3.md;
  const themeStyle = themeVariants2[theme] || themeVariants2.light;
  const containerClasses = [
    layoutStyle.container,
    sizeStyle.container,
    themeStyle.container,
    containerClassName,
    className
  ].filter(Boolean).join(" ");
  const titleClasses = [
    layoutStyle.title,
    sizeStyle.title,
    themeStyle.title,
    titleClassName
  ].filter(Boolean).join(" ");
  const descriptionClasses = [
    layoutStyle.description,
    sizeStyle.description,
    themeStyle.description,
    descriptionClassName
  ].filter(Boolean).join(" ");
  const formClasses = [
    layoutStyle.form,
    sizeStyle.spacing
  ].filter(Boolean).join(" ");
  const inputClasses = [
    layoutStyle.input,
    sizeStyle.input,
    themeStyle.input,
    inputClassName
  ].filter(Boolean).join(" ");
  const buttonClasses = [
    layoutStyle.button,
    sizeStyle.button,
    themeStyle.button,
    buttonClassName
  ].filter(Boolean).join(" ");
  const privacyClasses = [
    layoutStyle.privacy,
    themeStyle.privacy
  ].filter(Boolean).join(" ");
  const mailIcon = showIcon ? `
    <svg class="inline-block w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ` : "";
  return `
    <div class="${containerClasses}" 
         data-nexite-component="newsletter"
         data-nexite-version="1.0.0">
      
      <!-- Newsletter Header -->
      <div class="newsletter-header">
        <h2 class="${titleClasses}">
          ${showIcon && variant === "minimal" ? mailIcon : ""}${title}
        </h2>
        ${description ? `
          <p class="${descriptionClasses}">
            ${description}
          </p>
        ` : ""}
      </div>

      <!-- Newsletter Form -->
      <form class="${formClasses}" 
            action="${action}" 
            method="${method}"
            id="${formId}"
            data-newsletter-form>
        
        <div class="input-group ${variant === "inline" ? "flex-1" : ""}">
          <label for="newsletter-email" class="sr-only">Email address</label>
          <input type="email" 
                 id="newsletter-email"
                 name="${inputName}"
                 class="${inputClasses}"
                 placeholder="${placeholder}"
                 ${required ? "required" : ""}
                 aria-describedby="newsletter-description">
        </div>
        
        <button type="submit" 
                class="${buttonClasses}"
                aria-describedby="newsletter-description">
          ${showIcon && variant !== "minimal" ? mailIcon : ""}
          ${buttonText}
        </button>
      </form>

      <!-- Privacy Notice -->
      ${showPrivacy && privacyText ? `
        <p class="${privacyClasses}" id="newsletter-description">
          ${privacyText}
        </p>
      ` : ""}

      <!-- Success/Error States (Hidden by default, shown via JavaScript) -->
      <div class="newsletter-messages" style="display: none;">
        <div class="success-message text-green-600 text-sm mt-3" style="display: none;">
          \u2713 Thank you for subscribing! Please check your email to confirm.
        </div>
        <div class="error-message text-red-600 text-sm mt-3" style="display: none;">
          \u26A0 Please enter a valid email address.
        </div>
        <div class="loading-message text-gray-600 text-sm mt-3" style="display: none;">
          \u23F3 Subscribing...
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

// forms/newsletter/index.ts
var newsletterComponent = {
  // Basic Information
  id: "nx-forms-newsletter",
  label: "Newsletter Signup",
  category: "forms",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>`,
  description: "Email subscription form for newsletter signups",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A newsletter subscription form component with customizable title, description, email input field, and subscribe button. Perfect for capturing email leads and building mailing lists.",
    keywords: [
      // Primary keywords
      "newsletter",
      "email",
      "signup",
      "subscription",
      "mailing-list",
      "form",
      "cta",
      "subscribe",
      "email-capture",
      "lead-generation",
      "marketing",
      "communication",
      "updates",
      "notifications",
      // Functional keywords
      "email-form",
      "subscription-box",
      "newsletter-widget",
      "signup-form",
      "email-collection",
      "subscriber-form",
      "opt-in-form",
      "email-list",
      "mailing-list-form",
      "newsletter-box",
      "subscription-widget",
      "email-signup",
      // Visual/Style keywords
      "minimal-form",
      "modern-signup",
      "gradient-button",
      "clean-form",
      "centered-layout",
      "responsive-form",
      "mobile-friendly",
      "accessible-form",
      // Business keywords
      "conversion",
      "engagement",
      "retention",
      "growth-marketing",
      "email-marketing",
      "content-marketing",
      "digital-marketing",
      "inbound-marketing",
      "lead-nurturing",
      // Technical keywords
      "form-validation",
      "email-validation",
      "gdpr-compliant",
      "privacy-friendly",
      "spam-protection",
      "double-opt-in",
      "unsubscribe",
      "email-verification"
    ],
    useCases: [
      "blog",
      "saas",
      "ecommerce",
      "landing-page",
      "corporate",
      "personal",
      "documentation",
      "homepage"
    ],
    styles: [
      "minimal",
      "modern",
      "clean",
      "professional",
      "friendly"
    ],
    variants: [
      "inline",
      "stacked",
      "centered",
      "left-aligned",
      "card-style",
      "minimal",
      "gradient",
      "bordered"
    ],
    difficulty: "beginner",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [
      "nx-sections-cta"
    ],
    intents: [
      "I need a newsletter signup",
      "Add email subscription",
      "Create a mailing list form",
      "Add newsletter subscription",
      "Email capture form",
      "Newsletter widget",
      "Email signup form",
      "Build subscriber list",
      "Grow email list",
      "Add opt-in form",
      "Create email collector",
      "Setup newsletter box",
      "Add subscription widget",
      "Create signup box",
      "Email marketing form",
      "Add email opt-in",
      "Create subscriber form",
      "Newsletter registration",
      "Email list builder",
      "Add mailing list signup"
    ],
    industries: [
      "marketing",
      "blogging",
      "saas",
      "ecommerce",
      "media",
      "education",
      "nonprofit",
      "corporate",
      "fintech",
      "healthcare",
      "travel",
      "agency",
      "technology",
      "publishing",
      "retail"
    ],
    contentTypes: [
      "blog-posts",
      "product-updates",
      "industry-news",
      "tips-and-tricks",
      "case-studies",
      "webinar-invites",
      "promotional-offers",
      "company-news"
    ]
  },
  // Template & Rendering
  template: newsletterTemplate,
  // Default Props
  defaultProps: {
    title: "Subscribe to our newsletter",
    description: "Get the latest updates and insights delivered to your inbox.",
    placeholder: "Enter your email address",
    buttonText: "Subscribe",
    variant: "stacked",
    size: "md",
    theme: "light",
    showIcon: true,
    required: true,
    privacyText: "We respect your privacy. Unsubscribe at any time.",
    showPrivacy: true
  },
  // Variants Configuration
  variants: newsletterVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: true,
    animations: false
  },
  // Technical Specifications
  dependencies: ["lucide-react"],
  responsive: true,
  requiredProps: ["title"],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "Stay in the loop",
      description: "Subscribe to our newsletter for weekly updates and exclusive content.",
      placeholder: "your.email@example.com",
      buttonText: "Get Updates",
      variant: "gradient",
      size: "lg",
      theme: "light"
    },
    containerClasses: "p-8 bg-gray-50 rounded-lg",
    description: "A beautiful newsletter signup form with customizable styling"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["email", "marketing", "subscription", "lead-generation"]
};
var newsletter_default = newsletterComponent;

export { contact_default as contact, contact_advanced_default as contactAdvanced, contact_form_pro_default as contactFormPro, newsletter_default as newsletter, newsletter_signup_default as newsletterSignup };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map