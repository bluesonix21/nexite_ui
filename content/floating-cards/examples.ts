/**
 * @fileoverview Floating Cards example configurations
 * Ready-to-use examples for different use cases
 */

import { FloatingCardsProps } from './types';

/**
 * Portfolio showcase with 3D effects
 */
export const portfolioShowcaseExample: FloatingCardsProps = {
  cards: [
    {
      id: 'project-1',
      title: 'E-Commerce Platform',
      description: 'Full-stack marketplace with real-time inventory management',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
      tags: ['React', 'Node.js', 'MongoDB'],
      stats: [
        { label: 'Users', value: '50K+' },
        { label: 'Sales', value: '$2M+' }
      ],
      badge: {
        text: 'Featured',
        variant: 'primary'
      },
      cta: {
        text: 'View Project',
        href: '#',
        variant: 'primary'
      },
      featured: true
    },
    {
      id: 'project-2',
      title: 'Mobile Banking App',
      description: 'Secure financial management on the go',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400',
      tags: ['Flutter', 'Firebase', 'Stripe'],
      stats: [
        { label: 'Downloads', value: '100K+' },
        { label: 'Rating', value: '4.9★' }
      ],
      cta: {
        text: 'Learn More',
        href: '#',
        variant: 'outline'
      }
    },
    {
      id: 'project-3',
      title: 'AI Content Generator',
      description: 'Machine learning powered content creation tool',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400',
      tags: ['Python', 'TensorFlow', 'GPT-4'],
      stats: [
        { label: 'Articles', value: '1M+' },
        { label: 'Languages', value: '25' }
      ],
      badge: {
        text: 'New',
        variant: 'success'
      },
      cta: {
        text: 'Try Demo',
        href: '#',
        variant: 'primary'
      }
    },
    {
      id: 'project-4',
      title: 'SaaS Dashboard',
      description: 'Analytics and monitoring platform for businesses',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
      tags: ['Vue.js', 'D3.js', 'PostgreSQL'],
      stats: [
        { label: 'Companies', value: '500+' },
        { label: 'Data Points', value: '10B+' }
      ],
      cta: {
        text: 'Explore',
        href: '#',
        variant: 'secondary'
      }
    },
    {
      id: 'project-5',
      title: 'Video Streaming Platform',
      description: 'High-performance live streaming solution',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400',
      tags: ['WebRTC', 'AWS', 'React Native'],
      stats: [
        { label: 'Streams', value: '10K+' },
        { label: 'Viewers', value: '1M+' }
      ],
      cta: {
        text: 'Watch Demo',
        href: '#',
        variant: 'primary'
      }
    },
    {
      id: 'project-6',
      title: 'IoT Smart Home',
      description: 'Connected home automation system',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
      tags: ['Arduino', 'MQTT', 'React'],
      stats: [
        { label: 'Devices', value: '50+' },
        { label: 'Homes', value: '1K+' }
      ],
      badge: {
        text: 'Award Winner',
        variant: 'warning'
      },
      cta: {
        text: 'Get Started',
        href: '#',
        variant: 'primary'
      }
    }
  ],
  variant: 'grid',
  style: 'modern',
  hoverEffect: 'tilt',
  animation: 'float',
  perspective: true,
  mouseTracking: true,
  shadows: true,
  shadowIntensity: 'heavy',
  columns: 3,
  gap: 'relaxed',
  cardSize: 'lg',
  title: 'Featured Projects',
  subtitle: 'Portfolio',
  description: 'Explore our latest work and innovative solutions',
  filters: {
    enabled: true,
    categories: ['Web', 'Mobile', 'AI', 'IoT'],
    activeCategory: undefined
  }
};

/**
 * Team members showcase
 */
export const teamMembersExample: FloatingCardsProps = {
  cards: [
    {
      id: 'member-1',
      title: 'Sarah Johnson',
      description: 'Leading our product vision and strategy with 10+ years of experience',
      image: 'https://i.pravatar.cc/400?u=sarah',
      author: {
        name: 'Sarah Johnson',
        avatar: 'https://i.pravatar.cc/150?u=sarah',
        role: 'CEO & Founder'
      },
      stats: [
        { label: 'Projects', value: '200+' },
        { label: 'Years', value: '10+' }
      ],
      tags: ['Leadership', 'Strategy', 'Innovation'],
      cta: {
        text: 'Connect',
        href: '#',
        variant: 'primary'
      },
      featured: true
    },
    {
      id: 'member-2',
      title: 'Michael Chen',
      description: 'Technical architect driving our engineering excellence',
      image: 'https://i.pravatar.cc/400?u=michael',
      author: {
        name: 'Michael Chen',
        avatar: 'https://i.pravatar.cc/150?u=michael',
        role: 'CTO'
      },
      stats: [
        { label: 'Code', value: '1M+ lines' },
        { label: 'Stack', value: '20+ tech' }
      ],
      tags: ['Engineering', 'Architecture', 'DevOps'],
      cta: {
        text: 'GitHub',
        href: '#',
        variant: 'outline'
      }
    },
    {
      id: 'member-3',
      title: 'Emily Rodriguez',
      description: 'Creating beautiful experiences that users love',
      image: 'https://i.pravatar.cc/400?u=emily',
      author: {
        name: 'Emily Rodriguez',
        avatar: 'https://i.pravatar.cc/150?u=emily',
        role: 'Head of Design'
      },
      stats: [
        { label: 'Designs', value: '500+' },
        { label: 'Awards', value: '15' }
      ],
      tags: ['UX/UI', 'Branding', 'Research'],
      cta: {
        text: 'Portfolio',
        href: '#',
        variant: 'primary'
      }
    },
    {
      id: 'member-4',
      title: 'David Kim',
      description: 'Building scalable infrastructure for global operations',
      image: 'https://i.pravatar.cc/400?u=david',
      author: {
        name: 'David Kim',
        avatar: 'https://i.pravatar.cc/150?u=david',
        role: 'DevOps Lead'
      },
      stats: [
        { label: 'Uptime', value: '99.99%' },
        { label: 'Servers', value: '500+' }
      ],
      tags: ['Cloud', 'Kubernetes', 'Security'],
      cta: {
        text: 'LinkedIn',
        href: '#',
        variant: 'secondary'
      }
    },
    {
      id: 'member-5',
      title: 'Lisa Thompson',
      description: 'Driving growth through data-driven marketing strategies',
      image: 'https://i.pravatar.cc/400?u=lisa',
      author: {
        name: 'Lisa Thompson',
        avatar: 'https://i.pravatar.cc/150?u=lisa',
        role: 'Marketing Director'
      },
      stats: [
        { label: 'Campaigns', value: '100+' },
        { label: 'ROI', value: '300%' }
      ],
      tags: ['Marketing', 'Growth', 'Analytics'],
      cta: {
        text: 'Twitter',
        href: '#',
        variant: 'outline'
      }
    },
    {
      id: 'member-6',
      title: 'James Wilson',
      description: 'Ensuring product quality through rigorous testing',
      image: 'https://i.pravatar.cc/400?u=james',
      author: {
        name: 'James Wilson',
        avatar: 'https://i.pravatar.cc/150?u=james',
        role: 'QA Manager'
      },
      stats: [
        { label: 'Tests', value: '10K+' },
        { label: 'Coverage', value: '95%' }
      ],
      tags: ['Testing', 'Automation', 'Quality'],
      cta: {
        text: 'Email',
        href: '#',
        variant: 'primary'
      }
    }
  ],
  variant: 'grid',
  style: 'glassmorphic',
  hoverEffect: 'lift',
  animation: 'bounce',
  shadows: true,
  shadowIntensity: 'medium',
  glow: true,
  glowColor: 'from-blue-400 to-purple-400',
  columns: 3,
  gap: 'normal',
  cardSize: 'md',
  title: 'Meet Our Team',
  subtitle: 'The People Behind the Magic',
  description: 'Talented individuals working together to create amazing products'
};

/**
 * Product features showcase
 */
export const productFeaturesExample: FloatingCardsProps = {
  cards: [
    {
      id: 'feature-1',
      title: 'Lightning Fast',
      description: 'Optimized performance with sub-second load times',
      icon: 'lightning',
      iconColor: 'text-yellow-500',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #FDE68A 0%, #FCA5A5 100%)'
      },
      stats: [
        { label: 'Speed', value: '0.3s' },
        { label: 'Score', value: '100/100' }
      ],
      featured: true
    },
    {
      id: 'feature-2',
      title: 'Secure by Default',
      description: 'Enterprise-grade security with end-to-end encryption',
      icon: 'shield',
      iconColor: 'text-green-500',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #84CC16 0%, #22D3EE 100%)'
      },
      stats: [
        { label: 'Encryption', value: 'AES-256' },
        { label: 'Compliance', value: 'SOC2' }
      ]
    },
    {
      id: 'feature-3',
      title: 'AI-Powered',
      description: 'Smart automation that learns from your workflow',
      icon: 'star',
      iconColor: 'text-purple-500',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #A78BFA 0%, #EC4899 100%)'
      },
      stats: [
        { label: 'Accuracy', value: '99.9%' },
        { label: 'Models', value: 'GPT-4' }
      ]
    },
    {
      id: 'feature-4',
      title: 'Global Scale',
      description: 'Distributed infrastructure across 30+ regions',
      icon: 'globe',
      iconColor: 'text-blue-500',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #60A5FA 0%, #A855F7 100%)'
      },
      stats: [
        { label: 'Regions', value: '30+' },
        { label: 'Uptime', value: '99.99%' }
      ]
    },
    {
      id: 'feature-5',
      title: 'Real-time Sync',
      description: 'Instant synchronization across all devices',
      icon: 'refresh',
      iconColor: 'text-indigo-500',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #818CF8 0%, #F472B6 100%)'
      },
      stats: [
        { label: 'Latency', value: '<50ms' },
        { label: 'Devices', value: 'Unlimited' }
      ]
    },
    {
      id: 'feature-6',
      title: 'Analytics Dashboard',
      description: 'Comprehensive insights with predictive analytics',
      icon: 'chart',
      iconColor: 'text-orange-500',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #FB923C 0%, #F43F5E 100%)'
      },
      stats: [
        { label: 'Metrics', value: '100+' },
        { label: 'Reports', value: 'Custom' }
      ]
    }
  ],
  variant: 'scattered',
  style: 'gradient',
  hoverEffect: 'rotate',
  animation: 'wave',
  perspective: true,
  mouseTracking: true,
  shadows: true,
  shadowIntensity: 'heavy',
  cardSize: 'md',
  title: 'Powerful Features',
  subtitle: 'Everything You Need',
  description: 'Built with cutting-edge technology to deliver exceptional performance',
  particles: {
    enabled: true,
    type: 'dots',
    color: 'rgba(147, 51, 234, 0.2)',
    density: 'low'
  }
};

/**
 * Pricing cards with 3D flip effect
 */
export const pricingCardsExample: FloatingCardsProps = {
  cards: [
    {
      id: 'pricing-1',
      title: 'Starter',
      description: 'Perfect for individuals and small projects',
      icon: 'rocket',
      iconColor: 'text-gray-500',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #E5E7EB 0%, #9CA3AF 100%)'
      },
      stats: [
        { label: 'Price', value: '$9/mo' },
        { label: 'Users', value: '1' },
        { label: 'Storage', value: '10GB' }
      ],
      tags: ['Basic Support', 'Core Features'],
      cta: {
        text: 'Get Started',
        href: '#',
        variant: 'outline'
      }
    },
    {
      id: 'pricing-2',
      title: 'Professional',
      description: 'Ideal for growing teams and businesses',
      icon: 'star',
      iconColor: 'text-blue-500',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)'
      },
      stats: [
        { label: 'Price', value: '$29/mo' },
        { label: 'Users', value: '10' },
        { label: 'Storage', value: '100GB' }
      ],
      tags: ['Priority Support', 'Advanced Features', 'API Access'],
      badge: {
        text: 'Most Popular',
        variant: 'primary'
      },
      cta: {
        text: 'Start Free Trial',
        href: '#',
        variant: 'primary'
      },
      featured: true
    },
    {
      id: 'pricing-3',
      title: 'Enterprise',
      description: 'Custom solutions for large organizations',
      icon: 'heart',
      iconColor: 'text-purple-500',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #7C3AED 0%, #DB2777 100%)'
      },
      stats: [
        { label: 'Price', value: 'Custom' },
        { label: 'Users', value: 'Unlimited' },
        { label: 'Storage', value: 'Unlimited' }
      ],
      tags: ['24/7 Support', 'Custom Features', 'SLA', 'Training'],
      cta: {
        text: 'Contact Sales',
        href: '#',
        variant: 'primary'
      }
    }
  ],
  variant: 'standard',
  style: 'modern',
  hoverEffect: 'flip',
  animation: 'pulse',
  perspective: true,
  shadows: true,
  shadowIntensity: 'heavy',
  glow: true,
  glowColor: 'from-blue-400 to-purple-400',
  columns: 3,
  gap: 'relaxed',
  cardSize: 'lg',
  title: 'Choose Your Plan',
  subtitle: 'Pricing',
  description: 'Flexible pricing options to suit your needs'
};

/**
 * Service cards with neon style
 */
export const servicesNeonExample: FloatingCardsProps = {
  cards: [
    {
      id: 'service-1',
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks',
      icon: 'code',
      tags: ['Frontend', 'Backend', 'Full-stack'],
      cta: {
        text: 'Learn More',
        href: '#',
        variant: 'primary'
      }
    },
    {
      id: 'service-2',
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile solutions',
      icon: 'smartphone',
      tags: ['iOS', 'Android', 'React Native'],
      cta: {
        text: 'Explore',
        href: '#',
        variant: 'primary'
      }
    },
    {
      id: 'service-3',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and DevOps',
      icon: 'cloud',
      tags: ['AWS', 'Azure', 'GCP'],
      cta: {
        text: 'Get Started',
        href: '#',
        variant: 'primary'
      }
    },
    {
      id: 'service-4',
      title: 'AI & Machine Learning',
      description: 'Intelligent solutions powered by AI',
      icon: 'brain',
      tags: ['NLP', 'Computer Vision', 'Predictive'],
      cta: {
        text: 'Discover',
        href: '#',
        variant: 'primary'
      }
    },
    {
      id: 'service-5',
      title: 'Blockchain',
      description: 'Decentralized applications and smart contracts',
      icon: 'link',
      tags: ['Ethereum', 'Solidity', 'Web3'],
      cta: {
        text: 'Learn More',
        href: '#',
        variant: 'primary'
      }
    },
    {
      id: 'service-6',
      title: 'Cybersecurity',
      description: 'Protect your digital assets and data',
      icon: 'shield',
      tags: ['Audit', 'Penetration Testing', 'Compliance'],
      cta: {
        text: 'Secure Now',
        href: '#',
        variant: 'primary'
      }
    }
  ],
  variant: 'helix',
  style: 'neon',
  hoverEffect: 'glitch',
  animation: 'orbit',
  perspective: true,
  autoRotate: true,
  rotationSpeed: 'slow',
  shadows: false,
  glow: true,
  glowColor: 'from-cyan-400 to-purple-400',
  cardSize: 'md',
  title: 'Our Services',
  background: {
    type: 'color',
    value: '#000000'
  },
  particles: {
    enabled: true,
    type: 'lines',
    color: 'rgba(0, 255, 255, 0.3)',
    density: 'high'
  }
};

/**
 * Testimonial cards carousel
 */
export const testimonialsCarouselExample: FloatingCardsProps = {
  cards: [
    {
      id: 'testimonial-1',
      title: 'Amazing Experience',
      description: '"The best service I\'ve ever used. Highly recommend to everyone!"',
      author: {
        name: 'Alex Johnson',
        avatar: 'https://i.pravatar.cc/150?u=alex',
        role: 'CEO at TechCorp'
      },
      stats: [
        { label: 'Rating', value: '5★' }
      ],
      featured: true
    },
    {
      id: 'testimonial-2',
      title: 'Exceptional Quality',
      description: '"Exceeded all our expectations. The team is professional and responsive."',
      author: {
        name: 'Maria Garcia',
        avatar: 'https://i.pravatar.cc/150?u=maria',
        role: 'Designer at Creative Studio'
      },
      stats: [
        { label: 'Rating', value: '5★' }
      ]
    },
    {
      id: 'testimonial-3',
      title: 'Game Changer',
      description: '"This solution transformed our business. Can\'t imagine working without it."',
      author: {
        name: 'John Smith',
        avatar: 'https://i.pravatar.cc/150?u=john',
        role: 'CTO at StartupX'
      },
      stats: [
        { label: 'Rating', value: '5★' }
      ]
    },
    {
      id: 'testimonial-4',
      title: 'Incredible Support',
      description: '"The support team is always there when you need them. Fantastic!"',
      author: {
        name: 'Emma Wilson',
        avatar: 'https://i.pravatar.cc/150?u=emma',
        role: 'Product Manager'
      },
      stats: [
        { label: 'Rating', value: '5★' }
      ]
    },
    {
      id: 'testimonial-5',
      title: 'Worth Every Penny',
      description: '"Great value for money. The ROI has been phenomenal."',
      author: {
        name: 'Robert Chen',
        avatar: 'https://i.pravatar.cc/150?u=robert',
        role: 'CFO at Finance Plus'
      },
      stats: [
        { label: 'Rating', value: '5★' }
      ]
    }
  ],
  variant: 'carousel',
  style: 'elegant',
  hoverEffect: 'zoom',
  animation: 'none',
  shadows: true,
  shadowIntensity: 'light',
  cardSize: 'lg',
  gap: 'normal',
  title: 'What Our Clients Say',
  subtitle: 'Testimonials',
  description: 'Real feedback from real customers'
};

/**
 * All examples export
 */
export const floatingCardsExamples = {
  portfolioShowcase: portfolioShowcaseExample,
  teamMembers: teamMembersExample,
  productFeatures: productFeaturesExample,
  pricingCards: pricingCardsExample,
  servicesNeon: servicesNeonExample,
  testimonialsCarousel: testimonialsCarouselExample
};