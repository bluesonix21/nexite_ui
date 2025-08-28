/**
 * @component Infinite Marquee
 * @description Auto-scrolling content strip with logos, testimonials, or any content
 * @category interactive
 * @usage logo-strip, testimonials, announcements, social-proof, partners, clients
 * @style modern, classic, bold, subtle, neon, glassmorphic
 * @responsive mobile-first design, adaptive speed, touch-friendly
 * @dependencies tailwindcss, CSS animations
 * @keywords marquee, scroll, infinite, loop, carousel, ticker, logos, testimonials
 * @difficulty beginner
 * @performance optimized
 * @accessibility AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { infiniteMarqueeTemplate } from './template';
import { InfiniteMarqueeProps } from './types';
import { marqueeVariants } from './variants';

export const infiniteMarqueeComponent: NexiteComponent<InfiniteMarqueeProps> = {
  // Basic Information
  id: 'nx-interactive-infinite-marquee',
  label: 'Infinite Marquee',
  category: 'interactive',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2 12h20"/>
    <path d="m9 5 7 7-7 7"/>
    <path d="M2 5v14"/>
    <path d="M22 5v14"/>
  </svg>`,
  description: 'Auto-scrolling content strip with logos, testimonials, or any content',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'An infinite scrolling marquee component perfect for displaying logos, testimonials, announcements, or any repeating content. Features smooth continuous scrolling, pause on hover, multiple directions (left, right, up, down), speed controls, gradient overlays, and various content types. Ideal for social proof sections, partner logos, customer testimonials, and news tickers.',
    keywords: [
      // Primary keywords
      'marquee', 'scroll', 'infinite', 'loop', 'carousel', 'ticker',
      
      // Content type keywords
      'logos', 'testimonials', 'announcements', 'partners', 'clients',
      'sponsors', 'brands', 'reviews', 'quotes', 'news',
      
      // Feature keywords
      'auto-scroll', 'continuous', 'seamless', 'animated', 'moving',
      'sliding', 'flowing', 'streaming', 'rotating', 'cycling',
      
      // Style keywords
      'modern', 'classic', 'bold', 'subtle', 'neon', 'glassmorphic',
      
      // Use case keywords
      'social-proof', 'trust-badges', 'credibility', 'endorsements',
      'partnerships', 'affiliations', 'press', 'media', 'featured-in'
    ],
    
    useCases: [
      'homepage', 'landing-page', 'about-page', 'testimonials-section',
      'partners-section', 'clients-section', 'press-section', 'footer'
    ],
    
    styles: [
      'modern', 'classic', 'bold', 'subtle', 'neon', 'glassmorphic'
    ],
    
    variants: [
      'logos', 'testimonials', 'text', 'mixed', 'cards', 'minimal', 'gradient'
    ],
    
    difficulty: 'beginner',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-testimonials'
    ],
    
    intents: [
      'Add scrolling logos',
      'Create testimonial ticker',
      'Add partner logos',
      'Create announcement banner',
      'Add infinite scroll',
      'Create news ticker',
      'Add client logos',
      'Create review carousel',
      'Add brand showcase',
      'Create scrolling text',
      'Add marquee effect',
      'Create continuous scroll'
    ],
    
    industries: [
      'technology', 'saas', 'corporate', 'agency', 'startup',
      'ecommerce', 'media', 'entertainment', 'education', 'nonprofit'
    ]
  },

  // Template & Rendering
  template: infiniteMarqueeTemplate,
  
  // Default Props
  defaultProps: {
    items: [
      {
        id: 'logo-1',
        type: 'logo',
        image: 'https://via.placeholder.com/150x50/1e40af/ffffff?text=Company+1',
        alt: 'Company 1',
        href: '#'
      },
      {
        id: 'logo-2',
        type: 'logo',
        image: 'https://via.placeholder.com/150x50/7c3aed/ffffff?text=Company+2',
        alt: 'Company 2',
        href: '#'
      },
      {
        id: 'logo-3',
        type: 'logo',
        image: 'https://via.placeholder.com/150x50/dc2626/ffffff?text=Company+3',
        alt: 'Company 3',
        href: '#'
      },
      {
        id: 'logo-4',
        type: 'logo',
        image: 'https://via.placeholder.com/150x50/059669/ffffff?text=Company+4',
        alt: 'Company 4',
        href: '#'
      },
      {
        id: 'logo-5',
        type: 'logo',
        image: 'https://via.placeholder.com/150x50/ea580c/ffffff?text=Company+5',
        alt: 'Company 5',
        href: '#'
      }
    ],
    variant: 'logos',
    style: 'modern',
    direction: 'left',
    speed: 'normal',
    pauseOnHover: true,
    gradient: true,
    gap: 'normal',
    size: 'md',
    autoplay: true,
    background: 'transparent',
    padding: 'md',
    responsive: {
      mobile: {
        visibleItems: 3,
        speed: 'slow',
        size: 'sm'
      },
      tablet: {
        visibleItems: 5,
        speed: 'normal'
      }
    }
  },

  // Variants Configuration
  variants: marqueeVariants,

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
      title: 'Trusted by Industry Leaders',
      description: 'Join thousands of companies using our platform',
      items: [
        {
          id: 'test-1',
          type: 'testimonial',
          content: 'This platform has transformed how we work. The results speak for themselves.',
          author: {
            name: 'Sarah Chen',
            role: 'CEO',
            company: 'TechCorp',
            avatar: 'https://i.pravatar.cc/150?img=1'
          },
          rating: 5
        },
        {
          id: 'test-2',
          type: 'testimonial',
          content: 'Outstanding service and incredible results. Highly recommended!',
          author: {
            name: 'Mike Johnson',
            role: 'CTO',
            company: 'StartupXYZ',
            avatar: 'https://i.pravatar.cc/150?img=3'
          },
          rating: 5
        },
        {
          id: 'test-3',
          type: 'testimonial',
          content: 'The best investment we\'ve made for our business growth.',
          author: {
            name: 'Emma Wilson',
            role: 'Director',
            company: 'Growth Inc',
            avatar: 'https://i.pravatar.cc/150?img=5'
          },
          rating: 5
        },
        {
          id: 'test-4',
          type: 'testimonial',
          content: 'Exceptional quality and amazing support. Game changer!',
          author: {
            name: 'David Lee',
            role: 'Founder',
            company: 'Innovation Labs',
            avatar: 'https://i.pravatar.cc/150?img=7'
          },
          rating: 5
        }
      ],
      variant: 'testimonials',
      style: 'modern',
      direction: 'left',
      speed: 'slow',
      pauseOnHover: true,
      gradient: true,
      gap: 'normal',
      background: 'light',
      padding: 'lg'
    },
    containerClasses: 'min-h-[400px] flex items-center',
    description: 'Infinite scrolling content perfect for logos, testimonials, and announcements'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['marquee', 'scroll', 'infinite', 'carousel', 'logos', 'testimonials', 'interactive']
};

export default infiniteMarqueeComponent;

// Export types for external use
export type { 
  InfiniteMarqueeProps, 
  MarqueeItem,
  MarqueeDirection,
  MarqueeSpeed,
  MarqueeVariant,
  MarqueeStyle
} from './types';
export { marqueeVariants } from './variants';
export { infiniteMarqueeTemplate } from './template';