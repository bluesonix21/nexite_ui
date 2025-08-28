/**
 * @component Glassmorphism Team Cards
 * @description Modern team member cards with glassmorphism effects and creative layouts (grid, carousel, stacked, honeycomb, floating, circular)
 * @category sections
 * @usage team, about, staff, organization, leadership, experts, crew, personnel
 * @style glassmorphism, glass, blur, gradient, neon, cosmic, modern, transparent
 * @responsive mobile-first design, adaptive layouts, touch-friendly interactions
 * @dependencies tailwindcss, animations, backdrop-filter, 3D transforms
 * @keywords team, glass, glassmorphism, cards, members, staff, about, profiles
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { teamGlassTemplate } from './template';
import { TeamGlassProps } from './types';
import { teamGlassVariants } from './variants';

export const teamGlassComponent: NexiteComponent<TeamGlassProps> = {
  // Basic Information
  id: 'nx-sections-team-glass',
  label: 'Glassmorphism Team Cards',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>`,
  description: 'Modern team member cards with glassmorphism effects',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A sophisticated team member display component featuring glassmorphism effects with multiple creative layouts including grid, carousel, stacked, honeycomb, floating, and circular arrangements. Includes rich member profiles with social links, skills, status indicators, and achievements. Features glass intensity presets (light, medium, strong, ultra), animated backgrounds (mesh, aurora, particles), hover effects (tilt, flip, morph, glow), and interactive filtering/search capabilities.',
    
    keywords: [
      // Primary keywords
      'team', 'glass', 'glassmorphism', 'cards', 'members',
      'staff', 'about', 'profiles', 'organization', 'crew',
      
      // Layout keywords
      'grid', 'carousel', 'stacked', 'honeycomb', 'floating',
      'circular', 'hexagon', 'orbit', 'creative-layout',
      
      // Style keywords
      'blur', 'backdrop-filter', 'transparent', 'frosted-glass',
      'gradient', 'neon', 'cosmic', 'aurora', 'modern',
      
      // Feature keywords
      'social-links', 'skills', 'status', 'achievements',
      'filtering', 'search', 'quick-view', 'parallax',
      '3d-transforms', 'animations', 'hover-effects',
      
      // Business keywords
      'leadership', 'executives', 'experts', 'founders',
      'employees', 'consultants', 'advisors', 'directors'
    ],
    
    useCases: [
      'team', 'about', 'staff', 'organization', 'leadership',
      'experts', 'crew', 'personnel', 'employees', 'founders',
      'executives', 'consultants', 'advisors', 'directors'
    ],
    
    styles: [
      'glassmorphism', 'glass', 'blur', 'gradient', 'neon',
      'cosmic', 'modern', 'transparent', 'frosted', 'crystal'
    ],
    
    variants: [
      'light', 'medium', 'strong', 'ultra', 'neon', 'cosmic',
      'grid', 'carousel', 'stacked', 'honeycomb', 'floating', 'circular'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-team',
      'nx-sections-testimonials'
    ],
    
    intents: [
      'I need glassmorphism team cards',
      'Create team section with glass effect',
      'Add team members with blur',
      'Build floating team layout',
      'Make circular team display',
      'Show team carousel',
      'Display staff profiles',
      'Create about us team',
      'Add leadership team',
      'Build expert profiles',
      'Show organization members',
      'Add team with social links'
    ],
    
    industries: [
      'technology', 'startup', 'agency', 'corporate', 'consulting',
      'creative', 'healthcare', 'education', 'finance', 'nonprofit',
      'saas', 'ecommerce', 'media', 'professional-services'
    ]
  },

  // Template & Rendering
  template: teamGlassTemplate,
  
  // Default Props
  defaultProps: {
    title: 'Meet Our Team',
    subtitle: 'The talented people behind our success',
    layout: {
      type: 'grid',
      columns: { mobile: 1, tablet: 2, desktop: 4 },
      gap: 'lg'
    },
    cardStyle: {
      glassIntensity: 'medium',
      blurAmount: 12,
      borderStyle: 'gradient',
      shadowStyle: 'soft',
      hoverEffect: 'tilt',
      radius: 'xl'
    },
    animation: {
      enabled: true,
      type: 'fade',
      stagger: 100,
      hover: true
    },
    background: {
      type: 'gradient',
      opacity: 1
    },
    theme: 'dark',
    showNames: true,
    showRoles: true,
    showBios: true,
    showSocial: true,
    showSkills: false,
    cursorStyle: 'pointer',
    members: [
      {
        id: '1',
        name: 'John Doe',
        role: 'CEO & Founder',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
        bio: 'Visionary leader with 15+ years of experience',
        social: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ],
        gradient: ['#667eea', '#764ba2']
      },
      {
        id: '2',
        name: 'Jane Smith',
        role: 'CTO',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
        bio: 'Tech innovator passionate about scalable solutions',
        social: [
          { platform: 'github', url: 'https://github.com' },
          { platform: 'linkedin', url: 'https://linkedin.com' }
        ],
        gradient: ['#f093fb', '#f5576c']
      },
      {
        id: '3',
        name: 'Mike Johnson',
        role: 'Head of Design',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
        bio: 'Creating beautiful experiences that users love',
        social: [
          { platform: 'dribbble', url: 'https://dribbble.com' },
          { platform: 'behance', url: 'https://behance.net' }
        ],
        gradient: ['#4facfe', '#00f2fe']
      },
      {
        id: '4',
        name: 'Sarah Wilson',
        role: 'Marketing Director',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
        bio: 'Connecting brands with their audience',
        social: [
          { platform: 'instagram', url: 'https://instagram.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ],
        gradient: ['#43e97b', '#38f9d7']
      }
    ]
  },

  // Variants Configuration
  variants: teamGlassVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    glassmorphism: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['members'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: '✨ Meet Our Team',
      subtitle: 'The brilliant minds behind our innovation',
      tagline: 'Our People',
      layout: {
        type: 'grid',
        columns: { mobile: 1, tablet: 2, desktop: 3 },
        gap: 'xl'
      },
      cardStyle: {
        glassIntensity: 'strong',
        blurAmount: 20,
        borderStyle: 'gradient',
        shadowStyle: 'colored',
        hoverEffect: 'glow',
        radius: 'xl'
      },
      animation: {
        enabled: true,
        type: 'fade',
        stagger: 150,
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
          name: 'Alex Rivera',
          role: 'Creative Director',
          department: 'Design',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
          bio: 'Pushing creative boundaries for over a decade',
          social: [
            { platform: 'linkedin', url: '#' },
            { platform: 'dribbble', url: '#' }
          ],
          skills: [
            { name: 'UI/UX', level: 95, color: '#667eea' },
            { name: 'Branding', level: 90, color: '#764ba2' }
          ],
          status: 'online',
          featured: true,
          gradient: ['#667eea', '#764ba2']
        },
        {
          id: '2',
          name: 'Sam Chen',
          role: 'Lead Developer',
          department: 'Engineering',
          image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
          bio: 'Building scalable solutions with modern tech',
          social: [
            { platform: 'github', url: '#' },
            { platform: 'twitter', url: '#' }
          ],
          skills: [
            { name: 'React', badge: true },
            { name: 'Node.js', badge: true },
            { name: 'TypeScript', badge: true }
          ],
          status: 'busy',
          gradient: ['#f093fb', '#f5576c']
        },
        {
          id: '3',
          name: 'Jordan Taylor',
          role: 'Product Manager',
          department: 'Product',
          image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
          bio: 'Turning ideas into products users love',
          social: [
            { platform: 'linkedin', url: '#' }
          ],
          skills: [
            { name: 'Strategy', level: 88, color: '#4facfe' },
            { name: 'Analytics', level: 85, color: '#00f2fe' }
          ],
          status: 'online',
          gradient: ['#4facfe', '#00f2fe']
        }
      ]
    },
    containerClasses: 'min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900',
    description: 'Modern team cards with glassmorphism effects and rich animations'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['team', 'glass', 'glassmorphism', 'cards', 'profiles', 'about', 'modern']
};

export default teamGlassComponent;

// Export types for external use
export type { 
  TeamGlassProps, 
  TeamMember, 
  TeamSocialLink,
  TeamSkill,
  GlassCardStyle,
  GlassLayout,
  GlassAnimation,
  GlassBackground
} from './types';
export { teamGlassVariants } from './variants';
export { teamGlassTemplate } from './template';