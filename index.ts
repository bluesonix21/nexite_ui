/**
 * @fileoverview Nexite UI Library - Main Entry Point
 * @version 1.0.0
 * @author Nexite Team
 * @description Modern UI components library with TypeScript support
 */

// ============================================================================
// CORE TYPES
// ============================================================================

// Export core types from the centralized types file
export * from './types';

// ============================================================================
// COMPONENT CATEGORY EXPORTS
// ============================================================================

// Content components
export * from './content';

// Section components  
export * from './sections';

// Form components
export * from './forms';

// Navigation components
export * from './navigation';

// Interactive components
export * from './interactive';

// Dashboard components
export * from './dashboards';

// Media components
export * from './media';

// Layout components
export * from './layout';

// E-commerce components (manifest only for now)
export * from './ecommerce';

// UI Elements
export * from './ui-elements';

// Data visualization components
export * from './data';

// ============================================================================
// REGISTRY & UTILITIES
// ============================================================================

// Component registry and search system
export {
  registry,
  searchComponents,
  getComponent,
  listComponents,
  getComponentsByCategory,
  searchByIntent,
  searchByKeyword,
  getCategories,
  getRegistryStats,
  validateRegistry,
  type SearchResult,
  type SearchOptions
} from './registry';

// ============================================================================
// LIBRARY INFORMATION
// ============================================================================

export const NEXITE_UI = {
  name: '@nexite/ui',
  version: '1.0.0',
  description: 'Modern UI components library with TypeScript support',
  
  categories: [
    'content',
    'sections', 
    'forms',
    'navigation',
    'interactive',
    'dashboards',
    'media',
    'layout',
    'ecommerce',
    'ui-elements',
    'data'
  ],
  
  features: {
    typescript: true,
    responsive: true,
    accessible: true,
    customizable: true,
    searchable: true
  },
  
  build: {
    target: 'es2020',
    formats: ['esm', 'cjs'],
    bundler: 'tsup'
  }
} as const;

/**
 * Get library version
 */
export function getVersion(): string {
  return NEXITE_UI.version;
}

/**
 * Get library information
 */
export function getLibraryInfo() {
  return NEXITE_UI;
}

// ============================================================================
// DEFAULT EXPORT
// ============================================================================

export default NEXITE_UI;