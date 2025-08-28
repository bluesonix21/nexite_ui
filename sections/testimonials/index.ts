/**
 * @component Testimonials Section
 * @description Professional testimonials sections for showcasing customer feedback, reviews, and social proof with multiple layouts and interactive features
 * @category sections
 * @usage homepage, landing-page, product-page, service-page, about-page, sales, marketing
 * @style modern, classic, minimal, corporate, creative, social
 * @responsive mobile-first design, adaptive layouts, touch-friendly sliders, scalable content
 * @dependencies tailwindcss, star-ratings, slider-navigation, video-support
 * @keywords testimonials, reviews, feedback, social-proof, customers, ratings, quotes, slider, carousel, trust, credibility
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { testimonialsTemplate } from './template';
import { TestimonialsProps } from './types';
import { testimonialsVariants } from './variants';

export const testimonialsComponent: NexiteComponent<TestimonialsProps> = {
  // Basic Information
  id: 'nx-sections-testimonials',
  label: 'Testimonials Section',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    <path d="M14 9.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
    <path d="M12.5 7.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
  </svg>`,
  description: 'Professional testimonials sections with multiple layouts, ratings, and social proof features',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive testimonials section component for showcasing customer feedback, reviews, and social proof. Supports multiple layouts (grid, slider, carousel, masonry, featured), star ratings, customer photos, company logos, video testimonials, and interactive navigation. Perfect for building trust and credibility on landing pages, product pages, and marketing websites.',
    
    keywords: [
      // Primary keywords
      'testimonials', 'reviews', 'feedback', 'social-proof', 'customers', 'trust',
      
      // Content keywords
      'quotes', 'ratings', 'stars', 'recommendations', 'endorsements',
      'customer-stories', 'user-reviews', 'client-feedback', 'satisfaction',
      
      // Layout keywords  
      'grid', 'slider', 'carousel', 'masonry', 'featured', 'wall',
      'cards', 'minimal', 'single', 'responsive', 'adaptive',
      
      // Visual keywords
      'photos', 'avatars', 'company-logos', 'star-ratings', 'badges',
      'videos', 'thumbnails', 'verified', 'platforms', 'sources',
      
      // Interactive keywords
      'slider', 'navigation', 'auto-play', 'touch', 'swipe',
      'dots', 'arrows', 'controls', 'hover-effects', 'animations',
      
      // Business keywords
      'credibility', 'conversion', 'marketing', 'sales', 'promotion',
      'brand-trust', 'customer-satisfaction', 'social-validation',
      
      // Style keywords
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'social', 'professional', 'elegant', 'trustworthy',
      
      // Platform keywords
      'google-reviews', 'trustpilot', 'linkedin', 'twitter', 'verified',
      'sources', 'platforms', 'social-media', 'review-sites'
    ],
    
    useCases: [
      'homepage', 'landing-page', 'product-page', 'service-page',
      'about-page', 'sales-page', 'marketing', 'saas', 'ecommerce',
      'startup', 'corporate', 'portfolio', 'agency', 'consulting'
    ],
    
    styles: [
      'modern', 'classic', 'minimal', 'corporate', 'creative',
      'social', 'professional', 'elegant', 'trustworthy'
    ],
    
    variants: [
      // Layout variants
      'grid', 'slider', 'carousel', 'masonry', 'single',
      'featured', 'wall', 'cards', 'minimal',
      
      // Column variants
      '1-column', '2-columns', '3-columns', '4-columns',
      
      // Style variants
      'modern', 'classic', 'minimal', 'corporate', 'creative', 'social',
      
      // Theme variants
      'light', 'dark', 'neutral', 'branded', 'gradient',
      
      // Rating variants
      'stars', 'numbers', 'both', 'no-ratings'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-hero',
      'nx-sections-features',
      'nx-sections-cta',
      'nx-sections-pricing',
      'nx-forms-newsletter'
    ],
    
    intents: [
      'I need testimonials',
      'Show customer reviews',
      'Add social proof',
      'Display customer feedback',
      'Create testimonials section',
      'Add reviews with ratings',
      'Show customer quotes',
      'Display client feedback',
      'Add testimonial slider',
      'Create review carousel',
      'Show customer stories',
      'Add social proof section',
      'Display user testimonials',
      'Create testimonials grid',
      'Add customer reviews',
      'Show client testimonials',
      'Create feedback section',
      'Add review wall',
      'Display success stories',
      'Show customer satisfaction',
      'Add trust indicators',
      'Create social validation',
      'Show verified reviews',
      'Add customer endorsements',
      'Display recommendation section'
    ],
    
    industries: [
      'saas', 'startup', 'technology', 'corporate', 'consulting',
      'ecommerce', 'marketing', 'design', 'development', 'business',
      'finance', 'healthcare', 'education', 'nonprofit', 'personal',
      'manufacturing', 'retail', 'hospitality', 'automotive', 'agency'
    ],
    
    contentTypes: [
      'customer-testimonials', 'product-reviews', 'service-feedback',
      'client-success-stories', 'user-experiences', 'case-studies',
      'recommendation-quotes', 'satisfaction-ratings', 'brand-endorsements'
    ]
  },

  // Template & Rendering
  template: testimonialsTemplate,
  
  // Default Props - Professional defaults
  defaultProps: {
    testimonials: [
      {
        content: "This platform has completely transformed how we work. The AI features save us hours every day, and the interface is incredibly intuitive.",
        author: {
          name: "Sarah Chen",
          role: "Product Manager",
          company: "TechCorp Inc.",
          image: "https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face"
        },
        rating: 5,
        date: "2 weeks ago"
      },
      {
        content: "Outstanding customer support and a product that actually delivers on its promises. Highly recommended for any growing business.",
        author: {
          name: "Michael Rodriguez",
          role: "CEO",
          company: "StartupXYZ",
          image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
        },
        rating: 5,
        date: "1 month ago"
      },
      {
        content: "The ROI has been incredible. We've seen a 300% increase in productivity since implementing this solution across our team.",
        author: {
          name: "Emma Thompson",
          role: "Operations Director",
          company: "Enterprise Solutions",
          image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
        },
        rating: 5,
        date: "3 weeks ago"
      }
    ],
    variant: 'grid',
    columns: 3,
    style: 'modern',
    theme: 'light',
    ratingDisplay: 'stars',
    textAlign: 'center',
    maxWidth: 'lg',
    showPhotos: true,
    showLogos: false,
    showDates: true,
    showSources: false,
    enableHover: true,
    animated: true,
    spacing: {
      section: 'normal',
      testimonials: 'normal'
    },
    sectionId: 'testimonials'
  },

  // Variants Configuration
  variants: testimonialsVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    ratings: true,
    animations: true,
    responsive: true,
    navigation: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'star-ratings'],
  responsive: true,
  requiredProps: ['testimonials'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'What our customers say',
      subtitle: 'Trusted by thousands of businesses worldwide to grow faster and more efficiently',
      testimonials: [
        {
          content: "This is hands down the best investment we've made for our business. The AI capabilities are mind-blowing and have transformed our entire workflow.",
          author: {
            name: "Alex Johnson",
            role: "Founder & CEO",
            company: "InnovateTech",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
          },
          rating: 5,
          date: "1 week ago",
          featured: true,
          source: {
            platform: "google",
            verified: true
          }
        },
        {
          content: "Outstanding customer service and a product that exceeds expectations. The team is incredibly responsive and helpful.",
          author: {
            name: "Lisa Wang",
            role: "Marketing Director",
            company: "GrowthCo",
            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face"
          },
          rating: 5,
          date: "2 weeks ago"
        },
        {
          content: "Game-changer for our productivity. We've saved countless hours and the ROI has been phenomenal.",
          author: {
            name: "David Kim",
            role: "CTO",
            company: "ScaleUp Inc.",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
          },
          rating: 5,
          date: "3 weeks ago"
        },
        {
          content: "The automation features alone have paid for themselves within the first month. Incredible value.",
          author: {
            name: "Rachel Green",
            role: "Operations Manager",
            company: "EfficiencyCorp",
            image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop&crop=face"
          },
          rating: 5,
          date: "1 month ago"
        },
        {
          content: "Perfect solution for teams of any size. Scales beautifully and the support team is always there when you need them.",
          author: {
            name: "Tom Wilson",
            role: "Project Manager",
            company: "TeamWork Solutions",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
          },
          rating: 5,
          date: "2 months ago"
        },
        {
          content: "Intuitive interface, powerful features, and excellent performance. Everything we needed in one platform.",
          author: {
            name: "Jennifer Lopez",
            role: "Product Owner",
            company: "InnovateNow",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face"
          },
          rating: 5,
          date: "6 weeks ago"
        }
      ],
      variant: 'cards',
      columns: 3,
      style: 'modern',
      theme: 'light',
      ratingDisplay: 'stars',
      textAlign: 'center',
      showPhotos: true,
      showDates: true,
      showSources: true,
      enableHover: true,
      animated: true,
      spacing: {
        section: 'normal',
        testimonials: 'normal'
      }
    },
    containerClasses: 'bg-background',
    description: 'Modern testimonials section with customer photos, star ratings, and hover effects'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['testimonials', 'reviews', 'social-proof', 'ratings', 'customers', 'trust', 'professional']
};

export default testimonialsComponent;

// Export types for external use
export type { 
  TestimonialsProps, 
  Testimonial, 
  TestimonialAuthor,
  TestimonialsVariant, 
  TestimonialsStyle, 
  TestimonialsTheme,
  TestimonialsColumns 
} from './types';
export { testimonialsVariants } from './variants';
export { testimonialsTemplate } from './template';