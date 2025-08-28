/**
 * @fileoverview Footer component template functions
 * Professional footer templates with multi-column layouts and newsletter integration
 */

import { FooterProps, FooterSection, FooterLink, FooterSocialLink, NewsletterConfig, AppDownload } from './types';
import { 
  layoutVariants, 
  styleVariants, 
  themeVariants, 
  spacingVariants,
  gridConfigurations,
  newsletterVariants,
  socialIconVariants,
  trustBadgeVariants,
  paymentMethodVariants,
  backToTopVariants
} from './variants';

/**
 * Generates Lucide icon SVG
 */
function generateIcon(iconName: string, className: string = 'w-5 h-5'): string {
  const icons: Record<string, string> = {
    'mail': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 7.89a1 1 0 001.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    'phone': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`,
    'map-pin': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
    'clock': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    'external-link': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`,
    'chevron-up': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/></svg>`,
    'arrow-up': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 11l5-5m0 0l5 5m-5-5v12"/></svg>`,
    'globe': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s1.343-9 3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>`,
    'dollar-sign': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/></svg>`,
    'shield-check': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
    'heart': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`,
    'building': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
    'users': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m9 5.197v1M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
    'home': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`,
    'info': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    'book-open': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
    'help-circle': `<svg class="${className}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
  };
  
  return icons[iconName] || icons['info'];
}

/**
 * Generates social media icon SVG
 */
function generateSocialIcon(platform: string, className: string = 'w-5 h-5'): string {
  const icons: Record<string, string> = {
    'facebook': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    'twitter': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>`,
    'instagram': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-2.508 0-4.54-2.032-4.54-4.54s2.032-4.54 4.54-4.54 4.54 2.032 4.54 4.54-2.032 4.54-4.54 4.54zm7.519 0c-2.508 0-4.54-2.032-4.54-4.54s2.032-4.54 4.54-4.54 4.54 2.032 4.54 4.54-2.032 4.54-4.54 4.54z"/></svg>`,
    'linkedin': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    'youtube': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    'github': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
    'discord': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/></svg>`,
    'tiktok': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>`,
    'pinterest': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378 0 0-.599 2.282-.744 2.84-.282 1.084-1.064 2.456-1.549 3.235C9.584 23.815 10.77 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-12.014C24.007 5.367 18.641.001 12.017.001z"/></svg>`,
    'snapchat': `<svg class="${className}" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.620 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zm5.904 16.742c-.164-.174-.36-.31-.576-.4-.467-.195-.735-.252-.996-.3l-.144-.027c-.268-.049-.536-.098-.706-.228-.14-.107-.207-.25-.189-.403.023-.199.111-.369.248-.477.164-.13.358-.196.55-.196.048 0 .097.003.145.009.337.042.618.18.818.401.067.074.12.139.163.194.086.111.146.187.228.187.043 0 .089-.02.133-.058.133-.114.146-.366.025-.728-.226-.679-.917-1.116-1.747-1.106-.83.01-1.496.458-1.681 1.131-.061.221-.046.443.044.625.089.181.237.316.415.379.178.063.368.056.538-.02.068-.031.131-.073.185-.126.132-.129.2-.312.183-.494-.013-.139-.063-.265-.141-.362-.079-.098-.183-.165-.293-.189-.11-.024-.224-.006-.318.051-.094.057-.163.147-.195.252-.031.105-.025.218.017.317.041.099.115.183.207.237.092.054.202.077.309.064.107-.013.208-.064.285-.144.077-.08.127-.184.141-.295.014-.111-.014-.224-.078-.316-.064-.092-.158-.158-.264-.186-.106-.028-.217-.015-.313.036-.096.051-.174.131-.22.226-.046.095-.06.203-.039.305.021.102.075.193.152.259.077.066.173.104.272.107.099.003.197-.029.277-.091.08-.062.141-.149.172-.248.031-.099.032-.205.003-.306-.029-.101-.087-.191-.166-.256-.079-.065-.178-.103-.279-.106-.101-.003-.201.029-.285.091-.084.062-.148.149-.182.248-.034.099-.038.207-.011.307.027.100.082.188.159.249.077.061.172.093.268.090.096-.003.189-.040.262-.105.073-.065.125-.155.147-.253.022-.098.014-.2-.023-.291-.037-.091-.102-.168-.184-.217-.082-.049-.178-.069-.272-.056-.094.013-.183.055-.252.118-.069.063-.116.147-.134.237-.018.090-.007.183.030.264.037.081.098.148.173.188.075.040.161.051.243.031.082-.020.156-.066.209-.129.053-.063.084-.142.088-.223.004-.081-.022-.161-.073-.224-.051-.063-.123-.108-.203-.127-.080-.019-.164-.013-.238.017-.074.030-.137.080-.180.143-.043.063-.065.138-.062.214.003.076.031.148.079.207.048.059.115.103.189.124.074.021.151.019.224-.006.073-.025.137-.070.183-.128.046-.058.072-.129.074-.202.002-.073-.020-.145-.062-.203-.042-.058-.102-.100-.169-.118-.067-.018-.137-.012-.199.017-.062.029-.115.076-.149.134-.034.058-.048.125-.040.191.008.066.034.127.074.175.040.048.094.081.152.093.058.012.118.004.171-.023.053-.027.096-.070.122-.122.026-.052.033-.112.020-.168-.013-.056-.042-.106-.083-.143-.041-.037-.094-.059-.149-.062-.055-.003-.111.012-.158.042-.047.030-.084.074-.105.126-.021.052-.025.109-.011.162.014.053.043.099.082.133.039.034.088.056.140.062.052.006.105-.006.151-.034.046-.028.082-.070.102-.119.020-.049.023-.103.008-.154-.015-.051-.046-.094-.087-.124-.041-.030-.092-.047-.145-.048-.053-.001-.106.014-.151.042-.045.028-.080.070-.099.119-.019.049-.021.103-.006.152.015.049.045.091.085.120.040.029.090.044.141.042.051-.002.100-.021.140-.054.040-.033.068-.078.081-.128.013-.050.010-.103-.008-.151-.018-.048-.050-.089-.090-.117-.040-.028-.089-.042-.139-.039-.050.003-.098.022-.136.054-.038.032-.065.076-.076.125-.011.049-.005.101.017.146.022.045.058.082.101.105.043.023.093.033.143.028.050-.005.096-.027.130-.062.034-.035.055-.081.059-.129.004-.048-.010-.096-.039-.134-.029-.038-.070-.064-.115-.074-.045-.010-.092-.003-.132.019-.040.022-.071.058-.088.100-.017.042-.021.089-.011.133.010.044.033.084.066.112.033.028.074.044.117.045.043.001.085-.013.118-.039.033-.026.056-.062.065-.102.009-.040.004-.082-.014-.119-.018-.037-.047-.067-.082-.085-.035-.018-.075-.025-.115-.019-.040.006-.076.025-.105.053-.029.028-.048.065-.054.105-.006.040.001.081.020.116.019.035.047.063.082.080.035.017.075.023.114.016.039-.007.074-.026.101-.055.027-.029.045-.066.050-.106.005-.040-.002-.081-.020-.116-.018-.035-.046-.063-.080-.080-.034-.017-.073-.023-.112-.016-.039.007-.073.026-.100.054-.027.028-.045.065-.050.104-.005.039.002.079.019.114.017.035.044.062.078.078.034.016.072.021.110.014.038-.007.072-.025.098-.052.026-.027.043-.062.048-.100.005-.038-.001-.077-.017-.111-.016-.034-.042-.061-.074-.076-.032-.015-.069-.019-.105-.011-.036.008-.068.026-.092.051-.024.025-.039.058-.043.093-.004.035.002.071.017.102.015.031.038.057.067.074.029.017.063.025.097.022.034-.003.066-.017.091-.041.025-.024.042-.055.048-.089.006-.034.001-.069-.014-.100-.015-.031-.040-.056-.070-.071-.030-.015-.064-.020-.098-.014-.034.006-.065.022-.088.045-.023.023-.038.053-.042.085-.004.032.002.065.017.094.015.029.038.052.066.066.028.014.060.018.091.011.031-.007.058-.023.078-.046.020-.023.032-.052.034-.082.002-.030-.003-.060-.015-.086-.012-.026-.031-.047-.054-.061-.023-.014-.050-.020-.077-.017-.027.003-.052.014-.072.032-.020.018-.034.042-.039.068-.005.026-.001.053.011.077.012.024.030.043.052.055.022.012.047.016.072.011.025-.005.047-.018.063-.037.016-.019.026-.043.028-.068.002-.025-.002-.050-.012-.072-.010-.022-.026-.040-.046-.052-.020-.012-.043-.017-.066-.013-.023.004-.044.015-.060.032-.016.017-.027.038-.030.061-.003.023 0 .047.009.068.009.021.023.038.041.049.018.011.039.015.060.010.021-.005.040-.016.054-.032.014-.016.023-.036.025-.057.002-.021-.001-.042-.010-.061-.009-.019-.023-.034-.040-.044-.017-.010-.037-.014-.057-.010-.020.004-.038.014-.051.029-.013.015-.021.034-.023.054-.002.020.001.040.009.058.008.018.021.032.037.041.016.009.035.012.054.008.019-.004.036-.014.048-.028.012-.014.019-.032.020-.050.001-.018-.002-.036-.008-.053-.006-.017-.017-.030-.030-.039-.013-.009-.029-.012-.045-.008-.016.004-.030.012-.041.024-.011.012-.017.027-.018.043-.001.016.001.032.007.046.006.014.015.026.027.034.012.008.026.010.040.006.014-.004.026-.012.035-.023.009-.011.014-.025.015-.039.001-.014-.001-.028-.006-.041-.005-.013-.013-.024-.024-.031-.011-.007-.024-.009-.037-.006-.013.003-.024.010-.032.020-.008.010-.012.022-.013.035-.001.013.001.026.005.038.004.012.011.022.020.029.009.007.020.009.032.005.012-.004.022-.011.029-.020.007-.009.011-.020.012-.032.001-.012-.001-.024-.005-.035-.004-.011-.011-.020-.020-.026-.009-.006-.020-.008-.031-.005-.011.003-.021.009-.028.017-.007.008-.011.018-.012.029 0 .011.001.022.004.032.003.010.009.018.017.024.008.006.018.008.028.005.010-.003.019-.009.025-.017.006-.008.009-.017.010-.027 0-.010-.001-.020-.004-.029-.003-.009-.008-.016-.015-.021-.007-.005-.016-.007-.025-.005-.009.002-.017.007-.023.014-.006.007-.009.015-.009.024 0 .009.001.018.003.026.002.008.006.015.012.020.006.005.013.006.021.004.008-.002.015-.007.020-.013.005-.006.007-.014.008-.022 0-.008-.001-.016-.003-.023-.002-.007-.006-.013-.011-.017-.005-.004-.012-.005-.018-.003-.006.002-.012.006-.016.011-.004.005-.006.012-.006.019 0 .007.001.014.003.020.002.006.005.011.009.015.004.004.009.005.015.003.006-.002.011-.005.014-.010.003-.005.005-.011.005-.017 0-.006-.001-.012-.002-.017-.001-.005-.004-.009-.007-.012-.003-.003-.007-.004-.011-.002-.004.002-.008.004-.010.008-.002.004-.003.008-.003.013 0 .005 0 .010.002.014.002.004.004.007.007.009.003.002.007.003.010.002.003-.001.006-.003.008-.006.002-.003.003-.007.003-.011 0-.004 0-.008-.001-.011-.001-.003-.002-.006-.004-.008-.002-.002-.005-.003-.008-.001-.003.002-.005.003-.006.006-.001.003-.002.006-.002.009 0 .003 0 .006.001.009.001.003.002.005.004.006.002.001.004.002.007.001.003 0 .005-.002.006-.004.001-.002.002-.005.002-.008 0-.003 0-.005-.001-.007 0-.002-.001-.004-.003-.005-.002-.001-.004-.001-.006 0-.002.001-.003.002-.004.004 0 .002-.001.004-.001.006 0 .002 0 .004.001.006 0 .002.001.003.002.004.001.001.003.001.004 0 .001 0 .003-.001.004-.002 0-.002.001-.004.001-.005 0-.002 0-.003 0-.004 0-.001-.001-.002-.001-.003-.001 0-.002 0-.003 0-.001 0-.002.001-.002.002 0 .001 0 .003 0 .004 0 .001 0 .002.001.003 0 0 .002 0 .003 0 .001 0 .002 0 .002-.001 0-.001 0-.002 0-.003 0-.001 0-.001 0-.002 0 0-.001-.001-.001-.001 0 0-.001 0-.002 0 0 0-.001 0-.001.001 0 .001 0 .001 0 .002 0 0 0 .001.001.001 0 0 .001 0 .001 0 .001 0 .001 0 .001 0 0 0 0-.001 0-.001 0 0 0 0 0-.001 0 0 0 0-.001 0 0 0 0 0-.001 0 0 0 0 0 0 0 0 0 0 .001 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0"/></svg>`
  };
  
  return icons[platform] || icons['instagram'];
}

/**
 * Generates company logo HTML
 */
function generateLogo(logo: FooterProps['company']['logo'], className: string = ''): string {
  if (!logo) return '';
  
  let logoContent = '';
  
  switch (logo.type) {
    case 'text':
      logoContent = `<span class="font-bold text-xl ${logo.className || ''}">${logo.text || 'Company'}</span>`;
      break;
    case 'image':
      logoContent = `<img src="${logo.src}" alt="${logo.alt || 'Logo'}" class="${className} ${logo.className || ''}" ${logo.width ? `width="${logo.width}"` : ''} ${logo.height ? `height="${logo.height}"` : ''}>`;
      break;
    case 'svg':
      logoContent = logo.svg || '';
      break;
    default:
      logoContent = `<span class="font-bold text-xl">Company</span>`;
  }
  
  return logoContent;
}

/**
 * Generates footer section HTML
 */
function generateFooterSection(section: FooterSection, style: string): string {
  const styleConfig = styleVariants[style as keyof typeof styleVariants];
  
  return `
    <div class="${styleConfig.section} ${section.className || ''}">
      <h3 class="${styleConfig.sectionTitle}">
        ${section.icon ? generateIcon(section.icon, 'w-5 h-5 inline mr-2') : ''}
        ${section.title}
      </h3>
      ${section.description ? `<p class="text-sm text-muted-foreground mb-4">${section.description}</p>` : ''}
      <ul class="space-y-3">
        ${section.links.map(link => `
          <li>
            ${generateFooterLink(link, style)}
          </li>
        `).join('')}
      </ul>
    </div>
  `;
}

/**
 * Generates footer link HTML
 */
function generateFooterLink(link: FooterLink, style: string): string {
  const styleConfig = styleVariants[style as keyof typeof styleVariants];
  
  let linkClasses = styleConfig.link;
  if (link.featured) linkClasses += ' font-semibold';
  
  let linkContent = `
    <span class="flex items-center">
      ${link.icon ? generateIcon(link.icon, 'w-4 h-4') : ''}
      <span>${link.label}</span>
      ${link.external ? generateIcon('external-link', 'w-3 h-3 ml-1') : ''}
    </span>
  `;
  
  if (link.href) {
    return `
      <a href="${link.href}" 
         class="${linkClasses} ${link.className || ''}"
         ${link.target ? `target="${link.target}"` : ''}
         ${link.onClick ? `onclick="${link.onClick}"` : ''}>
        ${linkContent}
      </a>
    `;
  } else {
    return `
      <button class="${linkClasses} ${link.className || ''}" 
              ${link.onClick ? `onclick="${link.onClick}"` : ''}>
        ${linkContent}
      </button>
    `;
  }
}

/**
 * Generates social media links HTML
 */
function generateSocialLinks(social: FooterSocialLink[], iconStyle: string = 'minimal'): string {
  if (!social || social.length === 0) return '';
  
  const iconVariant = socialIconVariants[iconStyle as keyof typeof socialIconVariants];
  
  return `
    <div class="flex items-center space-x-4">
      ${social.map(link => `
        <a href="${link.href}" 
           class="${iconVariant}"
           title="${link.label || link.platform}"
           target="_blank"
           rel="noopener noreferrer">
          ${generateSocialIcon(link.platform, 'w-5 h-5')}
          ${link.showLabel ? `<span class="ml-2 text-sm">${link.label || link.platform}</span>` : ''}
          ${link.followCount ? `<span class="ml-1 text-xs text-muted-foreground">${link.followCount}</span>` : ''}
        </a>
      `).join('')}
    </div>
  `;
}

/**
 * Generates newsletter signup form HTML
 */
function generateNewsletterForm(newsletter: NewsletterConfig, style: string = 'inline'): string {
  if (!newsletter?.enabled) return '';
  
  const formVariant = newsletterVariants[style as keyof typeof newsletterVariants];
  
  return `
    <div class="space-y-4">
      ${newsletter.title ? `<h3 class="font-semibold text-lg">${newsletter.title}</h3>` : ''}
      ${newsletter.description ? `<p class="text-muted-foreground">${newsletter.description}</p>` : ''}
      
      <form action="${newsletter.action || '/newsletter'}" method="post" class="${formVariant.container}">
        <input type="email" 
               name="${newsletter.inputName || 'email'}"
               placeholder="${newsletter.placeholder || 'Enter your email'}"
               class="${formVariant.input}"
               required>
        <button type="submit" class="${formVariant.button}">
          ${newsletter.buttonText || 'Subscribe'}
        </button>
      </form>
      
      ${newsletter.showPrivacy ? `
        <p class="text-xs text-muted-foreground">
          ${newsletter.frequency ? `${newsletter.frequency}. ` : ''}
          ${newsletter.privacyLink ? `By subscribing, you agree to our <a href="${newsletter.privacyLink}" class="underline hover:no-underline">Privacy Policy</a>.` : 'We respect your privacy.'}
        </p>
      ` : ''}
    </div>
  `;
}

/**
 * Generates app download links HTML
 */
function generateAppDownloads(apps: AppDownload[]): string {
  if (!apps || apps.length === 0) return '';
  
  return `
    <div class="space-y-4">
      <h3 class="font-semibold">Download Our App</h3>
      <div class="flex flex-wrap gap-3">
        ${apps.map(app => `
          <a href="${app.href}" 
             target="_blank" 
             rel="noopener noreferrer"
             class="block hover:opacity-80 transition-opacity">
            ${app.badge ? 
              `<img src="${app.badge}" alt="Download on ${app.platform}" class="h-10 w-auto">` :
              `<div class="bg-black text-white px-4 py-2 rounded text-sm font-medium">
                ${app.label || `Download for ${app.platform}`}
              </div>`
            }
          </a>
        `).join('')}
      </div>
      ${apps.some(app => app.qrCode) ? `
        <div class="flex items-center space-x-4">
          <span class="text-sm text-muted-foreground">Scan to download:</span>
          ${apps.filter(app => app.qrCode).map(app => `
            <img src="${app.qrCode}" alt="QR code for ${app.platform}" class="w-16 h-16">
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates trust badges HTML
 */
function generateTrustBadges(badges: FooterProps['trustBadges'], layout: string = 'inline'): string {
  if (!badges || badges.length === 0) return '';
  
  const layoutVariant = trustBadgeVariants[layout as keyof typeof trustBadgeVariants];
  
  return `
    <div class="${layoutVariant}">
      ${badges.map(badge => `
        ${badge.href ? 
          `<a href="${badge.href}" target="_blank" rel="noopener noreferrer" class="block hover:opacity-80 transition-opacity">
            <img src="${badge.image}" alt="${badge.alt}" class="h-8 w-auto">
          </a>` :
          `<img src="${badge.image}" alt="${badge.alt}" class="h-8 w-auto">`
        }
      `).join('')}
    </div>
  `;
}

/**
 * Generates payment methods HTML
 */
function generatePaymentMethods(methods: FooterProps['paymentMethods'], layout: string = 'cards'): string {
  if (!methods || methods.length === 0) return '';
  
  const layoutVariant = paymentMethodVariants[layout as keyof typeof paymentMethodVariants];
  
  return `
    <div class="space-y-2">
      <span class="text-sm text-muted-foreground">We accept:</span>
      <div class="${layoutVariant}">
        ${methods.map(method => `
          <div class="bg-white p-2 rounded border border-border flex items-center justify-center">
            ${generateIcon(method.icon, 'w-6 h-6 text-gray-600')}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/**
 * Generates company information HTML
 */
function generateCompanyInfo(company: FooterProps['company'], style: string): string {
  if (!company) return '';
  
  return `
    <div class="space-y-4">
      ${company.logo ? generateLogo(company.logo, 'h-8 w-auto mb-4') : ''}
      ${company.name ? `<h3 class="font-semibold text-lg">${company.name}</h3>` : ''}
      ${company.description ? `<p class="text-muted-foreground">${company.description}</p>` : ''}
      
      ${company.address ? `
        <div class="space-y-2">
          <div class="flex items-start space-x-2">
            ${generateIcon('map-pin', 'w-4 h-4 mt-0.5 text-muted-foreground')}
            <div class="text-sm text-muted-foreground">
              ${company.address.street ? `<div>${company.address.street}</div>` : ''}
              <div>
                ${company.address.city ? company.address.city : ''}${company.address.state ? `, ${company.address.state}` : ''} ${company.address.zip || ''}
              </div>
              ${company.address.country ? `<div>${company.address.country}</div>` : ''}
            </div>
          </div>
        </div>
      ` : ''}
      
      ${company.contact ? `
        <div class="space-y-2">
          ${company.contact.phone ? `
            <div class="flex items-center space-x-2">
              ${generateIcon('phone', 'w-4 h-4 text-muted-foreground')}
              <a href="tel:${company.contact.phone}" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                ${company.contact.phone}
              </a>
            </div>
          ` : ''}
          ${company.contact.email ? `
            <div class="flex items-center space-x-2">
              ${generateIcon('mail', 'w-4 h-4 text-muted-foreground')}
              <a href="mailto:${company.contact.email}" class="text-sm text-muted-foreground hover:text-foreground transition-colors">
                ${company.contact.email}
              </a>
            </div>
          ` : ''}
        </div>
      ` : ''}
      
      ${company.hours ? `
        <div class="space-y-1">
          <div class="flex items-center space-x-2">
            ${generateIcon('clock', 'w-4 h-4 text-muted-foreground')}
            <span class="text-sm font-medium text-muted-foreground">Business Hours</span>
          </div>
          <div class="text-sm text-muted-foreground ml-6">
            ${company.hours.weekdays ? `<div>Mon-Fri: ${company.hours.weekdays}</div>` : ''}
            ${company.hours.weekends ? `<div>Sat-Sun: ${company.hours.weekends}</div>` : ''}
            ${company.hours.timezone ? `<div class="text-xs">${company.hours.timezone}</div>` : ''}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates back to top button HTML
 */
function generateBackToTop(style: string = 'circle'): string {
  const buttonVariant = backToTopVariants[style as keyof typeof backToTopVariants];
  
  return `
    <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})" 
            class="${buttonVariant} hidden"
            id="back-to-top"
            aria-label="Back to top">
      ${generateIcon('chevron-up', 'w-5 h-5')}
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

/**
 * Main footer template function
 */
export function footerTemplate(props: FooterProps): string {
  const {
    company,
    sections = [],
    social = [],
    newsletter,
    appDownloads = [],
    variant = 'standard',
    style = 'modern',
    theme = 'light',
    copyright,
    copyrightYear,
    legal = [],
    languages,
    currencies,
    trustBadges = [],
    paymentMethods = [],
    awards = [],
    backToTop = false,
    maxWidth = 'xl',
    centered = false,
    animated = true,
    enableHover = true,
    showSeparator = true,
    sticky = false,
    spacing,
    responsive,
    analytics,
    containerClassName = '',
    sectionClassName = '',
    linkClassName = '',
    socialClassName = '',
    newsletterClassName = '',
    copyrightClassName = '',
    seo,
    sectionId = 'footer'
  } = props;

  // Get variant configurations
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const themeConfig = themeVariants[theme];
  const spacingConfig = spacing ? spacingVariants[spacing.top || 'normal'] : spacingVariants.normal;

  // Build container classes
  let containerClasses = `${layoutConfig.container} ${themeConfig.container} ${styleConfig.container}`;
  if (sticky) containerClasses += ' sticky bottom-0 z-40';
  if (animated) containerClasses += ' transition-all duration-300';

  // Get current year for copyright
  const currentYear = copyrightYear || new Date().getFullYear().toString();
  const copyrightText = copyright || `© ${currentYear} ${company?.name || 'Company Name'}. All rights reserved.`;

  return `
    <footer class="${containerClasses} ${containerClassName}" 
            ${sectionId ? `id="${sectionId}"` : ''}
            ${seo?.organizationSchema ? 'itemscope itemtype="https://schema.org/Organization"' : ''}>
      
      <div class="max-w-${maxWidth} mx-auto ${spacingConfig.section} ${spacingConfig.top} ${spacingConfig.bottom}">
        
        <!-- Main Footer Content -->
        <div class="${layoutConfig.sections}">
          
          <!-- Company Information -->
          ${company ? `
            <div class="${sectionClassName}">
              ${generateCompanyInfo(company, style)}
            </div>
          ` : ''}
          
          <!-- Footer Sections -->
          ${sections.map(section => `
            <div class="${sectionClassName}">
              ${generateFooterSection(section, style)}
            </div>
          `).join('')}
          
          <!-- Newsletter Signup -->
          ${newsletter?.enabled ? `
            <div class="${sectionClassName} ${newsletterClassName}">
              ${generateNewsletterForm(newsletter, variant === 'newsletter' ? 'stacked' : 'inline')}
            </div>
          ` : ''}
          
          <!-- App Downloads -->
          ${appDownloads.length > 0 ? `
            <div class="${sectionClassName}">
              ${generateAppDownloads(appDownloads)}
            </div>
          ` : ''}
          
        </div>
        
        <!-- Trust Badges & Certifications -->
        ${trustBadges.length > 0 || paymentMethods.length > 0 || awards.length > 0 ? `
          <div class="border-t border-border pt-8 mt-8 space-y-6">
            ${trustBadges.length > 0 ? `
              <div>
                <h4 class="text-sm font-medium text-muted-foreground mb-4">Trusted by</h4>
                ${generateTrustBadges(trustBadges, 'inline')}
              </div>
            ` : ''}
            
            ${paymentMethods.length > 0 ? generatePaymentMethods(paymentMethods, 'cards') : ''}
            
            ${awards.length > 0 ? `
              <div>
                <h4 class="text-sm font-medium text-muted-foreground mb-4">Awards & Recognition</h4>
                <div class="flex flex-wrap items-center gap-4">
                  ${awards.map(award => `
                    ${award.href ? 
                      `<a href="${award.href}" target="_blank" rel="noopener noreferrer" class="block hover:opacity-80 transition-opacity">
                        <img src="${award.image}" alt="${award.alt}" class="h-12 w-auto">
                        ${award.year ? `<div class="text-xs text-center text-muted-foreground mt-1">${award.year}</div>` : ''}
                      </a>` :
                      `<div>
                        <img src="${award.image}" alt="${award.alt}" class="h-12 w-auto">
                        ${award.year ? `<div class="text-xs text-center text-muted-foreground mt-1">${award.year}</div>` : ''}
                      </div>`
                    }
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        ` : ''}
        
        <!-- Bottom Section -->
        <div class="${layoutConfig.bottom}">
          
          <!-- Copyright -->
          <div class="${layoutConfig.copyright} ${copyrightClassName}">
            ${copyrightText}
          </div>
          
          <!-- Legal Links -->
          ${legal.length > 0 ? `
            <div class="flex flex-wrap items-center space-x-6">
              ${legal.map(link => generateFooterLink(link, style)).join('')}
            </div>
          ` : ''}
          
          <!-- Language & Currency Selectors -->
          <div class="flex items-center space-x-4">
            ${languages?.enabled ? `
              <div class="relative">
                <button class="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ${generateIcon('globe', 'w-4 h-4')}
                  <span>${languages.current}</span>
                  ${generateIcon('chevron-up', 'w-3 h-3')}
                </button>
                <!-- Language dropdown would be here -->
              </div>
            ` : ''}
            
            ${currencies?.enabled ? `
              <div class="relative">
                <button class="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  ${generateIcon('dollar-sign', 'w-4 h-4')}
                  <span>${currencies.current}</span>
                  ${generateIcon('chevron-up', 'w-3 h-3')}
                </button>
                <!-- Currency dropdown would be here -->
              </div>
            ` : ''}
          </div>
          
          <!-- Social Media Links -->
          ${social.length > 0 ? `
            <div class="${socialClassName}">
              ${generateSocialLinks(social, 'minimal')}
            </div>
          ` : ''}
          
        </div>
        
      </div>
      
    </footer>
    
    <!-- Back to Top Button -->
    ${backToTop ? generateBackToTop('circle') : ''}
    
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
    ` : ''}
    
    ${analytics?.trackNewsletterSignup ? `
      <script>
        document.querySelector('footer form')?.addEventListener('submit', () => {
          gtag?.('event', 'newsletter_signup', {
            'form_location': 'footer'
          });
        });
      </script>
    ` : ''}
  `;
}