/**
 * @fileoverview TypeScript interfaces for Team/About component
 * Comprehensive type definitions for team and company information sections
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Team member interface
 */
export interface TeamMember {
  /** Member identifier */
  id: string;
  
  /** Member name */
  name: string;
  
  /** Job title */
  title: string;
  
  /** Department or team */
  department?: string;
  
  /** Profile photo */
  photo?: string;
  
  /** Professional bio */
  bio?: string;
  
  /** Location */
  location?: string;
  
  /** Years of experience */
  experience?: number;
  
  /** Expertise areas */
  expertise?: string[];
  
  /** Skills and technologies */
  skills?: string[];
  
  /** Education background */
  education?: Array<{
    institution: string;
    degree: string;
    year?: number;
    field?: string;
  }>;
  
  /** Professional certifications */
  certifications?: string[];
  
  /** Languages spoken */
  languages?: string[];
  
  /** Contact information */
  contact?: {
    email?: string;
    phone?: string;
    linkedin?: string;
    twitter?: string;
    github?: string;
    website?: string;
  };
  
  /** Social media links */
  social?: Array<{
    platform: string;
    url: string;
    username?: string;
  }>;
  
  /** Fun facts or personal interests */
  interests?: string[];
  
  /** Career highlights */
  highlights?: string[];
  
  /** Years with company */
  tenure?: number;
  
  /** Employee start date */
  startDate?: string;
  
  /** Management level */
  level?: 'junior' | 'mid' | 'senior' | 'lead' | 'manager' | 'director' | 'vp' | 'c-level';
  
  /** Employment type */
  employmentType?: 'full-time' | 'part-time' | 'contractor' | 'intern' | 'consultant';
  
  /** Remote work status */
  remote?: boolean;
  
  /** Featured member */
  featured?: boolean;
  
  /** Leadership position */
  isLeadership?: boolean;
  
  /** Founding member */
  isFounder?: boolean;
  
  /** Show contact information */
  showContact?: boolean;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Company information interface
 */
export interface CompanyInfo {
  /** Company name */
  name: string;
  
  /** Company description */
  description?: string;
  
  /** Company mission statement */
  mission?: string;
  
  /** Company vision */
  vision?: string;
  
  /** Company values */
  values?: Array<{
    id: string;
    title: string;
    description: string;
    icon?: string;
  }>;
  
  /** Founded year */
  founded?: number;
  
  /** Company size */
  size?: string;
  
  /** Headquarters location */
  headquarters?: string;
  
  /** Number of locations */
  locations?: number;
  
  /** Industry */
  industry?: string;
  
  /** Company stage */
  stage?: 'startup' | 'growth' | 'established' | 'enterprise';
  
  /** Company type */
  type?: 'private' | 'public' | 'nonprofit' | 'government';
  
  /** Company logo */
  logo?: string;
  
  /** Company website */
  website?: string;
  
  /** Contact information */
  contact?: {
    email?: string;
    phone?: string;
    address?: string;
  };
  
  /** Social media links */
  social?: Array<{
    platform: string;
    url: string;
    followers?: string;
  }>;
  
  /** Company culture */
  culture?: {
    title?: string;
    description?: string;
    images?: string[];
    highlights?: string[];
  };
  
  /** Awards and recognition */
  awards?: Array<{
    id: string;
    title: string;
    organization: string;
    year: number;
    description?: string;
    image?: string;
    category?: string;
  }>;
  
  /** Company statistics */
  stats?: Array<{
    id: string;
    label: string;
    value: string;
    description?: string;
    icon?: string;
    trend?: 'up' | 'down' | 'stable';
  }>;
  
  /** Company milestones */
  milestones?: Array<{
    id: string;
    year: number;
    title: string;
    description: string;
    image?: string;
    category?: string;
  }>;
  
  /** Diversity and inclusion */
  diversity?: {
    title?: string;
    description?: string;
    stats?: Array<{
      label: string;
      value: string;
    }>;
    initiatives?: string[];
  };
  
  /** Corporate social responsibility */
  csr?: {
    title?: string;
    description?: string;
    initiatives?: Array<{
      title: string;
      description: string;
      image?: string;
      link?: string;
    }>;
  };
  
  /** Office locations */
  offices?: Array<{
    id: string;
    name: string;
    address: string;
    employees?: number;
    image?: string;
    description?: string;
  }>;
  
  /** Press and media */
  press?: Array<{
    id: string;
    title: string;
    publication: string;
    date: string;
    url?: string;
    excerpt?: string;
  }>;
}

/**
 * Team section configuration
 */
export interface TeamSection {
  /** Section identifier */
  id: string;
  
  /** Section title */
  title: string;
  
  /** Section description */
  description?: string;
  
  /** Section members */
  members: TeamMember[];
  
  /** Section icon */
  icon?: string;
  
  /** Show all members by default */
  showAll?: boolean;
  
  /** Maximum members to show initially */
  initialCount?: number;
  
  /** Section order */
  order?: number;
  
  /** Section is featured */
  featured?: boolean;
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Team layout variants
 */
export type TeamVariant = 
  | 'grid'          // Grid layout with cards
  | 'list'          // List layout
  | 'carousel'      // Carousel/slider
  | 'masonry'       // Masonry layout
  | 'leadership'    // Leadership focused
  | 'company'       // Company info focused
  | 'culture'       // Culture focused
  | 'minimal'       // Minimal team cards
  | 'detailed'      // Detailed team profiles
  | 'compact';      // Compact team display

/**
 * Team style variants
 */
export type TeamStyle = 
  | 'modern'        // Contemporary design
  | 'classic'       // Traditional style
  | 'creative'      // Artistic and unique
  | 'corporate'     // Professional business
  | 'startup'       // Startup/tech style
  | 'friendly'      // Approachable design
  | 'minimal'       // Clean and simple
  | 'professional'; // Business professional

/**
 * Team theme variants
 */
export type TeamTheme = 
  | 'light'         // Light background
  | 'dark'          // Dark background
  | 'primary'       // Primary brand colors
  | 'neutral'       // Neutral colors
  | 'gradient'      // Gradient background
  | 'branded'       // Brand-specific colors
  | 'warm'          // Warm, welcoming colors
  | 'cool';         // Cool, professional colors

/**
 * Team component props interface
 */
export interface TeamProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section description */
  description?: string;
  
  /** Company information */
  company?: CompanyInfo;
  
  /** Team sections */
  sections?: TeamSection[];
  
  /** All team members (alternative to sections) */
  members?: TeamMember[];
  
  /** Layout variant */
  variant?: TeamVariant;
  
  /** Style variant */
  style?: TeamStyle;
  
  /** Theme variant */
  theme?: TeamTheme;
  
  /** Show company information */
  showCompanyInfo?: boolean;
  
  /** Show team members */
  showTeam?: boolean;
  
  /** Show company values */
  showValues?: boolean;
  
  /** Show company culture */
  showCulture?: boolean;
  
  /** Show awards */
  showAwards?: boolean;
  
  /** Show statistics */
  showStats?: boolean;
  
  /** Show milestones */
  showMilestones?: boolean;
  
  /** Show diversity info */
  showDiversity?: boolean;
  
  /** Show CSR information */
  showCSR?: boolean;
  
  /** Show contact information */
  showContact?: boolean;
  
  /** Show social links */
  showSocial?: boolean;
  
  /** Maximum team members to show initially */
  initialMemberCount?: number;
  
  /** Enable "load more" functionality */
  enableLoadMore?: boolean;
  
  /** Members per row */
  membersPerRow?: 2 | 3 | 4 | 5 | 6;
  
  /** Card aspect ratio */
  cardAspectRatio?: 'square' | 'portrait' | 'landscape' | 'auto';
  
  /** Show member photos */
  showPhotos?: boolean;
  
  /** Show member bio */
  showBio?: boolean;
  
  /** Show member expertise */
  showExpertise?: boolean;
  
  /** Show member contact */
  showMemberContact?: boolean;
  
  /** Show member social links */
  showMemberSocial?: boolean;
  
  /** Show member tenure */
  showTenure?: boolean;
  
  /** Enable member profiles */
  enableProfiles?: boolean;
  
  /** Enable team filtering */
  enableFiltering?: boolean;
  
  /** Filter options */
  filterOptions?: Array<{
    id: string;
    label: string;
    value: string;
  }>;
  
  /** Enable search */
  enableSearch?: boolean;
  
  /** Maximum width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Center content */
  centered?: boolean;
  
  /** Enable animations */
  animated?: boolean;
  
  /** Enable hover effects */
  enableHover?: boolean;
  
  /** Custom spacing */
  spacing?: {
    section?: 'tight' | 'normal' | 'relaxed' | 'loose';
    cards?: 'tight' | 'normal' | 'relaxed' | 'loose';
  };
  
  /** Responsive behavior */
  responsive?: {
    mobile?: {
      variant?: TeamVariant;
      membersPerRow?: number;
      hidePhotos?: boolean;
      compactCards?: boolean;
    };
    tablet?: {
      membersPerRow?: number;
      cardSize?: 'small' | 'medium' | 'large';
    };
  };
  
  /** Analytics tracking */
  analytics?: {
    trackMemberClick?: boolean;
    trackSocialClick?: boolean;
    trackContactClick?: boolean;
    trackFilterUsage?: boolean;
    trackSearchUsage?: boolean;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  teamClassName?: string;
  memberClassName?: string;
  companyClassName?: string;
  
  /** SEO optimization */
  seo?: {
    structuredData?: boolean;
    personSchema?: boolean;
    organizationSchema?: boolean;
  };
  
  /** Section ID for navigation */
  sectionId?: string;
  
  /** Accessibility options */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Team variant configuration
 */
export interface TeamVariantConfig {
  container: string;
  layout: string;
  grid: string;
  member: string;
  company: string;
}

/**
 * Team style configuration
 */
export interface TeamStyleConfig {
  container: string;
  member: string;
  photo: string;
  name: string;
  title: string;
  bio: string;
  expertise: string;
  contact: string;
  company: string;
}

/**
 * Team theme configuration
 */
export interface TeamThemeConfig {
  container: string;
  background: string;
  text: string;
  accent: string;
  border: string;
  card: string;
}

/**
 * Complete team variants configuration
 */
export interface TeamVariants {
  layout: Record<TeamVariant, TeamVariantConfig>;
  style: Record<TeamStyle, TeamStyleConfig>;
  theme: Record<TeamTheme, TeamThemeConfig>;
  spacing: Record<'tight' | 'normal' | 'relaxed' | 'loose', any>;
}