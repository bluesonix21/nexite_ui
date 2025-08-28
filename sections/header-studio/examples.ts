/**
 * @fileoverview Header Studio component examples
 * Comprehensive examples showcasing different studio header configurations
 */

import { HeaderStudioProps } from './types';

/**
 * Creative agency header
 */
export const creativeAgencyHeader: HeaderStudioProps = {
  logo: {
    text: 'Creativix',
    mark: '✦',
    animated: true,
    url: '/'
  },
  navigation: [
    {
      label: 'Work',
      url: '/work',
      dropdown: [
        { label: 'All Projects', url: '/work/all', description: 'Browse our complete portfolio' },
        { label: 'Featured', url: '/work/featured', description: 'Our award-winning projects' },
        { label: 'Case Studies', url: '/work/cases', description: 'Deep dive into our process' }
      ]
    },
    {
      label: 'Services',
      url: '/services',
      dropdown: [
        { label: 'Brand Strategy', url: '/services/strategy', description: 'Building strong foundations' },
        { label: 'Visual Identity', url: '/services/identity', description: 'Creating memorable brands' },
        { label: 'Digital Experiences', url: '/services/digital', description: 'Designing for the future' }
      ]
    },
    { label: 'About', url: '/about' },
    { label: 'Contact', url: '/contact', highlight: true }
  ],
  portfolio: {
    enabled: true,
    style: 'grid',
    items: [
      {
        id: '1',
        title: 'Nike Campaign',
        category: 'Branding',
        thumbnail: '/portfolio/nike.jpg',
        url: '/work/nike',
        featured: true
      },
      {
        id: '2',
        title: 'Tech Startup Identity',
        category: 'Brand Design',
        thumbnail: '/portfolio/startup.jpg',
        url: '/work/startup'
      },
      {
        id: '3',
        title: 'Museum Website',
        category: 'Web Design',
        thumbnail: '/portfolio/museum.jpg',
        url: '/work/museum'
      },
      {
        id: '4',
        title: 'Product Launch',
        category: 'Campaign',
        thumbnail: '/portfolio/product.jpg',
        url: '/work/product'
      },
      {
        id: '5',
        title: 'Annual Report',
        category: 'Print Design',
        thumbnail: '/portfolio/report.jpg',
        url: '/work/report'
      },
      {
        id: '6',
        title: 'Mobile App',
        category: 'UI/UX',
        thumbnail: '/portfolio/app.jpg',
        url: '/work/app'
      }
    ],
    viewAllUrl: '/work'
  },
  stats: {
    enabled: true,
    animated: true,
    items: [
      { label: 'Projects', value: '500', suffix: '+' },
      { label: 'Awards', value: '47' },
      { label: 'Happy Clients', value: '200', suffix: '+' },
      { label: 'Team Members', value: '25' }
    ]
  },
  awards: {
    enabled: true,
    items: [
      { name: 'Awwwards SOTD', year: '2023', icon: '🏅' },
      { name: 'FWA of the Day', year: '2023', icon: '🎖️' },
      { name: 'Webby Winner', year: '2022', icon: '🏆' }
    ]
  },
  contact: {
    enabled: true,
    email: 'hello@creativix.com',
    cta: {
      text: 'Start Your Project',
      url: '/contact',
      style: 'animated'
    }
  },
  social: [
    { platform: 'Behance', url: 'https://behance.net/creativix' },
    { platform: 'Instagram', url: 'https://instagram.com/creativix' },
    { platform: 'Dribbble', url: 'https://dribbble.com/creativix' }
  ],
  availability: {
    enabled: true,
    status: 'available',
    message: 'Taking on new projects'
  },
  variant: 'creative',
  style: 'gradient',
  animation: 'dynamic',
  backgroundEffect: {
    enabled: true,
    type: 'particles'
  }
};

/**
 * Minimal design studio
 */
export const minimalStudioHeader: HeaderStudioProps = {
  logo: {
    text: 'minimal.',
    url: '/'
  },
  navigation: [
    { label: 'Work', url: '/work' },
    { label: 'About', url: '/about' },
    { label: 'Contact', url: '/contact' }
  ],
  services: [
    {
      name: 'Design',
      description: 'Clean, purposeful design',
      url: '/services/design'
    },
    {
      name: 'Development',
      description: 'Efficient, modern code',
      url: '/services/development'
    },
    {
      name: 'Consulting',
      description: 'Strategic guidance',
      url: '/services/consulting'
    }
  ],
  contact: {
    enabled: true,
    email: 'studio@minimal.co',
    cta: {
      text: 'hello@minimal.co',
      url: 'mailto:hello@minimal.co',
      style: 'link'
    }
  },
  variant: 'minimal',
  style: 'monochrome',
  animation: 'subtle',
  transparent: true
};

/**
 * Bold experimental studio
 */
export const boldExperimentalHeader: HeaderStudioProps = {
  logo: {
    text: 'BOLD',
    mark: '■',
    animated: true,
    url: '/'
  },
  navigation: [
    { label: 'PROJECTS', url: '/projects', highlight: true },
    { label: 'EXPERIMENTS', url: '/experiments' },
    { label: 'STUDIO', url: '/studio' },
    { label: 'CONTACT', url: '/contact' }
  ],
  portfolio: {
    enabled: true,
    style: 'carousel',
    items: [
      {
        id: '1',
        title: 'Neon Dreams',
        category: 'Digital Art',
        thumbnail: '/portfolio/neon.jpg',
        url: '/work/neon'
      },
      {
        id: '2',
        title: 'Cyber Punk',
        category: '3D Design',
        thumbnail: '/portfolio/cyber.jpg',
        url: '/work/cyber'
      },
      {
        id: '3',
        title: 'Future Vision',
        category: 'Motion',
        thumbnail: '/portfolio/future.jpg',
        url: '/work/future'
      }
    ]
  },
  manifesto: {
    enabled: true,
    text: 'WE BREAK RULES. WE CREATE CHAOS. WE DESIGN THE FUTURE.',
    author: 'BOLD STUDIO'
  },
  social: [
    { platform: 'Instagram', url: 'https://instagram.com/boldstudio' },
    { platform: 'Twitter', url: 'https://twitter.com/boldstudio' },
    { platform: 'Vimeo', url: 'https://vimeo.com/boldstudio' }
  ],
  variant: 'bold',
  style: 'neon',
  animation: 'playful',
  backgroundEffect: {
    enabled: true,
    type: 'mesh'
  },
  cursorEffect: {
    enabled: true,
    type: 'blend'
  },
  soundEffects: {
    enabled: true
  }
};

/**
 * Elegant architecture firm
 */
export const architectureFirmHeader: HeaderStudioProps = {
  logo: {
    text: 'Archité',
    url: '/',
    image: {
      src: '/logo-archite.svg',
      alt: 'Archité',
      width: 140,
      height: 40
    }
  },
  navigation: [
    {
      label: 'Projects',
      url: '/projects',
      dropdown: [
        { label: 'Residential', url: '/projects/residential', description: 'Homes and apartments' },
        { label: 'Commercial', url: '/projects/commercial', description: 'Offices and retail' },
        { label: 'Cultural', url: '/projects/cultural', description: 'Museums and galleries' },
        { label: 'Urban Planning', url: '/projects/urban', description: 'City development' }
      ]
    },
    {
      label: 'Services',
      url: '/services'
    },
    {
      label: 'Studio',
      url: '/studio'
    },
    {
      label: 'Publications',
      url: '/publications'
    },
    {
      label: 'Contact',
      url: '/contact'
    }
  ],
  portfolio: {
    enabled: true,
    style: 'masonry',
    items: [
      {
        id: '1',
        title: 'Sky Tower',
        category: 'Commercial',
        thumbnail: '/projects/tower.jpg',
        url: '/projects/sky-tower'
      },
      {
        id: '2',
        title: 'Modern Villa',
        category: 'Residential',
        thumbnail: '/projects/villa.jpg',
        url: '/projects/villa'
      },
      {
        id: '3',
        title: 'Art Museum',
        category: 'Cultural',
        thumbnail: '/projects/museum.jpg',
        url: '/projects/museum'
      },
      {
        id: '4',
        title: 'Urban Park',
        category: 'Landscape',
        thumbnail: '/projects/park.jpg',
        url: '/projects/park'
      }
    ]
  },
  awards: {
    enabled: true,
    items: [
      { name: 'AIA Gold Medal', year: '2023' },
      { name: 'Pritzker Prize Nominee', year: '2022' },
      { name: 'Design Excellence', year: '2023' }
    ]
  },
  contact: {
    enabled: true,
    email: 'info@archite.com',
    phone: '+1 212 555 0100',
    address: 'New York, NY 10013',
    cta: {
      text: 'Discuss Your Project',
      url: '/contact',
      style: 'button'
    }
  },
  variant: 'elegant',
  style: 'light',
  animation: 'smooth',
  sticky: true
};

/**
 * Digital design agency
 */
export const digitalAgencyHeader: HeaderStudioProps = {
  logo: {
    text: 'Pixels',
    mark: '●',
    animated: true,
    url: '/'
  },
  navigation: [
    { label: 'Work', url: '/work' },
    { label: 'Services', url: '/services' },
    { label: 'About', url: '/about' },
    { label: 'Blog', url: '/blog' },
    { label: 'Get Started', url: '/start', highlight: true }
  ],
  services: [
    {
      name: 'UI/UX Design',
      description: 'User-centered design solutions',
      icon: '🎨',
      url: '/services/design',
      examples: ['Web Apps', 'Mobile Apps', 'SaaS'],
      color: '#667EEA'
    },
    {
      name: 'Development',
      description: 'Modern web development',
      icon: '💻',
      url: '/services/dev',
      examples: ['React', 'Next.js', 'Node.js'],
      color: '#48BB78'
    },
    {
      name: 'Strategy',
      description: 'Digital transformation',
      icon: '📊',
      url: '/services/strategy',
      examples: ['Research', 'Analytics', 'Growth'],
      color: '#ED8936'
    },
    {
      name: 'Marketing',
      description: 'Digital marketing solutions',
      icon: '📣',
      url: '/services/marketing',
      examples: ['SEO', 'Content', 'Social'],
      color: '#9F7AEA'
    }
  ],
  clients: {
    enabled: true,
    title: 'Trusted by innovative companies',
    logos: [
      { name: 'Spotify', image: '/clients/spotify.svg' },
      { name: 'Slack', image: '/clients/slack.svg' },
      { name: 'Airbnb', image: '/clients/airbnb.svg' },
      { name: 'Uber', image: '/clients/uber.svg' },
      { name: 'Netflix', image: '/clients/netflix.svg' }
    ]
  },
  themeSwitcher: {
    enabled: true,
    mode: 'light'
  },
  variant: 'creative',
  style: 'light',
  animation: 'smooth',
  fullWidth: true
};

/**
 * Art gallery/studio
 */
export const artGalleryHeader: HeaderStudioProps = {
  logo: {
    text: 'Gallery X',
    url: '/'
  },
  navigation: [
    { label: 'Exhibitions', url: '/exhibitions' },
    { label: 'Artists', url: '/artists' },
    { label: 'Collections', url: '/collections' },
    { label: 'Visit', url: '/visit' },
    { label: 'Shop', url: '/shop' }
  ],
  portfolio: {
    enabled: true,
    style: 'grid',
    items: [
      {
        id: '1',
        title: 'Abstract Expressions',
        category: 'Current Exhibition',
        thumbnail: '/exhibitions/abstract.jpg',
        url: '/exhibitions/abstract',
        featured: true
      },
      {
        id: '2',
        title: 'Digital Renaissance',
        category: 'Upcoming',
        thumbnail: '/exhibitions/digital.jpg',
        url: '/exhibitions/digital'
      },
      {
        id: '3',
        title: 'Photography Now',
        category: 'Archive',
        thumbnail: '/exhibitions/photo.jpg',
        url: '/exhibitions/photo'
      }
    ]
  },
  availability: {
    enabled: true,
    status: 'available',
    message: 'Open Tuesday-Sunday',
    hours: '10AM-6PM'
  },
  contact: {
    enabled: true,
    email: 'info@galleryx.com',
    phone: '+1 415 555 0123',
    address: 'San Francisco, CA',
    cta: {
      text: 'Plan Your Visit',
      url: '/visit',
      style: 'button'
    }
  },
  variant: 'experimental',
  style: 'monochrome',
  animation: 'dynamic',
  backgroundEffect: {
    enabled: true,
    type: 'canvas'
  }
};

/**
 * Motion design studio
 */
export const motionStudioHeader: HeaderStudioProps = {
  logo: {
    text: 'Motion Lab',
    mark: '▶',
    animated: true,
    url: '/'
  },
  navigation: [
    { label: 'Showreel', url: '/showreel', highlight: true },
    { label: 'Projects', url: '/projects' },
    { label: 'Services', url: '/services' },
    { label: 'Team', url: '/team' },
    { label: 'Contact', url: '/contact' }
  ],
  services: [
    {
      name: '2D Animation',
      description: 'Character and motion design',
      icon: '✏️',
      url: '/services/2d'
    },
    {
      name: '3D Animation',
      description: 'CGI and visual effects',
      icon: '🎭',
      url: '/services/3d'
    },
    {
      name: 'Motion Graphics',
      description: 'Dynamic visual communication',
      icon: '🎬',
      url: '/services/motion'
    },
    {
      name: 'Video Production',
      description: 'End-to-end video creation',
      icon: '📹',
      url: '/services/video'
    }
  ],
  team: {
    enabled: true,
    title: 'Creative Team',
    members: [
      {
        name: 'John Doe',
        role: 'Creative Director',
        avatar: '/team/john.jpg'
      },
      {
        name: 'Jane Smith',
        role: 'Lead Animator',
        avatar: '/team/jane.jpg'
      },
      {
        name: 'Bob Johnson',
        role: '3D Artist',
        avatar: '/team/bob.jpg'
      }
    ]
  },
  backgroundEffect: {
    enabled: true,
    type: 'video',
    content: '/bg-showreel.mp4'
  },
  variant: 'bold',
  style: 'dark',
  animation: 'playful',
  transparent: true
};

/**
 * Photography studio
 */
export const photographyStudioHeader: HeaderStudioProps = {
  logo: {
    text: 'Lens Studio',
    mark: '📷',
    url: '/'
  },
  navigation: [
    {
      label: 'Portfolio',
      url: '/portfolio',
      dropdown: [
        { label: 'Portraits', url: '/portfolio/portraits' },
        { label: 'Fashion', url: '/portfolio/fashion' },
        { label: 'Commercial', url: '/portfolio/commercial' },
        { label: 'Editorial', url: '/portfolio/editorial' }
      ]
    },
    { label: 'About', url: '/about' },
    { label: 'Services', url: '/services' },
    { label: 'Blog', url: '/blog' },
    { label: 'Book Now', url: '/booking', highlight: true }
  ],
  portfolio: {
    enabled: true,
    style: 'carousel',
    items: [
      {
        id: '1',
        title: 'Fashion Week',
        category: 'Fashion',
        thumbnail: '/photos/fashion.jpg',
        url: '/portfolio/fashion-week'
      },
      {
        id: '2',
        title: 'Portrait Series',
        category: 'Portraits',
        thumbnail: '/photos/portraits.jpg',
        url: '/portfolio/portraits'
      },
      {
        id: '3',
        title: 'Brand Campaign',
        category: 'Commercial',
        thumbnail: '/photos/commercial.jpg',
        url: '/portfolio/campaign'
      }
    ]
  },
  stats: {
    enabled: true,
    items: [
      { label: 'Shoots', value: '1000', suffix: '+' },
      { label: 'Happy Clients', value: '500', suffix: '+' },
      { label: 'Awards', value: '25' },
      { label: 'Years', value: '10' }
    ]
  },
  social: [
    { platform: 'Instagram', url: 'https://instagram.com/lensstudio' },
    { platform: 'Behance', url: 'https://behance.net/lensstudio' },
    { platform: 'Vimeo', url: 'https://vimeo.com/lensstudio' }
  ],
  contact: {
    enabled: true,
    email: 'book@lensstudio.com',
    cta: {
      text: 'Book a Session',
      url: '/booking',
      style: 'button'
    }
  },
  variant: 'elegant',
  style: 'light',
  animation: 'smooth'
};

/**
 * Branding agency
 */
export const brandingAgencyHeader: HeaderStudioProps = {
  logo: {
    text: 'Brand Co.',
    url: '/'
  },
  navigation: [
    { label: 'Work', url: '/work' },
    { label: 'Expertise', url: '/expertise' },
    { label: 'Process', url: '/process' },
    { label: 'About', url: '/about' },
    { label: 'Start a Project', url: '/start', highlight: true }
  ],
  process: {
    enabled: true,
    steps: [
      { number: '01', title: 'Research', description: 'Deep market insights' },
      { number: '02', title: 'Strategy', description: 'Brand positioning' },
      { number: '03', title: 'Design', description: 'Visual identity' },
      { number: '04', title: 'Launch', description: 'Market introduction' }
    ]
  },
  services: [
    {
      name: 'Brand Strategy',
      description: 'Foundation for success',
      icon: '🎯',
      url: '/services/strategy'
    },
    {
      name: 'Visual Identity',
      description: 'Memorable brand design',
      icon: '🎨',
      url: '/services/identity'
    },
    {
      name: 'Brand Guidelines',
      description: 'Consistency at scale',
      icon: '📖',
      url: '/services/guidelines'
    },
    {
      name: 'Brand Evolution',
      description: 'Refresh and rebrand',
      icon: '🔄',
      url: '/services/evolution'
    }
  ],
  clients: {
    enabled: true,
    title: 'Brands we\'ve transformed',
    logos: [
      { name: 'Company A', image: '/clients/a.svg' },
      { name: 'Company B', image: '/clients/b.svg' },
      { name: 'Company C', image: '/clients/c.svg' },
      { name: 'Company D', image: '/clients/d.svg' }
    ]
  },
  variant: 'creative',
  style: 'light',
  animation: 'smooth',
  sticky: true
};

/**
 * Freelance designer
 */
export const freelanceDesignerHeader: HeaderStudioProps = {
  logo: {
    text: 'Jane Doe',
    url: '/'
  },
  navigation: [
    { label: 'Portfolio', url: '/portfolio' },
    { label: 'About', url: '/about' },
    { label: 'Services', url: '/services' },
    { label: 'Contact', url: '/contact' }
  ],
  availability: {
    enabled: true,
    status: 'busy',
    message: 'Available from March 2024'
  },
  contact: {
    enabled: true,
    email: 'hello@janedoe.com',
    cta: {
      text: 'hello@janedoe.com',
      url: 'mailto:hello@janedoe.com',
      style: 'link'
    }
  },
  social: [
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/janedoe' },
    { platform: 'Dribbble', url: 'https://dribbble.com/janedoe' },
    { platform: 'Twitter', url: 'https://twitter.com/janedoe' }
  ],
  variant: 'minimal',
  style: 'light',
  animation: 'subtle'
};

/**
 * AI usage examples mapping for different studio contexts
 */
export const headerStudioAIUsageExamples = {
  creative: {
    context: 'Creative agency website',
    aiPrompt: 'Create a creative agency header with portfolio showcase',
    expectedContent: 'portfolio grid, services, team, awards, animated effects',
    businessValue: 'showcase creativity, attract clients, display expertise'
  },
  
  minimal: {
    context: 'Minimal design studio',
    aiPrompt: 'Design a minimal studio header with clean navigation',
    expectedContent: 'simple navigation, subtle animations, contact link',
    businessValue: 'professional presentation, focus on work, clarity'
  },
  
  experimental: {
    context: 'Experimental art studio',
    aiPrompt: 'Build an experimental header with bold effects',
    expectedContent: 'bold typography, neon effects, cursor animations, sound',
    businessValue: 'stand out, demonstrate innovation, attract creative clients'
  },
  
  architecture: {
    context: 'Architecture firm',
    aiPrompt: 'Create architecture firm header with project gallery',
    expectedContent: 'project showcase, services dropdown, awards, contact',
    businessValue: 'professional credibility, project display, lead generation'
  },
  
  freelance: {
    context: 'Freelance designer',
    aiPrompt: 'Design freelance designer header with availability',
    expectedContent: 'portfolio link, availability status, contact, social',
    businessValue: 'personal branding, availability communication, easy contact'
  }
};

/**
 * Performance metrics for studio headers
 */
export const headerStudioPerformanceMetrics = {
  loadTime: '< 200ms initial render',
  animationFPS: '60fps consistent',
  portfolioLoad: 'Progressive with lazy loading',
  interactionResponse: '< 50ms feedback',
  effectsRendering: 'GPU accelerated',
  imageOptimization: 'WebP with fallback',
  mobilePerformance: 'Hardware accelerated',
  soundLatency: '< 100ms playback',
  cursorTracking: 'RAF optimized',
  backgroundEffects: 'Canvas/WebGL optimized'
};