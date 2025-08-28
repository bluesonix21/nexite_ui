/**
 * @fileoverview Core TypeScript definitions for Nexite UI Library
 * Root type definitions for components, AI metadata, and shared interfaces
 */

// ============================================================================
// LEGACY INTERFACES (Backward Compatibility)
// ============================================================================

/**
 * @deprecated Use specific component prop interfaces instead
 */
export interface Features {
  id: number;
  title: string;
  description: string;
  icon: string;
}

/**
 * @deprecated Use specific component prop interfaces instead
 */
export interface Pricing {
  id: number;
  name: string;
  price: number;
  features: string[];
}

/**
 * @deprecated Use specific component prop interfaces instead
 */
export interface Testimonials {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
}

/**
 * @deprecated Use specific component prop interfaces instead
 */
export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

/**
 * @deprecated Use specific component prop interfaces instead
 */
export interface Newsletter {
  title: string;
  description: string;
  placeholder: string;
  buttonText: string;
}

/**
 * @deprecated Use specific component prop interfaces instead
 */
export interface Footer {
  copyright: string;
  links: {
    name: string;
    url: string;
  }[];
}

// Component Category Types
export type ComponentCategory = 
  | 'content'
  | 'sections'
  | 'forms'
  | 'navigation'
  | 'interactive'
  | 'dashboards'
  | 'media'
  | 'layout'
  | 'ecommerce'
  | 'ui-elements'
  | 'data';

// Base Component Properties
export interface BaseComponentProps {
  /** Component ID for tracking */
  id?: string;
  
  /** Additional CSS classes */
  className?: string;
  
  
  /** Component visibility */
  hidden?: boolean;
  
  /** Accessibility attributes */
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-hidden'?: boolean;
  
  /** Data attributes for testing */
  'data-testid'?: string;
  'data-cy'?: string;
  
  /** Allow any additional props */
  [key: string]: any;
}

// ============================================================================
// CORE COMPONENT TYPES
// ============================================================================

/**
 * AI Metadata Schema (STANDARDIZED)
 * BREAKING CHANGE: relatedComponents -> related
 */
export interface AiMetadata {
  /** Comprehensive component description for AI understanding */
  description: string;
  
  /** Keywords for search and discovery */
  keywords: string[];
  
  /** Use cases where this component is applicable */
  useCases: string[];
  
  /** Available style variants */
  styles: string[];
  
  /** Available layout/functional variants */
  variants: string[];
  
  /** Implementation difficulty level */
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  
  /** Performance characteristics */
  performance: 'basic' | 'optimized' | 'high-performance' | 'enterprise';
  
  /** Accessibility compliance level */
  accessibility: 'A' | 'AA' | 'AAA';
  
  /** Browser support level */
  browserSupport: 'modern' | 'extended' | 'legacy';
  
  /** Related component IDs (STANDARDIZED: was relatedComponents) */
  related: string[];
  
  /** Content types this component can handle */
  contentTypes?: string[];
  
  /** Natural language intents that match this component */
  intents: string[];
  
  /** Industries/domains where this component is commonly used */
  industries: string[];
}

/**
 * Component Variant Configuration
 */
export interface ComponentVariantConfig {
  [key: string]: any;
}

/**
 * Component Customization Options
 */
export interface ComponentCustomization {
  /** Can customize colors/theme */
  colors?: boolean;
  
  /** Can customize spacing/padding/margins */
  spacing?: boolean;
  
  /** Can customize typography */
  typography?: boolean;
  
  /** Can customize layout */
  layout?: boolean;
  
  /** Can customize media/images */
  media?: boolean;
  
  /** Can customize animations */
  animations?: boolean;
  
  /** Allow additional customization options */
  [key: string]: any;
}

/**
 * Component Preview Configuration
 */
export interface ComponentPreview<T> {
  /** Demo props to showcase component */
  demoProps: T;
  
  /** Container CSS classes for preview */
  containerClasses?: string;
  
  /** Preview description */
  description?: string;
}

/**
 * Main Nexite Component Interface
 * IMPROVED: Better typing and extends BaseComponentProps
 */
export interface NexiteComponent<TProps extends BaseComponentProps = BaseComponentProps> {
  /** Unique component identifier */
  id: string;
  
  /** Human-readable component label */
  label: string;
  
  /** Component category */
  category: ComponentCategory;
  
  /** Component icon (SVG string or icon identifier) */
  icon: string;
  
  /** Brief component description */
  description: string;
  
  /** Component version */
  version: string;
  
  /** AI metadata for intelligent suggestions */
  ai: AiMetadata;
  
  /** Component template/render function */
  template: (props: TProps) => string;
  
  /** Default props */
  defaultProps: Partial<TProps>;
  
  /** Variant configurations */
  variants?: unknown;
  
  /** Customization options */
  customization?: ComponentCustomization;
  
  /** Dependencies required by this component */
  dependencies?: string[];
  
  /** Is component responsive */
  responsive?: boolean;
  
  /** Required props (prop names) */
  requiredProps?: (keyof TProps)[];
  
  /** Preview configuration */
  preview?: ComponentPreview<TProps>;
  
  /** Component author */
  author?: string;
  
  /** Last updated date */
  lastUpdated?: string;
  
  /** Component tags */
  tags?: string[];
}

// ============================================================================
// BACKWARD COMPATIBILITY
// ============================================================================

/**
 * @deprecated Use AiMetadata instead. Will be removed in v2.0.0
 * BREAKING CHANGE: relatedComponents field name changed to 'related'
 */
export interface ComponentAI {
  description: string;
  keywords: string[];
  useCases: string[];
  styles: string[];
  variants: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  performance: 'basic' | 'optimized' | 'high-performance';
  accessibility: 'basic' | 'AA' | 'AAA';
  browserSupport: 'modern' | 'legacy' | 'all';
  /** @deprecated Use 'related' instead */
  related: string[];
  intents: string[];
  industries: string[];
}