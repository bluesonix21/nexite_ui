/**
 * @component Hero Section
 * @description Professional hero sections for landing pages, homepages, and product pages with multiple layouts, CTA options, and media support
 * @category sections
 * @usage homepage, landing-page, product-page, about-page, portfolio, startup, saas, corporate
 * @style modern, bold, elegant, gradient, professional, impactful, conversion-focused
 * @responsive mobile-first design, touch-friendly CTAs, scalable typography, adaptive layouts
 * @dependencies tailwindcss, lucide-react (icons), responsive-images, video-support
 * @keywords hero, banner, landing, homepage, header, introduction, welcome, above-fold, first-impression, call-to-action, cta, conversion, headline, tagline, value-proposition, pitch, lead-generation
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { heroTemplate } from './template';
import { HeroProps } from './types';
import { heroVariants } from './variants';

export const heroComponent: NexiteComponent<HeroProps> = {
  // Basic Information
  id: 'nx-sections-hero',
  label: 'Hero Section',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="18" x="3" y="3" rx="2"/>
    <path d="M9 9h6v6H9z"/>
    <path d="m9 3 3 3-3 3"/>
    <path d="m15 9 3 3-3 3"/>
  </svg>`,
  description: 'Professional hero sections with multiple layouts and call-to-action options',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive hero section component for creating impactful landing pages and homepages. Supports multiple layouts (centered, split, minimal, full-width, card), customizable CTAs, media integration (images, videos), background options (solid, gradient, image, video), and professional styling variants. Perfect for startups, SaaS products, corporate sites, and personal portfolios.',
    keywords: [
      // Primary keywords
      'hero', 'banner', 'landing', 'homepage', 'header', 'section',
      
      // Functional keywords  
      'introduction', 'welcome', 'above-fold', 'first-impression',
      'call-to-action', 'cta', 'conversion', 'lead-generation',
      'headline', 'tagline', 'value-proposition', 'pitch',
      
      // Layout keywords
      'centered', 'split', 'minimal', 'full-width', 'card',
      'responsive', 'mobile-first', 'desktop', 'tablet',
      
      // Style keywords
      'modern', 'bold', 'elegant', 'gradient', 'professional',
      'startup', 'corporate', 'creative', 'impactful',
      
      // Media keywords
      'image', 'video', 'background', 'media', 'visual',
      
      // Business keywords
      'startup', 'saas', 'product', 'service', 'business',
      'marketing', 'branding', 'promotion'
    ],
    
    useCases: [
      'homepage', 'landing-page', 'product-page', 'about-page', 
      'portfolio', 'saas', 'startup', 'corporate', 'personal',
      'ecommerce', 'documentation', 'dashboard'
    ],
    
    styles: [
      'modern', 'bold', 'elegant', 'minimal', 'startup',
      'corporate', 'creative', 'professional', 'impactful'
    ],
    
    variants: [
      // Layout variants
      'centered', 'split', 'minimal', 'full-width', 'card',
      
      // Size variants  
      'small', 'medium', 'large', 'extra-large',
      
      // Style variants
      'modern', 'bold', 'elegant', 'startup', 'corporate',
      
      // Theme variants
      'light', 'dark', 'gradient', 'branded',
      
      // Background variants
      'solid', 'gradient', 'image', 'video', 'pattern'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-features',
      'nx-sections-cta',
      'nx-forms-newsletter',
      'nx-sections-testimonials'
    ],
    
    intents: [
      'I need a hero section',
      'Create a landing page header',
      'Add a homepage banner',
      'Make a call-to-action section',
      'Create a product introduction',
      'Build a startup homepage',
      'Add a welcome section', 
      'Create a professional header',
      'I want a modern hero',
      'Add a video background hero',
      'Create a split layout hero',
      'Make a minimal hero section',
      'Add a gradient hero',
      'Create a full-width banner',
      'Build a conversion-focused header',
      'Add an above-fold section',
      'Create a value proposition section',
      'Make a product pitch section'
    ],
    
    industries: [
      'saas', 'startup', 'technology', 'corporate', 'consulting',
      'ecommerce', 'marketing', 'design', 'development', 'business',
      'finance', 'healthcare', 'education', 'nonprofit', 'personal'
    ]
  },

  // Template & Rendering
  template: heroTemplate,
  
  // Default Props - Professional defaults
  defaultProps: {
    title: 'Build something amazing',
    subtitle: 'Create beautiful, responsive websites with our professional components and AI-powered tools.',
    variant: 'centered',
    size: 'lg',
    style: 'modern',
    theme: 'light',
    textAlign: 'center',
    maxWidth: 'lg',
    primaryCTA: {
      text: 'Get Started',
      href: '#',
      variant: 'primary',
      size: 'lg',
      icon: 'arrow-right',
      iconPosition: 'right'
    },
    secondaryCTA: {
      text: 'Learn More',
      href: '#',
      variant: 'outline',
      size: 'lg'
    },
    animated: true,
    showScrollIndicator: false,
    sectionId: 'hero'
  },

  // Variants Configuration
  variants: heroVariants,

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
  dependencies: ['tailwindcss', 'lucide-react'],
  responsive: true,
  requiredProps: ['title'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Transform Your Ideas Into Reality',
      subtitle: 'Build professional websites with our AI-powered component library. Fast, beautiful, and accessible.',
      tagline: 'Next Generation Web Builder',
      variant: 'split',
      size: 'lg',
      style: 'startup',
      theme: 'gradient',
      primaryCTA: {
        text: 'Start Building',
        href: '#',
        variant: 'primary',
        size: 'lg',
        icon: 'arrow-right',
        iconPosition: 'right'
      },
      secondaryCTA: {
        text: 'View Demo',
        href: '#',
        variant: 'outline', 
        size: 'lg',
        icon: 'play',
        iconPosition: 'left'
      },
      badge: {
        text: 'Now in Beta',
        icon: 'external',
        isNew: true,
        variant: 'default'
      },
      media: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop',
        alt: 'Modern web development dashboard'
      },
      animated: true,
      showScrollIndicator: true
    },
    containerClasses: 'min-h-screen bg-background',
    description: 'A stunning hero section with split layout, gradient styling, and call-to-action buttons'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['hero', 'landing', 'header', 'cta', 'conversion', 'professional']
};

export default heroComponent;

// Export types for external use
export type { HeroProps, HeroCTA, HeroMedia, HeroBackground, HeroBadge } from './types';
export { heroVariants } from './variants';
export { heroTemplate } from './template';