/**
 * @component Gradient Timeline
 * @description Modern timeline with gradient effects, multiple layouts (vertical, horizontal, alternating, curved, branched, spiral), and animated transitions
 * @category sections
 * @usage roadmap, history, process, milestones, events, achievements, schedule
 * @style gradient, glass, neon, cosmic, rainbow, modern, animated
 * @responsive mobile-first design, adaptive layouts, touch-friendly, flexible display
 * @dependencies tailwindcss, animations, gradient-effects, parallax, particles
 * @keywords timeline, gradient, roadmap, history, milestones, events, process, animated
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { gradientTimelineTemplate } from './template';
import { GradientTimelineProps } from './types';
import { gradientTimelineVariants } from './variants';

export const gradientTimelineComponent: NexiteComponent<GradientTimelineProps> = {
  // Basic Information
  id: 'nx-sections-timeline-gradient',
  label: 'Gradient Timeline',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="12" y1="2" x2="12" y2="22"/>
    <circle cx="12" cy="6" r="2"/>
    <circle cx="12" cy="12" r="2"/>
    <circle cx="12" cy="18" r="2"/>
    <path d="M12 2v4M12 8v4M12 14v4M12 20v2"/>
  </svg>`,
  description: 'Modern timeline with gradient effects and creative layouts',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A sophisticated timeline component with gradient effects and multiple creative layouts including vertical, horizontal, alternating, curved, branched, and spiral. Features glassmorphism cards, animated nodes, particle effects, progress indicators, and smooth transitions. Perfect for showcasing roadmaps, company history, development processes, event schedules, and achievement milestones with visual impact.',
    
    keywords: [
      // Primary keywords
      'timeline', 'gradient', 'roadmap', 'history', 'milestones',
      'events', 'process', 'schedule', 'achievements', 'progress',
      
      // Layout keywords
      'vertical-timeline', 'horizontal-timeline', 'alternating-timeline',
      'curved-timeline', 'branched-timeline', 'spiral-timeline',
      
      // Visual keywords
      'gradient-effects', 'glassmorphism', 'neon', 'cosmic', 'rainbow',
      'animated-timeline', 'particles', 'glow-effects', 'parallax',
      
      // Feature keywords
      'progress-indicators', 'status-tracking', 'featured-events',
      'tags', 'links', 'interactive-timeline', 'expandable',
      
      // Business keywords
      'product-roadmap', 'company-history', 'development-process',
      'project-timeline', 'event-schedule', 'milestone-tracking',
      
      // Style keywords
      'modern', 'futuristic', 'creative', 'professional', 'elegant'
    ],
    
    useCases: [
      'roadmap', 'history', 'process', 'milestones', 'events',
      'achievements', 'schedule', 'planning', 'tracking',
      'portfolio', 'about', 'product', 'company'
    ],
    
    styles: [
      'gradient', 'glass', 'neon', 'cosmic', 'rainbow',
      'modern', 'minimal', 'professional', 'creative', 'futuristic'
    ],
    
    variants: [
      'vertical', 'horizontal', 'alternating', 'curved', 'branched', 'spiral',
      'solid', 'glass', 'gradient', 'neumorphic', 'minimal', 'bordered'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-timeline'
    ],
    
    intents: [
      'I need a gradient timeline',
      'Create roadmap timeline',
      'Add company history',
      'Show milestones',
      'Build event timeline',
      'Display process steps',
      'Add achievement timeline',
      'Create project timeline',
      'Show development phases',
      'Add animated timeline',
      'Build spiral timeline',
      'Create curved timeline'
    ],
    
    industries: [
      'technology', 'startup', 'corporate', 'consulting', 'education',
      'healthcare', 'finance', 'marketing', 'development', 'design',
      'events', 'project-management', 'product', 'nonprofit'
    ]
  },

  // Template & Rendering
  template: gradientTimelineTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Our Journey',
    subtitle: 'Key milestones and achievements along the way',
    variant: 'alternating',
    size: 'md',
    theme: 'gradient',
    line: {
      style: 'gradient',
      width: 'medium',
      glow: true
    },
    node: {
      shape: 'circle',
      size: 'md',
      style: 'gradient',
      showIcons: true
    },
    animation: {
      enabled: true,
      type: 'fade',
      stagger: 150,
      drawLine: true
    },
    background: {
      type: 'none'
    },
    cardStyle: 'glass',
    showDates: true,
    showTimeLabels: false,
    showProgress: false,
    showTags: true,
    showLinks: true,
    showImages: false,
    events: [
      {
        title: 'Project Kickoff',
        description: 'Initial planning and team formation',
        date: 'January 2024',
        type: 'milestone',
        icon: 'flag',
        gradient: ['#667eea', '#764ba2'],
        status: 'completed',
        tags: ['Planning']
      },
      {
        title: 'Alpha Release',
        description: 'First internal version for testing',
        date: 'March 2024',
        type: 'release',
        icon: 'rocket',
        gradient: ['#f093fb', '#f5576c'],
        status: 'completed',
        tags: ['Development', 'Testing']
      },
      {
        title: 'Beta Launch',
        description: 'Public beta with early access program',
        date: 'June 2024',
        type: 'event',
        icon: 'star',
        gradient: ['#4facfe', '#00f2fe'],
        status: 'current',
        featured: true,
        tags: ['Launch', 'Beta']
      },
      {
        title: 'Official Release',
        description: 'Full product launch with all features',
        date: 'September 2024',
        type: 'announcement',
        icon: 'announcement',
        gradient: ['#43e97b', '#38f9d7'],
        status: 'upcoming',
        tags: ['Launch', 'Release']
      }
    ]
  },

  // Variants Configuration
  variants: gradientTimelineVariants,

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
  requiredProps: ['events'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Product Evolution',
      subtitle: 'Our journey from concept to market leader',
      tagline: 'Timeline',
      variant: 'alternating',
      theme: 'gradient',
      cardStyle: 'glass',
      line: {
        style: 'gradient',
        width: 'medium',
        glow: true,
        particles: true
      },
      node: {
        shape: 'circle',
        size: 'lg',
        style: 'gradient',
        showIcons: true
      },
      animation: {
        enabled: true,
        type: 'fade',
        stagger: 150,
        drawLine: true,
        parallax: true
      },
      background: {
        type: 'dots',
        opacity: 0.05
      },
      showDates: true,
      showTags: true,
      showProgress: true,
      events: [
        {
          title: 'Concept Phase',
          description: 'Initial ideation and market research',
          date: 'Q1 2023',
          type: 'milestone',
          icon: 'rocket',
          gradient: ['#667eea', '#764ba2'],
          tags: ['Research'],
          status: 'completed',
          progress: 100
        },
        {
          title: 'Development Sprint',
          description: 'Building core features and infrastructure',
          date: 'Q2 2023',
          type: 'release',
          icon: 'release',
          gradient: ['#f093fb', '#f5576c'],
          tags: ['Development'],
          status: 'completed',
          progress: 100,
          featured: true
        },
        {
          title: 'Market Launch',
          description: 'Public release and marketing campaign',
          date: 'Q3 2023',
          type: 'announcement',
          icon: 'announcement',
          gradient: ['#4facfe', '#00f2fe'],
          tags: ['Launch'],
          status: 'current',
          progress: 75,
          featured: true
        }
      ]
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50',
    description: 'An elegant timeline with gradient effects, glassmorphism cards, and smooth animations'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['timeline', 'gradient', 'roadmap', 'milestones', 'animated', 'modern', 'creative']
};

export default gradientTimelineComponent;

// Export types for external use
export type { 
  GradientTimelineProps, 
  TimelineEvent, 
  TimelineAnimation, 
  TimelineLine,
  TimelineNode,
  TimelineBackground
} from './types';
export { gradientTimelineVariants } from './variants';
export { gradientTimelineTemplate } from './template';