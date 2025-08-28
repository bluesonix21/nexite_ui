/**
 * @fileoverview Bento Gallery component usage examples
 */

import { bentoGalleryComponent } from './index';

// Example 1: Portfolio Bento Gallery
export const portfolioBento = bentoGalleryComponent.template({
  title: 'Creative Portfolio',
  subtitle: 'A showcase of our best work and innovative projects',
  tagline: 'Featured Work',
  layout: {
    type: 'bento',
    columns: { mobile: 2, tablet: 3, desktop: 4 },
    gap: 'md',
    autoFlow: 'dense'
  },
  cardStyle: 'glass',
  theme: 'gradient',
  radius: 'xl',
  animation: {
    enabled: true,
    type: 'stagger',
    stagger: 100,
    hover: true,
    parallax: true
  },
  filter: {
    enabled: true,
    categories: ['Design', 'Development', 'Marketing', 'Photography'],
    style: 'pills',
    search: true
  },
  lightbox: {
    enabled: true,
    style: 'modal',
    showCaptions: true,
    enableZoom: true,
    enableDownload: true
  },
  showTitles: true,
  showDescriptions: true,
  showTags: true,
  items: [
    {
      id: '1',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      alt: 'Abstract Design',
      title: 'Abstract Exploration',
      description: 'Experimental design pushing boundaries',
      size: 'featured',
      tags: ['Design'],
      featured: true,
      hoverEffect: 'zoom',
      overlay: { show: true }
    },
    {
      id: '2',
      type: 'stat',
      value: '500+',
      label: 'Projects Completed',
      icon: 'stats',
      size: 'small',
      gradient: ['#667eea', '#764ba2'],
      hoverEffect: 'tilt'
    },
    {
      id: '3',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600',
      alt: 'Architecture',
      title: 'Modern Architecture',
      size: 'tall',
      tags: ['Photography'],
      overlay: { show: true }
    },
    {
      id: '4',
      type: 'quote',
      content: 'Creativity is intelligence having fun',
      author: 'Albert Einstein',
      size: 'medium',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      textColor: 'white',
      hoverEffect: 'tilt'
    },
    {
      id: '5',
      type: 'video',
      src: 'https://example.com/video.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600',
      title: 'Product Demo',
      size: 'wide',
      tags: ['Development'],
      overlay: { show: true }
    },
    {
      id: '6',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=600',
      alt: 'Gradient Art',
      title: 'Gradient Studies',
      size: 'small',
      tags: ['Design'],
      overlay: { show: true }
    },
    {
      id: '7',
      type: 'text',
      title: 'Innovation Hub',
      content: 'Where ideas transform into reality',
      icon: 'rocket',
      size: 'medium',
      gradient: ['#f093fb', '#f5576c'],
      textColor: 'white',
      hoverEffect: 'scale'
    },
    {
      id: '8',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=600',
      alt: 'Color Theory',
      title: 'Color Theory',
      size: 'small',
      tags: ['Design'],
      overlay: { show: true }
    },
    {
      id: '9',
      type: 'stat',
      value: '98%',
      label: 'Client Satisfaction',
      icon: 'heart',
      size: 'small',
      gradient: ['#4facfe', '#00f2fe'],
      hoverEffect: 'tilt'
    },
    {
      id: '10',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?w=800',
      alt: 'Web Design',
      title: 'Web Innovation',
      size: 'large',
      tags: ['Development', 'Design'],
      overlay: { show: true }
    }
  ]
});

// Example 2: Magazine Layout Gallery
export const magazineGallery = bentoGalleryComponent.template({
  title: 'Design Magazine',
  subtitle: 'Latest trends and inspirations',
  layout: {
    type: 'magazine',
    columns: { mobile: 2, tablet: 3, desktop: 3 },
    gap: 'lg'
  },
  cardStyle: 'solid',
  theme: 'light',
  radius: 'lg',
  shadow: 'xl',
  animation: {
    enabled: true,
    type: 'cascade',
    duration: 800
  },
  items: [
    {
      id: '1',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      title: 'Cover Story: Mountain Landscapes',
      description: 'Exploring the beauty of nature',
      size: 'featured',
      featured: true,
      overlay: { show: true }
    },
    {
      id: '2',
      type: 'text',
      title: 'Editor\'s Note',
      content: 'This month we explore the intersection of nature and design',
      size: 'tall',
      background: '#f3f4f6'
    },
    {
      id: '3',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600',
      title: 'Tech & Design',
      size: 'small'
    },
    {
      id: '4',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600',
      title: 'Retro Revival',
      size: 'small'
    },
    {
      id: '5',
      type: 'quote',
      content: 'Design is not just what it looks like. Design is how it works.',
      author: 'Steve Jobs',
      size: 'wide',
      background: '#1f2937',
      textColor: 'white'
    }
  ]
});

// Example 3: Dashboard Mosaic
export const dashboardMosaic = bentoGalleryComponent.template({
  title: 'Analytics Dashboard',
  layout: {
    type: 'mosaic',
    columns: { mobile: 3, tablet: 4, desktop: 5 },
    gap: 'sm'
  },
  cardStyle: 'gradient',
  theme: 'dark',
  radius: 'md',
  animation: {
    enabled: true,
    type: 'random',
    hover: true
  },
  items: [
    {
      id: '1',
      type: 'stat',
      value: '2.4M',
      label: 'Total Users',
      size: 'medium',
      gradient: ['#667eea', '#764ba2']
    },
    {
      id: '2',
      type: 'icon',
      icon: 'chart',
      size: 'small',
      gradient: ['#f093fb', '#f5576c']
    },
    {
      id: '3',
      type: 'stat',
      value: '$125K',
      label: 'Revenue',
      size: 'small',
      gradient: ['#4facfe', '#00f2fe']
    },
    {
      id: '4',
      type: 'stat',
      value: '89%',
      label: 'Growth',
      size: 'small',
      gradient: ['#43e97b', '#38f9d7']
    },
    {
      id: '5',
      type: 'text',
      title: 'Performance',
      content: 'All systems operational',
      icon: 'check',
      size: 'tall',
      gradient: ['#fa709a', '#fee140']
    },
    {
      id: '6',
      type: 'stat',
      value: '1,234',
      label: 'Active Now',
      size: 'wide',
      gradient: ['#30cfd0', '#330867']
    },
    {
      id: '7',
      type: 'icon',
      icon: 'users',
      size: 'small',
      gradient: ['#a8edea', '#fed6e3']
    },
    {
      id: '8',
      type: 'stat',
      value: '45ms',
      label: 'Response Time',
      size: 'medium',
      gradient: ['#ff9a9e', '#fecfef']
    }
  ]
});

// Example 4: Pinterest Style Gallery
export const pinterestGallery = bentoGalleryComponent.template({
  title: 'Inspiration Board',
  subtitle: 'Discover ideas and save your favorites',
  layout: {
    type: 'pinterest',
    columns: { mobile: 2, tablet: 3, desktop: 4 },
    gap: 'md'
  },
  cardStyle: 'bordered',
  theme: 'light',
  radius: 'xl',
  animation: {
    enabled: true,
    type: 'wave',
    infiniteScroll: true
  },
  filter: {
    enabled: true,
    style: 'minimal',
    search: true,
    sort: true,
    sortOptions: [
      { label: 'Newest', value: 'date', direction: 'desc' },
      { label: 'Popular', value: 'likes', direction: 'desc' },
      { label: 'Random', value: 'random' }
    ]
  },
  items: [
    {
      id: '1',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=500',
      title: 'Minimal Workspace',
      tags: ['Workspace', 'Minimal'],
      overlay: { show: true },
      actions: [
        { icon: 'heart', label: 'Like' },
        { icon: 'share', label: 'Share' }
      ]
    },
    {
      id: '2',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=300',
      title: 'Tech Setup',
      tags: ['Technology'],
      overlay: { show: true }
    },
    {
      id: '3',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=600',
      title: 'Productivity',
      tags: ['Work', 'Productivity'],
      overlay: { show: true }
    },
    {
      id: '4',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=400',
      title: 'Innovation',
      tags: ['Innovation', 'Tech'],
      overlay: { show: true }
    },
    {
      id: '5',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=350',
      title: 'AI & Robotics',
      tags: ['AI', 'Future'],
      overlay: { show: true }
    }
  ]
});

// Example 5: Minimal Art Gallery
export const minimalArtGallery = bentoGalleryComponent.template({
  layout: {
    type: 'bento',
    columns: { mobile: 1, tablet: 2, desktop: 3 },
    gap: 'xl'
  },
  cardStyle: 'minimal',
  theme: 'monochrome',
  radius: 'none',
  shadow: 'none',
  enable3D: true,
  cursorStyle: 'zoom',
  animation: {
    enabled: true,
    type: 'stagger',
    stagger: 200,
    parallax: true
  },
  lightbox: {
    enabled: true,
    style: 'fullscreen',
    enableZoom: true
  },
  items: [
    {
      id: '1',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=800',
      alt: 'Abstract Art 1',
      size: 'large',
      hoverEffect: 'fade'
    },
    {
      id: '2',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1549887552-cb1071d3e5ca?w=600',
      alt: 'Abstract Art 2',
      size: 'tall',
      hoverEffect: 'fade'
    },
    {
      id: '3',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=600',
      alt: 'Abstract Art 3',
      size: 'small',
      hoverEffect: 'fade'
    },
    {
      id: '4',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1573096108468-702f6014ef28?w=800',
      alt: 'Abstract Art 4',
      size: 'wide',
      hoverEffect: 'fade'
    }
  ]
});

// Example 6: Neon Creative Gallery
export const neonCreativeGallery = bentoGalleryComponent.template({
  title: '✨ Creative Showcase',
  layout: {
    type: 'bento',
    columns: { mobile: 2, tablet: 3, desktop: 4 },
    gap: 'lg',
    autoFlow: 'dense'
  },
  cardStyle: 'glass',
  theme: 'neon',
  radius: 'xl',
  shadow: 'colored',
  animation: {
    enabled: true,
    type: 'cascade',
    hover: true
  },
  items: [
    {
      id: '1',
      type: 'text',
      title: 'NEON DREAMS',
      content: 'Where creativity meets technology',
      size: 'large',
      gradient: ['#00ffff', '#ff00ff'],
      textColor: 'white',
      hoverEffect: 'tilt'
    },
    {
      id: '2',
      type: 'stat',
      value: '∞',
      label: 'Possibilities',
      size: 'small',
      background: '#ff00ff',
      textColor: 'white'
    },
    {
      id: '3',
      type: 'icon',
      icon: 'star',
      size: 'small',
      background: '#00ffff',
      hoverEffect: 'rotate'
    },
    {
      id: '4',
      type: 'quote',
      content: 'The future is bright',
      size: 'wide',
      gradient: ['#ffff00', '#ff00ff'],
      textColor: 'white'
    },
    {
      id: '5',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600',
      title: 'Cyber Future',
      size: 'tall',
      overlay: { show: true, color: '#00ffff', opacity: 0.3 }
    }
  ]
});

// AI Usage Examples
export const aiExamples = {
  'I need a portfolio gallery': portfolioBento,
  'Create magazine layout': magazineGallery,
  'Build dashboard mosaic': dashboardMosaic,
  'Make pinterest gallery': pinterestGallery,
  'Show minimal art gallery': minimalArtGallery,
  'Add neon creative gallery': neonCreativeGallery
};