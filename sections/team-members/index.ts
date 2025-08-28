/**
 * @component Team Members Grid
 * @description Team member cards and profiles display
 * @category sections
 * @usage team, members, staff, employees, about, profiles
 * @style modern, minimal, bordered, shadowed, gradient, glassmorphic, neon, creative
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for interactions
 * @keywords team, members, staff, employees, profiles, about, grid
 * @difficulty intermediate
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { teamMembersTemplate } from './template';
import { TeamMembersProps } from './types';
import { teamMembersVariants } from './variants';

export const teamMembersComponent: NexiteComponent<TeamMembersProps> = {
  // Basic Information
  id: 'nx-sections-team-members',
  label: 'Team Members Grid',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>`,
  description: 'Team member cards and profiles display',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive team members grid component for displaying staff profiles, employee cards, and team member information. Features multiple layouts including grid, cards, list, detailed views, and circular layouts. Includes social links, skills, achievements, filtering, search functionality, and various hover effects.',
    keywords: [
      // Primary keywords
      'team', 'members', 'staff', 'employees', 'profiles', 'about',
      'team-grid', 'staff-cards', 'employee-profiles', 'team-section',
      
      // Feature keywords
      'team-members', 'staff-profiles', 'employee-cards', 'team-cards',
      'member-profiles', 'staff-grid', 'employee-grid', 'team-showcase',
      'profile-cards', 'staff-showcase', 'team-directory', 'member-list',
      
      // Layout keywords
      'grid-layout', 'card-layout', 'list-view', 'detailed-cards',
      'circular-avatars', 'overlapping-cards', 'masonry-grid', 'minimal-cards',
      
      // Content keywords
      'social-links', 'contact-info', 'skills-badges', 'achievements',
      'team-bio', 'role-title', 'department', 'location', 'status-indicator',
      
      // Use case keywords
      'about-page', 'company-team', 'startup-team', 'agency-team',
      'developer-team', 'leadership-team', 'management-team', 'advisory-board',
      
      // Interactive keywords
      'filterable-team', 'searchable-members', 'hover-effects', 'member-modal',
      'profile-popup', 'team-filter', 'member-search', 'interactive-cards'
    ],
    
    useCases: [
      'team-section', 'about-page', 'staff-directory', 'employee-showcase',
      'company-team', 'leadership-profiles', 'team-members', 'staff-cards'
    ],
    
    styles: [
      'modern', 'minimal', 'bordered', 'shadowed', 'gradient',
      'glassmorphic', 'neon', 'creative'
    ],
    
    variants: [
      'grid', 'cards', 'list', 'minimal', 'detailed',
      'circular', 'overlapping', 'masonry'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'Add team section',
      'Create team grid',
      'Add staff profiles',
      'Create employee cards',
      'Add member showcase',
      'Create about team',
      'Add leadership team',
      'Create team directory',
      'Add staff cards',
      'Create member profiles',
      'Add team members',
      'Create staff showcase'
    ],
    
    industries: [
      'corporate', 'startup', 'agency', 'consulting', 'technology',
      'healthcare', 'education', 'nonprofit', 'finance', 'creative'
    ]
  },

  // Template & Rendering
  template: teamMembersTemplate,
  
  // Default Props
  defaultProps: {
    members: [
      {
        id: '1',
        name: 'Sarah Johnson',
        role: 'CEO & Founder',
        department: 'Leadership',
        avatar: 'https://i.pravatar.cc/300?img=1',
        bio: 'Visionary leader with 15+ years of experience in tech startups and digital transformation.',
        email: 'sarah@company.com',
        location: 'San Francisco, CA',
        social: [
          { platform: 'linkedin', url: 'https://linkedin.com/in/sarahjohnson' },
          { platform: 'twitter', url: 'https://twitter.com/sarahjohnson' }
        ],
        skills: ['Leadership', 'Strategy', 'Product Vision'],
        featured: true,
        status: 'online'
      },
      {
        id: '2',
        name: 'Michael Chen',
        role: 'CTO',
        department: 'Engineering',
        avatar: 'https://i.pravatar.cc/300?img=2',
        bio: 'Full-stack developer turned tech leader, passionate about scalable architecture and team growth.',
        email: 'michael@company.com',
        location: 'New York, NY',
        social: [
          { platform: 'linkedin', url: 'https://linkedin.com/in/michaelchen' },
          { platform: 'github', url: 'https://github.com/michaelchen' }
        ],
        skills: ['Engineering', 'Architecture', 'DevOps'],
        status: 'online'
      },
      {
        id: '3',
        name: 'Emily Rodriguez',
        role: 'Head of Design',
        department: 'Design',
        avatar: 'https://i.pravatar.cc/300?img=3',
        bio: 'Creative designer with a passion for user-centered design and digital experiences.',
        email: 'emily@company.com',
        location: 'Los Angeles, CA',
        social: [
          { platform: 'dribbble', url: 'https://dribbble.com/emilyrodriguez' },
          { platform: 'behance', url: 'https://behance.net/emilyrodriguez' }
        ],
        skills: ['UI/UX Design', 'Prototyping', 'Brand Design'],
        status: 'busy'
      }
    ],
    layout: 'cards',
    style: 'modern',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    spacing: 'normal',
    hoverEffect: 'lift',
    avatarStyle: 'circle',
    avatarSize: 'lg',
    showRole: true,
    showBio: true,
    showSocial: true,
    showStatus: true,
    textAlign: 'center',
    padding: 'lg',
    maxWidth: 'xl',
    cardShadow: 'md'
  },

  // Variants Configuration
  variants: teamMembersVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: false,
    animations: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: ['members'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Meet Our Team',
      subtitle: 'Our People',
      description: 'We\'re a diverse team of passionate individuals working together to build amazing products.',
      members: [
        {
          id: 'demo-1',
          name: 'Alexandra Mitchell',
          role: 'Founder & CEO',
          department: 'Leadership',
          avatar: 'https://i.pravatar.cc/300?img=5',
          bio: 'Entrepreneur and tech visionary with a passion for building products that make a difference. 10+ years leading high-growth startups.',
          email: 'alex@company.com',
          phone: '+1 (555) 123-4567',
          location: 'San Francisco, CA',
          social: [
            { platform: 'linkedin', url: 'https://linkedin.com/in/alexmitchell' },
            { platform: 'twitter', url: 'https://twitter.com/alexmitchell' },
            { platform: 'website', url: 'https://alexmitchell.com' }
          ],
          skills: ['Leadership', 'Product Strategy', 'Fundraising', 'Team Building'],
          experience: '10+ years',
          featured: true,
          status: 'online',
          badge: {
            text: 'FOUNDER',
            color: '#6366f1'
          },
          achievements: [
            { icon: '🏆', label: 'Forbes 30 Under 30' },
            { icon: '🚀', label: 'TechCrunch Disrupt Winner' }
          ]
        },
        {
          id: 'demo-2',
          name: 'Marcus Thompson',
          role: 'Chief Technology Officer',
          department: 'Engineering',
          avatar: 'https://i.pravatar.cc/300?img=12',
          bio: 'Former Google engineer with expertise in distributed systems and machine learning. Loves building scalable products that serve millions.',
          email: 'marcus@company.com',
          location: 'Seattle, WA',
          social: [
            { platform: 'linkedin', url: 'https://linkedin.com/in/marcusthompson' },
            { platform: 'github', url: 'https://github.com/marcusthompson' },
            { platform: 'twitter', url: 'https://twitter.com/marcustech' }
          ],
          skills: ['System Architecture', 'Machine Learning', 'Cloud Computing', 'Team Leadership'],
          experience: '12+ years',
          status: 'online',
          achievements: [
            { icon: '💻', label: 'Ex-Google Engineer' },
            { icon: '📚', label: 'Published Author' }
          ]
        },
        {
          id: 'demo-3',
          name: 'Sophia Chen',
          role: 'Head of Product Design',
          department: 'Design',
          avatar: 'https://i.pravatar.cc/300?img=9',
          bio: 'Award-winning designer focused on creating intuitive and delightful user experiences. Previously at Apple and Airbnb.',
          email: 'sophia@company.com',
          location: 'New York, NY',
          social: [
            { platform: 'dribbble', url: 'https://dribbble.com/sophiachen' },
            { platform: 'behance', url: 'https://behance.net/sophiachen' },
            { platform: 'linkedin', url: 'https://linkedin.com/in/sophiachen' }
          ],
          skills: ['Product Design', 'User Research', 'Design Systems', 'Prototyping'],
          experience: '8+ years',
          status: 'busy',
          achievements: [
            { icon: '🎨', label: 'Design Award Winner' },
            { icon: '🍎', label: 'Ex-Apple Designer' }
          ]
        },
        {
          id: 'demo-4',
          name: 'David Kim',
          role: 'VP of Engineering',
          department: 'Engineering',
          avatar: 'https://i.pravatar.cc/300?img=15',
          bio: 'Engineering leader with a track record of building and scaling high-performance teams. Expertise in modern web technologies.',
          email: 'david@company.com',
          location: 'Austin, TX',
          social: [
            { platform: 'linkedin', url: 'https://linkedin.com/in/davidkim' },
            { platform: 'github', url: 'https://github.com/davidkim' }
          ],
          skills: ['Engineering Management', 'Full-Stack Development', 'DevOps', 'Agile'],
          experience: '9+ years',
          status: 'online'
        },
        {
          id: 'demo-5',
          name: 'Rachel Foster',
          role: 'Head of Marketing',
          department: 'Marketing',
          avatar: 'https://i.pravatar.cc/300?img=16',
          bio: 'Growth marketer with a data-driven approach to customer acquisition and brand building. Former VP at HubSpot.',
          email: 'rachel@company.com',
          location: 'Boston, MA',
          social: [
            { platform: 'linkedin', url: 'https://linkedin.com/in/rachelfoster' },
            { platform: 'twitter', url: 'https://twitter.com/rachelfoster' }
          ],
          skills: ['Growth Marketing', 'Brand Strategy', 'Content Marketing', 'Analytics'],
          experience: '7+ years',
          status: 'away',
          achievements: [
            { icon: '📈', label: 'Growth Expert' },
            { icon: '🧡', label: 'Ex-HubSpot VP' }
          ]
        },
        {
          id: 'demo-6',
          name: 'James Wilson',
          role: 'Senior Full-Stack Developer',
          department: 'Engineering',
          avatar: 'https://i.pravatar.cc/300?img=18',
          bio: 'Passionate developer who loves clean code and modern technologies. Open source contributor and mentor.',
          email: 'james@company.com',
          location: 'Denver, CO',
          social: [
            { platform: 'github', url: 'https://github.com/jameswilson' },
            { platform: 'linkedin', url: 'https://linkedin.com/in/jameswilson' },
            { platform: 'twitter', url: 'https://twitter.com/jameswilson' }
          ],
          skills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'AWS'],
          experience: '6+ years',
          status: 'online'
        },
        {
          id: 'demo-7',
          name: 'Maria Garcia',
          role: 'UX Researcher',
          department: 'Design',
          avatar: 'https://i.pravatar.cc/300?img=20',
          bio: 'User researcher passionate about understanding user needs and translating insights into product improvements.',
          email: 'maria@company.com',
          location: 'San Diego, CA',
          social: [
            { platform: 'linkedin', url: 'https://linkedin.com/in/mariagarcia' }
          ],
          skills: ['User Research', 'Data Analysis', 'Usability Testing', 'Survey Design'],
          experience: '5+ years',
          status: 'offline'
        },
        {
          id: 'demo-8',
          name: 'Thomas Anderson',
          role: 'DevOps Engineer',
          department: 'Engineering',
          avatar: 'https://i.pravatar.cc/300?img=22',
          bio: 'Infrastructure specialist focused on automation, monitoring, and reliable deployments. Kubernetes and cloud expert.',
          email: 'thomas@company.com',
          location: 'Portland, OR',
          social: [
            { platform: 'github', url: 'https://github.com/thomasanderson' },
            { platform: 'linkedin', url: 'https://linkedin.com/in/thomasanderson' }
          ],
          skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform', 'Monitoring'],
          experience: '7+ years',
          status: 'online'
        }
      ],
      layout: 'cards',
      style: 'shadowed',
      columns: {
        mobile: 1,
        tablet: 2,
        desktop: 4
      },
      spacing: 'normal',
      hoverEffect: 'lift',
      avatarStyle: 'circle',
      avatarSize: 'xl',
      showRole: true,
      showDepartment: false,
      showBio: true,
      showSocial: true,
      showEmail: false,
      showLocation: true,
      showSkills: true,
      showStatus: true,
      showAchievements: true,
      filterable: true,
      filterCategories: ['Leadership', 'Engineering', 'Design', 'Marketing'],
      searchable: true,
      searchPlaceholder: 'Search team members...',
      textAlign: 'center',
      enableAnimations: true,
      staggerAnimation: true,
      padding: 'xl',
      maxWidth: '2xl',
      cardShadow: 'lg',
      cta: {
        text: 'Want to join our amazing team?',
        buttonText: 'View Open Positions',
        buttonUrl: '/careers',
        buttonVariant: 'primary'
      }
    },
    containerClasses: '',
    description: 'Team members grid with profiles, social links, and filtering capabilities'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['team', 'members', 'staff', 'profiles', 'about', 'grid', 'sections']
};

export default teamMembersComponent;

// Export types for external use
export type { 
  TeamMembersProps, 
  TeamMember,
  SocialLink,
  GridLayout,
  GridStyle,
  HoverEffect,
  AvatarStyle
} from './types';
export { teamMembersVariants } from './variants';
export { teamMembersTemplate } from './template';