/**
 * @component Scroll Progress
 * @description Visual indicators for page scroll position with multiple styles and positions
 * @category interactive
 * @usage reading-progress, scroll-indicator, page-progress, navigation, tracking
 * @style linear, gradient, segmented, dots, waves, glow, neon, minimal
 * @responsive mobile-first design, adaptive positions
 * @dependencies tailwindcss, JavaScript for scroll tracking
 * @keywords scroll, progress, indicator, reading, tracking, navigation
 * @difficulty intermediate
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { scrollProgressTemplate } from './template';
import { ScrollProgressProps } from './types';
import { scrollProgressVariants } from './variants';

export const scrollProgressComponent: NexiteComponent<ScrollProgressProps> = {
  // Basic Information
  id: 'nx-interactive-scroll-progress',
  label: 'Scroll Progress',
  category: 'interactive',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2v20"/>
    <path d="M5 9l7-7 7 7"/>
    <path d="M5 15l7 7 7-7"/>
  </svg>`,
  description: 'Visual indicators for page scroll position with multiple styles and positions',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A sophisticated scroll progress indicator that visually tracks reading/scrolling progress through a page or container. Features multiple positions (top, bottom, left, right, circular), various styles (linear, gradient, segmented, neon), milestone markers, chapter navigation, reading time estimation, and smooth animations. Perfect for long-form content, articles, documentation, and improving user navigation experience.',
    keywords: [
      // Primary keywords
      'scroll', 'progress', 'indicator', 'reading', 'tracking', 'navigation',
      
      // Feature keywords
      'reading-progress', 'scroll-indicator', 'page-progress', 'scroll-tracking',
      'progress-bar', 'reading-time', 'chapter-navigation', 'milestones',
      'scroll-position', 'viewport-tracking', 'document-progress',
      
      // Position keywords
      'top-bar', 'bottom-bar', 'sidebar', 'circular-progress', 'floating',
      'sticky', 'fixed-position', 'vertical-progress', 'horizontal-progress',
      
      // Style keywords
      'linear', 'gradient', 'segmented', 'dots', 'waves', 'glow', 'neon',
      'minimal', 'progress-animation', 'smooth-scroll',
      
      // Use case keywords
      'article-progress', 'blog-reading', 'documentation', 'long-form',
      'content-tracking', 'user-engagement', 'reading-experience', 'navigation-aid'
    ],
    
    useCases: [
      'reading-progress', 'scroll-indicator', 'page-progress', 'navigation',
      'tracking', 'article-reader', 'documentation', 'blog-posts',
      'long-form-content', 'tutorials', 'guides', 'user-engagement'
    ],
    
    styles: [
      'linear', 'gradient', 'segmented', 'dots', 'waves',
      'glow', 'neon', 'minimal'
    ],
    
    variants: [
      'top', 'bottom', 'left', 'right', 'circular', 'custom'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'Add scroll progress',
      'Create reading progress',
      'Add page indicator',
      'Create scroll tracker',
      'Add progress bar',
      'Create reading indicator',
      'Add scroll position',
      'Create navigation progress',
      'Add chapter navigation',
      'Create milestone markers',
      'Add reading time',
      'Create scroll percentage'
    ],
    
    industries: [
      'publishing', 'education', 'documentation', 'blog', 'news',
      'content', 'media', 'saas', 'corporate', 'portfolio'
    ]
  },

  // Template & Rendering
  template: scrollProgressTemplate,
  
  // Default Props
  defaultProps: {
    position: 'top',
    style: 'gradient',
    target: 'document',
    animation: 'smooth',
    size: 'medium',
    showPercentage: true,
    percentagePosition: 'inline',
    gradient: true,
    gradientColors: ['#3B82F6', '#8B5CF6', '#EC4899'],
    showMilestones: false,
    showSections: false,
    showReadingTime: false,
    wordsPerMinute: 200,
    hideOnScrollUp: false,
    autoHide: false,
    autoHideDelay: 2000,
    zIndex: 50,
    shadow: true,
    shadowIntensity: 'medium',
    blurBackdrop: false,
    sticky: false,
    rounded: 'none',
    showChapters: false,
    smoothScroll: true,
    scrollDuration: 800,
    pulseOnMilestone: true,
    soundOnComplete: false
  },

  // Variants Configuration
  variants: scrollProgressVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: false,
    layout: true,
    media: false,
    animations: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      position: 'top',
      style: 'gradient',
      target: 'document',
      animation: 'smooth',
      size: 'thick',
      showPercentage: true,
      percentagePosition: 'inline',
      colors: {
        start: '#8B5CF6',
        end: '#EC4899'
      },
      gradient: true,
      gradientColors: ['#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'],
      showMilestones: true,
      milestones: [
        {
          position: 25,
          label: '25%',
          icon: '◆',
          color: 'text-blue-600',
          tooltip: 'Quarter way through'
        },
        {
          position: 50,
          label: '50%',
          icon: '◉',
          color: 'text-purple-600',
          tooltip: 'Halfway point'
        },
        {
          position: 75,
          label: '75%',
          icon: '◆',
          color: 'text-pink-600',
          tooltip: 'Almost there'
        },
        {
          position: 100,
          label: '100%',
          icon: '✓',
          color: 'text-green-600',
          tooltip: 'Complete!'
        }
      ],
      showSections: false,
      sections: [
        {
          id: 'intro',
          title: 'Introduction',
          selector: '#intro',
          color: 'blue-500'
        },
        {
          id: 'main',
          title: 'Main Content',
          selector: '#main',
          color: 'purple-500'
        },
        {
          id: 'conclusion',
          title: 'Conclusion',
          selector: '#conclusion',
          color: 'pink-500'
        }
      ],
      showReadingTime: true,
      wordsPerMinute: 200,
      hideOnScrollUp: false,
      autoHide: true,
      autoHideDelay: 3000,
      shadow: true,
      shadowIntensity: 'heavy',
      blurBackdrop: true,
      rounded: 'full',
      showChapters: false,
      chapters: [
        {
          id: 'chapter-1',
          title: 'Getting Started',
          selector: '#chapter-1'
        },
        {
          id: 'chapter-2',
          title: 'Core Concepts',
          selector: '#chapter-2'
        },
        {
          id: 'chapter-3',
          title: 'Advanced Usage',
          selector: '#chapter-3'
        },
        {
          id: 'chapter-4',
          title: 'Best Practices',
          selector: '#chapter-4'
        }
      ],
      smoothScroll: true,
      pulseOnMilestone: true,
      soundOnComplete: false,
      responsive: {
        mobile: {
          position: 'top',
          size: 'thin',
          hidePercentage: false
        },
        tablet: {
          position: 'top',
          size: 'medium'
        }
      }
    },
    containerClasses: '',
    description: 'Dynamic scroll progress indicator with milestones, chapters, and reading time estimation'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['scroll', 'progress', 'indicator', 'reading', 'tracking', 'navigation', 'interactive']
};

export default scrollProgressComponent;

// Export types for external use
export type { 
  ScrollProgressProps, 
  ProgressPosition,
  ProgressStyle,
  AnimationType,
  ScrollTarget,
  ScrollSection,
  ProgressMilestone
} from './types';
export { scrollProgressVariants } from './variants';
export { scrollProgressTemplate } from './template';