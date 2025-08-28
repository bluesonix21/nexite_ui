/**
 * @fileoverview Interactive Feature Cards component usage examples
 */

import { featureCardsComponent } from './index';

// Example 1: SaaS Product Features
export const saasFeatures = featureCardsComponent.template({
  title: 'Powerful Features',
  subtitle: 'Everything you need to grow your business',
  tagline: 'Features',
  layout: {
    type: 'grid',
    columns: { mobile: 1, tablet: 2, desktop: 3 },
    gap: 'lg'
  },
  cardStyle: {
    variant: 'gradient',
    radius: 'xl',
    shadow: 'colored',
    hoverEffect: 'tilt',
    iconStyle: 'gradient',
    iconPosition: 'top',
    iconSize: 'xl'
  },
  animation: {
    enabled: true,
    type: 'scale',
    stagger: 100,
    hover: true,
    iconAnimation: 'float',
    enable3D: true
  },
  interaction: {
    clickable: true,
    hoverPreview: true,
    tooltips: true
  },
  theme: 'gradient',
  background: {
    type: 'pattern',
    pattern: 'dots',
    opacity: 0.1
  },
  cards: [
    {
      id: '1',
      title: 'AI-Powered Analytics',
      description: 'Get deep insights with our advanced AI algorithms that analyze your data in real-time.',
      icon: '🤖',
      badge: 'NEW',
      badgeStyle: 'new',
      featured: true,
      gradient: ['#667eea', '#764ba2'],
      features: [
        'Real-time data processing',
        'Predictive analytics',
        'Custom dashboards',
        'Automated reports'
      ],
      stats: [
        { label: 'Accuracy', value: '99.9%', trend: 'up' },
        { label: 'Speed', value: '10ms', trend: 'up' }
      ],
      cta: {
        text: 'Learn More',
        url: '#',
        style: 'primary'
      }
    },
    {
      id: '2',
      title: 'Team Collaboration',
      description: 'Work together seamlessly with built-in collaboration tools and real-time updates.',
      icon: '👥',
      gradient: ['#f093fb', '#f5576c'],
      features: [
        'Real-time editing',
        'Comments & mentions',
        'Version control',
        'Team workspaces'
      ],
      cta: {
        text: 'Try It Free',
        url: '#',
        style: 'gradient'
      }
    },
    {
      id: '3',
      title: 'Advanced Security',
      description: 'Enterprise-grade security to keep your data safe and compliant.',
      icon: '🔒',
      gradient: ['#4facfe', '#00f2fe'],
      features: [
        'End-to-end encryption',
        'SOC 2 compliance',
        'GDPR ready',
        '2FA authentication'
      ],
      tags: ['Security', 'Compliance'],
      cta: {
        text: 'Security Details',
        url: '#',
        style: 'outline'
      }
    },
    {
      id: '4',
      title: 'Automation Hub',
      description: 'Automate repetitive tasks and workflows to save time and reduce errors.',
      icon: '⚡',
      badge: 'BETA',
      badgeStyle: 'beta',
      gradient: ['#43e97b', '#38f9d7'],
      features: [
        'Visual workflow builder',
        'API integrations',
        'Custom triggers',
        'Scheduled tasks'
      ],
      cta: {
        text: 'Join Beta',
        url: '#',
        style: 'primary'
      }
    },
    {
      id: '5',
      title: 'Custom Integrations',
      description: 'Connect with 1000+ apps and services through our integration marketplace.',
      icon: '🔗',
      gradient: ['#fa709a', '#fee140'],
      features: [
        'REST API',
        'Webhooks',
        'Zapier integration',
        'Custom connectors'
      ],
      learnMore: {
        text: 'View Integrations',
        url: '#'
      }
    },
    {
      id: '6',
      title: '24/7 Support',
      description: 'Get help whenever you need it with our dedicated support team.',
      icon: '💬',
      gradient: ['#30cfd0', '#330867'],
      features: [
        'Live chat',
        'Email support',
        'Knowledge base',
        'Video tutorials'
      ],
      stats: [
        { label: 'Response Time', value: '<2min', trend: 'neutral' },
        { label: 'Satisfaction', value: '98%', trend: 'up' }
      ],
      cta: {
        text: 'Get Support',
        url: '#',
        style: 'secondary'
      }
    }
  ]
});

// Example 2: 3D Interactive Cards
export const interactive3DCards = featureCardsComponent.template({
  title: '✨ Interactive Experience',
  subtitle: 'Hover and interact with our 3D cards',
  layout: {
    type: 'grid',
    columns: { mobile: 1, tablet: 2, desktop: 4 },
    gap: 'xl'
  },
  cardStyle: {
    variant: '3d',
    radius: 'xl',
    shadow: 'xl',
    hoverEffect: 'tilt',
    depth: 'deep',
    iconStyle: '3d',
    iconPosition: 'center',
    iconSize: 'xxl'
  },
  animation: {
    enabled: true,
    type: '3d',
    stagger: 150,
    hover: true,
    enable3D: true,
    iconAnimation: 'spin'
  },
  theme: 'neon',
  background: {
    type: 'animated',
    pattern: 'mesh',
    opacity: 0.3,
    animated: true
  },
  cards: [
    {
      id: '1',
      title: 'Rocket Launch',
      description: 'Blast off to success',
      icon: '🚀',
      gradient: ['#00ffff', '#ff00ff'],
      tilt: {
        enabled: true,
        maxTilt: 30,
        scale: 1.1,
        glare: true,
        maxGlare: 0.5
      }
    },
    {
      id: '2',
      title: 'Star Power',
      description: 'Shine bright like a star',
      icon: '⭐',
      gradient: ['#ffff00', '#ff00ff'],
      tilt: {
        enabled: true,
        maxTilt: 30,
        scale: 1.1,
        glare: true
      }
    },
    {
      id: '3',
      title: 'Lightning Fast',
      description: 'Speed of light performance',
      icon: '⚡',
      gradient: ['#00ff00', '#00ffff'],
      tilt: {
        enabled: true,
        maxTilt: 30,
        scale: 1.1,
        glare: true
      }
    },
    {
      id: '4',
      title: 'Diamond Quality',
      description: 'Premium excellence',
      icon: '💎',
      gradient: ['#ff00ff', '#00ffff'],
      tilt: {
        enabled: true,
        maxTilt: 30,
        scale: 1.1,
        glare: true
      }
    }
  ]
});

// Example 3: Glassmorphism Features
export const glassmorphismFeatures = featureCardsComponent.template({
  title: 'Modern Glass Design',
  subtitle: 'Beautiful glassmorphism effect cards',
  layout: {
    type: 'masonry',
    columns: { mobile: 1, tablet: 2, desktop: 3 },
    gap: 'lg',
    stagger: true
  },
  cardStyle: {
    variant: 'glass',
    radius: 'xl',
    shadow: 'xl',
    border: 'gradient',
    hoverEffect: 'lift',
    glassIntensity: 'strong',
    iconPosition: 'top',
    iconSize: 'lg'
  },
  animation: {
    enabled: true,
    type: 'fade',
    stagger: 100,
    hover: true,
    iconAnimation: 'pulse',
    parallax: true
  },
  theme: 'glass',
  background: {
    type: 'gradient',
    colors: ['#667eea', '#764ba2', '#f093fb'],
    opacity: 0.5,
    blur: true
  },
  cards: [
    {
      id: '1',
      title: 'Cloud Storage',
      description: 'Unlimited cloud storage with automatic backups and version control.',
      icon: '☁️',
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400',
      features: ['Unlimited storage', 'Auto backup', 'Version history']
    },
    {
      id: '2',
      title: 'Smart Editor',
      description: 'AI-powered editor with real-time suggestions.',
      icon: '✏️',
      features: ['AI suggestions', 'Grammar check', 'Style guide']
    },
    {
      id: '3',
      title: 'Analytics Dashboard',
      description: 'Comprehensive analytics with beautiful visualizations.',
      icon: '📊',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
      features: ['Real-time data', 'Custom reports', 'Export to PDF']
    },
    {
      id: '4',
      title: 'Team Management',
      description: 'Manage your team with powerful collaboration tools.',
      icon: '👥',
      features: ['Role management', 'Activity tracking', 'Team chat']
    },
    {
      id: '5',
      title: 'Mobile App',
      description: 'Access everything on the go with our mobile app.',
      icon: '📱',
      badge: 'Coming Soon',
      comingSoon: true
    }
  ]
});

// Example 4: Bento Grid Layout
export const bentoGrid = featureCardsComponent.template({
  title: 'Bento Box Features',
  subtitle: 'A creative grid layout inspired by Japanese bento boxes',
  layout: {
    type: 'bento',
    gap: 'md',
    aspectRatio: 'auto'
  },
  cardStyle: {
    variant: 'solid',
    radius: 'lg',
    shadow: 'lg',
    hoverEffect: 'scale',
    iconPosition: 'left',
    iconSize: 'md'
  },
  animation: {
    enabled: true,
    type: 'scale',
    stagger: 50,
    hover: true
  },
  theme: 'light',
  cards: [
    {
      id: '1',
      title: 'Main Feature',
      description: 'The star of the show with all the bells and whistles.',
      icon: '🌟',
      featured: true,
      gradient: ['#667eea', '#764ba2']
    },
    {
      id: '2',
      title: 'Quick Stats',
      description: 'Real-time metrics',
      icon: '📈',
      stats: [
        { label: 'Users', value: '10K+' },
        { label: 'Growth', value: '25%', trend: 'up' }
      ]
    },
    {
      id: '3',
      title: 'Updates',
      description: 'Latest news and updates',
      icon: '📰',
      badge: 'NEW'
    },
    {
      id: '4',
      title: 'Resources',
      description: 'Helpful guides',
      icon: '📚'
    },
    {
      id: '5',
      title: 'Support',
      description: '24/7 help',
      icon: '💬'
    }
  ]
});

// Example 5: Neumorphic Cards
export const neumorphicCards = featureCardsComponent.template({
  title: 'Soft UI Design',
  subtitle: 'Neumorphic style feature cards',
  layout: {
    type: 'grid',
    columns: { mobile: 1, tablet: 2, desktop: 3 },
    gap: 'xl'
  },
  cardStyle: {
    variant: 'neumorphic',
    radius: 'xl',
    hoverEffect: 'none',
    depth: 'medium',
    iconStyle: 'flat',
    iconPosition: 'top',
    iconSize: 'lg'
  },
  animation: {
    enabled: true,
    type: 'fade',
    stagger: 100
  },
  theme: 'light',
  cards: [
    {
      id: '1',
      title: 'Design System',
      description: 'Complete design system with components and guidelines.',
      icon: '🎨',
      features: ['Components library', 'Style guide', 'Figma files']
    },
    {
      id: '2',
      title: 'Development Kit',
      description: 'Everything developers need to build amazing apps.',
      icon: '🛠️',
      features: ['SDK', 'API docs', 'Code examples']
    },
    {
      id: '3',
      title: 'Marketing Tools',
      description: 'Grow your audience with powerful marketing features.',
      icon: '📣',
      features: ['Email campaigns', 'Landing pages', 'A/B testing']
    }
  ]
});

// Example 6: Comparison Cards
export const comparisonCards = featureCardsComponent.template({
  title: 'Compare Features',
  subtitle: 'Select cards to compare features side by side',
  layout: {
    type: 'grid',
    columns: { mobile: 1, tablet: 2, desktop: 4 },
    gap: 'md'
  },
  cardStyle: {
    variant: 'outline',
    radius: 'lg',
    shadow: 'md',
    border: 'solid',
    hoverEffect: 'lift'
  },
  animation: {
    enabled: true,
    type: 'slide',
    stagger: 100
  },
  interaction: {
    selectable: true,
    maxSelections: 3,
    comparison: true
  },
  theme: 'auto',
  cards: [
    {
      id: 'basic',
      title: 'Basic Plan',
      description: 'Perfect for individuals',
      icon: '📦',
      features: ['1 user', '10 GB storage', 'Basic support'],
      cta: { text: 'Select', url: '#', style: 'outline' }
    },
    {
      id: 'pro',
      title: 'Pro Plan',
      description: 'For professionals',
      icon: '🚀',
      badge: 'Popular',
      features: ['5 users', '100 GB storage', 'Priority support', 'API access'],
      cta: { text: 'Select', url: '#', style: 'primary' }
    },
    {
      id: 'team',
      title: 'Team Plan',
      description: 'For growing teams',
      icon: '👥',
      features: ['20 users', '500 GB storage', '24/7 support', 'Advanced features'],
      cta: { text: 'Select', url: '#', style: 'outline' }
    },
    {
      id: 'enterprise',
      title: 'Enterprise',
      description: 'Custom solutions',
      icon: '🏢',
      features: ['Unlimited users', 'Unlimited storage', 'Dedicated support', 'Custom features'],
      cta: { text: 'Contact', url: '#', style: 'gradient' }
    }
  ]
});

// AI Usage Examples
export const aiExamples = {
  'I need feature cards with gradients': saasFeatures,
  'Create 3D interactive cards': interactive3DCards,
  'Add glassmorphism feature cards': glassmorphismFeatures,
  'Build bento grid layout': bentoGrid,
  'Make neumorphic cards': neumorphicCards,
  'Show comparison feature cards': comparisonCards
};