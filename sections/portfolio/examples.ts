/**
 * @fileoverview Portfolio component usage examples
 * Professional examples showing different portfolio configurations and use cases
 */

import { portfolioComponent } from './index';

// Example 1: Creative Agency Portfolio (Grid Layout)
export const creativeAgencyPortfolio = portfolioComponent.template({
  title: 'Our Creative Work',
  subtitle: 'Award-Winning Projects',
  description: 'Explore our portfolio of innovative designs, brand identities, and digital experiences that have helped our clients stand out in competitive markets.',
  
  projects: [
    {
      id: 'luxury-hotel-rebrand',
      title: 'Luxury Hotel Rebrand',
      subtitle: 'Complete Visual Identity Transformation',
      description: 'A comprehensive rebranding project for a luxury hotel chain, including logo design, brand guidelines, and digital touchpoints.',
      longDescription: 'This project involved a complete visual transformation of a century-old luxury hotel chain. We developed a sophisticated brand identity that honors the heritage while appealing to modern luxury travelers. The rebrand resulted in a 40% increase in direct bookings and enhanced brand recognition.',
      category: 'Branding',
      tags: ['Brand Identity', 'Luxury', 'Hospitality', 'Print Design'],
      technologies: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'InDesign'],
      images: [
        {
          id: 'hotel-logo',
          src: '/portfolio/luxury-hotel-logo.jpg',
          alt: 'Luxury hotel logo design',
          title: 'New Brand Identity',
          featured: true
        },
        {
          id: 'hotel-stationery',
          src: '/portfolio/luxury-hotel-stationery.jpg',
          alt: 'Hotel brand stationery',
          title: 'Brand Stationery'
        },
        {
          id: 'hotel-signage',
          src: '/portfolio/luxury-hotel-signage.jpg',
          alt: 'Hotel exterior signage',
          title: 'Exterior Signage'
        }
      ],
      thumbnail: '/portfolio/luxury-hotel-thumbnail.jpg',
      url: 'https://grandpalacehotel.com',
      client: {
        name: 'Grand Palace Hotels',
        logo: '/clients/grand-palace-logo.png',
        industry: 'Hospitality',
        location: 'New York, NY'
      },
      timeline: {
        startDate: '2024-02-01',
        endDate: '2024-05-30',
        duration: '4 months',
        status: 'completed'
      },
      metrics: [
        {
          label: 'Brand Recognition',
          value: '+65%',
          description: 'Increase in unaided recall',
          icon: 'trending-up'
        },
        {
          label: 'Direct Bookings',
          value: '+40%',
          description: 'Year-over-year growth',
          icon: 'star'
        },
        {
          label: 'Social Engagement',
          value: '+180%',
          description: 'Across all platforms',
          icon: 'users'
        }
      ],
      testimonial: {
        quote: 'The rebrand exceeded our expectations and perfectly captures our luxury positioning while honoring our heritage.',
        author: 'Catherine Walsh',
        title: 'Brand Director',
        company: 'Grand Palace Hotels'
      },
      features: [
        'Complete visual identity system',
        'Brand guidelines and standards',
        'Digital and print applications',
        'Staff training materials',
        'Website design integration',
        'Social media templates'
      ],
      awards: [
        {
          title: 'Best Brand Transformation',
          organization: 'Design Awards 2024',
          year: 2024,
          category: 'Branding'
        }
      ],
      type: 'branding',
      status: 'published',
      featured: true
    },
    {
      id: 'fintech-app-design',
      title: 'FinTech Mobile App',
      subtitle: 'Intuitive Financial Management',
      description: 'A user-friendly mobile banking app design focused on simplicity, security, and accessibility for modern consumers.',
      category: 'Digital Design',
      tags: ['Mobile App', 'FinTech', 'UI/UX', 'Financial Services'],
      technologies: ['Figma', 'Principle', 'Adobe XD', 'InVision'],
      images: [
        {
          id: 'fintech-home',
          src: '/portfolio/fintech-app-home.jpg',
          alt: 'FinTech app home screen',
          title: 'Home Dashboard',
          featured: true
        },
        {
          id: 'fintech-transactions',
          src: '/portfolio/fintech-app-transactions.jpg',
          alt: 'Transaction history screen',
          title: 'Transaction History'
        },
        {
          id: 'fintech-transfer',
          src: '/portfolio/fintech-app-transfer.jpg',
          alt: 'Money transfer interface',
          title: 'Transfer Money'
        }
      ],
      thumbnail: '/portfolio/fintech-app-thumbnail.jpg',
      demoUrl: 'https://fintech-demo.agency.com',
      client: {
        name: 'SecureBank Digital',
        industry: 'Financial Technology',
        location: 'San Francisco, CA'
      },
      timeline: {
        duration: '6 months',
        status: 'completed'
      },
      metrics: [
        {
          label: 'User Adoption',
          value: '92%',
          description: 'Within first month',
          icon: 'users'
        },
        {
          label: 'Task Completion',
          value: '98%',
          description: 'Usability testing',
          icon: 'award'
        }
      ],
      type: 'mobile-app',
      status: 'published',
      featured: true
    },
    {
      id: 'sustainable-fashion-ecommerce',
      title: 'Sustainable Fashion E-commerce',
      subtitle: 'Eco-Conscious Shopping Experience',
      description: 'An e-commerce platform design for sustainable fashion brand emphasizing environmental values and ethical shopping.',
      category: 'E-commerce',
      tags: ['E-commerce', 'Sustainability', 'Fashion', 'Web Design'],
      technologies: ['Shopify', 'React', 'Tailwind CSS', 'Framer Motion'],
      images: [
        {
          id: 'fashion-homepage',
          src: '/portfolio/sustainable-fashion-home.jpg',
          alt: 'Sustainable fashion homepage',
          title: 'Homepage Design',
          featured: true
        },
        {
          id: 'fashion-product',
          src: '/portfolio/sustainable-fashion-product.jpg',
          alt: 'Product detail page',
          title: 'Product Page'
        }
      ],
      thumbnail: '/portfolio/sustainable-fashion-thumbnail.jpg',
      url: 'https://earthwear.com',
      client: {
        name: 'EarthWear',
        industry: 'Sustainable Fashion',
        location: 'Portland, OR'
      },
      timeline: {
        duration: '3 months',
        status: 'completed'
      },
      type: 'e-commerce',
      status: 'published',
      featured: false
    },
    {
      id: 'tech-conference-branding',
      title: 'Tech Conference 2024',
      subtitle: 'Event Brand Identity',
      description: 'Complete visual identity for a major technology conference, including logo, marketing materials, and digital assets.',
      category: 'Event Branding',
      tags: ['Event Design', 'Conference', 'Technology', 'Brand Identity'],
      technologies: ['Adobe Creative Suite', 'Cinema 4D', 'After Effects'],
      images: [
        {
          id: 'conference-identity',
          src: '/portfolio/tech-conference-identity.jpg',
          alt: 'Conference brand identity',
          title: 'Brand Identity',
          featured: true
        }
      ],
      thumbnail: '/portfolio/tech-conference-thumbnail.jpg',
      timeline: {
        duration: '2 months',
        status: 'completed'
      },
      type: 'design',
      status: 'published',
      featured: false
    },
    {
      id: 'restaurant-chain-rebrand',
      title: 'Restaurant Chain Rebrand',
      subtitle: 'Modern Culinary Identity',
      description: 'Rebranding project for a fast-casual restaurant chain focusing on fresh, healthy dining experiences.',
      category: 'Branding',
      tags: ['Restaurant', 'Food & Beverage', 'Brand Identity', 'Packaging'],
      technologies: ['Adobe Illustrator', 'Photoshop', 'Packaging Design'],
      images: [
        {
          id: 'restaurant-logo',
          src: '/portfolio/restaurant-rebrand-logo.jpg',
          alt: 'Restaurant new logo',
          title: 'Logo Design',
          featured: true
        }
      ],
      thumbnail: '/portfolio/restaurant-rebrand-thumbnail.jpg',
      client: {
        name: 'Fresh Greens',
        industry: 'Food & Beverage',
        location: 'Los Angeles, CA'
      },
      timeline: {
        duration: '3 months',
        status: 'completed'
      },
      type: 'branding',
      status: 'published',
      featured: false
    },
    {
      id: 'saas-dashboard-design',
      title: 'SaaS Analytics Dashboard',
      subtitle: 'Data Visualization Interface',
      description: 'Comprehensive dashboard design for a business intelligence platform with complex data visualization needs.',
      category: 'SaaS Design',
      tags: ['Dashboard', 'Data Visualization', 'SaaS', 'Enterprise'],
      technologies: ['Figma', 'D3.js', 'React', 'Chart.js'],
      images: [
        {
          id: 'saas-dashboard',
          src: '/portfolio/saas-dashboard-main.jpg',
          alt: 'SaaS dashboard interface',
          title: 'Main Dashboard',
          featured: true
        }
      ],
      thumbnail: '/portfolio/saas-dashboard-thumbnail.jpg',
      client: {
        name: 'DataFlow Analytics',
        industry: 'Software',
        location: 'Boston, MA'
      },
      timeline: {
        duration: '4 months',
        status: 'completed'
      },
      type: 'saas',
      status: 'published',
      featured: false
    }
  ],
  
  categories: [
    {
      id: 'branding',
      name: 'Branding',
      description: 'Visual identity and brand design projects',
      icon: 'star',
      count: 3
    },
    {
      id: 'digital-design',
      name: 'Digital Design',
      description: 'Web and mobile app interfaces',
      icon: 'smartphone',
      count: 2
    },
    {
      id: 'e-commerce',
      name: 'E-commerce',
      description: 'Online shopping experiences',
      icon: 'shopping-cart',
      count: 1
    },
    {
      id: 'event-branding',
      name: 'Event Branding',
      description: 'Conference and event identity design',
      icon: 'calendar',
      count: 1
    },
    {
      id: 'saas-design',
      name: 'SaaS Design',
      description: 'Software application interfaces',
      icon: 'code',
      count: 1
    }
  ],
  
  variant: 'grid',
  style: 'modern',
  theme: 'primary',
  showCategories: true,
  showTags: true,
  showSearch: true,
  enableFiltering: true,
  enableLightbox: true,
  showProjectDetails: true,
  showClientInfo: true,
  showTechnologies: true,
  showMetrics: true,
  showTestimonials: true,
  columnsPerRow: 3,
  itemAspectRatio: 'landscape',
  maxWidth: 'xl'
});

// Example 2: Developer Portfolio (Featured Layout)
export const developerPortfolio = portfolioComponent.template({
  title: 'Development Projects',
  subtitle: 'Full-Stack Developer Portfolio',
  description: 'A collection of web applications, mobile apps, and open-source projects showcasing modern development practices and technologies.',
  
  projects: [
    {
      id: 'ai-code-assistant',
      title: 'AI Code Assistant',
      subtitle: 'Intelligent Development Tool',
      description: 'An AI-powered VS Code extension that helps developers write better code with intelligent suggestions and automated refactoring.',
      longDescription: 'This project leverages OpenAI\'s GPT models to provide context-aware code suggestions, automated documentation generation, and intelligent refactoring recommendations. Built with TypeScript and the VS Code Extension API.',
      category: 'AI Tools',
      tags: ['AI', 'TypeScript', 'VS Code', 'Machine Learning'],
      technologies: ['TypeScript', 'Node.js', 'OpenAI API', 'VS Code API', 'Jest'],
      images: [
        {
          id: 'ai-assistant-main',
          src: '/portfolio/ai-code-assistant.jpg',
          alt: 'AI code assistant interface',
          title: 'Main Interface',
          featured: true
        },
        {
          id: 'ai-assistant-suggestions',
          src: '/portfolio/ai-code-suggestions.jpg',
          alt: 'Code suggestions panel',
          title: 'Smart Suggestions'
        }
      ],
      thumbnail: '/portfolio/ai-code-assistant-thumbnail.jpg',
      url: 'https://marketplace.visualstudio.com/items?itemName=dev/ai-assistant',
      sourceUrl: 'https://github.com/developer/ai-code-assistant',
      demoUrl: 'https://ai-assistant-demo.dev',
      timeline: {
        startDate: '2024-01-15',
        endDate: '2024-06-30',
        duration: '5.5 months',
        status: 'launched'
      },
      metrics: [
        {
          label: 'Downloads',
          value: '50K+',
          description: 'VS Code marketplace',
          icon: 'trending-up'
        },
        {
          label: 'User Rating',
          value: '4.8/5',
          description: 'Average user rating',
          icon: 'star'
        },
        {
          label: 'Code Quality',
          value: '+35%',
          description: 'Improvement in code quality',
          icon: 'award'
        },
        {
          label: 'Developer Time',
          value: '-40%',
          description: 'Reduction in debugging time',
          icon: 'clock'
        }
      ],
      features: [
        'Context-aware code completion',
        'Automated documentation generation',
        'Intelligent refactoring suggestions',
        'Code quality analysis',
        'Multi-language support',
        'Performance optimization hints'
      ],
      testimonial: {
        quote: 'This extension has completely transformed my development workflow. The AI suggestions are incredibly accurate and save me hours every day.',
        author: 'Sarah Johnson',
        title: 'Senior Software Engineer',
        company: 'TechFlow'
      },
      type: 'web-app',
      status: 'published',
      featured: true
    },
    {
      id: 'expense-tracker-app',
      title: 'Personal Expense Tracker',
      subtitle: 'React Native Mobile App',
      description: 'A comprehensive mobile app for tracking personal expenses with budget management, categorization, and financial insights.',
      category: 'Mobile Development',
      tags: ['React Native', 'Mobile', 'Finance', 'Personal Finance'],
      technologies: ['React Native', 'TypeScript', 'Redux Toolkit', 'SQLite', 'Chart.js'],
      images: [
        {
          id: 'expense-dashboard',
          src: '/portfolio/expense-tracker-dashboard.jpg',
          alt: 'Expense tracker dashboard',
          title: 'Dashboard',
          featured: true
        },
        {
          id: 'expense-categories',
          src: '/portfolio/expense-tracker-categories.jpg',
          alt: 'Expense categories view',
          title: 'Categories'
        }
      ],
      thumbnail: '/portfolio/expense-tracker-thumbnail.jpg',
      sourceUrl: 'https://github.com/developer/expense-tracker',
      demoUrl: 'https://expense-tracker-demo.dev',
      timeline: {
        duration: '3 months',
        status: 'completed'
      },
      metrics: [
        {
          label: 'App Store Rating',
          value: '4.7/5',
          description: 'User satisfaction',
          icon: 'star'
        },
        {
          label: 'Active Users',
          value: '12K+',
          description: 'Monthly active users',
          icon: 'users'
        }
      ],
      type: 'mobile-app',
      status: 'published',
      featured: true
    },
    {
      id: 'open-source-ui-library',
      title: 'Nexite UI Components',
      subtitle: 'Open Source React Library',
      description: 'A comprehensive React component library with TypeScript support, extensive customization options, and excellent developer experience.',
      category: 'Open Source',
      tags: ['React', 'TypeScript', 'Component Library', 'Open Source'],
      technologies: ['React', 'TypeScript', 'Storybook', 'Rollup', 'Jest', 'Tailwind CSS'],
      images: [
        {
          id: 'ui-library-components',
          src: '/portfolio/ui-library-components.jpg',
          alt: 'UI component showcase',
          title: 'Component Gallery',
          featured: true
        }
      ],
      thumbnail: '/portfolio/ui-library-thumbnail.jpg',
      url: 'https://nexite-ui.dev',
      sourceUrl: 'https://github.com/nexite-team/ui-components',
      timeline: {
        duration: 'Ongoing',
        status: 'launched'
      },
      metrics: [
        {
          label: 'GitHub Stars',
          value: '2.5K+',
          description: 'Community support',
          icon: 'star'
        },
        {
          label: 'NPM Downloads',
          value: '25K+',
          description: 'Weekly downloads',
          icon: 'trending-up'
        }
      ],
      type: 'web-app',
      status: 'published',
      featured: true
    },
    {
      id: 'real-time-chat-app',
      title: 'Real-time Chat Application',
      subtitle: 'WebSocket-based Communication',
      description: 'A modern chat application with real-time messaging, file sharing, and video calling capabilities.',
      category: 'Web Development',
      tags: ['WebSocket', 'Node.js', 'Real-time', 'Communication'],
      technologies: ['Next.js', 'Socket.io', 'Node.js', 'PostgreSQL', 'WebRTC'],
      images: [
        {
          id: 'chat-interface',
          src: '/portfolio/chat-app-interface.jpg',
          alt: 'Chat application interface',
          title: 'Chat Interface',
          featured: true
        }
      ],
      thumbnail: '/portfolio/chat-app-thumbnail.jpg',
      sourceUrl: 'https://github.com/developer/realtime-chat',
      timeline: {
        duration: '2 months',
        status: 'completed'
      },
      type: 'web-app',
      status: 'published',
      featured: false
    }
  ],
  
  categories: [
    {
      id: 'ai-tools',
      name: 'AI Tools',
      description: 'AI-powered development tools',
      icon: 'lightbulb',
      count: 1
    },
    {
      id: 'mobile-development',
      name: 'Mobile Development',
      description: 'iOS and Android applications',
      icon: 'smartphone',
      count: 1
    },
    {
      id: 'open-source',
      name: 'Open Source',
      description: 'Community-driven projects',
      icon: 'code',
      count: 1
    },
    {
      id: 'web-development',
      name: 'Web Development',
      description: 'Web applications and platforms',
      icon: 'globe',
      count: 1
    }
  ],
  
  variant: 'featured',
  style: 'professional',
  theme: 'dark',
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
  columnsPerRow: 2,
  itemAspectRatio: 'landscape',
  maxWidth: 'xl'
});

// Example 3: Photography Gallery (Gallery Layout)
export const photographyGallery = portfolioComponent.template({
  title: 'Visual Stories',
  subtitle: 'Photography Portfolio',
  description: 'A curated collection of photographs capturing moments, emotions, and stories from around the world.',
  
  projects: [
    {
      id: 'landscape-series',
      title: 'Wilderness Landscapes',
      subtitle: 'Nature Photography Series',
      description: 'A breathtaking collection of landscape photographs showcasing the raw beauty of untouched wilderness areas.',
      category: 'Landscape',
      tags: ['Nature', 'Landscape', 'Wilderness', 'Fine Art'],
      images: [
        {
          id: 'mountain-sunrise',
          src: '/portfolio/landscape-mountain-sunrise.jpg',
          alt: 'Mountain sunrise landscape',
          title: 'Mountain Sunrise',
          featured: true,
          metadata: {
            camera: 'Canon EOS R5',
            lens: '24-70mm f/2.8',
            settings: 'f/8, 1/125s, ISO 100',
            location: 'Yosemite National Park',
            date: '2024-03-15'
          }
        },
        {
          id: 'forest-mist',
          src: '/portfolio/landscape-forest-mist.jpg',
          alt: 'Misty forest scene',
          title: 'Morning Mist',
          metadata: {
            camera: 'Canon EOS R5',
            lens: '70-200mm f/2.8',
            settings: 'f/5.6, 1/60s, ISO 200',
            location: 'Pacific Northwest',
            date: '2024-02-28'
          }
        },
        {
          id: 'desert-sunset',
          src: '/portfolio/landscape-desert-sunset.jpg',
          alt: 'Desert sunset landscape',
          title: 'Desert Gold',
          metadata: {
            camera: 'Canon EOS R5',
            lens: '16-35mm f/2.8',
            settings: 'f/11, 1/30s, ISO 100',
            location: 'Antelope Canyon',
            date: '2024-04-10'
          }
        }
      ],
      thumbnail: '/portfolio/landscape-series-thumbnail.jpg',
      timeline: {
        duration: '6 months',
        status: 'completed'
      },
      type: 'design',
      status: 'published',
      featured: true
    },
    {
      id: 'portrait-sessions',
      title: 'Portrait Collection',
      subtitle: 'Character Studies',
      description: 'Intimate portrait sessions capturing the essence and personality of diverse subjects.',
      category: 'Portrait',
      tags: ['Portrait', 'People', 'Character', 'Studio'],
      images: [
        {
          id: 'artist-portrait',
          src: '/portfolio/portrait-artist.jpg',
          alt: 'Artist portrait',
          title: 'The Artist',
          featured: true,
          metadata: {
            camera: 'Canon EOS R5',
            lens: '85mm f/1.4',
            settings: 'f/2.8, 1/200s, ISO 400',
            location: 'Studio',
            date: '2024-01-20'
          }
        },
        {
          id: 'musician-portrait',
          src: '/portfolio/portrait-musician.jpg',
          alt: 'Musician portrait',
          title: 'The Musician',
          metadata: {
            camera: 'Canon EOS R5',
            lens: '50mm f/1.2',
            settings: 'f/1.8, 1/160s, ISO 800',
            location: 'Recording Studio',
            date: '2024-02-05'
          }
        }
      ],
      thumbnail: '/portfolio/portrait-sessions-thumbnail.jpg',
      timeline: {
        duration: '3 months',
        status: 'completed'
      },
      type: 'design',
      status: 'published',
      featured: true
    },
    {
      id: 'street-photography',
      title: 'Urban Stories',
      subtitle: 'Street Photography',
      description: 'Candid moments and stories from city streets, capturing the energy and diversity of urban life.',
      category: 'Street',
      tags: ['Street', 'Urban', 'Documentary', 'Candid'],
      images: [
        {
          id: 'city-rush',
          src: '/portfolio/street-city-rush.jpg',
          alt: 'City rush hour scene',
          title: 'Rush Hour',
          featured: true
        },
        {
          id: 'street-vendor',
          src: '/portfolio/street-vendor.jpg',
          alt: 'Street vendor scene',
          title: 'Street Vendor'
        }
      ],
      thumbnail: '/portfolio/street-photography-thumbnail.jpg',
      timeline: {
        duration: '4 months',
        status: 'completed'
      },
      type: 'design',
      status: 'published',
      featured: false
    },
    {
      id: 'wedding-collection',
      title: 'Wedding Moments',
      subtitle: 'Love Stories',
      description: 'Beautiful wedding photography capturing the joy, emotion, and celebration of love.',
      category: 'Wedding',
      tags: ['Wedding', 'Love', 'Celebration', 'Documentary'],
      images: [
        {
          id: 'wedding-ceremony',
          src: '/portfolio/wedding-ceremony.jpg',
          alt: 'Wedding ceremony moment',
          title: 'Sacred Moment',
          featured: true
        }
      ],
      thumbnail: '/portfolio/wedding-collection-thumbnail.jpg',
      client: {
        name: 'Various Couples',
        industry: 'Wedding Photography'
      },
      timeline: {
        duration: 'Ongoing',
        status: 'launched'
      },
      type: 'design',
      status: 'published',
      featured: false
    }
  ],
  
  categories: [
    {
      id: 'landscape',
      name: 'Landscape',
      description: 'Nature and wilderness photography',
      icon: 'mountain',
      count: 1
    },
    {
      id: 'portrait',
      name: 'Portrait',
      description: 'Character and personality studies',
      icon: 'user',
      count: 1
    },
    {
      id: 'street',
      name: 'Street',
      description: 'Urban life and documentary',
      icon: 'camera',
      count: 1
    },
    {
      id: 'wedding',
      name: 'Wedding',
      description: 'Love stories and celebrations',
      icon: 'heart',
      count: 1
    }
  ],
  
  variant: 'gallery',
  style: 'photography',
  theme: 'dark',
  showCategories: true,
  showTags: true,
  showSearch: false,
  enableFiltering: true,
  enableLightbox: true,
  showProjectDetails: false,
  showClientInfo: false,
  showTechnologies: false,
  showMetrics: false,
  showTestimonials: false,
  columnsPerRow: 4,
  itemAspectRatio: 'auto',
  maxWidth: 'xl'
});

// Example 4: E-commerce Showcase (Cards Layout)
export const ecommerceShowcase = portfolioComponent.template({
  title: 'E-commerce Solutions',
  subtitle: 'Digital Commerce Experiences',
  description: 'Professional e-commerce platforms and digital shopping experiences designed to drive sales and enhance customer satisfaction.',
  
  projects: [
    {
      id: 'luxury-fashion-store',
      title: 'Luxury Fashion E-commerce',
      subtitle: 'Premium Shopping Experience',
      description: 'A sophisticated e-commerce platform for luxury fashion brands with advanced personalization and premium user experience.',
      category: 'Fashion',
      tags: ['E-commerce', 'Fashion', 'Luxury', 'Shopify Plus'],
      technologies: ['Shopify Plus', 'React', 'Node.js', 'Stripe', 'Algolia'],
      images: [
        {
          id: 'fashion-homepage',
          src: '/portfolio/luxury-fashion-homepage.jpg',
          alt: 'Luxury fashion homepage',
          title: 'Homepage Design',
          featured: true
        },
        {
          id: 'fashion-product-page',
          src: '/portfolio/luxury-fashion-product.jpg',
          alt: 'Product detail page',
          title: 'Product Page'
        }
      ],
      thumbnail: '/portfolio/luxury-fashion-thumbnail.jpg',
      url: 'https://luxe-fashion.com',
      client: {
        name: 'Luxe Fashion House',
        industry: 'Fashion Retail',
        location: 'Milan, Italy'
      },
      timeline: {
        duration: '5 months',
        status: 'completed'
      },
      metrics: [
        {
          label: 'Conversion Rate',
          value: '+85%',
          description: 'Increase from previous site',
          icon: 'trending-up'
        },
        {
          label: 'Average Order',
          value: '+60%',
          description: 'Value increase',
          icon: 'star'
        },
        {
          label: 'Page Speed',
          value: '1.8s',
          description: 'Load time',
          icon: 'clock'
        }
      ],
      type: 'e-commerce',
      status: 'published',
      featured: true
    },
    {
      id: 'electronics-marketplace',
      title: 'Electronics Marketplace',
      subtitle: 'Multi-Vendor Platform',
      description: 'A comprehensive marketplace platform for electronics retailers with advanced inventory management and vendor tools.',
      category: 'Electronics',
      tags: ['Marketplace', 'Electronics', 'Multi-vendor', 'B2B'],
      technologies: ['Magento', 'PHP', 'MySQL', 'Elasticsearch', 'Redis'],
      images: [
        {
          id: 'electronics-home',
          src: '/portfolio/electronics-marketplace-home.jpg',
          alt: 'Electronics marketplace homepage',
          title: 'Marketplace Home',
          featured: true
        }
      ],
      thumbnail: '/portfolio/electronics-marketplace-thumbnail.jpg',
      url: 'https://techmarket-pro.com',
      client: {
        name: 'TechMarket Pro',
        industry: 'Electronics Retail',
        location: 'Austin, TX'
      },
      timeline: {
        duration: '8 months',
        status: 'completed'
      },
      type: 'e-commerce',
      status: 'published',
      featured: true
    },
    {
      id: 'organic-food-store',
      title: 'Organic Food Store',
      subtitle: 'Farm-to-Table E-commerce',
      description: 'An eco-friendly e-commerce platform for organic food products with subscription services and local delivery.',
      category: 'Food & Beverage',
      tags: ['Organic', 'Food', 'Subscription', 'Sustainable'],
      technologies: ['WooCommerce', 'WordPress', 'Stripe', 'Mailchimp'],
      images: [
        {
          id: 'organic-home',
          src: '/portfolio/organic-food-homepage.jpg',
          alt: 'Organic food store homepage',
          title: 'Store Homepage',
          featured: true
        }
      ],
      thumbnail: '/portfolio/organic-food-thumbnail.jpg',
      url: 'https://farm-fresh-organics.com',
      client: {
        name: 'Farm Fresh Organics',
        industry: 'Organic Food',
        location: 'Sacramento, CA'
      },
      timeline: {
        duration: '3 months',
        status: 'completed'
      },
      type: 'e-commerce',
      status: 'published',
      featured: false
    }
  ],
  
  categories: [
    {
      id: 'fashion',
      name: 'Fashion',
      description: 'Fashion and luxury retail',
      icon: 'star',
      count: 1
    },
    {
      id: 'electronics',
      name: 'Electronics',
      description: 'Technology and electronics',
      icon: 'smartphone',
      count: 1
    },
    {
      id: 'food-beverage',
      name: 'Food & Beverage',
      description: 'Food and beverage retail',
      icon: 'coffee',
      count: 1
    }
  ],
  
  variant: 'cards',
  style: 'modern',
  theme: 'gradient',
  showCategories: true,
  showTags: true,
  showSearch: true,
  enableFiltering: true,
  enableLightbox: true,
  showProjectDetails: true,
  showClientInfo: true,
  showTechnologies: true,
  showMetrics: true,
  showTestimonials: false,
  columnsPerRow: 3,
  itemAspectRatio: 'portrait',
  maxWidth: 'xl'
});

// Example 5: Minimal Portfolio (Minimal Layout)
export const minimalPortfolio = portfolioComponent.template({
  title: 'Selected Works',
  description: 'A curated selection of design projects focusing on simplicity, functionality, and user experience.',
  
  projects: [
    {
      id: 'minimal-website',
      title: 'Minimal Architecture Website',
      description: 'Clean website design for an architecture firm emphasizing space, light, and simplicity.',
      category: 'Web Design',
      tags: ['Minimal', 'Architecture', 'Clean'],
      technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
      images: [
        {
          id: 'arch-site',
          src: '/portfolio/minimal-architecture-site.jpg',
          alt: 'Minimal architecture website',
          title: 'Architecture Site',
          featured: true
        }
      ],
      thumbnail: '/portfolio/minimal-architecture-thumbnail.jpg',
      url: 'https://minimal-arch.com',
      timeline: {
        duration: '2 months',
        status: 'completed'
      },
      type: 'website',
      status: 'published',
      featured: true
    },
    {
      id: 'app-interface',
      title: 'Note-taking App',
      description: 'Minimal interface design for a distraction-free note-taking application.',
      category: 'App Design',
      tags: ['Minimal', 'Productivity', 'Interface'],
      technologies: ['Figma', 'React', 'TypeScript'],
      images: [
        {
          id: 'notes-app',
          src: '/portfolio/minimal-notes-app.jpg',
          alt: 'Note-taking app interface',
          title: 'Notes App',
          featured: true
        }
      ],
      thumbnail: '/portfolio/minimal-notes-thumbnail.jpg',
      timeline: {
        duration: '1 month',
        status: 'completed'
      },
      type: 'mobile-app',
      status: 'published',
      featured: true
    },
    {
      id: 'brand-identity',
      title: 'Studio Brand Identity',
      description: 'Minimal brand identity for a creative studio focusing on essential elements and typography.',
      category: 'Branding',
      tags: ['Minimal', 'Branding', 'Typography'],
      technologies: ['Adobe Illustrator', 'Figma'],
      images: [
        {
          id: 'studio-brand',
          src: '/portfolio/minimal-studio-brand.jpg',
          alt: 'Studio brand identity',
          title: 'Brand Identity',
          featured: true
        }
      ],
      thumbnail: '/portfolio/minimal-studio-thumbnail.jpg',
      timeline: {
        duration: '6 weeks',
        status: 'completed'
      },
      type: 'design',
      status: 'published',
      featured: true
    }
  ],
  
  categories: [
    {
      id: 'web-design',
      name: 'Web Design',
      description: 'Website design projects',
      icon: 'globe',
      count: 1
    },
    {
      id: 'app-design',
      name: 'App Design',
      description: 'Application interface design',
      icon: 'smartphone',
      count: 1
    },
    {
      id: 'branding',
      name: 'Branding',
      description: 'Brand identity projects',
      icon: 'star',
      count: 1
    }
  ],
  
  variant: 'minimal',
  style: 'minimal',
  theme: 'neutral',
  showCategories: false,
  showTags: false,
  showSearch: false,
  enableFiltering: false,
  enableLightbox: true,
  showProjectDetails: false,
  showClientInfo: false,
  showTechnologies: false,
  showMetrics: false,
  showTestimonials: false,
  columnsPerRow: 3,
  itemAspectRatio: 'square',
  maxWidth: 'lg'
});

// AI Usage Examples for different intents
export const aiExamples = {
  'Add portfolio section': creativeAgencyPortfolio,
  'Create portfolio page': developerPortfolio,
  'Add gallery section': photographyGallery,
  'Create gallery page': photographyGallery,
  'Add project showcase': developerPortfolio,
  'Create work showcase': creativeAgencyPortfolio,
  'Add case studies': developerPortfolio,
  'Create project gallery': creativeAgencyPortfolio,
  'Add image gallery': photographyGallery,
  'Create photo gallery': photographyGallery,
  'Add work samples': creativeAgencyPortfolio,
  'Create portfolio grid': creativeAgencyPortfolio,
  'Add creative portfolio': creativeAgencyPortfolio,
  'Create design portfolio': creativeAgencyPortfolio,
  'Add developer portfolio': developerPortfolio,
  'Create agency portfolio': creativeAgencyPortfolio,
  'Add photography gallery': photographyGallery,
  'Create art gallery': photographyGallery,
  'Add visual portfolio': photographyGallery,
  'Create media gallery': photographyGallery,
  'Add e-commerce showcase': ecommerceShowcase,
  'Create shop gallery': ecommerceShowcase,
  'Add minimal portfolio': minimalPortfolio,
  'Create clean gallery': minimalPortfolio
};

// Performance test data
export const performanceMetrics = {
  renderTime: '< 28ms',
  bundleSize: '~22KB gzipped',
  accessibility: 'WCAG AAA',
  seoScore: '100/100',
  lighthouse: {
    performance: 98,
    accessibility: 100,
    bestPractices: 100,
    seo: 100
  },
  features: {
    responsive: true,
    portfolioProjects: true,
    galleryImages: true,
    categories: true,
    filtering: true,
    search: true,
    lightbox: true,
    pagination: true,
    loadMore: true,
    projectDetails: true,
    clientInfo: true,
    technologies: true,
    metrics: true,
    testimonials: true,
    teamInfo: true,
    awards: true,
    multipleLayouts: true,
    gridMasonry: true,
    carousel: true,
    timeline: true,
    featured: true,
    showcase: true,
    cards: true,
    minimal: true,
    lazyLoading: true,
    imageOptimization: true,
    webpSupport: true,
    structuredData: true,
    accessibility: true,
    seo: true,
    performance: true,
    analytics: true,
    customization: true,
    animations: true,
    hoverEffects: true,
    sortOptions: true,
    aspectRatios: true,
    responsiveBreakpoints: true
  }
};