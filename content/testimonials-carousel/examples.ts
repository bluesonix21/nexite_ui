/**
 * @fileoverview Testimonials Carousel example configurations
 * Ready-to-use testimonial carousel examples for different use cases
 */

import { TestimonialsCarouselProps } from './types';

/**
 * SaaS product testimonials
 */
export const saasTestimonialsExample: TestimonialsCarouselProps = {
  title: 'Loved by Teams Worldwide',
  subtitle: 'Customer Success',
  description: 'See how companies are transforming their workflows with our platform',
  testimonials: [
    {
      id: 'saas-1',
      content: 'We\'ve reduced our project delivery time by 50% since adopting this platform. The automation features alone have saved us 20+ hours per week.',
      author: 'Jennifer Martinez',
      role: 'VP of Engineering',
      company: 'TechFlow Solutions',
      avatar: 'https://i.pravatar.cc/150?img=20',
      rating: 5,
      featured: true,
      verified: true,
      badge: {
        text: 'ENTERPRISE',
        color: '#6366f1'
      }
    },
    {
      id: 'saas-2',
      content: 'The best investment in our tech stack this year. ROI was evident within the first quarter. Customer support is world-class.',
      author: 'Ahmed Hassan',
      role: 'CTO',
      company: 'DataDrive Inc',
      avatar: 'https://i.pravatar.cc/150?img=11',
      rating: 5,
      verified: true
    },
    {
      id: 'saas-3',
      content: 'Intuitive interface, powerful features, and seamless integrations. Everything we needed in one platform.',
      author: 'Lisa Wang',
      role: 'Product Director',
      company: 'InnovateTech',
      avatar: 'https://i.pravatar.cc/150?img=23',
      rating: 4.5,
      verified: true
    },
    {
      id: 'saas-4',
      content: 'Our team collaboration has improved dramatically. The real-time features keep everyone aligned and productive.',
      author: 'Marcus Johnson',
      role: 'Team Lead',
      company: 'AgileWorks',
      avatar: 'https://i.pravatar.cc/150?img=15',
      rating: 5
    }
  ],
  layout: 'centered',
  style: 'gradient',
  autoplay: true,
  autoplayInterval: 7000,
  pauseOnHover: true,
  navigation: 'both',
  animation: 'fade',
  showRatings: true,
  showVerifiedBadge: true,
  stats: {
    totalReviews: 1250,
    averageRating: 4.9,
    satisfactionRate: '96%'
  }
};

/**
 * E-commerce customer reviews
 */
export const ecommerceReviewsExample: TestimonialsCarouselProps = {
  title: 'Customer Reviews',
  description: 'Real feedback from verified buyers',
  testimonials: [
    {
      id: 'ecom-1',
      content: 'Excellent quality! The product exceeded my expectations. Fast shipping and great packaging.',
      author: 'Emma Thompson',
      avatar: 'https://i.pravatar.cc/150?img=28',
      rating: 5,
      verified: true,
      date: '3 days ago',
      source: {
        name: 'Verified Purchase',
        icon: '✓'
      }
    },
    {
      id: 'ecom-2',
      content: 'Good value for money. The product works as described. Would recommend to others.',
      author: 'John Davis',
      avatar: 'https://i.pravatar.cc/150?img=33',
      rating: 4,
      verified: true,
      date: '1 week ago',
      source: {
        name: 'Verified Purchase',
        icon: '✓'
      }
    },
    {
      id: 'ecom-3',
      content: 'Amazing customer service! They helped me choose the right product for my needs.',
      author: 'Sofia Rodriguez',
      avatar: 'https://i.pravatar.cc/150?img=35',
      rating: 5,
      verified: true,
      date: '2 weeks ago',
      source: {
        name: 'Verified Purchase',
        icon: '✓'
      }
    }
  ],
  layout: 'multiple',
  style: 'cards',
  itemsPerView: {
    mobile: 1,
    tablet: 2,
    desktop: 3
  },
  showRatings: true,
  showAvatars: true,
  showDates: true,
  showSource: true,
  showVerifiedBadge: true,
  navigation: 'dots',
  animation: 'slide'
};

/**
 * Agency/consultant testimonials
 */
export const agencyTestimonialsExample: TestimonialsCarouselProps = {
  title: 'Client Success Stories',
  subtitle: 'Testimonials',
  testimonials: [
    {
      id: 'agency-1',
      content: 'Working with this agency was a game-changer for our brand. They delivered a complete rebrand that exceeded our expectations and helped us connect with our target audience in meaningful ways.',
      author: 'Catherine Blake',
      role: 'CMO',
      company: 'Fashion Forward Inc',
      avatar: 'https://i.pravatar.cc/150?img=45',
      featured: true
    },
    {
      id: 'agency-2',
      content: 'Professional, creative, and results-driven. They transformed our digital presence and increased our conversion rate by 150%.',
      author: 'Daniel Kim',
      role: 'Founder',
      company: 'StartupX',
      avatar: 'https://i.pravatar.cc/150?img=52'
    },
    {
      id: 'agency-3',
      content: 'The strategic insights and execution were flawless. Our campaign ROI exceeded projections by 200%.',
      author: 'Rachel Green',
      role: 'Marketing Director',
      company: 'Global Brands Co',
      avatar: 'https://i.pravatar.cc/150?img=48'
    }
  ],
  layout: 'quotes',
  style: 'elegant',
  autoplay: true,
  autoplayInterval: 8000,
  navigation: 'arrows',
  animation: 'fade',
  quoteStyle: 'decorative',
  showQuoteMarks: true,
  showAvatars: true,
  avatarStyle: 'circle'
};

/**
 * Course/education testimonials
 */
export const educationTestimonialsExample: TestimonialsCarouselProps = {
  title: 'Student Success Stories',
  subtitle: 'Testimonials',
  description: 'Hear from our graduates about their learning journey',
  testimonials: [
    {
      id: 'edu-1',
      content: 'This course changed my career trajectory. Within 3 months of graduating, I landed my dream job as a senior developer.',
      author: 'Alex Martinez',
      role: 'Course Graduate',
      avatar: 'https://i.pravatar.cc/150?img=60',
      rating: 5,
      badge: {
        text: 'SUCCESS STORY'
      }
    },
    {
      id: 'edu-2',
      content: 'The instructors are industry experts who really care about student success. The hands-on projects prepared me for real-world challenges.',
      author: 'Priya Patel',
      role: 'Alumni 2023',
      avatar: 'https://i.pravatar.cc/150?img=62',
      rating: 5
    },
    {
      id: 'edu-3',
      content: 'Best online learning experience! The community support and mentorship made all the difference.',
      author: 'Tom Wilson',
      role: 'Current Student',
      avatar: 'https://i.pravatar.cc/150?img=65',
      rating: 4.5
    },
    {
      id: 'edu-4',
      content: 'I was able to transition from marketing to data science thanks to this comprehensive program.',
      author: 'Sarah Lee',
      role: 'Career Changer',
      avatar: 'https://i.pravatar.cc/150?img=68',
      rating: 5
    }
  ],
  layout: 'timeline',
  style: 'modern',
  showRatings: true,
  showAvatars: true,
  navigation: 'none',
  cta: {
    text: 'Ready to start your journey?',
    buttonText: 'Enroll Now',
    buttonUrl: '/enroll',
    buttonVariant: 'primary'
  }
};

/**
 * Healthcare/medical testimonials
 */
export const healthcareTestimonialsExample: TestimonialsCarouselProps = {
  title: 'Patient Testimonials',
  subtitle: 'What Our Patients Say',
  testimonials: [
    {
      id: 'health-1',
      content: 'The care and attention I received was exceptional. The staff made me feel comfortable and well-informed throughout my treatment.',
      author: 'M. Johnson',
      rating: 5,
      verified: true,
      date: '1 month ago'
    },
    {
      id: 'health-2',
      content: 'Professional, compassionate, and thorough. I highly recommend this practice to anyone seeking quality healthcare.',
      author: 'R. Smith',
      rating: 5,
      verified: true,
      date: '2 months ago'
    },
    {
      id: 'health-3',
      content: 'The telemedicine option was incredibly convenient. I received excellent care from the comfort of my home.',
      author: 'L. Davis',
      rating: 4.5,
      verified: true,
      date: '3 weeks ago'
    }
  ],
  layout: 'single',
  style: 'minimal',
  autoplay: true,
  autoplayInterval: 6000,
  navigation: 'dots',
  showRatings: true,
  showDates: true,
  showVerifiedBadge: true,
  quoteStyle: 'italic'
};

/**
 * Fitness/wellness testimonials
 */
export const fitnessTestimonialsExample: TestimonialsCarouselProps = {
  title: 'Success Stories',
  subtitle: 'Transformations',
  description: 'Real results from real people',
  testimonials: [
    {
      id: 'fit-1',
      content: 'Lost 30 pounds in 3 months! The personalized workout plans and nutrition guidance made all the difference. I feel stronger and more confident than ever.',
      author: 'Jessica Brown',
      avatar: 'https://i.pravatar.cc/150?img=70',
      badge: {
        text: '30 LBS LOST',
        color: '#10b981'
      }
    },
    {
      id: 'fit-2',
      content: 'As a busy parent, the flexible workout schedules were perfect. I\'ve never felt better!',
      author: 'Mike Thompson',
      avatar: 'https://i.pravatar.cc/150?img=72',
      badge: {
        text: 'TRANSFORMED'
      }
    },
    {
      id: 'fit-3',
      content: 'The community support kept me motivated. Down 2 dress sizes and feeling amazing!',
      author: 'Amanda Chen',
      avatar: 'https://i.pravatar.cc/150?img=75',
      badge: {
        text: '2 SIZES DOWN',
        color: '#8b5cf6'
      }
    }
  ],
  layout: 'stacked',
  style: 'gradient',
  autoplay: true,
  navigation: 'arrows',
  animation: 'scale',
  showAvatars: true,
  highlightFeatured: true
};

/**
 * B2B software testimonials
 */
export const b2bTestimonialsExample: TestimonialsCarouselProps = {
  title: 'Trusted by Industry Leaders',
  testimonials: [
    {
      id: 'b2b-1',
      content: 'This solution has streamlined our operations across 15 global offices. The enterprise features and security compliance were exactly what we needed.',
      author: 'Richard Anderson',
      role: 'Global IT Director',
      company: 'Fortune 500 Corp',
      avatar: 'https://i.pravatar.cc/150?img=80',
      verified: true,
      source: {
        name: 'G2 Enterprise',
        icon: '🏆'
      }
    },
    {
      id: 'b2b-2',
      content: 'Implementation was smooth and the ROI was immediate. Our processing time decreased by 60%.',
      author: 'Linda Foster',
      role: 'COO',
      company: 'LogisticsPro',
      avatar: 'https://i.pravatar.cc/150?img=82',
      verified: true
    },
    {
      id: 'b2b-3',
      content: 'The API integration capabilities allowed us to connect our entire tech stack seamlessly.',
      author: 'Thomas Wright',
      role: 'CTO',
      company: 'TechCorp Global',
      avatar: 'https://i.pravatar.cc/150?img=85',
      verified: true
    }
  ],
  layout: 'single',
  style: 'glassmorphic',
  autoplay: false,
  navigation: 'thumbnails',
  animation: 'slide',
  showAvatars: true,
  showVerifiedBadge: true,
  showSource: true,
  enableKeyboard: true
};

/**
 * Mobile app testimonials
 */
export const mobileAppTestimonialsExample: TestimonialsCarouselProps = {
  title: 'App Store Reviews',
  testimonials: [
    {
      id: 'app-1',
      content: 'Best app I\'ve downloaded this year! Intuitive, fast, and exactly what I needed.',
      author: 'User123',
      rating: 5,
      date: 'Today',
      source: {
        name: 'App Store',
        icon: '🍎'
      }
    },
    {
      id: 'app-2',
      content: 'Love the new features! The developers really listen to user feedback.',
      author: 'TechGuru',
      rating: 5,
      date: 'Yesterday',
      source: {
        name: 'Google Play',
        icon: '▶️'
      }
    },
    {
      id: 'app-3',
      content: 'Seamless experience across all my devices. Highly recommended!',
      author: 'MobileFirst',
      rating: 4.5,
      date: '3 days ago',
      source: {
        name: 'App Store',
        icon: '🍎'
      }
    }
  ],
  layout: 'compact',
  style: 'bubbles',
  itemsPerView: {
    mobile: 1,
    tablet: 2,
    desktop: 3
  },
  autoplay: true,
  autoplayInterval: 4000,
  showRatings: true,
  ratingStyle: 'stars',
  showDates: true,
  showSource: true,
  navigation: 'dots',
  enableSwipe: true
};

/**
 * All examples export
 */
export const testimonialsCarouselExamples = {
  saas: saasTestimonialsExample,
  ecommerce: ecommerceReviewsExample,
  agency: agencyTestimonialsExample,
  education: educationTestimonialsExample,
  healthcare: healthcareTestimonialsExample,
  fitness: fitnessTestimonialsExample,
  b2b: b2bTestimonialsExample,
  mobileApp: mobileAppTestimonialsExample
};