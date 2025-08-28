/**
 * @component Before/After Slider
 * @description Interactive comparison slider for images and content transformation
 * @category media
 * @usage portfolio, case-studies, transformations, comparisons, renovations, medical
 * @style modern, classic, elegant, bold, minimal, glassmorphic, neon
 * @responsive mobile-first design, touch-enabled, keyboard navigation
 * @dependencies tailwindcss, JavaScript for interactivity
 * @keywords before-after, comparison, slider, image-compare, transformation, reveal
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { beforeAfterTemplate } from './template';
import { BeforeAfterProps } from './types';
import { beforeAfterVariants } from './variants';

export const beforeAfterComponent: NexiteComponent<BeforeAfterProps> = {
  // Basic Information
  id: 'nx-media-before-after',
  label: 'Before/After Slider',
  category: 'media',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <line x1="12" y1="3" x2="12" y2="21"/>
    <path d="M7 8l3 3-3 3M17 8l-3 3 3 3"/>
  </svg>`,
  description: 'Interactive comparison slider for images and content transformation',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'An interactive before/after comparison slider component perfect for showcasing transformations, renovations, edits, or any visual comparison. Features draggable slider handle, multiple orientations (horizontal, vertical, diagonal), various handle styles, keyboard navigation, touch support, auto-play mode, and gallery layouts. Ideal for portfolios, case studies, product comparisons, and transformation showcases.',
    keywords: [
      // Primary keywords
      'before-after', 'comparison', 'slider', 'image-compare', 'transformation', 'reveal',
      
      // Feature keywords
      'interactive', 'draggable', 'swipe', 'compare', 'contrast', 'difference',
      'side-by-side', 'split-view', 'overlay', 'transition', 'morph',
      
      // Use case keywords
      'renovation', 'makeover', 'restoration', 'improvement', 'evolution',
      'progress', 'results', 'case-study', 'portfolio', 'showcase',
      
      // Industry keywords
      'photography', 'editing', 'real-estate', 'medical', 'beauty',
      'construction', 'design', 'fitness', 'dental', 'cosmetic',
      
      // Style keywords
      'modern', 'classic', 'elegant', 'bold', 'minimal', 'glassmorphic', 'neon'
    ],
    
    useCases: [
      'portfolio', 'case-studies', 'transformations', 'comparisons',
      'renovations', 'medical', 'beauty', 'real-estate', 'product-showcase',
      'photography', 'editing', 'design-process'
    ],
    
    styles: [
      'modern', 'classic', 'elegant', 'bold', 'minimal', 'glassmorphic', 'neon'
    ],
    
    variants: [
      'standard', 'minimal', 'detailed', 'split', 'overlay', 'spotlight', 'reveal'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-portfolio'
    ],
    
    intents: [
      'Add before after slider',
      'Create comparison slider',
      'Add image comparison',
      'Create transformation showcase',
      'Add renovation gallery',
      'Create split view',
      'Add contrast slider',
      'Create reveal effect',
      'Add progress comparison',
      'Create makeover showcase',
      'Add results display',
      'Create case study slider'
    ],
    
    industries: [
      'photography', 'real-estate', 'medical', 'beauty', 'fitness',
      'construction', 'renovation', 'design', 'dental', 'cosmetic',
      'automotive', 'cleaning', 'restoration', 'landscaping'
    ]
  },

  // Template & Rendering
  template: beforeAfterTemplate,
  
  // Default Props
  defaultProps: {
    item: {
      beforeImage: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=800',
      afterImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      beforeLabel: 'Before',
      afterLabel: 'After',
      title: 'Home Renovation',
      description: 'Complete interior transformation',
      alt: 'Home renovation comparison',
      initialPosition: 50,
      enableZoom: false
    },
    variant: 'standard',
    style: 'modern',
    orientation: 'horizontal',
    handleStyle: 'circle',
    mode: 'slider',
    showLabels: true,
    labelPosition: 'top',
    keyboard: true,
    touch: true,
    animationSpeed: 300,
    aspectRatio: '16:9',
    maxWidth: 'lg',
    rounded: 'lg',
    shadow: 'lg',
    padding: 'md',
    responsive: {
      mobile: {
        orientation: 'horizontal',
        showLabels: true,
        handleStyle: 'line'
      },
      tablet: {
        maxWidth: 'lg'
      }
    }
  },

  // Variants Configuration
  variants: beforeAfterVariants,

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
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: ['item'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Transformation Gallery',
      description: 'See the incredible before and after results',
      item: {
        beforeImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200',
        afterImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
        beforeLabel: 'Original',
        afterLabel: 'Enhanced',
        title: 'Professional Photo Editing',
        description: 'Color grading and retouching showcase',
        alt: 'Photo editing comparison',
        initialPosition: 30,
        enableZoom: true,
        stats: {
          before: [
            { label: 'Brightness', value: '60%' },
            { label: 'Contrast', value: '40%' },
            { label: 'Saturation', value: '30%' }
          ],
          after: [
            { label: 'Brightness', value: '85%' },
            { label: 'Contrast', value: '70%' },
            { label: 'Saturation', value: '60%' }
          ]
        }
      },
      items: [
        {
          beforeImage: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600',
          afterImage: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=600',
          beforeLabel: 'Before',
          afterLabel: 'After',
          title: 'Kitchen Renovation',
          initialPosition: 40
        },
        {
          beforeImage: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600',
          afterImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600',
          beforeLabel: 'Before',
          afterLabel: 'After',
          title: 'Living Room Makeover',
          initialPosition: 60
        }
      ],
      variant: 'detailed',
      style: 'glassmorphic',
      orientation: 'horizontal',
      handleStyle: 'arrow',
      showLabels: true,
      labelPosition: 'overlay',
      keyboard: true,
      touch: true,
      aspectRatio: '16:9',
      maxWidth: 'xl',
      rounded: 'xl',
      shadow: 'xl',
      gallery: {
        enabled: true,
        columns: 2,
        gap: 'normal'
      },
      cta: {
        text: 'View All Projects',
        href: '/portfolio'
      }
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950',
    description: 'Interactive comparison slider perfect for showcasing transformations and improvements'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['before-after', 'comparison', 'slider', 'interactive', 'transformation', 'media']
};

export default beforeAfterComponent;

// Export types for external use
export type { 
  BeforeAfterProps, 
  BeforeAfterItem,
  SliderOrientation,
  HandleStyle,
  ComparisonMode,
  BeforeAfterVariant,
  BeforeAfterStyle
} from './types';
export { beforeAfterVariants } from './variants';
export { beforeAfterTemplate } from './template';