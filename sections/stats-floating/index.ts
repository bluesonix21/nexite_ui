/**
 * @component Floating Stats
 * @description Dynamic statistics section with floating animations, multiple layouts (floating, grid, carousel, scattered, orbit, masonry), and modern card styles
 * @category sections
 * @usage dashboard, landing-page, analytics, reports, metrics, kpi, performance
 * @style floating, glass, neon, gradient, neumorphic, minimal, cosmic
 * @responsive mobile-first design, adaptive layouts, touch-friendly, flexible grids
 * @dependencies tailwindcss, animations, count-up, parallax, 3d-transforms
 * @keywords stats, metrics, floating, animated, dashboard, kpi, analytics, numbers, counters
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { floatingStatsTemplate } from './template';
import { FloatingStatsProps } from './types';
import { floatingStatsVariants } from './variants';

export const floatingStatsComponent: NexiteComponent<FloatingStatsProps> = {
  // Basic Information
  id: 'nx-sections-stats-floating',
  label: 'Floating Stats',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 3v18h18"/>
    <path d="M18 17V9"/>
    <path d="M13 17V5"/>
    <path d="M8 17v-3"/>
    <circle cx="18" cy="5" r="2"/>
    <circle cx="13" cy="9" r="2"/>
    <circle cx="8" cy="13" r="2"/>
  </svg>`,
  description: 'Dynamic floating statistics with animations and modern styles',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A modern statistics section component with floating animations and multiple layouts including floating, grid, carousel, scattered, orbit, and masonry. Features glassmorphism, neon, gradient, and neumorphic card styles, count-up animations, trend indicators, parallax effects, and 3D transforms. Perfect for dashboards, analytics pages, and showcasing key metrics with visual impact.',
    
    keywords: [
      // Primary keywords
      'stats', 'statistics', 'metrics', 'floating', 'animated',
      'dashboard', 'kpi', 'analytics', 'numbers', 'counters',
      
      // Layout keywords
      'floating-stats', 'grid-stats', 'carousel-stats', 'scattered-stats',
      'orbit-stats', 'masonry-stats', 'dynamic-layout',
      
      // Visual keywords
      'glassmorphism', 'neon', 'gradient', 'neumorphic', 'minimal',
      'cosmic', 'aurora', 'particles', 'blur-effects',
      
      // Animation keywords
      'float-animation', 'pulse', 'bounce', 'orbit-animation', 'wave',
      'count-up', 'parallax', '3d-transforms', 'hover-effects',
      
      // Feature keywords
      'trend-indicators', 'icons', 'progress', 'real-time',
      'live-stats', 'interactive', 'responsive-metrics',
      
      // Business keywords
      'performance', 'growth', 'revenue', 'conversion', 'engagement',
      'user-metrics', 'business-metrics', 'key-indicators'
    ],
    
    useCases: [
      'dashboard', 'landing-page', 'analytics', 'reports',
      'homepage', 'about', 'saas', 'startup', 'corporate',
      'ecommerce', 'portfolio', 'marketing', 'performance'
    ],
    
    styles: [
      'modern', 'futuristic', 'professional', 'creative', 'minimal',
      'bold', 'elegant', 'tech', 'neon', 'cosmic'
    ],
    
    variants: [
      'floating', 'grid', 'carousel', 'scattered', 'orbit', 'masonry',
      'glass', 'solid', 'gradient', 'neon', 'minimal', 'neumorphic'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-stats'
    ],
    
    intents: [
      'I need floating stats',
      'Create animated statistics',
      'Add dynamic metrics',
      'Show floating numbers',
      'Build orbit stats',
      'Add glassmorphism stats',
      'Create neon metrics',
      'Display KPIs',
      'Show dashboard stats',
      'Add count-up animation',
      'Create scattered stats',
      'Build carousel metrics'
    ],
    
    industries: [
      'saas', 'technology', 'finance', 'analytics', 'dashboard',
      'ecommerce', 'marketing', 'startup', 'corporate', 'consulting',
      'healthcare', 'education', 'media', 'gaming'
    ]
  },

  // Template & Rendering
  template: floatingStatsTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Our Impact in Numbers',
    subtitle: 'Real-time metrics showcasing our growth and success',
    variant: 'floating',
    columns: 4,
    size: 'md',
    theme: 'light',
    cardStyle: {
      type: 'glass',
      shadow: 'lg',
      blur: true,
      radius: 'xl'
    },
    animation: {
      enabled: true,
      type: 'float',
      speed: 5,
      stagger: true,
      staggerDelay: 200
    },
    background: {
      type: 'none'
    },
    gap: 'md',
    showIcons: true,
    showTrends: true,
    showDescriptions: false,
    enableCountAnimation: true,
    countDuration: 2000,
    enableHover: true,
    stats: [
      {
        value: 1000,
        label: 'Happy Customers',
        suffix: '+',
        icon: 'users',
        trend: {
          value: 25,
          direction: 'up'
        },
        floatSpeed: 5
      },
      {
        value: 99.9,
        label: 'Uptime',
        suffix: '%',
        icon: 'lightning',
        trend: {
          value: 0.1,
          direction: 'up'
        },
        decimals: 1,
        floatSpeed: 6
      },
      {
        value: 4.9,
        label: 'Rating',
        suffix: '/5',
        icon: 'star',
        trend: {
          value: 0.2,
          direction: 'up'
        },
        decimals: 1,
        floatSpeed: 7
      },
      {
        value: 24,
        label: 'Support',
        suffix: '/7',
        icon: 'heart',
        floatSpeed: 5
      }
    ]
  },

  // Variants Configuration
  variants: floatingStatsVariants,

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
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['stats'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Metrics That Matter',
      subtitle: 'Watch our key performance indicators in real-time',
      variant: 'floating',
      size: 'lg',
      theme: 'gradient',
      cardStyle: {
        type: 'glass',
        shadow: 'xl',
        blur: true
      },
      animation: {
        enabled: true,
        type: 'float',
        speed: 6,
        parallax: true,
        stagger: true
      },
      background: {
        type: 'mesh',
        opacity: 0.2
      },
      showIcons: true,
      showTrends: true,
      enableCountAnimation: true,
      stats: [
        {
          value: 2500,
          label: 'Active Users',
          suffix: 'k',
          icon: 'users',
          gradient: ['#667eea', '#764ba2'],
          trend: {
            value: 15,
            direction: 'up',
            text: 'this month'
          },
          featured: true,
          hoverEffect: 'glow'
        },
        {
          value: 350,
          label: 'Revenue',
          prefix: '$',
          suffix: 'M',
          icon: 'dollar',
          gradient: ['#10b981', '#06b6d4'],
          trend: {
            value: 28,
            direction: 'up',
            text: 'YoY'
          },
          hoverEffect: 'scale'
        },
        {
          value: 98,
          label: 'Satisfaction',
          suffix: '%',
          icon: 'heart',
          gradient: ['#f59e0b', '#ef4444'],
          trend: {
            value: 5,
            direction: 'up'
          },
          hoverEffect: 'tilt'
        },
        {
          value: 12,
          label: 'Countries',
          icon: 'target',
          gradient: ['#8b5cf6', '#ec4899'],
          hoverEffect: 'glow'
        }
      ]
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50',
    description: 'Floating statistics with glassmorphism cards and smooth animations'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['stats', 'metrics', 'floating', 'animated', 'dashboard', 'modern', 'interactive']
};

export default floatingStatsComponent;

// Export types for external use
export type { 
  FloatingStatsProps, 
  FloatingStat, 
  FloatingAnimation, 
  FloatingBackground,
  FloatingCardStyle
} from './types';
export { floatingStatsVariants } from './variants';
export { floatingStatsTemplate } from './template';