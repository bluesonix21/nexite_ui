/**
 * @component Animated Counter
 * @description Numerical animations with various styles and triggers
 * @category interactive
 * @usage stats, metrics, achievements, dashboard, analytics, counters
 * @style modern, minimal, bold, gradient, neon, retro, glassmorphic, brutalist
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for animations
 * @keywords counter, animation, numbers, stats, metrics, countdown, progress
 * @difficulty intermediate
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { animatedCounterTemplate } from './template';
import { AnimatedCounterProps } from './types';
import { animatedCounterVariants } from './variants';

export const animatedCounterComponent: NexiteComponent<AnimatedCounterProps> = {
  // Basic Information
  id: 'nx-interactive-animated-counter',
  label: 'Animated Counter',
  category: 'interactive',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2"/>
    <path d="M9 9l6 6"/>
    <path d="M15 9l-6 6"/>
  </svg>`,
  description: 'Numerical animations with various styles and triggers',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'An advanced animated counter component that brings numbers to life with smooth animations. Features multiple trigger options (viewport, hover, click), various easing functions, progress indicators, circular counters, and sound effects. Perfect for displaying statistics, metrics, achievements, and KPIs. Includes 8 visual styles and 8 layout variants with extensive customization options.',
    keywords: [
      // Primary keywords
      'counter', 'animation', 'numbers', 'stats', 'metrics', 'countdown',
      
      // Feature keywords
      'animated-numbers', 'count-up', 'count-down', 'progress-bar', 'circular-progress',
      'viewport-trigger', 'scroll-animation', 'number-animation', 'statistics',
      
      // Layout keywords
      'single', 'inline', 'grid', 'cards', 'stacked', 'horizontal',
      'circular', 'dashboard', 'metrics-display', 'stats-grid',
      
      // Style keywords
      'modern', 'minimal', 'bold', 'gradient', 'neon', 'retro',
      'glassmorphic', 'brutalist', 'animated-counter', 'number-ticker',
      
      // Use case keywords
      'achievements', 'milestones', 'kpi', 'analytics', 'performance',
      'data-visualization', 'dashboard-metrics', 'company-stats', 'user-metrics'
    ],
    
    useCases: [
      'stats', 'metrics', 'achievements', 'dashboard', 'analytics',
      'counters', 'kpi-display', 'milestones', 'performance-metrics',
      'company-statistics', 'user-statistics', 'data-display'
    ],
    
    styles: [
      'modern', 'minimal', 'bold', 'gradient', 'neon',
      'retro', 'glassmorphic', 'brutalist'
    ],
    
    variants: [
      'single', 'inline', 'grid', 'cards', 'stacked',
      'horizontal', 'circular', 'dashboard'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'Add animated counter',
      'Create number animation',
      'Add statistics display',
      'Create metrics counter',
      'Add countdown timer',
      'Create progress counter',
      'Add achievement counter',
      'Create KPI display',
      'Add dashboard metrics',
      'Create animated stats',
      'Add number ticker',
      'Create count-up animation'
    ],
    
    industries: [
      'saas', 'finance', 'analytics', 'dashboard', 'corporate',
      'startup', 'agency', 'e-commerce', 'education', 'healthcare'
    ]
  },

  // Template & Rendering
  template: animatedCounterTemplate,
  
  // Default Props
  defaultProps: {
    counters: [
      {
        id: 'counter-1',
        end: 1234,
        label: 'Happy Customers',
        icon: 'users',
        suffix: '+'
      },
      {
        id: 'counter-2',
        end: 98.5,
        decimals: 1,
        label: 'Satisfaction Rate',
        icon: 'star',
        suffix: '%'
      },
      {
        id: 'counter-3',
        end: 500,
        label: 'Projects Completed',
        icon: 'trophy',
        suffix: '+'
      },
      {
        id: 'counter-4',
        end: 24,
        label: 'Team Members',
        icon: 'users'
      }
    ],
    variant: 'grid',
    style: 'modern',
    easing: 'easeInOut',
    duration: 2000,
    trigger: 'viewport',
    triggerThreshold: 0.5,
    stagger: true,
    staggerDelay: 100,
    showProgress: true,
    progressPosition: 'bottom',
    progressHeight: 'medium',
    iconPosition: 'top',
    iconSize: 'md',
    numberSize: 'xl',
    columns: 4,
    gap: 'normal',
    padding: 'lg',
    maxWidth: 'xl'
  },

  // Variants Configuration
  variants: animatedCounterVariants,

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
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: ['counters'],

  // Preview Configuration
  preview: {
    demoProps: {
      counters: [
        {
          id: 'demo-1',
          start: 0,
          end: 15000,
          duration: 2500,
          label: 'Active Users',
          description: 'Growing every day',
          icon: 'users',
          iconColor: 'text-blue-600',
          separator: true,
          suffix: '+',
          valueColor: 'text-blue-600'
        },
        {
          id: 'demo-2',
          start: 0,
          end: 99.9,
          decimals: 1,
          duration: 2000,
          label: 'Uptime',
          description: 'Enterprise reliability',
          icon: 'clock',
          iconColor: 'text-green-600',
          suffix: '%',
          valueColor: 'text-green-600'
        },
        {
          id: 'demo-3',
          start: 0,
          end: 2500000,
          duration: 3000,
          label: 'Revenue',
          description: 'Annual recurring',
          icon: 'dollar',
          iconColor: 'text-purple-600',
          prefix: '$',
          separator: true,
          valueColor: 'text-purple-600'
        },
        {
          id: 'demo-4',
          start: 0,
          end: 4.9,
          decimals: 1,
          duration: 2200,
          label: 'Customer Rating',
          description: 'Based on 10K+ reviews',
          icon: 'star',
          iconColor: 'text-yellow-500',
          suffix: '★',
          valueColor: 'text-yellow-500'
        },
        {
          id: 'demo-5',
          start: 0,
          end: 500,
          duration: 2400,
          label: 'Projects Delivered',
          description: 'On time, every time',
          icon: 'trophy',
          iconColor: 'text-indigo-600',
          suffix: '+',
          valueColor: 'text-indigo-600'
        },
        {
          id: 'demo-6',
          start: 0,
          end: 50,
          duration: 1800,
          label: 'Team Members',
          description: 'Expert professionals',
          icon: 'heart',
          iconColor: 'text-red-500',
          valueColor: 'text-red-500'
        },
        {
          id: 'demo-7',
          start: 0,
          end: 150,
          duration: 2100,
          label: 'Countries',
          description: 'Global presence',
          icon: 'globe',
          iconColor: 'text-cyan-600',
          suffix: '+',
          valueColor: 'text-cyan-600'
        },
        {
          id: 'demo-8',
          start: 0,
          end: 10,
          duration: 1500,
          label: 'Years Experience',
          description: 'Industry expertise',
          icon: 'award',
          iconColor: 'text-orange-600',
          suffix: '+',
          valueColor: 'text-orange-600'
        }
      ],
      variant: 'cards',
      style: 'gradient',
      easing: 'bounce',
      duration: 2500,
      trigger: 'viewport',
      triggerThreshold: 0.3,
      stagger: true,
      staggerDelay: 150,
      showProgress: true,
      progressPosition: 'bottom',
      progressHeight: 'thick',
      pulseOnComplete: true,
      iconPosition: 'top',
      iconSize: 'lg',
      numberSize: '2xl',
      columns: 4,
      gap: 'relaxed',
      padding: 'xl',
      maxWidth: '2xl',
      title: 'Our Impact in Numbers',
      subtitle: 'Statistics',
      description: 'Real results that speak for themselves',
      glow: true,
      glowColor: 'rgba(99, 102, 241, 0.3)',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }
    },
    containerClasses: '',
    description: 'Animated counters with smooth animations, progress indicators, and multiple trigger options'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['counter', 'animation', 'numbers', 'stats', 'metrics', 'countdown', 'progress', 'interactive']
};

export default animatedCounterComponent;

// Export types for external use
export type { 
  AnimatedCounterProps, 
  CounterItem,
  CounterStyle,
  CounterVariant,
  AnimationEasing,
  TriggerType
} from './types';
export { animatedCounterVariants } from './variants';
export { animatedCounterTemplate } from './template';