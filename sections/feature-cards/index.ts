/**
 * @component Interactive Feature Cards
 * @description Modern feature cards with 3D effects, animations, and interactive capabilities
 * @category sections
 * @usage features, services, products, benefits, capabilities, offerings
 * @style solid, gradient, glass, neumorphic, 3d, outline
 * @responsive mobile-first design, adaptive layouts, touch-friendly
 * @dependencies tailwindcss, animations, 3d-transforms, tilt-effects
 * @keywords features, cards, 3d, interactive, tilt, glass, gradient
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { featureCardsTemplate } from './template';
import { FeatureCardsProps } from './types';
import { featureCardsVariants } from './variants';

export const featureCardsComponent: NexiteComponent<FeatureCardsProps> = {
  // Basic Information
  id: 'nx-sections-feature-cards',
  label: 'Interactive Feature Cards',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="3" y="14" width="7" height="7" rx="1"/>
    <rect x="14" y="14" width="7" height="7" rx="1"/>
  </svg>`,
  description: 'Interactive feature cards with 3D effects',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A highly interactive feature cards component with multiple layout options (grid, masonry, carousel, bento, stacked, hexagon, circular), 3D tilt effects, glassmorphism and gradient styles, hover animations, particle effects, comparison mode, selection functionality, and various card styles. Features icon animations, stats display, badges, and CTAs. Perfect for showcasing product features, services, or capabilities.',
    
    keywords: [
      // Primary keywords
      'features', 'cards', '3d', 'interactive', 'tilt',
      'services', 'products', 'benefits', 'capabilities', 'offerings',
      
      // Layout keywords
      'grid', 'masonry', 'carousel', 'bento', 'stacked',
      'hexagon', 'circular', 'creative-layout', 'card-grid',
      
      // Style keywords
      'glassmorphism', 'gradient', 'neumorphic', '3d-cards',
      'tilt-effect', 'hover-animations', 'particle-effects',
      'modern', 'interactive', 'animated',
      
      // Feature keywords
      'comparison', 'selection', 'tooltips', 'badges',
      'statistics', 'cta-buttons', 'icons', 'tags',
      
      // Use case keywords
      'product-features', 'service-offerings', 'feature-list',
      'capability-showcase', 'benefit-cards', 'solution-cards',
      'feature-comparison', 'product-highlights'
    ],
    
    useCases: [
      'features', 'services', 'products', 'benefits',
      'capabilities', 'offerings', 'solutions', 'highlights',
      'comparisons', 'showcases', 'portfolios', 'skills'
    ],
    
    styles: [
      'solid', 'gradient', 'glass', 'neumorphic', '3d',
      'outline', 'ghost', 'modern', 'interactive', 'animated'
    ],
    
    variants: [
      'grid', 'masonry', 'carousel', 'bento', 'stacked',
      'hexagon', 'circular', '3d-tilt', 'glassmorphism',
      'gradient', 'neumorphic', 'with-stats', 'comparison'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'I need feature cards',
      'Create 3D cards',
      'Add interactive features',
      'Build tilt effect cards',
      'Make glassmorphism cards',
      'Show product features',
      'Display service cards',
      'Create benefit cards',
      'Add capability showcase',
      'Build comparison cards',
      'Show feature grid',
      'Make bento feature layout'
    ],
    
    industries: [
      'technology', 'saas', 'software', 'startup', 'agency',
      'consulting', 'ecommerce', 'education', 'healthcare',
      'finance', 'marketing', 'design', 'development'
    ]
  },

  // Template & Rendering
  template: featureCardsTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Our Features',
    subtitle: 'Discover what makes us special',
    layout: {
      type: 'grid',
      columns: { mobile: 1, tablet: 2, desktop: 3 },
      gap: 'lg'
    },
    cardStyle: {
      variant: 'solid',
      radius: 'lg',
      shadow: 'lg',
      hoverEffect: 'lift',
      iconStyle: 'filled',
      iconPosition: 'top',
      iconSize: 'lg'
    },
    animation: {
      enabled: true,
      type: 'fade',
      stagger: 100,
      hover: true,
      iconAnimation: 'none'
    },
    theme: 'light',
    showBadges: true,
    showIcons: true,
    showCTAs: true,
    cards: [
      {
        id: '1',
        title: 'Fast Performance',
        description: 'Lightning-fast load times and smooth interactions for the best user experience.',
        icon: '⚡',
        features: [
          'Optimized code',
          'CDN delivery',
          'Lazy loading'
        ],
        gradient: ['#667eea', '#764ba2']
      },
      {
        id: '2',
        title: 'Secure by Design',
        description: 'Built with security in mind to protect your data and privacy.',
        icon: '🔒',
        features: [
          'SSL encryption',
          'Regular updates',
          'Security audits'
        ],
        gradient: ['#f093fb', '#f5576c']
      },
      {
        id: '3',
        title: 'Easy to Use',
        description: 'Intuitive interface that anyone can master in minutes.',
        icon: '✨',
        features: [
          'Simple setup',
          'Clear documentation',
          'Video tutorials'
        ],
        gradient: ['#4facfe', '#00f2fe']
      },
      {
        id: '4',
        title: 'Scalable Solution',
        description: 'Grows with your business from startup to enterprise.',
        icon: '📈',
        badge: 'Popular',
        features: [
          'Flexible plans',
          'API access',
          'Custom features'
        ],
        gradient: ['#43e97b', '#38f9d7']
      },
      {
        id: '5',
        title: 'Great Support',
        description: '24/7 support to help you succeed every step of the way.',
        icon: '💬',
        features: [
          'Live chat',
          'Email support',
          'Knowledge base'
        ],
        gradient: ['#fa709a', '#fee140']
      },
      {
        id: '6',
        title: 'Analytics',
        description: 'Deep insights to understand and grow your business.',
        icon: '📊',
        badge: 'New',
        features: [
          'Real-time data',
          'Custom reports',
          'Data export'
        ],
        gradient: ['#30cfd0', '#330867']
      }
    ]
  },

  // Variants Configuration
  variants: featureCardsVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    interactions: true,
    '3d': true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['cards'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: '✨ Amazing Features',
      subtitle: 'Experience the power of our interactive 3D cards',
      tagline: 'Features',
      layout: {
        type: 'grid',
        columns: { mobile: 1, tablet: 2, desktop: 3 },
        gap: 'xl'
      },
      cardStyle: {
        variant: 'glass',
        radius: 'xl',
        shadow: 'xl',
        border: 'gradient',
        hoverEffect: 'tilt',
        glassIntensity: 'medium',
        iconStyle: 'gradient',
        iconPosition: 'top',
        iconSize: 'xl'
      },
      animation: {
        enabled: true,
        type: '3d',
        stagger: 150,
        hover: true,
        enable3D: true,
        iconAnimation: 'float',
        particles: true
      },
      interaction: {
        clickable: true,
        hoverPreview: true,
        tooltips: true,
        selectable: true,
        maxSelections: 3
      },
      background: {
        type: 'animated',
        pattern: 'mesh',
        opacity: 0.2,
        animated: true,
        parallax: true
      },
      theme: 'gradient',
      showBadges: true,
      showIcons: true,
      showCTAs: true,
      showLearnMore: true,
      cards: [
        {
          id: '1',
          title: 'AI-Powered',
          description: 'Intelligent features that learn and adapt to your needs.',
          icon: '🤖',
          badge: 'NEW',
          badgeStyle: 'new',
          featured: true,
          gradient: ['#667eea', '#764ba2', '#f093fb'],
          features: [
            'Machine learning',
            'Predictive analytics',
            'Natural language processing',
            'Computer vision'
          ],
          stats: [
            { label: 'Accuracy', value: '99.9%', trend: 'up', change: '+2.3%' },
            { label: 'Speed', value: '10ms' }
          ],
          tilt: {
            enabled: true,
            maxTilt: 25,
            scale: 1.05,
            glare: true,
            maxGlare: 0.3
          },
          cta: {
            text: 'Explore AI',
            url: '#',
            style: 'gradient',
            icon: '→'
          }
        },
        {
          id: '2',
          title: 'Real-time Sync',
          description: 'Stay synchronized across all your devices instantly.',
          icon: '🔄',
          gradient: ['#f093fb', '#f5576c', '#fa709a'],
          features: [
            'Instant updates',
            'Offline mode',
            'Conflict resolution',
            'Version history'
          ],
          tilt: {
            enabled: true,
            maxTilt: 25,
            scale: 1.05,
            glare: true
          },
          cta: {
            text: 'Learn More',
            url: '#',
            style: 'primary'
          }
        },
        {
          id: '3',
          title: 'Advanced Security',
          description: 'Military-grade encryption to protect your valuable data.',
          icon: '🛡️',
          gradient: ['#4facfe', '#00f2fe', '#43e97b'],
          features: [
            'End-to-end encryption',
            'Zero-knowledge architecture',
            'Biometric authentication',
            'Security audits'
          ],
          tags: ['Security', 'Privacy', 'Compliance'],
          tilt: {
            enabled: true,
            maxTilt: 25,
            scale: 1.05,
            glare: true
          },
          learnMore: {
            text: 'Security Details',
            url: '#'
          }
        },
        {
          id: '4',
          title: 'Cloud Native',
          description: 'Built for the cloud with infinite scalability.',
          icon: '☁️',
          badge: 'HOT',
          badgeStyle: 'hot',
          gradient: ['#43e97b', '#38f9d7', '#4facfe'],
          features: [
            'Auto-scaling',
            'Load balancing',
            'Global CDN',
            'Kubernetes ready'
          ],
          tilt: {
            enabled: true,
            maxTilt: 25,
            scale: 1.05,
            glare: true
          },
          cta: {
            text: 'Deploy Now',
            url: '#',
            style: 'outline'
          }
        },
        {
          id: '5',
          title: 'Analytics Hub',
          description: 'Comprehensive insights to drive your decisions.',
          icon: '📊',
          gradient: ['#fa709a', '#fee140', '#feca57'],
          features: [
            'Custom dashboards',
            'Real-time metrics',
            'Predictive models',
            'Export reports'
          ],
          stats: [
            { label: 'Data Points', value: '1M+' },
            { label: 'Reports', value: '500+' }
          ],
          tilt: {
            enabled: true,
            maxTilt: 25,
            scale: 1.05,
            glare: true
          },
          cta: {
            text: 'View Demo',
            url: '#',
            style: 'secondary'
          }
        },
        {
          id: '6',
          title: 'API First',
          description: 'Powerful APIs to integrate with any system.',
          icon: '🔌',
          badge: 'BETA',
          badgeStyle: 'beta',
          gradient: ['#30cfd0', '#330867', '#764ba2'],
          features: [
            'RESTful API',
            'GraphQL support',
            'Webhooks',
            'SDK libraries'
          ],
          comingSoon: false,
          tilt: {
            enabled: true,
            maxTilt: 25,
            scale: 1.05,
            glare: true
          },
          cta: {
            text: 'API Docs',
            url: '#',
            style: 'ghost'
          }
        }
      ]
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50',
    description: 'Interactive feature cards with 3D tilt effects and glassmorphism'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['features', 'cards', '3d', 'interactive', 'tilt', 'glass', 'gradient']
};

export default featureCardsComponent;

// Export types for external use
export type { 
  FeatureCardsProps, 
  FeatureCard,
  FeatureLayout,
  CardStyle,
  FeatureAnimation,
  FeatureInteraction,
  FeatureBackground
} from './types';
export { featureCardsVariants } from './variants';
export { featureCardsTemplate } from './template';