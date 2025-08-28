/**
 * @fileoverview TypeScript interfaces for Hero component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * CTA Button configuration
 */
export interface HeroCTA {
  /** Button text */
  text: string;
  
  /** Button link/action */
  href?: string;
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  
  /** Button size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Button icon (SVG string or icon name) */
  icon?: string;
  
  /** Icon position */
  iconPosition?: 'left' | 'right';
  
  /** Custom CSS classes */
  className?: string;
  
  /** Click handler identifier */
  onClick?: string;
  
  /** Open in new tab */
  target?: '_blank' | '_self';
}

/**
 * Hero media configuration
 */
export interface HeroMedia {
  /** Media type */
  type: 'image' | 'video' | 'illustration' | 'code' | 'none';
  
  /** Media source URL */
  src?: string;
  
  /** Alt text for accessibility */
  alt?: string;
  
  /** Media width */
  width?: number;
  
  /** Media height */
  height?: number;
  
  /** Additional CSS classes */
  className?: string;
  
  /** Video specific options */
  video?: {
    autoplay?: boolean;
    loop?: boolean;
    muted?: boolean;
    controls?: boolean;
  };
}

/**
 * Hero background configuration
 */
export interface HeroBackground {
  /** Background type */
  type: 'solid' | 'gradient' | 'image' | 'video' | 'pattern';
  
  /** Background value (color, gradient, URL) */
  value?: string;
  
  /** Background overlay opacity (0-1) */
  overlay?: number;
  
  /** Background overlay color */
  overlayColor?: string;
  
  /** Background position */
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right';
  
  /** Background size */
  size?: 'cover' | 'contain' | 'auto';
  
  /** Background attachment */
  attachment?: 'fixed' | 'scroll';
}

/**
 * Hero badge/announcement configuration
 */
export interface HeroBadge {
  /** Badge text */
  text: string;
  
  /** Badge link */
  href?: string;
  
  /** Badge variant */
  variant?: 'default' | 'success' | 'warning' | 'info' | 'outline';
  
  /** Badge icon */
  icon?: string;
  
  /** Badge is new/highlighted */
  isNew?: boolean;
}

/**
 * Hero component properties
 */
export interface HeroProps extends BaseComponentProps {
  /** Hero title/headline */
  title: string;
  
  /** Hero subtitle/description */
  subtitle?: string;
  
  /** Hero tagline (smaller text above title) */
  tagline?: string;
  
  /** Primary call-to-action */
  primaryCTA?: HeroCTA;
  
  /** Secondary call-to-action */
  secondaryCTA?: HeroCTA;
  
  /** Additional CTAs */
  additionalCTAs?: HeroCTA[];
  
  /** Hero media (image, video, etc.) */
  media?: HeroMedia;
  
  /** Hero background */
  background?: HeroBackground;
  
  /** Announcement badge */
  badge?: HeroBadge;
  
  /** Layout variant */
  variant?: 'centered' | 'split' | 'minimal' | 'full-width' | 'card';
  
  /** Size variant */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Style variant */
  style?: 'modern' | 'bold' | 'elegant' | 'startup' | 'corporate';
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'gradient' | 'branded';
  
  /** Text alignment */
  textAlign?: 'left' | 'center' | 'right';
  
  /** Content max width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  
  /** Custom container classes */
  containerClassName?: string;
  
  /** Custom content classes */
  contentClassName?: string;
  
  /** Custom title classes */
  titleClassName?: string;
  
  /** Custom subtitle classes */
  subtitleClassName?: string;
  
  /** Custom CTA container classes */
  ctaClassName?: string;
  
  /** Show scroll indicator */
  showScrollIndicator?: boolean;
  
  /** Hero section ID */
  sectionId?: string;
  
  /** Animations enabled */
  animated?: boolean;
  
  /** Animation delay (ms) */
  animationDelay?: number;
}

/**
 * Hero variant configuration types
 */
export interface HeroVariantConfig {
  container: string;
  content: string;
  title: string;
  subtitle: string;
  cta: string;
  media: string;
}

export interface HeroSizeConfig {
  container: string;
  title: string;
  subtitle: string;
  spacing: string;
  cta: string;
}

export interface HeroStyleConfig {
  container: string;
  title: string;
  subtitle: string;
  cta: string;
  badge: string;
}

export interface HeroThemeConfig {
  container: string;
  title: string;
  subtitle: string;
  cta: string;
  background: string;
}