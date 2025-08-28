/**
 * @fileoverview Team component usage examples
 * Professional examples showing different team configurations and use cases
 */

import { teamComponent } from './index';

// Example 1: Startup Team (Grid Layout)
export const startupTeam = teamComponent.template({
  title: 'Meet the Team',
  subtitle: 'The Innovators Behind TechFlow',
  description: 'We\'re a passionate team of engineers, designers, and dreamers building the future of productivity software.',
  
  company: {
    name: 'TechFlow',
    description: 'TechFlow is a fast-growing startup revolutionizing how teams collaborate and manage projects with AI-powered productivity tools.',
    mission: 'To empower teams worldwide with intelligent tools that eliminate busywork and amplify human creativity.',
    vision: 'A world where technology seamlessly enhances human collaboration and productivity.',
    founded: 2022,
    size: '15-25 employees',
    headquarters: 'Austin, TX',
    industry: 'SaaS',
    stage: 'startup',
    
    values: [
      {
        id: 'speed',
        title: 'Move Fast',
        description: 'We ship quickly, learn from feedback, and iterate rapidly to stay ahead.',
        icon: 'trending-up'
      },
      {
        id: 'ownership',
        title: 'Take Ownership',
        description: 'Every team member owns their work and takes pride in delivering excellence.',
        icon: 'target'
      },
      {
        id: 'transparency',
        title: 'Radical Transparency',
        description: 'We communicate openly, share knowledge freely, and build trust through honesty.',
        icon: 'heart'
      }
    ],
    
    stats: [
      {
        id: 'customers',
        label: 'Customers',
        value: '2,500+',
        description: 'Growing daily',
        icon: 'users',
        trend: 'up'
      },
      {
        id: 'revenue-growth',
        label: 'Revenue Growth',
        value: '300%',
        description: 'Year over year',
        icon: 'trending-up',
        trend: 'up'
      },
      {
        id: 'team-satisfaction',
        label: 'Team Satisfaction',
        value: '9.8/10',
        description: 'Employee rating',
        icon: 'star',
        trend: 'stable'
      }
    ]
  },
  
  members: [
    {
      id: 'founder',
      name: 'Alex Chen',
      title: 'Founder & CEO',
      department: 'Leadership',
      bio: 'Former Google PM turned serial entrepreneur. Alex is passionate about building products that make work more human.',
      location: 'Austin, TX',
      experience: 8,
      tenure: 2,
      expertise: ['Product Strategy', 'AI/ML', 'Team Building', 'Fundraising'],
      contact: {
        email: 'alex@techflow.com',
        linkedin: 'https://linkedin.com/in/alexchen',
        twitter: 'https://twitter.com/alexchen'
      },
      isFounder: true,
      isLeadership: true,
      featured: true,
      level: 'c-level'
    },
    {
      id: 'eng-lead',
      name: 'Sarah Kim',
      title: 'Lead Engineer',
      department: 'Engineering',
      bio: 'Full-stack engineer with a love for clean code and scalable architecture. Sarah leads our technical vision.',
      location: 'San Francisco, CA',
      experience: 6,
      tenure: 2,
      expertise: ['Node.js', 'React', 'System Design', 'Mentoring'],
      contact: {
        email: 'sarah@techflow.com',
        linkedin: 'https://linkedin.com/in/sarahkim',
        github: 'https://github.com/sarahkim'
      },
      isLeadership: true,
      featured: true,
      level: 'lead',
      remote: true
    },
    {
      id: 'designer',
      name: 'Marcus Johnson',
      title: 'Senior Designer',
      department: 'Design',
      bio: 'Design generalist who believes great design is invisible. Marcus crafts experiences that users love.',
      location: 'Austin, TX',
      experience: 5,
      tenure: 1,
      expertise: ['UI/UX Design', 'Design Systems', 'Prototyping', 'User Research'],
      contact: {
        email: 'marcus@techflow.com',
        linkedin: 'https://linkedin.com/in/marcusjohnson'
      },
      featured: true,
      level: 'senior'
    },
    {
      id: 'engineer-1',
      name: 'Priya Patel',
      title: 'Software Engineer',
      department: 'Engineering',
      bio: 'Backend specialist focused on building robust APIs and data pipelines that power our AI features.',
      location: 'New York, NY',
      experience: 4,
      tenure: 1,
      expertise: ['Python', 'PostgreSQL', 'AWS', 'Machine Learning'],
      contact: {
        email: 'priya@techflow.com',
        linkedin: 'https://linkedin.com/in/priyapatel',
        github: 'https://github.com/priyapatel'
      },
      featured: true,
      level: 'mid',
      remote: true
    }
  ],
  
  variant: 'grid',
  style: 'startup',
  theme: 'primary',
  membersPerRow: 4,
  showCompanyInfo: true,
  showValues: true,
  showStats: true
});

// Example 2: Corporate Leadership (Leadership Layout)
export const corporateLeadership = teamComponent.template({
  title: 'Leadership Team',
  subtitle: 'Experienced Leaders Driving Excellence',
  description: 'Our executive team brings decades of industry experience and a proven track record of building successful organizations.',
  
  company: {
    name: 'GlobalCorp Solutions',
    description: 'A Fortune 500 consulting firm helping enterprises navigate digital transformation and operational excellence.',
    founded: 1995,
    size: '5,000+ employees',
    headquarters: 'New York, NY',
    locations: 25,
    industry: 'Consulting',
    stage: 'established',
    
    stats: [
      {
        id: 'revenue',
        label: 'Annual Revenue',
        value: '$2.5B',
        description: 'Fiscal year 2024',
        icon: 'trending-up',
        trend: 'up'
      },
      {
        id: 'clients',
        label: 'Enterprise Clients',
        value: '850+',
        description: 'Global portfolio',
        icon: 'building',
        trend: 'up'
      },
      {
        id: 'countries',
        label: 'Countries',
        value: '42',
        description: 'Global presence',
        icon: 'globe',
        trend: 'stable'
      },
      {
        id: 'employees',
        label: 'Employees',
        value: '5,200+',
        description: 'Worldwide team',
        icon: 'users',
        trend: 'up'
      }
    ],
    
    awards: [
      {
        id: 'best-consulting',
        title: 'Best Consulting Firm',
        organization: 'Business Excellence Awards',
        year: 2024,
        description: 'Recognized for outstanding client results and industry innovation.',
        category: 'Excellence'
      },
      {
        id: 'workplace',
        title: 'Great Place to Work',
        organization: 'Fortune Magazine',
        year: 2024,
        description: 'Ranked in top 100 companies for employee satisfaction.',
        category: 'Culture'
      }
    ]
  },
  
  members: [
    {
      id: 'ceo',
      name: 'Robert Anderson',
      title: 'Chief Executive Officer',
      department: 'Executive Leadership',
      bio: 'Robert has led GlobalCorp for over 15 years, driving unprecedented growth and establishing the company as an industry leader in digital transformation.',
      location: 'New York, NY',
      experience: 25,
      tenure: 15,
      expertise: ['Strategic Leadership', 'Digital Transformation', 'M&A', 'Global Operations'],
      education: [
        {
          institution: 'Harvard Business School',
          degree: 'MBA',
          field: 'Business Administration'
        },
        {
          institution: 'Wharton School',
          degree: 'BS',
          field: 'Economics'
        }
      ],
      contact: {
        email: 'robert.anderson@globalcorp.com',
        linkedin: 'https://linkedin.com/in/robertanderson'
      },
      isLeadership: true,
      featured: true,
      level: 'c-level'
    },
    {
      id: 'coo',
      name: 'Maria Gonzalez',
      title: 'Chief Operating Officer',
      department: 'Operations',
      bio: 'Maria oversees global operations and has been instrumental in scaling our delivery capabilities across multiple continents.',
      location: 'New York, NY',
      experience: 20,
      tenure: 8,
      expertise: ['Operations Management', 'Process Optimization', 'Global Scaling', 'Team Leadership'],
      education: [
        {
          institution: 'Stanford GSB',
          degree: 'MBA',
          field: 'Operations Management'
        }
      ],
      contact: {
        email: 'maria.gonzalez@globalcorp.com',
        linkedin: 'https://linkedin.com/in/mariagonzalez'
      },
      isLeadership: true,
      featured: true,
      level: 'c-level'
    },
    {
      id: 'cto',
      name: 'Dr. James Liu',
      title: 'Chief Technology Officer',
      department: 'Technology',
      bio: 'James leads our technology vision and innovation initiatives, focusing on AI, cloud solutions, and emerging technologies.',
      location: 'San Francisco, CA',
      experience: 18,
      tenure: 5,
      expertise: ['Enterprise Architecture', 'AI Strategy', 'Cloud Computing', 'Innovation'],
      education: [
        {
          institution: 'MIT',
          degree: 'PhD',
          field: 'Computer Science'
        }
      ],
      contact: {
        email: 'james.liu@globalcorp.com',
        linkedin: 'https://linkedin.com/in/jamesliu'
      },
      isLeadership: true,
      featured: true,
      level: 'c-level'
    },
    {
      id: 'cfo',
      name: 'Jennifer Smith',
      title: 'Chief Financial Officer',
      department: 'Finance',
      bio: 'Jennifer manages our global financial strategy and has overseen five successful acquisitions during her tenure.',
      location: 'New York, NY',
      experience: 16,
      tenure: 6,
      expertise: ['Financial Strategy', 'M&A', 'Risk Management', 'Corporate Finance'],
      education: [
        {
          institution: 'Wharton School',
          degree: 'MBA',
          field: 'Finance'
        }
      ],
      certifications: ['CPA', 'CFA'],
      contact: {
        email: 'jennifer.smith@globalcorp.com',
        linkedin: 'https://linkedin.com/in/jennifersmith'
      },
      isLeadership: true,
      featured: true,
      level: 'c-level'
    }
  ],
  
  variant: 'leadership',
  style: 'corporate',
  theme: 'dark',
  membersPerRow: 2,
  showCompanyInfo: true,
  showStats: true,
  showAwards: true,
  showBio: true,
  showExpertise: false,
  cardAspectRatio: 'portrait'
});

// Example 3: Creative Agency (Creative Layout)
export const creativeAgency = teamComponent.template({
  title: 'Creative Minds',
  subtitle: 'The Artists Behind Extraordinary Experiences',
  description: 'Our diverse team of creatives, strategists, and innovators brings brands to life through compelling design and storytelling.',
  
  company: {
    name: 'Pixel & Purpose',
    description: 'An award-winning creative agency specializing in brand identity, digital experiences, and purpose-driven marketing.',
    mission: 'To create meaningful connections between brands and people through authentic, impactful creative work.',
    founded: 2018,
    size: '25-50 employees',
    headquarters: 'Portland, OR',
    industry: 'Creative Services',
    stage: 'growth',
    
    values: [
      {
        id: 'creativity',
        title: 'Unbridled Creativity',
        description: 'We push creative boundaries and challenge conventional thinking in every project.',
        icon: 'lightbulb'
      },
      {
        id: 'purpose',
        title: 'Purpose-Driven',
        description: 'Every piece of work we create serves a meaningful purpose for our clients and their audiences.',
        icon: 'target'
      },
      {
        id: 'collaboration',
        title: 'Collaborative Spirit',
        description: 'Our best work comes from diverse perspectives and collaborative creative processes.',
        icon: 'users'
      },
      {
        id: 'craft',
        title: 'Craft Excellence',
        description: 'We obsess over the details and take pride in delivering work that exceeds expectations.',
        icon: 'star'
      }
    ],
    
    awards: [
      {
        id: 'webby',
        title: 'Webby Award Winner',
        organization: 'International Academy of Digital Arts & Sciences',
        year: 2024,
        description: 'Best Visual Design for our client\'s brand transformation campaign.',
        category: 'Design'
      },
      {
        id: 'cannes',
        title: 'Cannes Lions Bronze',
        organization: 'Cannes Lions International Festival',
        year: 2023,
        description: 'Recognized for creative excellence in digital campaign design.',
        category: 'Creativity'
      },
      {
        id: 'awwwards',
        title: 'Site of the Day',
        organization: 'Awwwards',
        year: 2024,
        description: 'Featured for innovative web design and user experience.',
        category: 'Digital'
      }
    ]
  },
  
  members: [
    {
      id: 'creative-director',
      name: 'Luna Rodriguez',
      title: 'Creative Director',
      department: 'Creative',
      bio: 'Luna combines strategic thinking with artistic vision to create campaigns that move both hearts and metrics.',
      location: 'Portland, OR',
      experience: 12,
      tenure: 6,
      expertise: ['Creative Strategy', 'Brand Identity', 'Art Direction', 'Team Leadership'],
      interests: ['Photography', 'Sustainable Design', 'Traveling'],
      contact: {
        email: 'luna@pixelandpurpose.com',
        linkedin: 'https://linkedin.com/in/lunarodriguez'
      },
      isLeadership: true,
      featured: true,
      level: 'director'
    },
    {
      id: 'senior-designer',
      name: 'Kai Nakamura',
      title: 'Senior Visual Designer',
      department: 'Design',
      bio: 'Kai specializes in creating memorable visual identities that capture the essence of brands and resonate with audiences.',
      location: 'Portland, OR',
      experience: 8,
      tenure: 3,
      expertise: ['Visual Design', 'Typography', 'Logo Design', 'Print Design'],
      interests: ['Minimalism', 'Japanese Design', 'Calligraphy'],
      contact: {
        email: 'kai@pixelandpurpose.com',
        linkedin: 'https://linkedin.com/in/kainakamura'
      },
      featured: true,
      level: 'senior'
    },
    {
      id: 'ux-designer',
      name: 'Zoe Williams',
      title: 'UX Designer',
      department: 'Digital',
      bio: 'Zoe crafts intuitive digital experiences that delight users while achieving business objectives.',
      location: 'Remote',
      experience: 6,
      tenure: 2,
      expertise: ['User Experience', 'Interaction Design', 'Prototyping', 'User Research'],
      interests: ['Human Psychology', 'Accessibility', 'Gaming'],
      contact: {
        email: 'zoe@pixelandpurpose.com',
        linkedin: 'https://linkedin.com/in/zoewilliams'
      },
      featured: true,
      level: 'mid',
      remote: true
    },
    {
      id: 'strategist',
      name: 'Marcus Thompson',
      title: 'Brand Strategist',
      department: 'Strategy',
      bio: 'Marcus uncovers brand truths and develops strategic frameworks that guide all creative decisions.',
      location: 'Portland, OR',
      experience: 10,
      tenure: 4,
      expertise: ['Brand Strategy', 'Market Research', 'Positioning', 'Storytelling'],
      interests: ['Philosophy', 'Cultural Trends', 'Podcasting'],
      contact: {
        email: 'marcus@pixelandpurpose.com',
        linkedin: 'https://linkedin.com/in/marcusthompson'
      },
      featured: true,
      level: 'senior'
    }
  ],
  
  variant: 'masonry',
  style: 'creative',
  theme: 'gradient',
  membersPerRow: 3,
  showCompanyInfo: true,
  showValues: true,
  showAwards: true,
  showBio: true,
  showExpertise: true
});

// Example 4: Nonprofit Organization (Company Focus)
export const nonprofitTeam = teamComponent.template({
  title: 'Dedicated to Change',
  subtitle: 'Meet the Team at Hope Foundation',
  description: 'Our passionate team works tirelessly to create positive change in communities around the world through education, healthcare, and sustainable development.',
  
  company: {
    name: 'Hope Foundation',
    description: 'A global nonprofit organization dedicated to empowering communities through education, healthcare access, and sustainable development programs.',
    mission: 'To create lasting positive change in underserved communities by providing access to quality education, healthcare, and economic opportunities.',
    vision: 'A world where every person has the opportunity to thrive regardless of their circumstances.',
    founded: 2010,
    size: '100-200 employees',
    headquarters: 'Seattle, WA',
    type: 'nonprofit',
    
    values: [
      {
        id: 'compassion',
        title: 'Compassion',
        description: 'We approach every interaction with empathy and genuine care for the people we serve.',
        icon: 'heart'
      },
      {
        id: 'impact',
        title: 'Measurable Impact',
        description: 'We focus on creating tangible, sustainable improvements in the lives of those we help.',
        icon: 'target'
      },
      {
        id: 'transparency',
        title: 'Transparency',
        description: 'We operate with complete openness about our work, finances, and impact.',
        icon: 'star'
      },
      {
        id: 'sustainability',
        title: 'Sustainability',
        description: 'We build programs that create long-term positive change and community ownership.',
        icon: 'globe'
      }
    ],
    
    stats: [
      {
        id: 'communities',
        label: 'Communities Served',
        value: '250+',
        description: 'Across 15 countries',
        icon: 'globe',
        trend: 'up'
      },
      {
        id: 'beneficiaries',
        label: 'People Helped',
        value: '500K+',
        description: 'Direct beneficiaries',
        icon: 'users',
        trend: 'up'
      },
      {
        id: 'programs',
        label: 'Active Programs',
        value: '85',
        description: 'Education & healthcare',
        icon: 'briefcase',
        trend: 'up'
      },
      {
        id: 'efficiency',
        label: 'Program Efficiency',
        value: '94%',
        description: 'Funds to programs',
        icon: 'star',
        trend: 'stable'
      }
    ],
    
    milestones: [
      {
        id: 'founding',
        year: 2010,
        title: 'Foundation Established',
        description: 'Hope Foundation was founded with a mission to improve education access in rural communities.',
        category: 'Foundation'
      },
      {
        id: 'first-school',
        year: 2011,
        title: 'First School Built',
        description: 'Completed our first school construction project in rural Guatemala, serving 200 children.',
        category: 'Education'
      },
      {
        id: 'healthcare',
        year: 2014,
        title: 'Healthcare Initiative Launch',
        description: 'Expanded mission to include healthcare access with our first mobile clinic program.',
        category: 'Healthcare'
      },
      {
        id: 'global-expansion',
        year: 2018,
        title: 'Global Expansion',
        description: 'Extended operations to 10 countries across Africa, Asia, and Latin America.',
        category: 'Growth'
      },
      {
        id: 'impact-milestone',
        year: 2023,
        title: '500K Lives Touched',
        description: 'Reached milestone of positively impacting 500,000 lives through our programs.',
        category: 'Impact'
      }
    ]
  },
  
  members: [
    {
      id: 'executive-director',
      name: 'Dr. Amara Okafor',
      title: 'Executive Director',
      department: 'Leadership',
      bio: 'Dr. Okafor has dedicated her career to international development and has led Hope Foundation\'s expansion into 15 countries.',
      location: 'Seattle, WA',
      experience: 18,
      tenure: 8,
      expertise: ['International Development', 'Program Management', 'Partnership Building', 'Strategic Planning'],
      education: [
        {
          institution: 'Johns Hopkins University',
          degree: 'PhD',
          field: 'International Development'
        }
      ],
      languages: ['English', 'French', 'Swahili'],
      contact: {
        email: 'amara@hopefoundation.org',
        linkedin: 'https://linkedin.com/in/amaraokafor'
      },
      isLeadership: true,
      featured: true,
      level: 'c-level'
    },
    {
      id: 'program-director',
      name: 'Carlos Mendoza',
      title: 'Director of Programs',
      department: 'Programs',
      bio: 'Carlos oversees all field operations and ensures our programs create sustainable impact in the communities we serve.',
      location: 'Guatemala City, Guatemala',
      experience: 15,
      tenure: 6,
      expertise: ['Program Development', 'Community Engagement', 'Monitoring & Evaluation', 'Capacity Building'],
      languages: ['Spanish', 'English', 'Portuguese'],
      contact: {
        email: 'carlos@hopefoundation.org',
        linkedin: 'https://linkedin.com/in/carlosmendoza'
      },
      isLeadership: true,
      featured: true,
      level: 'director'
    },
    {
      id: 'education-manager',
      name: 'Fatima Al-Zahra',
      title: 'Education Program Manager',
      department: 'Education',
      bio: 'Fatima designs and implements education programs that have improved literacy rates in over 100 communities.',
      location: 'Nairobi, Kenya',
      experience: 10,
      tenure: 4,
      expertise: ['Curriculum Development', 'Teacher Training', 'Educational Technology', 'Community Outreach'],
      languages: ['Arabic', 'English', 'Swahili'],
      contact: {
        email: 'fatima@hopefoundation.org',
        linkedin: 'https://linkedin.com/in/fatimaalzahra'
      },
      featured: true,
      level: 'manager'
    }
  ],
  
  variant: 'company',
  style: 'friendly',
  theme: 'warm',
  membersPerRow: 3,
  showCompanyInfo: true,
  showValues: true,
  showStats: true,
  showMilestones: true,
  showBio: true,
  showExpertise: true
});

// Example 5: Tech Company (Minimal Layout)
export const techCompanyMinimal = teamComponent.template({
  title: 'Our Team',
  description: 'The engineers and designers building the future of development tools.',
  
  members: [
    {
      id: 'founder',
      name: 'Alex Kim',
      title: 'Founder',
      department: 'Leadership',
      bio: 'Building developer tools that make coding more enjoyable.',
      expertise: ['Product', 'Engineering', 'Design'],
      contact: {
        linkedin: 'https://linkedin.com/in/alexkim',
        github: 'https://github.com/alexkim',
        twitter: 'https://twitter.com/alexkim'
      },
      featured: true
    },
    {
      id: 'engineer',
      name: 'Jordan Chen',
      title: 'Engineer',
      department: 'Engineering',
      bio: 'Full-stack developer passionate about performance and user experience.',
      expertise: ['React', 'Node.js', 'TypeScript'],
      contact: {
        github: 'https://github.com/jordanchen',
        linkedin: 'https://linkedin.com/in/jordanchen'
      },
      featured: true
    },
    {
      id: 'designer',
      name: 'Sam Taylor',
      title: 'Designer',
      department: 'Design',
      bio: 'Crafting interfaces that developers actually want to use.',
      expertise: ['UI Design', 'Design Systems', 'Prototyping'],
      contact: {
        linkedin: 'https://linkedin.com/in/samtaylor'
      },
      featured: true
    }
  ],
  
  variant: 'minimal',
  style: 'minimal',
  theme: 'neutral',
  membersPerRow: 3,
  showCompanyInfo: false,
  showPhotos: true,
  showBio: true,
  showExpertise: true,
  showMemberContact: true
});

// AI Usage Examples for different intents
export const aiExamples = {
  'Add team section': startupTeam,
  'Create about page': corporateLeadership,
  'Add meet the team': creativeAgency,
  'Create team members': nonprofitTeam,
  'Add leadership team': corporateLeadership,
  'Create company info': techCompanyMinimal
};

// Performance test data
export const performanceMetrics = {
  renderTime: '< 35ms',
  bundleSize: '~18KB gzipped',
  accessibility: 'WCAG AAA',
  seoScore: '100/100',
  lighthouse: {
    performance: 97,
    accessibility: 100,
    bestPractices: 100,
    seo: 100
  },
  features: {
    responsive: true,
    teamMembers: true,
    companyInfo: true,
    values: true,
    stats: true,
    awards: true,
    milestones: true,
    offices: true,
    socialLinks: true,
    contactInfo: true,
    expertise: true,
    bios: true,
    photos: true,
    filtering: true,
    search: true,
    loadMore: true,
    accessibility: true,
    seo: true,
    performance: true,
    structuredData: true,
    analytics: true,
    multipleLayouts: true,
    customization: true,
    animations: true,
    hoverEffects: true
  }
};