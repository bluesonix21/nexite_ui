/**
 * @fileoverview Nexite E-commerce Component Library Manifest
 * @version 1.0.0
 * @author Nexite Team
 * @description E-commerce components for building modern online stores
 */

// ============================================================================
// E-COMMERCE COMPONENT LIBRARY MANIFEST
// ============================================================================

/**
 * E-commerce Library Information
 */
export const ECOMMERCE_MANIFEST = {
  name: '@nexite/ecommerce',
  version: '1.0.0',
  description: 'Modern e-commerce UI components for React applications',
  category: 'ecommerce',
  
  author: {
    name: 'Nexite Team',
    url: 'https://nexite.dev',
    email: 'team@nexite.dev'
  },

  repository: {
    type: 'git',
    url: 'https://github.com/nexite-dev/nexite-ui'
  },

  license: 'MIT',
  
  keywords: [
    'ecommerce', 'online-store', 'shopping', 'products', 'cart',
    'checkout', 'payments', 'inventory', 'retail', 'commerce'
  ],

  // Component Categories Available
  categories: {
    products: {
      name: 'Product Components',
      description: 'Components for displaying and managing products',
      components: [
        // To be populated as components are added
        // 'product-card', 'product-grid', 'product-list', 'product-detail'
      ]
    },
    cart: {
      name: 'Shopping Cart',
      description: 'Cart management and display components', 
      components: [
        // 'cart-item', 'cart-summary', 'mini-cart', 'cart-drawer'
      ]
    },
    checkout: {
      name: 'Checkout Process',
      description: 'Checkout flow and payment components',
      components: [
        // 'checkout-form', 'payment-methods', 'shipping-options', 'order-summary'
      ]
    },
    user: {
      name: 'User Account',
      description: 'User account and profile components',
      components: [
        // 'user-profile', 'order-history', 'wishlist', 'account-settings'
      ]
    }
  },

  // Dependencies required by e-commerce components
  dependencies: {
    required: [
      'react',
      'react-dom'
    ],
    optional: [
      'react-query',
      '@stripe/stripe-js',
      'framer-motion'
    ],
    peer: [
      'tailwindcss'
    ]
  },

  // Configuration options
  config: {
    defaultCurrency: 'USD',
    defaultLocale: 'en-US',
    features: {
      inventory: true,
      wishlist: true,
      reviews: true,
      recommendations: true
    }
  },

  // Supported e-commerce platforms
  platforms: [
    'shopify', 'woocommerce', 'magento', 'custom-api'
  ],

  // Build information
  build: {
    target: 'es2020',
    formats: ['esm', 'cjs'],
    minified: true,
    sourceMaps: true
  },

  // Documentation
  documentation: {
    website: 'https://docs.nexite.dev/ecommerce',
    examples: 'https://examples.nexite.dev/ecommerce',
    storybook: 'https://storybook.nexite.dev/?path=/story/ecommerce--*'
  }
} as const;

// ============================================================================
// TYPE EXPORTS
// ============================================================================

// Export e-commerce specific types
export * from './types';

// ============================================================================
// COMPONENT EXPORTS
// ============================================================================

// Note: Actual component exports will be added here as components are developed
// For now, this serves as a manifest/registry for the e-commerce library

/**
 * Get available e-commerce components
 * @returns Array of component information
 */
export function getEcommerceComponents() {
  const allComponents: Array<{id: string, category: string, available: boolean}> = [];
  
  Object.values(ECOMMERCE_MANIFEST.categories).forEach(category => {
    category.components.forEach(componentId => {
      allComponents.push({
        id: componentId,
        category: category.name,
        available: false // Will be true when component is implemented
      });
    });
  });
  
  return allComponents;
}

/**
 * Check if a specific e-commerce component is available
 * @param componentId - The component identifier
 * @returns Boolean indicating availability
 */
export function isComponentAvailable(_componentId: string): boolean {
  // Implementation will be added as components are developed
  return false;
}

/**
 * Get e-commerce library version
 * @returns Version string
 */
export function getVersion(): string {
  return ECOMMERCE_MANIFEST.version;
}

// ============================================================================
// FUTURE COMPONENT IMPORTS
// ============================================================================

// As components are developed, they will be imported and exported here:
// export { ProductCard } from './components/product-card';
// export { ProductGrid } from './components/product-grid';
// export { ShoppingCart } from './components/shopping-cart';
// export { CheckoutForm } from './components/checkout-form';
// etc.

// ============================================================================
// HOOKS (NOT INCLUDED IN MAIN EXPORTS)
// ============================================================================

// Hooks are moved to hooks/ directory and not included in main manifest exports
// They can be imported separately if needed:
// import { useLandingPageData } from '@nexite/ecommerce/hooks/useLandingPageData';

export default ECOMMERCE_MANIFEST;