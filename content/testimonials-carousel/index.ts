/**
 * @component Testimonials Carousel
 * @description Customer reviews and testimonials slider
 * @category content
 * @usage testimonials, reviews, carousel, slider, feedback, ratings
 * @style modern, minimal, cards, bubbles, gradient, glassmorphic, neon, elegant
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for carousel
 * @keywords testimonials, reviews, carousel, slider, feedback, customer, ratings
 * @difficulty intermediate
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { testimonialsCarouselTemplate } from './template';
import { TestimonialsCarouselProps } from './types';
import { testimonialsCarouselVariants } from './variants';

export const testimonialsCarouselComponent: NexiteComponent<TestimonialsCarouselProps> = {
  // Basic Information
  id: 'nx-content-testimonials-carousel',
  label: 'Testimonials Carousel',
  category: 'content',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
    <path d="M8 12h.01"/>
    <path d="M12 12h.01"/>
    <path d="M16 12h.01"/>
  </svg>`,
  description: 'Customer reviews and testimonials slider',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A versatile testimonials carousel component for displaying customer reviews, feedback, and social proof. Features multiple layouts including single, multiple cards, centered, stacked, and timeline views. Includes ratings, avatars, autoplay, navigation controls, and various animation styles.',
    keywords: [
      // Primary keywords
      'testimonials', 'reviews', 'carousel', 'slider', 'feedback',
      'customer-reviews', 'user-feedback', 'ratings', 'social-proof',
      
      // Feature keywords
      'testimonial-slider', 'review-carousel', 'customer-testimonials',
      'feedback-slider', 'rating-stars', 'autoplay-carousel', 'quote-slider',
      'client-reviews', 'user-testimonials', 'success-stories', 'case-studies',
      
      // Layout keywords
      'single-testimonial', 'multiple-cards', 'centered-carousel', 'stacked-cards',
      'masonry-testimonials', 'timeline-reviews', 'quote-carousel', 'compact-slider',
      
      // Style keywords
      'modern-testimonials', 'minimal-reviews', 'card-testimonials', 'bubble-quotes',
      'gradient-cards', 'glassmorphic-reviews', 'neon-testimonials', 'elegant-quotes',
      
      // Use case keywords
      'customer-feedback', 'product-reviews', 'service-testimonials', 'team-feedback',
      'client-testimonials', 'user-reviews', 'app-reviews', 'course-testimonials'
    ],
    
    useCases: [
      'testimonials', 'reviews', 'feedback', 'ratings', 'social-proof',
      'customer-reviews', 'client-testimonials', 'product-feedback',
      'service-reviews', 'team-testimonials', 'success-stories'
    ],
    
    styles: [
      'modern', 'minimal', 'cards', 'bubbles', 'gradient',
      'glassmorphic', 'neon', 'elegant'
    ],
    
    variants: [
      'single', 'multiple', 'centered', 'stacked', 'masonry',
      'timeline', 'quotes', 'compact'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'Add testimonials section',
      'Create review carousel',
      'Add customer feedback',
      'Create testimonial slider',
      'Add social proof',
      'Create client reviews',
      'Add user testimonials',
      'Create feedback carousel',
      'Add rating system',
      'Create quote slider',
      'Add success stories',
      'Create case studies'
    ],
    
    industries: [
      'saas', 'e-commerce', 'agency', 'consulting', 'education',
      'healthcare', 'finance', 'startup', 'corporate', 'nonprofit'
    ]
  },

  // Template & Rendering
  template: testimonialsCarouselTemplate,
  
  // Default Props
  defaultProps: {
    testimonials: [
      {
        id: '1',
        content: 'This product has completely transformed our workflow. The intuitive interface and powerful features have saved us countless hours. Highly recommended!',
        author: 'Sarah Johnson',
        role: 'Product Manager',
        company: 'TechCorp Inc.',
        avatar: 'https://i.pravatar.cc/150?img=1',
        rating: 5,
        featured: true,
        verified: true
      },
      {
        id: '2',
        content: 'Outstanding service and support! The team went above and beyond to ensure our success. We couldn\'t be happier with the results.',
        author: 'Michael Chen',
        role: 'CEO',
        company: 'StartupHub',
        avatar: 'https://i.pravatar.cc/150?img=2',
        rating: 5
      },
      {
        id: '3',
        content: 'The best investment we\'ve made this year. ROI was visible within the first month. Game-changing platform!',
        author: 'Emily Davis',
        role: 'Marketing Director',
        company: 'Growth Agency',
        avatar: 'https://i.pravatar.cc/150?img=3',
        rating: 4.5
      }
    ],
    layout: 'single',
    style: 'modern',
    autoplay: true,
    autoplayInterval: 5000,
    pauseOnHover: true,
    loop: true,
    navigation: 'both',
    animation: 'slide',
    showRatings: true,
    showAvatars: true,
    showQuoteMarks: true,
    enableSwipe: true,
    enableKeyboard: true,
    padding: 'lg',
    maxWidth: 'xl',
    cardShadow: 'md'
  },

  // Variants Configuration
  variants: testimonialsCarouselVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: false,
    animations: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: ['testimonials'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'What Our Customers Say',
      subtitle: 'Testimonials',
      description: 'Don\'t just take our word for it. Here\'s what our customers have to say about their experience.',
      testimonials: [
        {
          id: 'demo-1',
          content: 'I\'ve been using this platform for over a year now, and it has exceeded all my expectations. The continuous updates and new features show the team\'s commitment to excellence. The customer support is phenomenal - they respond quickly and always have helpful solutions.',
          author: 'Alexandra Thompson',
          role: 'Head of Operations',
          company: 'Digital Innovations Ltd',
          avatar: 'https://i.pravatar.cc/150?img=5',
          rating: 5,
          featured: true,
          verified: true,
          badge: {
            text: 'TOP RATED'
          },
          source: {
            name: 'Trustpilot',
            icon: '⭐',
            url: 'https://trustpilot.com'
          },
          date: '2 weeks ago'
        },
        {
          id: 'demo-2',
          content: 'As a small business owner, finding the right tools is crucial. This solution not only met our needs but helped us scale beyond what we thought possible. The pricing is fair, the features are robust, and the learning curve was minimal.',
          author: 'James Wilson',
          role: 'Founder & CEO',
          company: 'Wilson Enterprises',
          avatar: 'https://i.pravatar.cc/150?img=8',
          rating: 5,
          verified: true,
          date: '1 month ago'
        },
        {
          id: 'demo-3',
          content: 'The integration capabilities are fantastic! We were able to connect all our existing tools seamlessly. The API documentation is clear and comprehensive, making custom integrations a breeze.',
          author: 'Maria Garcia',
          role: 'Technical Lead',
          company: 'Tech Solutions Pro',
          avatar: 'https://i.pravatar.cc/150?img=9',
          rating: 4.5,
          source: {
            name: 'G2',
            icon: '🏆',
            url: 'https://g2.com'
          },
          date: '3 weeks ago'
        },
        {
          id: 'demo-4',
          content: 'Our team productivity has increased by 40% since implementing this solution. The collaboration features are intuitive and the real-time updates keep everyone on the same page.',
          author: 'David Park',
          role: 'Project Manager',
          company: 'Innovate Corp',
          avatar: 'https://i.pravatar.cc/150?img=12',
          rating: 5,
          featured: true,
          verified: true,
          badge: {
            text: 'VERIFIED BUYER'
          },
          date: '1 week ago'
        },
        {
          id: 'demo-5',
          content: 'Exceptional value for money! We\'ve tried several competitors, but none come close to the feature set and reliability offered here. Highly recommended for any serious business.',
          author: 'Sophie Laurent',
          role: 'Operations Manager',
          company: 'Laurent & Associates',
          avatar: 'https://i.pravatar.cc/150?img=16',
          rating: 5,
          verified: true,
          date: '2 months ago'
        },
        {
          id: 'demo-6',
          content: 'The customer support team deserves special mention. They\'re knowledgeable, patient, and always go the extra mile. It\'s rare to find such dedication in today\'s market.',
          author: 'Robert Chen',
          role: 'IT Director',
          company: 'Global Tech Systems',
          avatar: 'https://i.pravatar.cc/150?img=18',
          rating: 4.5,
          source: {
            name: 'Capterra',
            icon: '✅',
            url: 'https://capterra.com'
          },
          date: '5 days ago'
        }
      ],
      layout: 'multiple',
      style: 'cards',
      autoplay: true,
      autoplayInterval: 6000,
      pauseOnHover: true,
      loop: true,
      itemsPerView: {
        mobile: 1,
        tablet: 2,
        desktop: 3
      },
      spacing: 'normal',
      navigation: 'both',
      arrowPosition: 'outside',
      animation: 'slide',
      animationDuration: 500,
      showRatings: true,
      ratingStyle: 'stars',
      showAvatars: true,
      avatarStyle: 'circle',
      showDates: true,
      dateFormat: 'relative',
      showSource: true,
      showVerifiedBadge: true,
      showQuoteMarks: false,
      enableSwipe: true,
      enableKeyboard: true,
      highlightFeatured: true,
      stats: {
        totalReviews: 2847,
        averageRating: 4.8,
        satisfactionRate: '98%'
      },
      cta: {
        text: 'Join thousands of satisfied customers',
        buttonText: 'Start Your Free Trial',
        buttonUrl: '/signup',
        buttonVariant: 'primary'
      },
      padding: 'xl',
      maxWidth: '2xl',
      cardShadow: 'lg'
    },
    containerClasses: '',
    description: 'Carousel component for displaying customer testimonials with ratings and navigation'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['testimonials', 'reviews', 'carousel', 'slider', 'feedback', 'ratings', 'content']
};

export default testimonialsCarouselComponent;

// Export types for external use
export type { 
  TestimonialsCarouselProps, 
  Testimonial,
  CarouselLayout,
  CarouselStyle,
  NavigationStyle,
  AnimationType
} from './types';
export { testimonialsCarouselVariants } from './variants';
export { testimonialsCarouselTemplate } from './template';