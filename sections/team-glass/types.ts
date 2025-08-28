/**
 * @fileoverview TypeScript interfaces for Glassmorphism Team Cards component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Social media link configuration
 */
export interface TeamSocialLink {
  /** Platform name */
  platform: 'twitter' | 'linkedin' | 'github' | 'instagram' | 'facebook' | 'dribbble' | 'behance' | 'website';
  
  /** Profile URL */
  url: string;
  
  /** Custom icon (optional) */
  icon?: string;
  
  /** Hover color */
  hoverColor?: string;
}

/**
 * Team member skill/expertise
 */
export interface TeamSkill {
  /** Skill name */
  name: string;
  
  /** Skill level (0-100) */
  level?: number;
  
  /** Skill color */
  color?: string;
  
  /** Show as badge */
  badge?: boolean;
}

/**
 * Team member configuration
 */
export interface TeamMember {
  /** Unique member ID */
  id: string;
  
  /** Member name */
  name: string;
  
  /** Job title/role */
  role: string;
  
  /** Department/team */
  department?: string;
  
  /** Profile image URL */
  image: string;
  
  /** Alternative image for hover */
  hoverImage?: string;
  
  /** Bio/description */
  bio?: string;
  
  /** Email address */
  email?: string;
  
  /** Phone number */
  phone?: string;
  
  /** Location */
  location?: string;
  
  /** Social media links */
  social?: TeamSocialLink[];
  
  /** Skills/expertise */
  skills?: TeamSkill[];
  
  /** Status (online/offline/busy) */
  status?: 'online' | 'offline' | 'busy' | 'away';
  
  /** Featured member */
  featured?: boolean;
  
  /** Custom accent color */
  accentColor?: string;
  
  /** Gradient colors [from, to] */
  gradient?: [string, string];
  
  /** Custom CSS classes */
  className?: string;
  
  /** Availability for hire/contact */
  available?: boolean;
  
  /** Years of experience */
  experience?: string;
  
  /** Achievements/awards */
  achievements?: string[];
  
  /** Quote from member */
  quote?: string;
  
  /** Animation delay (ms) */
  animationDelay?: number;
}

/**
 * Card style configuration
 */
export interface GlassCardStyle {
  /** Glass effect intensity */
  glassIntensity?: 'light' | 'medium' | 'strong' | 'ultra';
  
  /** Blur amount */
  blurAmount?: number;
  
  /** Border style */
  borderStyle?: 'none' | 'solid' | 'gradient' | 'glow';
  
  /** Shadow style */
  shadowStyle?: 'none' | 'soft' | 'hard' | 'colored' | 'neon';
  
  /** Background overlay */
  overlay?: 'none' | 'gradient' | 'pattern' | 'mesh';
  
  /** Hover effect */
  hoverEffect?: 'lift' | 'tilt' | 'flip' | 'glow' | 'morph' | 'none';
  
  /** Corner radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

/**
 * Layout configuration
 */
export interface GlassLayout {
  /** Layout type */
  type: 'grid' | 'carousel' | 'stacked' | 'honeycomb' | 'floating' | 'circular';
  
  /** Number of columns */
  columns?: {
    mobile?: 1 | 2;
    tablet?: 2 | 3 | 4;
    desktop?: 3 | 4 | 5 | 6;
  };
  
  /** Gap between cards */
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Card overlap (for stacked layout) */
  overlap?: boolean;
  
  /** Stagger cards (for visual interest) */
  stagger?: boolean;
}

/**
 * Animation configuration
 */
export interface GlassAnimation {
  /** Enable animations */
  enabled: boolean;
  
  /** Animation type */
  type: 'fade' | 'slide' | 'scale' | 'rotate' | 'morph' | 'float';
  
  /** Animation duration (ms) */
  duration?: number;
  
  /** Stagger delay (ms) */
  stagger?: number;
  
  /** Enable parallax on scroll */
  parallax?: boolean;
  
  /** Enable hover animations */
  hover?: boolean;
  
  /** Enable 3D transforms */
  enable3D?: boolean;
  
  /** Auto-rotate (for circular layout) */
  autoRotate?: boolean;
  
  /** Rotation speed (for circular layout) */
  rotationSpeed?: number;
}

/**
 * Background configuration
 */
export interface GlassBackground {
  /** Background type */
  type: 'none' | 'gradient' | 'mesh' | 'aurora' | 'particles' | 'video' | 'image';
  
  /** Background value (URL, gradient, etc.) */
  value?: string;
  
  /** Gradient colors */
  colors?: string[];
  
  /** Opacity */
  opacity?: number;
  
  /** Animated background */
  animated?: boolean;
  
  /** Blur background */
  blur?: boolean;
}

/**
 * Glassmorphism Team Cards component properties
 */
export interface TeamGlassProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section tagline */
  tagline?: string;
  
  /** Team members */
  members: TeamMember[];
  
  /** Layout configuration */
  layout?: GlassLayout;
  
  /** Card style configuration */
  cardStyle?: GlassCardStyle;
  
  /** Animation configuration */
  animation?: GlassAnimation;
  
  /** Background configuration */
  background?: GlassBackground;
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'gradient' | 'neon' | 'cosmic';
  
  /** Show member names */
  showNames?: boolean;
  
  /** Show roles */
  showRoles?: boolean;
  
  /** Show departments */
  showDepartments?: boolean;
  
  /** Show bios */
  showBios?: boolean;
  
  /** Show social links */
  showSocial?: boolean;
  
  /** Show skills */
  showSkills?: boolean;
  
  /** Show contact info */
  showContact?: boolean;
  
  /** Show status indicators */
  showStatus?: boolean;
  
  /** Enable quick view modal */
  enableQuickView?: boolean;
  
  /** Enable filtering */
  enableFilter?: boolean;
  
  /** Filter by departments */
  filterDepartments?: string[];
  
  /** Enable search */
  enableSearch?: boolean;
  
  /** Enable team member comparison */
  enableCompare?: boolean;
  
  /** Max members to show initially */
  maxVisible?: number;
  
  /** Show load more button */
  showLoadMore?: boolean;
  
  /** Container classes */
  containerClassName?: string;
  
  /** Card classes */
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Enable interactive mode */
  interactive?: boolean;
  
  /** Custom cursor */
  cursorStyle?: 'default' | 'pointer' | 'grab';
}

/**
 * Glass effect presets
 */
export interface GlassPreset {
  name: string;
  description: string;
  config: GlassCardStyle;
}

/**
 * Layout preset configuration
 */
export interface GlassLayoutPreset {
  name: string;
  description: string;
  pattern: string;
  columns: number;
}