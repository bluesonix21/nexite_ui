/**
 * @component Header Minimal Section
 * @description Clean minimalist header with essential navigation elements and refined typography
 * @category sections
 * @usage portfolio, agency, studio, blog, personal-site, startup, creative, design-focused
 * @style clean, modern, classic, bold, elegant, minimal, refined, sophisticated
 * @responsive mobile-first design, touch-friendly, minimal mobile menu, responsive typography
 * @dependencies tailwindcss, minimal-navigation, typography-system, clean-design
 * @keywords header, minimal, navigation, clean, simple, elegant, typography, minimalist, refined
 * @difficulty beginner
 * @performance optimized, lightweight, fast-loading, minimal-javascript, css-focused
 * @accessibility AAA compliant, keyboard-navigation, screen-reader-friendly, semantic-html
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerMinimalTemplate } from './template';
import { 
  HeaderMinimalProps, 
  HeaderMinimalVariant, 
  HeaderMinimalStyle, 
  HeaderMinimalTheme 
} from './types';

export const headerMinimalComponent: NexiteComponent<HeaderMinimalProps> = {
  // Basic Information
  id: 'nx-sections-header-minimal',
  label: 'Header – Minimal',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="4" x="3" y="4" rx="2"/>
    <path d="M7 12h10"/>
  </svg>`,
  description: 'Clean minimalist header with essential navigation elements and refined typography',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A minimalist, stripped-down header component designed for portfolios, creative agencies, and design-focused websites. Emphasizes simplicity, clean typography, and essential navigation only. Perfect for creatives, artists, designers, and brands that value content-first approach with sophisticated simplicity.',
    keywords: [
      // Primary minimal characteristics
      'minimal', 'minimalist', 'simple', 'clean', 'stripped-down', 'essential',
      'refined', 'pure', 'uncluttered', 'basic', 'streamlined', 'focused',
      
      // Core functionality
      'header', 'navigation', 'navbar', 'minimal-header', 'clean-header',
      'simple-navigation', 'basic-nav', 'essential-nav', 'content-first',
      
      // Design philosophy
      'less-is-more', 'content-focused', 'distraction-free', 'whitespace',
      'breathing-room', 'spacious', 'airy', 'unobtrusive', 'subtle',
      'understated', 'elegant-simplicity', 'sophisticated-minimal',
      
      // Typography focused
      'typography', 'font-focused', 'text-heavy', 'readable', 'legible',
      'serif-fonts', 'sans-serif', 'letter-spacing', 'font-weight',
      'text-transform', 'elegant-typography', 'refined-text',
      
      // Creative use cases
      'portfolio', 'agency', 'studio', 'creative', 'design', 'art',
      'photography', 'architecture', 'writer', 'blogger', 'artist',
      'designer', 'freelancer', 'consultant', 'personal-brand',
      
      // Layout styles
      'centered-layout', 'split-navigation', 'inline-menu', 'horizontal-nav',
      'logo-left', 'nav-right', 'symmetric', 'asymmetric', 'balanced',
      'proportional', 'geometric', 'grid-based', 'modular',
      
      // Visual characteristics
      'monochrome', 'black-white', 'high-contrast', 'subtle-colors',
      'neutral-palette', 'grayscale', 'single-color', 'two-tone',
      'subtle-accents', 'muted-colors', 'natural-colors',
      
      // Performance benefits
      'lightweight', 'fast-loading', 'performance-optimized', 'minimal-css',
      'minimal-javascript', 'efficient', 'lean', 'optimized', 'quick',
      'responsive', 'mobile-friendly', 'touch-optimized'
    ],
    
    useCases: [
      'portfolio-website', 'creative-agency', 'design-studio', 'personal-blog',
      'artist-portfolio', 'photographer-site', 'architecture-firm', 'writer-website',
      'freelancer-portfolio', 'consulting-site'
    ],
    
    styles: [
      'minimal', 'clean', 'simple', 'refined', 'elegant',
      'modern', 'classic', 'sophisticated', 'understated'
    ],
    
    variants: [
      'default', 'centered', 'split', 'inline', 'stacked'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'I need a minimal header',
      'Create a simple navigation',
      'Add a clean header',
      'Build a minimalist navbar',
      'Create a stripped-down header',
      'Add a content-first navigation',
      'Build a portfolio header',
      'Create a typography-focused header',
      'Add an elegant minimal header',
      'Build a refined navigation'
    ],
    
    industries: [
      'creative', 'design', 'photography', 'architecture', 'art',
      'writing', 'blogging', 'consulting', 'freelance', 'portfolio'
    ]
  },

  // Template & Rendering
  template: headerMinimalTemplate,
  
  // Default Props
  defaultProps: {
    logo: {
      text: 'MINIMAL',
      type: 'text',
      url: '/',
      size: 'medium',
      weight: 'normal'
    },
    navigation: [
      { label: 'Work', url: '/work' },
      { label: 'About', url: '/about' },
      { label: 'Services', url: '/services' },
      { label: 'Contact', url: '/contact' }
    ],
    cta: {
      text: 'Get Started',
      url: '/contact',
      style: 'solid',
      size: 'medium'
    },
    showMobileMenu: true,
    mobileMenuStyle: 'slide',
    variant: 'default',
    style: 'clean',
    theme: 'light',
    fixed: false,
    transparent: false,
    showBorder: true,
    borderStyle: 'solid',
    padding: 'normal',
    containerWidth: '7xl',
    typography: {
      weight: 'normal',
      letterSpacing: 'normal',
      textTransform: 'none'
    },
    animation: {
      hover: 'none',
      transition: 'normal'
    },
    spacing: {
      navItems: 'normal',
      sections: 'normal'
    }
  },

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
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['logo', 'navigation'],

  // Preview Configuration
  preview: {
    demoProps: {
      logo: {
        text: 'STUDIO',
        type: 'text',
        url: '/',
        size: 'medium',
        weight: 'light'
      },
      navigation: [
        { label: 'Portfolio', url: '/portfolio' },
        { label: 'About', url: '/about' },
        { label: 'Services', url: '/services' },
        { label: 'Journal', url: '/journal' },
        { label: 'Contact', url: '/contact' }
      ],
      cta: {
        text: 'Hire Us',
        url: '/contact',
        style: 'minimal',
        size: 'medium'
      },
      variant: 'centered',
      style: 'elegant',
      theme: 'light',
      transparent: true,
      showBorder: false,
      typography: {
        weight: 'light',
        letterSpacing: 'wide',
        textTransform: 'uppercase'
      },
      animation: {
        hover: 'underline',
        transition: 'smooth'
      },
      spacing: {
        navItems: 'wide',
        sections: 'generous'
      }
    },
    containerClasses: 'min-h-screen bg-white',
    description: 'Clean minimalist header with refined typography and essential navigation perfect for portfolios, creative agencies, and design-focused websites'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['header', 'navigation', 'minimal', 'clean', 'simple', 'portfolio', 'creative']
};

export default headerMinimalComponent;