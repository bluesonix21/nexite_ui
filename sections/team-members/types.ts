/**
 * @fileoverview TypeScript interfaces for Team Members Grid component
 * Team member cards and profiles display
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Social media link
 */
export interface SocialLink {
  /** Platform name */
  platform: 'linkedin' | 'twitter' | 'github' | 'facebook' | 'instagram' | 'dribbble' | 'behance' | 'website' | 'email';
  
  /** Profile URL */
  url: string;
  
  /** Custom icon (optional) */
  icon?: string;
  
  /** Aria label */
  label?: string;
}

/**
 * Team member configuration
 */
export interface TeamMember {
  /** Unique identifier */
  id: string;
  
  /** Member name */
  name: string;
  
  /** Job title/role */
  role: string;
  
  /** Department or team */
  department?: string;
  
  /** Profile photo URL */
  avatar?: string;
  
  /** Short bio/description */
  bio?: string;
  
  /** Email address */
  email?: string;
  
  /** Phone number */
  phone?: string;
  
  /** Location */
  location?: string;
  
  /** Social media links */
  social?: SocialLink[];
  
  /** Skills/expertise */
  skills?: string[];
  
  /** Years of experience */
  experience?: string;
  
  /** Status (online/offline/busy) */
  status?: 'online' | 'offline' | 'busy' | 'away';
  
  /** Is featured member */
  featured?: boolean;
  
  /** Custom badge */
  badge?: {
    text: string;
    color?: string;
  };
  
  /** Achievements */
  achievements?: {
    icon: string;
    label: string;
  }[];
  
  /** Custom CSS class */
  className?: string;
}

/**
 * Grid layout variants
 */
export type GridLayout = 
  | 'grid'            // Standard grid
  | 'cards'           // Card-based layout
  | 'list'            // List view
  | 'minimal'         // Minimal layout
  | 'detailed'        // Detailed cards
  | 'circular'        // Circular avatars focus
  | 'overlapping'     // Overlapping cards
  | 'masonry';        // Masonry layout

/**
 * Grid style variants
 */
export type GridStyle = 
  | 'modern'          // Clean modern design
  | 'minimal'         // Minimalistic
  | 'bordered'        // With borders
  | 'shadowed'        // With shadows
  | 'gradient'        // Gradient backgrounds
  | 'glassmorphic'    // Glass morphism
  | 'neon'            // Neon style
  | 'creative';       // Creative design

/**
 * Hover effect type
 */
export type HoverEffect = 
  | 'none'            // No effect
  | 'lift'            // Lift up
  | 'scale'           // Scale up
  | 'flip'            // Flip card
  | 'slide'           // Slide info
  | 'fade'            // Fade overlay
  | 'rotate'          // Rotate slightly
  | 'glow';           // Glow effect

/**
 * Avatar style
 */
export type AvatarStyle = 
  | 'circle'          // Circular
  | 'square'          // Square
  | 'rounded'         // Rounded corners
  | 'hexagon'         // Hexagonal
  | 'blob';           // Organic blob shape

/**
 * Team Members Grid component props
 */
export interface TeamMembersProps extends BaseComponentProps {
  /** Team members data */
  members: TeamMember[];
  
  /** Layout variant */
  layout?: GridLayout;
  
  /** Visual style */
  style?: GridStyle;
  
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Columns configuration */
  columns?: {
    mobile?: 1 | 2;
    tablet?: 2 | 3 | 4;
    desktop?: 3 | 4 | 5 | 6;
  };
  
  /** Card spacing */
  spacing?: 'none' | 'tight' | 'normal' | 'relaxed' | 'loose';
  
  /** Hover effect */
  hoverEffect?: HoverEffect;
  
  /** Avatar style */
  avatarStyle?: AvatarStyle;
  
  /** Avatar size */
  avatarSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  
  /** Show role */
  showRole?: boolean;
  
  /** Show department */
  showDepartment?: boolean;
  
  /** Show bio */
  showBio?: boolean;
  
  /** Show social links */
  showSocial?: boolean;
  
  /** Show email */
  showEmail?: boolean;
  
  /** Show phone */
  showPhone?: boolean;
  
  /** Show location */
  showLocation?: boolean;
  
  /** Show skills */
  showSkills?: boolean;
  
  /** Show status indicator */
  showStatus?: boolean;
  
  /** Show achievements */
  showAchievements?: boolean;
  
  /** Enable filtering */
  filterable?: boolean;
  
  /** Filter categories */
  filterCategories?: string[];
  
  /** Enable search */
  searchable?: boolean;
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Enable modal/popup */
  enableModal?: boolean;
  
  /** Modal content template */
  modalTemplate?: string;
  
  /** Card alignment */
  cardAlign?: 'left' | 'center' | 'right';
  
  /** Text alignment */
  textAlign?: 'left' | 'center' | 'right';
  
  /** Background configuration */
  background?: {
    type: 'color' | 'gradient' | 'pattern' | 'image';
    value: string;
  };
  
  /** Card background */
  cardBackground?: {
    type: 'color' | 'gradient' | 'image';
    value: string;
  };
  
  /** Container padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Card shadow */
  cardShadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Enable animations */
  enableAnimations?: boolean;
  
  /** Animation type */
  animationType?: 'fade' | 'slide' | 'zoom' | 'flip';
  
  /** Stagger animation */
  staggerAnimation?: boolean;
  
  /** Lazy load images */
  lazyLoad?: boolean;
  
  /** CTA section */
  cta?: {
    text: string;
    buttonText: string;
    buttonUrl: string;
    buttonVariant?: 'primary' | 'secondary' | 'outline';
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  gridClassName?: string;
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Event callbacks */
  onMemberClick?: string; // Function name
  onSocialClick?: string; // Function name
  onFilterChange?: string; // Function name
  onSearch?: string; // Function name
}

/**
 * Complete team members variants
 */
export interface TeamMembersVariants {
  layout: Record<GridLayout, any>;
  style: Record<GridStyle, any>;
  hoverEffect: Record<HoverEffect, any>;
  avatarStyle: Record<AvatarStyle, string>;
}