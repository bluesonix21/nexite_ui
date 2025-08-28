/**
 * @component Features Section
 * @description Professional features sections for showcasing product capabilities, service benefits, and key highlights with multiple layouts and styling options
 * @category sections
 * @usage product-page, landing-page, homepage, service-page, about-page, marketing
 * @style modern, minimal, corporate, creative, tech, elegant
 * @responsive mobile-first design, adaptive grids, scalable icons, flexible layouts
 * @dependencies tailwindcss, lucide-react (icons), responsive-grid, hover-effects
 * @keywords features, benefits, highlights, capabilities, services, grid, cards, icons, showcase, presentation, product-features, service-benefits
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { featuresTemplate } from './template';
import { FeaturesProps } from './types';
import { featuresVariants } from './variants';

export const featuresComponent: NexiteComponent<FeaturesProps> = {
  // Basic Information
  id: 'nx-sections-features',
  label: 'Features Section',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="7" height="7" x="3" y="3" rx="1"/>
    <rect width="7" height="7" x="14" y="3" rx="1"/>
    <rect width="7" height="7" x="3" y="14" rx="1"/>
    <rect width="7" height="7" x="14" y="14" rx="1"/>
  </svg>`,
  description: 'Professional features sections with multiple layouts, icons, and styling options',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive features section component for showcasing product capabilities, service benefits, and key highlights. Supports multiple layouts (grid, list, cards, highlight, minimal, bento), extensive icon library, image support, customizable styling variants, and responsive design. Perfect for product pages, landing pages, service presentations, and marketing websites.',
    
    keywords: [
      // Primary keywords
      'features', 'benefits', 'highlights', 'capabilities', 'services', 'showcase',
      
      // Layout keywords
      'grid', 'list', 'cards', 'bento', 'highlight', 'minimal',
      'columns', 'responsive', 'layout', 'presentation',
      
      // Visual keywords
      'icons', 'images', 'badges', 'links', 'hover-effects',
      'animations', 'transitions', 'modern', 'professional',
      
      // Content keywords
      'product-features', 'service-benefits', 'key-points', 'selling-points',
      'advantages', 'specifications', 'details', 'overview',
      
      // Business keywords
      'marketing', 'conversion', 'presentation', 'promotion',
      'product-page', 'landing-page', 'sales', 'showcase',
      
      // Style keywords
      'modern', 'minimal', 'corporate', 'creative', 'tech',
      'elegant', 'professional', 'clean', 'organized',
      
      // Technical keywords
      'responsive', 'accessible', 'interactive', 'optimized',
      'scalable', 'flexible', 'customizable', 'adaptive'
    ],
    
    useCases: [
      'product-page', 'landing-page', 'homepage', 'service-page',
      'about-page', 'marketing', 'saas', 'startup', 'corporate',
      'ecommerce', 'portfolio', 'documentation', 'comparison'
    ],
    
    styles: [
      'modern', 'minimal', 'corporate', 'creative', 'tech',
      'elegant', 'professional', 'clean', 'organized'
    ],
    
    variants: [
      // Layout variants
      'grid', 'list', 'cards', 'highlight', 'minimal',
      'icons-left', 'icons-top', 'bento',
      
      // Column variants
      '1-column', '2-columns', '3-columns', '4-columns', '6-columns',
      
      // Style variants
      'modern', 'minimal', 'corporate', 'creative', 'tech', 'elegant',
      
      // Theme variants
      'light', 'dark', 'neutral', 'branded', 'gradient'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-hero',
      'nx-sections-cta',
      'nx-sections-testimonials',
      'nx-sections-pricing',
      'nx-forms-newsletter'
    ],
    
    intents: [
      'I need a features section',
      'Show product features',
      'Create a benefits grid',
      'Add service highlights',
      'Display key capabilities',
      'Make a features list',
      'Show product benefits',
      'Create feature cards',
      'Add highlights section',
      'Display service features',
      'Create capabilities overview',
      'Show key features',
      'Add benefits showcase',
      'Create feature grid',
      'Display product highlights',
      'Show service benefits',
      'Add features with icons',
      'Create modern features',
      'Show feature comparison',
      'Add capability cards',
      'Display feature list',
      'Create benefits section',
      'Show product overview',
      'Add service showcase',
      'Create feature presentation'
    ],
    
    industries: [
      'saas', 'startup', 'technology', 'corporate', 'consulting',
      'ecommerce', 'marketing', 'design', 'development', 'business',
      'finance', 'healthcare', 'education', 'nonprofit', 'personal',
      'manufacturing', 'retail', 'hospitality', 'automotive'
    ],
    
    contentTypes: [
      'product-features', 'service-benefits', 'key-highlights',
      'capabilities', 'specifications', 'advantages', 'selling-points',
      'feature-comparison', 'benefit-overview', 'service-details'
    ]
  },

  // Template & Rendering
  template: featuresTemplate,
  
  // Default Props - Professional defaults
  defaultProps: {
    features: [
      {
        title: 'Fast & Reliable',
        description: 'Lightning-fast performance with 99.9% uptime guarantee. Your users will never wait.',
        icon: 'zap'
      },
      {
        title: 'Secure by Design',
        description: 'Enterprise-grade security with end-to-end encryption and compliance standards.',
        icon: 'shield'
      },
      {
        title: 'Global Scale',
        description: 'Worldwide infrastructure ensuring low latency and high availability everywhere.',
        icon: 'globe'
      }
    ],
    variant: 'grid',
    columns: 3,
    style: 'modern',
    theme: 'light',
    iconDisplay: 'default',
    textAlign: 'center',
    maxWidth: 'lg',
    showIcons: true,
    showImages: true,
    showLinks: true,
    showBadges: true,
    enableHover: true,
    animated: true,
    spacing: {
      section: 'normal',
      features: 'normal'
    },
    sectionId: 'features'
  },

  // Variants Configuration
  variants: featuresVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    icons: true,
    animations: true,
    responsive: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'lucide-react'],
  responsive: true,
  requiredProps: ['features'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Why Choose Our Platform',
      subtitle: 'Powerful features designed to accelerate your workflow and boost productivity',
      features: [
        {
          title: 'AI-Powered Automation',
          description: 'Automate repetitive tasks with intelligent AI that learns from your workflow patterns.',
          icon: 'cpu',
          badge: { text: 'NEW', variant: 'primary' }
        },
        {
          title: 'Real-time Collaboration',
          description: 'Work together seamlessly with your team in real-time, no matter where you are.',
          icon: 'users',
          link: { href: '#collaboration', text: 'Learn more' }
        },
        {
          title: 'Enterprise Security',
          description: 'Bank-level security with SOC 2 compliance and end-to-end encryption.',
          icon: 'shield',
          priority: 'high'
        },
        {
          title: 'Lightning Fast',
          description: 'Optimized performance delivering results in milliseconds, not seconds.',
          icon: 'zap'
        },
        {
          title: 'Global Infrastructure',
          description: 'Deployed across 50+ regions worldwide for optimal performance everywhere.',
          icon: 'globe'
        },
        {
          title: '24/7 Support',
          description: 'Round-the-clock expert support whenever you need help or have questions.',
          icon: 'clock'
        }
      ],
      variant: 'cards',
      columns: 3,
      style: 'modern',
      theme: 'light',
      iconDisplay: 'default',
      textAlign: 'center',
      showIcons: true,
      showLinks: true,
      showBadges: true,
      enableHover: true,
      animated: true,
      spacing: {
        section: 'normal',
        features: 'normal'
      }
    },
    containerClasses: 'bg-background',
    description: 'A modern features section with cards layout, icons, and interactive hover effects'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['features', 'grid', 'cards', 'icons', 'benefits', 'showcase', 'professional']
};

export default featuresComponent;

// Export types for external use
export type { 
  FeaturesProps, 
  Feature, 
  FeaturesVariant, 
  FeaturesStyle, 
  FeaturesTheme,
  FeaturesColumns 
} from './types';
export { featuresVariants } from './variants';
export { featuresTemplate } from './template';