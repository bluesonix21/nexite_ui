/**
 * @fileoverview TypeScript interfaces for Zigzag Testimonials component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Individual testimonial configuration
 */
export interface ZigzagTestimonial {
  /** Customer/user name */
  name: string;
  
  /** Role or position */
  role?: string;
  
  /** Company name */
  company?: string;
  
  /** Testimonial text/quote */
  quote: string;
  
  /** Avatar image URL */
  avatar?: string;
  
  /** Rating (1-5) */
  rating?: number;
  
  /** Custom accent color */
  accentColor?: string;
  
  /** Company logo URL */
  companyLogo?: string;
  
  /** Verification badge */
  verified?: boolean;
  
  /** Social media link */
  socialLink?: string;
  
  /** Social platform type */
  socialPlatform?: 'twitter' | 'linkedin' | 'github' | 'instagram';
  
  /** Date of testimonial */
  date?: string;
  
  /** Featured testimonial */
  featured?: boolean;
  
  /** Tags/categories */
  tags?: string[];
}

/**
 * Animation configuration
 */
export interface ZigzagAnimation {
  /** Enable animations */
  enabled: boolean;
  
  /** Animation type */
  type: 'fade' | 'slide' | 'scale' | 'float';
  
  /** Animation duration (ms) */
  duration?: number;
  
  /** Stagger delay between items (ms) */
  stagger?: number;
  
  /** Enable hover effects */
  hover?: boolean;
  
  /** Enable parallax on scroll */
  parallax?: boolean;
}

/**
 * Background pattern configuration
 */
export interface ZigzagBackground {
  /** Background type */
  type: 'none' | 'dots' | 'grid' | 'gradient' | 'mesh' | 'waves';
  
  /** Pattern color */
  color?: string;
  
  /** Pattern opacity */
  opacity?: number;
  
  /** Custom gradient */
  gradient?: string;
  
  /** Blur effect */
  blur?: boolean;
}

/**
 * Zigzag Testimonials component properties
 */
export interface ZigzagTestimonialsProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section tagline */
  tagline?: string;
  
  /** List of testimonials */
  testimonials: ZigzagTestimonial[];
  
  /** Layout variant */
  variant?: 'zigzag' | 'alternating' | 'diagonal' | 'cascade' | 'floating';
  
  /** Card style */
  cardStyle?: 'modern' | 'glassmorphism' | 'neumorphic' | 'gradient' | 'minimal' | 'bordered';
  
  /** Size variant */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'gradient' | 'cosmic';
  
  /** Number of columns on desktop */
  columns?: 2 | 3;
  
  /** Gap between cards */
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Show avatars */
  showAvatars?: boolean;
  
  /** Show ratings */
  showRatings?: boolean;
  
  /** Show company logos */
  showCompanyLogos?: boolean;
  
  /** Show social links */
  showSocialLinks?: boolean;
  
  /** Show dates */
  showDates?: boolean;
  
  /** Show quote marks */
  showQuoteMarks?: boolean;
  
  /** Animation configuration */
  animation?: ZigzagAnimation;
  
  /** Background configuration */
  background?: ZigzagBackground;
  
  /** Maximum testimonials to show */
  maxItems?: number;
  
  /** Enable carousel mode */
  carousel?: boolean;
  
  /** Auto-play carousel */
  autoPlay?: boolean;
  
  /** Auto-play interval (ms) */
  autoPlayInterval?: number;
  
  /** Show navigation dots */
  showDots?: boolean;
  
  /** Show navigation arrows */
  showArrows?: boolean;
  
  /** Container classes */
  containerClassName?: string;
  
  /** Card classes */
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
}

/**
 * Zigzag variant configuration
 */
export interface ZigzagVariantConfig {
  container: string;
  grid: string;
  card: string;
  content: string;
  quote: string;
  author: string;
  avatar: string;
  rating: string;
  pattern: string;
}

/**
 * Card style configuration
 */
export interface ZigzagCardStyleConfig {
  base: string;
  hover: string;
  shadow: string;
  border: string;
  background: string;
}