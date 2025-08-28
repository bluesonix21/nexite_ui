// ecommerce/index.ts
var ECOMMERCE_MANIFEST = {
  name: "@nexite/ecommerce",
  version: "1.0.0",
  description: "Modern e-commerce UI components for React applications",
  category: "ecommerce",
  author: {
    name: "Nexite Team",
    url: "https://nexite.dev",
    email: "team@nexite.dev"
  },
  repository: {
    type: "git",
    url: "https://github.com/nexite-dev/nexite-ui"
  },
  license: "MIT",
  keywords: [
    "ecommerce",
    "online-store",
    "shopping",
    "products",
    "cart",
    "checkout",
    "payments",
    "inventory",
    "retail",
    "commerce"
  ],
  // Component Categories Available
  categories: {
    products: {
      name: "Product Components",
      description: "Components for displaying and managing products",
      components: [
        // To be populated as components are added
        // 'product-card', 'product-grid', 'product-list', 'product-detail'
      ]
    },
    cart: {
      name: "Shopping Cart",
      description: "Cart management and display components",
      components: [
        // 'cart-item', 'cart-summary', 'mini-cart', 'cart-drawer'
      ]
    },
    checkout: {
      name: "Checkout Process",
      description: "Checkout flow and payment components",
      components: [
        // 'checkout-form', 'payment-methods', 'shipping-options', 'order-summary'
      ]
    },
    user: {
      name: "User Account",
      description: "User account and profile components",
      components: [
        // 'user-profile', 'order-history', 'wishlist', 'account-settings'
      ]
    }
  },
  // Dependencies required by e-commerce components
  dependencies: {
    required: [
      "react",
      "react-dom"
    ],
    optional: [
      "react-query",
      "@stripe/stripe-js",
      "framer-motion"
    ],
    peer: [
      "tailwindcss"
    ]
  },
  // Configuration options
  config: {
    defaultCurrency: "USD",
    defaultLocale: "en-US",
    features: {
      inventory: true,
      wishlist: true,
      reviews: true,
      recommendations: true
    }
  },
  // Supported e-commerce platforms
  platforms: [
    "shopify",
    "woocommerce",
    "magento",
    "custom-api"
  ],
  // Build information
  build: {
    target: "es2020",
    formats: ["esm", "cjs"],
    minified: true,
    sourceMaps: true
  },
  // Documentation
  documentation: {
    website: "https://docs.nexite.dev/ecommerce",
    examples: "https://examples.nexite.dev/ecommerce",
    storybook: "https://storybook.nexite.dev/?path=/story/ecommerce--*"
  }
};
function getEcommerceComponents() {
  const allComponents = [];
  Object.values(ECOMMERCE_MANIFEST.categories).forEach((category) => {
    category.components.forEach((componentId) => {
      allComponents.push({
        id: componentId,
        category: category.name,
        available: false
        // Will be true when component is implemented
      });
    });
  });
  return allComponents;
}
function isComponentAvailable(_componentId) {
  return false;
}
function getVersion() {
  return ECOMMERCE_MANIFEST.version;
}
var ecommerce_default = ECOMMERCE_MANIFEST;

export { ECOMMERCE_MANIFEST, ecommerce_default as default, getEcommerceComponents, getVersion, isComponentAvailable };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map