/**
 * @fileoverview Header Minimal component examples
 * Comprehensive examples showcasing different minimal header configurations
 */

import { HeaderMinimalProps } from './types';

/**
 * Default clean minimal header
 */
export const cleanMinimalHeader: HeaderMinimalProps = {
  logo: {
    text: 'Studio',
    type: 'text',
    url: '/',
    weight: 'light',
    size: 'large'
  },
  navigation: [
    { label: 'Work', url: '/work' },
    { label: 'About', url: '/about' },
    { label: 'Services', url: '/services' },
    { label: 'Journal', url: '/journal' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Start Project',
    url: '/contact',
    style: 'outline',
    size: 'small'
  },
  variant: 'default',
  style: 'clean',
  theme: 'light',
  showBorder: true,
  borderStyle: 'solid',
  padding: 'normal',
  typography: {
    weight: 'light',
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  animation: {
    hover: 'underline',
    transition: 'normal'
  },
  spacing: {
    navItems: 'normal',
    sections: 'normal'
  }
};

/**
 * Centered minimal header for portfolio
 */
export const centeredPortfolioHeader: HeaderMinimalProps = {
  logo: {
    text: 'JANE DOE',
    type: 'wordmark',
    url: '/',
    size: 'large',
    weight: 'bold'
  },
  navigation: [
    { label: 'Portfolio', url: '/portfolio', active: true },
    { label: 'About', url: '/about' },
    { label: 'Contact', url: '/contact' }
  ],
  variant: 'centered',
  style: 'modern',
  theme: 'light',
  showBorder: false,
  padding: 'loose',
  typography: {
    weight: 'medium',
    letterSpacing: 'wide',
    textTransform: 'uppercase'
  },
  animation: {
    hover: 'fade',
    transition: 'slow'
  }
};

/**
 * Split layout for design agency
 */
export const agencyHeader: HeaderMinimalProps = {
  logo: {
    text: 'AGENCY',
    type: 'text',
    url: '/',
    weight: 'bold',
    size: 'medium'
  },
  navigation: [
    { label: 'Projects', url: '/projects' },
    { label: 'Studio', url: '/studio' },
    { label: 'Team', url: '/team' },
    { label: 'News', url: '/news' },
    { label: 'Contact', url: '/contact' }
  ],
  variant: 'split',
  style: 'bold',
  theme: 'light',
  showBorder: true,
  borderStyle: 'solid',
  padding: 'normal',
  showMobileMenu: true,
  mobileMenuStyle: 'fade',
  typography: {
    weight: 'medium',
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  animation: {
    hover: 'none',
    transition: 'fast'
  }
};

/**
 * Inline minimal header for blog
 */
export const blogHeader: HeaderMinimalProps = {
  logo: {
    text: 'thoughts',
    type: 'text',
    url: '/',
    weight: 'light',
    size: 'medium'
  },
  navigation: [
    { label: 'Articles', url: '/articles' },
    { label: 'Topics', url: '/topics' },
    { label: 'About', url: '/about' },
    { label: 'Subscribe', url: '/subscribe' }
  ],
  cta: {
    text: 'Newsletter',
    url: '/newsletter',
    style: 'text',
    size: 'small'
  },
  variant: 'inline',
  style: 'elegant',
  theme: 'light',
  showBorder: true,
  borderStyle: 'dotted',
  padding: 'tight',
  typography: {
    weight: 'light',
    letterSpacing: 'normal',
    textTransform: 'lowercase'
  },
  animation: {
    hover: 'underline',
    transition: 'slow'
  }
};

/**
 * Stacked header for architect portfolio
 */
export const architectHeader: HeaderMinimalProps = {
  logo: {
    text: 'ARCH',
    type: 'text',
    url: '/',
    weight: 'medium',
    size: 'large'
  },
  navigation: [
    { label: 'PROJECTS', url: '/projects' },
    { label: 'PROCESS', url: '/process' },
    { label: 'STUDIO', url: '/studio' },
    { label: 'CONTACT', url: '/contact' }
  ],
  variant: 'stacked',
  style: 'classic',
  theme: 'monochrome',
  showBorder: true,
  borderStyle: 'solid',
  padding: 'loose',
  showMobileMenu: false,
  typography: {
    weight: 'normal',
    letterSpacing: 'wide',
    textTransform: 'uppercase'
  },
  spacing: {
    navItems: 'loose',
    sections: 'normal'
  }
};

/**
 * Dark minimal header
 */
export const darkMinimalHeader: HeaderMinimalProps = {
  logo: {
    text: 'DARK',
    type: 'text',
    url: '/',
    weight: 'bold',
    size: 'medium'
  },
  navigation: [
    { label: 'Home', url: '/', active: true },
    { label: 'Work', url: '/work' },
    { label: 'About', url: '/about' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Hire Us',
    url: '/hire',
    style: 'solid',
    size: 'medium'
  },
  variant: 'default',
  style: 'modern',
  theme: 'dark',
  showBorder: false,
  padding: 'normal',
  typography: {
    weight: 'normal',
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  animation: {
    hover: 'fade',
    transition: 'normal'
  }
};

/**
 * Transparent header for hero sections
 */
export const transparentHeader: HeaderMinimalProps = {
  logo: {
    text: 'BRAND',
    type: 'text',
    url: '/',
    weight: 'medium',
    size: 'large'
  },
  navigation: [
    { label: 'Home', url: '/' },
    { label: 'Features', url: '/features' },
    { label: 'Pricing', url: '/pricing' },
    { label: 'About', url: '/about' }
  ],
  cta: {
    text: 'Get Started',
    url: '/signup',
    style: 'outline',
    size: 'medium'
  },
  variant: 'default',
  style: 'clean',
  theme: 'transparent',
  fixed: true,
  transparent: true,
  showBorder: false,
  padding: 'loose',
  typography: {
    weight: 'medium',
    letterSpacing: 'normal',
    textTransform: 'none'
  }
};

/**
 * Photography portfolio header
 */
export const photographyHeader: HeaderMinimalProps = {
  logo: {
    text: 'LENS',
    type: 'text',
    url: '/',
    weight: 'light',
    size: 'small'
  },
  navigation: [
    { label: 'Portfolio', url: '/portfolio', style: 'dot' },
    { label: 'About', url: '/about', style: 'dot' },
    { label: 'Contact', url: '/contact', style: 'dot' }
  ],
  variant: 'centered',
  style: 'elegant',
  theme: 'light',
  showBorder: false,
  padding: 'loose',
  showMobileMenu: true,
  mobileMenuStyle: 'minimal',
  typography: {
    weight: 'light',
    letterSpacing: 'wide',
    textTransform: 'uppercase'
  },
  animation: {
    hover: 'none',
    transition: 'slow'
  },
  spacing: {
    navItems: 'loose',
    sections: 'loose'
  }
};

/**
 * Startup minimal header
 */
export const startupHeader: HeaderMinimalProps = {
  logo: {
    text: 'startup',
    type: 'text',
    url: '/',
    weight: 'bold',
    size: 'medium'
  },
  navigation: [
    { label: 'Product', url: '/product' },
    { label: 'Features', url: '/features' },
    { label: 'Pricing', url: '/pricing' },
    { label: 'Blog', url: '/blog' }
  ],
  cta: {
    text: 'Try Free',
    url: '/trial',
    style: 'solid',
    size: 'small'
  },
  variant: 'default',
  style: 'modern',
  theme: 'light',
  fixed: true,
  showBorder: true,
  borderStyle: 'solid',
  padding: 'tight',
  containerWidth: '7xl',
  typography: {
    weight: 'medium',
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  animation: {
    hover: 'underline',
    transition: 'fast'
  }
};

/**
 * Artist portfolio header
 */
export const artistHeader: HeaderMinimalProps = {
  logo: {
    text: 'artist',
    type: 'text',
    url: '/',
    weight: 'light',
    size: 'large'
  },
  navigation: [
    { label: 'works', url: '/works' },
    { label: 'exhibitions', url: '/exhibitions' },
    { label: 'about', url: '/about' },
    { label: 'contact', url: '/contact' }
  ],
  variant: 'default',
  style: 'elegant',
  theme: 'light',
  showBorder: false,
  padding: 'loose',
  showMobileMenu: true,
  mobileMenuStyle: 'fade',
  typography: {
    weight: 'light',
    letterSpacing: 'normal',
    textTransform: 'lowercase'
  },
  animation: {
    hover: 'fade',
    transition: 'slow'
  },
  spacing: {
    navItems: 'loose',
    sections: 'normal'
  },
  alignment: {
    logo: 'left',
    nav: 'center',
    cta: 'right'
  }
};

/**
 * Law firm header
 */
export const lawFirmHeader: HeaderMinimalProps = {
  logo: {
    text: 'LAWFIRM',
    type: 'text',
    url: '/',
    weight: 'normal',
    size: 'medium'
  },
  navigation: [
    { label: 'Practice Areas', url: '/practice' },
    { label: 'Our Team', url: '/team' },
    { label: 'About', url: '/about' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Consultation',
    url: '/consultation',
    style: 'outline',
    size: 'small'
  },
  variant: 'default',
  style: 'classic',
  theme: 'light',
  showBorder: true,
  borderStyle: 'solid',
  padding: 'normal',
  containerWidth: '7xl',
  typography: {
    weight: 'normal',
    letterSpacing: 'wide',
    textTransform: 'uppercase'
  },
  animation: {
    hover: 'none',
    transition: 'instant'
  }
};

/**
 * Restaurant header
 */
export const restaurantHeader: HeaderMinimalProps = {
  logo: {
    text: 'BISTRO',
    type: 'text',
    url: '/',
    weight: 'light',
    size: 'large'
  },
  navigation: [
    { label: 'Menu', url: '/menu' },
    { label: 'About', url: '/about' },
    { label: 'Events', url: '/events' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Reserve',
    url: '/reserve',
    style: 'solid',
    size: 'medium'
  },
  variant: 'default',
  style: 'elegant',
  theme: 'light',
  showBorder: true,
  borderStyle: 'solid',
  padding: 'normal',
  typography: {
    weight: 'light',
    letterSpacing: 'wide',
    textTransform: 'uppercase'
  },
  animation: {
    hover: 'underline',
    transition: 'slow'
  }
};

/**
 * Fashion brand header
 */
export const fashionHeader: HeaderMinimalProps = {
  logo: {
    text: 'VOGUE',
    type: 'wordmark',
    url: '/',
    weight: 'light',
    size: 'large'
  },
  navigation: [
    { label: 'COLLECTIONS', url: '/collections' },
    { label: 'LOOKBOOK', url: '/lookbook' },
    { label: 'ABOUT', url: '/about' },
    { label: 'STORES', url: '/stores' }
  ],
  variant: 'centered',
  style: 'elegant',
  theme: 'monochrome',
  showBorder: false,
  padding: 'loose',
  showMobileMenu: false,
  typography: {
    weight: 'light',
    letterSpacing: 'wide',
    textTransform: 'uppercase'
  },
  animation: {
    hover: 'scale',
    transition: 'slow'
  },
  spacing: {
    navItems: 'loose',
    sections: 'loose'
  }
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerMinimalAIUsageExamples = {
  portfolio: {
    context: 'Creative portfolio website',
    aiPrompt: 'Create a minimal header for portfolio with clean typography',
    expectedContent: 'simple navigation, refined typography, essential links',
    businessValue: 'focus on work, distraction-free, professional presentation'
  },
  
  agency: {
    context: 'Design agency website',
    aiPrompt: 'Design a minimal header for creative agency',
    expectedContent: 'bold logo, project navigation, contact CTA',
    businessValue: 'brand focus, clear navigation, conversion oriented'
  },
  
  blog: {
    context: 'Personal blog or journal',
    aiPrompt: 'Build a minimal header for blog with elegant style',
    expectedContent: 'article navigation, topics, newsletter signup',
    businessValue: 'content focus, readability, subscriber conversion'
  },
  
  startup: {
    context: 'Tech startup landing page',
    aiPrompt: 'Create a minimal fixed header for startup',
    expectedContent: 'product info, features, pricing, trial CTA',
    businessValue: 'clear value prop, conversion focus, modern appeal'
  },
  
  artist: {
    context: 'Artist or creative portfolio',
    aiPrompt: 'Design an elegant minimal header for artist',
    expectedContent: 'works, exhibitions, minimal navigation',
    businessValue: 'art focus, gallery feel, sophisticated presentation'
  }
};

/**
 * Performance metrics for minimal headers
 */
export const headerMinimalPerformanceMetrics = {
  loadTime: '< 50ms initial render',
  interactivity: '< 10ms response time',
  fileSize: '< 5KB CSS',
  javascript: '< 2KB JS (optional)',
  animations: '60fps transitions',
  accessibility: 'WCAG AAA compliant',
  mobile: 'Touch-optimized',
  seo: 'Semantic HTML',
  browser: 'Works without JS'
};