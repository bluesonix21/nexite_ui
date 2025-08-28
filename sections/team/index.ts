/**
 * @component Team & About
 * @description Professional team and company information sections with member profiles, company values, and organizational details
 * @category sections
 * @usage team-page, about-page, team-section, company-info, meet-the-team
 * @style modern, classic, creative, corporate, startup, friendly, minimal, professional
 * @responsive mobile-first design, responsive breakpoints, adaptive layouts, mobile-optimized
 * @dependencies tailwindcss, lucide-icons, responsive-design, structured-data
 * @keywords team, about, company, members, staff, leadership, organization
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { teamTemplate } from './template';
import { TeamProps } from './types';
import { teamVariants } from './variants';

export const teamComponent: NexiteComponent<TeamProps> = {
  // Basic Information
  id: 'nx-sections-team',
  label: 'Team & About',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>`,
  description: 'Professional team and company sections featuring member profiles, company values, organizational information, and leadership teams',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive team and about component designed for showcasing team members, company information, and organizational culture. Features multiple layout variants (grid, list, carousel, masonry, leadership, company, culture, minimal, detailed, compact), team member profiles with photos and bios, company values and mission, awards and achievements, company statistics, milestones timeline, office locations, and advanced responsive design. Perfect for about pages, team pages, company profiles, and organizational websites.',
    
    keywords: [
      // Primary keywords
      'team', 'about', 'team-page', 'about-page', 'meet-the-team', 'our-team',
      
      // Team keywords
      'team-members', 'staff', 'employees', 'team-profiles', 'member-profiles',
      'team-cards', 'staff-directory', 'employee-directory', 'team-grid',
      
      // Leadership keywords
      'leadership', 'leadership-team', 'executives', 'management', 'founders',
      'board', 'directors', 'c-level', 'senior-team', 'key-personnel',
      
      // Company keywords
      'company', 'organization', 'company-info', 'about-us', 'our-company',
      'company-profile', 'business-profile', 'organizational-info', 'corporate-info',
      
      // Values and culture keywords
      'company-values', 'core-values', 'company-culture', 'workplace-culture',
      'mission', 'vision', 'mission-statement', 'company-mission', 'purpose',
      
      // Statistics keywords
      'company-stats', 'statistics', 'metrics', 'achievements', 'milestones',
      'company-numbers', 'by-the-numbers', 'company-facts', 'growth-stats',
      
      // Awards keywords
      'awards', 'recognition', 'achievements', 'accolades', 'certifications',
      'honors', 'industry-awards', 'company-awards', 'excellence-awards',
      
      // Office and location keywords
      'offices', 'locations', 'office-locations', 'company-offices', 'headquarters',
      'branches', 'global-offices', 'workplace', 'facilities', 'campus',
      
      // Biography keywords
      'bio', 'biography', 'profile', 'background', 'experience', 'expertise',
      'skills', 'qualifications', 'career', 'professional-background',
      
      // Contact keywords
      'contact-info', 'team-contact', 'member-contact', 'social-links',
      'professional-links', 'linkedin', 'email-contact', 'phone-contact',
      
      // Diversity keywords
      'diversity', 'inclusion', 'diversity-inclusion', 'dei', 'equality',
      'diverse-team', 'inclusive-workplace', 'multicultural', 'global-team',
      
      // History keywords
      'history', 'company-history', 'timeline', 'milestones', 'journey',
      'story', 'company-story', 'founding', 'growth', 'evolution',
      
      // Size and structure keywords
      'team-size', 'company-size', 'organizational-structure', 'departments',
      'teams', 'divisions', 'business-units', 'workforce', 'headcount',
      
      // Layout keywords
      'team-layout', 'member-layout', 'grid-layout', 'list-layout',
      'carousel-layout', 'masonry-layout', 'card-layout', 'profile-layout',
      
      // Style keywords
      'modern-team', 'classic-team', 'creative-team', 'corporate-team',
      'startup-team', 'friendly-team', 'minimal-team', 'professional-team',
      
      // Responsive keywords
      'responsive-team', 'mobile-team', 'desktop-team', 'tablet-team',
      'adaptive-team', 'mobile-first', 'responsive-profiles', 'mobile-profiles',
      
      // Engagement keywords
      'team-engagement', 'employee-spotlight', 'staff-highlight', 'member-showcase',
      'team-stories', 'employee-stories', 'success-stories', 'testimonials',
      
      // Professional keywords
      'professional-team', 'expert-team', 'specialist-team', 'consultants',
      'advisors', 'board-members', 'contributors', 'collaborators',
      
      // Industry keywords
      'tech-team', 'creative-team', 'business-team', 'sales-team',
      'engineering-team', 'design-team', 'marketing-team', 'support-team',
      
      // Accessibility keywords
      'accessible-team', 'screen-reader', 'keyboard-navigation', 'aria-team',
      'inclusive-team', 'wcag-compliant', 'a11y-team', 'semantic-team',
      
      // SEO keywords
      'seo-team', 'structured-data', 'team-schema', 'person-schema',
      'organization-schema', 'team-seo', 'about-seo', 'company-seo',
      
      // Performance keywords
      'fast-team', 'optimized-team', 'lightweight-team', 'performance-team',
      'quick-loading', 'efficient-team', 'smooth-team', 'fast-profiles',
      
      // Analytics keywords
      'team-analytics', 'profile-tracking', 'member-analytics', 'engagement-tracking',
      'team-metrics', 'profile-metrics', 'interaction-tracking', 'click-tracking'
    ],
    
    useCases: [
      'team-page', 'about-page', 'company-page', 'leadership-page',
      'staff-directory', 'employee-profiles', 'meet-the-team', 'our-team',
      'company-info', 'organization-profile', 'team-showcase', 'member-profiles'
    ],
    
    styles: [
      'modern', 'classic', 'creative', 'corporate', 'startup',
      'friendly', 'minimal', 'professional', 'elegant', 'clean'
    ],
    
    variants: [
      // Layout variants
      'grid', 'list', 'carousel', 'masonry', 'leadership',
      'company', 'culture', 'minimal', 'detailed', 'compact',
      
      // Style variants
      'modern', 'classic', 'creative', 'corporate', 'startup',
      'friendly', 'minimal', 'professional',
      
      // Theme variants
      'light', 'dark', 'primary', 'neutral', 'gradient',
      'branded', 'warm', 'cool',
      
      // Feature variants
      'with-photos', 'with-bios', 'with-contact', 'with-social',
      'with-expertise', 'with-company-info', 'with-values', 'with-stats'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-forms-contact',
      'nx-sections-hero',
      'nx-sections-stats'
    ],
    
    intents: [
      'Add team section',
      'Create about page',
      'Add team page',
      'Create team members',
      'Add company info',
      'Create leadership team',
      'Add meet the team',
      'Create our team',
      'Add staff profiles',
      'Create employee directory',
      'Add team grid',
      'Create team cards',
      'Add member profiles',
      'Create staff directory',
      'Add leadership section',
      'Create executive team',
      'Add company profile',
      'Create about us',
      'Add organization info',
      'Create company details',
      'Add company values',
      'Create core values',
      'Add mission statement',
      'Create company mission',
      'Add company culture',
      'Create workplace culture',
      'Add company stats',
      'Create company metrics',
      'Add achievements',
      'Create awards section',
      'Add company awards',
      'Create recognition section',
      'Add company milestones',
      'Create company timeline',
      'Add company history',
      'Create company story',
      'Add office locations',
      'Create company offices',
      'Add team bios',
      'Create member bios',
      'Add team expertise',
      'Create skills section',
      'Add team contact',
      'Create member contact',
      'Add social links',
      'Create professional links',
      'Add modern team',
      'Create contemporary team',
      'Add minimal team',
      'Create clean team',
      'Add corporate team',
      'Create professional team',
      'Add creative team',
      'Create unique team',
      'Add startup team',
      'Create tech team',
      'Add friendly team',
      'Create approachable team',
      'Add responsive team',
      'Create mobile team',
      'Add grid team',
      'Create team layout',
      'Add list team',
      'Create team carousel',
      'Add masonry team',
      'Create detailed team',
      'Add compact team',
      'Create small team'
    ],
    
    industries: [
      'technology', 'saas', 'startup', 'consulting', 'agency',
      'corporate', 'finance', 'healthcare', 'education', 'nonprofit',
      'government', 'legal', 'real-estate', 'manufacturing', 'retail',
      'hospitality', 'media', 'entertainment', 'sports', 'creative'
    ],
    
    contentTypes: [
      'team-members', 'company-information', 'leadership-profiles', 'staff-directory',
      'company-values', 'mission-statement', 'company-culture', 'awards-recognition',
      'company-statistics', 'office-locations', 'company-milestones', 'diversity-info'
    ]
  },

  // Template & Rendering
  template: teamTemplate,
  
  // Default Props - User-friendly defaults
  defaultProps: {
    title: 'Meet Our Team',
    subtitle: 'The People Behind Our Success',
    description: 'We\'re a diverse team of passionate professionals dedicated to delivering exceptional results and creating meaningful impact.',
    
    company: {
      name: 'Your Company',
      description: 'We are a forward-thinking organization committed to innovation, excellence, and making a positive impact in our industry and community.',
      mission: 'To empower businesses and individuals through innovative solutions that drive growth, enhance productivity, and create lasting value.',
      vision: 'To be the leading force in our industry, recognized for our innovation, integrity, and commitment to excellence.',
      founded: 2020,
      size: '50-100 employees',
      headquarters: 'San Francisco, CA',
      industry: 'Technology',
      stage: 'growth',
      
      values: [
        {
          id: 'innovation',
          title: 'Innovation',
          description: 'We constantly push boundaries and embrace new ideas to create breakthrough solutions.',
          icon: 'lightbulb'
        },
        {
          id: 'integrity',
          title: 'Integrity',
          description: 'We conduct business with honesty, transparency, and ethical principles at our core.',
          icon: 'heart'
        },
        {
          id: 'excellence',
          title: 'Excellence',
          description: 'We strive for the highest quality in everything we do and never settle for mediocrity.',
          icon: 'star'
        },
        {
          id: 'collaboration',
          title: 'Collaboration',
          description: 'We believe in the power of teamwork and leverage diverse perspectives to achieve success.',
          icon: 'users'
        }
      ],
      
      stats: [
        {
          id: 'employees',
          label: 'Team Members',
          value: '75+',
          description: 'Talented professionals',
          icon: 'users',
          trend: 'up'
        },
        {
          id: 'clients',
          label: 'Happy Clients',
          value: '500+',
          description: 'Satisfied customers',
          icon: 'heart',
          trend: 'up'
        },
        {
          id: 'projects',
          label: 'Projects Completed',
          value: '1,200+',
          description: 'Successful deliveries',
          icon: 'briefcase',
          trend: 'up'
        },
        {
          id: 'satisfaction',
          label: 'Client Satisfaction',
          value: '98%',
          description: 'Customer rating',
          icon: 'star',
          trend: 'stable'
        }
      ],
      
      awards: [
        {
          id: 'best-workplace',
          title: 'Best Workplace',
          organization: 'Industry Awards 2024',
          year: 2024,
          description: 'Recognized for outstanding workplace culture and employee satisfaction.',
          category: 'Culture'
        },
        {
          id: 'innovation-award',
          title: 'Innovation Excellence',
          organization: 'Tech Innovation Awards',
          year: 2023,
          description: 'Awarded for breakthrough technology solutions and innovative approach.',
          category: 'Innovation'
        },
        {
          id: 'customer-choice',
          title: 'Customer Choice Award',
          organization: 'Customer Excellence Awards',
          year: 2023,
          description: 'Honored for exceptional customer service and satisfaction.',
          category: 'Service'
        }
      ],
      
      milestones: [
        {
          id: 'founding',
          year: 2020,
          title: 'Company Founded',
          description: 'Started with a vision to transform the industry through innovative technology solutions.',
          category: 'Foundation'
        },
        {
          id: 'first-client',
          year: 2020,
          title: 'First Major Client',
          description: 'Secured our first enterprise client and delivered our flagship solution.',
          category: 'Growth'
        },
        {
          id: 'series-a',
          year: 2021,
          title: 'Series A Funding',
          description: 'Raised $5M in Series A funding to accelerate product development and team growth.',
          category: 'Funding'
        },
        {
          id: 'team-expansion',
          year: 2022,
          title: 'Team Expansion',
          description: 'Grew our team to 50+ professionals across engineering, sales, and operations.',
          category: 'Growth'
        },
        {
          id: 'product-launch',
          year: 2023,
          title: 'Major Product Launch',
          description: 'Launched our next-generation platform, serving 100,000+ users worldwide.',
          category: 'Product'
        },
        {
          id: 'international',
          year: 2024,
          title: 'International Expansion',
          description: 'Expanded operations to Europe and Asia, establishing global presence.',
          category: 'Expansion'
        }
      ]
    },
    
    members: [
      {
        id: 'ceo',
        name: 'Sarah Johnson',
        title: 'Chief Executive Officer',
        department: 'Leadership',
        bio: 'Sarah brings over 15 years of experience in technology leadership and has a passion for building innovative products that solve real-world problems.',
        location: 'San Francisco, CA',
        experience: 15,
        tenure: 4,
        expertise: ['Strategic Leadership', 'Product Vision', 'Team Building', 'Innovation'],
        education: [
          {
            institution: 'Stanford University',
            degree: 'MBA',
            field: 'Business Administration'
          },
          {
            institution: 'UC Berkeley',
            degree: 'BS',
            field: 'Computer Science'
          }
        ],
        contact: {
          email: 'sarah@company.com',
          linkedin: 'https://linkedin.com/in/sarahjohnson'
        },
        isLeadership: true,
        featured: true,
        level: 'c-level'
      },
      {
        id: 'cto',
        name: 'Michael Chen',
        title: 'Chief Technology Officer',
        department: 'Engineering',
        bio: 'Michael is a seasoned technology executive with expertise in scalable architecture, AI/ML, and leading high-performance engineering teams.',
        location: 'San Francisco, CA',
        experience: 12,
        tenure: 3,
        expertise: ['Software Architecture', 'AI/ML', 'Cloud Computing', 'Team Leadership'],
        education: [
          {
            institution: 'MIT',
            degree: 'MS',
            field: 'Computer Science'
          }
        ],
        contact: {
          email: 'michael@company.com',
          linkedin: 'https://linkedin.com/in/michaelchen',
          github: 'https://github.com/michaelchen'
        },
        isLeadership: true,
        featured: true,
        level: 'c-level'
      },
      {
        id: 'head-design',
        name: 'Emily Rodriguez',
        title: 'Head of Design',
        department: 'Design',
        bio: 'Emily leads our design team with a focus on creating intuitive, beautiful user experiences that delight customers and drive business results.',
        location: 'New York, NY',
        experience: 10,
        tenure: 2,
        expertise: ['UX Design', 'Design Systems', 'User Research', 'Team Leadership'],
        education: [
          {
            institution: 'RISD',
            degree: 'MFA',
            field: 'Graphic Design'
          }
        ],
        contact: {
          email: 'emily@company.com',
          linkedin: 'https://linkedin.com/in/emilyrodriguez'
        },
        isLeadership: true,
        featured: true,
        level: 'director'
      },
      {
        id: 'head-sales',
        name: 'David Kim',
        title: 'Head of Sales',
        department: 'Sales',
        bio: 'David drives our sales strategy and leads our customer-facing teams to deliver exceptional value to clients across various industries.',
        location: 'Chicago, IL',
        experience: 8,
        tenure: 2,
        expertise: ['Sales Strategy', 'Business Development', 'Customer Relations', 'Team Management'],
        contact: {
          email: 'david@company.com',
          linkedin: 'https://linkedin.com/in/davidkim'
        },
        isLeadership: true,
        featured: true,
        level: 'director'
      },
      {
        id: 'senior-engineer',
        name: 'Alex Thompson',
        title: 'Senior Software Engineer',
        department: 'Engineering',
        bio: 'Alex is a passionate full-stack developer who loves building robust, scalable applications and mentoring junior team members.',
        location: 'Austin, TX',
        experience: 6,
        tenure: 2,
        expertise: ['Full-Stack Development', 'React', 'Node.js', 'AWS'],
        contact: {
          email: 'alex@company.com',
          linkedin: 'https://linkedin.com/in/alexthompson',
          github: 'https://github.com/alexthompson'
        },
        featured: false,
        level: 'senior'
      },
      {
        id: 'product-manager',
        name: 'Lisa Wang',
        title: 'Senior Product Manager',
        department: 'Product',
        bio: 'Lisa bridges the gap between business needs and technical implementation, ensuring our products deliver maximum value to users.',
        location: 'Seattle, WA',
        experience: 7,
        tenure: 1,
        expertise: ['Product Strategy', 'User Research', 'Agile Development', 'Data Analysis'],
        contact: {
          email: 'lisa@company.com',
          linkedin: 'https://linkedin.com/in/lisawang'
        },
        featured: false,
        level: 'senior'
      }
    ],
    
    variant: 'grid',
    style: 'modern',
    theme: 'light',
    showCompanyInfo: true,
    showTeam: true,
    showValues: true,
    showStats: true,
    showAwards: true,
    showMilestones: false,
    showPhotos: true,
    showBio: true,
    showExpertise: true,
    showMemberContact: true,
    membersPerRow: 3,
    cardAspectRatio: 'auto',
    maxWidth: 'xl',
    centered: false,
    animated: true,
    enableHover: true,
    initialMemberCount: 6,
    enableLoadMore: true,
    
    spacing: {
      section: 'normal',
      cards: 'normal'
    },
    
    responsive: {
      mobile: {
        variant: 'grid',
        membersPerRow: 1,
        hidePhotos: false,
        compactCards: true
      },
      tablet: {
        membersPerRow: 2,
        cardSize: 'medium'
      }
    },
    
    analytics: {
      trackMemberClick: true,
      trackSocialClick: true,
      trackContactClick: true
    },
    
    seo: {
      structuredData: true,
      personSchema: true,
      organizationSchema: true
    },
    
    sectionId: 'team'
  },

  // Variants Configuration
  variants: teamVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    members: true,
    company: true,
    values: true,
    stats: true,
    awards: true,
    milestones: true,
    responsive: true,
    animations: true,
    accessibility: true,
    analytics: true,
    seo: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'lucide-icons', 'responsive-design', 'structured-data'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Meet the Nexite Team',
      subtitle: 'The Innovators Behind the AI Revolution',
      description: 'We\'re a diverse team of AI experts, engineers, and visionaries working together to democratize website building through artificial intelligence.',
      
      company: {
        name: 'Nexite',
        description: 'Nexite is revolutionizing how websites are built through our AI-powered platform that makes professional web development accessible to everyone.',
        mission: 'To democratize web development by providing intelligent, intuitive tools that empower anyone to create stunning websites without technical barriers.',
        vision: 'A world where every individual and business can effortlessly create beautiful, functional websites that perfectly represent their vision.',
        founded: 2023,
        size: '25-50 employees',
        headquarters: 'San Francisco, CA',
        industry: 'AI Technology',
        stage: 'startup',
        
        values: [
          {
            id: 'accessibility',
            title: 'Accessibility First',
            description: 'We believe powerful web development tools should be accessible to everyone, regardless of technical background.',
            icon: 'users'
          },
          {
            id: 'innovation',
            title: 'AI Innovation',
            description: 'We push the boundaries of what\'s possible with artificial intelligence in web development.',
            icon: 'lightbulb'
          },
          {
            id: 'quality',
            title: 'Quality Excellence',
            description: 'Every website created with Nexite meets the highest standards of design, performance, and accessibility.',
            icon: 'star'
          },
          {
            id: 'community',
            title: 'Community Driven',
            description: 'We listen to our users and continuously evolve our platform based on community feedback.',
            icon: 'heart'
          }
        ],
        
        stats: [
          {
            id: 'users',
            label: 'Active Users',
            value: '50K+',
            description: 'Building with Nexite',
            icon: 'users',
            trend: 'up'
          },
          {
            id: 'websites',
            label: 'Websites Created',
            value: '100K+',
            description: 'AI-generated sites',
            icon: 'globe',
            trend: 'up'
          },
          {
            id: 'components',
            label: 'Components',
            value: '500+',
            description: 'Professional templates',
            icon: 'briefcase',
            trend: 'up'
          },
          {
            id: 'satisfaction',
            label: 'User Satisfaction',
            value: '99%',
            description: 'Happy customers',
            icon: 'star',
            trend: 'stable'
          }
        ],
        
        awards: [
          {
            id: 'ai-innovation',
            title: 'AI Innovation Award',
            organization: 'TechCrunch Disrupt 2024',
            year: 2024,
            description: 'Recognized for breakthrough AI technology in web development automation.',
            category: 'Innovation'
          },
          {
            id: 'startup-award',
            title: 'Best AI Startup',
            organization: 'Startup Awards 2024',
            year: 2024,
            description: 'Named best AI startup for democratizing web development.',
            category: 'Startup'
          },
          {
            id: 'product-hunt',
            title: 'Product of the Day',
            organization: 'Product Hunt',
            year: 2024,
            description: 'Featured as Product of the Day for our AI website builder.',
            category: 'Product'
          }
        ],
        
        milestones: [
          {
            id: 'founding',
            year: 2023,
            title: 'Nexite Founded',
            description: 'Founded with the vision to democratize web development through AI.',
            category: 'Foundation'
          },
          {
            id: 'mvp',
            year: 2023,
            title: 'MVP Launch',
            description: 'Launched our first AI-powered website builder to early adopters.',
            category: 'Product'
          },
          {
            id: 'beta',
            year: 2024,
            title: 'Public Beta',
            description: 'Opened public beta with 10,000+ users building websites with AI.',
            category: 'Growth'
          },
          {
            id: 'components',
            year: 2024,
            title: 'Component Library',
            description: 'Released comprehensive component library with 500+ templates.',
            category: 'Product'
          },
          {
            id: 'funding',
            year: 2024,
            title: 'Seed Funding',
            description: 'Raised $10M seed round to accelerate AI development and team growth.',
            category: 'Funding'
          }
        ]
      },
      
      members: [
        {
          id: 'founder-ceo',
          name: 'Alex Rivera',
          title: 'Founder & CEO',
          department: 'Leadership',
          bio: 'Alex is a serial entrepreneur and AI researcher with a passion for making technology accessible. Previously founded two successful startups in the AI space.',
          location: 'San Francisco, CA',
          experience: 12,
          tenure: 1,
          expertise: ['AI Strategy', 'Product Vision', 'Entrepreneurship', 'Team Leadership'],
          education: [
            {
              institution: 'Stanford University',
              degree: 'PhD',
              field: 'Artificial Intelligence'
            }
          ],
          contact: {
            email: 'alex@nexite.com',
            linkedin: 'https://linkedin.com/in/alexrivera',
            twitter: 'https://twitter.com/alexrivera'
          },
          isFounder: true,
          isLeadership: true,
          featured: true,
          level: 'c-level'
        },
        {
          id: 'cto',
          name: 'Dr. Priya Patel',
          title: 'Chief Technology Officer',
          department: 'Engineering',
          bio: 'Priya leads our AI engineering team and has published 50+ papers on machine learning and natural language processing.',
          location: 'San Francisco, CA',
          experience: 10,
          tenure: 1,
          expertise: ['Machine Learning', 'NLP', 'System Architecture', 'AI Research'],
          education: [
            {
              institution: 'MIT',
              degree: 'PhD',
              field: 'Computer Science'
            }
          ],
          contact: {
            email: 'priya@nexite.com',
            linkedin: 'https://linkedin.com/in/priyapatel',
            github: 'https://github.com/priyapatel'
          },
          isLeadership: true,
          featured: true,
          level: 'c-level'
        },
        {
          id: 'head-design',
          name: 'Jordan Kim',
          title: 'Head of Design',
          department: 'Design',
          bio: 'Jordan brings world-class design thinking to AI interfaces, ensuring our tools are both powerful and delightfully simple to use.',
          location: 'New York, NY',
          experience: 8,
          tenure: 1,
          expertise: ['AI UX Design', 'Design Systems', 'User Research', 'Interaction Design'],
          education: [
            {
              institution: 'RISD',
              degree: 'MFA',
              field: 'Digital Media'
            }
          ],
          contact: {
            email: 'jordan@nexite.com',
            linkedin: 'https://linkedin.com/in/jordankim'
          },
          isLeadership: true,
          featured: true,
          level: 'director'
        },
        {
          id: 'ai-engineer',
          name: 'Sam Chen',
          title: 'Senior AI Engineer',
          department: 'AI Research',
          bio: 'Sam develops the core AI algorithms that power Nexite\'s intelligent website generation and optimization features.',
          location: 'Seattle, WA',
          experience: 6,
          tenure: 1,
          expertise: ['Deep Learning', 'Computer Vision', 'PyTorch', 'Model Optimization'],
          contact: {
            email: 'sam@nexite.com',
            linkedin: 'https://linkedin.com/in/samchen',
            github: 'https://github.com/samchen'
          },
          featured: true,
          level: 'senior'
        },
        {
          id: 'frontend-lead',
          name: 'Maya Johnson',
          title: 'Lead Frontend Engineer',
          department: 'Engineering',
          bio: 'Maya leads our frontend team in building intuitive interfaces that make AI-powered web development accessible to everyone.',
          location: 'Austin, TX',
          experience: 7,
          tenure: 1,
          expertise: ['React', 'TypeScript', 'Web Performance', 'Accessibility'],
          contact: {
            email: 'maya@nexite.com',
            linkedin: 'https://linkedin.com/in/mayajohnson',
            github: 'https://github.com/mayajohnson'
          },
          featured: true,
          level: 'lead'
        },
        {
          id: 'product-manager',
          name: 'Carlos Martinez',
          title: 'Senior Product Manager',
          department: 'Product',
          bio: 'Carlos shapes the product roadmap and ensures our AI features solve real user problems in intuitive ways.',
          location: 'Los Angeles, CA',
          experience: 5,
          tenure: 1,
          expertise: ['Product Strategy', 'AI Products', 'User Research', 'Data Analysis'],
          contact: {
            email: 'carlos@nexite.com',
            linkedin: 'https://linkedin.com/in/carlosmartinez'
          },
          featured: true,
          level: 'senior'
        }
      ],
      
      variant: 'grid',
      style: 'modern',
      theme: 'primary',
      showCompanyInfo: true,
      showTeam: true,
      showValues: true,
      showStats: true,
      showAwards: true,
      showMilestones: true,
      showPhotos: true,
      showBio: true,
      showExpertise: true,
      showMemberContact: true,
      membersPerRow: 3,
      cardAspectRatio: 'auto',
      maxWidth: 'xl',
      centered: false,
      animated: true,
      enableHover: true,
      
      spacing: {
        section: 'normal',
        cards: 'normal'
      },
      
      responsive: {
        mobile: {
          variant: 'grid',
          membersPerRow: 1,
          hidePhotos: false,
          compactCards: true
        },
        tablet: {
          membersPerRow: 2,
          cardSize: 'medium'
        }
      },
      
      analytics: {
        trackMemberClick: true,
        trackSocialClick: true,
        trackContactClick: true
      },
      
      seo: {
        structuredData: true,
        personSchema: true,
        organizationSchema: true
      }
    },
    containerClasses: 'min-h-screen bg-background flex flex-col',
    description: 'Professional team and company section showcasing members, values, achievements, and organizational information'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['team', 'about', 'company', 'members', 'leadership', 'values', 'culture', 'professional']
};

export default teamComponent;

// Export types for external use
export type { 
  TeamProps, 
  TeamMember,
  CompanyInfo,
  TeamSection,
  TeamVariant, 
  TeamStyle, 
  TeamTheme
} from './types';
export { teamVariants } from './variants';
export { teamTemplate } from './template';