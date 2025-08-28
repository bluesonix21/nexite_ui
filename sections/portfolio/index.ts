/**
 * @component Portfolio & Gallery
 * @description Professional portfolio and gallery sections with project showcases, image galleries, and filtering capabilities
 * @category sections
 * @usage portfolio-page, gallery-page, project-showcase, work-samples, case-studies
 * @style modern, classic, minimal, creative, professional, magazine, photography, dark
 * @responsive mobile-first design, responsive breakpoints, adaptive layouts, mobile-optimized
 * @dependencies tailwindcss, lucide-icons, lightbox, filtering, responsive-design
 * @keywords portfolio, gallery, projects, showcase, work, creative
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { portfolioTemplate } from './template';
import { PortfolioProps } from './types';
import { portfolioVariants } from './variants';

export const portfolioComponent: NexiteComponent<PortfolioProps> = {
  // Basic Information
  id: 'nx-sections-portfolio',
  label: 'Portfolio & Gallery',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
    <circle cx="9" cy="9" r="2"/>
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
  </svg>`,
  description: 'Professional portfolio and gallery sections featuring project showcases, image galleries, filtering, lightbox functionality, and comprehensive project details',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive portfolio and gallery component designed for showcasing creative work, projects, and visual content. Features multiple layout variants (grid, masonry, carousel, list, featured, gallery, showcase, timeline, cards, minimal), advanced filtering and search capabilities, lightbox functionality, project details with metrics and testimonials, client information, technology tags, and responsive design. Perfect for creative agencies, photographers, developers, designers, and any professional showcasing their work.',
    
    keywords: [
      // Primary keywords
      'portfolio', 'gallery', 'portfolio-page', 'gallery-page', 'showcase', 'work-showcase',
      
      // Project keywords
      'projects', 'project-showcase', 'work-samples', 'case-studies', 'project-gallery',
      'project-portfolio', 'work-portfolio', 'creative-portfolio', 'professional-portfolio',
      
      // Gallery keywords
      'image-gallery', 'photo-gallery', 'visual-gallery', 'picture-gallery',
      'media-gallery', 'photography-gallery', 'art-gallery', 'design-gallery',
      
      // Creative keywords
      'creative-work', 'design-work', 'artistic-work', 'visual-work',
      'creative-showcase', 'design-showcase', 'art-showcase', 'work-display',
      
      // Professional keywords
      'professional-work', 'business-portfolio', 'corporate-portfolio', 'agency-portfolio',
      'freelancer-portfolio', 'consultant-portfolio', 'developer-portfolio', 'designer-portfolio',
      
      // Layout keywords
      'portfolio-layout', 'gallery-layout', 'grid-layout', 'masonry-layout',
      'carousel-layout', 'list-layout', 'showcase-layout', 'timeline-layout',
      
      // Filtering keywords
      'portfolio-filter', 'gallery-filter', 'project-filter', 'category-filter',
      'tag-filter', 'technology-filter', 'client-filter', 'date-filter',
      
      // Technology keywords
      'tech-stack', 'technology-tags', 'programming-languages', 'frameworks',
      'tools-used', 'development-tools', 'design-tools', 'software-used',
      
      // Client keywords
      'client-work', 'client-projects', 'client-showcase', 'client-testimonials',
      'client-feedback', 'client-reviews', 'customer-work', 'brand-work',
      
      // Media keywords
      'lightbox', 'image-viewer', 'photo-viewer', 'media-viewer',
      'gallery-viewer', 'slideshow', 'image-slider', 'photo-carousel',
      
      // Search keywords
      'portfolio-search', 'project-search', 'gallery-search', 'work-search',
      'find-projects', 'search-portfolio', 'filter-portfolio', 'browse-work',
      
      // Category keywords
      'project-categories', 'work-categories', 'portfolio-categories', 'gallery-categories',
      'creative-categories', 'design-categories', 'development-categories', 'art-categories',
      
      // Metrics keywords
      'project-metrics', 'work-metrics', 'portfolio-stats', 'project-statistics',
      'performance-metrics', 'success-metrics', 'impact-metrics', 'results-metrics',
      
      // Team keywords
      'project-team', 'team-members', 'collaborators', 'contributors',
      'project-contributors', 'team-showcase', 'credits', 'acknowledgments',
      
      // Timeline keywords
      'project-timeline', 'work-timeline', 'development-timeline', 'project-duration',
      'project-phases', 'milestones', 'project-stages', 'completion-time',
      
      // Awards keywords
      'awards', 'recognition', 'achievements', 'accolades',
      'certifications', 'honors', 'competitions', 'design-awards',
      
      // Features keywords
      'project-features', 'key-features', 'highlights', 'capabilities',
      'functionalities', 'specifications', 'deliverables', 'outcomes',
      
      // Industry keywords
      'web-design', 'graphic-design', 'ui-design', 'ux-design',
      'mobile-apps', 'web-apps', 'websites', 'branding',
      'photography', 'illustration', 'animation', 'video',
      
      // Style keywords
      'modern-portfolio', 'classic-portfolio', 'minimal-portfolio', 'creative-portfolio',
      'professional-portfolio', 'magazine-portfolio', 'photography-portfolio', 'dark-portfolio',
      
      // Responsive keywords
      'responsive-portfolio', 'mobile-portfolio', 'desktop-portfolio', 'tablet-portfolio',
      'adaptive-portfolio', 'mobile-first', 'responsive-gallery', 'mobile-gallery',
      
      // Performance keywords
      'fast-portfolio', 'optimized-portfolio', 'lightweight-portfolio', 'performance-portfolio',
      'quick-loading', 'efficient-portfolio', 'smooth-portfolio', 'fast-gallery',
      
      // Accessibility keywords
      'accessible-portfolio', 'screen-reader', 'keyboard-navigation', 'aria-portfolio',
      'inclusive-portfolio', 'wcag-compliant', 'a11y-portfolio', 'semantic-portfolio',
      
      // SEO keywords
      'seo-portfolio', 'structured-data', 'portfolio-schema', 'creative-schema',
      'portfolio-seo', 'gallery-seo', 'work-seo', 'project-seo',
      
      // Interaction keywords
      'portfolio-interactions', 'hover-effects', 'animations', 'transitions',
      'gallery-interactions', 'click-effects', 'scroll-effects', 'parallax',
      
      // Loading keywords
      'lazy-loading', 'progressive-loading', 'image-optimization', 'performance-loading',
      'fast-loading', 'efficient-loading', 'optimized-images', 'webp-support',
      
      // Analytics keywords
      'portfolio-analytics', 'gallery-analytics', 'project-tracking', 'view-tracking',
      'engagement-tracking', 'interaction-tracking', 'click-tracking', 'portfolio-metrics'
    ],
    
    useCases: [
      'portfolio-page', 'gallery-page', 'project-showcase', 'work-samples',
      'case-studies', 'creative-portfolio', 'design-portfolio', 'developer-portfolio',
      'photography-gallery', 'art-gallery', 'agency-portfolio', 'freelancer-portfolio'
    ],
    
    styles: [
      'modern', 'classic', 'minimal', 'creative', 'professional',
      'magazine', 'photography', 'dark', 'elegant', 'artistic'
    ],
    
    variants: [
      // Layout variants
      'grid', 'masonry', 'carousel', 'list', 'featured',
      'gallery', 'showcase', 'timeline', 'cards', 'minimal',
      
      // Style variants
      'modern', 'classic', 'minimal', 'creative', 'professional',
      'magazine', 'photography', 'dark',
      
      // Theme variants
      'light', 'dark', 'primary', 'neutral', 'gradient',
      'branded', 'monochrome', 'colorful',
      
      // Feature variants
      'with-filter', 'with-search', 'with-lightbox', 'with-pagination',
      'with-categories', 'with-tags', 'with-metrics', 'with-testimonials'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-hero',
      'nx-sections-team',
      'nx-forms-contact'
    ],
    
    intents: [
      'Add portfolio section',
      'Create portfolio page',
      'Add gallery section',
      'Create gallery page',
      'Add project showcase',
      'Create work showcase',
      'Add case studies',
      'Create project gallery',
      'Add image gallery',
      'Create photo gallery',
      'Add work samples',
      'Create portfolio grid',
      'Add creative portfolio',
      'Create design portfolio',
      'Add developer portfolio',
      'Create agency portfolio',
      'Add photography gallery',
      'Create art gallery',
      'Add visual portfolio',
      'Create media gallery',
      'Add project filter',
      'Create category filter',
      'Add portfolio search',
      'Create gallery search',
      'Add lightbox gallery',
      'Create image viewer',
      'Add portfolio carousel',
      'Create project slider',
      'Add masonry gallery',
      'Create pinterest layout',
      'Add timeline portfolio',
      'Create project timeline',
      'Add featured projects',
      'Create showcase layout',
      'Add minimal portfolio',
      'Create clean gallery',
      'Add modern portfolio',
      'Create contemporary gallery',
      'Add classic portfolio',
      'Create traditional gallery',
      'Add creative portfolio',
      'Create artistic gallery',
      'Add professional portfolio',
      'Create business gallery',
      'Add photography portfolio',
      'Create photo showcase',
      'Add magazine layout',
      'Create editorial style',
      'Add dark portfolio',
      'Create dark gallery',
      'Add responsive portfolio',
      'Create mobile gallery',
      'Add filterable portfolio',
      'Create sortable gallery',
      'Add searchable portfolio',
      'Create browsable gallery',
      'Add client showcase',
      'Create testimonial portfolio',
      'Add tech stack display',
      'Create skills showcase',
      'Add project metrics',
      'Create performance stats',
      'Add team credits',
      'Create collaboration showcase'
    ],
    
    industries: [
      'creative-agency', 'design-studio', 'photography', 'architecture',
      'web-development', 'graphic-design', 'digital-marketing', 'advertising',
      'fashion', 'art', 'illustration', 'animation', 'video-production',
      'ui-ux-design', 'product-design', 'consulting', 'freelancing'
    ],
    
    contentTypes: [
      'portfolio-projects', 'gallery-images', 'case-studies', 'work-samples',
      'creative-work', 'design-projects', 'development-projects', 'photography',
      'client-testimonials', 'project-metrics', 'team-credits', 'technology-tags'
    ]
  },

  // Template & Rendering
  template: portfolioTemplate,
  
  // Default Props - User-friendly defaults
  defaultProps: {
    title: 'Our Work',
    subtitle: 'Featured Projects',
    description: 'Explore our latest projects and creative work. From concept to completion, we deliver exceptional results for our clients.',
    
    projects: [
      {
        id: 'ecommerce-platform',
        title: 'E-commerce Platform',
        subtitle: 'Modern Shopping Experience',
        description: 'A comprehensive e-commerce platform with advanced filtering, personalized recommendations, and seamless checkout.',
        longDescription: 'This project involved building a modern e-commerce platform from the ground up, featuring advanced product filtering, AI-powered recommendations, real-time inventory management, and a streamlined checkout process that increased conversion rates by 40%.',
        category: 'Web Development',
        tags: ['E-commerce', 'React', 'Node.js', 'Stripe'],
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS', 'TypeScript'],
        images: [
          {
            id: 'ecommerce-1',
            src: '/portfolio/ecommerce-homepage.jpg',
            alt: 'E-commerce homepage design',
            title: 'Homepage Design',
            featured: true
          },
          {
            id: 'ecommerce-2',
            src: '/portfolio/ecommerce-product.jpg',
            alt: 'Product detail page',
            title: 'Product Page'
          },
          {
            id: 'ecommerce-3',
            src: '/portfolio/ecommerce-checkout.jpg',
            alt: 'Checkout process',
            title: 'Checkout Flow'
          }
        ],
        thumbnail: '/portfolio/ecommerce-thumbnail.jpg',
        url: 'https://ecommerce-demo.com',
        demoUrl: 'https://demo.ecommerce-platform.com',
        client: {
          name: 'RetailCorp',
          logo: '/clients/retailcorp-logo.png',
          industry: 'Retail',
          location: 'New York, NY'
        },
        timeline: {
          startDate: '2024-01-15',
          endDate: '2024-04-30',
          duration: '3.5 months',
          status: 'completed'
        },
        metrics: [
          {
            label: 'Conversion Rate',
            value: '+40%',
            description: 'Increase from previous site',
            icon: 'trending-up'
          },
          {
            label: 'Page Load Time',
            value: '1.2s',
            description: 'Average load time',
            icon: 'clock'
          },
          {
            label: 'User Satisfaction',
            value: '98%',
            description: 'Customer rating',
            icon: 'star'
          },
          {
            label: 'Mobile Traffic',
            value: '65%',
            description: 'Mobile-optimized',
            icon: 'users'
          }
        ],
        features: [
          'Advanced product filtering and search',
          'AI-powered product recommendations',
          'Real-time inventory management',
          'Multi-payment gateway integration',
          'Responsive design for all devices',
          'Admin dashboard with analytics'
        ],
        type: 'web-app',
        status: 'published',
        featured: true
      },
      {
        id: 'mobile-banking-app',
        title: 'Mobile Banking App',
        subtitle: 'Secure Financial Management',
        description: 'A secure and intuitive mobile banking application with biometric authentication and real-time notifications.',
        category: 'Mobile Development',
        tags: ['FinTech', 'Mobile', 'Security', 'UX'],
        technologies: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'Biometric Auth'],
        images: [
          {
            id: 'banking-1',
            src: '/portfolio/banking-dashboard.jpg',
            alt: 'Banking app dashboard',
            title: 'Dashboard',
            featured: true
          },
          {
            id: 'banking-2',
            src: '/portfolio/banking-transfer.jpg',
            alt: 'Money transfer screen',
            title: 'Transfer Money'
          }
        ],
        thumbnail: '/portfolio/banking-thumbnail.jpg',
        client: {
          name: 'SecureBank',
          industry: 'Financial Services',
          location: 'London, UK'
        },
        timeline: {
          duration: '6 months',
          status: 'completed'
        },
        metrics: [
          {
            label: 'User Adoption',
            value: '85%',
            description: 'Of existing customers',
            icon: 'users'
          },
          {
            label: 'Security Score',
            value: 'A+',
            description: 'Security rating',
            icon: 'award'
          }
        ],
        type: 'mobile-app',
        status: 'published',
        featured: true
      },
      {
        id: 'brand-identity',
        title: 'Brand Identity Design',
        subtitle: 'Complete Visual Identity',
        description: 'A comprehensive brand identity package including logo, color palette, typography, and brand guidelines.',
        category: 'Branding',
        tags: ['Logo Design', 'Brand Identity', 'Visual Design'],
        technologies: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
        images: [
          {
            id: 'brand-1',
            src: '/portfolio/brand-logo.jpg',
            alt: 'Brand logo design',
            title: 'Logo Design',
            featured: true
          },
          {
            id: 'brand-2',
            src: '/portfolio/brand-guidelines.jpg',
            alt: 'Brand guidelines',
            title: 'Brand Guidelines'
          }
        ],
        thumbnail: '/portfolio/brand-thumbnail.jpg',
        client: {
          name: 'InnovateTech',
          industry: 'Technology Startup',
          location: 'San Francisco, CA'
        },
        timeline: {
          duration: '2 months',
          status: 'completed'
        },
        testimonial: {
          quote: 'The brand identity perfectly captures our vision and has helped us stand out in a competitive market.',
          author: 'Sarah Johnson',
          title: 'CEO',
          company: 'InnovateTech'
        },
        type: 'design',
        status: 'published',
        featured: false
      },
      {
        id: 'portfolio-website',
        title: 'Portfolio Website',
        subtitle: 'Creative Showcase',
        description: 'A stunning portfolio website for a creative professional featuring smooth animations and responsive design.',
        category: 'Web Design',
        tags: ['Portfolio', 'Creative', 'Animation'],
        technologies: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Vercel'],
        images: [
          {
            id: 'portfolio-1',
            src: '/portfolio/portfolio-home.jpg',
            alt: 'Portfolio homepage',
            title: 'Homepage',
            featured: true
          }
        ],
        thumbnail: '/portfolio/portfolio-thumbnail.jpg',
        url: 'https://creative-portfolio.com',
        timeline: {
          duration: '1.5 months',
          status: 'completed'
        },
        type: 'website',
        status: 'published',
        featured: false
      },
      {
        id: 'saas-dashboard',
        title: 'SaaS Dashboard',
        subtitle: 'Analytics Platform',
        description: 'A comprehensive analytics dashboard for SaaS companies with real-time data visualization and reporting.',
        category: 'Web Development',
        tags: ['SaaS', 'Analytics', 'Dashboard'],
        technologies: ['Vue.js', 'D3.js', 'Python', 'FastAPI', 'Chart.js'],
        images: [
          {
            id: 'saas-1',
            src: '/portfolio/saas-dashboard.jpg',
            alt: 'SaaS dashboard interface',
            title: 'Dashboard Interface',
            featured: true
          }
        ],
        thumbnail: '/portfolio/saas-thumbnail.jpg',
        client: {
          name: 'DataFlow',
          industry: 'SaaS',
          location: 'Austin, TX'
        },
        timeline: {
          duration: '4 months',
          status: 'completed'
        },
        type: 'saas',
        status: 'published',
        featured: false
      },
      {
        id: 'mobile-game',
        title: 'Mobile Game UI',
        subtitle: 'Casual Gaming Experience',
        description: 'User interface design for a casual mobile game with intuitive controls and engaging visual elements.',
        category: 'Game Design',
        tags: ['Game UI', 'Mobile', 'Casual Gaming'],
        technologies: ['Unity', 'C#', 'Adobe After Effects'],
        images: [
          {
            id: 'game-1',
            src: '/portfolio/game-ui.jpg',
            alt: 'Game user interface',
            title: 'Game UI',
            featured: true
          }
        ],
        thumbnail: '/portfolio/game-thumbnail.jpg',
        timeline: {
          duration: '3 months',
          status: 'completed'
        },
        type: 'mobile-app',
        status: 'published',
        featured: false
      }
    ],
    
    categories: [
      {
        id: 'web-development',
        name: 'Web Development',
        description: 'Modern web applications and websites',
        icon: 'code',
        count: 3
      },
      {
        id: 'mobile-development',
        name: 'Mobile Development',
        description: 'iOS and Android applications',
        icon: 'smartphone',
        count: 2
      },
      {
        id: 'branding',
        name: 'Branding',
        description: 'Visual identity and brand design',
        icon: 'star',
        count: 1
      },
      {
        id: 'web-design',
        name: 'Web Design',
        description: 'User interface and experience design',
        icon: 'palette',
        count: 1
      },
      {
        id: 'game-design',
        name: 'Game Design',
        description: 'Gaming interfaces and experiences',
        icon: 'gamepad',
        count: 1
      }
    ],
    
    variant: 'grid',
    style: 'modern',
    theme: 'light',
    showCategories: true,
    showTags: true,
    showSearch: true,
    enableFiltering: true,
    enableSorting: true,
    sortOptions: [
      { value: 'date-desc', label: 'Newest First' },
      { value: 'date-asc', label: 'Oldest First' },
      { value: 'title-asc', label: 'Title A-Z' },
      { value: 'title-desc', label: 'Title Z-A' },
      { value: 'featured', label: 'Featured' }
    ],
    defaultSort: 'date-desc',
    itemsPerPage: 12,
    enablePagination: false,
    enableLoadMore: true,
    columnsPerRow: 3,
    itemAspectRatio: 'landscape',
    enableLightbox: true,
    showProjectDetails: true,
    showClientInfo: true,
    showTechnologies: true,
    showMetrics: true,
    showTestimonials: true,
    showTeam: false,
    enableHover: true,
    animated: true,
    lazyLoad: true,
    maxWidth: 'xl',
    centered: false,
    
    spacing: {
      section: 'normal',
      items: 'normal'
    },
    
    responsive: {
      mobile: {
        variant: 'grid',
        columnsPerRow: 1,
        hideFilters: false,
        compactView: true
      },
      tablet: {
        columnsPerRow: 2,
        itemSize: 'medium'
      }
    },
    
    modal: {
      enabled: true,
      showNavigation: true,
      showThumbnails: true,
      showInfo: true,
      showFullscreen: true
    },
    
    optimization: {
      lazyLoad: true,
      preloadCount: 3,
      imageQuality: 'medium',
      enableWebP: true
    },
    
    analytics: {
      trackProjectView: true,
      trackImageView: true,
      trackFilterUsage: true,
      trackSearchUsage: true,
      trackLightboxUsage: true
    },
    
    seo: {
      structuredData: true,
      imageSchema: true,
      portfolioSchema: true
    },
    
    sectionId: 'portfolio'
  },

  // Variants Configuration
  variants: portfolioVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    projects: true,
    categories: true,
    filtering: true,
    search: true,
    lightbox: true,
    pagination: true,
    responsive: true,
    animations: true,
    accessibility: true,
    analytics: true,
    seo: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'lucide-icons', 'lightbox', 'filtering', 'responsive-design'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Featured Work',
      subtitle: 'Nexite Showcase',
      description: 'Discover the powerful websites and applications built with Nexite\'s AI-powered platform. From simple landing pages to complex web applications.',
      
      projects: [
        {
          id: 'ai-website-builder',
          title: 'AI Website Builder',
          subtitle: 'Revolutionary Web Development',
          description: 'An AI-powered platform that generates professional websites in minutes using natural language prompts.',
          longDescription: 'Nexite\'s flagship AI website builder represents a breakthrough in web development automation. Using advanced language models and design intelligence, it can create fully functional, responsive websites from simple text descriptions.',
          category: 'AI Technology',
          tags: ['AI', 'Web Development', 'Automation', 'SaaS'],
          technologies: ['Next.js', 'TypeScript', 'OpenAI', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
          images: [
            {
              id: 'ai-builder-1',
              src: '/nexite/ai-builder-dashboard.jpg',
              alt: 'AI builder dashboard',
              title: 'AI Builder Dashboard',
              featured: true
            },
            {
              id: 'ai-builder-2',
              src: '/nexite/ai-builder-generation.jpg',
              alt: 'Website generation process',
              title: 'Generation Process'
            },
            {
              id: 'ai-builder-3',
              src: '/nexite/ai-builder-customization.jpg',
              alt: 'Website customization',
              title: 'Customization Tools'
            }
          ],
          thumbnail: '/nexite/ai-builder-thumbnail.jpg',
          url: 'https://nexite.com',
          demoUrl: 'https://demo.nexite.com',
          timeline: {
            duration: 'Ongoing development',
            status: 'launched'
          },
          metrics: [
            {
              label: 'Websites Created',
              value: '100K+',
              description: 'AI-generated sites',
              icon: 'trending-up'
            },
            {
              label: 'Generation Time',
              value: '< 30s',
              description: 'Average build time',
              icon: 'clock'
            },
            {
              label: 'User Satisfaction',
              value: '99%',
              description: 'Happy customers',
              icon: 'star'
            },
            {
              label: 'Components',
              value: '500+',
              description: 'Professional templates',
              icon: 'award'
            }
          ],
          features: [
            'Natural language website generation',
            'Professional component library',
            'Real-time editing and customization',
            'SEO optimization built-in',
            'Responsive design by default',
            'One-click deployment'
          ],
          testimonial: {
            quote: 'Nexite has completely transformed how we approach web development. What used to take weeks now takes minutes.',
            author: 'Alex Rivera',
            title: 'CTO',
            company: 'TechFlow'
          },
          awards: [
            {
              title: 'AI Innovation Award',
              organization: 'TechCrunch Disrupt',
              year: 2024,
              category: 'Innovation'
            }
          ],
          type: 'saas',
          status: 'published',
          featured: true
        },
        {
          id: 'component-library',
          title: 'Component Library',
          subtitle: 'Professional UI Components',
          description: 'A comprehensive library of 500+ professional components for modern web development.',
          category: 'UI Library',
          tags: ['Components', 'React', 'TypeScript', 'Design System'],
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Storybook', 'Figma'],
          images: [
            {
              id: 'components-1',
              src: '/nexite/components-overview.jpg',
              alt: 'Components overview',
              title: 'Component Overview',
              featured: true
            }
          ],
          thumbnail: '/nexite/components-thumbnail.jpg',
          url: 'https://components.nexite.com',
          timeline: {
            duration: '8 months',
            status: 'completed'
          },
          metrics: [
            {
              label: 'Components',
              value: '500+',
              description: 'Ready to use',
              icon: 'star'
            },
            {
              label: 'Downloads',
              value: '50K+',
              description: 'Monthly downloads',
              icon: 'trending-up'
            }
          ],
          type: 'web-app',
          status: 'published',
          featured: true
        },
        {
          id: 'e-commerce-template',
          title: 'E-commerce Template',
          subtitle: 'Modern Shopping Experience',
          description: 'A fully-featured e-commerce template with advanced filtering, cart management, and checkout flow.',
          category: 'Template',
          tags: ['E-commerce', 'Template', 'React', 'Stripe'],
          technologies: ['Next.js', 'React', 'Stripe', 'Sanity CMS', 'Tailwind CSS'],
          images: [
            {
              id: 'ecommerce-template-1',
              src: '/nexite/ecommerce-template.jpg',
              alt: 'E-commerce template',
              title: 'E-commerce Template',
              featured: true
            }
          ],
          thumbnail: '/nexite/ecommerce-template-thumbnail.jpg',
          demoUrl: 'https://ecommerce-template.nexite.com',
          timeline: {
            duration: '2 months',
            status: 'completed'
          },
          type: 'website',
          status: 'published',
          featured: false
        },
        {
          id: 'portfolio-template',
          title: 'Portfolio Template',
          subtitle: 'Creative Showcase',
          description: 'A stunning portfolio template perfect for designers, developers, and creative professionals.',
          category: 'Template',
          tags: ['Portfolio', 'Creative', 'Template'],
          technologies: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
          images: [
            {
              id: 'portfolio-template-1',
              src: '/nexite/portfolio-template.jpg',
              alt: 'Portfolio template',
              title: 'Portfolio Template',
              featured: true
            }
          ],
          thumbnail: '/nexite/portfolio-template-thumbnail.jpg',
          demoUrl: 'https://portfolio-template.nexite.com',
          timeline: {
            duration: '1 month',
            status: 'completed'
          },
          type: 'website',
          status: 'published',
          featured: false
        }
      ],
      
      categories: [
        {
          id: 'ai-technology',
          name: 'AI Technology',
          description: 'AI-powered tools and platforms',
          icon: 'lightbulb',
          count: 1
        },
        {
          id: 'ui-library',
          name: 'UI Library',
          description: 'Component libraries and design systems',
          icon: 'code',
          count: 1
        },
        {
          id: 'template',
          name: 'Templates',
          description: 'Website and app templates',
          icon: 'star',
          count: 2
        }
      ],
      
      variant: 'featured',
      style: 'modern',
      theme: 'primary',
      showCategories: true,
      showTags: true,
      showSearch: true,
      enableFiltering: true,
      enableLightbox: true,
      showProjectDetails: true,
      showClientInfo: false,
      showTechnologies: true,
      showMetrics: true,
      showTestimonials: true,
      columnsPerRow: 3,
      itemAspectRatio: 'landscape',
      maxWidth: 'xl',
      
      spacing: {
        section: 'normal',
        items: 'normal'
      },
      
      analytics: {
        trackProjectView: true,
        trackImageView: true,
        trackFilterUsage: true,
        trackLightboxUsage: true
      }
    },
    containerClasses: 'min-h-screen bg-background flex flex-col',
    description: 'Professional portfolio and gallery section with project showcases, filtering, and lightbox functionality'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['portfolio', 'gallery', 'projects', 'showcase', 'creative', 'work', 'professional']
};

export default portfolioComponent;

// Export types for external use
export type { 
  PortfolioProps, 
  PortfolioProject,
  GalleryImage,
  PortfolioCategory,
  PortfolioVariant, 
  PortfolioStyle, 
  PortfolioTheme
} from './types';
export { portfolioVariants } from './variants';
export { portfolioTemplate } from './template';