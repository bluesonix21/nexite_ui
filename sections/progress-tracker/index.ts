/**
 * @component Animated Progress Tracker
 * @description Multi-step progress tracker with various layouts (horizontal, vertical, circular, timeline, roadmap, zigzag) and rich animations
 * @category sections
 * @usage onboarding, checkout, registration, wizards, tutorials, courses, roadmap
 * @style solid, outline, gradient, glass, neon, minimal
 * @responsive mobile-first design, adaptive layouts, touch-friendly navigation
 * @dependencies tailwindcss, animations, svg, progress-bar
 * @keywords progress, tracker, steps, wizard, timeline, roadmap, onboarding
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { progressTrackerTemplate } from './template';
import { ProgressTrackerProps } from './types';
import { progressTrackerVariants } from './variants';

export const progressTrackerComponent: NexiteComponent<ProgressTrackerProps> = {
  // Basic Information
  id: 'nx-sections-progress-tracker',
  label: 'Animated Progress Tracker',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>`,
  description: 'Multi-step progress tracker with animations',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A versatile progress tracker component with multiple layout options including horizontal, vertical, circular, timeline, roadmap, and zigzag patterns. Features animated step transitions, progress bars, navigation controls, sub-steps support, validation, auto-advance, keyboard navigation, and various styling variants (solid, gradient, glass, neon). Perfect for multi-step forms, onboarding flows, checkout processes, course progress, and project roadmaps.',
    
    keywords: [
      // Primary keywords
      'progress', 'tracker', 'steps', 'wizard', 'timeline',
      'roadmap', 'onboarding', 'multi-step', 'stepper', 'flow',
      
      // Layout keywords
      'horizontal', 'vertical', 'circular', 'timeline', 'roadmap',
      'zigzag', 'snake', 'linear', 'alternating',
      
      // Feature keywords
      'progress-bar', 'navigation', 'validation', 'sub-steps',
      'auto-advance', 'keyboard-nav', 'touch-swipe', 'animations',
      
      // Use case keywords
      'checkout', 'registration', 'tutorial', 'course-progress',
      'order-tracking', 'project-phases', 'workflow', 'pipeline',
      
      // Style keywords
      'animated', 'gradient', 'glass', 'neon', 'modern',
      'minimal', 'interactive', 'responsive'
    ],
    
    useCases: [
      'onboarding', 'checkout', 'registration', 'wizards',
      'tutorials', 'courses', 'roadmap', 'workflow',
      'order-tracking', 'project-management', 'surveys',
      'forms', 'setup', 'configuration'
    ],
    
    styles: [
      'solid', 'outline', 'gradient', 'glass', 'neon',
      'minimal', 'modern', 'animated', 'interactive'
    ],
    
    variants: [
      'horizontal', 'vertical', 'circular', 'timeline',
      'roadmap', 'zigzag', 'with-progress-bar', 'with-navigation',
      'auto-advance', 'with-validation'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-timeline'
    ],
    
    intents: [
      'I need progress tracker',
      'Create multi-step form',
      'Add onboarding steps',
      'Build checkout process',
      'Make timeline tracker',
      'Show course progress',
      'Display order tracking',
      'Create wizard steps',
      'Add roadmap timeline',
      'Build registration flow',
      'Show project phases',
      'Make circular progress'
    ],
    
    industries: [
      'education', 'ecommerce', 'saas', 'healthcare', 'finance',
      'logistics', 'project-management', 'learning', 'recruitment',
      'real-estate', 'travel', 'fitness', 'consulting'
    ]
  },

  // Template & Rendering
  template: progressTrackerTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Progress',
    subtitle: 'Track your progress through each step',
    currentStep: 0,
    layout: {
      type: 'horizontal',
      showConnectors: true,
      connectorStyle: 'solid'
    },
    stepStyle: {
      variant: 'solid',
      shape: 'circle',
      size: 'md',
      showNumbers: true,
      activeIndicator: 'pulse',
      completeIndicator: 'check'
    },
    animation: {
      enabled: true,
      type: 'fade',
      stagger: 100,
      progressAnimation: true,
      hover: true
    },
    progressBar: {
      show: false,
      position: 'top',
      style: 'solid',
      showPercentage: true
    },
    navigation: {
      enabled: false,
      type: 'buttons',
      showButtons: true,
      allowBackward: true
    },
    theme: 'light',
    steps: [
      {
        id: 'step1',
        number: 1,
        title: 'Getting Started',
        description: 'Basic information',
        status: 'completed'
      },
      {
        id: 'step2',
        number: 2,
        title: 'Details',
        description: 'Additional details',
        status: 'current'
      },
      {
        id: 'step3',
        number: 3,
        title: 'Review',
        description: 'Review and confirm',
        status: 'upcoming'
      },
      {
        id: 'step4',
        number: 4,
        title: 'Complete',
        description: 'All done!',
        status: 'upcoming'
      }
    ]
  },

  // Variants Configuration
  variants: progressTrackerVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    navigation: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['steps'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: '🚀 Setup Your Account',
      subtitle: 'Complete these steps to get started',
      tagline: 'Quick Setup',
      currentStep: 1,
      layout: {
        type: 'horizontal',
        showConnectors: true,
        connectorStyle: 'gradient'
      },
      stepStyle: {
        variant: 'gradient',
        shape: 'circle',
        size: 'lg',
        showIcons: true,
        showProgress: true,
        activeIndicator: 'glow',
        completeIndicator: 'check'
      },
      animation: {
        enabled: true,
        type: 'scale',
        stagger: 150,
        progressAnimation: true,
        connectorAnimation: true,
        hover: true
      },
      progressBar: {
        show: true,
        position: 'top',
        style: 'gradient',
        showPercentage: true,
        radius: 'full',
        gradient: ['#667eea', '#764ba2']
      },
      navigation: {
        enabled: true,
        type: 'all',
        showButtons: true,
        buttonPosition: 'bottom',
        allowSkip: true,
        allowBackward: true
      },
      theme: 'gradient',
      backgroundPattern: 'dots',
      showSummary: true,
      summary: {
        title: 'Account Setup Progress',
        description: "You're making great progress!",
        showProgress: true,
        showCompletedSteps: true
      },
      steps: [
        {
          id: 'register',
          title: 'Register',
          description: 'Create account',
          icon: '✨',
          status: 'completed',
          gradient: ['#4facfe', '#00f2fe'],
          completedAt: 'Just now',
          duration: '1 min'
        },
        {
          id: 'verify',
          title: 'Verify',
          description: 'Confirm email',
          icon: '📧',
          status: 'current',
          gradient: ['#667eea', '#764ba2'],
          progress: 50,
          badge: 'In Progress',
          subSteps: [
            { id: 'email-sent', title: 'Email sent', completed: true },
            { id: 'verify-link', title: 'Click verification link', completed: false }
          ]
        },
        {
          id: 'profile',
          title: 'Profile',
          description: 'Add details',
          icon: '👤',
          gradient: ['#f093fb', '#f5576c'],
          duration: '2 min'
        },
        {
          id: 'preferences',
          title: 'Preferences',
          description: 'Customize',
          icon: '⚙️',
          gradient: ['#43e97b', '#38f9d7'],
          duration: '1 min'
        },
        {
          id: 'complete',
          title: 'Complete',
          description: 'All done!',
          icon: '🎉',
          gradient: ['#fa709a', '#fee140'],
          duration: '1 min'
        }
      ]
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50',
    description: 'Interactive progress tracker with gradient styling and smooth animations'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['progress', 'tracker', 'steps', 'wizard', 'timeline', 'onboarding', 'animated']
};

export default progressTrackerComponent;

// Export types for external use
export type { 
  ProgressTrackerProps, 
  ProgressStep,
  StepStatus,
  StepValidation,
  StepAction,
  ProgressLayout,
  ProgressAnimation,
  StepStyle,
  ProgressNavigation,
  ProgressBar
} from './types';
export { progressTrackerVariants } from './variants';
export { progressTrackerTemplate } from './template';