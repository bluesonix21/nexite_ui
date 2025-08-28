/**
 * @component Bento Grid Gallery
 * @description Modern magazine-style grid layout with asymmetric tiles and rich media support
 * @category content
 * @usage portfolio, gallery, blog, magazine, showcase, featured-content, media-grid
 * @style modern, glassmorphic, brutalist, neomorphic, flat, material, organic, cyberpunk
 * @responsive mobile-first design, adaptive columns, touch-friendly, lazy-loading
 * @dependencies tailwindcss, intersection-observer (for lazy loading)
 * @keywords bento, grid, gallery, magazine, mosaic, masonry, portfolio, showcase, media, asymmetric
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { bentoGridTemplate } from './template';
import { BentoGridProps } from './types';
import { bentoGridVariants } from './variants';

export const bentoGridComponent: NexiteComponent<BentoGridProps> = {
  // Basic Information
  id: 'nx-content-bento-grid',
  label: 'Bento Grid Gallery',
  category: 'content',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="7" height="7" x="3" y="3" rx="1"/>
    <rect width="7" height="7" x="14" y="3" rx="1"/>
    <rect width="7" height="7" x="14" y="14" rx="1"/>
    <rect width="7" height="7" x="3" y="14" rx="1"/>
  </svg>`,
  description: 'Modern magazine-style grid layout with asymmetric tiles and rich media support',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A sophisticated bento grid gallery component inspired by modern magazine layouts. Features asymmetric grid tiles, support for mixed media (images, videos, icons), multiple layout variants (magazine, mosaic, featured, balanced), rich styling options (glassmorphic, brutalist, neomorphic), hover animations, overlay effects, and responsive design. Perfect for portfolios, galleries, blogs, and showcase sections.',
    keywords: [
      // Primary keywords
      'bento', 'grid', 'gallery', 'magazine', 'mosaic', 'masonry',
      
      // Layout keywords
      'asymmetric', 'tiles', 'cards', 'blocks', 'layout', 'showcase',
      'portfolio', 'media-grid', 'image-grid', 'content-grid',
      
      // Style keywords
      'modern', 'contemporary', 'editorial', 'artistic', 'creative',
      'glassmorphic', 'brutalist', 'neomorphic', 'material', 'organic',
      
      // Feature keywords
      'responsive', 'adaptive', 'lazy-loading', 'hover-effects',
      'overlay', 'filters', 'categories', 'lightbox', 'infinite-scroll',
      
      // Use case keywords
      'featured-content', 'highlights', 'collection', 'exhibition',
      'work-showcase', 'project-gallery', 'media-library', 'content-hub'
    ],
    
    useCases: [
      'portfolio', 'gallery', 'blog', 'magazine', 'showcase',
      'featured-content', 'media-grid', 'homepage', 'landing-page',
      'about-page', 'work-page', 'projects-page'
    ],
    
    styles: [
      'modern', 'glassmorphic', 'brutalist', 'neomorphic', 
      'flat', 'material', 'organic', 'cyberpunk', 'minimal'
    ],
    
    variants: [
      'magazine', 'mosaic', 'featured', 'balanced', 'cascade',
      'minimal', 'compact', 'editorial'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-portfolio'
    ],
    
    intents: [
      'Add bento grid',
      'Create magazine layout',
      'Add portfolio grid',
      'Create gallery section',
      'Add mosaic layout',
      'Create masonry grid',
      'Add featured content grid',
      'Create showcase section',
      'Add media gallery',
      'Create asymmetric grid',
      'Add content tiles',
      'Create editorial layout'
    ],
    
    industries: [
      'creative', 'design', 'photography', 'art', 'media',
      'publishing', 'portfolio', 'agency', 'studio', 'gallery',
      'magazine', 'blog', 'news', 'entertainment'
    ]
  },

  // Template & Rendering
  template: bentoGridTemplate,
  
  // Default Props
  defaultProps: {
    items: [
      {
        id: '1',
        title: 'Featured Project',
        description: 'An innovative solution that pushes boundaries',
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe',
        category: 'Innovation',
        featured: true,
        span: { cols: 2, rows: 2 },
        overlay: 'gradient',
        animation: 'zoom'
      },
      {
        id: '2',
        title: 'Creative Design',
        description: 'Beautiful and functional',
        image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d',
        category: 'Design',
        span: { cols: 1, rows: 1 },
        overlay: 'gradient'
      },
      {
        id: '3',
        title: 'Tech Innovation',
        description: 'Cutting-edge technology',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64',
        category: 'Technology',
        span: { cols: 1, rows: 2 },
        overlay: 'gradient'
      },
      {
        id: '4',
        title: 'Brand Story',
        description: 'Our journey and vision',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
        category: 'Story',
        span: { cols: 2, rows: 1 },
        overlay: 'gradient'
      },
      {
        id: '5',
        title: 'Team Culture',
        description: 'Meet our amazing team',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c',
        category: 'People',
        span: { cols: 1, rows: 1 },
        overlay: 'gradient'
      }
    ],
    variant: 'magazine',
    style: 'modern',
    animation: 'subtle',
    columns: 4,
    gap: 'normal',
    padding: 'md',
    maxWidth: 'xl',
    showOverlay: true,
    lazyLoad: true,
    aspectRatio: 'auto',
    responsive: {
      mobile: {
        columns: 1,
        gap: 'tight'
      },
      tablet: {
        columns: 2,
        gap: 'normal'
      }
    }
  },

  // Variants Configuration
  variants: bentoGridVariants,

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
      title: 'Discover Our Work',
      description: 'Explore our latest projects and creative solutions',
      items: [
        {
          id: 'demo-1',
          title: 'AI-Powered Platform',
          description: 'Next-generation artificial intelligence solutions for modern businesses',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
          category: 'AI & Technology',
          featured: true,
          span: { cols: 2, rows: 2 },
          author: {
            name: 'Sarah Johnson',
            avatar: 'https://i.pravatar.cc/150?img=1',
            role: 'Lead Designer'
          },
          stats: {
            views: '12.5k',
            likes: '3.2k'
          }
        },
        {
          id: 'demo-2',
          title: 'Sustainable Design',
          description: 'Eco-friendly solutions for a better tomorrow',
          image: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1',
          category: 'Sustainability',
          span: { cols: 1, rows: 1 },
          stats: {
            views: '8.3k',
            likes: '2.1k'
          }
        },
        {
          id: 'demo-3',
          title: 'Digital Transformation',
          description: 'Revolutionizing business through technology',
          image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
          category: 'Innovation',
          span: { cols: 1, rows: 2 },
          author: {
            name: 'Mike Chen',
            avatar: 'https://i.pravatar.cc/150?img=3',
            role: 'Tech Lead'
          }
        },
        {
          id: 'demo-4',
          title: 'Creative Campaign',
          description: 'Award-winning marketing campaign that drove results',
          image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0',
          category: 'Marketing',
          span: { cols: 2, rows: 1 },
          stats: {
            views: '15.7k',
            likes: '4.5k'
          }
        },
        {
          id: 'demo-5',
          title: 'User Experience',
          description: 'Intuitive interfaces that delight users',
          image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e',
          category: 'UX Design',
          span: { cols: 1, rows: 1 }
        },
        {
          id: 'demo-6',
          title: 'Brand Evolution',
          description: 'Transforming brands for the digital age',
          image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3',
          category: 'Branding',
          span: { cols: 1, rows: 1 },
          author: {
            name: 'Emma Wilson',
            avatar: 'https://i.pravatar.cc/150?img=5',
            role: 'Brand Director'
          }
        }
      ],
      variant: 'magazine',
      style: 'glassmorphic',
      animation: 'smooth',
      columns: 4,
      gap: 'normal',
      showOverlay: true,
      filters: {
        enabled: true,
        categories: ['AI & Technology', 'Sustainability', 'Innovation', 'Marketing', 'UX Design', 'Branding']
      },
      viewAll: {
        text: 'View All Projects',
        href: '/portfolio'
      }
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950',
    description: 'Modern magazine-style grid layout perfect for showcasing portfolio items, blog posts, or featured content'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['bento', 'grid', 'gallery', 'magazine', 'portfolio', 'showcase', 'modern', 'responsive']
};

export default bentoGridComponent;

// Export types for external use
export type { 
  BentoGridProps, 
  BentoItem,
  BentoVariant,
  BentoStyle,
  BentoAnimation
} from './types';
export { bentoGridVariants } from './variants';
export { bentoGridTemplate } from './template';