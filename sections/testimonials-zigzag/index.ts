/**
 * @component Zigzag Testimonials
 * @description Modern testimonials section with zigzag, alternating, diagonal, cascade, and floating layouts for showcasing customer reviews and social proof
 * @category sections
 * @usage testimonials, reviews, social-proof, customer-feedback, success-stories, case-studies
 * @style zigzag, alternating, diagonal, cascade, floating, glassmorphism, neumorphic, gradient
 * @responsive mobile-first design, adaptive grids, flexible layouts, touch-friendly
 * @dependencies tailwindcss, responsive-grid, hover-effects, animations
 * @keywords testimonials, reviews, zigzag, social-proof, customer-feedback, quotes, ratings, success-stories
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { zigzagTestimonialsTemplate } from './template';
import { ZigzagTestimonialsProps } from './types';
import { zigzagTestimonialsVariants } from './variants';

export const zigzagTestimonialsComponent: NexiteComponent<ZigzagTestimonialsProps> = {
  // Basic Information
  id: 'nx-sections-testimonials-zigzag',
  label: 'Zigzag Testimonials',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    <path d="M8 12h.01M12 12h.01M16 12h.01"/>
  </svg>`,
  description: 'Modern testimonials with creative zigzag layouts and animations',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A modern testimonials section component with unique zigzag, alternating, diagonal, cascade, and floating layouts. Features glassmorphism, neumorphic, and gradient card styles, star ratings, social links, company logos, verification badges, and smooth animations. Perfect for showcasing customer reviews, success stories, and social proof with a creative twist.',
    
    keywords: [
      // Primary keywords
      'testimonials', 'reviews', 'zigzag', 'social-proof', 'customer-feedback',
      'quotes', 'ratings', 'success-stories', 'case-studies', 'recommendations',
      
      // Layout keywords
      'zigzag-layout', 'alternating', 'diagonal', 'cascade', 'floating',
      'creative-layout', 'modern-design', 'unique-testimonials',
      
      // Visual keywords
      'glassmorphism', 'neumorphic', 'gradient-cards', 'animations',
      'hover-effects', 'parallax', 'floating-cards', 'tilted-cards',
      
      // Feature keywords
      'star-ratings', 'avatars', 'company-logos', 'social-links',
      'verification-badges', 'tags', 'dates', 'featured',
      
      // Business keywords
      'trust-building', 'conversion', 'credibility', 'social-validation',
      'customer-voice', 'user-experience', 'testimonial-carousel'
    ],
    
    useCases: [
      'homepage', 'landing-page', 'product-page', 'service-page',
      'about', 'saas', 'startup', 'corporate', 'portfolio',
      'marketing', 'ecommerce', 'blog', 'case-studies'
    ],
    
    styles: [
      'modern', 'creative', 'professional', 'elegant', 'playful',
      'minimal', 'bold', 'tech', 'cosmic', 'glassmorphism'
    ],
    
    variants: [
      'zigzag', 'alternating', 'diagonal', 'cascade', 'floating',
      'modern', 'glassmorphism', 'neumorphic', 'gradient', 'minimal', 'bordered'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-testimonials',
      'nx-sections-team',
      'nx-sections-stats'
    ],
    
    intents: [
      'I need zigzag testimonials',
      'Create creative testimonials',
      'Add diagonal testimonials',
      'Make floating testimonials',
      'Build cascade testimonials',
      'Add glassmorphism testimonials',
      'Create modern reviews section',
      'Add customer feedback',
      'Show social proof',
      'Display success stories',
      'Add testimonial carousel',
      'Create unique testimonials layout'
    ],
    
    industries: [
      'saas', 'startup', 'technology', 'corporate', 'consulting',
      'marketing', 'design', 'development', 'ecommerce', 'education',
      'healthcare', 'finance', 'creative', 'agency'
    ]
  },

  // Template & Rendering
  template: zigzagTestimonialsTemplate,
  
  // Default Props
  defaultProps: {
    title: 'What Our Customers Say',
    subtitle: 'Don\'t just take our word for it - hear from our satisfied customers',
    variant: 'zigzag',
    cardStyle: 'modern',
    size: 'md',
    theme: 'light',
    columns: 2,
    gap: 'md',
    showAvatars: true,
    showRatings: true,
    showCompanyLogos: false,
    showSocialLinks: false,
    showDates: false,
    showQuoteMarks: true,
    animation: {
      enabled: true,
      type: 'fade',
      stagger: 100,
      hover: true
    },
    background: {
      type: 'none'
    },
    testimonials: [
      {
        name: 'Sarah Johnson',
        role: 'Product Manager',
        company: 'TechCorp',
        quote: 'This product has transformed how we work. The intuitive design and powerful features have made our team more productive than ever.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        rating: 5,
        verified: true
      },
      {
        name: 'Michael Chen',
        role: 'CEO',
        company: 'StartupHub',
        quote: 'Outstanding service and support. The team went above and beyond to ensure our success. Highly recommended!',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        rating: 5,
        verified: true
      },
      {
        name: 'Emma Davis',
        role: 'Designer',
        company: 'Creative Studio',
        quote: 'The attention to detail is incredible. Every aspect has been thoughtfully designed with the user in mind.',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        rating: 4.5
      },
      {
        name: 'James Wilson',
        role: 'Developer',
        company: 'DevCo',
        quote: 'Clean code, great documentation, and excellent performance. Everything a developer could ask for.',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
        rating: 5
      }
    ]
  },

  // Variants Configuration
  variants: zigzagTestimonialsVariants,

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
  requiredProps: ['testimonials'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Loved by teams worldwide',
      subtitle: 'See what makes us the #1 choice for modern teams',
      variant: 'zigzag',
      cardStyle: 'glassmorphism',
      size: 'lg',
      theme: 'gradient',
      showRatings: true,
      showAvatars: true,
      animation: {
        enabled: true,
        type: 'fade',
        stagger: 150,
        hover: true
      },
      background: {
        type: 'dots',
        opacity: 0.05
      },
      testimonials: [
        {
          name: 'Alice Cooper',
          role: 'CTO',
          company: 'Tech Innovations',
          quote: 'Revolutionary platform that has completely transformed our development workflow. The results speak for themselves.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
          rating: 5,
          verified: true,
          featured: true,
          tags: ['Innovation', 'Productivity']
        },
        {
          name: 'Bob Martinez',
          role: 'Head of Design',
          company: 'Design Co',
          quote: 'The perfect blend of form and function. Our team loves the intuitive interface and powerful features.',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
          rating: 5,
          verified: true,
          tags: ['Design', 'UX']
        }
      ]
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-blue-50 to-purple-50',
    description: 'A creative zigzag testimonials section with glassmorphism cards and smooth animations'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['testimonials', 'reviews', 'social-proof', 'creative', 'modern', 'animated']
};

export default zigzagTestimonialsComponent;

// Export types for external use
export type { 
  ZigzagTestimonialsProps, 
  ZigzagTestimonial, 
  ZigzagAnimation, 
  ZigzagBackground 
} from './types';
export { zigzagTestimonialsVariants } from './variants';
export { zigzagTestimonialsTemplate } from './template';