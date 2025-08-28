/**
 * @component Bento Gallery
 * @description Modern bento-box style gallery with multiple layouts (bento, masonry, magazine, mosaic, dashboard, pinterest) and rich media support
 * @category media
 * @usage portfolio, gallery, showcase, dashboard, magazine, pinterest, art-gallery
 * @style bento, masonry, mosaic, glass, gradient, minimal, neon
 * @responsive mobile-first design, adaptive grids, flexible layouts, touch-friendly
 * @dependencies tailwindcss, lightbox, filters, lazy-loading, animations
 * @keywords bento, gallery, masonry, pinterest, portfolio, showcase, grid, media
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { bentoGalleryTemplate } from './template';
import { BentoGalleryProps } from './types';
import { bentoGalleryVariants } from './variants';

export const bentoGalleryComponent: NexiteComponent<BentoGalleryProps> = {
  // Basic Information
  id: 'nx-media-gallery-bento',
  label: 'Bento Gallery',
  category: 'media',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="7" height="7"/>
    <rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/>
  </svg>`,
  description: 'Modern bento-box style gallery with creative layouts',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A sophisticated gallery component with bento-box inspired layouts including bento, masonry, magazine, mosaic, dashboard, and pinterest styles. Features mixed media support (images, videos, text, quotes, stats, icons), glassmorphism and gradient cards, advanced filtering and search, lightbox functionality, lazy loading, parallax effects, and 3D transforms. Perfect for portfolios, showcases, dashboards, and creative galleries.',
    
    keywords: [
      // Primary keywords
      'bento', 'gallery', 'masonry', 'pinterest', 'portfolio',
      'showcase', 'grid', 'media', 'images', 'photos',
      
      // Layout keywords
      'bento-box', 'bento-grid', 'masonry-layout', 'magazine-layout',
      'mosaic-grid', 'dashboard-grid', 'pinterest-style', 'creative-grid',
      
      // Media keywords
      'mixed-media', 'images', 'videos', 'text-cards', 'quotes',
      'statistics', 'icons', 'multimedia', 'rich-content',
      
      // Feature keywords
      'filtering', 'search', 'lightbox', 'lazy-loading', 'infinite-scroll',
      'parallax', '3d-effects', 'hover-animations', 'responsive-grid',
      
      // Style keywords
      'glassmorphism', 'gradient', 'minimal', 'neon', 'modern',
      'creative', 'artistic', 'professional', 'elegant',
      
      // Business keywords
      'portfolio-gallery', 'project-showcase', 'work-samples',
      'case-studies', 'product-gallery', 'art-gallery', 'photo-grid'
    ],
    
    useCases: [
      'portfolio', 'gallery', 'showcase', 'dashboard', 'magazine',
      'pinterest', 'art-gallery', 'photography', 'products',
      'case-studies', 'projects', 'creative', 'agency'
    ],
    
    styles: [
      'bento', 'masonry', 'mosaic', 'glass', 'gradient',
      'minimal', 'neon', 'modern', 'creative', 'professional'
    ],
    
    variants: [
      'bento', 'masonry', 'magazine', 'mosaic', 'dashboard', 'pinterest',
      'solid', 'glass', 'gradient', 'neumorphic', 'minimal', 'bordered'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-portfolio'
    ],
    
    intents: [
      'I need a bento gallery',
      'Create portfolio gallery',
      'Add masonry layout',
      'Build pinterest gallery',
      'Make magazine layout',
      'Show dashboard grid',
      'Display art gallery',
      'Create photo showcase',
      'Add mixed media gallery',
      'Build creative grid',
      'Show project portfolio',
      'Add image gallery with filters'
    ],
    
    industries: [
      'creative', 'agency', 'photography', 'design', 'art',
      'portfolio', 'media', 'publishing', 'ecommerce', 'technology',
      'architecture', 'fashion', 'marketing', 'education'
    ]
  },

  // Template & Rendering
  template: bentoGalleryTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Gallery Showcase',
    subtitle: 'Explore our collection of creative works',
    layout: {
      type: 'bento',
      columns: { mobile: 2, tablet: 3, desktop: 4 },
      gap: 'md',
      autoFlow: 'dense'
    },
    animation: {
      enabled: true,
      type: 'stagger',
      stagger: 100,
      hover: true
    },
    cardStyle: 'glass',
    theme: 'light',
    radius: 'lg',
    shadow: 'lg',
    showTitles: true,
    showDescriptions: true,
    showTags: true,
    lazyLoad: true,
    cursorStyle: 'pointer',
    items: [
      {
        id: '1',
        type: 'image',
        src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600',
        alt: 'Abstract Art',
        title: 'Creative Design',
        description: 'Exploring abstract concepts',
        size: 'large',
        featured: true,
        hoverEffect: 'zoom',
        overlay: { show: true }
      },
      {
        id: '2',
        type: 'stat',
        value: '100+',
        label: 'Projects',
        icon: 'stats',
        size: 'small',
        gradient: ['#667eea', '#764ba2']
      },
      {
        id: '3',
        type: 'image',
        src: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=400',
        alt: 'Architecture',
        title: 'Modern Building',
        size: 'tall',
        overlay: { show: true }
      },
      {
        id: '4',
        type: 'quote',
        content: 'Design is thinking made visual',
        author: 'Saul Bass',
        size: 'medium',
        gradient: ['#f093fb', '#f5576c'],
        textColor: 'white'
      },
      {
        id: '5',
        type: 'image',
        src: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400',
        alt: 'Gradient',
        title: 'Color Study',
        size: 'small',
        overlay: { show: true }
      },
      {
        id: '6',
        type: 'text',
        title: 'Innovation',
        content: 'Pushing boundaries',
        icon: 'rocket',
        size: 'small',
        background: '#f3f4f6'
      }
    ]
  },

  // Variants Configuration
  variants: bentoGalleryVariants,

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
      title: 'Creative Portfolio',
      subtitle: 'A curated collection of our best work',
      tagline: 'Featured Projects',
      layout: {
        type: 'bento',
        columns: { mobile: 2, tablet: 3, desktop: 4 },
        gap: 'lg',
        autoFlow: 'dense'
      },
      cardStyle: 'glass',
      theme: 'gradient',
      radius: 'xl',
      animation: {
        enabled: true,
        type: 'stagger',
        stagger: 150,
        hover: true,
        parallax: true
      },
      filter: {
        enabled: true,
        categories: ['Design', 'Development', 'Photography'],
        style: 'pills'
      },
      lightbox: {
        enabled: true,
        style: 'modal',
        showCaptions: true,
        enableZoom: true
      },
      items: [
        {
          id: '1',
          type: 'image',
          src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
          title: 'Abstract Masterpiece',
          description: 'Award-winning design',
          size: 'featured',
          tags: ['Design'],
          featured: true,
          overlay: { show: true }
        },
        {
          id: '2',
          type: 'stat',
          value: '500+',
          label: 'Happy Clients',
          icon: 'heart',
          size: 'small',
          gradient: ['#f093fb', '#f5576c']
        },
        {
          id: '3',
          type: 'video',
          thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600',
          title: 'Product Demo',
          size: 'wide',
          tags: ['Development'],
          overlay: { show: true }
        },
        {
          id: '4',
          type: 'quote',
          content: 'Exceptional creativity and attention to detail',
          author: 'Client Review',
          size: 'medium',
          gradient: ['#4facfe', '#00f2fe'],
          textColor: 'white'
        }
      ]
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50',
    description: 'A modern bento-box gallery with glassmorphism cards and smooth animations'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['gallery', 'bento', 'masonry', 'portfolio', 'media', 'creative', 'modern']
};

export default bentoGalleryComponent;

// Export types for external use
export type { 
  BentoGalleryProps, 
  BentoItem, 
  BentoLayout, 
  BentoAnimation,
  BentoFilter,
  BentoLightbox
} from './types';
export { bentoGalleryVariants } from './variants';
export { bentoGalleryTemplate } from './template';