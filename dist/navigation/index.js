// navigation/footer/variants.ts
var layoutVariants = {
  standard: {
    container: "bg-background border-t border-border",
    sections: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8",
    section: "space-y-4",
    bottom: "border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0",
    copyright: "text-sm text-muted-foreground"
  },
  minimal: {
    container: "bg-background border-t border-border",
    sections: "flex flex-col md:flex-row md:items-center md:justify-between space-y-6 md:space-y-0 mb-6",
    section: "space-y-2",
    bottom: "border-t border-border pt-6 text-center",
    copyright: "text-xs text-muted-foreground"
  },
  centered: {
    container: "bg-background border-t border-border text-center",
    sections: "max-w-2xl mx-auto space-y-8 mb-8",
    section: "space-y-4",
    bottom: "border-t border-border pt-8",
    copyright: "text-sm text-muted-foreground"
  },
  split: {
    container: "bg-background border-t border-border",
    sections: "grid grid-cols-1 lg:grid-cols-2 gap-12 mb-8",
    section: "space-y-4",
    bottom: "border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0",
    copyright: "text-sm text-muted-foreground"
  },
  stacked: {
    container: "bg-background border-t border-border",
    sections: "space-y-12 mb-12",
    section: "max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8",
    bottom: "border-t border-border pt-8 text-center",
    copyright: "text-sm text-muted-foreground"
  },
  sidebar: {
    container: "bg-background border-t border-border",
    sections: "grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8",
    section: "lg:col-span-1 space-y-4",
    bottom: "border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0",
    copyright: "text-sm text-muted-foreground"
  },
  newsletter: {
    container: "bg-background border-t border-border",
    sections: "max-w-4xl mx-auto text-center space-y-8 mb-12",
    section: "space-y-6",
    bottom: "border-t border-border pt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left",
    copyright: "text-sm text-muted-foreground md:col-span-3 text-center pt-8 border-t border-border"
  },
  compact: {
    container: "bg-background border-t border-border py-4",
    sections: "flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0",
    section: "flex items-center space-x-6",
    bottom: "hidden",
    copyright: "text-xs text-muted-foreground"
  },
  extended: {
    container: "bg-background border-t border-border",
    sections: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12",
    section: "space-y-4",
    bottom: "space-y-8",
    copyright: "text-sm text-muted-foreground text-center pt-8 border-t border-border"
  },
  creative: {
    container: "bg-gradient-to-br from-primary/5 via-background to-secondary/5 border-t border-border",
    sections: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8",
    section: "space-y-4 p-6 bg-background/50 backdrop-blur-sm rounded-xl border border-border/50",
    bottom: "border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0",
    copyright: "text-sm text-muted-foreground"
  }
};
var styleVariants = {
  modern: {
    container: "transition-all duration-300",
    section: "group",
    sectionTitle: "font-semibold text-foreground mb-4 group-hover:text-primary transition-colors",
    link: "text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center space-x-2",
    social: "text-muted-foreground hover:text-primary transition-colors duration-200 transform hover:scale-110",
    newsletter: "space-y-4",
    copyright: "text-muted-foreground"
  },
  classic: {
    container: "shadow-inner bg-gray-50",
    section: "",
    sectionTitle: "font-bold text-gray-900 mb-4 uppercase tracking-wide text-sm",
    link: "text-gray-600 hover:text-gray-900 transition-colors duration-200 border-b border-transparent hover:border-gray-300",
    social: "text-gray-600 hover:text-blue-600 transition-colors duration-200",
    newsletter: "space-y-4 bg-white p-6 rounded border shadow-sm",
    copyright: "text-gray-500 text-xs"
  },
  minimal: {
    container: "border-0",
    section: "",
    sectionTitle: "font-medium text-foreground mb-4 text-sm tracking-wide",
    link: "text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm",
    social: "text-muted-foreground hover:text-foreground transition-colors duration-200",
    newsletter: "space-y-3",
    copyright: "text-muted-foreground text-xs"
  },
  corporate: {
    container: "bg-slate-900 text-white shadow-2xl",
    section: "",
    sectionTitle: "font-bold text-white mb-4 uppercase tracking-wider text-sm",
    link: "text-slate-300 hover:text-white transition-colors duration-200 font-medium",
    social: "text-slate-300 hover:text-white transition-colors duration-200",
    newsletter: "space-y-4 bg-slate-800 p-6 rounded-lg",
    copyright: "text-slate-400 text-sm"
  },
  creative: {
    container: "bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden",
    section: "relative z-10",
    sectionTitle: "font-black text-white mb-4 text-lg bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent",
    link: "text-purple-200 hover:text-white transition-all duration-300 transform hover:translate-x-1",
    social: "text-purple-200 hover:text-pink-400 transition-all duration-300 transform hover:scale-125",
    newsletter: "space-y-4 bg-black/20 backdrop-blur p-6 rounded-xl border border-white/10",
    copyright: "text-purple-300 text-sm"
  },
  tech: {
    container: "bg-black text-green-400 font-mono border-t-4 border-green-400",
    section: "",
    sectionTitle: "font-bold text-green-400 mb-4 uppercase tracking-widest text-xs",
    link: "text-green-300 hover:text-green-400 transition-colors duration-200 font-mono text-sm",
    social: "text-green-300 hover:text-green-400 transition-colors duration-200",
    newsletter: "space-y-4 bg-gray-900 p-6 rounded border border-green-400",
    copyright: "text-green-500 text-xs font-mono"
  },
  elegant: {
    container: "bg-gray-50 text-gray-800 shadow-inner",
    section: "",
    sectionTitle: "font-light text-gray-900 mb-6 text-lg tracking-wide",
    link: "text-gray-600 hover:text-gray-900 transition-colors duration-300 font-light",
    social: "text-gray-600 hover:text-gray-900 transition-all duration-300 transform hover:scale-105",
    newsletter: "space-y-6 bg-white p-8 rounded-lg shadow-sm border",
    copyright: "text-gray-500 text-sm font-light"
  },
  bold: {
    container: "bg-yellow-400 text-black font-black shadow-2xl",
    section: "",
    sectionTitle: "font-black text-black mb-4 uppercase tracking-widest text-sm",
    link: "text-black hover:text-gray-800 transition-colors duration-200 font-bold uppercase text-xs tracking-wider",
    social: "text-black hover:text-gray-800 transition-colors duration-200",
    newsletter: "space-y-4 bg-black text-yellow-400 p-6 rounded-lg",
    copyright: "text-gray-800 text-sm font-bold"
  }
};
var themeVariants = {
  light: {
    container: "bg-white text-gray-900",
    background: "bg-white",
    text: "text-gray-900",
    accent: "text-blue-600",
    border: "border-gray-200",
    input: "bg-white border-gray-300 text-gray-900"
  },
  dark: {
    container: "bg-gray-900 text-white",
    background: "bg-gray-900",
    text: "text-white",
    accent: "text-blue-400",
    border: "border-gray-700",
    input: "bg-gray-800 border-gray-700 text-white"
  },
  primary: {
    container: "bg-primary text-primary-foreground",
    background: "bg-primary",
    text: "text-primary-foreground",
    accent: "text-primary-foreground/80",
    border: "border-primary-foreground/20",
    input: "bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground"
  },
  neutral: {
    container: "bg-gray-100 text-gray-800",
    background: "bg-gray-100",
    text: "text-gray-800",
    accent: "text-gray-600",
    border: "border-gray-300",
    input: "bg-white border-gray-300 text-gray-800"
  },
  gradient: {
    container: "bg-gradient-to-br from-blue-600 via-purple-700 to-blue-800 text-white",
    background: "bg-gradient-to-br from-blue-600 via-purple-700 to-blue-800",
    text: "text-white",
    accent: "text-blue-200",
    border: "border-white/20",
    input: "bg-white/10 border-white/20 text-white placeholder-white/70"
  },
  contrast: {
    container: "bg-black text-white",
    background: "bg-black",
    text: "text-white",
    accent: "text-yellow-400",
    border: "border-white",
    input: "bg-white text-black border-white"
  },
  monochrome: {
    container: "bg-gray-900 text-gray-100",
    background: "bg-gray-900",
    text: "text-gray-100",
    accent: "text-white",
    border: "border-gray-600",
    input: "bg-gray-800 border-gray-600 text-gray-100"
  },
  branded: {
    container: "bg-background text-foreground",
    background: "bg-background",
    text: "text-foreground",
    accent: "text-primary",
    border: "border-border",
    input: "bg-background border-border text-foreground"
  }
};
var spacingVariants = {
  tight: {
    top: "pt-8",
    bottom: "pb-8",
    sections: "space-y-6",
    section: "px-4"
  },
  normal: {
    top: "pt-16",
    bottom: "pb-16",
    sections: "space-y-8",
    section: "px-4 sm:px-6 lg:px-8"
  },
  relaxed: {
    top: "pt-20",
    bottom: "pb-20",
    sections: "space-y-12",
    section: "px-6 sm:px-8 lg:px-12"
  },
  loose: {
    top: "pt-24",
    bottom: "pb-24",
    sections: "space-y-16",
    section: "px-8 sm:px-12 lg:px-16"
  }
};
var newsletterVariants = {
  inline: {
    container: "flex flex-col sm:flex-row gap-2",
    input: "flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary",
    button: "px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap"
  },
  stacked: {
    container: "space-y-3",
    input: "w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary",
    button: "w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
  },
  minimal: {
    container: "space-y-2",
    input: "w-full px-3 py-2 border-0 border-b-2 border-border bg-transparent focus:outline-none focus:border-primary",
    button: "text-primary hover:text-primary/80 transition-colors font-medium"
  }
};
var socialIconVariants = {
  circle: "w-10 h-10 rounded-full flex items-center justify-center border border-border hover:border-primary transition-colors",
  square: "w-10 h-10 rounded-lg flex items-center justify-center border border-border hover:border-primary transition-colors",
  minimal: "w-6 h-6 text-muted-foreground hover:text-primary transition-colors",
  filled: "w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
};
var trustBadgeVariants = {
  grid: "grid grid-cols-2 md:grid-cols-4 gap-4 items-center",
  inline: "flex flex-wrap items-center justify-center gap-6",
  stacked: "space-y-4"
};
var paymentMethodVariants = {
  cards: "flex flex-wrap items-center gap-2",
  list: "grid grid-cols-4 md:grid-cols-8 gap-2",
  minimal: "flex items-center space-x-4"
};
var backToTopVariants = {
  circle: "fixed bottom-6 right-6 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50",
  square: "fixed bottom-6 right-6 w-12 h-12 bg-primary text-primary-foreground rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50",
  minimal: "fixed bottom-6 right-6 text-primary hover:text-primary/80 transition-colors z-50"
};
var footerVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  spacing: spacingVariants
};

// navigation/footer/template.ts
function generateIcon(iconName, className = "w-5 h-5") {
  const icons = {
    "mail": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 7.89a1 1 0 001.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    "phone": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`,
    "map-pin": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
    "clock": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    "external-link": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`,
    "chevron-up": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/></svg>`,
    "arrow-up": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 11l5-5m0 0l5 5m-5-5v12"/></svg>`,
    "globe": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s1.343-9 3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>`,
    "dollar-sign": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/></svg>`,
    "shield-check": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
    "heart": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`,
    "building": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
    "users": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m9 5.197v1M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
    "home": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`,
    "info": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    "book-open": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
    "help-circle": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
  };
  return icons[iconName] || icons["info"];
}
function generateSocialIcon(platform, className = "w-5 h-5") {
  const icons = {
    "facebook": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    "twitter": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>`,
    "instagram": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-2.508 0-4.54-2.032-4.54-4.54s2.032-4.54 4.54-4.54 4.54 2.032 4.54 4.54-2.032 4.54-4.54 4.54zm7.519 0c-2.508 0-4.54-2.032-4.54-4.54s2.032-4.54 4.54-4.54 4.54 2.032 4.54 4.54-2.032 4.54-4.54 4.54z"/></svg>`,
    "linkedin": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    "youtube": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    "github": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
    "discord": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/></svg>`,
    "tiktok": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>`,
    "pinterest": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378 0 0-.599 2.282-.744 2.84-.282 1.084-1.064 2.456-1.549 3.235C9.584 23.815 10.77 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-12.014C24.007 5.367 18.641.001 12.017.001z"/></svg>`,
    "snapchat": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.620 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zm5.904 16.742c-.164-.174-.36-.31-.576-.4-.467-.195-.735-.252-.996-.3l-.144-.027c-.268-.049-.536-.098-.706-.228-.14-.107-.207-.25-.189-.403.023-.199.111-.369.248-.477.164-.13.358-.196.55-.196.048 0 .097.003.145.009.337.042.618.18.818.401.067.074.12.139.163.194.086.111.146.187.228.187.043 0 .089-.02.133-.058.133-.114.146-.366.025-.728-.226-.679-.917-1.116-1.747-1.106-.83.01-1.496.458-1.681 1.131-.061.221-.046.443.044.625.089.181.237.316.415.379.178.063.368.056.538-.02.068-.031.131-.073.185-.126.132-.129.2-.312.183-.494-.013-.139-.063-.265-.141-.362-.079-.098-.183-.165-.293-.189-.11-.024-.224-.006-.318.051-.094.057-.163.147-.195.252-.031.105-.025.218.017.317.041.099.115.183.207.237.092.054.202.077.309.064.107-.013.208-.064.285-.144.077-.08.127-.184.141-.295.014-.111-.014-.224-.078-.316-.064-.092-.158-.158-.264-.186-.106-.028-.217-.015-.313.036-.096.051-.174.131-.22.226-.046.095-.06.203-.039.305.021.102.075.193.152.259.077.066.173.104.272.107.099.003.197-.029.277-.091.08-.062.141-.149.172-.248.031-.099.032-.205.003-.306-.029-.101-.087-.191-.166-.256-.079-.065-.178-.103-.279-.106-.101-.003-.201.029-.285.091-.084.062-.148.149-.182.248-.034.099-.038.207-.011.307.027.100.082.188.159.249.077.061.172.093.268.090.096-.003.189-.040.262-.105.073-.065.125-.155.147-.253.022-.098.014-.2-.023-.291-.037-.091-.102-.168-.184-.217-.082-.049-.178-.069-.272-.056-.094.013-.183.055-.252.118-.069.063-.116.147-.134.237-.018.090-.007.183.030.264.037.081.098.148.173.188.075.040.161.051.243.031.082-.020.156-.066.209-.129.053-.063.084-.142.088-.223.004-.081-.022-.161-.073-.224-.051-.063-.123-.108-.203-.127-.080-.019-.164-.013-.238.017-.074.030-.137.080-.180.143-.043.063-.065.138-.062.214.003.076.031.148.079.207.048.059.115.103.189.124.074.021.151.019.224-.006.073-.025.137-.070.183-.128.046-.058.072-.129.074-.202.002-.073-.020-.145-.062-.203-.042-.058-.102-.100-.169-.118-.067-.018-.137-.012-.199.017-.062.029-.115.076-.149.134-.034.058-.048.125-.040.191.008.066.034.127.074.175.040.048.094.081.152.093.058.012.118.004.171-.023.053-.027.096-.070.122-.122.026-.052.033-.112.020-.168-.013-.056-.042-.106-.083-.143-.041-.037-.094-.059-.149-.062-.055-.003-.111.012-.158.042-.047.030-.084.074-.105.126-.021.052-.025.109-.011.162.014.053.043.099.082.133.039.034.088.056.140.062.052.006.105-.006.151-.034.046-.028.082-.070.102-.119.020-.049.023-.103.008-.154-.015-.051-.046-.094-.087-.124-.041-.030-.092-.047-.145-.048-.053-.001-.106.014-.151.042-.045.028-.080.070-.099.119-.019.049-.021.103-.006.152.015.049.045.091.085.120.040.029.090.044.141.042.051-.002.100-.021.140-.054.040-.033.068-.078.081-.128.013-.050.010-.103-.008-.151-.018-.048-.050-.089-.090-.117-.040-.028-.089-.042-.139-.039-.050.003-.098.022-.136.054-.038.032-.065.076-.076.125-.011.049-.005.101.017.146.022.045.058.082.101.105.043.023.093.033.143.028.050-.005.096-.027.130-.062.034-.035.055-.081.059-.129.004-.048-.010-.096-.039-.134-.029-.038-.070-.064-.115-.074-.045-.010-.092-.003-.132.019-.040.022-.071.058-.088.100-.017.042-.021.089-.011.133.010.044.033.084.066.112.033.028.074.044.117.045.043.001.085-.013.118-.039.033-.026.056-.062.065-.102.009-.040.004-.082-.014-.119-.018-.037-.047-.067-.082-.085-.035-.018-.075-.025-.115-.019-.040.006-.076.025-.105.053-.029.028-.048.065-.054.105-.006.040.001.081.020.116.019.035.047.063.082.080.035.017.075.023.114.016.039-.007.074-.026.101-.055.027-.029.045-.066.050-.106.005-.040-.002-.081-.020-.116-.018-.035-.046-.063-.080-.080-.034-.017-.073-.023-.112-.016-.039.007-.073.026-.100.054-.027.028-.045.065-.050.104-.005.039.002.079.019.114.017.035.044.062.078.078.034.016.072.021.110.014.038-.007.072-.025.098-.052.026-.027.043-.062.048-.100.005-.038-.001-.077-.017-.111-.016-.034-.042-.061-.074-.076-.032-.015-.069-.019-.105-.011-.036.008-.068.026-.092.051-.024.025-.039.058-.043.093-.004.035.002.071.017.102.015.031.038.057.067.074.029.017.063.025.097.022.034-.003.066-.017.091-.041.025-.024.042-.055.048-.089.006-.034.001-.069-.014-.100-.015-.031-.040-.056-.070-.071-.030-.015-.064-.020-.098-.014-.034.006-.065.022-.088.045-.023.023-.038.053-.042.085-.004.032.002.065.017.094.015.029.038.052.066.066.028.014.060.018.091.011.031-.007.058-.023.078-.046.020-.023.032-.052.034-.082.002-.030-.003-.060-.015-.086-.012-.026-.031-.047-.054-.061-.023-.014-.050-.020-.077-.017-.027.003-.052.014-.072.032-.020.018-.034.042-.039.068-.005.026-.001.053.011.077.012.024.030.043.052.055.022.012.047.016.072.011.025-.005.047-.018.063-.037.016-.019.026-.043.028-.068.002-.025-.002-.050-.012-.072-.010-.022-.026-.040-.046-.052-.020-.012-.043-.017-.066-.013-.023.004-.044.015-.060.032-.016.017-.027.038-.030.061-.003.023 0 .047.009.068.009.021.023.038.041.049.018.011.039.015.060.010.021-.005.040-.016.054-.032.014-.016.023-.036.025-.057.002-.021-.001-.042-.010-.061-.009-.019-.023-.034-.040-.044-.017-.010-.037-.014-.057-.010-.020.004-.038.014-.051.029-.013.015-.021.034-.023.054-.002.020.001.040.009.058.008.018.021.032.037.041.016.009.035.012.054.008.019-.004.036-.014.048-.028.012-.014.019-.032.020-.050.001-.018-.002-.036-.008-.053-.006-.017-.017-.030-.030-.039-.013-.009-.029-.012-.045-.008-.016.004-.030.012-.041.024-.011.012-.017.027-.018.043-.001.016.001.032.007.046.006.014.015.026.027.034.012.008.026.010.040.006.014-.004.026-.012.035-.023.009-.011.014-.025.015-.039.001-.014-.001-.028-.006-.041-.005-.013-.013-.024-.024-.031-.011-.007-.024-.009-.037-.006-.013.003-.024.010-.032.020-.008.010-.012.022-.013.035-.001.013.001.026.005.038.004.012.011.022.020.029.009.007.020.009.032.005.012-.004.022-.011.029-.020.007-.009.011-.020.012-.032.001-.012-.001-.024-.005-.035-.004-.011-.011-.020-.020-.026-.009-.006-.020-.008-.031-.005-.011.003-.021.009-.028.017-.007.008-.011.018-.012.029 0 .011.001.022.004.032.003.010.009.018.017.024.008.006.018.008.028.005.010-.003.019-.009.025-.017.006-.008.009-.017.010-.027 0-.010-.001-.020-.004-.029-.003-.009-.008-.016-.015-.021-.007-.005-.016-.007-.025-.005-.009.002-.017.007-.023.014-.006.007-.009.015-.009.024 0 .009.001.018.003.026.002.008.006.015.012.020.006.005.013.006.021.004.008-.002.015-.007.020-.013.005-.006.007-.014.008-.022 0-.008-.001-.016-.003-.023-.002-.007-.006-.013-.011-.017-.005-.004-.012-.005-.018-.003-.006.002-.012.006-.016.011-.004.005-.006.012-.006.019 0 .007.001.014.003.020.002.006.005.011.009.015.004.004.009.005.015.003.006-.002.011-.005.014-.010.003-.005.005-.011.005-.017 0-.006-.001-.012-.002-.017-.001-.005-.004-.009-.007-.012-.003-.003-.007-.004-.011-.002-.004.002-.008.004-.010.008-.002.004-.003.008-.003.013 0 .005 0 .010.002.014.002.004.004.007.007.009.003.002.007.003.010.002.003-.001.006-.003.008-.006.002-.003.003-.007.003-.011 0-.004 0-.008-.001-.011-.001-.003-.002-.006-.004-.008-.002-.002-.005-.003-.008-.001-.003.002-.005.003-.006.006-.001.003-.002.006-.002.009 0 .003 0 .006.001.009.001.003.002.005.004.006.002.001.004.002.007.001.003 0 .005-.002.006-.004.001-.002.002-.005.002-.008 0-.003 0-.005-.001-.007 0-.002-.001-.004-.003-.005-.002-.001-.004-.001-.006 0-.002.001-.003.002-.004.004 0 .002-.001.004-.001.006 0 .002 0 .004.001.006 0 .002.001.003.002.004.001.001.003.001.004 0 .001 0 .003-.001.004-.002 0-.002.001-.004.001-.005 0-.002 0-.003 0-.004 0-.001-.001-.002-.001-.003-.001 0-.002 0-.003 0-.001 0-.002.001-.002.002 0 .001 0 .003 0 .004 0 .001 0 .002.001.003 0 0 .002 0 .003 0 .001 0 .002 0 .002-.001 0-.001 0-.002 0-.003 0-.001 0-.001 0-.002 0 0-.001-.001-.001-.001 0 0-.001 0-.002 0 0 0-.001 0-.001.001 0 .001 0 .001 0 .002 0 0 0 .001.001.001 0 0 .001 0 .001 0 .001 0 .001 0 .001 0 0 0 0-.001 0-.001 0 0 0 0 0-.001 0 0 0 0-.001 0 0 0 0 0-.001 0 0 0 0 0 0 0 0 0 0 .001 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0"/></svg>`
  };
  return icons[platform] || icons["instagram"];
}
function generateLogo(logo, className = "") {
  if (!logo) return "";
  let logoContent = "";
  switch (logo.type) {
    case "text":
      logoContent = `<span class="font-bold text-xl ${logo.className || ""}">${logo.text || "Company"}</span>`;
      break;
    case "image":
      logoContent = `<img src="${logo.src}" alt="${logo.alt || "Logo"}" class="${className} ${logo.className || ""}" ${logo.width ? `width="${logo.width}"` : ""} ${logo.height ? `height="${logo.height}"` : ""}>`;
      break;
    case "svg":
      logoContent = logo.svg || "";
      break;
    default:
      logoContent = `<span class="font-bold text-xl">Company</span>`;
  }
  return logoContent;
}
function generateFooterSection(section, style) {
  const styleConfig = styleVariants[style];
  return `
    <div class="${styleConfig.section} ${section.className || ""}">
      <h3 class="${styleConfig.sectionTitle}">
        ${section.icon ? generateIcon(section.icon, "w-5 h-5 inline mr-2") : ""}
        ${section.title}
      </h3>
      ${section.description ? `<p class="text-sm text-muted-foreground mb-4">${section.description}</p>` : ""}
      <ul class="space-y-3">
        ${section.links.map((link) => `
          <li>
            ${generateFooterLink(link, style)}
          </li>
        `).join("")}
      </ul>
    </div>
  `;
}
function generateFooterLink(link, style) {
  const styleConfig = styleVariants[style];
  let linkClasses = styleConfig.link;
  if (link.featured) linkClasses += " font-semibold";
  let linkContent = `
    <span class="flex items-center">
      ${link.icon ? generateIcon(link.icon, "w-4 h-4") : ""}
      <span>${link.label}</span>
      ${link.external ? generateIcon("external-link", "w-3 h-3 ml-1") : ""}
    </span>
  `;
  if (link.href) {
    return `
      <a href="${link.href}" 
         class="${linkClasses} ${link.className || ""}"
         ${link.target ? `target="${link.target}"` : ""}
         ${link.onClick ? `onclick="${link.onClick}"` : ""}>
        ${linkContent}
      </a>
    `;
  } else {
    return `
      <button class="${linkClasses} ${link.className || ""}" 
              ${link.onClick ? `onclick="${link.onClick}"` : ""}>
        ${linkContent}
      </button>
    `;
  }
}
function generateSocialLinks(social, iconStyle = "minimal") {
  if (!social || social.length === 0) return "";
  const iconVariant = socialIconVariants[iconStyle];
  return `
    <div class="flex items-center space-x-4">
      ${social.map((link) => `
        <a href="${link.href}" 
           class="${iconVariant}"
           title="${link.label || link.platform}"
           target="_blank"
           rel="noopener noreferrer">
          ${generateSocialIcon(link.platform, "w-5 h-5")}
          ${link.showLabel ? `<span class="ml-2 text-sm">${link.label || link.platform}</span>` : ""}
          ${link.followCount ? `<span class="ml-1 text-xs text-muted-foreground">${link.followCount}</span>` : ""}
        </a>
      `).join("")}
    </div>
  `;
}
function generateNewsletterForm(newsletter, style = "inline") {
  if (!newsletter?.enabled) return "";
  const formVariant = newsletterVariants[style];
  return `
    <div class="space-y-4">
      ${newsletter.title ? `<h3 class="font-semibold text-lg">${newsletter.title}</h3>` : ""}
      ${newsletter.description ? `<p class="text-muted-foreground">${newsletter.description}</p>` : ""}
      
      <form action="${newsletter.action || "/newsletter"}" method="post" class="${formVariant.container}">
        <input type="email" 
               name="${newsletter.inputName || "email"}"
               placeholder="${newsletter.placeholder || "Enter your email"}"
               class="${formVariant.input}"
               required>
        <button type="submit" class="${formVariant.button}">
          ${newsletter.buttonText || "Subscribe"}
        </button>
      </form>
      
      ${newsletter.showPrivacy ? `
        <p class="text-xs text-muted-foreground">
          ${newsletter.frequency ? `${newsletter.frequency}. ` : ""}
          ${newsletter.privacyLink ? `By subscribing, you agree to our <a href="${newsletter.privacyLink}" class="underline hover:no-underline">Privacy Policy</a>.` : "We respect your privacy."}
        </p>
      ` : ""}
    </div>
  `;
}
function generateAppDownloads(apps) {
  if (!apps || apps.length === 0) return "";
  return `
    <div class="space-y-4">
      <h3 class="font-semibold">Download Our App</h3>
      <div class="flex flex-wrap gap-3">
        ${apps.map((app) => `
          <a href="${app.href}" 
             target="_blank" 
             rel="noopener noreferrer"
             class="block hover:opacity-80 transition-opacity">
            ${app.badge ? `<img src="${app.badge}" alt="Download on ${app.platform}" class="h-10 w-auto">` : `<div class="bg-black text-white px-4 py-2 rounded text-sm font-medium">
                ${app.label || `Download for ${app.platform}`}
              </div>`}
          </a>
        `).join("")}
      </div>
      ${apps.some((app) => app.qrCode) ? `
        <div class="flex items-center space-x-4">
          <span class="text-sm text-muted-foreground">Scan to download:</span>
          ${apps.filter((app) => app.qrCode).map((app) => `
            <img src="${app.qrCode}" alt="QR code for ${app.platform}" class="w-16 h-16">
          `).join("")}
        </div>
      ` : ""}
    </div>
  `;
}
function generateTrustBadges(badges, layout = "inline") {
  if (!badges || badges.length === 0) return "";
  const layoutVariant = trustBadgeVariants[layout];
  return `
    <div class="${layoutVariant}">
      ${badges.map((badge) => `
        ${badge.href ? `<a href="${badge.href}" target="_blank" rel="noopener noreferrer" class="block hover:opacity-80 transition-opacity">
            <img src="${badge.image}" alt="${badge.alt}" class="h-8 w-auto">
          </a>` : `<img src="${badge.image}" alt="${badge.alt}" class="h-8 w-auto">`}
      `).join("")}
    </div>
  `;
}
function generatePaymentMethods(methods, layout = "cards") {
  if (!methods || methods.length === 0) return "";
  const layoutVariant = paymentMethodVariants[layout];
  return `
    <div class="space-y-2">
      <span class="text-sm text-muted-foreground">We accept:</span>
      <div class="${layoutVariant}">
        ${methods.map((method) => `
          <div class="bg-white p-2 rounded border border-border flex items-center justify-center">
            ${generateIcon(method.icon, "w-6 h-6 text-gray-600")}
          </div>
        `).join("")}
      </div>
    </div>
  `;
}
function generateCompanyInfo(company, style) {
  if (!company) return "";
  return `
    <div class="space-y-4">
      ${company.logo ? generateLogo(company.logo, "h-8 w-auto mb-4") : ""}
      ${company.name ? `<h3 class="font-semibold text-lg">${company.name}</h3>` : ""}
      ${company.description ? `<p class="text-muted-foreground">${company.description}</p>` : ""}
      
      ${company.address ? `
        <div class="space-y-2">
          <div class="flex items-start space-x-2">
            ${generateIcon("map-pin", "w-4 h-4 mt-0.5 text-muted-foreground")}
            <div class="text-sm text-muted-foreground">
              ${company.address.street ? `<div>${company.address.street}</div>` : ""}
              <div>
                ${company.address.city ? company.address.city : ""}${company.address.state ? `, ${company.address.state}` : ""} ${company.address.zip || ""}
              </div>
              ${company.address.country ? `<div>${company.address.country}</div>` : ""}
            </div>
          </div>
        </div>
      ` : ""}
      
      ${company.contact ? `
        <div class="space-y-2">
          ${company.contact.phone ? `
            <div class="flex items-center space-x-2">
              ${generateIcon("phone", "w-4 h-4 text-muted-foreground")}
              <a href="tel:${company.contact.phone}" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                ${company.contact.phone}
              </a>
            </div>
          ` : ""}
          ${company.contact.email ? `
            <div class="flex items-center space-x-2">
              ${generateIcon("mail", "w-4 h-4 text-muted-foreground")}
              <a href="mailto:${company.contact.email}" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                ${company.contact.email}
              </a>
            </div>
          ` : ""}
        </div>
      ` : ""}
      
      ${company.hours ? `
        <div class="space-y-1">
          <div class="flex items-center space-x-2">
            ${generateIcon("clock", "w-4 h-4 text-muted-foreground")}
            <span class="text-sm font-medium text-muted-foreground">Business Hours</span>
          </div>
          <div class="text-sm text-muted-foreground ml-6">
            ${company.hours.weekdays ? `<div>Mon-Fri: ${company.hours.weekdays}</div>` : ""}
            ${company.hours.weekends ? `<div>Sat-Sun: ${company.hours.weekends}</div>` : ""}
            ${company.hours.timezone ? `<div class="text-xs">${company.hours.timezone}</div>` : ""}
          </div>
        </div>
      ` : ""}
    </div>
  `;
}
function generateBackToTop(style = "circle") {
  const buttonVariant = backToTopVariants[style];
  return `
    <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})" 
            class="${buttonVariant} hidden"
            id="back-to-top"
            aria-label="Back to top">
      ${generateIcon("chevron-up", "w-5 h-5")}
    </button>
    
    <script>
      window.addEventListener('scroll', function() {
        const backToTop = document.getElementById('back-to-top');
        if (window.pageYOffset > 300) {
          backToTop.classList.remove('hidden');
        } else {
          backToTop.classList.add('hidden');
        }
      });
    </script>
  `;
}
function footerTemplate(props) {
  const {
    company,
    sections = [],
    social = [],
    newsletter,
    appDownloads = [],
    variant = "standard",
    style = "modern",
    theme = "light",
    copyright,
    copyrightYear,
    legal = [],
    languages,
    currencies,
    trustBadges = [],
    paymentMethods = [],
    awards = [],
    backToTop = false,
    maxWidth = "xl",
    centered = false,
    animated = true,
    enableHover = true,
    showSeparator = true,
    sticky = false,
    spacing,
    responsive,
    analytics,
    containerClassName = "",
    sectionClassName = "",
    linkClassName = "",
    socialClassName = "",
    newsletterClassName = "",
    copyrightClassName = "",
    seo,
    sectionId = "footer"
  } = props;
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const themeConfig = themeVariants[theme];
  const spacingConfig = spacing ? spacingVariants[spacing.top || "normal"] : spacingVariants.normal;
  let containerClasses = `${layoutConfig.container} ${themeConfig.container} ${styleConfig.container}`;
  if (sticky) containerClasses += " sticky bottom-0 z-40";
  if (animated) containerClasses += " transition-all duration-300";
  const currentYear = copyrightYear || (/* @__PURE__ */ new Date()).getFullYear().toString();
  const copyrightText = copyright || `\xA9 ${currentYear} ${company?.name || "Company Name"}. All rights reserved.`;
  return `
    <footer class="${containerClasses} ${containerClassName}" 
            ${sectionId ? `id="${sectionId}"` : ""}
            ${seo?.organizationSchema ? 'itemscope itemtype="https://schema.org/Organization"' : ""}>
      
      <div class="max-w-${maxWidth} mx-auto ${spacingConfig.section} ${spacingConfig.top} ${spacingConfig.bottom}">
        
        <!-- Main Footer Content -->
        <div class="${layoutConfig.sections}">
          
          <!-- Company Information -->
          ${company ? `
            <div class="${sectionClassName}">
              ${generateCompanyInfo(company)}
            </div>
          ` : ""}
          
          <!-- Footer Sections -->
          ${sections.map((section) => `
            <div class="${sectionClassName}">
              ${generateFooterSection(section, style)}
            </div>
          `).join("")}
          
          <!-- Newsletter Signup -->
          ${newsletter?.enabled ? `
            <div class="${sectionClassName} ${newsletterClassName}">
              ${generateNewsletterForm(newsletter, variant === "newsletter" ? "stacked" : "inline")}
            </div>
          ` : ""}
          
          <!-- App Downloads -->
          ${appDownloads.length > 0 ? `
            <div class="${sectionClassName}">
              ${generateAppDownloads(appDownloads)}
            </div>
          ` : ""}
          
        </div>
        
        <!-- Trust Badges & Certifications -->
        ${trustBadges.length > 0 || paymentMethods.length > 0 || awards.length > 0 ? `
          <div class="border-t border-border pt-8 mt-8 space-y-6">
            ${trustBadges.length > 0 ? `
              <div>
                <h4 class="text-sm font-medium text-muted-foreground mb-4">Trusted by</h4>
                ${generateTrustBadges(trustBadges, "inline")}
              </div>
            ` : ""}
            
            ${paymentMethods.length > 0 ? generatePaymentMethods(paymentMethods, "cards") : ""}
            
            ${awards.length > 0 ? `
              <div>
                <h4 class="text-sm font-medium text-muted-foreground mb-4">Awards & Recognition</h4>
                <div class="flex flex-wrap items-center gap-4">
                  ${awards.map((award) => `
                    ${award.href ? `<a href="${award.href}" target="_blank" rel="noopener noreferrer" class="block hover:opacity-80 transition-opacity">
                        <img src="${award.image}" alt="${award.alt}" class="h-12 w-auto">
                        ${award.year ? `<div class="text-xs text-center text-muted-foreground mt-1">${award.year}</div>` : ""}
                      </a>` : `<div>
                        <img src="${award.image}" alt="${award.alt}" class="h-12 w-auto">
                        ${award.year ? `<div class="text-xs text-center text-muted-foreground mt-1">${award.year}</div>` : ""}
                      </div>`}
                  `).join("")}
                </div>
              </div>
            ` : ""}
          </div>
        ` : ""}
        
        <!-- Bottom Section -->
        <div class="${layoutConfig.bottom}">
          
          <!-- Copyright -->
          <div class="${layoutConfig.copyright} ${copyrightClassName}">
            ${copyrightText}
          </div>
          
          <!-- Legal Links -->
          ${legal.length > 0 ? `
            <div class="flex flex-wrap items-center space-x-6">
              ${legal.map((link) => generateFooterLink(link, style)).join("")}
            </div>
          ` : ""}
          
          <!-- Language & Currency Selectors -->
          <div class="flex items-center space-x-4">
            ${languages?.enabled ? `
              <div class="relative">
                <button class="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ${generateIcon("globe", "w-4 h-4")}
                  <span>${languages.current}</span>
                  ${generateIcon("chevron-up", "w-3 h-3")}
                </button>
                <!-- Language dropdown would be here -->
              </div>
            ` : ""}
            
            ${currencies?.enabled ? `
              <div class="relative">
                <button class="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ${generateIcon("dollar-sign", "w-4 h-4")}
                  <span>${currencies.current}</span>
                  ${generateIcon("chevron-up", "w-3 h-3")}
                </button>
                <!-- Currency dropdown would be here -->
              </div>
            ` : ""}
          </div>
          
          <!-- Social Media Links -->
          ${social.length > 0 ? `
            <div class="${socialClassName}">
              ${generateSocialLinks(social, "minimal")}
            </div>
          ` : ""}
          
        </div>
        
      </div>
      
    </footer>
    
    <!-- Back to Top Button -->
    ${backToTop ? generateBackToTop("circle") : ""}
    
    ${analytics?.trackLinkClick ? `
      <script>
        document.querySelectorAll('footer a').forEach(link => {
          link.addEventListener('click', () => {
            gtag?.('event', 'footer_link_click', {
              'link_text': link.textContent?.trim(),
              'link_url': link.href
            });
          });
        });
      </script>
    ` : ""}
    
    ${analytics?.trackNewsletterSignup ? `
      <script>
        document.querySelector('footer form')?.addEventListener('submit', () => {
          gtag?.('event', 'newsletter_signup', {
            'form_location': 'footer'
          });
        });
      </script>
    ` : ""}
  `;
}

// navigation/footer/index.ts
var footerComponent = {
  // Basic Information
  id: "nx-navigation-footer",
  label: "Footer Navigation",
  category: "navigation",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="22" height="3" x="1" y="3" rx="0.5"/>
    <rect width="22" height="3" x="1" y="9" rx="0.5"/>
    <rect width="22" height="3" x="1" y="15" rx="0.5"/>
  </svg>`,
  description: "Professional footer sections with multi-column layouts, newsletter integration, social links, and comprehensive site information",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive footer navigation component designed for modern websites and applications. Features multiple layout variants (standard, minimal, centered, split, stacked, sidebar, newsletter, compact, extended, creative), extensive customization options, newsletter signup forms, social media integration, company information display, app download links, trust badges, payment methods, and advanced responsive design. Perfect for corporate websites, e-commerce platforms, SaaS applications, and professional web projects.",
    keywords: [
      // Primary keywords
      "footer",
      "navigation",
      "site-footer",
      "page-footer",
      "bottom-nav",
      "footbar",
      // Layout keywords
      "footer-layout",
      "footer-design",
      "multi-column-footer",
      "footer-sections",
      "footer-columns",
      "footer-grid",
      "footer-structure",
      "footer-organization",
      // Content keywords
      "company-info",
      "contact-info",
      "site-links",
      "footer-links",
      "footer-menu",
      "legal-links",
      "privacy-policy",
      "terms-service",
      "footer-content",
      // Newsletter keywords
      "newsletter-signup",
      "email-subscription",
      "newsletter-form",
      "email-capture",
      "mailing-list",
      "newsletter-integration",
      "email-marketing",
      "subscriber-form",
      // Social media keywords
      "social-links",
      "social-media",
      "social-icons",
      "social-integration",
      "social-platforms",
      "social-networking",
      "follow-us",
      "social-presence",
      // Business keywords
      "contact-information",
      "business-info",
      "company-details",
      "office-address",
      "phone-number",
      "email-address",
      "business-hours",
      "location-info",
      // E-commerce keywords
      "payment-methods",
      "trust-badges",
      "security-badges",
      "certifications",
      "awards",
      "payment-icons",
      "secure-checkout",
      "payment-options",
      // App keywords
      "app-download",
      "mobile-app",
      "app-store",
      "google-play",
      "download-links",
      "qr-code",
      "app-badges",
      "mobile-download",
      // Legal keywords
      "copyright",
      "legal-notice",
      "terms-conditions",
      "privacy-policy",
      "disclaimer",
      "legal-information",
      "compliance",
      "gdpr",
      // International keywords
      "language-selector",
      "currency-selector",
      "localization",
      "internationalization",
      "multi-language",
      "multi-currency",
      "regional-settings",
      "locale-switcher",
      // Style keywords
      "modern-footer",
      "classic-footer",
      "minimal-footer",
      "corporate-footer",
      "creative-footer",
      "tech-footer",
      "elegant-footer",
      "bold-footer",
      // Theme keywords
      "light-footer",
      "dark-footer",
      "gradient-footer",
      "branded-footer",
      "contrast-footer",
      "monochrome-footer",
      "primary-footer",
      "neutral-footer",
      // Behavior keywords
      "sticky-footer",
      "back-to-top",
      "footer-animations",
      "hover-effects",
      "responsive-footer",
      "mobile-footer",
      "adaptive-footer",
      "flexible-footer",
      // SEO keywords
      "seo-footer",
      "structured-data",
      "schema-markup",
      "footer-seo",
      "search-engine",
      "crawlable-footer",
      "sitemap-footer",
      "indexed-links",
      // Accessibility keywords
      "accessible-footer",
      "screen-reader",
      "keyboard-navigation",
      "aria-footer",
      "semantic-footer",
      "inclusive-design",
      "wcag-compliant",
      "a11y-footer",
      // Analytics keywords
      "footer-tracking",
      "analytics-footer",
      "conversion-tracking",
      "click-tracking",
      "newsletter-tracking",
      "social-tracking",
      "link-analytics",
      "footer-metrics"
    ],
    useCases: [
      "website-footer",
      "site-footer",
      "page-footer",
      "app-footer",
      "bottom-navigation",
      "site-info",
      "contact-footer",
      "business-footer",
      "company-footer",
      "corporate-footer",
      "ecommerce-footer",
      "landing-footer"
    ],
    styles: [
      "modern",
      "classic",
      "minimal",
      "corporate",
      "creative",
      "tech",
      "elegant",
      "bold",
      "professional",
      "sleek"
    ],
    variants: [
      // Layout variants
      "standard",
      "minimal",
      "centered",
      "split",
      "stacked",
      "sidebar",
      "newsletter",
      "compact",
      "extended",
      "creative",
      // Style variants
      "modern",
      "classic",
      "minimal",
      "corporate",
      "creative",
      "tech",
      "elegant",
      "bold",
      // Theme variants
      "light",
      "dark",
      "primary",
      "neutral",
      "gradient",
      "contrast",
      "monochrome",
      "branded",
      // Feature variants
      "with-newsletter",
      "with-social",
      "with-contact",
      "with-apps",
      "with-trust-badges",
      "with-payments",
      "with-language",
      "with-back-to-top"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [
      "nx-navigation-header",
      "nx-forms-newsletter",
      "nx-forms-contact"
    ],
    intents: [
      "Add footer navigation",
      "Create website footer",
      "Add site footer",
      "Create page footer",
      "Add bottom navigation",
      "Create footer section",
      "Add company footer",
      "Create business footer",
      "Add contact footer",
      "Create info footer",
      "Add newsletter footer",
      "Create subscription footer",
      "Add social footer",
      "Create social links",
      "Add footer links",
      "Create footer menu",
      "Add footer columns",
      "Create multi-column footer",
      "Add responsive footer",
      "Create mobile footer",
      "Add sticky footer",
      "Create back to top",
      "Add copyright footer",
      "Create legal footer",
      "Add payment footer",
      "Create trust footer",
      "Add app footer",
      "Create download footer",
      "Add language footer",
      "Create international footer",
      "Add modern footer",
      "Create contemporary footer",
      "Add minimal footer",
      "Create clean footer",
      "Add corporate footer",
      "Create professional footer",
      "Add creative footer",
      "Create artistic footer",
      "Add tech footer",
      "Create technology footer",
      "Add elegant footer",
      "Create sophisticated footer",
      "Add bold footer",
      "Create impactful footer",
      "Add ecommerce footer",
      "Create shopping footer",
      "Add SaaS footer",
      "Create platform footer",
      "Add startup footer",
      "Create agency footer",
      "Add portfolio footer",
      "Create personal footer",
      "Add blog footer",
      "Create content footer"
    ],
    industries: [
      "technology",
      "saas",
      "startup",
      "enterprise",
      "corporate",
      "ecommerce",
      "retail",
      "finance",
      "healthcare",
      "education",
      "agency",
      "portfolio",
      "blog",
      "news",
      "media",
      "nonprofit",
      "government",
      "consulting",
      "service",
      "platform",
      "marketplace",
      "community",
      "social",
      "entertainment",
      "travel"
    ],
    contentTypes: [
      "site-navigation",
      "footer-menu",
      "company-info",
      "contact-details",
      "social-links",
      "newsletter-signup",
      "legal-links",
      "business-info",
      "footer-content",
      "site-links",
      "app-downloads",
      "trust-badges"
    ]
  },
  // Template & Rendering
  template: footerTemplate,
  // Default Props - User-friendly defaults
  defaultProps: {
    company: {
      name: "Your Company",
      description: "We create amazing products and services that help businesses grow and succeed in the digital world.",
      logo: {
        type: "text",
        text: "Your Company",
        className: "font-bold text-xl"
      },
      address: {
        street: "123 Business Street",
        city: "San Francisco",
        state: "CA",
        zip: "94107",
        country: "United States"
      },
      contact: {
        phone: "+1 (555) 123-4567",
        email: "hello@yourcompany.com"
      },
      hours: {
        weekdays: "9:00 AM - 6:00 PM",
        weekends: "Closed",
        timezone: "PST"
      }
    },
    sections: [
      {
        id: "product",
        title: "Product",
        links: [
          {
            id: "features",
            label: "Features",
            href: "/features"
          },
          {
            id: "pricing",
            label: "Pricing",
            href: "/pricing"
          },
          {
            id: "integrations",
            label: "Integrations",
            href: "/integrations"
          },
          {
            id: "api",
            label: "API",
            href: "/api",
            external: true
          },
          {
            id: "changelog",
            label: "Changelog",
            href: "/changelog"
          }
        ]
      },
      {
        id: "resources",
        title: "Resources",
        links: [
          {
            id: "documentation",
            label: "Documentation",
            href: "/docs",
            icon: "book-open"
          },
          {
            id: "help-center",
            label: "Help Center",
            href: "/help",
            icon: "help-circle"
          },
          {
            id: "blog",
            label: "Blog",
            href: "/blog"
          },
          {
            id: "community",
            label: "Community",
            href: "/community",
            external: true
          },
          {
            id: "status",
            label: "Status",
            href: "/status",
            external: true
          }
        ]
      },
      {
        id: "company",
        title: "Company",
        links: [
          {
            id: "about",
            label: "About Us",
            href: "/about"
          },
          {
            id: "careers",
            label: "Careers",
            href: "/careers",
            featured: true
          },
          {
            id: "news",
            label: "News",
            href: "/news"
          },
          {
            id: "investors",
            label: "Investors",
            href: "/investors"
          },
          {
            id: "contact",
            label: "Contact",
            href: "/contact"
          }
        ]
      }
    ],
    social: [
      {
        platform: "twitter",
        href: "https://twitter.com/yourcompany",
        label: "Twitter"
      },
      {
        platform: "linkedin",
        href: "https://linkedin.com/company/yourcompany",
        label: "LinkedIn"
      },
      {
        platform: "github",
        href: "https://github.com/yourcompany",
        label: "GitHub"
      },
      {
        platform: "youtube",
        href: "https://youtube.com/yourcompany",
        label: "YouTube"
      }
    ],
    newsletter: {
      enabled: true,
      title: "Stay Updated",
      description: "Get the latest news, updates, and insights delivered straight to your inbox.",
      placeholder: "Enter your email address",
      buttonText: "Subscribe",
      frequency: "Weekly newsletter",
      showPrivacy: true,
      privacyLink: "/privacy"
    },
    legal: [
      {
        id: "privacy",
        label: "Privacy Policy",
        href: "/privacy"
      },
      {
        id: "terms",
        label: "Terms of Service",
        href: "/terms"
      },
      {
        id: "cookies",
        label: "Cookie Policy",
        href: "/cookies"
      },
      {
        id: "security",
        label: "Security",
        href: "/security"
      }
    ],
    variant: "standard",
    style: "modern",
    theme: "light",
    copyright: "",
    showSeparator: true,
    maxWidth: "xl",
    centered: false,
    animated: true,
    enableHover: true,
    backToTop: true,
    spacing: {
      top: "normal",
      bottom: "normal",
      sections: "normal"
    },
    responsive: {
      mobile: {
        stackSections: true,
        hideNewsletter: false,
        hideSocial: false
      },
      tablet: {
        columns: 2,
        compactSpacing: false
      }
    },
    analytics: {
      trackLinkClick: true,
      trackNewsletterSignup: true,
      trackSocialClick: true,
      trackAppDownload: true
    },
    seo: {
      structuredData: true,
      organizationSchema: true,
      contactSchema: true
    },
    sectionId: "footer"
  },
  // Variants Configuration
  variants: footerVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    company: true,
    sections: true,
    social: true,
    newsletter: true,
    legal: true,
    apps: true,
    trustBadges: true,
    payments: true,
    responsive: true,
    animations: true,
    accessibility: true,
    analytics: true,
    seo: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss", "lucide-icons", "forms", "responsive-design"],
  responsive: true,
  requiredProps: [],
  // Preview Configuration
  preview: {
    demoProps: {
      company: {
        name: "Nexite",
        description: "The most powerful AI-powered website builder. Create stunning websites in minutes with our intelligent design system and comprehensive component library.",
        logo: {
          type: "text",
          text: "Nexite",
          className: "font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        },
        address: {
          street: "123 Innovation Drive",
          city: "San Francisco",
          state: "CA",
          zip: "94107",
          country: "United States"
        },
        contact: {
          phone: "+1 (555) 123-4567",
          email: "hello@nexite.com"
        },
        hours: {
          weekdays: "9:00 AM - 6:00 PM",
          weekends: "10:00 AM - 4:00 PM",
          timezone: "Pacific Time"
        }
      },
      sections: [
        {
          id: "product",
          title: "Product",
          description: "Powerful tools for modern websites",
          icon: "star",
          links: [
            {
              id: "ai-builder",
              label: "AI Website Builder",
              href: "/ai-builder",
              description: "Create websites with AI assistance",
              featured: true
            },
            {
              id: "templates",
              label: "Templates",
              href: "/templates",
              description: "Professional website templates"
            },
            {
              id: "components",
              label: "Components",
              href: "/components",
              description: "Reusable UI components"
            },
            {
              id: "hosting",
              label: "Hosting",
              href: "/hosting",
              description: "Fast and reliable hosting"
            },
            {
              id: "domains",
              label: "Domains",
              href: "/domains",
              description: "Custom domain names"
            }
          ]
        },
        {
          id: "solutions",
          title: "Solutions",
          description: "Tailored for your industry",
          icon: "briefcase",
          links: [
            {
              id: "business",
              label: "Business",
              href: "/solutions/business",
              description: "Professional business websites"
            },
            {
              id: "ecommerce",
              label: "E-commerce",
              href: "/solutions/ecommerce",
              description: "Online stores that convert"
            },
            {
              id: "portfolio",
              label: "Portfolio",
              href: "/solutions/portfolio",
              description: "Showcase your work"
            },
            {
              id: "blog",
              label: "Blog",
              href: "/solutions/blog",
              description: "Content publishing platform"
            },
            {
              id: "agency",
              label: "Agency",
              href: "/solutions/agency",
              description: "Tools for creative agencies"
            }
          ]
        },
        {
          id: "resources",
          title: "Resources",
          description: "Learn and get support",
          icon: "book-open",
          links: [
            {
              id: "documentation",
              label: "Documentation",
              href: "/docs",
              icon: "book-open"
            },
            {
              id: "tutorials",
              label: "Tutorials",
              href: "/tutorials",
              icon: "play-circle"
            },
            {
              id: "help-center",
              label: "Help Center",
              href: "/help",
              icon: "help-circle"
            },
            {
              id: "community",
              label: "Community",
              href: "/community",
              icon: "users",
              external: true
            },
            {
              id: "api",
              label: "API Reference",
              href: "/api",
              icon: "code",
              external: true
            }
          ]
        },
        {
          id: "company",
          title: "Company",
          description: "About Nexite",
          icon: "building",
          links: [
            {
              id: "about",
              label: "About Us",
              href: "/about"
            },
            {
              id: "careers",
              label: "Careers",
              href: "/careers",
              featured: true
            },
            {
              id: "news",
              label: "News",
              href: "/news"
            },
            {
              id: "blog",
              label: "Blog",
              href: "/blog"
            },
            {
              id: "contact",
              label: "Contact",
              href: "/contact"
            }
          ]
        }
      ],
      social: [
        {
          platform: "twitter",
          href: "https://twitter.com/nexite",
          label: "Twitter",
          followCount: "12.5K"
        },
        {
          platform: "linkedin",
          href: "https://linkedin.com/company/nexite",
          label: "LinkedIn",
          followCount: "8.2K"
        },
        {
          platform: "github",
          href: "https://github.com/nexite",
          label: "GitHub",
          followCount: "15.7K"
        },
        {
          platform: "youtube",
          href: "https://youtube.com/nexite",
          label: "YouTube",
          followCount: "25.3K"
        },
        {
          platform: "discord",
          href: "https://discord.gg/nexite",
          label: "Discord",
          followCount: "5.8K"
        }
      ],
      newsletter: {
        enabled: true,
        title: "Stay in the Loop",
        description: "Get the latest updates on new features, templates, and AI improvements delivered to your inbox.",
        placeholder: "Enter your email address",
        buttonText: "Subscribe",
        frequency: "Weekly newsletter, no spam",
        showPrivacy: true,
        privacyLink: "/privacy",
        successMessage: "Thanks for subscribing! Check your email to confirm."
      },
      appDownloads: [
        {
          platform: "ios",
          href: "https://apps.apple.com/app/nexite",
          label: "Download for iOS",
          badge: "/badges/app-store.png"
        },
        {
          platform: "android",
          href: "https://play.google.com/store/apps/details?id=com.nexite",
          label: "Download for Android",
          badge: "/badges/google-play.png"
        }
      ],
      trustBadges: [
        {
          name: "SOC 2 Certified",
          image: "/badges/soc2.png",
          alt: "SOC 2 Type II Certified"
        },
        {
          name: "GDPR Compliant",
          image: "/badges/gdpr.png",
          alt: "GDPR Compliant"
        },
        {
          name: "ISO 27001",
          image: "/badges/iso27001.png",
          alt: "ISO 27001 Certified"
        }
      ],
      paymentMethods: [
        {
          name: "Visa",
          icon: "credit-card",
          alt: "Visa"
        },
        {
          name: "MasterCard",
          icon: "credit-card",
          alt: "MasterCard"
        },
        {
          name: "American Express",
          icon: "credit-card",
          alt: "American Express"
        },
        {
          name: "PayPal",
          icon: "credit-card",
          alt: "PayPal"
        }
      ],
      legal: [
        {
          id: "privacy",
          label: "Privacy Policy",
          href: "/privacy"
        },
        {
          id: "terms",
          label: "Terms of Service",
          href: "/terms"
        },
        {
          id: "cookies",
          label: "Cookie Policy",
          href: "/cookies"
        },
        {
          id: "security",
          label: "Security",
          href: "/security"
        },
        {
          id: "acceptable-use",
          label: "Acceptable Use",
          href: "/acceptable-use"
        }
      ],
      languages: {
        enabled: true,
        current: "English",
        options: [
          { code: "en", name: "English", flag: "\u{1F1FA}\u{1F1F8}" },
          { code: "es", name: "Espa\xF1ol", flag: "\u{1F1EA}\u{1F1F8}" },
          { code: "fr", name: "Fran\xE7ais", flag: "\u{1F1EB}\u{1F1F7}" },
          { code: "de", name: "Deutsch", flag: "\u{1F1E9}\u{1F1EA}" },
          { code: "ja", name: "\u65E5\u672C\u8A9E", flag: "\u{1F1EF}\u{1F1F5}" }
        ]
      },
      currencies: {
        enabled: true,
        current: "USD",
        options: [
          { code: "USD", name: "US Dollar", symbol: "$" },
          { code: "EUR", name: "Euro", symbol: "\u20AC" },
          { code: "GBP", name: "British Pound", symbol: "\xA3" },
          { code: "JPY", name: "Japanese Yen", symbol: "\xA5" }
        ]
      },
      variant: "standard",
      style: "modern",
      theme: "light",
      copyright: "\xA9 2024 Nexite, Inc. All rights reserved.",
      showSeparator: true,
      maxWidth: "xl",
      centered: false,
      animated: true,
      enableHover: true,
      backToTop: true,
      spacing: {
        top: "normal",
        bottom: "normal",
        sections: "normal"
      },
      responsive: {
        mobile: {
          stackSections: true,
          hideNewsletter: false,
          hideSocial: false
        },
        tablet: {
          columns: 2,
          compactSpacing: false
        }
      },
      analytics: {
        trackLinkClick: true,
        trackNewsletterSignup: true,
        trackSocialClick: true,
        trackAppDownload: true
      },
      seo: {
        structuredData: true,
        organizationSchema: true,
        contactSchema: true
      }
    },
    containerClasses: "min-h-screen bg-background flex flex-col",
    description: "Professional footer navigation with multi-column layouts, newsletter signup, social links, and comprehensive site information"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["footer", "navigation", "newsletter", "social", "contact", "company", "responsive", "professional"]
};
var footer_default = footerComponent;

// navigation/header/variants.ts
var layoutVariants2 = {
  standard: {
    container: "w-full bg-background border-b border-border",
    inner: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
    logo: "flex items-center",
    nav: "hidden md:flex items-center space-x-8",
    cta: "hidden md:flex items-center space-x-4",
    mobile: "md:hidden flex items-center"
  },
  centered: {
    container: "w-full bg-background border-b border-border",
    inner: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-3 items-center",
    logo: "flex justify-center",
    nav: "hidden md:flex items-center justify-start space-x-6",
    cta: "hidden md:flex items-center justify-end space-x-4",
    mobile: "md:hidden flex items-center justify-end"
  },
  minimal: {
    container: "w-full bg-transparent",
    inner: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4",
    logo: "flex items-center",
    nav: "hidden md:flex items-center space-x-12 mx-auto",
    cta: "hidden md:flex items-center space-x-6",
    mobile: "md:hidden flex items-center"
  },
  mega: {
    container: "w-full bg-background shadow-sm",
    inner: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
    logo: "flex items-center",
    nav: "hidden lg:flex items-center space-x-8",
    cta: "hidden md:flex items-center space-x-4",
    mobile: "lg:hidden flex items-center"
  },
  sidebar: {
    container: "fixed inset-y-0 left-0 w-64 bg-background border-r border-border z-50",
    inner: "flex flex-col h-full",
    logo: "flex items-center p-6 border-b border-border",
    nav: "flex-1 overflow-y-auto py-6 px-3",
    cta: "p-6 border-t border-border",
    mobile: "lg:hidden p-4 border-b border-border"
  },
  split: {
    container: "w-full bg-background border-b border-border",
    inner: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center",
    logo: "flex items-center",
    nav: "hidden md:flex items-center space-x-8 mx-8 flex-1",
    cta: "flex items-center space-x-4",
    mobile: "md:hidden flex items-center"
  },
  transparent: {
    container: "w-full bg-transparent absolute top-0 left-0 right-0 z-50",
    inner: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
    logo: "flex items-center",
    nav: "hidden md:flex items-center space-x-8",
    cta: "hidden md:flex items-center space-x-4",
    mobile: "md:hidden flex items-center"
  },
  sticky: {
    container: "sticky top-0 w-full bg-background/95 backdrop-blur-lg border-b border-border/50 z-50",
    inner: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
    logo: "flex items-center",
    nav: "hidden md:flex items-center space-x-8",
    cta: "hidden md:flex items-center space-x-4",
    mobile: "md:hidden flex items-center"
  },
  compact: {
    container: "w-full bg-background border-b border-border",
    inner: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2",
    logo: "flex items-center",
    nav: "hidden md:flex items-center space-x-6",
    cta: "hidden md:flex items-center space-x-3",
    mobile: "md:hidden flex items-center"
  },
  extended: {
    container: "w-full bg-background border-b border-border",
    inner: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6",
    logo: "flex items-center",
    nav: "hidden md:flex items-center space-x-10",
    cta: "hidden md:flex items-center space-x-6",
    mobile: "md:hidden flex items-center"
  }
};
var styleVariants2 = {
  modern: {
    container: "transition-all duration-300",
    logo: "font-bold text-xl text-foreground hover:text-primary transition-colors",
    nav: "space-x-8",
    navItem: "text-muted-foreground hover:text-foreground transition-colors font-medium relative group",
    cta: "bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded-lg px-4 py-2 font-medium",
    mobile: "p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors",
    border: "border-border"
  },
  classic: {
    container: "shadow-sm",
    logo: "font-serif text-2xl text-gray-900 hover:text-blue-600 transition-colors",
    nav: "space-x-6",
    navItem: "text-gray-700 hover:text-gray-900 transition-colors font-medium border-b-2 border-transparent hover:border-blue-500",
    cta: "bg-blue-600 text-white hover:bg-blue-700 transition-colors rounded px-4 py-2 font-semibold",
    mobile: "p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors",
    border: "border-gray-200"
  },
  minimal: {
    container: "border-0",
    logo: "font-light text-xl text-foreground",
    nav: "space-x-12",
    navItem: "text-muted-foreground hover:text-foreground transition-colors font-light tracking-wide",
    cta: "text-foreground hover:text-primary transition-colors font-light underline-offset-4 hover:underline",
    mobile: "p-2 text-muted-foreground hover:text-foreground transition-colors",
    border: "border-transparent"
  },
  corporate: {
    container: "shadow-md bg-white",
    logo: "font-bold text-xl text-gray-900",
    nav: "space-x-8",
    navItem: "text-gray-700 hover:text-gray-900 transition-colors font-medium uppercase text-sm tracking-wider",
    cta: "bg-gray-900 text-white hover:bg-gray-800 transition-colors rounded px-6 py-2 font-semibold uppercase text-sm tracking-wider",
    mobile: "p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded transition-colors",
    border: "border-gray-300"
  },
  creative: {
    container: "bg-gradient-to-r from-purple-50 via-white to-blue-50 border-0",
    logo: "font-black text-xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent",
    nav: "space-x-8",
    navItem: "text-gray-700 hover:text-purple-600 transition-colors font-semibold relative group",
    cta: "bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all rounded-full px-6 py-2 font-bold shadow-lg",
    mobile: "p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors",
    border: "border-transparent"
  },
  tech: {
    container: "bg-black/5 backdrop-blur border-gray-200/20",
    logo: "font-mono text-xl text-foreground font-bold tracking-tighter",
    nav: "space-x-6",
    navItem: "text-muted-foreground hover:text-foreground transition-colors font-mono text-sm tracking-wide relative group",
    cta: "bg-foreground text-background hover:bg-foreground/90 transition-colors rounded px-4 py-2 font-mono text-sm font-bold tracking-wide",
    mobile: "p-2 text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded transition-colors",
    border: "border-border/50"
  },
  elegant: {
    container: "bg-white/95 backdrop-blur shadow-sm",
    logo: "font-serif text-2xl text-gray-900 italic",
    nav: "space-x-10",
    navItem: "text-gray-600 hover:text-gray-900 transition-colors font-light tracking-wide relative group",
    cta: "text-gray-900 hover:text-gray-600 transition-colors font-light border border-gray-300 hover:border-gray-900 rounded px-6 py-2 tracking-wide",
    mobile: "p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded transition-colors",
    border: "border-gray-100"
  },
  bold: {
    container: "bg-foreground text-background shadow-xl",
    logo: "font-black text-2xl text-background",
    nav: "space-x-8",
    navItem: "text-background/80 hover:text-background transition-colors font-bold uppercase text-sm tracking-widest",
    cta: "bg-background text-foreground hover:bg-background/90 transition-colors rounded px-6 py-3 font-black uppercase text-sm tracking-widest",
    mobile: "p-2 text-background/80 hover:text-background hover:bg-background/10 rounded transition-colors",
    border: "border-background/20"
  }
};
var themeVariants2 = {
  light: {
    container: "bg-white text-gray-900",
    background: "bg-white",
    text: "text-gray-900",
    accent: "text-blue-600",
    border: "border-gray-200",
    shadow: "shadow-sm"
  },
  dark: {
    container: "bg-gray-900 text-white",
    background: "bg-gray-900",
    text: "text-white",
    accent: "text-blue-400",
    border: "border-gray-700",
    shadow: "shadow-lg"
  },
  primary: {
    container: "bg-primary text-primary-foreground",
    background: "bg-primary",
    text: "text-primary-foreground",
    accent: "text-primary-foreground/80",
    border: "border-primary-foreground/20",
    shadow: "shadow-lg"
  },
  neutral: {
    container: "bg-gray-50 text-gray-900",
    background: "bg-gray-50",
    text: "text-gray-900",
    accent: "text-gray-600",
    border: "border-gray-300",
    shadow: "shadow-sm"
  },
  gradient: {
    container: "bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white",
    background: "bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800",
    text: "text-white",
    accent: "text-blue-100",
    border: "border-white/20",
    shadow: "shadow-xl"
  },
  glass: {
    container: "bg-white/10 backdrop-blur-lg text-foreground border-white/20",
    background: "bg-white/10 backdrop-blur-lg",
    text: "text-foreground",
    accent: "text-primary",
    border: "border-white/20",
    shadow: "shadow-lg"
  },
  bordered: {
    container: "bg-background text-foreground border-2 border-primary",
    background: "bg-background",
    text: "text-foreground",
    accent: "text-primary",
    border: "border-primary",
    shadow: "shadow-none"
  },
  shadow: {
    container: "bg-background text-foreground",
    background: "bg-background",
    text: "text-foreground",
    accent: "text-primary",
    border: "border-transparent",
    shadow: "shadow-2xl"
  }
};
var spacingVariants2 = {
  tight: {
    x: "px-4",
    y: "py-2",
    nav: "space-x-4",
    cta: "space-x-2"
  },
  normal: {
    x: "px-4 sm:px-6 lg:px-8",
    y: "py-4",
    nav: "space-x-8",
    cta: "space-x-4"
  },
  relaxed: {
    x: "px-6 sm:px-8 lg:px-12",
    y: "py-6",
    nav: "space-x-10",
    cta: "space-x-6"
  },
  loose: {
    x: "px-8 sm:px-12 lg:px-16",
    y: "py-8",
    nav: "space-x-12",
    cta: "space-x-8"
  }
};
var logoVariants = {
  sm: "h-6 w-auto",
  md: "h-8 w-auto",
  lg: "h-10 w-auto",
  xl: "h-12 w-auto"
};
var mobileMenuVariants = {
  overlay: {
    container: "fixed inset-0 z-50",
    backdrop: "fixed inset-0 bg-black/50 transition-opacity",
    menu: "fixed inset-y-0 right-0 max-w-sm w-full bg-background shadow-xl transform transition-transform translate-x-0"
  },
  slide: {
    container: "fixed inset-0 z-50",
    backdrop: "fixed inset-0 bg-black/30 transition-opacity",
    menu: "fixed top-0 right-0 h-full w-80 bg-background shadow-2xl transform transition-transform translate-x-0"
  },
  push: {
    container: "relative z-50",
    backdrop: "hidden",
    menu: "w-full bg-background border-t border-border transform transition-all"
  },
  drawer: {
    container: "fixed inset-0 z-50",
    backdrop: "fixed inset-0 bg-black/40 transition-opacity",
    menu: "fixed bottom-0 left-0 right-0 bg-background rounded-t-2xl shadow-2xl transform transition-transform translate-y-0"
  }
};
var navItemStates = {
  active: "text-foreground font-semibold",
  disabled: "text-muted-foreground/50 cursor-not-allowed",
  featured: "text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full"
};
var ctaVariants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90 transition-colors",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors",
  outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors",
  ghost: "hover:bg-accent hover:text-accent-foreground transition-colors"
};
var headerVariants = {
  layout: layoutVariants2,
  style: styleVariants2,
  theme: themeVariants2,
  spacing: spacingVariants2
};

// navigation/header/template.ts
function generateIcon2(iconName, className = "w-5 h-5") {
  const icons = {
    "menu": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    "x": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    "chevron-down": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>`,
    "search": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`,
    "user": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`,
    "shopping-bag": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 7a2 2 0 01-2 2H8a2 2 0 01-2-2L5 9z"/></svg>`,
    "globe": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>`,
    "external-link": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`,
    "bell": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>`,
    "star": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>`,
    "heart": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`,
    "home": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`,
    "settings": `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`
  };
  return icons[iconName] || icons["star"];
}
function generateSocialIcon2(platform, className = "w-5 h-5") {
  const icons = {
    "facebook": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    "twitter": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>`,
    "instagram": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-2.508 0-4.54-2.032-4.54-4.54s2.032-4.54 4.54-4.54 4.54 2.032 4.54 4.54-2.032 4.54-4.54 4.54zm7.519 0c-2.508 0-4.54-2.032-4.54-4.54s2.032-4.54 4.54-4.54 4.54 2.032 4.54 4.54-2.032 4.54-4.54 4.54z"/></svg>`,
    "linkedin": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    "youtube": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    "github": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
    "discord": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/></svg>`,
    "tiktok": `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>`
  };
  return icons[platform] || icons["star"];
}
function generateLogo2(logo, variant, style) {
  if (!logo) return "";
  const logoClasses = logoVariants[logo.className] || logoVariants.md;
  const styleConfig = styleVariants2[style];
  let logoContent = "";
  switch (logo.type) {
    case "text":
      logoContent = `<span class="${styleConfig.logo} ${logo.className || ""}">${logo.text || "Brand"}</span>`;
      break;
    case "image":
      logoContent = `<img src="${logo.src}" alt="${logo.alt || "Logo"}" class="${logoClasses} ${logo.className || ""}" ${logo.width ? `width="${logo.width}"` : ""} ${logo.height ? `height="${logo.height}"` : ""}>`;
      break;
    case "svg":
      logoContent = logo.svg || "";
      break;
    default:
      logoContent = `<span class="${styleConfig.logo}">Brand</span>`;
  }
  return logo.href ? `<a href="${logo.href}" class="flex items-center">${logoContent}</a>` : `<div class="flex items-center">${logoContent}</div>`;
}
function generateNavItem(item, style, activeItem) {
  const styleConfig = styleVariants2[style];
  const isActive = activeItem === item.id;
  const hasChildren = item.children && item.children.length > 0;
  let itemClasses = styleConfig.navItem;
  if (isActive) itemClasses += " " + navItemStates.active;
  if (item.disabled) itemClasses += " " + navItemStates.disabled;
  if (item.featured) itemClasses = navItemStates.featured;
  let itemContent = `
    <span class="flex items-center space-x-2">
      ${item.icon ? generateIcon2(item.icon, "w-4 h-4") : ""}
      <span>${item.label}</span>
      ${item.badge ? `<span class="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">${item.badge}</span>` : ""}
      ${hasChildren ? generateIcon2("chevron-down", "w-4 h-4 ml-1") : ""}
      ${item.external ? generateIcon2("external-link", "w-3 h-3 ml-1") : ""}
    </span>
  `;
  if (item.href) {
    return `
      <a href="${item.href}" 
         class="${itemClasses}"
         ${item.target ? `target="${item.target}"` : ""}
         ${item.onClick ? `onclick="${item.onClick}"` : ""}>
        ${itemContent}
      </a>
    `;
  } else {
    return `
      <button class="${itemClasses}" ${item.onClick ? `onclick="${item.onClick}"` : ""}>
        ${itemContent}
      </button>
    `;
  }
}
function generateNavigation(nav, style, activeItem) {
  if (!nav || nav.length === 0) return "";
  return nav.map((item) => generateNavItem(item, style, activeItem)).join("");
}
function generateMegaMenuSection(section, style) {
  styleVariants2[style];
  return `
    <div class="p-6 ${section.featured ? "bg-accent/5" : ""}">
      <div class="flex items-center space-x-3 mb-4">
        ${section.icon ? generateIcon2(section.icon, "w-5 h-5 text-primary") : ""}
        <h3 class="font-semibold text-foreground">${section.title}</h3>
      </div>
      ${section.description ? `<p class="text-sm text-muted-foreground mb-4">${section.description}</p>` : ""}
      <div class="space-y-2">
        ${section.items.map((item) => `
          <a href="${item.href || "#"}" class="block p-2 rounded hover:bg-accent/50 transition-colors group">
            <div class="flex items-center space-x-3">
              ${item.icon ? generateIcon2(item.icon, "w-4 h-4 text-muted-foreground group-hover:text-primary") : ""}
              <div>
                <div class="font-medium text-foreground group-hover:text-primary">${item.label}</div>
                ${item.description ? `<div class="text-sm text-muted-foreground">${item.description}</div>` : ""}
              </div>
            </div>
          </a>
        `).join("")}
      </div>
      ${section.image ? `<img src="${section.image}" alt="${section.title}" class="w-full h-32 object-cover rounded mt-4">` : ""}
    </div>
  `;
}
function generateCTAButtons(cta, style) {
  if (!cta || cta.length === 0) return "";
  return cta.map((button) => {
    const buttonVariant = ctaVariants[button.variant] || ctaVariants.primary;
    const sizeClasses = button.size === "sm" ? "px-3 py-1.5 text-sm" : button.size === "lg" ? "px-6 py-3 text-lg" : "px-4 py-2";
    let buttonContent = `
      <span class="flex items-center space-x-2">
        ${button.icon && button.iconPosition === "left" ? generateIcon2(button.icon, "w-4 h-4") : ""}
        <span>${button.text}</span>
        ${button.icon && button.iconPosition === "right" ? generateIcon2(button.icon, "w-4 h-4") : ""}
        ${button.external ? generateIcon2("external-link", "w-3 h-3 ml-1") : ""}
      </span>
    `;
    if (button.href) {
      return `
        <a href="${button.href}" 
           class="${buttonVariant} ${sizeClasses} rounded-lg font-medium transition-all duration-200 ${button.className || ""}"
           ${button.onClick ? `onclick="${button.onClick}"` : ""}>
          ${buttonContent}
        </a>
      `;
    } else {
      return `
        <button class="${buttonVariant} ${sizeClasses} rounded-lg font-medium transition-all duration-200 ${button.className || ""}"
                ${button.onClick ? `onclick="${button.onClick}"` : ""}>
          ${buttonContent}
        </button>
      `;
    }
  }).join("");
}
function generateSocialLinks2(social) {
  if (!social || social.length === 0) return "";
  return `
    <div class="flex items-center space-x-4">
      ${social.map((link) => `
        <a href="${link.href}" 
           class="text-muted-foreground hover:text-foreground transition-colors"
           title="${link.label || link.platform}"
           target="_blank"
           rel="noopener noreferrer">
          ${generateSocialIcon2(link.platform, "w-5 h-5")}
          ${link.showLabel ? `<span class="ml-2 text-sm">${link.label || link.platform}</span>` : ""}
        </a>
      `).join("")}
    </div>
  `;
}
function generateSearchInput(search) {
  if (!search?.enabled) return "";
  return `
    <div class="relative">
      <form action="${search.action || "/search"}" method="get" class="relative">
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          ${generateIcon2("search", "w-4 h-4 text-muted-foreground")}
        </div>
        <input type="search" 
               name="${search.name || "q"}"
               placeholder="${search.placeholder || "Search..."}"
               class="block w-full pl-10 pr-3 py-2 border border-input bg-background rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
      </form>
      ${search.suggestions ? `
        <div class="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-lg shadow-lg z-50 hidden">
          ${search.popularSearches ? `
            <div class="p-4">
              <h4 class="text-sm font-medium text-foreground mb-2">Popular searches</h4>
              <div class="flex flex-wrap gap-2">
                ${search.popularSearches.map((term) => `
                  <button class="text-xs bg-accent text-accent-foreground px-2 py-1 rounded hover:bg-accent/80 transition-colors">
                    ${term}
                  </button>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      ` : ""}
    </div>
  `;
}
function generateMobileMenu(props) {
  const { mobile, nav, cta, social, logo } = props;
  if (!mobile?.enabled) return "";
  const menuVariant = mobileMenuVariants[mobile.style] || mobileMenuVariants.overlay;
  return `
    <!-- Mobile menu overlay -->
    <div class="${menuVariant.container} hidden" id="mobile-menu">
      ${mobile.style !== "push" ? `<div class="${menuVariant.backdrop}" onclick="closeMobileMenu()"></div>` : ""}
      
      <div class="${menuVariant.menu}">
        <!-- Mobile menu header -->
        <div class="flex items-center justify-between p-4 border-b border-border">
          ${mobile.showLogo && logo ? generateLogo2(logo, props.variant || "standard", props.style || "modern") : ""}
          <button onclick="closeMobileMenu()" class="p-2 text-muted-foreground hover:text-foreground transition-colors">
            ${generateIcon2("x", "w-6 h-6")}
          </button>
        </div>
        
        <!-- Mobile navigation -->
        ${nav ? `
          <nav class="flex-1 overflow-y-auto p-4">
            <div class="space-y-1">
              ${nav.map((item) => `
                <div>
                  ${generateNavItem(item, props.style || "modern", props.activeItem)}
                  ${item.children ? `
                    <div class="ml-4 mt-2 space-y-1 border-l border-border pl-4">
                      ${item.children.map((child) => generateNavItem(child, props.style || "modern", props.activeItem)).join("")}
                    </div>
                  ` : ""}
                </div>
              `).join("")}
            </div>
          </nav>
        ` : ""}
        
        <!-- Mobile menu footer -->
        <div class="p-4 border-t border-border space-y-4">
          ${mobile.showCTA && cta ? generateCTAButtons(cta, props.style || "modern") : ""}
          ${mobile.showSocial && social ? generateSocialLinks2(social) : ""}
        </div>
      </div>
    </div>
    
    <script>
      function openMobileMenu() {
        document.getElementById('mobile-menu').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }
      
      function closeMobileMenu() {
        document.getElementById('mobile-menu').classList.add('hidden');
        document.body.style.overflow = 'auto';
      }
    </script>
  `;
}
function generateAnnouncementBar(announcement) {
  if (!announcement) return "";
  const variantClasses = {
    info: "bg-blue-50 text-blue-900 border-blue-200",
    warning: "bg-yellow-50 text-yellow-900 border-yellow-200",
    success: "bg-green-50 text-green-900 border-green-200",
    error: "bg-red-50 text-red-900 border-red-200"
  };
  const classes = variantClasses[announcement.variant || "info"];
  return `
    <div class="w-full ${classes} border-b px-4 py-2" id="announcement-bar">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <div class="flex-1 text-center">
          ${announcement.href ? `<a href="${announcement.href}" class="hover:underline font-medium">${announcement.text}</a>` : `<span class="font-medium">${announcement.text}</span>`}
        </div>
        ${announcement.dismissible ? `
          <button onclick="document.getElementById('announcement-bar').style.display='none'" 
                  class="ml-4 text-current hover:opacity-70 transition-opacity">
            ${generateIcon2("x", "w-4 h-4")}
          </button>
        ` : ""}
      </div>
    </div>
  `;
}
function headerTemplate(props) {
  const {
    logo,
    nav = [],
    sections = [],
    cta = [],
    social = [],
    search,
    variant = "standard",
    style = "modern",
    theme = "light",
    fixed = false,
    transparent = false,
    showSeparator = true,
    maxWidth = "xl",
    centered = false,
    height = "md",
    animated = true,
    enableHover = true,
    activeItem,
    breadcrumbs = false,
    announcement,
    language,
    account,
    cart,
    spacing,
    responsive,
    analytics,
    containerClassName = "",
    logoClassName = "",
    navClassName = "",
    ctaClassName = "",
    mobileClassName = "",
    seo,
    sectionId = "header"
  } = props;
  const layoutConfig = layoutVariants2[variant];
  const styleConfig = styleVariants2[style];
  const themeConfig = themeVariants2[theme];
  const spacingConfig = spacing ? spacingVariants2[spacing.x || "normal"] : spacingVariants2.normal;
  let containerClasses = `${layoutConfig.container} ${themeConfig.container} ${styleConfig.container}`;
  if (fixed) containerClasses += " fixed top-0 left-0 right-0 z-50";
  if (transparent) containerClasses += " bg-transparent";
  if (animated) containerClasses += " transition-all duration-300";
  return `
    ${announcement ? generateAnnouncementBar(announcement) : ""}
    
    <header class="${containerClasses} ${containerClassName}" 
            ${sectionId ? `id="${sectionId}"` : ""}
            ${seo?.ariaLabel ? `aria-label="${seo.ariaLabel}"` : ""}
            ${seo?.landmarkRole ? 'role="banner"' : ""}>
      
      ${seo?.skipLinks ? `
        <a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded z-50">
          Skip to main content
        </a>
      ` : ""}
      
      <div class="${layoutConfig.inner} ${spacingConfig.x} ${spacingConfig.y} flex items-center justify-between h-${height}">
        
        <!-- Logo -->
        <div class="${layoutConfig.logo} ${logoClassName}">
          ${generateLogo2(logo, variant, style)}
        </div>
        
        <!-- Desktop Navigation -->
        <nav class="${layoutConfig.nav} ${navClassName}" 
             ${seo?.ariaLabel ? `aria-label="Main navigation"` : ""}>
          ${generateNavigation(nav, style, activeItem)}
        </nav>
        
        <!-- Desktop Right Section -->
        <div class="hidden md:flex items-center space-x-6">
          <!-- Search -->
          ${search ? generateSearchInput(search) : ""}
          
          <!-- Language Selector -->
          ${language?.enabled ? `
            <div class="relative">
              <button class="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
                ${generateIcon2("globe", "w-4 h-4")}
                <span class="text-sm">${language.current}</span>
                ${generateIcon2("chevron-down", "w-3 h-3")}
              </button>
            </div>
          ` : ""}
          
          <!-- Account Menu -->
          ${account?.enabled ? `
            <div class="relative">
              <button class="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
                ${account.user?.avatar ? `<img src="${account.user.avatar}" alt="${account.user.name}" class="w-6 h-6 rounded-full">` : generateIcon2("user", "w-4 h-4")}
                ${account.user?.name ? `<span class="text-sm">${account.user.name}</span>` : ""}
                ${generateIcon2("chevron-down", "w-3 h-3")}
              </button>
            </div>
          ` : ""}
          
          <!-- Shopping Cart -->
          ${cart?.enabled ? `
            <div class="relative">
              <button class="text-muted-foreground hover:text-foreground transition-colors">
                ${generateIcon2("shopping-bag", "w-5 h-5")}
                ${cart.itemCount ? `<span class="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">${cart.itemCount}</span>` : ""}
              </button>
            </div>
          ` : ""}
          
          <!-- Social Links -->
          ${social.length > 0 ? generateSocialLinks2(social) : ""}
          
          <!-- CTA Buttons -->
          <div class="${layoutConfig.cta} ${ctaClassName}">
            ${generateCTAButtons(cta)}
          </div>
        </div>
        
        <!-- Mobile Menu Button -->
        <div class="${layoutConfig.mobile} ${mobileClassName}">
          <button onclick="openMobileMenu()" 
                  class="p-2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Open menu">
            ${generateIcon2("menu", "w-6 h-6")}
          </button>
        </div>
        
      </div>
      
      <!-- Mega Menu Sections -->
      ${sections.length > 0 ? `
        <div class="hidden lg:block absolute top-full left-0 right-0 bg-background border-t border-border shadow-xl z-40">
          <div class="max-w-7xl mx-auto grid grid-cols-${Math.min(sections.length, 4)} gap-0">
            ${sections.map((section) => generateMegaMenuSection(section, style)).join("")}
          </div>
        </div>
      ` : ""}
      
    </header>
    
    <!-- Mobile Menu -->
    ${generateMobileMenu(props)}
    
    ${analytics?.trackNavClick ? `
      <script>
        document.querySelectorAll('nav a').forEach(link => {
          link.addEventListener('click', () => {
            gtag?.('event', 'navigation_click', {
              'nav_item': link.textContent?.trim()
            });
          });
        });
      </script>
    ` : ""}
  `;
}

// navigation/header/index.ts
var headerComponent = {
  // Basic Information
  id: "nx-navigation-header",
  label: "Header Navigation",
  category: "navigation",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="22" height="3" x="1" y="3" rx="0.5"/>
    <rect width="22" height="3" x="1" y="9" rx="0.5"/>
    <rect width="22" height="3" x="1" y="15" rx="0.5"/>
  </svg>`,
  description: "Professional navigation headers with responsive design, mega menus, and comprehensive navigation features",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive header navigation component designed for modern websites and applications. Features multiple layout variants (standard, centered, minimal, mega, sidebar, split, transparent, sticky, compact, extended), extensive customization options, responsive mobile menus, mega menu support, logo configurations, CTA buttons, search functionality, social links, and advanced accessibility features. Perfect for corporate websites, SaaS platforms, e-commerce sites, and modern web applications.",
    keywords: [
      // Primary keywords
      "header",
      "navigation",
      "navbar",
      "menu",
      "nav",
      "topbar",
      // Layout keywords
      "header-layout",
      "navigation-layout",
      "navbar-design",
      "menu-design",
      "horizontal-nav",
      "vertical-nav",
      "sidebar-nav",
      "top-navigation",
      // Navigation types
      "main-navigation",
      "primary-navigation",
      "site-navigation",
      "website-header",
      "global-navigation",
      "page-header",
      "app-header",
      "site-header",
      // Mobile keywords
      "mobile-menu",
      "hamburger-menu",
      "responsive-nav",
      "mobile-navigation",
      "collapsible-menu",
      "drawer-menu",
      "overlay-menu",
      "mobile-first",
      // Mega menu keywords
      "mega-menu",
      "dropdown-menu",
      "multi-level-menu",
      "complex-navigation",
      "submenu",
      "nested-menu",
      "hierarchical-menu",
      "flyout-menu",
      // Style keywords
      "modern-header",
      "classic-navbar",
      "minimal-nav",
      "corporate-header",
      "creative-navigation",
      "tech-navbar",
      "elegant-header",
      "bold-navigation",
      // Features keywords
      "logo-header",
      "brand-header",
      "search-header",
      "cta-header",
      "social-header",
      "user-menu",
      "account-menu",
      "shopping-cart",
      // Behavior keywords
      "sticky-header",
      "fixed-header",
      "transparent-header",
      "scroll-header",
      "animated-nav",
      "hover-effects",
      "smooth-transitions",
      "interactive-menu",
      // Layout variants
      "standard",
      "centered",
      "minimal",
      "mega",
      "sidebar",
      "split",
      "transparent",
      "sticky",
      "compact",
      "extended",
      // Theme keywords
      "light-header",
      "dark-header",
      "gradient-header",
      "glass-header",
      "bordered-header",
      "shadow-header",
      "neutral-header",
      "primary-header",
      // Content keywords
      "multi-brand",
      "multilingual",
      "language-selector",
      "currency-selector",
      "notification-header",
      "announcement-bar",
      "breadcrumbs",
      "user-profile",
      // E-commerce keywords
      "ecommerce-header",
      "shopping-header",
      "cart-header",
      "wishlist-header",
      "compare-header",
      "currency-header",
      "store-header",
      "product-search",
      // Business keywords
      "business-header",
      "corporate-nav",
      "enterprise-header",
      "saas-header",
      "startup-nav",
      "agency-header",
      "portfolio-nav",
      "blog-header",
      // Accessibility keywords
      "accessible-nav",
      "screen-reader",
      "keyboard-navigation",
      "aria-nav",
      "semantic-nav",
      "focus-management",
      "skip-links",
      "landmark-nav",
      // SEO keywords
      "seo-header",
      "structured-data",
      "schema-nav",
      "semantic-html",
      "crawlable-nav",
      "indexed-menu",
      "sitemap-nav",
      "canonical-nav"
    ],
    useCases: [
      "website-header",
      "main-navigation",
      "app-navigation",
      "site-navbar",
      "global-header",
      "page-navigation",
      "menu-bar",
      "top-navigation",
      "primary-nav",
      "site-menu",
      "header-bar",
      "navigation-bar"
    ],
    styles: [
      "modern",
      "classic",
      "minimal",
      "corporate",
      "creative",
      "tech",
      "elegant",
      "bold",
      "professional",
      "sleek"
    ],
    variants: [
      // Layout variants
      "standard",
      "centered",
      "minimal",
      "mega",
      "sidebar",
      "split",
      "transparent",
      "sticky",
      "compact",
      "extended",
      // Style variants
      "modern",
      "classic",
      "minimal",
      "corporate",
      "creative",
      "tech",
      "elegant",
      "bold",
      // Theme variants
      "light",
      "dark",
      "neutral",
      "primary",
      "gradient",
      "glass",
      "bordered",
      "shadow",
      // Feature variants
      "with-search",
      "with-mega-menu",
      "with-cta",
      "with-social",
      "with-cart",
      "with-user-menu",
      "with-language",
      "with-notifications"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [
      "nx-navigation-footer"
    ],
    intents: [
      "Add header navigation",
      "Create website header",
      "Add navigation bar",
      "Create main menu",
      "Add responsive header",
      "Create navigation menu",
      "Add top navigation",
      "Create site header",
      "Add navbar component",
      "Create header bar",
      "Add mobile menu",
      "Create responsive navbar",
      "Add mega menu",
      "Create dropdown navigation",
      "Add sticky header",
      "Create fixed navigation",
      "Add transparent header",
      "Create overlay navigation",
      "Add search header",
      "Create header with search",
      "Add logo header",
      "Create brand navigation",
      "Add CTA header",
      "Create action navigation",
      "Add social header",
      "Create social navigation",
      "Add user menu",
      "Create account navigation",
      "Add shopping cart header",
      "Create ecommerce navigation",
      "Add language selector",
      "Create multilingual header",
      "Add announcement bar",
      "Create notification header",
      "Add breadcrumb navigation",
      "Create hierarchical nav",
      "Add sidebar navigation",
      "Create side menu",
      "Add corporate header",
      "Create business navigation",
      "Add modern navbar",
      "Create contemporary header",
      "Add minimal navigation",
      "Create clean header",
      "Add creative navbar",
      "Create artistic header",
      "Add tech navigation",
      "Create technology header",
      "Add elegant navbar",
      "Create sophisticated header",
      "Add bold navigation",
      "Create impactful header",
      "Add professional navbar",
      "Create enterprise header"
    ],
    industries: [
      "technology",
      "saas",
      "startup",
      "enterprise",
      "corporate",
      "ecommerce",
      "retail",
      "finance",
      "healthcare",
      "education",
      "agency",
      "portfolio",
      "blog",
      "news",
      "media",
      "nonprofit",
      "government",
      "consulting",
      "service",
      "platform",
      "marketplace",
      "community",
      "social",
      "entertainment",
      "travel"
    ],
    contentTypes: [
      "main-navigation",
      "primary-menu",
      "global-nav",
      "site-header",
      "app-navigation",
      "website-menu",
      "page-header",
      "top-bar",
      "navbar-content",
      "menu-structure",
      "navigation-links"
    ]
  },
  // Template & Rendering
  template: headerTemplate,
  // Default Props - User-friendly defaults
  defaultProps: {
    logo: {
      type: "text",
      text: "Brand",
      href: "/"
    },
    nav: [
      {
        id: "home",
        label: "Home",
        href: "/",
        icon: "home"
      },
      {
        id: "products",
        label: "Products",
        href: "/products",
        children: [
          {
            id: "web-apps",
            label: "Web Applications",
            href: "/products/web-apps",
            description: "Modern web applications and platforms"
          },
          {
            id: "mobile-apps",
            label: "Mobile Applications",
            href: "/products/mobile-apps",
            description: "iOS and Android mobile solutions"
          },
          {
            id: "api-tools",
            label: "API Tools",
            href: "/products/api-tools",
            description: "Developer tools and API services"
          }
        ]
      },
      {
        id: "solutions",
        label: "Solutions",
        href: "/solutions",
        children: [
          {
            id: "enterprise",
            label: "Enterprise",
            href: "/solutions/enterprise",
            description: "Scalable enterprise solutions"
          },
          {
            id: "startups",
            label: "Startups",
            href: "/solutions/startups",
            description: "Growth-focused startup tools"
          },
          {
            id: "agencies",
            label: "Agencies",
            href: "/solutions/agencies",
            description: "Agency management platforms"
          }
        ]
      },
      {
        id: "pricing",
        label: "Pricing",
        href: "/pricing"
      },
      {
        id: "docs",
        label: "Documentation",
        href: "/docs",
        icon: "book-open"
      },
      {
        id: "support",
        label: "Support",
        href: "/support",
        icon: "help-circle"
      }
    ],
    cta: [
      {
        text: "Sign In",
        href: "/login",
        variant: "ghost"
      },
      {
        text: "Get Started",
        href: "/signup",
        variant: "primary",
        icon: "arrow-right",
        iconPosition: "right"
      }
    ],
    search: {
      enabled: true,
      placeholder: "Search...",
      suggestions: true,
      popularSearches: ["Documentation", "API Reference", "Tutorials", "Examples"]
    },
    variant: "standard",
    style: "modern",
    theme: "light",
    fixed: false,
    transparent: false,
    showSeparator: true,
    maxWidth: "xl",
    centered: false,
    height: "md",
    animated: true,
    enableHover: true,
    mobile: {
      enabled: true,
      style: "overlay",
      direction: "right",
      showLogo: true,
      showSocial: false,
      showCTA: true
    },
    spacing: {
      x: "normal",
      y: "normal"
    },
    responsive: {
      mobile: {
        hideSearch: false,
        logoSize: "md"
      },
      tablet: {
        showFullNav: true,
        compactSpacing: false
      }
    },
    analytics: {
      trackNavClick: true,
      trackCTAClick: true,
      trackSearch: true,
      trackMobileMenu: true
    },
    seo: {
      skipLinks: true,
      ariaLabel: "Main navigation",
      landmarkRole: true
    },
    sectionId: "header"
  },
  // Variants Configuration
  variants: headerVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    logo: true,
    navigation: true,
    mobile: true,
    search: true,
    cta: true,
    social: true,
    responsive: true,
    animations: true,
    accessibility: true,
    analytics: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss", "lucide-icons", "mobile-menu", "responsive-design"],
  responsive: true,
  requiredProps: [],
  // Preview Configuration
  preview: {
    demoProps: {
      logo: {
        type: "text",
        text: "Nexite",
        href: "/",
        className: "text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
      },
      nav: [
        {
          id: "home",
          label: "Home",
          href: "/",
          icon: "home"
        },
        {
          id: "features",
          label: "Features",
          href: "/features",
          featured: true,
          children: [
            {
              id: "ai-builder",
              label: "AI Website Builder",
              href: "/features/ai-builder",
              description: "Create stunning websites with AI assistance",
              icon: "sparkles"
            },
            {
              id: "templates",
              label: "Professional Templates",
              href: "/features/templates",
              description: "Choose from hundreds of responsive templates",
              icon: "layout-template"
            },
            {
              id: "components",
              label: "Component Library",
              href: "/features/components",
              description: "Extensive library of reusable components",
              icon: "blocks"
            },
            {
              id: "hosting",
              label: "Fast Hosting",
              href: "/features/hosting",
              description: "Lightning-fast global CDN hosting",
              icon: "zap"
            }
          ]
        },
        {
          id: "solutions",
          label: "Solutions",
          href: "/solutions",
          children: [
            {
              id: "business",
              label: "Business",
              href: "/solutions/business",
              description: "Professional websites for growing businesses",
              icon: "briefcase"
            },
            {
              id: "ecommerce",
              label: "E-commerce",
              href: "/solutions/ecommerce",
              description: "Online stores that convert and scale",
              icon: "shopping-cart"
            },
            {
              id: "portfolio",
              label: "Portfolio",
              href: "/solutions/portfolio",
              description: "Showcase your work beautifully",
              icon: "image"
            },
            {
              id: "blog",
              label: "Blog",
              href: "/solutions/blog",
              description: "Content management made simple",
              icon: "pen-tool"
            }
          ]
        },
        {
          id: "pricing",
          label: "Pricing",
          href: "/pricing"
        },
        {
          id: "resources",
          label: "Resources",
          href: "/resources",
          children: [
            {
              id: "docs",
              label: "Documentation",
              href: "/docs",
              description: "Complete guides and API reference",
              icon: "book-open"
            },
            {
              id: "tutorials",
              label: "Tutorials",
              href: "/tutorials",
              description: "Step-by-step learning materials",
              icon: "play-circle"
            },
            {
              id: "community",
              label: "Community",
              href: "/community",
              description: "Connect with other creators",
              icon: "users"
            },
            {
              id: "blog-resources",
              label: "Blog",
              href: "/blog",
              description: "Latest news and insights",
              icon: "newspaper"
            }
          ]
        }
      ],
      cta: [
        {
          text: "Sign In",
          href: "/login",
          variant: "ghost",
          size: "md"
        },
        {
          text: "Start Building",
          href: "/signup",
          variant: "primary",
          size: "md",
          icon: "rocket",
          iconPosition: "right"
        }
      ],
      search: {
        enabled: true,
        placeholder: "Search documentation, templates...",
        suggestions: true,
        popularSearches: ["AI Builder", "Templates", "Components", "Hosting", "Pricing"]
      },
      social: [
        {
          platform: "github",
          href: "https://github.com/nexite",
          label: "GitHub"
        },
        {
          platform: "twitter",
          href: "https://twitter.com/nexite",
          label: "Twitter"
        },
        {
          platform: "discord",
          href: "https://discord.gg/nexite",
          label: "Discord"
        }
      ],
      variant: "standard",
      style: "modern",
      theme: "light",
      fixed: false,
      transparent: false,
      showSeparator: true,
      maxWidth: "xl",
      height: "md",
      animated: true,
      enableHover: true,
      activeItem: "home",
      mobile: {
        enabled: true,
        style: "overlay",
        direction: "right",
        showLogo: true,
        showSocial: true,
        showCTA: true
      },
      account: {
        enabled: false
      },
      cart: {
        enabled: false
      },
      language: {
        enabled: false
      },
      spacing: {
        x: "normal",
        y: "normal"
      },
      responsive: {
        mobile: {
          hideNav: false,
          hideSearch: false,
          hideCTA: false,
          logoSize: "md"
        },
        tablet: {
          showFullNav: true,
          compactSpacing: false
        }
      },
      analytics: {
        trackNavClick: true,
        trackCTAClick: true,
        trackSearch: true,
        trackMobileMenu: true
      },
      seo: {
        skipLinks: true,
        ariaLabel: "Main site navigation",
        landmarkRole: true
      },
      announcement: {
        text: "\u{1F389} New AI Website Builder now available - Start building for free!",
        href: "/ai-builder",
        variant: "info",
        dismissible: true
      }
    },
    containerClasses: "min-h-screen bg-background",
    description: "Professional header navigation with responsive design, mega menus, and comprehensive navigation features"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["header", "navigation", "navbar", "menu", "responsive", "mobile", "mega-menu", "professional"]
};
var header_default = headerComponent;

// navigation/mega-menu/variants.ts
var navigationStylePresets = {
  solid: {
    variant: "solid",
    colorScheme: "light",
    height: "md",
    shadow: "sm",
    border: "bottom",
    hoverEffect: "background",
    activeIndicator: "underline",
    menuAnimation: "fade",
    dropdownShadow: "lg"
  },
  minimal: {
    variant: "minimal",
    colorScheme: "light",
    height: "md",
    shadow: "none",
    border: "none",
    hoverEffect: "underline",
    activeIndicator: "underline",
    menuAnimation: "fade",
    dropdownShadow: "md"
  },
  glass: {
    variant: "glass",
    colorScheme: "dark",
    height: "lg",
    shadow: "md",
    border: "none",
    hoverEffect: "glow",
    activeIndicator: "pill",
    menuAnimation: "slide",
    dropdownShadow: "xl"
  },
  gradient: {
    variant: "gradient",
    colorScheme: "dark",
    height: "lg",
    shadow: "lg",
    border: "none",
    hoverEffect: "scale",
    activeIndicator: "background",
    menuAnimation: "scale",
    dropdownShadow: "xl"
  },
  outline: {
    variant: "outline",
    colorScheme: "light",
    height: "md",
    shadow: "none",
    border: "full",
    hoverEffect: "background",
    activeIndicator: "background",
    menuAnimation: "slide",
    dropdownShadow: "lg"
  },
  ghost: {
    variant: "ghost",
    colorScheme: "auto",
    height: "md",
    shadow: "none",
    border: "none",
    hoverEffect: "background",
    activeIndicator: "dot",
    menuAnimation: "fade",
    dropdownShadow: "md"
  }
};
var layoutPresets = {
  horizontal: {
    type: "horizontal",
    alignment: "left",
    sticky: true,
    transparent: false,
    fullWidth: false,
    mobileType: "drawer",
    mobileBreakpoint: "lg"
  },
  centered: {
    type: "centered",
    alignment: "center",
    sticky: false,
    transparent: false,
    fullWidth: false,
    mobileType: "fullscreen",
    mobileBreakpoint: "lg"
  },
  split: {
    type: "split",
    alignment: "justify",
    sticky: true,
    transparent: false,
    fullWidth: true,
    mobileType: "drawer",
    mobileBreakpoint: "lg"
  },
  vertical: {
    type: "vertical",
    alignment: "left",
    sticky: false,
    transparent: false,
    fullWidth: false,
    mobileType: "accordion",
    mobileBreakpoint: "md"
  },
  sidebar: {
    type: "sidebar",
    alignment: "left",
    sticky: true,
    transparent: false,
    fullWidth: false,
    mobileType: "drawer",
    mobileBreakpoint: "xl"
  }
};
var animationPresets = {
  none: {
    enabled: false,
    menuAnimation: "none",
    dropdownDelay: 0,
    hoverAnimation: false,
    mobileAnimation: "slide",
    scrollAnimation: false
  },
  subtle: {
    enabled: true,
    menuAnimation: "fade",
    dropdownDelay: 200,
    hoverAnimation: true,
    mobileAnimation: "slide",
    scrollAnimation: false
  },
  smooth: {
    enabled: true,
    menuAnimation: "slide",
    dropdownDelay: 300,
    hoverAnimation: true,
    mobileAnimation: "push",
    scrollAnimation: true
  },
  dynamic: {
    enabled: true,
    menuAnimation: "scale",
    dropdownDelay: 150,
    hoverAnimation: true,
    mobileAnimation: "reveal",
    scrollAnimation: true
  },
  energetic: {
    enabled: true,
    menuAnimation: "flip",
    dropdownDelay: 100,
    hoverAnimation: true,
    mobileAnimation: "slide",
    scrollAnimation: true
  }
};
var navigationVariantStyles = {
  solid: `
    bg-white dark:bg-gray-900
    border-b border-gray-200 dark:border-gray-800
  `,
  outline: `
    bg-transparent
    border border-gray-300 dark:border-gray-700
  `,
  ghost: `
    bg-transparent
  `,
  gradient: `
    bg-gradient-to-r from-purple-600 to-blue-600
    text-white
  `,
  glass: `
    bg-white/80 dark:bg-gray-900/80
    backdrop-blur-md
    border-b border-white/20
  `,
  minimal: `
    bg-white dark:bg-gray-900
  `
};
var menuItemStyles = {
  default: `
    px-4 py-2
    text-gray-700 dark:text-gray-300
    hover:text-primary dark:hover:text-primary
    transition-colors
  `,
  underline: `
    px-4 py-2
    text-gray-700 dark:text-gray-300
    hover:text-primary dark:hover:text-primary
    relative
    after:absolute after:bottom-0 after:left-0 after:right-0
    after:h-0.5 after:bg-primary
    after:scale-x-0 hover:after:scale-x-100
    after:transition-transform
  `,
  background: `
    px-4 py-2
    text-gray-700 dark:text-gray-300
    hover:bg-gray-100 dark:hover:bg-gray-800
    hover:text-primary dark:hover:text-primary
    rounded-lg
    transition-all
  `,
  pill: `
    px-4 py-2
    text-gray-700 dark:text-gray-300
    hover:bg-primary hover:text-white
    rounded-full
    transition-all
  `,
  glow: `
    px-4 py-2
    text-gray-700 dark:text-gray-300
    hover:text-primary dark:hover:text-primary
    hover:drop-shadow-[0_0_8px_rgba(var(--primary-rgb),0.5)]
    transition-all
  `
};
var dropdownStyles = {
  default: `
    bg-white dark:bg-gray-800
    border border-gray-200 dark:border-gray-700
    rounded-lg
    shadow-lg
  `,
  glass: `
    bg-white/95 dark:bg-gray-900/95
    backdrop-blur-md
    border border-white/20
    rounded-xl
    shadow-2xl
  `,
  minimal: `
    bg-white dark:bg-gray-800
    rounded-lg
    shadow-md
  `,
  gradient: `
    bg-gradient-to-br from-white to-gray-50
    dark:from-gray-800 dark:to-gray-900
    border border-gray-200 dark:border-gray-700
    rounded-xl
    shadow-xl
  `
};
var mobileMenuStyles = {
  drawer: `
    fixed top-0 h-full
    bg-white dark:bg-gray-900
    shadow-2xl
    transform transition-transform
  `,
  fullscreen: `
    fixed inset-0
    bg-white dark:bg-gray-900
    z-50
    transform transition-transform
  `,
  accordion: `
    bg-white dark:bg-gray-900
    border-t border-gray-200 dark:border-gray-800
  `,
  dropdown: `
    absolute top-full left-0 right-0
    bg-white dark:bg-gray-900
    border-b border-gray-200 dark:border-gray-800
    shadow-lg
  `
};
var badgeStyles = {
  default: "px-1.5 py-0.5 text-xs font-semibold rounded bg-gray-100 text-gray-700",
  new: "px-1.5 py-0.5 text-xs font-semibold rounded bg-green-100 text-green-700",
  hot: "px-1.5 py-0.5 text-xs font-semibold rounded bg-red-100 text-red-700",
  beta: "px-1.5 py-0.5 text-xs font-semibold rounded bg-blue-100 text-blue-700",
  pro: "px-1.5 py-0.5 text-xs font-semibold rounded bg-purple-100 text-purple-700"
};
var themeConfigs = {
  light: {
    container: "bg-white",
    text: "text-gray-900",
    muted: "text-gray-600",
    border: "border-gray-200",
    hover: "hover:bg-gray-50",
    dropdown: "bg-white"
  },
  dark: {
    container: "bg-gray-900",
    text: "text-white",
    muted: "text-gray-400",
    border: "border-gray-800",
    hover: "hover:bg-gray-800",
    dropdown: "bg-gray-800"
  },
  brand: {
    container: "bg-primary",
    text: "text-white",
    muted: "text-white/80",
    border: "border-white/20",
    hover: "hover:bg-white/10",
    dropdown: "bg-white"
  }
};
var navigationPresets = {
  modern: {
    name: "Modern",
    description: "Clean modern navigation with subtle animations",
    config: {
      layout: layoutPresets.horizontal,
      style: navigationStylePresets.solid,
      animation: animationPresets.subtle
    }
  },
  minimal: {
    name: "Minimal",
    description: "Minimalist navigation design",
    config: {
      layout: layoutPresets.horizontal,
      style: navigationStylePresets.minimal,
      animation: animationPresets.none
    }
  },
  glass: {
    name: "Glassmorphism",
    description: "Frosted glass effect navigation",
    config: {
      layout: layoutPresets.horizontal,
      style: navigationStylePresets.glass,
      animation: animationPresets.smooth
    }
  },
  centered: {
    name: "Centered",
    description: "Center-aligned navigation",
    config: {
      layout: layoutPresets.centered,
      style: navigationStylePresets.solid,
      animation: animationPresets.subtle
    }
  },
  split: {
    name: "Split",
    description: "Split navigation with logo in center",
    config: {
      layout: layoutPresets.split,
      style: navigationStylePresets.minimal,
      animation: animationPresets.smooth
    }
  },
  sidebar: {
    name: "Sidebar",
    description: "Vertical sidebar navigation",
    config: {
      layout: layoutPresets.sidebar,
      style: navigationStylePresets.solid,
      animation: animationPresets.subtle
    }
  },
  gradient: {
    name: "Gradient",
    description: "Colorful gradient navigation",
    config: {
      layout: layoutPresets.horizontal,
      style: navigationStylePresets.gradient,
      animation: animationPresets.dynamic
    }
  }
};
var navigationIcons = {
  menu: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
  </svg>`,
  close: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>`,
  chevronDown: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
  </svg>`,
  search: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
  </svg>`,
  user: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
  </svg>`,
  cart: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
  </svg>`,
  notification: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
  </svg>`,
  globe: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
  </svg>`,
  moon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
  </svg>`,
  sun: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
  </svg>`
};
var megaMenuVariants = {
  styles: navigationStylePresets,
  layouts: layoutPresets,
  animations: animationPresets,
  presets: navigationPresets,
  components: {
    navigation: navigationVariantStyles,
    menuItems: menuItemStyles,
    dropdowns: dropdownStyles,
    mobileMenues: mobileMenuStyles,
    badges: badgeStyles,
    themes: themeConfigs,
    icons: navigationIcons
  }
};

// navigation/mega-menu/template.ts
function generateBadge(badge) {
  if (!badge) return "";
  const badgeClass = badgeStyles[badge.style || "default"];
  return `<span class="${badgeClass} ml-2">${badge.text}</span>`;
}
function generateMegaMenuColumn(column, theme) {
  return `
    <div class="flex-1 px-4">
      ${column.title ? `
        <h3 class="font-semibold ${theme.text} mb-3 flex items-center gap-2">
          ${column.icon || ""}
          ${column.title}
        </h3>
      ` : ""}
      <ul class="space-y-2">
        ${column.items.map((item) => `
          <li>
            <a href="${item.url}" class="group flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              ${item.icon || item.image ? `
                <div class="flex-shrink-0">
                  ${item.image ? `
                    <img src="${item.image}" alt="${item.label}" class="w-10 h-10 rounded-lg object-cover" />
                  ` : `
                    <span class="text-xl">${item.icon}</span>
                  `}
                </div>
              ` : ""}
              <div class="flex-1">
                <div class="flex items-center gap-2">
                  <span class="${theme.text} group-hover:text-primary transition-colors">
                    ${item.label}
                  </span>
                  ${item.badge ? `<span class="${badgeStyles.default} text-xs">${item.badge}</span>` : ""}
                  ${item.isNew ? `<span class="${badgeStyles.new} text-xs">NEW</span>` : ""}
                  ${item.isPopular ? `<span class="${badgeStyles.hot} text-xs">HOT</span>` : ""}
                </div>
                ${item.description ? `
                  <p class="text-sm ${theme.muted} mt-0.5">${item.description}</p>
                ` : ""}
                ${item.tags?.length ? `
                  <div class="flex flex-wrap gap-1 mt-1">
                    ${item.tags.map((tag) => `
                      <span class="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded">${tag}</span>
                    `).join("")}
                  </div>
                ` : ""}
              </div>
            </a>
          </li>
        `).join("")}
      </ul>
    </div>
  `;
}
function generateMegaMenuContent(content, theme) {
  if (!content) return "";
  const width = content.width === "full" ? "w-full" : content.width === "container" ? "max-w-7xl" : "w-auto";
  return `
    <div class="${width} ${dropdownStyles.default} p-6">
      ${content.type === "custom" && content.customHtml ? content.customHtml : ""}
      
      ${content.type === "columns" && content.columns ? `
        <div class="flex gap-6">
          ${content.columns.map((col) => generateMegaMenuColumn(col, theme)).join("")}
        </div>
      ` : ""}
      
      ${content.type === "grid" && content.columns ? `
        <div class="grid grid-cols-${content.columns.length} gap-6">
          ${content.columns.map((col) => generateMegaMenuColumn(col, theme)).join("")}
        </div>
      ` : ""}
      
      ${content.type === "featured" && content.featured ? `
        <div class="flex gap-8">
          <div class="flex-1">
            ${content.columns ? content.columns.map((col) => generateMegaMenuColumn(col, theme)).join("") : ""}
          </div>
          <div class="w-80 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-6">
            ${content.featured.image ? `
              <img src="${content.featured.image}" alt="${content.featured.title}" class="w-full h-40 object-cover rounded-lg mb-4" />
            ` : ""}
            <h3 class="font-bold text-lg ${theme.text} mb-2">${content.featured.title || ""}</h3>
            <p class="text-sm ${theme.muted} mb-4">${content.featured.description || ""}</p>
            ${content.featured.cta ? `
              <a href="${content.featured.link}" class="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                ${content.featured.cta}
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </a>
            ` : ""}
          </div>
        </div>
      ` : ""}
      
      ${content.type === "mixed" ? `
        <div class="space-y-6">
          ${content.columns ? `
            <div class="grid grid-cols-${Math.min(content.columns.length, 3)} gap-6">
              ${content.columns.map((col) => generateMegaMenuColumn(col, theme)).join("")}
            </div>
          ` : ""}
          ${content.featured ? `
            <div class="border-t pt-6">
              <div class="flex items-center gap-4">
                ${content.featured.image ? `
                  <img src="${content.featured.image}" alt="" class="w-16 h-16 rounded-lg object-cover" />
                ` : ""}
                <div class="flex-1">
                  <h4 class="font-semibold ${theme.text}">${content.featured.title || ""}</h4>
                  <p class="text-sm ${theme.muted}">${content.featured.description || ""}</p>
                </div>
                ${content.featured.cta ? `
                  <a href="${content.featured.link}" class="text-primary hover:underline text-sm font-medium">
                    ${content.featured.cta} \u2192
                  </a>
                ` : ""}
              </div>
            </div>
          ` : ""}
        </div>
      ` : ""}
      
      ${content.footer ? `
        <div class="border-t mt-6 pt-4 flex items-center justify-between">
          <span class="text-sm ${theme.muted}">${content.footer.text || ""}</span>
          ${content.footer.links ? `
            <div class="flex gap-4">
              ${content.footer.links.map((link) => `
                <a href="${link.url}" class="text-sm ${theme.muted} hover:text-primary transition-colors">
                  ${link.label}
                </a>
              `).join("")}
            </div>
          ` : ""}
        </div>
      ` : ""}
    </div>
  `;
}
function generateMenuItem(item, style, theme, level = 0) {
  const hasDropdown = item.items && item.items.length > 0;
  const hasMegaMenu = item.megaMenu;
  const itemClass = menuItemStyles[style.hoverEffect || "default"];
  return `
    <li class="relative group ${item.disabled ? "opacity-50 pointer-events-none" : ""}">
      <a href="${item.url || "#"}" 
         class="${itemClass} flex items-center gap-2 ${item.active ? "text-primary" : ""}"
         ${hasDropdown || hasMegaMenu ? "data-dropdown-trigger" : ""}>
        ${item.icon ? `<span>${item.icon}</span>` : ""}
        <span>${item.label}</span>
        ${generateBadge(item.badge)}
        ${hasDropdown || hasMegaMenu ? navigationIcons.chevronDown : ""}
      </a>
      
      ${hasDropdown && !hasMegaMenu ? `
        <ul class="absolute top-full left-0 mt-2 w-48 ${dropdownStyles.default} py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
          ${item.items.map((subItem) => `
            <li>
              <a href="${subItem.url || "#"}" class="block px-4 py-2 text-sm ${theme.text} hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                ${subItem.icon ? `<span class="mr-2">${subItem.icon}</span>` : ""}
                ${subItem.label}
                ${generateBadge(subItem.badge)}
              </a>
            </li>
          `).join("")}
        </ul>
      ` : ""}
      
      ${hasMegaMenu ? `
        <div class="absolute top-full left-0 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
          ${generateMegaMenuContent(item.megaMenu, theme)}
        </div>
      ` : ""}
    </li>
  `;
}
function generateSearchBar(search, theme) {
  if (!search?.enabled) return "";
  const searchType = search.type || "inline";
  if (searchType === "inline") {
    return `
      <div class="relative">
        <input
          type="search"
          placeholder="${search.placeholder || "Search..."}"
          class="pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <div class="absolute left-3 top-1/2 -translate-y-1/2 ${theme.muted}">
          ${navigationIcons.search}
        </div>
      </div>
    `;
  }
  return `
    <button class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" data-search-trigger>
      ${navigationIcons.search}
    </button>
  `;
}
function generateUserMenu(userMenu, theme) {
  if (!userMenu?.enabled) return "";
  const { user, items, showNotifications, notificationCount, loginUrl, signupUrl } = userMenu;
  if (!user) {
    return `
      <div class="flex items-center gap-2">
        ${loginUrl ? `
          <a href="${loginUrl}" class="px-4 py-2 text-sm ${theme.text} hover:text-primary transition-colors">
            Sign In
          </a>
        ` : ""}
        ${signupUrl ? `
          <a href="${signupUrl}" class="px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary/90 transition-colors">
            Sign Up
          </a>
        ` : ""}
      </div>
    `;
  }
  return `
    <div class="flex items-center gap-4">
      ${showNotifications ? `
        <button class="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          ${navigationIcons.notification}
          ${notificationCount ? `
            <span class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              ${notificationCount}
            </span>
          ` : ""}
        </button>
      ` : ""}
      
      <div class="relative group">
        <button class="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          ${user.avatar ? `
            <img src="${user.avatar}" alt="${user.name}" class="w-8 h-8 rounded-full" />
          ` : `
            <div class="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
              ${user.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
          `}
          ${navigationIcons.chevronDown}
        </button>
        
        <div class="absolute top-full right-0 mt-2 w-64 ${dropdownStyles.default} p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
          <div class="flex items-center gap-3 pb-3 mb-3 border-b">
            ${user.avatar ? `
              <img src="${user.avatar}" alt="${user.name}" class="w-10 h-10 rounded-full" />
            ` : ""}
            <div>
              <div class="font-semibold ${theme.text}">${user.name || "User"}</div>
              <div class="text-sm ${theme.muted}">${user.email || ""}</div>
            </div>
          </div>
          
          ${items?.length ? `
            <ul class="space-y-1">
              ${items.map((item) => `
                <li>
                  <a href="${item.url || "#"}" class="flex items-center gap-2 px-3 py-2 text-sm ${theme.text} hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    ${item.icon || ""}
                    ${item.label}
                  </a>
                </li>
              `).join("")}
            </ul>
          ` : ""}
        </div>
      </div>
    </div>
  `;
}
function generateMobileMenu2(items, props, theme) {
  const mobileType = props.layout?.mobileType || "drawer";
  const mobileClass = mobileMenuStyles[mobileType];
  return `
    <div class="${mobileClass} ${mobileType === "drawer" ? "-translate-x-full" : "scale-0"}" data-mobile-menu>
      <div class="p-4">
        <div class="flex items-center justify-between mb-6">
          ${props.brand?.logo ? `
            <img src="${props.brand.logo}" alt="${props.brand.text}" class="h-8" />
          ` : props.brand?.text ? `
            <span class="font-bold text-xl">${props.brand.text}</span>
          ` : ""}
          <button class="p-2" data-mobile-close>
            ${navigationIcons.close}
          </button>
        </div>
        
        <nav>
          <ul class="space-y-2">
            ${items.map((item) => `
              <li>
                <a href="${item.url || "#"}" class="flex items-center justify-between px-4 py-3 ${theme.text} hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  <span class="flex items-center gap-2">
                    ${item.icon || ""}
                    ${item.label}
                  </span>
                  ${item.items || item.megaMenu ? navigationIcons.chevronDown : ""}
                </a>
                ${item.items ? `
                  <ul class="ml-4 mt-2 space-y-1">
                    ${item.items.map((subItem) => `
                      <li>
                        <a href="${subItem.url || "#"}" class="block px-4 py-2 text-sm ${theme.muted} hover:text-primary transition-colors">
                          ${subItem.label}
                        </a>
                      </li>
                    `).join("")}
                  </ul>
                ` : ""}
              </li>
            `).join("")}
          </ul>
        </nav>
        
        ${props.search?.enabled ? `
          <div class="mt-6 pt-6 border-t">
            <input
              type="search"
              placeholder="${props.search.placeholder || "Search..."}"
              class="w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg"
            />
          </div>
        ` : ""}
      </div>
    </div>
    
    ${mobileType === "drawer" && props.mobile?.overlay !== false ? `
      <div class="fixed inset-0 bg-black/50 opacity-0 invisible transition-opacity z-40" data-mobile-overlay></div>
    ` : ""}
  `;
}
var megaMenuTemplate = (props) => {
  const {
    items,
    brand,
    layout = { type: "horizontal" },
    style = { variant: "solid" },
    search,
    userMenu,
    cta,
    mobile = { showHamburger: true },
    animation = { enabled: true },
    showLanguageSelector,
    languages,
    showThemeToggle,
    currentTheme = "light",
    announcement,
    containerClassName = "",
    navigationId = "main-navigation",
    className = ""
  } = props;
  const theme = themeConfigs[style.colorScheme || "light"];
  const variantClass = navigationVariantStyles[style.variant || "solid"];
  const heightClasses = {
    sm: "h-14",
    md: "h-16",
    lg: "h-20",
    xl: "h-24",
    auto: "h-auto py-4"
  };
  const heightClass = heightClasses[style.height || "md"];
  const shadowClasses = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl"
  };
  const shadowClass = shadowClasses[style.shadow || "sm"];
  const containerClasses = [
    variantClass,
    heightClass,
    shadowClass,
    layout.sticky ? "sticky top-0 z-40" : "",
    layout.transparent ? "bg-transparent" : "",
    containerClassName,
    className
  ].filter(Boolean).join(" ");
  return `
    <!-- Mega Menu Navigation -->
    <header id="${navigationId}"
            class="${containerClasses}"
            data-nexite-component="mega-menu"
            data-nexite-layout="${layout.type}"
            data-nexite-version="1.0.0"
            role="navigation"
            aria-label="Main navigation">
      
      ${announcement ? `
        <div class="bg-${announcement.style === "error" ? "red" : announcement.style === "warning" ? "yellow" : announcement.style === "success" ? "green" : "blue"}-500 text-white text-sm py-2 px-4 text-center">
          ${announcement.link ? `
            <a href="${announcement.link}" class="hover:underline">
              ${announcement.text}
            </a>
          ` : announcement.text}
          ${announcement.dismissible ? `
            <button class="ml-4" data-dismiss-announcement>\xD7</button>
          ` : ""}
        </div>
      ` : ""}
      
      <div class="${layout.fullWidth ? "w-full" : "max-w-7xl mx-auto"} px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-full">
          <!-- Mobile Menu Button -->
          ${mobile.showHamburger ? `
            <button class="lg:hidden p-2" data-mobile-trigger>
              ${navigationIcons.menu}
            </button>
          ` : ""}
          
          <!-- Brand/Logo -->
          ${brand ? `
            <a href="${brand.url || "/"}" class="flex items-center gap-2">
              ${brand.logo ? `
                <img src="${brand.logo}" alt="${brand.text}" class="h-${brand.height || 8}" />
              ` : ""}
              ${brand.text ? `
                <span class="font-bold text-xl ${theme.text}">${brand.text}</span>
              ` : ""}
            </a>
          ` : ""}
          
          <!-- Main Navigation -->
          <nav class="hidden lg:flex items-center ${layout.alignment === "center" ? "mx-auto" : ""} ${layout.alignment === "right" ? "ml-auto" : ""}">
            <ul class="flex items-center ${layout.type === "vertical" ? "flex-col" : ""} gap-1">
              ${items.map((item) => generateMenuItem(item, style, theme, 0)).join("")}
            </ul>
          </nav>
          
          <!-- Right Section -->
          <div class="flex items-center gap-4">
            ${generateSearchBar(search, theme)}
            
            ${showLanguageSelector && languages ? `
              <div class="relative group">
                <button class="flex items-center gap-2 px-3 py-1.5 text-sm ${theme.text} hover:text-primary transition-colors">
                  ${languages.options.find((l) => l.code === languages.current)?.flag || ""}
                  ${languages.current.toUpperCase()}
                  ${navigationIcons.chevronDown}
                </button>
                <div class="absolute top-full right-0 mt-2 ${dropdownStyles.default} py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  ${languages.options.map((lang) => `
                    <button class="flex items-center gap-2 w-full px-4 py-2 text-sm ${theme.text} hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
                            data-language="${lang.code}">
                      ${lang.flag || ""}
                      ${lang.label}
                    </button>
                  `).join("")}
                </div>
              </div>
            ` : ""}
            
            ${showThemeToggle ? `
              <button class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" data-theme-toggle>
                ${currentTheme === "dark" ? navigationIcons.sun : navigationIcons.moon}
              </button>
            ` : ""}
            
            ${generateUserMenu(userMenu, theme)}
            
            ${cta?.primary ? `
              <a href="${cta.primary.url}" class="hidden sm:inline-flex items-center gap-2 px-4 py-2 ${cta.primary.style === "gradient" ? "bg-gradient-to-r from-primary to-secondary text-white" : cta.primary.style === "outline" ? "border-2 border-primary text-primary hover:bg-primary hover:text-white" : "bg-primary text-white hover:bg-primary/90"} rounded-lg font-medium transition-all">
                ${cta.primary.icon || ""}
                ${cta.primary.text}
              </a>
            ` : ""}
          </div>
        </div>
      </div>
      
      <!-- Mobile Menu -->
      ${generateMobileMenu2(items, props, theme)}
    </header>
    
    <!-- Styles -->
    <style>
      /* Menu animations */
      ${animation?.menuAnimation === "fade" ? `
        [data-dropdown-trigger] + * {
          transition: opacity 0.2s, visibility 0.2s;
        }
      ` : ""}
      
      ${animation?.menuAnimation === "slide" ? `
        [data-dropdown-trigger] + * {
          transition: opacity 0.3s, visibility 0.3s, transform 0.3s;
          transform: translateY(-10px);
        }
        .group:hover [data-dropdown-trigger] + * {
          transform: translateY(0);
        }
      ` : ""}
      
      ${animation?.menuAnimation === "scale" ? `
        [data-dropdown-trigger] + * {
          transition: opacity 0.2s, visibility 0.2s, transform 0.2s;
          transform: scale(0.95);
        }
        .group:hover [data-dropdown-trigger] + * {
          transform: scale(1);
        }
      ` : ""}
      
      /* Active indicators */
      ${style.activeIndicator === "underline" ? `
        nav a.active::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 2px;
          background: currentColor;
        }
      ` : ""}
      
      /* Mobile menu animations */
      [data-mobile-menu] {
        transition: transform 0.3s ease-in-out;
      }
      
      [data-mobile-menu].open {
        transform: translateX(0) !important;
      }
      
      [data-mobile-overlay] {
        transition: opacity 0.3s, visibility 0.3s;
      }
      
      [data-mobile-overlay].open {
        opacity: 1 !important;
        visibility: visible !important;
      }
      
      /* Responsive adjustments */
      @media (max-width: 1024px) {
        .group:hover [data-dropdown-trigger] + * {
          opacity: 0 !important;
          visibility: hidden !important;
        }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        header {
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
        const nav = document.getElementById('${navigationId}');
        const mobileMenu = nav.querySelector('[data-mobile-menu]');
        const mobileOverlay = nav.querySelector('[data-mobile-overlay]');
        const mobileTrigger = nav.querySelector('[data-mobile-trigger]');
        const mobileClose = nav.querySelector('[data-mobile-close]');
        
        // Mobile menu toggle
        if (mobileTrigger) {
          mobileTrigger.addEventListener('click', () => {
            mobileMenu?.classList.toggle('open');
            mobileOverlay?.classList.toggle('open');
          });
        }
        
        if (mobileClose) {
          mobileClose.addEventListener('click', () => {
            mobileMenu?.classList.remove('open');
            mobileOverlay?.classList.remove('open');
          });
        }
        
        if (mobileOverlay) {
          mobileOverlay.addEventListener('click', () => {
            mobileMenu?.classList.remove('open');
            mobileOverlay.classList.remove('open');
          });
        }
        
        // Dropdown keyboard navigation
        nav.querySelectorAll('[data-dropdown-trigger]').forEach(trigger => {
          trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              const dropdown = trigger.nextElementSibling;
              if (dropdown) {
                dropdown.classList.toggle('opacity-0');
                dropdown.classList.toggle('invisible');
              }
            }
          });
        });
        
        // Theme toggle
        const themeToggle = nav.querySelector('[data-theme-toggle]');
        if (themeToggle) {
          themeToggle.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
          });
        }
        
        // Language selector
        nav.querySelectorAll('[data-language]').forEach(lang => {
          lang.addEventListener('click', () => {
            console.log('Language changed to:', lang.dataset.language);
          });
        });
        
        // Sticky header scroll effect
        ${layout.sticky && animation?.scrollAnimation ? `
          let lastScroll = 0;
          window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
              nav.classList.add('shadow-lg');
              if (currentScroll > lastScroll) {
                nav.style.transform = 'translateY(-100%)';
              } else {
                nav.style.transform = 'translateY(0)';
              }
            } else {
              nav.classList.remove('shadow-lg');
            }
            
            lastScroll = currentScroll;
          });
        ` : ""}
      })();
    </script>
  `.trim();
};

// navigation/mega-menu/index.ts
var megaMenuComponent = {
  // Basic Information
  id: "nx-navigation-mega-menu",
  label: "Mega Menu Navigation",
  category: "navigation",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>`,
  description: "Advanced navigation with mega menu support",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive navigation component with mega menu support, featuring multiple layout options (horizontal, vertical, sidebar, centered, split), rich dropdown menus with columns and featured sections, mobile-responsive design with drawer/fullscreen/accordion modes, search integration, user menu with authentication, language selector, theme toggle, announcement bar, and extensive customization options. Perfect for e-commerce, SaaS platforms, corporate websites, and content-rich applications.",
    keywords: [
      // Primary keywords
      "navigation",
      "menu",
      "mega-menu",
      "dropdown",
      "header",
      "navbar",
      "nav",
      "menubar",
      "site-navigation",
      "main-menu",
      // Layout keywords
      "horizontal",
      "vertical",
      "sidebar",
      "centered",
      "split",
      "sticky",
      "fixed",
      "transparent",
      "full-width",
      // Feature keywords
      "multi-level",
      "submenu",
      "dropdown-menu",
      "mega-dropdown",
      "search-bar",
      "user-menu",
      "authentication",
      "language-selector",
      "theme-toggle",
      "dark-mode",
      "announcement-bar",
      "cta",
      // Mobile keywords
      "mobile-menu",
      "hamburger",
      "drawer",
      "fullscreen-menu",
      "accordion-menu",
      "responsive",
      "mobile-first",
      // Style keywords
      "glassmorphism",
      "gradient",
      "minimal",
      "modern",
      "corporate",
      "e-commerce",
      "saas",
      "blog",
      // Use case keywords
      "site-header",
      "main-navigation",
      "top-bar",
      "app-bar",
      "platform-navigation",
      "portal-menu",
      "admin-nav"
    ],
    useCases: [
      "navigation",
      "header",
      "menu",
      "mega-menu",
      "site-navigation",
      "e-commerce",
      "saas",
      "corporate",
      "blog",
      "portal",
      "admin",
      "platform",
      "marketplace",
      "content-site"
    ],
    styles: [
      "solid",
      "outline",
      "ghost",
      "gradient",
      "glass",
      "minimal",
      "modern",
      "corporate",
      "creative",
      "professional"
    ],
    variants: [
      "horizontal",
      "vertical",
      "sidebar",
      "centered",
      "split",
      "mega-menu",
      "dropdown",
      "simple",
      "complex",
      "mobile-drawer",
      "mobile-fullscreen",
      "sticky",
      "transparent"
    ],
    difficulty: "advanced",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [],
    intents: [
      "I need a navigation menu",
      "Create mega menu",
      "Add dropdown navigation",
      "Build site header",
      "Make navbar with dropdowns",
      "Create multi-level menu",
      "Add e-commerce navigation",
      "Build SaaS navigation",
      "Make sticky header",
      "Add mobile menu",
      "Create responsive navigation",
      "Build hamburger menu",
      "Add user menu to header",
      "Create navigation with search"
    ],
    industries: [
      "e-commerce",
      "saas",
      "corporate",
      "technology",
      "media",
      "publishing",
      "education",
      "healthcare",
      "finance",
      "marketplace",
      "agency",
      "startup",
      "enterprise"
    ]
  },
  // Template & Rendering
  template: megaMenuTemplate,
  // Default Props
  defaultProps: {
    items: [
      {
        id: "home",
        label: "Home",
        url: "/",
        active: true
      },
      {
        id: "products",
        label: "Products",
        megaMenu: {
          type: "columns",
          width: "container",
          columns: [
            {
              title: "Categories",
              items: [
                {
                  label: "Electronics",
                  url: "/electronics",
                  description: "Latest gadgets and devices",
                  icon: "\u{1F4BB}"
                },
                {
                  label: "Clothing",
                  url: "/clothing",
                  description: "Fashion for everyone",
                  icon: "\u{1F455}"
                },
                {
                  label: "Home & Garden",
                  url: "/home",
                  description: "Everything for your home",
                  icon: "\u{1F3E0}"
                }
              ]
            },
            {
              title: "Featured",
              highlighted: true,
              items: [
                {
                  label: "New Arrivals",
                  url: "/new",
                  badge: "NEW",
                  isNew: true
                },
                {
                  label: "Best Sellers",
                  url: "/bestsellers",
                  isPopular: true
                },
                {
                  label: "Sale Items",
                  url: "/sale",
                  badge: "50% OFF"
                }
              ]
            }
          ]
        }
      },
      {
        id: "about",
        label: "About",
        items: [
          { label: "Company", url: "/about" },
          { label: "Team", url: "/team" },
          { label: "Careers", url: "/careers", badge: { text: "Hiring", style: "hot" } }
        ]
      },
      {
        id: "contact",
        label: "Contact",
        url: "/contact"
      }
    ],
    brand: {
      text: "Nexite",
      url: "/"
    },
    layout: {
      type: "horizontal",
      alignment: "left",
      sticky: true,
      mobileType: "drawer",
      mobileBreakpoint: "lg"
    },
    style: {
      variant: "solid",
      colorScheme: "light",
      height: "md",
      shadow: "sm",
      border: "bottom",
      hoverEffect: "background",
      activeIndicator: "underline",
      menuAnimation: "fade",
      dropdownShadow: "lg"
    },
    search: {
      enabled: true,
      placeholder: "Search...",
      type: "inline"
    },
    userMenu: {
      enabled: false
    },
    mobile: {
      showHamburger: true,
      hamburgerPosition: "left",
      menuPosition: "left",
      overlay: true,
      closeOnClickOutside: true
    },
    animation: {
      enabled: true,
      menuAnimation: "fade",
      dropdownDelay: 200,
      hoverAnimation: true,
      mobileAnimation: "slide",
      scrollAnimation: false
    },
    showThemeToggle: false,
    showLanguageSelector: false
  },
  // Variants Configuration
  variants: megaMenuVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    dropdowns: true,
    mobile: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss"],
  responsive: true,
  requiredProps: ["items"],
  // Preview Configuration
  preview: {
    demoProps: {
      brand: {
        logo: "https://via.placeholder.com/150x40/667eea/ffffff?text=NEXITE",
        text: "Nexite",
        url: "/"
      },
      items: [
        {
          id: "products",
          label: "Products",
          megaMenu: {
            type: "featured",
            width: "full",
            columns: [
              {
                title: "\u2728 Features",
                items: [
                  {
                    label: "Analytics Dashboard",
                    url: "/features/analytics",
                    description: "Real-time insights and metrics",
                    icon: "\u{1F4CA}",
                    isPopular: true
                  },
                  {
                    label: "Team Collaboration",
                    url: "/features/collaboration",
                    description: "Work together seamlessly",
                    icon: "\u{1F465}"
                  },
                  {
                    label: "Automation Tools",
                    url: "/features/automation",
                    description: "Automate your workflow",
                    icon: "\u{1F916}",
                    badge: "BETA"
                  },
                  {
                    label: "Integrations",
                    url: "/features/integrations",
                    description: "Connect your favorite tools",
                    icon: "\u{1F517}"
                  }
                ]
              },
              {
                title: "\u{1F680} Solutions",
                items: [
                  {
                    label: "For Startups",
                    url: "/solutions/startups",
                    description: "Grow your business faster"
                  },
                  {
                    label: "For Enterprise",
                    url: "/solutions/enterprise",
                    description: "Scale with confidence"
                  },
                  {
                    label: "For Agencies",
                    url: "/solutions/agencies",
                    description: "Manage multiple clients"
                  },
                  {
                    label: "For Developers",
                    url: "/solutions/developers",
                    description: "Build amazing apps",
                    isNew: true
                  }
                ]
              }
            ],
            featured: {
              title: "\u{1F3AF} Product of the Month",
              description: "Discover our most powerful features for scaling your business",
              image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
              link: "/featured",
              cta: "Learn More"
            },
            footer: {
              text: "\u{1F381} Get 20% off annual plans",
              links: [
                { label: "View pricing", url: "/pricing" },
                { label: "Book demo", url: "/demo" }
              ]
            }
          }
        },
        {
          id: "resources",
          label: "Resources",
          badge: { text: "NEW", style: "new" },
          items: [
            { label: "Documentation", url: "/docs", icon: "\u{1F4DA}" },
            { label: "API Reference", url: "/api", icon: "\u{1F527}" },
            { label: "Blog", url: "/blog", icon: "\u{1F4DD}" },
            { label: "Community", url: "/community", icon: "\u{1F4AC}" },
            { label: "Support", url: "/support", icon: "\u{1F198}" }
          ]
        },
        {
          id: "company",
          label: "Company",
          items: [
            { label: "About Us", url: "/about" },
            { label: "Careers", url: "/careers", badge: { text: "12 open", style: "hot" } },
            { label: "Press", url: "/press" },
            { label: "Contact", url: "/contact" }
          ]
        },
        {
          id: "pricing",
          label: "Pricing",
          url: "/pricing"
        }
      ],
      layout: {
        type: "horizontal",
        alignment: "left",
        sticky: true,
        mobileType: "drawer",
        mobileBreakpoint: "lg"
      },
      style: {
        variant: "glass",
        colorScheme: "light",
        height: "lg",
        shadow: "md",
        border: "none",
        hoverEffect: "glow",
        activeIndicator: "pill",
        menuAnimation: "slide",
        dropdownShadow: "xl"
      },
      search: {
        enabled: true,
        placeholder: "Search everything...",
        type: "inline",
        showSuggestions: true,
        popularSearches: ["Documentation", "Pricing", "API"]
      },
      userMenu: {
        enabled: true,
        user: {
          name: "Sarah Chen",
          email: "sarah@example.com",
          avatar: "https://i.pravatar.cc/150?img=1"
        },
        showNotifications: true,
        notificationCount: 5,
        items: [
          { label: "Dashboard", url: "/dashboard", icon: "\u{1F4CA}" },
          { label: "Settings", url: "/settings", icon: "\u2699\uFE0F" },
          { label: "Billing", url: "/billing", icon: "\u{1F4B3}" },
          { label: "Sign Out", url: "/logout", icon: "\u{1F6AA}" }
        ]
      },
      cta: {
        primary: {
          text: "Get Started",
          url: "/signup",
          style: "gradient",
          icon: "\u2728"
        }
      },
      animation: {
        enabled: true,
        menuAnimation: "slide",
        dropdownDelay: 150,
        hoverAnimation: true,
        mobileAnimation: "slide",
        scrollAnimation: true
      },
      announcement: {
        text: "\u{1F680} Introducing Nexite 2.0 - Faster, better, stronger",
        link: "/blog/nexite-2-release",
        style: "info",
        dismissible: true
      },
      showThemeToggle: true,
      showLanguageSelector: true,
      languages: {
        current: "en",
        options: [
          { code: "en", label: "English", flag: "\u{1F1FA}\u{1F1F8}" },
          { code: "tr", label: "T\xFCrk\xE7e", flag: "\u{1F1F9}\u{1F1F7}" },
          { code: "de", label: "Deutsch", flag: "\u{1F1E9}\u{1F1EA}" }
        ]
      }
    },
    containerClasses: "w-full",
    description: "Advanced mega menu navigation with dropdowns and mobile support"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["navigation", "menu", "mega-menu", "dropdown", "header", "navbar"]
};
var mega_menu_default = megaMenuComponent;

export { footer_default as footer, header_default as header, mega_menu_default as megaMenu };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map