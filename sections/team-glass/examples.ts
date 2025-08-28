/**
 * @fileoverview Glassmorphism Team Cards component usage examples
 */

import { teamGlassComponent } from './index';

// Example 1: Startup Team - Grid Layout
export const startupTeamGlass = teamGlassComponent.template({
  title: 'Meet Our Team',
  subtitle: 'The brilliant minds behind our innovation',
  tagline: 'Our People',
  layout: {
    type: 'grid',
    columns: { mobile: 1, tablet: 2, desktop: 4 },
    gap: 'lg'
  },
  cardStyle: {
    glassIntensity: 'strong',
    blurAmount: 20,
    borderStyle: 'gradient',
    shadowStyle: 'colored',
    hoverEffect: 'tilt',
    radius: 'xl'
  },
  animation: {
    enabled: true,
    type: 'fade',
    stagger: 100,
    hover: true,
    parallax: true
  },
  background: {
    type: 'mesh',
    opacity: 0.8,
    animated: true
  },
  theme: 'cosmic',
  showNames: true,
  showRoles: true,
  showBios: true,
  showSocial: true,
  showSkills: true,
  showStatus: true,
  members: [
    {
      id: '1',
      name: 'Sarah Chen',
      role: 'CEO & Founder',
      department: 'Leadership',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      bio: 'Visionary leader with 15+ years in tech innovation',
      social: [
        { platform: 'linkedin', url: 'https://linkedin.com' },
        { platform: 'twitter', url: 'https://twitter.com' }
      ],
      skills: [
        { name: 'Strategy', level: 95, color: '#667eea' },
        { name: 'Leadership', level: 90, color: '#764ba2' }
      ],
      status: 'online',
      featured: true,
      gradient: ['#667eea', '#764ba2'],
      quote: 'Innovation distinguishes between a leader and a follower'
    },
    {
      id: '2',
      name: 'Michael Torres',
      role: 'CTO',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      bio: 'Full-stack architect passionate about scalable solutions',
      social: [
        { platform: 'github', url: 'https://github.com' },
        { platform: 'linkedin', url: 'https://linkedin.com' }
      ],
      skills: [
        { name: 'React', badge: true },
        { name: 'Node.js', badge: true },
        { name: 'AWS', badge: true }
      ],
      status: 'busy',
      experience: '12 years',
      gradient: ['#f093fb', '#f5576c']
    },
    {
      id: '3',
      name: 'Emma Wilson',
      role: 'Head of Design',
      department: 'Design',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      bio: 'Creating beautiful experiences that users love',
      social: [
        { platform: 'dribbble', url: 'https://dribbble.com' },
        { platform: 'behance', url: 'https://behance.net' }
      ],
      skills: [
        { name: 'UI/UX', level: 92, color: '#4facfe' },
        { name: 'Figma', level: 88, color: '#00f2fe' }
      ],
      status: 'online',
      available: true,
      gradient: ['#4facfe', '#00f2fe']
    },
    {
      id: '4',
      name: 'David Kim',
      role: 'Lead Developer',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      bio: 'Building the future one line of code at a time',
      social: [
        { platform: 'github', url: 'https://github.com' }
      ],
      skills: [
        { name: 'Python', badge: true },
        { name: 'Machine Learning', badge: true }
      ],
      status: 'away',
      gradient: ['#43e97b', '#38f9d7']
    },
    {
      id: '5',
      name: 'Lisa Anderson',
      role: 'Marketing Director',
      department: 'Marketing',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
      bio: 'Crafting stories that connect brands with people',
      social: [
        { platform: 'instagram', url: 'https://instagram.com' },
        { platform: 'twitter', url: 'https://twitter.com' }
      ],
      skills: [
        { name: 'SEO', level: 85 },
        { name: 'Content Strategy', level: 90 }
      ],
      status: 'online',
      gradient: ['#fa709a', '#fee140']
    },
    {
      id: '6',
      name: 'James Park',
      role: 'Product Manager',
      department: 'Product',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
      bio: 'Turning ideas into products users love',
      social: [
        { platform: 'linkedin', url: 'https://linkedin.com' }
      ],
      skills: [
        { name: 'Agile', badge: true },
        { name: 'Analytics', badge: true }
      ],
      status: 'offline',
      gradient: ['#30cfd0', '#330867']
    },
    {
      id: '7',
      name: 'Sophie Martin',
      role: 'UX Researcher',
      department: 'Design',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
      bio: 'Understanding users to create meaningful experiences',
      social: [
        { platform: 'linkedin', url: 'https://linkedin.com' }
      ],
      skills: [
        { name: 'User Research', level: 88 },
        { name: 'Data Analysis', level: 82 }
      ],
      status: 'online',
      gradient: ['#a8edea', '#fed6e3']
    },
    {
      id: '8',
      name: 'Alex Rivera',
      role: 'DevOps Engineer',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400',
      bio: 'Keeping our infrastructure running smoothly 24/7',
      social: [
        { platform: 'github', url: 'https://github.com' }
      ],
      skills: [
        { name: 'Docker', badge: true },
        { name: 'Kubernetes', badge: true },
        { name: 'CI/CD', badge: true }
      ],
      status: 'online',
      gradient: ['#ff9a9e', '#fecfef']
    }
  ]
});

// Example 2: Creative Agency - Floating Layout
export const agencyTeamFloating = teamGlassComponent.template({
  title: '✨ Creative Minds',
  subtitle: 'Where art meets technology',
  layout: {
    type: 'floating',
    gap: 'lg'
  },
  cardStyle: {
    glassIntensity: 'ultra',
    blurAmount: 30,
    borderStyle: 'glow',
    shadowStyle: 'neon',
    hoverEffect: 'morph',
    radius: 'full'
  },
  animation: {
    enabled: true,
    type: 'float',
    hover: true,
    enable3D: true
  },
  background: {
    type: 'aurora',
    animated: true
  },
  theme: 'neon',
  showNames: true,
  showRoles: true,
  showSocial: true,
  members: [
    {
      id: '1',
      name: 'Luna Star',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400',
      social: [
        { platform: 'instagram', url: '#' },
        { platform: 'behance', url: '#' }
      ],
      gradient: ['#00ffff', '#ff00ff']
    },
    {
      id: '2',
      name: 'Neo Wave',
      role: '3D Artist',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400',
      social: [
        { platform: 'dribbble', url: '#' }
      ],
      gradient: ['#ffff00', '#ff00ff']
    },
    {
      id: '3',
      name: 'Sky Blue',
      role: 'Motion Designer',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400',
      social: [
        { platform: 'twitter', url: '#' }
      ],
      gradient: ['#00ff00', '#00ffff']
    },
    {
      id: '4',
      name: 'Pixel Perfect',
      role: 'UI Designer',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400',
      social: [
        { platform: 'dribbble', url: '#' }
      ],
      gradient: ['#ff6600', '#ff00ff']
    },
    {
      id: '5',
      name: 'Code Wizard',
      role: 'Creative Developer',
      image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400',
      social: [
        { platform: 'github', url: '#' }
      ],
      gradient: ['#9966ff', '#00ffff']
    }
  ]
});

// Example 3: Corporate Team - Carousel Layout
export const corporateCarousel = teamGlassComponent.template({
  title: 'Leadership Team',
  subtitle: 'Guiding our company to success',
  layout: {
    type: 'carousel',
    gap: 'md'
  },
  cardStyle: {
    glassIntensity: 'medium',
    blurAmount: 12,
    borderStyle: 'solid',
    shadowStyle: 'soft',
    hoverEffect: 'lift',
    radius: 'lg'
  },
  animation: {
    enabled: true,
    type: 'slide',
    stagger: 50
  },
  background: {
    type: 'gradient',
    colors: ['#1e3a8a', '#1e1b4b'],
    opacity: 1
  },
  theme: 'dark',
  showNames: true,
  showRoles: true,
  showDepartments: true,
  showBios: true,
  showContact: true,
  members: [
    {
      id: '1',
      name: 'William Johnson',
      role: 'Chief Executive Officer',
      department: 'Executive',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      bio: 'Leading with vision and integrity for over 20 years',
      email: 'ceo@company.com',
      location: 'New York, USA',
      experience: '20 years',
      achievements: [
        'Forbes 40 Under 40',
        'Business Leader of the Year 2023'
      ]
    },
    {
      id: '2',
      name: 'Patricia Williams',
      role: 'Chief Financial Officer',
      department: 'Finance',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      bio: 'Ensuring financial excellence and sustainable growth',
      email: 'cfo@company.com',
      location: 'London, UK',
      experience: '15 years'
    },
    {
      id: '3',
      name: 'Robert Brown',
      role: 'Chief Operating Officer',
      department: 'Operations',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
      bio: 'Optimizing operations for maximum efficiency',
      email: 'coo@company.com',
      location: 'Singapore',
      experience: '18 years'
    }
  ]
});

// Example 4: Circular Team Layout
export const circularTeam = teamGlassComponent.template({
  title: 'Core Team',
  subtitle: 'United in our mission',
  layout: {
    type: 'circular'
  },
  cardStyle: {
    glassIntensity: 'strong',
    blurAmount: 16,
    borderStyle: 'gradient',
    shadowStyle: 'colored',
    hoverEffect: 'glow',
    radius: 'full'
  },
  animation: {
    enabled: true,
    type: 'rotate',
    autoRotate: true,
    rotationSpeed: 30
  },
  background: {
    type: 'particles',
    animated: true
  },
  theme: 'gradient',
  showNames: true,
  showRoles: true,
  members: [
    {
      id: '1',
      name: 'Center Lead',
      role: 'Team Lead',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      gradient: ['#667eea', '#764ba2']
    },
    {
      id: '2',
      name: 'Member 2',
      role: 'Developer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      gradient: ['#f093fb', '#f5576c']
    },
    {
      id: '3',
      name: 'Member 3',
      role: 'Designer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      gradient: ['#4facfe', '#00f2fe']
    },
    {
      id: '4',
      name: 'Member 4',
      role: 'Analyst',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      gradient: ['#43e97b', '#38f9d7']
    },
    {
      id: '5',
      name: 'Member 5',
      role: 'Manager',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
      gradient: ['#fa709a', '#fee140']
    },
    {
      id: '6',
      name: 'Member 6',
      role: 'Strategist',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
      gradient: ['#30cfd0', '#330867']
    }
  ]
});

// Example 5: Stacked Cards Layout
export const stackedTeam = teamGlassComponent.template({
  title: 'Featured Experts',
  layout: {
    type: 'stacked',
    overlap: true
  },
  cardStyle: {
    glassIntensity: 'light',
    blurAmount: 8,
    borderStyle: 'solid',
    shadowStyle: 'hard',
    hoverEffect: 'flip',
    radius: 'xl'
  },
  animation: {
    enabled: true,
    type: 'scale',
    stagger: 200
  },
  background: {
    type: 'image',
    value: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1920',
    blur: true
  },
  theme: 'dark',
  showNames: true,
  showRoles: true,
  showBios: true,
  members: [
    {
      id: '1',
      name: 'Expert One',
      role: 'Senior Consultant',
      image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400',
      bio: 'Specializing in digital transformation',
      achievements: ['10+ years experience', 'Certified Professional']
    },
    {
      id: '2',
      name: 'Expert Two',
      role: 'Strategy Advisor',
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400',
      bio: 'Business strategy and growth expert',
      achievements: ['MBA Harvard', 'Forbes Contributor']
    },
    {
      id: '3',
      name: 'Expert Three',
      role: 'Technical Architect',
      image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400',
      bio: 'Cloud architecture specialist',
      achievements: ['AWS Certified', 'Google Cloud Expert']
    },
    {
      id: '4',
      name: 'Expert Four',
      role: 'Innovation Lead',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
      bio: 'Driving innovation and change',
      achievements: ['Patent Holder', 'TEDx Speaker']
    }
  ]
});

// Example 6: Honeycomb Layout
export const honeycombTeam = teamGlassComponent.template({
  title: 'Hive Mind',
  subtitle: 'Connected and collaborative',
  layout: {
    type: 'honeycomb'
  },
  cardStyle: {
    glassIntensity: 'medium',
    blurAmount: 14,
    borderStyle: 'gradient',
    shadowStyle: 'colored',
    hoverEffect: 'tilt',
    radius: 'full'
  },
  animation: {
    enabled: true,
    type: 'morph'
  },
  background: {
    type: 'mesh',
    opacity: 0.5
  },
  theme: 'cosmic',
  showNames: true,
  showRoles: true,
  members: [
    {
      id: '1',
      name: 'Bee One',
      role: 'Worker',
      image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400',
      gradient: ['#ffd89b', '#19547b']
    },
    {
      id: '2',
      name: 'Bee Two',
      role: 'Builder',
      image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400',
      gradient: ['#ffecd2', '#fcb69f']
    },
    {
      id: '3',
      name: 'Bee Three',
      role: 'Scout',
      image: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400',
      gradient: ['#a1c4fd', '#c2e9fb']
    }
  ]
});

// AI Usage Examples
export const aiExamples = {
  'I need glassmorphism team cards': startupTeamGlass,
  'Create floating team layout': agencyTeamFloating,
  'Add corporate team carousel': corporateCarousel,
  'Build circular team display': circularTeam,
  'Show stacked team cards': stackedTeam,
  'Make honeycomb team grid': honeycombTeam
};