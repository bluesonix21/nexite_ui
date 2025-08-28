/**
 * @component Timeline Section
 * @description Professional timeline component for company history, process workflows, milestones, and project roadmaps with rich interactive features
 * @category sections
 * @usage about-page, company-history, process-flow, product-roadmap, case-study, milestone-tracking, project-timeline, service-process
 * @style modern, classic, minimal, corporate, creative, tech, elegant, playful, industrial, academic
 * @responsive mobile-first design, touch-friendly interactions, adaptive layouts, responsive timeline markers, collapsible mobile view
 * @dependencies tailwindcss, timeline-events, process-steps, milestone-tracking, svg-icons, animation-library
 * @keywords timeline, history, milestones, events, process, roadmap, chronology, company-story, achievements, workflow, journey
 * @difficulty intermediate
 * @performance optimized, lazy-loading, smooth-animations, virtual-scrolling, image-optimization
 * @accessibility AAA compliant, keyboard-navigation, screen-reader-friendly, focus-management, aria-labels
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

/**
 * @fileoverview Timeline section component
 * Professional timeline component for company history, process steps, milestones, and project roadmaps
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { timelineTemplate } from './template';
import { 
  TimelineProps, 
  TimelineVariant, 
  TimelineStyle, 
  TimelineTheme 
} from './types';

/**
 * Timeline section component for showcasing company history, process steps, and milestones
 * 
 * Features:
 * - Multiple layout variants (vertical, horizontal, alternating, process steps)
 * - Rich content support (images, icons, metrics, people)
 * - Interactive features (filtering, navigation, animations)
 * - Responsive design with mobile optimization
 * - Accessibility compliance (WCAG AAA)
 * - SEO optimized with structured data
 * - Performance optimized with lazy loading
 * - Analytics tracking support
 */
export const timelineComponent: NexiteComponent<TimelineProps> = {
  id: 'nx-sections-timeline',
  label: 'Timeline',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/>
    <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
  </svg>`,
  description: 'Professional timeline component for company history, process workflows, project milestones, and roadmaps with rich content and interactive features',
  version: '1.0.0',
  
  template: timelineTemplate,
  
  // Default props
  defaultProps: {
    variant: 'vertical' as TimelineVariant,
    style: 'modern' as TimelineStyle,
    theme: 'light' as TimelineTheme,
    type: 'events',
    showDates: true,
    showIcons: true,
    showImages: true,
    showDescriptions: true,
    showMetrics: false,
    showPeople: false,
    showNavigation: false,
    enableFiltering: false,
    animated: true,
    centered: true,
    maxWidth: 'xl',
    spacing: {
      section: 'normal',
      items: 'normal'
    }
  } as Partial<TimelineProps>,
  
  // Available variants
  variants: {
    layout: [
      'vertical',
      'horizontal', 
      'alternating',
      'centered',
      'process',
      'roadmap',
      'history',
      'milestones',
      'journey',
      'spiral'
    ] as TimelineVariant[],
    
    style: [
      'modern',
      'classic',
      'minimal',
      'corporate',
      'creative',
      'tech',
      'elegant',
      'playful',
      'industrial',
      'academic'
    ] as TimelineStyle[],
    
    theme: [
      'light',
      'dark',
      'primary',
      'neutral',
      'warm',
      'cool',
      'monochrome',
      'gradient'
    ] as TimelineTheme[]
  },
  
  // AI Integration Metadata
  ai: {
    description: 'A comprehensive timeline component designed for showcasing company history, process workflows, project milestones, and roadmaps. Features multiple layout variants (vertical, horizontal, alternating), rich content support with images/icons/metrics, interactive features like filtering and navigation, and full responsive design with mobile optimization. Perfect for about pages, company history sections, process visualization, and project roadmaps.',
    
    keywords: [
      'timeline', 'chronology', 'history', 'milestones', 'events', 'process', 'journey', 'roadmap',
      'company history', 'business milestones', 'project timeline', 'development process', 'growth history',
      'achievement timeline', 'evolution', 'progress tracking', 'milestone tracking', 'corporate timeline',
      'vertical timeline', 'horizontal timeline', 'alternating timeline', 'process steps', 'roadmap layout',
      'milestone markers', 'timeline visualization', 'chronological order', 'event sequence', 'date display',
      'company milestones', 'product launches', 'funding rounds', 'team growth', 'office expansions',
      'partnership announcements', 'award recognition', 'achievement highlights', 'business evolution',
      'startup journey', 'project phases', 'development stages', 'release timeline', 'feature roadmap',
      'workflow steps', 'process visualization', 'methodology steps', 'service process', 'project methodology',
      'customer journey', 'user flow', 'onboarding process', 'service delivery', 'project stages',
      'timeline content', 'event management', 'milestone tracking', 'progress updates', 'status tracking',
      'modern timeline', 'creative timeline', 'corporate timeline', 'elegant timeline', 'minimal timeline'
    ],
    
    useCases: [
      'company-history', 'about-page', 'process-flow', 'product-roadmap',
      'project-timeline', 'milestone-tracking', 'achievement-showcase',
      'service-process', 'workflow-visualization', 'customer-journey'
    ],
    
    styles: [
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'tech', 'elegant', 'playful', 'industrial', 'academic'
    ],
    
    variants: [
      'vertical', 'horizontal', 'alternating', 'centered', 'process',
      'roadmap', 'history', 'milestones', 'journey', 'spiral'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-features',
      'nx-sections-stats',
      'nx-sections-team',
      'nx-sections-portfolio'
    ],
    
    intents: [
      'Add timeline',
      'Show company history',
      'Display milestones',
      'Create roadmap',
      'Add process steps',
      'Show chronology',
      'Display events timeline',
      'Add project phases',
      'Show growth history',
      'Create journey map',
      'Add achievement timeline',
      'Show business evolution'
    ],
    
    industries: [
      'technology', 'startup', 'corporate', 'agency', 'consulting',
      'education', 'nonprofit', 'government', 'healthcare', 'finance'
    ]
  },
  
  // Preview configuration  
  preview: {
    demoProps: {
      variant: 'vertical',
      style: 'modern',
      theme: 'light',
      type: 'events',
      showDates: true,
      showIcons: true,
      showImages: true,
      showDescriptions: true,
      animated: true,
      centered: true,
      maxWidth: 'xl',
      timeline: [
        {
          id: '1',
          date: '2018',
          title: 'Company Founded',
          description: 'Started with a vision to revolutionize the industry',
          icon: '🚀',
          image: '/timeline/founding.jpg',
          category: 'milestone'
        },
        {
          id: '2', 
          date: '2019',
          title: 'First Product Launch',
          description: 'Released our flagship product to early adopters',
          icon: '📱',
          category: 'product'
        },
        {
          id: '3',
          date: '2021',
          title: 'Series A Funding',
          description: 'Raised $10M to accelerate growth and expansion',
          icon: '💰',
          category: 'funding'
        },
        {
          id: '4',
          date: '2023',
          title: 'Global Expansion',
          description: 'Opened offices in 5 new countries worldwide',
          icon: '🌍',
          category: 'expansion'
        }
      ]
    },
    containerClasses: 'min-h-screen bg-gradient-to-b from-gray-50 to-white',
    description: 'Professional timeline component showcasing company milestones and achievements'
  },
  
  // Component customization
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true
  },
  
  // Dependencies
  dependencies: ['tailwindcss', 'lucide-icons'],
  responsive: true,
  requiredProps: [],
  
  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['timeline', 'history', 'milestones', 'roadmap', 'process', 'chronology']
};

// Export as default for compatibility
export default timelineComponent;
