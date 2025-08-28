/**
 * @component Timeline Zigzag
 * @description Modern alternating timeline with rich content support and animations
 * @category sections
 * @usage company-history, project-timeline, roadmap, milestones, process-steps, achievements
 * @style modern, minimal, bold, elegant, corporate, creative, gradient, neon
 * @responsive mobile-first design, adaptive layouts, touch-friendly
 * @dependencies tailwindcss, CSS animations
 * @keywords timeline, zigzag, history, roadmap, milestones, steps, process, journey
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { timelineZigzagTemplate } from './template';
import { TimelineZigzagProps } from './types';
import { timelineVariants } from './variants';

export const timelineZigzagComponent: NexiteComponent<TimelineZigzagProps> = {
  // Basic Information
  id: 'nx-sections-timeline-zigzag',
  label: 'Timeline Zigzag',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2v20"/>
    <path d="M2 7h8"/>
    <path d="M14 7h8"/>
    <path d="M2 12h8"/>
    <path d="M14 12h8"/>
    <path d="M2 17h8"/>
    <path d="M14 17h8"/>
  </svg>`,
  description: 'Modern alternating timeline with rich content support and animations',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A sophisticated timeline component with alternating zigzag layout perfect for showcasing company history, project milestones, roadmaps, or step-by-step processes. Features multiple layout variants (zigzag, centered, left, right), rich content support (images, stats, CTAs), status indicators, animations, filtering, and responsive design. Ideal for about pages, case studies, and progress tracking.',
    keywords: [
      // Primary keywords
      'timeline', 'zigzag', 'history', 'roadmap', 'milestones', 'steps',
      
      // Layout keywords
      'alternating', 'chronological', 'sequential', 'process', 'journey',
      'progression', 'evolution', 'development', 'growth', 'achievement',
      
      // Feature keywords
      'animated', 'interactive', 'responsive', 'filterable', 'status',
      'progress', 'milestone', 'event', 'date', 'chronology',
      
      // Use case keywords
      'company-history', 'project-timeline', 'product-roadmap', 'career-path',
      'educational-journey', 'case-study', 'success-story', 'achievement-timeline',
      
      // Style keywords
      'modern', 'minimal', 'bold', 'elegant', 'corporate', 'creative',
      'gradient', 'neon', 'professional', 'contemporary'
    ],
    
    useCases: [
      'company-history', 'project-timeline', 'roadmap', 'milestones',
      'process-steps', 'achievements', 'about-page', 'case-study',
      'career-progression', 'educational-path', 'product-evolution'
    ],
    
    styles: [
      'modern', 'minimal', 'bold', 'elegant', 'corporate', 
      'creative', 'gradient', 'neon'
    ],
    
    variants: [
      'zigzag', 'centered', 'left', 'right', 'compact', 
      'extended', 'roadmap', 'milestone'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'Add timeline',
      'Create history section',
      'Add roadmap',
      'Create milestone timeline',
      'Add process steps',
      'Create journey timeline',
      'Add achievement timeline',
      'Create zigzag layout',
      'Add company history',
      'Create project timeline',
      'Add chronological events',
      'Create progress timeline'
    ],
    
    industries: [
      'corporate', 'startup', 'technology', 'education', 'nonprofit',
      'agency', 'consulting', 'healthcare', 'finance', 'manufacturing'
    ]
  },

  // Template & Rendering
  template: timelineZigzagTemplate,
  
  // Default Props
  defaultProps: {
    items: [
      {
        id: '1',
        date: '2020',
        title: 'Company Founded',
        description: 'Started with a vision to transform the industry',
        icon: '🚀',
        status: 'completed',
        tags: ['milestone']
      },
      {
        id: '2',
        date: '2021',
        title: 'First Product Launch',
        description: 'Released our flagship product to market',
        icon: '📦',
        status: 'completed',
        tags: ['product', 'milestone']
      },
      {
        id: '3',
        date: '2022',
        title: 'Series A Funding',
        description: 'Raised $10M to accelerate growth',
        icon: '💰',
        status: 'completed',
        highlight: true,
        tags: ['funding', 'milestone']
      },
      {
        id: '4',
        date: '2023',
        title: 'Global Expansion',
        description: 'Opened offices in 5 new countries',
        icon: '🌍',
        status: 'active',
        tags: ['expansion']
      },
      {
        id: '5',
        date: '2024',
        title: 'IPO Preparation',
        description: 'Preparing for public offering',
        icon: '📈',
        status: 'upcoming',
        tags: ['milestone']
      }
    ],
    variant: 'zigzag',
    style: 'modern',
    orientation: 'vertical',
    connectorStyle: 'solid',
    showDates: true,
    dateFormat: 'full',
    showIcons: true,
    iconSize: 'md',
    animated: true,
    animationType: 'fade',
    staggerAnimation: true,
    padding: 'lg',
    maxWidth: 'xl',
    cardStyle: {
      shadow: 'lg',
      rounded: 'lg',
      border: false,
      padding: 'md'
    },
    responsive: {
      mobile: {
        variant: 'left',
        showImages: false,
        iconSize: 'sm'
      },
      tablet: {
        variant: 'zigzag',
        staggerAnimation: true
      }
    }
  },

  // Variants Configuration
  variants: timelineVariants,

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
  requiredProps: ['items'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Our Journey',
      subtitle: 'Timeline',
      description: 'From humble beginnings to industry leadership',
      items: [
        {
          id: 'demo-1',
          date: 'January 2019',
          title: 'The Beginning',
          description: 'Three founders, one vision: democratize AI for everyone',
          content: 'Started in a small garage with nothing but passion and determination.',
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c',
          icon: '💡',
          status: 'completed',
          tags: ['founding', 'milestone'],
          stats: [
            { label: 'Founders', value: '3' },
            { label: 'Investment', value: '$50K' }
          ]
        },
        {
          id: 'demo-2',
          date: 'June 2020',
          title: 'First Product Launch',
          description: 'Introducing our revolutionary AI platform',
          content: 'After months of development, we launched our first product to overwhelming response.',
          icon: '🚀',
          status: 'completed',
          tags: ['product', 'launch'],
          stats: [
            { label: 'Users', value: '1,000+' },
            { label: 'Countries', value: '15' }
          ],
          cta: {
            text: 'View Product',
            href: '#',
            variant: 'outline'
          }
        },
        {
          id: 'demo-3',
          date: 'March 2021',
          title: 'Series A Funding',
          description: '$15M investment from top VCs',
          content: 'Major milestone achieved with backing from Silicon Valley\'s premier investors.',
          icon: '💎',
          status: 'completed',
          highlight: true,
          tags: ['funding', 'growth'],
          author: {
            name: 'Sarah Chen',
            role: 'CEO & Co-founder',
            avatar: 'https://i.pravatar.cc/150?img=1'
          },
          stats: [
            { label: 'Raised', value: '$15M' },
            { label: 'Valuation', value: '$100M' }
          ]
        },
        {
          id: 'demo-4',
          date: 'November 2022',
          title: 'Global Expansion',
          description: 'Opening offices worldwide',
          content: 'Expanded operations to Europe, Asia, and South America.',
          image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d',
          icon: '🌍',
          status: 'completed',
          tags: ['expansion', 'global'],
          stats: [
            { label: 'Offices', value: '12' },
            { label: 'Employees', value: '500+' },
            { label: 'Countries', value: '25' }
          ]
        },
        {
          id: 'demo-5',
          date: 'August 2023',
          title: 'AI Breakthrough',
          description: 'Revolutionary new AI model released',
          content: 'Our latest AI model sets new industry standards for performance and efficiency.',
          icon: '🤖',
          status: 'active',
          tags: ['innovation', 'AI'],
          stats: [
            { label: 'Performance', value: '+300%' },
            { label: 'Efficiency', value: '+250%' }
          ],
          cta: {
            text: 'Learn More',
            href: '#',
            variant: 'primary'
          }
        },
        {
          id: 'demo-6',
          date: 'Q2 2024',
          title: 'IPO Preparation',
          description: 'Preparing for public offering',
          content: 'Getting ready for the next chapter as a public company.',
          icon: '📊',
          status: 'upcoming',
          tags: ['future', 'IPO']
        },
        {
          id: 'demo-7',
          date: 'Q4 2024',
          title: 'Next Generation Platform',
          description: 'Complete platform redesign coming soon',
          icon: '✨',
          status: 'upcoming',
          tags: ['future', 'product']
        }
      ],
      variant: 'zigzag',
      style: 'gradient',
      connectorStyle: 'animated',
      showDates: true,
      showIcons: true,
      showImages: true,
      animated: true,
      animationType: 'fade',
      staggerAnimation: true,
      showProgress: true,
      progress: 71,
      filters: {
        enabled: true,
        categories: ['milestone', 'product', 'funding', 'expansion', 'innovation']
      },
      cardStyle: {
        shadow: 'xl',
        rounded: 'xl',
        padding: 'md'
      }
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-950',
    description: 'Modern timeline with alternating layout perfect for showcasing chronological events and milestones'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['timeline', 'zigzag', 'history', 'roadmap', 'milestones', 'process', 'journey']
};

export default timelineZigzagComponent;

// Export types for external use
export type { 
  TimelineZigzagProps, 
  TimelineItem,
  TimelineVariant,
  TimelineStyle,
  ConnectorStyle,
  TimelineOrientation
} from './types';
export { timelineVariants } from './variants';
export { timelineZigzagTemplate } from './template';