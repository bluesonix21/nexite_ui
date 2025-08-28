/**
 * @fileoverview CTA Banner example configurations
 * Ready-to-use call-to-action banner examples for different use cases
 */

import { CTABannerProps } from './types';

/**
 * SaaS free trial CTA banner
 */
export const saasTrialExample: CTABannerProps = {
  headline: 'Start Your Free 14-Day Trial',
  subheading: 'No Credit Card Required',
  description: 'Join over 50,000 businesses using our platform to streamline operations and boost productivity. Get full access to all features during your trial.',
  layout: 'horizontal',
  style: 'modern',
  size: 'lg',
  primaryButton: {
    text: 'Start Free Trial',
    style: 'primary',
    size: 'lg',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
    </svg>`,
    iconPosition: 'right',
    url: '/signup',
    trackingId: 'saas-trial-signup'
  },
  secondaryButton: {
    text: 'View Pricing',
    style: 'secondary',
    size: 'lg',
    url: '/pricing',
    trackingId: 'saas-pricing-view'
  },
  media: {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    alt: 'SaaS dashboard analytics',
    aspectRatio: '16:9',
    position: 'right'
  },
  socialProof: [
    {
      type: 'users',
      value: 50000,
      label: 'active users',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
      </svg>`
    },
    {
      type: 'rating',
      rating: 4.8,
      maxRating: 5,
      value: '4.8/5',
      label: 'on G2'
    },
    {
      type: 'features',
      features: [
        'No setup fees',
        'Cancel anytime',
        '24/7 support'
      ]
    }
  ],
  animations: {
    enabled: true,
    type: 'fade',
    duration: 600
  },
  maxWidth: 'xl'
};

/**
 * E-commerce product launch CTA
 */
export const ecommerceProductExample: CTABannerProps = {
  headline: 'New Collection Now Available',
  subheading: 'Limited Edition',
  description: 'Discover our latest premium collection featuring sustainable materials and cutting-edge design. Shop now and get free shipping on orders over $100.',
  layout: 'split',
  style: 'bold',
  size: 'lg',
  primaryButton: {
    text: 'Shop Collection',
    style: 'primary',
    size: 'lg',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
    </svg>`,
    iconPosition: 'right',
    url: '/collection/new',
    trackingId: 'product-launch-shop'
  },
  secondaryButton: {
    text: 'View Lookbook',
    style: 'outline',
    size: 'lg',
    url: '/lookbook',
    trackingId: 'product-launch-lookbook'
  },
  media: {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    alt: 'New fashion collection',
    aspectRatio: '4:3',
    position: 'right'
  },
  urgency: {
    type: 'limited-time',
    text: 'Launch Week Special - 25% OFF'
  },
  socialProof: [
    {
      type: 'testimonial',
      testimonial: 'The quality is exceptional and the design is absolutely beautiful. Best purchase I\'ve made this year!',
      author: 'Sarah Johnson',
      authorTitle: 'Verified Customer'
    }
  ],
  background: {
    type: 'gradient',
    value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  maxWidth: '2xl'
};

/**
 * Newsletter signup CTA
 */
export const newsletterSignupExample: CTABannerProps = {
  headline: 'Stay Updated with Industry Insights',
  subheading: 'Weekly Newsletter',
  description: 'Get the latest trends, tips, and expert analysis delivered to your inbox every Tuesday. Join 25,000+ professionals.',
  layout: 'horizontal',
  style: 'minimal',
  size: 'md',
  form: {
    type: 'newsletter',
    fields: [
      {
        name: 'email',
        type: 'email',
        placeholder: 'Enter your email address',
        required: true,
        validation: {
          pattern: '^[^@]+@[^@]+\\.[^@]+$',
          message: 'Please enter a valid email address'
        }
      }
    ],
    submitText: 'Subscribe',
    successMessage: 'Thank you for subscribing!',
    gdprText: 'By subscribing, you agree to our Privacy Policy and consent to receive updates.',
    privacyUrl: '/privacy',
    onSubmit: 'handleNewsletterSignup'
  },
  socialProof: [
    {
      type: 'users',
      value: 25000,
      label: 'subscribers',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>`
    },
    {
      type: 'features',
      features: [
        'Weekly insights',
        'Industry trends',
        'Unsubscribe anytime'
      ]
    }
  ],
  maxWidth: 'lg'
};

/**
 * Event registration CTA
 */
export const eventRegistrationExample: CTABannerProps = {
  headline: 'Join the Future of Technology Summit 2024',
  subheading: 'March 15-17, San Francisco',
  description: 'Connect with industry leaders, discover breakthrough innovations, and shape the future of technology. Early bird tickets now available.',
  layout: 'overlay',
  style: 'gradient',
  size: 'xl',
  primaryButton: {
    text: 'Register Now',
    style: 'primary',
    size: 'xl',
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/>
    </svg>`,
    iconPosition: 'right',
    url: '/event/register',
    trackingId: 'event-registration'
  },
  secondaryButton: {
    text: 'View Agenda',
    style: 'outline',
    size: 'xl',
    url: '/event/agenda',
    trackingId: 'event-agenda'
  },
  media: {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=800&fit=crop',
    alt: 'Technology conference venue',
    position: 'background',
    overlay: {
      type: 'gradient',
      value: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6))',
      opacity: 0.7
    }
  },
  urgency: {
    type: 'countdown',
    endDate: '2024-02-15T23:59:59Z',
    text: 'Early Bird Pricing Ends In:'
  },
  socialProof: [
    {
      type: 'users',
      value: 5000,
      label: 'attendees expected'
    },
    {
      type: 'companies',
      label: 'Sponsored by',
      logos: [
        { src: 'https://via.placeholder.com/120x40/FFFFFF/6B7280?text=TechCorp', alt: 'TechCorp' },
        { src: 'https://via.placeholder.com/120x40/FFFFFF/6B7280?text=InnovateLab', alt: 'InnovateLab' },
        { src: 'https://via.placeholder.com/120x40/FFFFFF/6B7280?text=FutureNet', alt: 'FutureNet' }
      ]
    }
  ],
  textAlign: 'center',
  maxWidth: '2xl'
};

/**
 * App download CTA
 */
export const appDownloadExample: CTABannerProps = {
  headline: 'Get the App That\'s Changing Everything',
  subheading: 'Now Available',
  description: 'Download our award-winning mobile app and experience the future of productivity. Available on iOS and Android.',
  layout: 'horizontal',
  style: 'modern',
  size: 'lg',
  primaryButton: {
    text: 'Download for iOS',
    style: 'primary',
    size: 'lg',
    icon: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>`,
    iconPosition: 'left',
    url: 'https://apps.apple.com',
    newTab: true,
    trackingId: 'app-download-ios'
  },
  secondaryButton: {
    text: 'Download for Android',
    style: 'secondary',
    size: 'lg',
    icon: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1518-.5703.416.416 0 00-.5703.1518l-2.0223 3.503C15.5902 8.2439 13.8533 7.8508 12 7.8508s-3.5902.3931-5.1367 1.0989L4.841 5.4467a.4161.4161 0 00-.5703-.1518.4161.4161 0 00-.1518.5703l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396"/>
    </svg>`,
    iconPosition: 'left',
    url: 'https://play.google.com',
    newTab: true,
    trackingId: 'app-download-android'
  },
  media: {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=800&fit=crop',
    alt: 'Mobile app interface',
    aspectRatio: '3:4',
    position: 'right'
  },
  socialProof: [
    {
      type: 'rating',
      rating: 4.9,
      maxRating: 5,
      value: '4.9',
      label: 'App Store rating'
    },
    {
      type: 'users',
      value: 1000000,
      label: 'downloads',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
      </svg>`
    }
  ],
  maxWidth: 'xl'
};

/**
 * Consultation booking CTA
 */
export const consultationBookingExample: CTABannerProps = {
  headline: 'Get Expert Advice Tailored to Your Business',
  subheading: 'Free 30-Minute Consultation',
  description: 'Schedule a personalized consultation with our experts and discover how we can help you achieve your goals. No obligations, just valuable insights.',
  layout: 'card',
  style: 'filled',
  size: 'lg',
  primaryButton: {
    text: 'Book Free Consultation',
    style: 'primary',
    size: 'lg',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
    </svg>`,
    iconPosition: 'left',
    url: '/consultation/book',
    trackingId: 'consultation-booking'
  },
  socialProof: [
    {
      type: 'testimonial',
      testimonial: 'The consultation was incredibly valuable. Their insights helped us increase revenue by 40% in just 3 months.',
      author: 'Michael Chen',
      authorTitle: 'CEO, GrowthTech',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face'
    },
    {
      type: 'features',
      features: [
        '30-minute session',
        'Expert insights',
        'Actionable recommendations',
        'No cost or commitment'
      ]
    }
  ],
  urgency: {
    type: 'limited-spots',
    currentCount: 3,
    maxCount: 10,
    text: 'Limited slots available this week'
  },
  shadow: 'xl',
  maxWidth: 'lg'
};

/**
 * Course enrollment CTA
 */
export const courseEnrollmentExample: CTABannerProps = {
  headline: 'Master Digital Marketing in 8 Weeks',
  subheading: 'Professional Certificate Program',
  description: 'Learn from industry experts and get hands-on experience with real projects. Join thousands of successful graduates who transformed their careers.',
  layout: 'split',
  style: 'modern',
  size: 'lg',
  primaryButton: {
    text: 'Enroll Now',
    style: 'primary',
    size: 'lg',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
    </svg>`,
    iconPosition: 'right',
    url: '/course/enroll',
    trackingId: 'course-enrollment'
  },
  secondaryButton: {
    text: 'View Curriculum',
    style: 'outline',
    size: 'lg',
    url: '/course/curriculum',
    trackingId: 'course-curriculum'
  },
  media: {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
    alt: 'Online learning environment',
    aspectRatio: '16:9'
  },
  socialProof: [
    {
      type: 'users',
      value: 5000,
      label: 'graduates',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
      </svg>`
    },
    {
      type: 'rating',
      rating: 4.7,
      maxRating: 5,
      value: '4.7/5',
      label: 'student rating'
    },
    {
      type: 'badges',
      badge: {
        text: 'Industry Recognized',
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
        </svg>`,
        color: 'green'
      }
    }
  ],
  urgency: {
    type: 'countdown',
    endDate: '2024-02-01T23:59:59Z',
    text: 'Early Enrollment Discount Ends:'
  },
  maxWidth: '2xl'
};

/**
 * All examples export
 */
export const ctaBannerExamples = {
  saasTrial: saasTrialExample,
  ecommerceProduct: ecommerceProductExample,
  newsletterSignup: newsletterSignupExample,
  eventRegistration: eventRegistrationExample,
  appDownload: appDownloadExample,
  consultationBooking: consultationBookingExample,
  courseEnrollment: courseEnrollmentExample
};