/**
 * @fileoverview TypeScript interfaces for Interactive Feature Cards component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Feature card configuration
 */
export interface FeatureCard {
  /** Unique card ID */
  id: string;
  
  /** Feature title */
  title: string;
  
  /** Feature description */
  description: string;
  
  /** Icon (emoji, SVG, or icon component) */
  icon?: string;
  
  /** Icon type */
  iconType?: 'emoji' | 'svg' | 'image' | 'component';
  
  /** Image URL */
  image?: string;
  
  /** Video URL */
  videoUrl?: string;
  
  /** Badge text */
  badge?: string;
  
  /** Badge style */
  badgeStyle?: 'default' | 'new' | 'hot' | 'beta' | 'pro' | 'custom';
  
  /** Coming soon state */
  comingSoon?: boolean;
  
  /** Featured/highlighted */
  featured?: boolean;
  
  /** Card color */
  color?: string;
  
  /** Gradient colors */
  gradient?: [string, string] | [string, string, string];
  
  /** Background pattern */
  pattern?: 'dots' | 'grid' | 'waves' | 'mesh' | 'none';
  
  /** CTA button */
  cta?: {
    text: string;
    url: string;
    style?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
    icon?: string;
  };
  
  /** List of features/benefits */
  features?: string[];
  
  /** Statistics */
  stats?: {
    label: string;
    value: string | number;
    trend?: 'up' | 'down' | 'neutral';
    change?: string;
  }[];
  
  /** Tags */
  tags?: string[];
  
  /** Learn more link */
  learnMore?: {
    text: string;
    url: string;
  };
  
  /** Custom metadata */
  metadata?: Record<string, any>;
  
  /** Animation delay */
  animationDelay?: number;
  
  /** Interactive state */
  interactive?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** 3D tilt options */
  tilt?: {
    enabled: boolean;
    maxTilt?: number;
    scale?: number;
    speed?: number;
    glare?: boolean;
    maxGlare?: number;
  };
}

/**
 * Layout configuration
 */
export interface FeatureLayout {
  /** Layout type */
  type: 'grid' | 'masonry' | 'carousel' | 'bento' | 'stacked' | 'hexagon' | 'circular';
  
  /** Number of columns */
  columns?: {
    mobile?: 1 | 2;
    tablet?: 2 | 3 | 4;
    desktop?: 3 | 4 | 5 | 6;
  };
  
  /** Gap between cards */
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Card aspect ratio */
  aspectRatio?: 'square' | 'video' | 'portrait' | 'landscape' | 'auto';
  
  /** Stagger cards (for visual interest) */
  stagger?: boolean;
  
  /** Compact mode */
  compact?: boolean;
  
  /** Card alignment */
  alignment?: 'left' | 'center' | 'right';
}

/**
 * Card style configuration
 */
export interface CardStyle {
  /** Style variant */
  variant: 'solid' | 'outline' | 'ghost' | 'gradient' | 'glass' | 'neumorphic' | '3d';
  
  /** Corner radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /** Shadow style */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'colored' | 'neon';
  
  /** Border style */
  border?: 'none' | 'solid' | 'gradient' | 'glow' | 'animated';
  
  /** Hover effect */
  hoverEffect?: 'none' | 'lift' | 'scale' | 'rotate' | 'flip' | 'glow' | 'morph' | 'tilt';
  
  /** Glass intensity (for glass variant) */
  glassIntensity?: 'light' | 'medium' | 'strong';
  
  /** 3D depth */
  depth?: 'shallow' | 'medium' | 'deep';
  
  /** Icon style */
  iconStyle?: 'flat' | 'outlined' | 'filled' | 'gradient' | '3d';
  
  /** Icon position */
  iconPosition?: 'top' | 'left' | 'right' | 'center' | 'background';
  
  /** Icon size */
  iconSize?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
}

/**
 * Animation configuration
 */
export interface FeatureAnimation {
  /** Enable animations */
  enabled: boolean;
  
  /** Animation type */
  type: 'fade' | 'slide' | 'scale' | 'rotate' | 'flip' | 'bounce' | 'float' | '3d';
  
  /** Animation duration */
  duration?: number;
  
  /** Stagger delay */
  stagger?: number;
  
  /** Hover animations */
  hover?: boolean;
  
  /** Icon animation */
  iconAnimation?: 'none' | 'pulse' | 'bounce' | 'spin' | 'float' | 'shake';
  
  /** Parallax effect */
  parallax?: boolean;
  
  /** 3D transforms */
  enable3D?: boolean;
  
  /** Auto-rotate (for 3D) */
  autoRotate?: boolean;
  
  /** Rotation speed */
  rotationSpeed?: number;
  
  /** Particle effects */
  particles?: boolean;
  
  /** Morphing shapes */
  morphing?: boolean;
}

/**
 * Interactive features
 */
export interface FeatureInteraction {
  /** Enable click interaction */
  clickable?: boolean;
  
  /** Enable hover preview */
  hoverPreview?: boolean;
  
  /** Enable tooltips */
  tooltips?: boolean;
  
  /** Enable comparison */
  comparison?: boolean;
  
  /** Enable selection */
  selectable?: boolean;
  
  /** Max selections */
  maxSelections?: number;
  
  /** Enable drag and drop */
  draggable?: boolean;
  
  /** Enable flip card */
  flipCard?: boolean;
  
  /** Enable expand/collapse */
  expandable?: boolean;
  
  /** Enable quick actions */
  quickActions?: boolean;
  
  /** Sound effects */
  soundEffects?: boolean;
}

/**
 * Background configuration
 */
export interface FeatureBackground {
  /** Background type */
  type: 'none' | 'gradient' | 'pattern' | 'image' | 'video' | 'animated';
  
  /** Background value */
  value?: string;
  
  /** Gradient colors */
  colors?: string[];
  
  /** Pattern style */
  pattern?: 'dots' | 'grid' | 'waves' | 'mesh' | 'circuit' | 'topography';
  
  /** Opacity */
  opacity?: number;
  
  /** Blur background */
  blur?: boolean;
  
  /** Animated background */
  animated?: boolean;
  
  /** Parallax scrolling */
  parallax?: boolean;
}

/**
 * Interactive Feature Cards component properties
 */
export interface FeatureCardsProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section tagline */
  tagline?: string;
  
  /** Feature cards */
  cards: FeatureCard[];
  
  /** Layout configuration */
  layout?: FeatureLayout;
  
  /** Card style */
  cardStyle?: CardStyle;
  
  /** Animation configuration */
  animation?: FeatureAnimation;
  
  /** Interaction configuration */
  interaction?: FeatureInteraction;
  
  /** Background configuration */
  background?: FeatureBackground;
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'gradient' | 'neon' | 'cosmic';
  
  /** Show card numbers */
  showNumbers?: boolean;
  
  /** Show badges */
  showBadges?: boolean;
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Show CTAs */
  showCTAs?: boolean;
  
  /** Show learn more */
  showLearnMore?: boolean;
  
  /** Show hover content */
  showHoverContent?: boolean;
  
  /** Enable filtering */
  enableFilter?: boolean;
  
  /** Filter categories */
  filterCategories?: string[];
  
  /** Enable search */
  enableSearch?: boolean;
  
  /** Container classes */
  containerClassName?: string;
  
  /** Card classes */
  cardClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Loading state */
  loading?: boolean;
  
  /** Empty state */
  emptyState?: {
    title?: string;
    description?: string;
    icon?: string;
  };
  
  /** Event handlers */
  onCardClick?: (card: FeatureCard) => void;
  onCardHover?: (card: FeatureCard) => void;
  onCardSelect?: (card: FeatureCard, selected: boolean) => void;
  onCompare?: (cards: FeatureCard[]) => void;
}

/**
 * Feature cards preset configuration
 */
export interface FeaturePreset {
  name: string;
  description: string;
  config: {
    layout: FeatureLayout;
    cardStyle: CardStyle;
    animation: FeatureAnimation;
  };
}