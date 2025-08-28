/**
 * @component Floating Cards
 * @description Interactive 3D cards with hover effects, animations, and dynamic layouts
 * @category content
 * @usage portfolio, team, products, features, gallery, showcase, projects, cards
 * @style modern, glassmorphic, neumorphic, brutalist, gradient, neon, minimal, holographic
 * @responsive mobile-first design, adaptive layouts, touch-friendly
 * @dependencies tailwindcss, JavaScript for 3D effects
 * @keywords floating, cards, 3d, hover, tilt, parallax, interactive, animated
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { floatingCardsTemplate } from './template';
import { FloatingCardsProps } from './types';
import { floatingCardsVariants } from './variants';

export const floatingCardsComponent: NexiteComponent<FloatingCardsProps> = {
  // Basic Information
  id: 'nx-content-floating-cards',
  label: 'Floating Cards',
  category: 'content',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="4" width="10" height="10" rx="2"/>
    <rect x="10" y="10" width="10" height="10" rx="2"/>
    <path d="M8 8h2v2H8z"/>
    <path d="M14 14h2v2h-2z"/>
  </svg>`,
  description: 'Interactive 3D cards with hover effects, animations, and dynamic layouts',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A sophisticated floating cards component featuring 3D hover effects, parallax animations, and multiple layout patterns. Includes tilt effects, card flipping, glow effects, particle backgrounds, mouse tracking, and auto-rotation. Perfect for portfolios, team showcases, product features, and interactive galleries. Supports 8 layout variants and 8 visual styles with extensive customization.',
    keywords: [
      // Primary keywords
      'floating', 'cards', '3d', 'hover', 'tilt', 'parallax',
      
      // Feature keywords
      'interactive', 'animated', 'flip', 'rotate', 'zoom', 'glitch',
      'morph', 'glow', 'particles', 'mouse-tracking', 'touch-gestures',
      
      // Layout keywords
      'grid', 'masonry', 'stacked', 'scattered', 'carousel', 'helix',
      'wave', 'standard', 'floating-layout', 'card-deck',
      
      // Style keywords
      'modern', 'glassmorphic', 'neumorphic', 'brutalist', 'gradient',
      'neon', 'minimal', 'holographic', '3d-cards', 'depth',
      
      // Use case keywords
      'portfolio', 'team', 'products', 'features', 'gallery',
      'showcase', 'projects', 'testimonials', 'pricing', 'services'
    ],
    
    useCases: [
      'portfolio', 'team', 'products', 'features', 'gallery',
      'showcase', 'projects', 'cards', 'interactive-display',
      'product-showcase', 'team-members', 'service-cards'
    ],
    
    styles: [
      'modern', 'glassmorphic', 'neumorphic', 'brutalist',
      'gradient', 'neon', 'minimal', 'holographic'
    ],
    
    variants: [
      'standard', 'stacked', 'scattered', 'grid',
      'masonry', 'carousel', 'helix', 'wave'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-content-bento-grid',
      'nx-sections-team'
    ],
    
    intents: [
      'Add floating cards',
      'Create 3D cards',
      'Add hover effects',
      'Create interactive cards',
      'Add card gallery',
      'Create portfolio cards',
      'Add team cards',
      'Create product cards',
      'Add animated cards',
      'Create card showcase',
      'Add parallax cards',
      'Create tilt cards'
    ],
    
    industries: [
      'portfolio', 'agency', 'startup', 'technology', 'creative',
      'e-commerce', 'saas', 'corporate', 'education', 'entertainment'
    ]
  },

  // Template & Rendering
  template: floatingCardsTemplate,
  
  // Default Props
  defaultProps: {
    cards: [
      {
        id: 'card-1',
        title: 'Innovation Lab',
        description: 'Exploring cutting-edge technologies and breakthrough solutions',
        icon: 'rocket',
        tags: ['Research', 'AI', 'Future'],
        stats: [
          { label: 'Projects', value: '42' },
          { label: 'Team', value: '15' }
        ],
        featured: true,
        href: '#'
      },
      {
        id: 'card-2',
        title: 'Creative Studio',
        description: 'Transforming ideas into stunning visual experiences',
        icon: 'star',
        tags: ['Design', 'Art', 'UX'],
        stats: [
          { label: 'Designs', value: '120' },
          { label: 'Awards', value: '8' }
        ],
        href: '#'
      },
      {
        id: 'card-3',
        title: 'Development Hub',
        description: 'Building scalable solutions with modern technologies',
        icon: 'lightning',
        tags: ['Code', 'DevOps', 'Cloud'],
        stats: [
          { label: 'Apps', value: '35' },
          { label: 'Users', value: '50K' }
        ],
        href: '#'
      }
    ],
    variant: 'grid',
    style: 'modern',
    hoverEffect: 'tilt',
    animation: 'float',
    perspective: true,
    mouseTracking: false,
    shadows: true,
    shadowIntensity: 'medium',
    glow: false,
    blurOthers: false,
    columns: 3,
    gap: 'normal',
    cardSize: 'md',
    padding: 'lg',
    maxWidth: 'xl',
    animated: true,
    title: 'Our Services',
    description: 'Discover what we can do for you'
  },

  // Variants Configuration
  variants: floatingCardsVariants,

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
  requiredProps: ['cards'],

  // Preview Configuration
  preview: {
    demoProps: {
      cards: [
        {
          id: 'demo-1',
          title: 'Cloud Architecture',
          description: 'Scalable infrastructure solutions for modern applications',
          icon: 'lightning',
          iconColor: 'text-blue-500',
          background: {
            type: 'gradient',
            value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          },
          tags: ['AWS', 'Azure', 'DevOps'],
          stats: [
            { label: 'Uptime', value: '99.9%' },
            { label: 'Servers', value: '200+' },
            { label: 'Regions', value: '12' }
          ],
          badge: {
            text: 'Popular',
            variant: 'primary'
          },
          author: {
            name: 'Tech Team',
            avatar: 'https://i.pravatar.cc/150?u=tech',
            role: 'Infrastructure'
          },
          cta: {
            text: 'Learn More',
            href: '#',
            variant: 'primary'
          },
          featured: true
        },
        {
          id: 'demo-2',
          title: 'AI Solutions',
          description: 'Intelligent automation powered by machine learning',
          icon: 'star',
          iconColor: 'text-purple-500',
          background: {
            type: 'gradient',
            value: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
          },
          tags: ['ML', 'NLP', 'Vision'],
          stats: [
            { label: 'Models', value: '50+' },
            { label: 'Accuracy', value: '98%' },
            { label: 'Speed', value: '10ms' }
          ],
          badge: {
            text: 'New',
            variant: 'success'
          },
          author: {
            name: 'AI Lab',
            avatar: 'https://i.pravatar.cc/150?u=ai',
            role: 'Research'
          },
          cta: {
            text: 'Explore',
            href: '#',
            variant: 'outline'
          }
        },
        {
          id: 'demo-3',
          title: 'Mobile Development',
          description: 'Native and cross-platform mobile applications',
          icon: 'heart',
          iconColor: 'text-red-500',
          background: {
            type: 'gradient',
            value: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
          },
          tags: ['iOS', 'Android', 'Flutter'],
          stats: [
            { label: 'Apps', value: '120' },
            { label: 'Downloads', value: '5M+' },
            { label: 'Rating', value: '4.8★' }
          ],
          author: {
            name: 'Mobile Team',
            avatar: 'https://i.pravatar.cc/150?u=mobile',
            role: 'Development'
          },
          cta: {
            text: 'View Apps',
            href: '#',
            variant: 'secondary'
          }
        },
        {
          id: 'demo-4',
          title: 'Security Suite',
          description: 'Enterprise-grade security and compliance solutions',
          icon: 'rocket',
          iconColor: 'text-green-500',
          background: {
            type: 'gradient',
            value: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
          },
          tags: ['Security', 'Compliance', 'Audit'],
          stats: [
            { label: 'Threats', value: '0' },
            { label: 'Scans', value: '24/7' },
            { label: 'Certified', value: 'ISO' }
          ],
          badge: {
            text: 'Enterprise',
            variant: 'warning'
          },
          author: {
            name: 'Security Team',
            avatar: 'https://i.pravatar.cc/150?u=security',
            role: 'Protection'
          },
          cta: {
            text: 'Get Protected',
            href: '#',
            variant: 'primary'
          }
        },
        {
          id: 'demo-5',
          title: 'Data Analytics',
          description: 'Transform raw data into actionable insights',
          icon: 'chart',
          background: {
            type: 'gradient',
            value: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
          },
          tags: ['BI', 'Analytics', 'Insights'],
          stats: [
            { label: 'Reports', value: '500+' },
            { label: 'Data', value: '10TB' }
          ],
          author: {
            name: 'Data Team',
            avatar: 'https://i.pravatar.cc/150?u=data',
            role: 'Analytics'
          }
        },
        {
          id: 'demo-6',
          title: 'UX Design',
          description: 'User-centered design for exceptional experiences',
          icon: 'heart',
          iconColor: 'text-pink-500',
          background: {
            type: 'gradient',
            value: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
          },
          tags: ['Design', 'Research', 'Testing'],
          stats: [
            { label: 'Projects', value: '200+' },
            { label: 'Users', value: '1M+' }
          ],
          badge: {
            text: 'Award Winner',
            variant: 'primary'
          },
          author: {
            name: 'Design Team',
            avatar: 'https://i.pravatar.cc/150?u=design',
            role: 'Creative'
          },
          cta: {
            text: 'See Portfolio',
            href: '#',
            variant: 'primary'
          },
          featured: true
        }
      ],
      variant: 'grid',
      style: 'glassmorphic',
      hoverEffect: 'tilt',
      animation: 'float',
      perspective: true,
      mouseTracking: true,
      shadows: true,
      shadowIntensity: 'heavy',
      glow: true,
      glowColor: 'from-purple-400 to-pink-400',
      blurOthers: true,
      columns: 3,
      gap: 'relaxed',
      cardSize: 'lg',
      padding: 'xl',
      maxWidth: '2xl',
      title: 'Explore Our Solutions',
      subtitle: 'Innovation at Every Level',
      description: 'Discover our comprehensive suite of services designed to transform your business',
      filters: {
        enabled: true,
        categories: ['Development', 'Design', 'Infrastructure', 'Analytics'],
        activeCategory: undefined
      },
      particles: {
        enabled: true,
        type: 'stars',
        color: 'rgba(147, 51, 234, 0.3)',
        density: 'medium'
      },
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }
    },
    containerClasses: '',
    description: 'Interactive 3D cards with hover effects, animations, and particle backgrounds'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['floating', 'cards', '3d', 'hover', 'tilt', 'parallax', 'interactive', 'animated', 'gallery']
};

export default floatingCardsComponent;

// Export types for external use
export type { 
  FloatingCardsProps, 
  FloatingCard,
  FloatingCardVariant,
  FloatingCardStyle,
  HoverEffect,
  AnimationType
} from './types';
export { floatingCardsVariants } from './variants';
export { floatingCardsTemplate } from './template';