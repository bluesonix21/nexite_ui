/**
 * @component Header Studio Section
 * @description Design studio and creative agency header with portfolio showcase and artistic features
 * @category sections
 * @usage design-studio, creative-agency, portfolio, architecture-firm, art-gallery, branding-agency
 * @style creative, minimal, bold, elegant, experimental, monochrome, gradient, neon
 * @responsive mobile-first design, responsive navigation, touch-optimized, fullscreen menu
 * @dependencies tailwindcss, portfolio-showcase, team-display, service-cards, animation-effects
 * @keywords header, studio, creative, agency, portfolio, design, artistic, experimental, services, team
 * @difficulty advanced
 * @performance optimized, lazy-loading, hardware-accelerated, animation-optimized, image-optimization
 * @accessibility WCAG compliant, keyboard-navigation, screen-reader-support, focus-management, aria-labels
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

/**
 * @fileoverview Header Studio section component
 * Creative agency and design studio header with artistic features
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerStudioTemplate } from './template';
import { 
  HeaderStudioProps, 
  HeaderStudioVariant, 
  HeaderStudioStyle,
  HeaderStudioAnimation 
} from './types';

/**
 * Header Studio section component for creative agencies and design studios
 * 
 * Features:
 * - Animated logo and branding
 * - Portfolio showcase grid/carousel
 * - Service capabilities display
 * - Team member profiles
 * - Creative process visualization
 * - Studio stats and metrics
 * - Awards and recognition badges
 * - Client logo carousel
 * - Contact CTA with animations
 * - Social media integration
 * - Availability status indicator
 * - Language and theme switcher
 * - Studio manifesto display
 * - Working hours display
 * - Multiple layout variants (creative, minimal, bold, elegant, experimental)
 * - Multiple style variants (light, dark, monochrome, gradient, neon)
 * - Animation levels (none, subtle, smooth, dynamic, playful)
 * - Background effects (particles, gradient, mesh, video, canvas)
 * - Cursor effects (follow, blend, custom)
 * - Sound effects on interaction
 * - Mobile menu animations
 * - Dropdown navigation menus
 * - Transparent header option
 * - Sticky header support
 * - Full-width layout option
 * - Performance optimized
 * - Accessibility features
 */
export const headerStudioComponent: NexiteComponent<HeaderStudioProps> = {
  id: 'nx-sections-header-studio',
  label: 'Header – Studio',
  icon: 'header',
  version: '1.0.0',
  category: 'sections',
  
  template: headerStudioTemplate,
  
  // Default props
  defaultProps: {
    logo: {
      text: 'Studio',
      mark: '◆',
      url: '/',
      animated: true
    },
    navigation: [
      {
        label: 'Work',
        url: '/work',
        highlight: false,
        dropdown: [
          { label: 'All Projects', url: '/work/all', description: 'View our complete portfolio' },
          { label: 'Featured', url: '/work/featured', description: 'Our best work' },
          { label: 'Case Studies', url: '/work/cases', description: 'In-depth project analysis' }
        ]
      },
      {
        label: 'Services',
        url: '/services',
        dropdown: [
          { label: 'Brand Identity', url: '/services/branding', description: 'Logo, visual identity, guidelines' },
          { label: 'Web Design', url: '/services/web', description: 'Websites, apps, digital experiences' },
          { label: 'Motion Graphics', url: '/services/motion', description: 'Animation, video, 3D' }
        ]
      },
      {
        label: 'About',
        url: '/about'
      },
      {
        label: 'Contact',
        url: '/contact',
        highlight: true
      }
    ],
    services: [
      {
        name: 'Brand Identity',
        description: 'Creating unique visual identities',
        icon: '🎨',
        url: '/services/branding',
        examples: ['Logo Design', 'Brand Guidelines', 'Visual Systems'],
        color: '#FF6B6B'
      },
      {
        name: 'Digital Design',
        description: 'Crafting digital experiences',
        icon: '💻',
        url: '/services/digital',
        examples: ['Web Design', 'App Design', 'UI/UX'],
        color: '#4ECDC4'
      },
      {
        name: 'Motion',
        description: 'Bringing ideas to life',
        icon: '🎬',
        url: '/services/motion',
        examples: ['Animation', '3D', 'Video'],
        color: '#45B7D1'
      },
      {
        name: 'Strategy',
        description: 'Guiding creative direction',
        icon: '💡',
        url: '/services/strategy',
        examples: ['Research', 'Consulting', 'Planning'],
        color: '#96CEB4'
      }
    ],
    portfolio: {
      enabled: true,
      style: 'grid',
      items: [
        {
          id: '1',
          title: 'Brand Evolution',
          category: 'Branding',
          thumbnail: '/portfolio/project1.jpg',
          url: '/work/brand-evolution',
          featured: true
        },
        {
          id: '2',
          title: 'Digital Experience',
          category: 'Web Design',
          thumbnail: '/portfolio/project2.jpg',
          url: '/work/digital-experience'
        },
        {
          id: '3',
          title: 'Motion Story',
          category: 'Animation',
          thumbnail: '/portfolio/project3.jpg',
          url: '/work/motion-story'
        }
      ],
      viewAllUrl: '/work'
    },
    team: {
      enabled: false,
      title: 'Creative Minds',
      members: [
        {
          name: 'Alex Chen',
          role: 'Creative Director',
          avatar: '/team/alex.jpg',
          bio: 'Leading creative vision',
          social: [
            { platform: 'Dribbble', url: 'https://dribbble.com' },
            { platform: 'LinkedIn', url: 'https://linkedin.com' }
          ]
        },
        {
          name: 'Sarah Kim',
          role: 'Design Lead',
          avatar: '/team/sarah.jpg',
          bio: 'Crafting visual stories'
        },
        {
          name: 'Mike Johnson',
          role: 'Motion Designer',
          avatar: '/team/mike.jpg',
          bio: 'Animating ideas'
        },
        {
          name: 'Emma Davis',
          role: 'UX Designer',
          avatar: '/team/emma.jpg',
          bio: 'Creating experiences'
        }
      ]
    },
    stats: {
      enabled: true,
      animated: true,
      items: [
        { label: 'Projects', value: '250', suffix: '+', icon: '📁' },
        { label: 'Awards', value: '32', icon: '🏆' },
        { label: 'Clients', value: '180', suffix: '+', icon: '🤝' },
        { label: 'Years', value: '12', icon: '⏰' }
      ]
    },
    process: {
      enabled: false,
      steps: [
        { number: '01', title: 'Discover', description: 'Understanding your needs', icon: '🔍' },
        { number: '02', title: 'Design', description: 'Creating solutions', icon: '✏️' },
        { number: '03', title: 'Develop', description: 'Building experiences', icon: '🚀' },
        { number: '04', title: 'Deliver', description: 'Launching success', icon: '✨' }
      ]
    },
    contact: {
      enabled: true,
      email: 'hello@studio.com',
      phone: '+1 234 567 8900',
      address: 'New York, NY',
      cta: {
        text: 'Start a Project',
        url: '/contact',
        style: 'button'
      }
    },
    social: [
      { platform: 'Behance', url: 'https://behance.net' },
      { platform: 'Dribbble', url: 'https://dribbble.com' },
      { platform: 'Instagram', url: 'https://instagram.com' },
      { platform: 'LinkedIn', url: 'https://linkedin.com' }
    ],
    awards: {
      enabled: true,
      items: [
        { name: 'Awwwards', year: '2023', icon: '🏅' },
        { name: 'CSS Design Awards', year: '2023', icon: '🎖️' },
        { name: 'Webby Awards', year: '2022', icon: '🏆' }
      ]
    },
    clients: {
      enabled: false,
      title: 'Trusted by leading brands',
      logos: [
        { name: 'Google', image: '/clients/google.svg' },
        { name: 'Apple', image: '/clients/apple.svg' },
        { name: 'Nike', image: '/clients/nike.svg' },
        { name: 'Adobe', image: '/clients/adobe.svg' }
      ]
    },
    manifesto: {
      enabled: false,
      text: 'We believe in the power of design to transform ideas into experiences that inspire and engage.',
      author: 'Studio Team'
    },
    availability: {
      enabled: true,
      status: 'available',
      message: 'Available for projects',
      hours: 'Mon-Fri 9AM-6PM EST'
    },
    language: {
      enabled: false,
      current: 'en',
      options: [
        { code: 'en', label: 'EN' },
        { code: 'es', label: 'ES' },
        { code: 'fr', label: 'FR' }
      ]
    },
    themeSwitcher: {
      enabled: true,
      mode: 'light'
    },
    variant: 'creative',
    style: 'light',
    animation: 'smooth',
    sticky: false,
    transparent: false,
    fullWidth: false,
    showBorder: false,
    mobileMenu: 'slide',
    backgroundEffect: {
      enabled: false,
      type: 'gradient'
    },
    cursorEffect: {
      enabled: false,
      type: 'follow'
    },
    soundEffects: {
      enabled: false,
      hover: '/sounds/hover.mp3',
      click: '/sounds/click.mp3'
    }
  } as Partial<HeaderStudioProps>,
  
  // Available variants
  variants: {
    layout: [
      'creative',
      'minimal',
      'bold',
      'elegant',
      'experimental'
    ] as HeaderStudioVariant[],
    
    style: [
      'light',
      'dark',
      'monochrome',
      'gradient',
      'neon'
    ] as HeaderStudioStyle[],
    
    animation: [
      'none',
      'subtle',
      'smooth',
      'dynamic',
      'playful'
    ] as HeaderStudioAnimation[]
  },
  
  // AI metadata focused on creative studio characteristics
  ai: {
    description: 'Creative agency header with portfolio showcase, service display, team profiles, and artistic animations for design studios, agencies, and creative professionals.',
    
    keywords: [
      'creative-agency', 'portfolio', 'artistic', 'showcase', 'professional-creative',
      'studio-header', 'design-agency', 'creative-portfolio', 'agency-navigation', 'artistic-header',
      'portfolio-showcase', 'services', 'team-profiles', 'awards', 'client-logos',
      'availability-status', 'contact-cta', 'social-media', 'animated-logo', 'creative-process',
      'stats-counter', 'theme-switcher', 'background-effects', 'cursor-effects', 'sound-effects'
    ],
    
    useCases: [
      'Creative agencies with portfolio showcase',
      'Design studios with team and service display',
      'Branding agencies with case studies',
      'Digital agencies with animated effects',
      'Art studios with experimental design',
      'Architecture firms with project galleries',
      'Production studios with showreels',
      'Freelance designer portfolios',
      'Creative consultancies with process display',
      'Innovation labs with interactive features'
    ],
    
    styles: ['light', 'dark', 'monochrome', 'gradient', 'neon'],
    variants: ['creative', 'minimal', 'bold', 'elegant', 'experimental'],
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    related: [],
    intents: ['creative agency header', 'portfolio navigation', 'studio header'],
    industries: ['design', 'creative', 'agency', 'studio', 'architecture'],
    
    patterns: [
      'Showcase portfolio work prominently',
      'Display services with clear descriptions',
      'Include team information and expertise',
      'Show awards and recognition prominently',
      'Add availability status and contact CTA',
      'Use thoughtful animations and effects'
    ]
  },
  
  // Preview configuration
  preview: {
    demoProps: {
      logo: { text: 'Design Studio' },
      navigation: [
        { label: 'Portfolio', url: '/portfolio' },
        { label: 'Services', url: '/services' },
        { label: 'About', url: '/about' }
      ],
      contact: {
        enabled: true,
        cta: { text: 'Get Quote', url: '/contact' }
      },
      services: [
        { name: 'Brand Identity', icon: '🎨' },
        { name: 'Digital Design', icon: '💻' }
      ],
      availability: { enabled: true, status: 'available' }
    }
  },
  
  // Preview configurations
  previews: [
    {
      name: 'Creative Agency',
      demoProps: {
        variant: 'creative',
        style: 'light',
        animation: 'smooth',
        logo: { text: 'Creative Co', mark: '◆', animated: true },
        portfolio: {
          enabled: true,
          items: [
            { title: 'Brand Redesign', category: 'Branding', featured: true },
            { title: 'Web Platform', category: 'Digital' },
            { title: 'Motion Campaign', category: 'Animation' }
          ]
        },
        stats: {
          enabled: true,
          items: [
            { label: 'Projects', value: '150', suffix: '+' },
            { label: 'Awards', value: '25' }
          ]
        },
        availability: { enabled: true, status: 'available' }
      }
    },
    {
      name: 'Design Studio',
      demoProps: {
        variant: 'minimal',
        style: 'monochrome',
        animation: 'subtle',
        logo: { text: 'Studio Minimal', mark: '●' },
        services: [
          { name: 'Brand Identity', icon: '🎨', color: '#000000' },
          { name: 'Web Design', icon: '💻', color: '#666666' },
          { name: 'Packaging', icon: '📦', color: '#333333' }
        ],
        awards: {
          enabled: true,
          items: [
            { name: 'Awwwards', year: '2023' },
            { name: 'CSS Design Awards', year: '2023' }
          ]
        }
      }
    },
    {
      name: 'Experimental Lab',
      demoProps: {
        variant: 'experimental',
        style: 'neon',
        animation: 'dynamic',
        logo: { text: 'Future Lab', mark: '▲', animated: true },
        backgroundEffect: { enabled: true, type: 'particles' },
        cursorEffect: { enabled: true, type: 'follow' },
        team: {
          enabled: true,
          members: [
            { name: 'Alex Future', role: 'Lead Innovator' },
            { name: 'Sam Digital', role: 'Creative Technologist' }
          ]
        },
        process: {
          enabled: true,
          steps: [
            { title: 'Explore', description: 'Discover possibilities' },
            { title: 'Experiment', description: 'Test ideas' },
            { title: 'Execute', description: 'Deliver results' }
          ]
        }
      }
    }
  ]
};

export default headerStudioComponent;