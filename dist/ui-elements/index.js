// ui-elements/cookie-consent/variants.ts
var defaultCategories = [
  {
    id: "necessary",
    name: "Necessary",
    description: "These cookies are essential for the website to function properly.",
    icon: "\u{1F512}",
    required: true,
    defaultEnabled: true,
    cookies: [
      {
        name: "consent_preferences",
        purpose: "Stores your cookie consent preferences",
        expiry: "1 year",
        type: "first-party"
      },
      {
        name: "session_id",
        purpose: "Maintains your session state",
        expiry: "Session",
        type: "first-party"
      }
    ]
  },
  {
    id: "functional",
    name: "Functional",
    description: "These cookies enable personalized features and functionality.",
    icon: "\u2699\uFE0F",
    defaultEnabled: false,
    cookies: [
      {
        name: "language_preference",
        purpose: "Remembers your language selection",
        expiry: "1 year",
        type: "first-party"
      },
      {
        name: "theme_preference",
        purpose: "Stores your theme preference",
        expiry: "1 year",
        type: "first-party"
      }
    ]
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "These cookies help us understand how visitors interact with our website.",
    icon: "\u{1F4CA}",
    defaultEnabled: false,
    cookies: [
      {
        name: "_ga",
        provider: "Google Analytics",
        purpose: "Distinguishes unique users",
        expiry: "2 years",
        type: "third-party"
      },
      {
        name: "_gid",
        provider: "Google Analytics",
        purpose: "Distinguishes users",
        expiry: "24 hours",
        type: "third-party"
      }
    ]
  },
  {
    id: "marketing",
    name: "Marketing",
    description: "These cookies are used to deliver personalized advertisements.",
    icon: "\u{1F4E2}",
    defaultEnabled: false,
    cookies: [
      {
        name: "_fbp",
        provider: "Facebook",
        purpose: "Used by Facebook for ad targeting",
        expiry: "3 months",
        type: "third-party"
      },
      {
        name: "ads_session",
        provider: "Google Ads",
        purpose: "Used for ad retargeting",
        expiry: "30 days",
        type: "third-party"
      }
    ]
  }
];
var positionPresets = {
  bottomBar: {
    type: "bottom",
    horizontal: "center",
    vertical: "bottom",
    offset: { x: 0, y: 0 }
  },
  topBar: {
    type: "top",
    horizontal: "center",
    vertical: "top",
    offset: { x: 0, y: 0 }
  },
  centerModal: {
    type: "center",
    horizontal: "center",
    vertical: "center"
  },
  bottomLeft: {
    type: "corner",
    horizontal: "left",
    vertical: "bottom",
    offset: { x: 20, y: 20 }
  },
  bottomRight: {
    type: "corner",
    horizontal: "right",
    vertical: "bottom",
    offset: { x: 20, y: 20 }
  },
  floating: {
    type: "floating",
    horizontal: "right",
    vertical: "bottom",
    offset: { x: 30, y: 30 }
  }
};
var stylePresets = {
  minimal: {
    variant: "minimal",
    theme: "light",
    background: "solid",
    textSize: "sm",
    radius: "none",
    shadow: "none",
    animation: "slide"
  },
  detailed: {
    variant: "detailed",
    theme: "light",
    background: "solid",
    textSize: "md",
    radius: "lg",
    shadow: "lg",
    animation: "slide"
  },
  modal: {
    variant: "modal",
    theme: "light",
    background: "solid",
    textSize: "md",
    radius: "xl",
    shadow: "xl",
    animation: "scale"
  },
  bar: {
    variant: "bar",
    theme: "dark",
    background: "solid",
    textSize: "sm",
    radius: "none",
    shadow: "md",
    animation: "slide"
  },
  floating: {
    variant: "floating",
    theme: "light",
    background: "glass",
    textSize: "sm",
    radius: "xl",
    shadow: "xl",
    animation: "bounce"
  },
  sidebar: {
    variant: "sidebar",
    theme: "light",
    background: "solid",
    textSize: "md",
    radius: "none",
    shadow: "lg",
    animation: "slide"
  }
};
var buttonStyles = {
  primary: `
    px-6 py-3
    bg-primary text-primary-foreground
    hover:bg-primary/90
    font-medium rounded-lg
    transition-all duration-200
    shadow-md hover:shadow-lg
  `,
  secondary: `
    px-6 py-3
    bg-secondary text-secondary-foreground
    hover:bg-secondary/90
    font-medium rounded-lg
    transition-all duration-200
  `,
  outline: `
    px-6 py-3
    border-2 border-current
    hover:bg-black/5 dark:hover:bg-white/5
    font-medium rounded-lg
    transition-all duration-200
  `,
  ghost: `
    px-6 py-3
    hover:bg-black/5 dark:hover:bg-white/5
    font-medium rounded-lg
    transition-all duration-200
  `,
  link: `
    text-primary hover:underline
    font-medium
    transition-all duration-200
  `
};
var containerStyles = {
  minimal: `
    fixed inset-x-0 bottom-0 z-50
    bg-white dark:bg-gray-900
    border-t border-gray-200 dark:border-gray-800
    p-4 md:p-6
  `,
  detailed: `
    fixed inset-x-0 bottom-0 z-50
    bg-white dark:bg-gray-900
    border-t border-gray-200 dark:border-gray-800
    p-6 md:p-8
    shadow-2xl
  `,
  modal: `
    fixed inset-0 z-50
    flex items-center justify-center
    p-4
  `,
  bar: `
    fixed inset-x-0 bottom-0 z-50
    bg-gray-900 dark:bg-gray-950
    text-white
    p-3 md:p-4
  `,
  floating: `
    fixed bottom-6 right-6 z-50
    max-w-sm
    bg-white/90 dark:bg-gray-900/90
    backdrop-blur-lg
    border border-gray-200 dark:border-gray-800
    rounded-2xl
    p-6
    shadow-2xl
  `,
  sidebar: `
    fixed top-0 right-0 bottom-0 z-50
    w-full max-w-md
    bg-white dark:bg-gray-900
    border-l border-gray-200 dark:border-gray-800
    p-6
    shadow-2xl
    overflow-y-auto
  `
};
var animationStyles = {
  none: "",
  slide: `
    transform translate-y-full
    animate-slide-up
  `,
  fade: `
    opacity-0
    animate-fade-in
  `,
  scale: `
    transform scale-95 opacity-0
    animate-scale-in
  `,
  bounce: `
    transform translate-y-full
    animate-bounce-in
  `
};
var toggleStyles = {
  default: `
    relative inline-flex h-6 w-11 items-center rounded-full
    transition-colors duration-200
    focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
  `,
  enabled: `
    bg-primary
  `,
  disabled: `
    bg-gray-200 dark:bg-gray-700
  `,
  required: `
    bg-gray-400 dark:bg-gray-600 cursor-not-allowed opacity-50
  `,
  knob: `
    inline-block h-4 w-4 rounded-full bg-white
    transition-transform duration-200
  `,
  knobEnabled: `
    translate-x-6
  `,
  knobDisabled: `
    translate-x-1
  `
};
var contentTemplates = {
  gdpr: {
    title: "\u{1F36A} We use cookies",
    description: "We use cookies and similar technologies to help personalize content, tailor and measure ads, and provide a better experience. By clicking accept, you agree to this, as outlined in our Cookie Policy."
  },
  ccpa: {
    title: "\u{1F36A} Privacy Preferences",
    description: "We use cookies to enhance your browsing experience and analyze our traffic. You have the right to opt-out of the sale of your personal information."
  },
  simple: {
    title: "This website uses cookies",
    description: "We use cookies to ensure you get the best experience on our website."
  },
  detailed: {
    title: "\u{1F36A} Cookie Consent",
    description: "We use cookies and similar tracking technologies to track the activity on our service and store certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent."
  },
  ecommerce: {
    title: "\u{1F6CD}\uFE0F Enhance Your Shopping Experience",
    description: "We use cookies to remember your preferences, show you relevant products, and improve your shopping experience. Some cookies are essential for the website to function."
  },
  analytics: {
    title: "\u{1F4CA} Help Us Improve",
    description: "We use analytics cookies to understand how you use our website so we can make it better. Your data helps us improve our content and user experience."
  }
};
var bannerPresets = {
  gdprMinimal: {
    name: "GDPR Minimal",
    description: "Simple GDPR-compliant cookie banner",
    config: {
      categories: defaultCategories.filter((c) => c.id === "necessary"),
      position: positionPresets.bottomBar,
      style: stylePresets.minimal,
      buttons: {
        acceptAll: {
          text: "Accept All",
          style: "primary",
          action: "accept-all"
        },
        rejectAll: {
          text: "Reject All",
          style: "outline",
          action: "reject-all"
        }
      }
    }
  },
  gdprDetailed: {
    name: "GDPR Detailed",
    description: "Comprehensive GDPR-compliant cookie banner",
    config: {
      categories: defaultCategories,
      position: positionPresets.centerModal,
      style: stylePresets.modal,
      buttons: {
        acceptAll: {
          text: "Accept All Cookies",
          style: "primary",
          action: "accept-all"
        },
        rejectAll: {
          text: "Reject Optional",
          style: "secondary",
          action: "reject-all"
        },
        manage: {
          text: "Manage Preferences",
          style: "link",
          action: "manage"
        }
      }
    }
  },
  ccpaCompliant: {
    name: "CCPA Compliant",
    description: "California Consumer Privacy Act compliant banner",
    config: {
      categories: defaultCategories,
      position: positionPresets.bottomBar,
      style: stylePresets.bar,
      buttons: {
        acceptAll: {
          text: "Accept",
          style: "primary",
          action: "accept-all"
        },
        rejectAll: {
          text: "Do Not Sell My Info",
          style: "outline",
          action: "reject-all"
        }
      }
    }
  },
  floatingCard: {
    name: "Floating Card",
    description: "Modern floating cookie consent card",
    config: {
      categories: defaultCategories.slice(0, 2),
      position: positionPresets.floating,
      style: stylePresets.floating,
      buttons: {
        acceptAll: {
          text: "Got it!",
          style: "primary",
          size: "sm",
          action: "accept-all"
        },
        manage: {
          text: "Preferences",
          style: "ghost",
          size: "sm",
          action: "manage"
        }
      }
    }
  },
  sidebarPanel: {
    name: "Sidebar Panel",
    description: "Detailed sidebar cookie management panel",
    config: {
      categories: defaultCategories,
      position: positionPresets.bottomRight,
      style: stylePresets.sidebar,
      buttons: {
        acceptAll: {
          text: "Accept All",
          style: "primary",
          action: "accept-all"
        },
        acceptSelected: {
          text: "Accept Selected",
          style: "secondary",
          action: "save"
        },
        rejectAll: {
          text: "Reject All",
          style: "ghost",
          action: "reject-all"
        }
      }
    }
  }
};
var iconSets = {
  cookie: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 2a8 8 0 108 8 8 8 0 00-8-8zm1 4a1 1 0 110 2 1 1 0 010-2zm-4 4a1 1 0 110-2 1 1 0 010 2zm5 3a1 1 0 110 2 1 1 0 010-2zm1-6a1 1 0 110-2 1 1 0 010 2z"/>
  </svg>`,
  shield: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
  </svg>`,
  settings: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
  </svg>`,
  info: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`,
  close: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>`,
  check: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
  </svg>`
};
var cookieConsentVariants = {
  categories: defaultCategories,
  positions: positionPresets,
  styles: stylePresets,
  presets: bannerPresets,
  components: {
    buttons: buttonStyles,
    containers: containerStyles,
    animations: animationStyles,
    toggles: toggleStyles,
    content: contentTemplates,
    icons: iconSets
  }
};

// ui-elements/cookie-consent/template.ts
var generateCategoryToggle = (category, index) => {
  const isRequired = category.required || false;
  const isEnabled = category.defaultEnabled || false;
  return `
    <div class="category-item py-4 ${index > 0 ? "border-t border-gray-200 dark:border-gray-700" : ""}">
      <div class="flex items-start justify-between">
        <div class="flex-1 pr-4">
          <div class="flex items-center mb-1">
            ${category.icon ? `<span class="mr-2 text-lg">${category.icon}</span>` : ""}
            <h4 class="text-sm font-semibold text-gray-900 dark:text-white">
              ${category.name}
              ${isRequired ? '<span class="ml-2 text-xs text-gray-500">(Required)</span>' : ""}
            </h4>
          </div>
          <p class="text-xs text-gray-600 dark:text-gray-400 mb-2">
            ${category.description}
          </p>
          ${category.cookies && category.cookies.length > 0 ? `
            <details class="text-xs">
              <summary class="cursor-pointer text-primary hover:underline">
                View ${category.cookies.length} cookie${category.cookies.length > 1 ? "s" : ""}
              </summary>
              <div class="mt-2 space-y-1 pl-4">
                ${category.cookies.map((cookie) => `
                  <div class="py-1">
                    <strong>${cookie.name}</strong>
                    ${cookie.provider ? `<span class="text-gray-500"> (${cookie.provider})</span>` : ""}
                    ${cookie.purpose ? `<br><span class="text-gray-600">${cookie.purpose}</span>` : ""}
                    ${cookie.expiry ? `<br><span class="text-gray-500">Expires: ${cookie.expiry}</span>` : ""}
                  </div>
                `).join("")}
              </div>
            </details>
          ` : ""}
        </div>
        <div class="flex-shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked="${isEnabled}"
            aria-label="Toggle ${category.name} cookies"
            data-category="${category.id}"
            class="${toggleStyles.default} ${isRequired ? toggleStyles.required : isEnabled ? toggleStyles.enabled : toggleStyles.disabled}"
            ${isRequired ? "disabled" : ""}
            onclick="${isRequired ? "" : `toggleCategory('${category.id}')`}"
          >
            <span class="${toggleStyles.knob} ${isEnabled ? toggleStyles.knobEnabled : toggleStyles.knobDisabled}"></span>
          </button>
        </div>
      </div>
    </div>
  `;
};
var generatePreferencesModal = (props) => {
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
                ${logo ? `<img src="${logo.src}" alt="${logo.alt || ""}" class="h-8 w-auto mr-3">` : ""}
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
              ${categories.map((category, idx) => generateCategoryToggle(category, idx)).join("")}
            </div>
            
            ${legalLinks ? `
              <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  For more information, please read our
                  ${legalLinks.privacyPolicy ? `
                    <a href="${legalLinks.privacyPolicy.url}" target="${legalLinks.privacyPolicy.target || "_blank"}" class="text-primary hover:underline">
                      ${legalLinks.privacyPolicy.text}
                    </a>
                  ` : ""}
                  ${legalLinks.cookiePolicy ? `
                    ${legalLinks.privacyPolicy ? " and " : ""}
                    <a href="${legalLinks.cookiePolicy.url}" target="${legalLinks.cookiePolicy.target || "_blank"}" class="text-primary hover:underline">
                      ${legalLinks.cookiePolicy.text}
                    </a>
                  ` : ""}.
                </p>
              </div>
            ` : ""}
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
var cookieConsentTemplate = (props) => {
  const {
    title = "We use cookies",
    description = "We use cookies to enhance your browsing experience and analyze our traffic.",
    categories = [],
    position = { type: "bottom" },
    style = { variant: "minimal" },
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
    containerClassName = "",
    bannerId = "cookie-consent-banner"
  } = props;
  const containerClass = containerStyles[style.variant] || containerStyles.minimal;
  const animationClass = animationStyles[style.animation || "slide"] || "";
  const totalCookies = categories.reduce((total, cat) => total + (cat.cookies?.length || 0), 0);
  const mainBanner = `
    <div id="${bannerId}" class="${containerClass} ${animationClass} ${containerClassName}">
      <div class="container mx-auto">
        ${style.variant === "modal" || style.variant === "sidebar" ? `
          <!-- Header -->
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center">
              ${icon || logo ? `
                <div class="mr-3">
                  ${logo ? `<img src="${logo.src}" alt="${logo.alt || ""}" class="h-10 w-auto">` : icon}
                </div>
              ` : ""}
              <div>
                <h2 class="text-lg font-bold text-gray-900 dark:text-white">
                  ${title}
                </h2>
                ${showCookieCount && totalCookies > 0 ? `
                  <p class="text-xs text-gray-500">
                    This site uses ${totalCookies} cookies
                  </p>
                ` : ""}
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
            ` : ""}
          </div>
        ` : ""}
        
        <!-- Content -->
        <div class="${style.variant === "bar" || style.variant === "minimal" ? "flex flex-col sm:flex-row items-center gap-4" : ""}">
          <!-- Text Content -->
          <div class="${style.variant === "bar" || style.variant === "minimal" ? "flex-1" : "mb-6"}">
            ${style.variant !== "modal" && style.variant !== "sidebar" ? `
              <div class="flex items-center mb-2">
                ${icon || logo ? `
                  <div class="mr-3">
                    ${logo ? `<img src="${logo.src}" alt="${logo.alt || ""}" class="h-8 w-auto">` : icon}
                  </div>
                ` : ""}
                <h2 class="text-base font-semibold text-gray-900 dark:text-white">
                  ${title}
                </h2>
              </div>
            ` : ""}
            <p class="text-sm text-gray-600 dark:text-gray-400">
              ${description}
              ${legalLinks ? `
                ${legalLinks.privacyPolicy ? `
                  <a href="${legalLinks.privacyPolicy.url}" target="${legalLinks.privacyPolicy.target || "_blank"}" class="text-primary hover:underline ml-1">
                    ${legalLinks.privacyPolicy.text}
                  </a>
                ` : ""}
                ${legalLinks.cookiePolicy ? `
                  <a href="${legalLinks.cookiePolicy.url}" target="${legalLinks.cookiePolicy.target || "_blank"}" class="text-primary hover:underline ml-1">
                    ${legalLinks.cookiePolicy.text}
                  </a>
                ` : ""}
              ` : ""}
            </p>
            ${showLastUpdated && lastUpdated ? `
              <p class="text-xs text-gray-500 mt-1">
                Last updated: ${typeof lastUpdated === "string" ? lastUpdated : lastUpdated.toLocaleDateString()}
              </p>
            ` : ""}
          </div>
          
          <!-- Categories (if shown inline) -->
          ${showDetails && categories.length > 0 && style.variant !== "minimal" && style.variant !== "bar" ? `
            <div class="my-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-3">Cookie Categories</h3>
              <div class="space-y-2">
                ${categories.map((category, idx) => generateCategoryToggle(category, idx)).join("")}
              </div>
            </div>
          ` : ""}
          
          <!-- Buttons -->
          <div class="flex flex-wrap gap-2 ${style.variant === "bar" || style.variant === "minimal" ? "flex-shrink-0" : "justify-end"}">
            ${buttons.rejectAll ? `
              <button
                type="button"
                onclick="rejectAllCookies()"
                class="${buttonStyles[buttons.rejectAll.style || "outline"]} text-sm"
              >
                ${buttons.rejectAll.icon || ""} ${buttons.rejectAll.text}
              </button>
            ` : ""}
            
            ${buttons.manage ? `
              <button
                type="button"
                onclick="openPreferences()"
                class="${buttonStyles[buttons.manage.style || "ghost"]} text-sm"
              >
                ${buttons.manage.icon || ""} ${buttons.manage.text}
              </button>
            ` : ""}
            
            ${buttons.acceptSelected ? `
              <button
                type="button"
                onclick="savePreferences()"
                class="${buttonStyles[buttons.acceptSelected.style || "secondary"]} text-sm"
              >
                ${buttons.acceptSelected.icon || ""} ${buttons.acceptSelected.text}
              </button>
            ` : ""}
            
            ${buttons.acceptAll ? `
              <button
                type="button"
                onclick="acceptAllCookies()"
                class="${buttonStyles[buttons.acceptAll.style || "primary"]} text-sm"
              >
                ${buttons.acceptAll.icon || ""} ${buttons.acceptAll.text}
              </button>
            ` : ""}
            
            ${buttons.close && dismissible ? `
              <button
                type="button"
                onclick="dismissBanner()"
                class="${buttonStyles[buttons.close.style || "ghost"]} text-sm"
              >
                ${buttons.close.icon || iconSets.close}
              </button>
            ` : ""}
          </div>
        </div>
      </div>
    </div>
  `;
  const backdrop = showBackdrop ? `
    <div id="${bannerId}-backdrop" class="fixed inset-0 z-[49] bg-black/50 ${backdropBlur ? "backdrop-blur-sm" : ""}"></div>
  ` : "";
  const preferencesModal = generatePreferencesModal(props);
  const script = `
    <script>
      // Cookie consent state
      let cookiePreferences = {
        necessary: true,
        functional: ${categories.find((c) => c.id === "functional")?.defaultEnabled || false},
        analytics: ${categories.find((c) => c.id === "analytics")?.defaultEnabled || false},
        marketing: ${categories.find((c) => c.id === "marketing")?.defaultEnabled || false}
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
        const categories = ${JSON.stringify(categories.map((c) => c.id))};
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
        const categories = ${JSON.stringify(categories.map((c) => ({ id: c.id, required: c.required })))};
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

// ui-elements/cookie-consent/examples.ts
var simpleCookieBanner = {
  title: "This website uses cookies",
  description: "We use cookies to ensure you get the best experience on our website.",
  position: {
    type: "bottom",
    horizontal: "center",
    vertical: "bottom"
  },
  style: {
    variant: "minimal",
    theme: "light",
    animation: "slide"
  },
  buttons: {
    acceptAll: {
      text: "Accept",
      style: "primary",
      action: "accept-all"
    },
    rejectAll: {
      text: "Decline",
      style: "ghost",
      action: "reject-all"
    }
  }
};
var gdprCompliantBanner = {
  title: "\u{1F36A} We value your privacy",
  description: 'We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.',
  categories: defaultCategories,
  position: positionPresets.centerModal,
  style: stylePresets.modal,
  buttons: {
    acceptAll: {
      text: "Accept All",
      style: "primary",
      size: "lg",
      action: "accept-all"
    },
    rejectAll: {
      text: "Reject All",
      style: "secondary",
      size: "lg",
      action: "reject-all"
    },
    manage: {
      text: "Manage Preferences",
      style: "link",
      action: "manage"
    }
  },
  legalLinks: {
    privacyPolicy: {
      text: "Privacy Policy",
      url: "/privacy-policy",
      target: "_blank"
    },
    cookiePolicy: {
      text: "Cookie Policy",
      url: "/cookie-policy",
      target: "_blank"
    }
  },
  showDetails: false,
  showCookieCount: true,
  compliance: {
    gdpr: true,
    requireConsent: true
  },
  storage: {
    type: "localStorage",
    key: "cookie-consent",
    expiryDays: 365
  }
};
var ccpaCompliantBanner = {
  title: "Privacy Preferences",
  description: "We use cookies and similar technologies. You have the right to opt-out of the sale or sharing of your personal information.",
  categories: [
    {
      id: "necessary",
      name: "Essential",
      description: "Required for basic site functionality",
      required: true,
      defaultEnabled: true
    },
    {
      id: "analytics",
      name: "Analytics & Performance",
      description: "Help us understand how visitors use our site",
      defaultEnabled: false
    },
    {
      id: "advertising",
      name: "Advertising & Targeting",
      description: "Used to show relevant ads",
      defaultEnabled: false
    }
  ],
  position: positionPresets.bottomBar,
  style: {
    variant: "bar",
    theme: "dark",
    textSize: "sm",
    animation: "slide"
  },
  buttons: {
    acceptAll: {
      text: "Accept",
      style: "primary",
      action: "accept-all"
    },
    rejectAll: {
      text: "Do Not Sell My Personal Information",
      style: "outline",
      action: "reject-all"
    }
  },
  compliance: {
    ccpa: true
  }
};
var floatingCardBanner = {
  title: "\u{1F36A} Cookie Settings",
  description: "We use cookies for a better experience.",
  icon: "\u{1F36A}",
  position: positionPresets.floating,
  style: stylePresets.floating,
  categories: [
    {
      id: "necessary",
      name: "Essential",
      description: "Always active",
      required: true,
      defaultEnabled: true
    },
    {
      id: "preferences",
      name: "Preferences",
      description: "Remember your settings",
      defaultEnabled: true
    }
  ],
  buttons: {
    acceptAll: {
      text: "Got it!",
      style: "primary",
      size: "sm",
      action: "accept-all"
    },
    manage: {
      text: "Customize",
      style: "ghost",
      size: "sm",
      action: "manage"
    }
  },
  dismissible: true,
  showBackdrop: false
};
var sidebarPanelBanner = {
  title: "Cookie Preferences Center",
  description: "When you visit any website, it may store or retrieve information on your browser, mostly in the form of cookies. This information might be about you, your preferences or your device.",
  categories: defaultCategories,
  position: {
    type: "corner",
    horizontal: "right",
    vertical: "center"
  },
  style: stylePresets.sidebar,
  buttons: {
    acceptAll: {
      text: "Allow All",
      style: "primary",
      action: "accept-all"
    },
    acceptSelected: {
      text: "Allow Selection",
      style: "secondary",
      action: "save"
    },
    rejectAll: {
      text: "Reject All",
      style: "ghost",
      action: "reject-all"
    }
  },
  showDetails: true,
  showCookieCount: true,
  showLastUpdated: true,
  lastUpdated: /* @__PURE__ */ new Date(),
  legalLinks: {
    privacyPolicy: {
      text: "Privacy Policy",
      url: "/privacy"
    },
    cookiePolicy: {
      text: "Cookie Policy",
      url: "/cookies"
    }
  }
};
var ecommerceBanner = {
  title: "\u{1F6CD}\uFE0F Enhance Your Shopping Experience",
  description: "We use cookies to remember your preferences, show you relevant products, and improve your shopping experience.",
  categories: [
    {
      id: "necessary",
      name: "Essential",
      description: "Required for checkout and account features",
      icon: "\u{1F512}",
      required: true,
      defaultEnabled: true,
      cookies: [
        {
          name: "session_id",
          purpose: "Maintains your shopping session",
          expiry: "Session"
        },
        {
          name: "cart_items",
          purpose: "Remembers items in your cart",
          expiry: "7 days"
        }
      ]
    },
    {
      id: "personalization",
      name: "Personalization",
      description: "Show recommended products based on your interests",
      icon: "\u2728",
      defaultEnabled: true,
      cookies: [
        {
          name: "user_preferences",
          purpose: "Stores your product preferences",
          expiry: "1 year"
        }
      ]
    },
    {
      id: "marketing",
      name: "Marketing",
      description: "Show you relevant offers and promotions",
      icon: "\u{1F381}",
      defaultEnabled: false,
      cookies: [
        {
          name: "campaign_id",
          purpose: "Tracks promotional campaigns",
          expiry: "30 days"
        }
      ]
    }
  ],
  position: positionPresets.bottomBar,
  style: {
    variant: "detailed",
    theme: "light",
    background: "gradient",
    radius: "lg",
    shadow: "xl"
  },
  buttons: {
    acceptAll: {
      text: "Accept & Continue Shopping",
      style: "primary",
      icon: "\u{1F6D2}",
      action: "accept-all"
    },
    manage: {
      text: "Customize",
      style: "secondary",
      action: "manage"
    }
  },
  logo: {
    src: "/logo.png",
    alt: "Shop Logo"
  }
};
var minimalistBanner = {
  title: "Cookies",
  description: "We use cookies.",
  position: positionPresets.bottomBar,
  style: {
    variant: "minimal",
    theme: "light",
    textSize: "xs",
    animation: "fade"
  },
  buttons: {
    acceptAll: {
      text: "OK",
      style: "primary",
      size: "sm",
      action: "accept-all"
    }
  }
};
var developerBanner = {
  title: "{ cookies: enabled }",
  description: "This site uses cookies for analytics and to improve performance. No personal data is sold to third parties.",
  categories: [
    {
      id: "necessary",
      name: "System",
      description: "Core functionality and security",
      icon: "\u2699\uFE0F",
      required: true,
      defaultEnabled: true
    },
    {
      id: "analytics",
      name: "Analytics",
      description: "Anonymous usage statistics",
      icon: "\u{1F4CA}",
      defaultEnabled: true,
      cookies: [
        {
          name: "_ga",
          provider: "Google Analytics",
          purpose: "Page view tracking",
          expiry: "2 years",
          type: "third-party"
        }
      ]
    },
    {
      id: "github",
      name: "GitHub Integration",
      description: "GitHub API and authentication",
      icon: "\u{1F419}",
      defaultEnabled: false
    }
  ],
  position: positionPresets.topBar,
  style: {
    variant: "bar",
    theme: "dark",
    textSize: "sm",
    background: "solid"
  },
  buttons: {
    acceptAll: {
      text: "Accept All",
      style: "primary",
      action: "accept-all"
    },
    acceptSelected: {
      text: "Accept Selected",
      style: "secondary",
      action: "save"
    },
    manage: {
      text: "Configure",
      style: "link",
      icon: "\u2699\uFE0F",
      action: "manage"
    }
  }
};
var healthcareBanner = {
  title: "\u{1F3E5} Privacy Notice",
  description: "We take your privacy seriously. This site uses cookies to ensure secure access to health information and improve our services.",
  categories: [
    {
      id: "necessary",
      name: "Security & Authentication",
      description: "Essential for secure access to your health information",
      icon: "\u{1F510}",
      required: true,
      defaultEnabled: true
    },
    {
      id: "functional",
      name: "Accessibility",
      description: "Remember accessibility preferences and settings",
      icon: "\u267F",
      defaultEnabled: true
    },
    {
      id: "analytics",
      name: "Service Improvement",
      description: "Help us improve our healthcare services",
      icon: "\u{1F4C8}",
      defaultEnabled: false
    }
  ],
  position: positionPresets.centerModal,
  style: {
    variant: "modal",
    theme: "light",
    textSize: "md",
    radius: "lg"
  },
  buttons: {
    acceptAll: {
      text: "Accept All",
      style: "primary",
      action: "accept-all"
    },
    acceptSelected: {
      text: "Save My Choices",
      style: "secondary",
      action: "save"
    },
    rejectAll: {
      text: "Essential Only",
      style: "outline",
      action: "reject-all"
    }
  },
  legalLinks: {
    privacyPolicy: {
      text: "Privacy Policy",
      url: "/privacy"
    },
    termsOfService: {
      text: "Terms of Service",
      url: "/terms"
    }
  },
  compliance: {
    gdpr: true,
    requireConsent: true
  }
};
var mediaBanner = {
  title: "\u{1F4F0} Cookie Notice",
  description: "We use cookies to personalize content, provide social media features, and analyze our traffic.",
  categories: [
    {
      id: "necessary",
      name: "Essential",
      description: "Required for basic site functions",
      required: true,
      defaultEnabled: true
    },
    {
      id: "content",
      name: "Content Personalization",
      description: "Show you relevant articles and content",
      icon: "\u{1F4DA}",
      defaultEnabled: true
    },
    {
      id: "social",
      name: "Social Media",
      description: "Enable social sharing and embedded content",
      icon: "\u{1F465}",
      defaultEnabled: false
    },
    {
      id: "advertising",
      name: "Advertising",
      description: "Display relevant ads to support our journalism",
      icon: "\u{1F4E2}",
      defaultEnabled: false
    }
  ],
  position: positionPresets.bottomBar,
  style: {
    variant: "detailed",
    theme: "light",
    textSize: "sm"
  },
  buttons: {
    acceptAll: {
      text: "Accept All & Continue Reading",
      style: "primary",
      action: "accept-all"
    },
    manage: {
      text: "Manage Choices",
      style: "secondary",
      action: "manage"
    }
  },
  showCookieCount: true
};
var cookieConsentExamples = {
  simple: simpleCookieBanner,
  gdpr: gdprCompliantBanner,
  ccpa: ccpaCompliantBanner,
  floating: floatingCardBanner,
  sidebar: sidebarPanelBanner,
  ecommerce: ecommerceBanner,
  minimalist: minimalistBanner,
  developer: developerBanner,
  healthcare: healthcareBanner,
  media: mediaBanner
};

// ui-elements/cookie-consent/index.ts
var cookieConsentComponent = {
  // Basic Information
  id: "nx-ui-elements-cookie-consent",
  label: "Cookie Consent Banner",
  category: "ui-elements",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="4"/>
    <line x1="12" y1="2" x2="12" y2="4"/>
    <line x1="12" y1="20" x2="12" y2="22"/>
    <line x1="2" y1="12" x2="4" y2="12"/>
    <line x1="20" y1="12" x2="22" y2="12"/>
    <line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/>
    <line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/>
    <line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/>
    <line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/>
  </svg>`,
  description: "Cookie consent banner with GDPR/CCPA compliance",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive cookie consent banner component featuring GDPR/CCPA compliance, customizable cookie categories (necessary, functional, analytics, marketing), multiple display styles (minimal, detailed, modal, bar, floating, sidebar), flexible positioning options, preference management modal, granular cookie control, legal links integration, analytics script management, storage options (cookie, localStorage, sessionStorage), auto-accept functionality, geo-targeting support, custom styling and theming, accessibility features, and complete event handling. Perfect for websites requiring cookie consent management, privacy compliance, and user preference tracking.",
    keywords: [
      // Primary keywords
      "cookie-consent",
      "cookie-banner",
      "cookie-notice",
      "privacy-banner",
      "gdpr",
      "ccpa",
      "privacy",
      "consent",
      "cookies",
      // Compliance
      "gdpr-compliance",
      "ccpa-compliance",
      "privacy-compliance",
      "data-protection",
      "user-consent",
      "cookie-law",
      "privacy-law",
      "eu-cookie-law",
      "california-privacy",
      "data-privacy",
      // Cookie types
      "necessary-cookies",
      "functional-cookies",
      "analytics-cookies",
      "marketing-cookies",
      "performance-cookies",
      "targeting-cookies",
      "third-party-cookies",
      "first-party-cookies",
      "session-cookies",
      // Features
      "cookie-preferences",
      "consent-management",
      "preference-center",
      "cookie-settings",
      "privacy-settings",
      "opt-in",
      "opt-out",
      "cookie-control",
      "consent-modal",
      "cookie-categories",
      // Styles
      "cookie-modal",
      "cookie-bar",
      "floating-banner",
      "sidebar-panel",
      "minimal-banner",
      "detailed-banner",
      "cookie-popup",
      // Actions
      "accept-cookies",
      "reject-cookies",
      "manage-cookies",
      "cookie-selection",
      "save-preferences",
      "consent-tracking",
      // Industries
      "ecommerce-cookies",
      "saas-cookies",
      "media-cookies",
      "healthcare-privacy",
      "finance-compliance",
      "tech-cookies",
      // Technical
      "localStorage",
      "sessionStorage",
      "cookie-storage",
      "analytics-scripts",
      "tracking-scripts",
      "consent-api"
    ],
    useCases: [
      "cookie-consent",
      "gdpr-compliance",
      "ccpa-compliance",
      "privacy-notice",
      "data-consent",
      "tracking-consent",
      "analytics-consent",
      "marketing-consent",
      "cookie-management",
      "preference-management",
      "privacy-settings",
      "compliance-banner"
    ],
    styles: [
      "minimal",
      "detailed",
      "modal",
      "bar",
      "floating",
      "sidebar",
      "simple",
      "modern",
      "classic",
      "custom"
    ],
    variants: [
      "gdpr-minimal",
      "gdpr-detailed",
      "ccpa-compliant",
      "floating-card",
      "sidebar-panel",
      "bottom-bar",
      "top-bar",
      "center-modal",
      "corner-popup"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [],
    intents: [
      "I need a cookie consent banner",
      "Create cookie banner",
      "Build GDPR banner",
      "Make CCPA notice",
      "Add privacy banner",
      "Create consent management",
      "Build cookie preferences",
      "Make cookie settings",
      "Add tracking consent",
      "Create analytics consent",
      "Build marketing consent",
      "Make cookie modal",
      "Add cookie bar",
      "Create floating cookie banner",
      "Build sidebar cookie panel",
      "Make privacy compliance banner",
      "Add data protection notice",
      "Create user consent form",
      "Build opt-in banner",
      "Make opt-out settings"
    ],
    industries: [
      "technology",
      "e-commerce",
      "saas",
      "media",
      "healthcare",
      "finance",
      "education",
      "government",
      "retail",
      "hospitality",
      "non-profit",
      "marketing",
      "consulting",
      "legal",
      "real-estate",
      "entertainment"
    ]
  },
  // Template & Rendering
  template: cookieConsentTemplate,
  // Default Props
  defaultProps: {
    title: "\u{1F36A} We use cookies",
    description: 'We use cookies to enhance your browsing experience and analyze our traffic. By clicking "Accept", you consent to our use of cookies.',
    categories: [
      {
        id: "necessary",
        name: "Necessary",
        description: "Essential cookies required for basic site functionality",
        required: true,
        defaultEnabled: true
      },
      {
        id: "analytics",
        name: "Analytics",
        description: "Help us understand how visitors interact with our website",
        defaultEnabled: false
      },
      {
        id: "marketing",
        name: "Marketing",
        description: "Used to deliver personalized advertisements",
        defaultEnabled: false
      }
    ],
    position: {
      type: "bottom",
      horizontal: "center",
      vertical: "bottom"
    },
    style: {
      variant: "minimal",
      theme: "light",
      textSize: "sm",
      radius: "none",
      shadow: "md",
      animation: "slide"
    },
    buttons: {
      acceptAll: {
        text: "Accept All",
        style: "primary",
        action: "accept-all"
      },
      rejectAll: {
        text: "Reject All",
        style: "outline",
        action: "reject-all"
      },
      manage: {
        text: "Preferences",
        style: "ghost",
        action: "manage"
      }
    },
    storage: {
      type: "localStorage",
      key: "cookie-consent",
      expiryDays: 365
    },
    dismissible: false,
    showBackdrop: false
  },
  // Variants Configuration
  variants: cookieConsentVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    categories: true,
    buttons: true,
    positioning: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss"],
  responsive: true,
  requiredProps: [],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "\u{1F36A} Cookie Consent",
      description: "We use cookies and similar technologies to help personalize content, tailor and measure ads, and provide a better experience. By clicking accept, you agree to this, as outlined in our Cookie Policy.",
      categories: defaultCategories,
      position: {
        type: "bottom",
        horizontal: "center",
        vertical: "bottom"
      },
      style: {
        variant: "detailed",
        theme: "light",
        textSize: "sm",
        radius: "lg",
        shadow: "xl",
        animation: "slide",
        background: "solid"
      },
      buttons: {
        acceptAll: {
          text: "Accept All Cookies",
          style: "primary",
          icon: `<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>`,
          action: "accept-all"
        },
        rejectAll: {
          text: "Reject Optional",
          style: "secondary",
          action: "reject-all"
        },
        manage: {
          text: "Manage Preferences",
          style: "link",
          icon: `<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>`,
          action: "manage"
        }
      },
      legalLinks: {
        privacyPolicy: {
          text: "Privacy Policy",
          url: "/privacy-policy",
          target: "_blank"
        },
        cookiePolicy: {
          text: "Cookie Policy",
          url: "/cookie-policy",
          target: "_blank"
        }
      },
      logo: {
        src: "/logo.svg",
        alt: "Company Logo",
        width: 120,
        height: 40
      },
      showDetails: false,
      showCookieCount: true,
      showLastUpdated: true,
      lastUpdated: "2024-01-15",
      dismissible: false,
      showBackdrop: false,
      compliance: {
        gdpr: true,
        ccpa: false,
        requireConsent: true
      },
      storage: {
        type: "localStorage",
        key: "cookie-consent-preferences",
        expiryDays: 365,
        domain: ".example.com",
        path: "/",
        secure: true,
        sameSite: "lax"
      },
      analytics: {
        enabled: true,
        googleAnalytics: "G-XXXXXXXXXX",
        googleTagManager: "GTM-XXXXXX"
      }
    },
    containerClasses: "fixed inset-x-0 bottom-0 z-50",
    description: "GDPR/CCPA compliant cookie consent banner with granular control"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["cookie", "consent", "gdpr", "ccpa", "privacy", "banner", "compliance"]
};

export { cookieConsentComponent, cookieConsentExamples, cookieConsentTemplate, cookieConsentVariants, defaultCategories };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map