/**
 * @component Header Ecommerce Section
 * @description Professional e-commerce platform header with shopping cart, search, categories, and user account - Breeze style
 * @category sections
 * @usage ecommerce-site, online-store, marketplace, shopping-platform, retail-website, product-catalog, b2c-platform
 * @style modern, classic, luxury, playful, minimal, clean, colorful, professional
 * @responsive mobile-first design, touch-friendly, slide-out menu, responsive search, adaptive categories
 * @dependencies tailwindcss, shopping-cart, search-bar, category-menu, account-dropdown, promo-banner
 * @keywords header, ecommerce, shopping, cart, search, categories, account, retail, store, marketplace
 * @difficulty intermediate
 * @performance optimized, lazy-loading, smooth-animations, mobile-optimized, search-autocomplete
 * @accessibility AAA compliant, keyboard-navigation, screen-reader-friendly, focus-management, aria-labels
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

/**
 * @fileoverview Header Ecommerce section component
 * Professional e-commerce platform header with comprehensive shopping features
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerEcommerceTemplate } from './template';
import { 
  HeaderEcommerceProps, 
  HeaderEcommerceVariant, 
  HeaderEcommerceStyle, 
  HeaderEcommerceTheme 
} from './types';

/**
 * Header Ecommerce section component for online stores and marketplaces
 * 
 * Features:
 * - Shopping cart with preview and item count
 * - Advanced search with categories and suggestions
 * - Multi-level category navigation with mega menus
 * - User account dropdown with order tracking
 * - Promotional banners with countdown timers
 * - Currency and language selectors
 * - Wishlist integration
 * - Quick links and customer service info
 * - Mobile-responsive with multiple menu styles
 * - Multiple layout variants (default, minimal, mega, centered, stacked)
 * - Multiple style variants (modern, classic, luxury, playful, minimal)
 * - Department navigation
 * - Featured products in category menus
 * - Sale badges and special offers
 * - Voice and image search support
 * - Analytics tracking integration
 * - Performance optimized with lazy loading
 * - Accessibility compliance (WCAG AAA)
 */
export const headerEcommerceComponent: NexiteComponent<HeaderEcommerceProps> = {
  id: 'nx-sections-header-ecommerce',
  label: 'Header – Ecommerce',
  icon: 'header',
  version: '1.0.0',
  category: 'sections',
  description: 'Complete e-commerce header with shopping cart, product search, category navigation, and user account for online stores',
  
  template: headerEcommerceTemplate,
  
  // Default props
  defaultProps: {
    logo: {
      text: 'ShopNow',
      type: 'text',
      url: '/',
      badge: {
        text: 'SALE',
        color: 'red'
      }
    },
    categories: [
      {
        label: 'Electronics',
        url: '/electronics',
        icon: '💻',
        subcategories: [
          {
            title: 'Computers',
            items: [
              { label: 'Laptops', url: '/electronics/laptops', count: 234 },
              { label: 'Desktops', url: '/electronics/desktops', count: 156 },
              { label: 'Tablets', url: '/electronics/tablets', count: 89, badge: 'new' },
              { label: 'Accessories', url: '/electronics/accessories', count: 512 }
            ]
          },
          {
            title: 'Mobile',
            items: [
              { label: 'Smartphones', url: '/electronics/phones', count: 342 },
              { label: 'Cases & Covers', url: '/electronics/cases', count: 876 },
              { label: 'Chargers', url: '/electronics/chargers', count: 234 },
              { label: 'Earphones', url: '/electronics/earphones', count: 445 }
            ]
          }
        ],
        featuredProducts: [
          {
            title: 'iPhone 15 Pro',
            image: '/api/placeholder/80/80',
            price: '$999',
            originalPrice: '$1199',
            badge: '17% OFF',
            url: '/products/iphone-15-pro'
          }
        ]
      },
      {
        label: 'Fashion',
        url: '/fashion',
        icon: '👕',
        featured: true,
        subcategories: [
          {
            title: "Men's Fashion",
            items: [
              { label: 'T-Shirts', url: '/fashion/mens-tshirts' },
              { label: 'Jeans', url: '/fashion/mens-jeans' },
              { label: 'Shoes', url: '/fashion/mens-shoes' },
              { label: 'Watches', url: '/fashion/mens-watches' }
            ]
          },
          {
            title: "Women's Fashion",
            items: [
              { label: 'Dresses', url: '/fashion/womens-dresses' },
              { label: 'Tops', url: '/fashion/womens-tops' },
              { label: 'Handbags', url: '/fashion/womens-bags' },
              { label: 'Jewelry', url: '/fashion/womens-jewelry' }
            ]
          }
        ]
      },
      {
        label: 'Home & Living',
        url: '/home-living',
        icon: '🏠'
      },
      {
        label: 'Sports',
        url: '/sports',
        icon: '⚽'
      },
      {
        label: 'Books',
        url: '/books',
        icon: '📚'
      },
      {
        label: 'Deals',
        url: '/deals',
        sale: true
      }
    ],
    search: {
      placeholder: 'Search for products, brands and more...',
      showCategories: true,
      categories: [
        { label: 'All Categories', value: '' },
        { label: 'Electronics', value: 'electronics' },
        { label: 'Fashion', value: 'fashion' },
        { label: 'Home', value: 'home' },
        { label: 'Sports', value: 'sports' }
      ],
      showSuggestions: true,
      popularSearches: ['iPhone', 'Laptop', 'Shoes', 'Watch', 'Headphones'],
      voiceSearch: true
    },
    cart: {
      count: 3,
      total: '$249.99',
      url: '/cart',
      showPreview: true,
      previewItems: [
        {
          id: '1',
          name: 'Wireless Headphones',
          price: '$79.99',
          quantity: 1,
          image: '/api/placeholder/60/60'
        },
        {
          id: '2',
          name: 'Smart Watch',
          price: '$149.99',
          quantity: 1,
          image: '/api/placeholder/60/60'
        },
        {
          id: '3',
          name: 'Phone Case',
          price: '$19.99',
          quantity: 1,
          image: '/api/placeholder/60/60'
        }
      ],
      emptyMessage: 'Your cart is empty',
      checkoutText: 'Checkout',
      viewCartText: 'View Cart'
    },
    account: {
      isLoggedIn: false,
      loginUrl: '/login',
      registerUrl: '/register',
      showWishlist: true,
      wishlistCount: 5,
      showOrders: true,
      menuItems: [
        { label: 'My Orders', url: '/orders', icon: '📦' },
        { label: 'Wishlist', url: '/wishlist', icon: '❤️', badge: 5 },
        { label: 'Addresses', url: '/addresses', icon: '📍' },
        { label: 'Payment Methods', url: '/payments', icon: '💳' },
        { label: 'Account Settings', url: '/settings', icon: '⚙️' }
      ]
    },
    promo: {
      text: '🎉 Flash Sale: Up to 50% OFF on selected items!',
      link: {
        text: 'Shop Now',
        url: '/flash-sale'
      },
      type: 'sale',
      dismissible: true,
      countdown: {
        endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        text: 'Ends in:'
      }
    },
    quickLinks: [
      { label: 'Track Order', url: '/track', icon: '📍' },
      { label: 'Gift Cards', url: '/gift-cards', icon: '🎁' },
      { label: 'Sell on Store', url: '/sell', highlight: true }
    ],
    topBar: {
      left: ['Free shipping on orders over $50'],
      center: '24/7 Customer Support',
      right: ['Help', 'Download App']
    },
    variant: 'default',
    style: 'modern',
    theme: 'light',
    sticky: true,
    showDepartments: true,
    departmentsText: 'Shop by Department',
    showOffers: true,
    offersLink: {
      text: 'Today\'s Deals',
      url: '/deals',
      badge: 'HOT'
    },
    currency: {
      current: 'USD',
      options: [
        { code: 'USD', symbol: '$' },
        { code: 'EUR', symbol: '€' },
        { code: 'GBP', symbol: '£' }
      ]
    },
    language: {
      current: 'en',
      options: [
        { code: 'en', label: 'English', flag: '🇺🇸' },
        { code: 'es', label: 'Español', flag: '🇪🇸' },
        { code: 'fr', label: 'Français', flag: '🇫🇷' }
      ]
    },
    customerService: {
      phone: '1-800-SHOP',
      chat: true
    },
    mobile: {
      showSearch: true,
      showCategories: true,
      menuStyle: 'slide'
    },
    analytics: {
      trackSearch: true,
      trackCart: true,
      trackCategories: true
    }
  } as Partial<HeaderEcommerceProps>,
  
  // Technical properties
  difficulty: 'intermediate',
  performance: 'optimized',
  accessibility: 'AAA',
  browserSupport: 'modern',
  
  // Available variants
  variants: {
    layout: [
      'default',
      'minimal',
      'mega',
      'centered',
      'stacked'
    ] as HeaderEcommerceVariant[],
    
    style: [
      'modern',
      'classic',
      'luxury',
      'playful',
      'minimal'
    ] as HeaderEcommerceStyle[],
    
    theme: [
      'light',
      'dark',
      'brand',
      'seasonal',
      'auto'
    ] as HeaderEcommerceTheme[]
  },
  
  // AI metadata focused on ecommerce characteristics
  ai: {
    description: 'Complete e-commerce header with shopping cart, product search, category navigation, and user account for online stores. Features promotional banners, wishlist, and mobile-optimized shopping experience.',
    
    keywords: [
      'shopping', 'retail', 'commerce', 'product-focused', 'conversion-optimized', 'cart',
      'shopping-cart', 'product-search', 'category-navigation', 'user-account', 'wishlist',
      'checkout', 'payment', 'order-tracking', 'promotional-banner', 'flash-sale', 'deals',
      'mega-menu', 'department-navigation', 'currency-selector', 'customer-service', 'reviews',
      'online-store', 'marketplace', 'retail-website', 'b2c-platform', 'product-catalog',
      'mobile-commerce', 'responsive-shopping', 'conversion-rate', 'sales-optimization'
    ],
    
    useCases: [
      'Online retail stores and shops',
      'Multi-vendor marketplaces',
      'Fashion and apparel websites',
      'Electronics and gadget stores',
      'Home and lifestyle e-commerce',
      'Subscription box services',
      'Digital product marketplaces',
      'Dropshipping platforms',
      'B2C e-commerce platforms',
      'Luxury brand online stores'
    ],
    
    styles: ['modern', 'classic', 'luxury', 'playful', 'minimal'],
    variants: ['default', 'minimal', 'mega', 'centered', 'stacked'],
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    related: [],
    intents: ['ecommerce header', 'online store navigation', 'shopping website header'],
    industries: ['retail', 'fashion', 'electronics', 'lifestyle', 'luxury'],
    
    patterns: [
      'Prominently display shopping cart with item count',
      'Implement comprehensive product search with filters',
      'Use mega menus for complex category structures',
      'Show promotional banners and special offers',
      'Provide quick access to user account and orders',
      'Include wishlist functionality for saving items',
      'Display currency and language options for international customers',
      'Show customer service contact information',
      'Use countdown timers for creating purchase urgency',
      'Optimize for mobile shopping experience'
    ]
  },
  
  // Preview configuration
  preview: {
    demoProps: {
      logo: { text: 'Shop' },
      navigation: [
        { label: 'Products', url: '/products' },
        { label: 'Categories', url: '/categories' },
        { label: 'Deals', url: '/deals' }
      ],
      cart: { enabled: true, count: 0 },
      search: {
        placeholder: 'Search products...',
        showCategories: true
      },
      categories: [
        { label: 'Electronics', url: '/electronics', icon: '💻' },
        { label: 'Fashion', url: '/fashion', icon: '👕' }
      ]
    }
  },
  
  // Preview configurations
  previews: [
    {
      name: 'Fashion Store',
      demoProps: {
        logo: { text: 'StyleHub', badge: { text: 'SALE', color: 'red' } },
        variant: 'default',
        style: 'modern',
        theme: 'light',
        cart: { count: 3, total: '$149.99' },
        promo: { text: '50% OFF Spring Collection!', type: 'sale' }
      }
    },
    {
      name: 'Electronics Store',
      demoProps: {
        logo: { text: 'TechMart', type: 'text' },
        variant: 'mega',
        style: 'classic',
        theme: 'dark',
        cart: { count: 1, total: '$299.99' },
        showDepartments: true
      }
    },
    {
      name: 'Luxury Boutique',
      demoProps: {
        logo: { text: 'LuxeStyle', type: 'text' },
        variant: 'minimal',
        style: 'luxury',
        theme: 'brand',
        cart: { count: 0, total: '$0.00' },
        promo: null
      }
    }
  ]
};

export default headerEcommerceComponent;
