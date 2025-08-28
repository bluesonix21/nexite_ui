/**
 * @fileoverview TypeScript interfaces for Animated Progress Tracker component
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Progress step status
 */
export type StepStatus = 'completed' | 'current' | 'upcoming' | 'error' | 'warning';

/**
 * Step validation configuration
 */
export interface StepValidation {
  /** Validation function */
  validate?: () => boolean | Promise<boolean>;
  
  /** Error message */
  errorMessage?: string;
  
  /** Required fields */
  requiredFields?: string[];
  
  /** Custom validation rules */
  rules?: Array<{
    field: string;
    rule: string | RegExp | ((value: any) => boolean);
    message: string;
  }>;
}

/**
 * Step action configuration
 */
export interface StepAction {
  /** Action label */
  label: string;
  
  /** Action type */
  type: 'next' | 'previous' | 'skip' | 'custom';
  
  /** Action handler */
  onClick?: () => void;
  
  /** Action style */
  style?: 'primary' | 'secondary' | 'outline' | 'ghost';
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Loading state */
  loading?: boolean;
}

/**
 * Progress step configuration
 */
export interface ProgressStep {
  /** Unique step ID */
  id: string;
  
  /** Step number */
  number?: number | string;
  
  /** Step title */
  title: string;
  
  /** Step description */
  description?: string;
  
  /** Step icon */
  icon?: string;
  
  /** Step image */
  image?: string;
  
  /** Step status */
  status?: StepStatus;
  
  /** Step progress (0-100) */
  progress?: number;
  
  /** Completion time */
  completedAt?: string;
  
  /** Estimated duration */
  duration?: string;
  
  /** Step content */
  content?: string;
  
  /** Sub-steps */
  subSteps?: Array<{
    id: string;
    title: string;
    completed?: boolean;
  }>;
  
  /** Step validation */
  validation?: StepValidation;
  
  /** Step actions */
  actions?: StepAction[];
  
  /** Custom badge */
  badge?: string;
  
  /** Badge color */
  badgeColor?: string;
  
  /** Tooltip */
  tooltip?: string;
  
  /** Clickable step */
  clickable?: boolean;
  
  /** Step link */
  href?: string;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Hidden state */
  hidden?: boolean;
  
  /** Custom color */
  color?: string;
  
  /** Gradient colors */
  gradient?: [string, string];
  
  /** Animation delay */
  animationDelay?: number;
  
  /** Custom metadata */
  metadata?: Record<string, any>;
}

/**
 * Layout configuration
 */
export interface ProgressLayout {
  /** Layout type */
  type: 'horizontal' | 'vertical' | 'circular' | 'timeline' | 'roadmap' | 'snake' | 'zigzag';
  
  /** Orientation (for timeline) */
  orientation?: 'left' | 'right' | 'alternate' | 'center';
  
  /** Show connectors */
  showConnectors?: boolean;
  
  /** Connector style */
  connectorStyle?: 'solid' | 'dashed' | 'dotted' | 'gradient' | 'animated';
  
  /** Compact mode */
  compact?: boolean;
  
  /** Responsive breakpoints */
  responsive?: {
    mobile?: string;
    tablet?: string;
    desktop?: string;
  };
}

/**
 * Animation configuration
 */
export interface ProgressAnimation {
  /** Enable animations */
  enabled: boolean;
  
  /** Animation type */
  type: 'fade' | 'slide' | 'scale' | 'bounce' | 'pulse' | 'wave';
  
  /** Animation duration */
  duration?: number;
  
  /** Stagger delay */
  stagger?: number;
  
  /** Progress bar animation */
  progressAnimation?: boolean;
  
  /** Connector animation */
  connectorAnimation?: boolean;
  
  /** Auto-advance */
  autoAdvance?: boolean;
  
  /** Auto-advance interval */
  autoAdvanceInterval?: number;
  
  /** Hover effects */
  hover?: boolean;
  
  /** Parallax effect */
  parallax?: boolean;
}

/**
 * Step style configuration
 */
export interface StepStyle {
  /** Style variant */
  variant: 'solid' | 'outline' | 'ghost' | 'gradient' | 'glass' | 'neon';
  
  /** Shape */
  shape?: 'circle' | 'square' | 'hexagon' | 'diamond' | 'custom';
  
  /** Size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Show numbers */
  showNumbers?: boolean;
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Show progress */
  showProgress?: boolean;
  
  /** Active indicator */
  activeIndicator?: 'pulse' | 'ring' | 'glow' | 'none';
  
  /** Complete indicator */
  completeIndicator?: 'check' | 'custom' | 'none';
}

/**
 * Navigation configuration
 */
export interface ProgressNavigation {
  /** Enable navigation */
  enabled: boolean;
  
  /** Navigation type */
  type: 'buttons' | 'keyboard' | 'swipe' | 'all';
  
  /** Show navigation buttons */
  showButtons?: boolean;
  
  /** Button position */
  buttonPosition?: 'bottom' | 'top' | 'inline' | 'floating';
  
  /** Allow skip */
  allowSkip?: boolean;
  
  /** Allow backward navigation */
  allowBackward?: boolean;
  
  /** Confirm on navigation */
  confirmOnNavigate?: boolean;
  
  /** Navigation callbacks */
  onNext?: (currentStep: ProgressStep, nextStep: ProgressStep) => void | boolean;
  onPrevious?: (currentStep: ProgressStep, prevStep: ProgressStep) => void | boolean;
  onComplete?: () => void;
}

/**
 * Progress bar configuration
 */
export interface ProgressBar {
  /** Show progress bar */
  show: boolean;
  
  /** Progress bar position */
  position?: 'top' | 'bottom' | 'inline';
  
  /** Progress bar style */
  style?: 'solid' | 'gradient' | 'striped' | 'animated';
  
  /** Show percentage */
  showPercentage?: boolean;
  
  /** Height */
  height?: string;
  
  /** Border radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  
  /** Color */
  color?: string;
  
  /** Gradient colors */
  gradient?: [string, string];
}

/**
 * Animated Progress Tracker component properties
 */
export interface ProgressTrackerProps extends BaseComponentProps {
  /** Section title */
  title?: string;
  
  /** Section subtitle */
  subtitle?: string;
  
  /** Section tagline */
  tagline?: string;
  
  /** Progress steps */
  steps: ProgressStep[];
  
  /** Current step (0-based index or step ID) */
  currentStep?: number | string;
  
  /** Layout configuration */
  layout?: ProgressLayout;
  
  /** Step style */
  stepStyle?: StepStyle;
  
  /** Animation configuration */
  animation?: ProgressAnimation;
  
  /** Navigation configuration */
  navigation?: ProgressNavigation;
  
  /** Progress bar configuration */
  progressBar?: ProgressBar;
  
  /** Color theme */
  theme?: 'light' | 'dark' | 'auto' | 'gradient' | 'neon';
  
  /** Show step descriptions */
  showDescriptions?: boolean;
  
  /** Show step numbers */
  showNumbers?: boolean;
  
  /** Show completion status */
  showStatus?: boolean;
  
  /** Show time estimates */
  showTimeEstimates?: boolean;
  
  /** Show tooltips */
  showTooltips?: boolean;
  
  /** Clickable steps */
  clickableSteps?: boolean;
  
  /** Enable keyboard navigation */
  keyboardNavigation?: boolean;
  
  /** Enable touch/swipe */
  touchNavigation?: boolean;
  
  /** Show summary */
  showSummary?: boolean;
  
  /** Summary configuration */
  summary?: {
    title?: string;
    description?: string;
    showProgress?: boolean;
    showTimeRemaining?: boolean;
    showCompletedSteps?: boolean;
  };
  
  /** Container classes */
  containerClassName?: string;
  
  /** Step classes */
  stepClassName?: string;
  
  /** Section ID */
  sectionId?: string;
  
  /** Background pattern */
  backgroundPattern?: 'none' | 'dots' | 'grid' | 'lines' | 'waves';
  
  /** Event handlers */
  onStepClick?: (step: ProgressStep, index: number) => void;
  onStepComplete?: (step: ProgressStep) => void;
  onProgressChange?: (progress: number) => void;
  onComplete?: () => void;
}

/**
 * Progress tracker preset configuration
 */
export interface ProgressPreset {
  name: string;
  description: string;
  config: {
    layout: ProgressLayout;
    stepStyle: StepStyle;
    animation: ProgressAnimation;
  };
}