/**
 * @fileoverview Team Members Grid example configurations
 * Ready-to-use team member examples for different use cases
 */

import { TeamMembersProps } from './types';

/**
 * Startup team example
 */
export const startupTeamExample: TeamMembersProps = {
  title: 'Meet the Dream Team',
  subtitle: 'Our Founders',
  description: 'We\'re a small but mighty team of entrepreneurs building the future of technology.',
  members: [
    {
      id: 'startup-1',
      name: 'Alex Chen',
      role: 'CEO & Co-Founder',
      avatar: 'https://i.pravatar.cc/300?img=30',
      bio: 'Former Google PM turned entrepreneur. Passionate about AI and its potential to solve real-world problems.',
      social: [
        { platform: 'linkedin', url: 'https://linkedin.com/in/alexchen' },
        { platform: 'twitter', url: 'https://twitter.com/alexchen' }
      ],
      skills: ['Product Strategy', 'AI/ML', 'Fundraising'],
      featured: true,
      badge: {
        text: 'CO-FOUNDER',
        color: '#10b981'
      }
    },
    {
      id: 'startup-2',
      name: 'Sophie Martinez',
      role: 'CTO & Co-Founder',
      avatar: 'https://i.pravatar.cc/300?img=31',
      bio: 'Full-stack engineer with 8+ years at Meta. Loves building scalable systems and mentoring junior developers.',
      social: [
        { platform: 'github', url: 'https://github.com/sophiemartinez' },
        { platform: 'linkedin', url: 'https://linkedin.com/in/sophiemartinez' }
      ],
      skills: ['System Architecture', 'React', 'Python'],
      featured: true,
      badge: {
        text: 'CO-FOUNDER',
        color: '#10b981'
      }
    },
    {
      id: 'startup-3',
      name: 'Marcus Johnson',
      role: 'Head of Design',
      avatar: 'https://i.pravatar.cc/300?img=32',
      bio: 'Award-winning designer who believes in human-centered design. Previously designed products used by millions.',
      social: [
        { platform: 'dribbble', url: 'https://dribbble.com/marcusjohnson' },
        { platform: 'linkedin', url: 'https://linkedin.com/in/marcusjohnson' }
      ],
      skills: ['Product Design', 'Design Systems', 'User Research']
    }
  ],
  layout: 'detailed',
  style: 'gradient',
  columns: { mobile: 1, tablet: 2, desktop: 3 },
  hoverEffect: 'scale',
  showBio: true,
  showSocial: true,
  showSkills: true,
  enableAnimations: true,
  staggerAnimation: true
};

/**
 * Corporate leadership team
 */
export const corporateLeadershipExample: TeamMembersProps = {
  title: 'Executive Leadership',
  subtitle: 'Leadership Team',
  description: 'Our experienced leadership team guides the company\'s strategic vision and growth.',
  members: [
    {
      id: 'corp-1',
      name: 'Robert Thompson',
      role: 'Chief Executive Officer',
      department: 'Executive',
      avatar: 'https://i.pravatar.cc/300?img=40',
      bio: 'Seasoned executive with 20+ years of experience leading Fortune 500 companies through digital transformation.',
      location: 'New York, NY',
      social: [
        { platform: 'linkedin', url: 'https://linkedin.com/in/robertthompson' }
      ],
      achievements: [
        { icon: '🏆', label: 'CEO of the Year 2023' },
        { icon: '📚', label: 'Harvard Business Review Contributor' }
      ]
    },
    {
      id: 'corp-2',
      name: 'Jennifer Wu',
      role: 'Chief Financial Officer',
      department: 'Finance',
      avatar: 'https://i.pravatar.cc/300?img=41',
      bio: 'Financial strategist with expertise in M&A, public offerings, and international expansion. Former Goldman Sachs partner.',
      location: 'San Francisco, CA',
      social: [
        { platform: 'linkedin', url: 'https://linkedin.com/in/jenniferwu' }
      ],
      achievements: [
        { icon: '💰', label: 'Ex-Goldman Sachs Partner' },
        { icon: '📊', label: 'CFO Excellence Award' }
      ]
    },
    {
      id: 'corp-3',
      name: 'Michael Rodriguez',
      role: 'Chief Technology Officer',
      department: 'Technology',
      avatar: 'https://i.pravatar.cc/300?img=42',
      bio: 'Technology visionary with deep expertise in cloud architecture, cybersecurity, and emerging technologies.',
      location: 'Austin, TX',
      social: [
        { platform: 'linkedin', url: 'https://linkedin.com/in/michaelrodriguez' },
        { platform: 'twitter', url: 'https://twitter.com/michaelrodriguez' }
      ],
      achievements: [
        { icon: '🔒', label: 'Cybersecurity Expert' },
        { icon: '☁️', label: 'Cloud Innovation Leader' }
      ]
    },
    {
      id: 'corp-4',
      name: 'Sarah Kim',
      role: 'Chief Marketing Officer',
      department: 'Marketing',
      avatar: 'https://i.pravatar.cc/300?img=43',
      bio: 'Brand strategist and growth marketer with a track record of building iconic brands and driving customer acquisition.',
      location: 'Los Angeles, CA',
      social: [
        { platform: 'linkedin', url: 'https://linkedin.com/in/sarahkim' },
        { platform: 'twitter', url: 'https://twitter.com/sarahkim' }
      ],
      achievements: [
        { icon: '🎯', label: 'Marketing Leader of the Year' },
        { icon: '📈', label: 'Growth Expert' }
      ]
    }
  ],
  layout: 'cards',
  style: 'minimal',
  columns: { mobile: 1, tablet: 2, desktop: 4 },
  hoverEffect: 'none',
  showBio: true,
  showLocation: true,
  showAchievements: true,
  avatarStyle: 'square',
  textAlign: 'center'
};

/**
 * Agency creative team
 */
export const agencyCreativeExample: TeamMembersProps = {
  title: 'Creative Minds',
  subtitle: 'Our Team',
  description: 'Meet the talented individuals who bring ideas to life.',
  members: [
    {
      id: 'agency-1',
      name: 'Luna Rodriguez',
      role: 'Creative Director',
      avatar: 'https://i.pravatar.cc/300?img=50',
      bio: 'Visionary creative with 12+ years crafting award-winning campaigns for global brands.',
      social: [
        { platform: 'dribbble', url: 'https://dribbble.com/lunarodriguez' },
        { platform: 'instagram', url: 'https://instagram.com/lunarodriguez' }
      ],
      skills: ['Creative Strategy', 'Brand Design', 'Art Direction'],
      badge: {
        text: 'CREATIVE LEAD',
        color: '#f59e0b'
      }
    },
    {
      id: 'agency-2',
      name: 'Jake Thompson',
      role: 'Senior Copywriter',
      avatar: 'https://i.pravatar.cc/300?img=51',
      bio: 'Wordsmith who believes great copy can change the world. Cannes Lions winner.',
      social: [
        { platform: 'twitter', url: 'https://twitter.com/jakethompson' },
        { platform: 'linkedin', url: 'https://linkedin.com/in/jakethompson' }
      ],
      skills: ['Copywriting', 'Brand Voice', 'Content Strategy'],
      achievements: [
        { icon: '🦁', label: 'Cannes Lions Winner' }
      ]
    },
    {
      id: 'agency-3',
      name: 'Zoe Chen',
      role: 'UI/UX Designer',
      avatar: 'https://i.pravatar.cc/300?img=52',
      bio: 'Designer passionate about creating digital experiences that delight users.',
      social: [
        { platform: 'behance', url: 'https://behance.net/zoechen' },
        { platform: 'dribbble', url: 'https://dribbble.com/zoechen' }
      ],
      skills: ['UI Design', 'UX Research', 'Prototyping']
    },
    {
      id: 'agency-4',
      name: 'Carlos Santos',
      role: 'Motion Designer',
      avatar: 'https://i.pravatar.cc/300?img=53',
      bio: 'Animator who brings brands to life through motion. Loves pushing creative boundaries.',
      social: [
        { platform: 'behance', url: 'https://behance.net/carlossantos' },
        { platform: 'instagram', url: 'https://instagram.com/carlossantos' }
      ],
      skills: ['Motion Graphics', 'After Effects', '3D Animation']
    }
  ],
  layout: 'creative',
  style: 'creative',
  columns: { mobile: 1, tablet: 2, desktop: 2 },
  hoverEffect: 'rotate',
  showBio: true,
  showSocial: true,
  showSkills: true,
  avatarSize: '2xl',
  background: {
    type: 'gradient',
    value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  }
};

/**
 * Developer team showcase
 */
export const developerTeamExample: TeamMembersProps = {
  title: 'Engineering Team',
  subtitle: 'Developers',
  description: 'The talented engineers building our products.',
  members: [
    {
      id: 'dev-1',
      name: 'Alex Kim',
      role: 'Senior Frontend Developer',
      department: 'Frontend',
      avatar: 'https://i.pravatar.cc/300?img=60',
      bio: 'React specialist with expertise in performance optimization and component libraries.',
      social: [
        { platform: 'github', url: 'https://github.com/alexkim' },
        { platform: 'linkedin', url: 'https://linkedin.com/in/alexkim' }
      ],
      skills: ['React', 'TypeScript', 'Next.js', 'GraphQL'],
      status: 'online'
    },
    {
      id: 'dev-2',
      name: 'Maria Gonzalez',
      role: 'Backend Engineer',
      department: 'Backend',
      avatar: 'https://i.pravatar.cc/300?img=61',
      bio: 'Node.js expert focused on building scalable APIs and microservices architecture.',
      social: [
        { platform: 'github', url: 'https://github.com/mariagonzalez' },
        { platform: 'twitter', url: 'https://twitter.com/mariagonzalez' }
      ],
      skills: ['Node.js', 'Python', 'PostgreSQL', 'Docker'],
      status: 'busy'
    },
    {
      id: 'dev-3',
      name: 'Sam Wilson',
      role: 'Full-Stack Developer',
      department: 'Full-Stack',
      avatar: 'https://i.pravatar.cc/300?img=62',
      bio: 'Versatile developer comfortable across the entire tech stack.',
      social: [
        { platform: 'github', url: 'https://github.com/samwilson' },
        { platform: 'website', url: 'https://samwilson.dev' }
      ],
      skills: ['JavaScript', 'Python', 'React', 'Django'],
      status: 'away'
    }
  ],
  layout: 'list',
  style: 'neon',
  hoverEffect: 'glow',
  showDepartment: true,
  showSkills: true,
  showStatus: true,
  filterable: true,
  filterCategories: ['Frontend', 'Backend', 'Full-Stack'],
  background: {
    type: 'color',
    value: '#0f172a'
  }
};

/**
 * Minimal team layout
 */
export const minimalTeamExample: TeamMembersProps = {
  title: 'Our Team',
  members: [
    {
      id: 'min-1',
      name: 'John Doe',
      role: 'Founder',
      avatar: 'https://i.pravatar.cc/300?img=70'
    },
    {
      id: 'min-2',
      name: 'Jane Smith',
      role: 'Designer',
      avatar: 'https://i.pravatar.cc/300?img=71'
    },
    {
      id: 'min-3',
      name: 'Bob Johnson',
      role: 'Developer',
      avatar: 'https://i.pravatar.cc/300?img=72'
    },
    {
      id: 'min-4',
      name: 'Alice Brown',
      role: 'Marketer',
      avatar: 'https://i.pravatar.cc/300?img=73'
    }
  ],
  layout: 'minimal',
  style: 'minimal',
  columns: { mobile: 2, tablet: 4, desktop: 4 },
  hoverEffect: 'none',
  showBio: false,
  showSocial: false,
  avatarSize: 'md',
  spacing: 'tight'
};

/**
 * Healthcare team example
 */
export const healthcareTeamExample: TeamMembersProps = {
  title: 'Medical Professionals',
  subtitle: 'Our Doctors',
  description: 'Experienced healthcare professionals dedicated to your well-being.',
  members: [
    {
      id: 'med-1',
      name: 'Dr. Emily Carter',
      role: 'Chief of Medicine',
      avatar: 'https://i.pravatar.cc/300?img=80',
      bio: 'Board-certified internist with 15+ years of experience in patient care and medical leadership.',
      achievements: [
        { icon: '🏥', label: 'Board Certified' },
        { icon: '📋', label: 'Chief of Medicine' }
      ]
    },
    {
      id: 'med-2',
      name: 'Dr. Michael Foster',
      role: 'Cardiologist',
      avatar: 'https://i.pravatar.cc/300?img=81',
      bio: 'Heart specialist focused on preventive cardiology and minimally invasive procedures.',
      achievements: [
        { icon: '❤️', label: 'Cardiology Specialist' },
        { icon: '🏆', label: 'Excellence in Patient Care' }
      ]
    },
    {
      id: 'med-3',
      name: 'Dr. Sarah Lee',
      role: 'Pediatrician',
      avatar: 'https://i.pravatar.cc/300?img=82',
      bio: 'Dedicated to providing comprehensive healthcare for children from infancy through adolescence.',
      achievements: [
        { icon: '👶', label: 'Pediatric Specialist' },
        { icon: '🌟', label: 'Top Pediatrician Award' }
      ]
    }
  ],
  layout: 'cards',
  style: 'bordered',
  columns: { mobile: 1, tablet: 2, desktop: 3 },
  hoverEffect: 'lift',
  showBio: true,
  showAchievements: true,
  avatarStyle: 'circle',
  textAlign: 'center'
};

/**
 * Masonry layout example
 */
export const masonryTeamExample: TeamMembersProps = {
  title: 'Creative Collective',
  subtitle: 'Artists & Creators',
  members: [
    {
      id: 'mas-1',
      name: 'Isabella Rodriguez',
      role: 'Photographer',
      avatar: 'https://i.pravatar.cc/300?img=90',
      bio: 'Visual storyteller capturing moments that matter. Specializing in portrait and lifestyle photography.',
      social: [
        { platform: 'instagram', url: 'https://instagram.com/isabella' }
      ]
    },
    {
      id: 'mas-2',
      name: 'Noah Chen',
      role: 'Illustrator',
      avatar: 'https://i.pravatar.cc/300?img=91',
      bio: 'Digital artist creating vibrant illustrations for brands and publications worldwide.',
      social: [
        { platform: 'behance', url: 'https://behance.net/noahchen' }
      ]
    },
    {
      id: 'mas-3',
      name: 'Olivia Martinez',
      role: 'Content Creator',
      avatar: 'https://i.pravatar.cc/300?img=92',
      bio: 'Storyteller and content strategist helping brands connect with their audience through authentic narratives. Passionate about sustainable living and mindful consumption.',
      social: [
        { platform: 'instagram', url: 'https://instagram.com/olivia' },
        { platform: 'twitter', url: 'https://twitter.com/olivia' }
      ]
    }
  ],
  layout: 'masonry',
  style: 'glassmorphic',
  hoverEffect: 'fade',
  showBio: true,
  showSocial: true,
  background: {
    type: 'gradient',
    value: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)'
  }
};

/**
 * All examples export
 */
export const teamMembersExamples = {
  startup: startupTeamExample,
  corporate: corporateLeadershipExample,
  agency: agencyCreativeExample,
  developers: developerTeamExample,
  minimal: minimalTeamExample,
  healthcare: healthcareTeamExample,
  masonry: masonryTeamExample
};