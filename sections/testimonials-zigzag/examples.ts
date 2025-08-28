/**
 * @fileoverview Zigzag Testimonials component usage examples
 */

import { zigzagTestimonialsComponent } from './index';

// Example 1: SaaS Product Testimonials
export const saasTestimonials = zigzagTestimonialsComponent.template({
  title: 'Loved by teams worldwide',
  subtitle: 'See what our customers have to say about transforming their workflow',
  tagline: 'Testimonials',
  variant: 'zigzag',
  cardStyle: 'glassmorphism',
  size: 'lg',
  theme: 'gradient',
  showRatings: true,
  showAvatars: true,
  showCompanyLogos: true,
  showQuoteMarks: true,
  animation: {
    enabled: true,
    type: 'fade',
    stagger: 150,
    hover: true
  },
  background: {
    type: 'dots',
    color: '#6366f1',
    opacity: 0.05
  },
  testimonials: [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'TechCorp',
      quote: 'This platform has completely revolutionized how our team collaborates. The intuitive interface and powerful features have increased our productivity by 40%.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      rating: 5,
      companyLogo: '/logos/techcorp.svg',
      verified: true,
      socialLink: 'https://twitter.com/sarahjohnson',
      socialPlatform: 'twitter',
      date: '2 weeks ago',
      featured: true,
      tags: ['Productivity', 'Collaboration']
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      company: 'StartupHub',
      quote: 'As a fast-growing startup, we needed a solution that could scale with us. This exceeded all our expectations. The API integration is seamless!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      rating: 5,
      companyLogo: '/logos/startuphub.svg',
      verified: true,
      socialLink: 'https://linkedin.com/in/michaelchen',
      socialPlatform: 'linkedin',
      date: '1 month ago',
      tags: ['Scalability', 'Integration']
    },
    {
      name: 'Emma Davis',
      role: 'Design Lead',
      company: 'Creative Agency',
      quote: 'The attention to detail in the UI/UX is exceptional. Our clients love the modern interface, and our team loves how easy it is to customize everything.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      rating: 4.5,
      verified: true,
      date: '3 weeks ago',
      tags: ['Design', 'Customization']
    },
    {
      name: 'James Wilson',
      role: 'CEO',
      company: 'Enterprise Solutions',
      quote: 'We\'ve tried numerous platforms, but none come close to this level of reliability and performance. It\'s been a game-changer for our enterprise clients.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      rating: 5,
      companyLogo: '/logos/enterprise.svg',
      verified: true,
      socialLink: 'https://linkedin.com/in/jameswilson',
      socialPlatform: 'linkedin',
      date: '1 week ago',
      featured: true,
      tags: ['Enterprise', 'Performance']
    },
    {
      name: 'Lisa Anderson',
      role: 'Marketing Director',
      company: 'Growth Co',
      quote: 'The analytics and insights provided have helped us make data-driven decisions that increased our conversion rate by 60%. Absolutely incredible!',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      rating: 5,
      verified: true,
      socialLink: 'https://twitter.com/lisaanderson',
      socialPlatform: 'twitter',
      date: '2 months ago',
      tags: ['Analytics', 'Conversion']
    },
    {
      name: 'David Kim',
      role: 'Developer',
      company: 'DevStudio',
      quote: 'The developer experience is outstanding. Great documentation, excellent API design, and the support team is always helpful. Highly recommended!',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
      rating: 4.5,
      socialLink: 'https://github.com/davidkim',
      socialPlatform: 'github',
      date: '3 days ago',
      tags: ['Developer Experience', 'Support']
    }
  ]
});

// Example 2: Alternating Corporate Testimonials
export const corporateTestimonials = zigzagTestimonialsComponent.template({
  title: 'Trusted by Industry Leaders',
  subtitle: 'Fortune 500 companies rely on our solutions',
  variant: 'alternating',
  cardStyle: 'bordered',
  size: 'md',
  theme: 'light',
  showAvatars: true,
  showCompanyLogos: true,
  testimonials: [
    {
      name: 'Robert Thompson',
      role: 'VP of Operations',
      company: 'Global Finance Corp',
      quote: 'Implementing this solution across our organization has streamlined our operations and reduced costs by 30%. The ROI has been exceptional.',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
      companyLogo: '/logos/finance.svg',
      verified: true
    },
    {
      name: 'Maria Garcia',
      role: 'Chief Innovation Officer',
      company: 'Tech Innovations Inc',
      quote: 'This platform has enabled us to innovate faster and bring products to market 50% quicker. It\'s become an essential part of our tech stack.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
      companyLogo: '/logos/tech.svg',
      verified: true
    },
    {
      name: 'Alexander Brown',
      role: 'Director of IT',
      company: 'Healthcare Systems',
      quote: 'Security and compliance are critical for us. This solution exceeds all our requirements and has passed every audit with flying colors.',
      avatar: 'https://images.unsplash.com/photo-1582896911227-35e204ad6b34?w=150',
      companyLogo: '/logos/healthcare.svg',
      verified: true
    }
  ]
});

// Example 3: Diagonal Creative Testimonials
export const creativeTestimonials = zigzagTestimonialsComponent.template({
  title: '✨ Creative Minds Love Us',
  variant: 'diagonal',
  cardStyle: 'gradient',
  size: 'sm',
  theme: 'cosmic',
  showRatings: true,
  showQuoteMarks: false,
  animation: {
    enabled: true,
    type: 'scale',
    stagger: 100
  },
  testimonials: [
    {
      name: 'Alex Rivera',
      role: 'Creative Director',
      quote: 'Pure magic! This tool unleashes creativity like nothing else.',
      avatar: 'https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?w=150',
      rating: 5,
      accentColor: '#f59e0b'
    },
    {
      name: 'Jordan Lee',
      role: 'UX Designer',
      quote: 'The perfect blend of functionality and aesthetics. Love it!',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
      rating: 5,
      accentColor: '#8b5cf6'
    },
    {
      name: 'Casey Morgan',
      role: 'Art Director',
      quote: 'Revolutionary! Changed how we approach digital design.',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150',
      rating: 4.5,
      accentColor: '#ec4899'
    },
    {
      name: 'Sam Taylor',
      role: 'Motion Designer',
      quote: 'Smooth, intuitive, and incredibly powerful. A designer\'s dream!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      rating: 5,
      accentColor: '#10b981'
    },
    {
      name: 'Riley Quinn',
      role: 'Brand Strategist',
      quote: 'This tool has elevated our brand presence significantly.',
      avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150',
      rating: 5,
      accentColor: '#3b82f6'
    },
    {
      name: 'Morgan Blake',
      role: 'Illustrator',
      quote: 'Inspiring and efficient. My go-to tool for every project!',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
      rating: 4.5,
      accentColor: '#f97316'
    }
  ]
});

// Example 4: Floating Minimal Testimonials
export const minimalTestimonials = zigzagTestimonialsComponent.template({
  variant: 'floating',
  cardStyle: 'minimal',
  size: 'md',
  theme: 'auto',
  showAvatars: true,
  showQuoteMarks: false,
  background: {
    type: 'mesh',
    opacity: 0.03
  },
  testimonials: [
    {
      name: 'Chris Palmer',
      quote: 'Simple. Elegant. Powerful. Everything we needed.',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150'
    },
    {
      name: 'Pat Robinson',
      quote: 'Transformed our workflow completely. Couldn\'t be happier.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
    },
    {
      name: 'Drew Casey',
      quote: 'The best investment we\'ve made this year.',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150'
    }
  ]
});

// Example 5: Cascade Style with Tags
export const cascadeTestimonials = zigzagTestimonialsComponent.template({
  title: 'Success Stories',
  subtitle: 'Real results from real customers',
  variant: 'cascade',
  cardStyle: 'neumorphic',
  size: 'lg',
  theme: 'light',
  showRatings: true,
  showDates: true,
  animation: {
    enabled: true,
    type: 'slide',
    stagger: 200,
    hover: true
  },
  testimonials: [
    {
      name: 'Nicole Brown',
      role: 'Startup Founder',
      quote: 'This platform gave us the competitive edge we needed. Our productivity skyrocketed, and we launched 3 months ahead of schedule!',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
      rating: 5,
      date: 'Yesterday',
      tags: ['Startup', 'Speed', 'Launch'],
      featured: true
    },
    {
      name: 'Tom Mitchell',
      role: 'Project Manager',
      quote: 'Managing complex projects has never been easier. The collaboration features are top-notch.',
      avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=150',
      rating: 4.5,
      date: '5 days ago',
      tags: ['Project Management', 'Collaboration']
    },
    {
      name: 'Rachel Green',
      role: 'Data Scientist',
      quote: 'The analytics capabilities are impressive. We\'ve uncovered insights that were previously hidden.',
      avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150',
      rating: 5,
      date: '1 week ago',
      tags: ['Analytics', 'Data', 'Insights']
    },
    {
      name: 'Kevin Hart',
      role: 'Sales Director',
      quote: 'Our sales team loves it! Conversion rates are up 45% since implementation.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      rating: 5,
      date: '2 weeks ago',
      tags: ['Sales', 'Conversion', 'Growth']
    },
    {
      name: 'Amanda White',
      role: 'HR Manager',
      quote: 'Streamlined our entire HR process. Onboarding time reduced by 60%.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      rating: 4.5,
      date: '3 weeks ago',
      tags: ['HR', 'Efficiency', 'Onboarding']
    }
  ]
});

// AI Usage Examples
export const aiExamples = {
  'I need zigzag testimonials': saasTestimonials,
  'Create corporate testimonials': corporateTestimonials,
  'Add creative testimonials': creativeTestimonials,
  'Make minimal testimonials': minimalTestimonials,
  'Build cascade testimonials': cascadeTestimonials
};