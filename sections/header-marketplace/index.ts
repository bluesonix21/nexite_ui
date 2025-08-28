/**
 * @component Header Marketplace Section
 * @description Marketplace and platform header with e-commerce features and seller tools
 * @category sections
 * @usage marketplace, ecommerce-platform, service-marketplace, digital-goods, b2b-platform, community-marketplace
 * @style modern, classic, minimal, vibrant, professional, gradient, clean, colorful
 * @responsive mobile-first design, responsive navigation, touch-optimized, bottom-sheet menu
 * @dependencies tailwindcss, cart-system, notification-system, user-account, search-filters, mega-menu
 * @keywords header, marketplace, platform, ecommerce, shopping, cart, categories, seller, buyer, notifications
 * @difficulty advanced
 * @performance optimized, lazy-loading, efficient-rendering, mobile-optimized, cart-preview
 * @accessibility WCAG compliant, keyboard-navigation, screen-reader-support, focus-management, aria-labels
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

/**
 * @fileoverview Header Marketplace section component
 * Marketplace platform header with comprehensive e-commerce features
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerMarketplaceTemplate } from './template';
import { 
  HeaderMarketplaceProps, 
  HeaderMarketplaceVariant, 
  HeaderMarketplaceStyle 
} from './types';

/**
 * Header Marketplace section component for e-commerce and platform websites
 * 
 * Features:
 * - Category navigation with mega menus
 * - Advanced search with filters
 * - Shopping cart with preview
 * - User account management
 * - Seller/Buyer modes
 * - Notifications system
 * - Messages/Chat integration
 * - Wishlist and compare
 * - Multi-currency support
 * - Multi-language support
 * - Location-based features
 * - Promotional banners
 * - Trust badges display
 * - Platform statistics
 * - Featured deals ticker
 * - Seller tools and dashboard
 * - Quick links navigation
 * - Help and support menu
 * - Multiple layout variants (ecommerce, services, digital, community, enterprise)
 * - Multiple style variants (modern, classic, minimal, vibrant, professional)
 * - Mobile menu options (slide, bottom, fullscreen)
 * - Cart item preview
 * - Real-time notifications
 * - Search suggestions
 * - Category filters
 * - Mega menu for categories
 * - Responsive design
 * - Accessibility features
 * - Performance optimized
 */
export const headerMarketplaceComponent: NexiteComponent<HeaderMarketplaceProps> = {
  id: 'nx-sections-header-marketplace',
  label: 'Header – Marketplace',
  icon: 'header',
  version: '1.0.0',
  category: 'sections',
  
  template: headerMarketplaceTemplate,
  
  // Default props
  defaultProps: {
    logo: {
      text: 'Marketplace',
      icon: '🛒',
      url: '/',
      badge: {
        text: 'BETA',
        color: 'bg-blue-100 text-blue-800'
      }
    },
    categories: [
      {
        name: 'Electronics',
        url: '/category/electronics',
        icon: '💻',
        count: 1234,
        featured: true,
        badge: 'HOT',
        subcategories: [
          { name: 'Laptops & Computers', url: '/category/electronics/laptops', count: 456 },
          { name: 'Smartphones', url: '/category/electronics/phones', count: 789, trending: true },
          { name: 'Tablets', url: '/category/electronics/tablets', count: 123 },
          { name: 'Accessories', url: '/category/electronics/accessories', count: 567 }
        ]
      },
      {
        name: 'Fashion',
        url: '/category/fashion',
        icon: '👕',
        count: 2345,
        subcategories: [
          { name: 'Men\'s Clothing', url: '/category/fashion/mens', count: 890 },
          { name: 'Women\'s Clothing', url: '/category/fashion/womens', count: 1234 },
          { name: 'Shoes', url: '/category/fashion/shoes', count: 456 },
          { name: 'Accessories', url: '/category/fashion/accessories', count: 234 }
        ]
      },
      {
        name: 'Home & Garden',
        url: '/category/home',
        icon: '🏠',
        count: 890
      },
      {
        name: 'Sports',
        url: '/category/sports',
        icon: '⚽',
        count: 567
      },
      {
        name: 'Books',
        url: '/category/books',
        icon: '📚',
        count: 345
      },
      {
        name: 'Toys',
        url: '/category/toys',
        icon: '🧸',
        count: 234,
        badge: 'NEW'
      }
    ],
    navigation: [
      { label: 'Deals', url: '/deals', icon: '🔥', badge: 'Hot' },
      { label: 'New Arrivals', url: '/new', icon: '✨' },
      { label: 'Best Sellers', url: '/bestsellers', icon: '⭐' },
      { label: 'Gift Cards', url: '/giftcards', icon: '🎁' }
    ],
    search: {
      enabled: true,
      placeholder: 'Search for products, brands and more...',
      categoryFilter: true,
      suggestions: {
        trending: ['iPhone 15', 'Gaming Laptop', 'Winter Jacket', 'Smart Watch'],
        recent: ['Wireless Headphones', 'Running Shoes'],
        categories: ['Electronics', 'Fashion', 'Home', 'Sports']
      },
      filters: {
        price: true,
        rating: true,
        location: true,
        condition: true
      }
    },
    user: {
      mode: 'both',
      auth: {
        loginText: 'Sign In',
        signupText: 'Join Free',
        loginUrl: '/login',
        signupUrl: '/signup'
      },
      menu: {
        profile: true,
        orders: true,
        wishlist: true,
        messages: true,
        settings: true,
        help: true
      },
      sellerDashboard: {
        enabled: true,
        url: '/seller/dashboard',
        stats: {
          sales: 150,
          revenue: '$12,450',
          rating: 4.8
        }
      }
    },
    cart: {
      enabled: true,
      count: 3,
      total: '$299.97',
      preview: {
        enabled: true,
        items: [
          {
            id: '1',
            name: 'Wireless Headphones',
            price: '$79.99',
            quantity: 1,
            image: '/products/headphones.jpg'
          },
          {
            id: '2',
            name: 'Smart Watch',
            price: '$199.99',
            quantity: 1,
            image: '/products/watch.jpg'
          },
          {
            id: '3',
            name: 'Phone Case',
            price: '$19.99',
            quantity: 1,
            image: '/products/case.jpg'
          }
        ]
      },
      url: '/cart'
    },
    stats: {
      enabled: false,
      items: [
        { label: 'Active Sellers', value: '50K+', icon: '👥', trend: 'up' },
        { label: 'Products', value: '2M+', icon: '📦' },
        { label: 'Happy Customers', value: '10M+', icon: '😊' },
        { label: 'Countries', value: '190+', icon: '🌍' }
      ]
    },
    notifications: {
      enabled: true,
      count: 5,
      items: [
        {
          id: '1',
          title: 'Your order has been shipped',
          message: 'Track your package #12345',
          type: 'order',
          time: '2 hours ago',
          read: false
        },
        {
          id: '2',
          title: 'Flash Sale Starting Soon',
          message: 'Up to 70% off on electronics',
          type: 'promotion',
          time: '5 hours ago',
          read: false
        },
        {
          id: '3',
          title: 'New message from seller',
          message: 'Regarding your inquiry about...',
          type: 'message',
          time: '1 day ago',
          read: true
        }
      ]
    },
    messages: {
      enabled: true,
      count: 2,
      url: '/messages'
    },
    wishlist: {
      enabled: true,
      count: 12,
      url: '/wishlist'
    },
    compare: {
      enabled: true,
      count: 3,
      maxItems: 4,
      url: '/compare'
    },
    sellerTools: {
      enabled: true,
      listItem: {
        text: 'Start Selling',
        url: '/sell'
      },
      dashboard: {
        text: 'Seller Hub',
        url: '/seller'
      },
      analytics: {
        text: 'Analytics',
        url: '/seller/analytics'
      }
    },
    location: {
      enabled: true,
      current: 'United States',
      options: [
        { name: 'United States', code: 'US' },
        { name: 'United Kingdom', code: 'UK' },
        { name: 'Canada', code: 'CA' },
        { name: 'Australia', code: 'AU' },
        { name: 'Germany', code: 'DE' }
      ]
    },
    currency: {
      enabled: true,
      current: 'USD',
      options: [
        { code: 'USD', symbol: '$', name: 'US Dollar' },
        { code: 'EUR', symbol: '€', name: 'Euro' },
        { code: 'GBP', symbol: '£', name: 'British Pound' },
        { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' }
      ]
    },
    language: {
      enabled: false,
      current: 'en',
      options: [
        { code: 'en', label: 'English', flag: '🇺🇸' },
        { code: 'es', label: 'Español', flag: '🇪🇸' },
        { code: 'fr', label: 'Français', flag: '🇫🇷' },
        { code: 'de', label: 'Deutsch', flag: '🇩🇪' }
      ]
    },
    promotion: {
      enabled: true,
      text: '🎉 Free Shipping on Orders Over $50!',
      link: {
        text: 'Shop Now',
        url: '/deals'
      },
      dismissible: true,
      color: 'bg-gradient-to-r from-blue-600 to-purple-600'
    },
    trustBadges: {
      enabled: false,
      items: [
        { name: 'Secure Payment', icon: '🔒', tooltip: 'SSL Encrypted' },
        { name: 'Money Back Guarantee', icon: '💰', tooltip: '30-day returns' },
        { name: 'Free Shipping', icon: '🚚', tooltip: 'On orders over $50' },
        { name: '24/7 Support', icon: '💬', tooltip: 'Customer service' }
      ]
    },
    help: {
      enabled: true,
      items: [
        { label: 'Help Center', url: '/help', icon: '❓' },
        { label: 'Track Order', url: '/track', icon: '📦' },
        { label: 'Returns', url: '/returns', icon: '↩️' },
        { label: 'Contact Us', url: '/contact', icon: '📞' }
      ],
      contact: {
        phone: '1-800-MARKET',
        email: 'support@marketplace.com',
        chat: true
      }
    },
    variant: 'ecommerce',
    style: 'modern',
    sticky: true,
    megaMenu: true,
    showTopBar: true,
    showCategoryBar: true,
    mobileMenu: 'slide',
    quickLinks: [
      { label: 'Track Order', url: '/track', icon: '📦' },
      { label: 'Customer Service', url: '/support', icon: '💬' }
    ],
    featuredDeals: {
      enabled: true,
      items: [
        { title: 'Electronics', discount: 'Up to 50% OFF', url: '/deals/electronics', endTime: '2 days' },
        { title: 'Fashion', discount: '30-70% OFF', url: '/deals/fashion', endTime: '3 days' },
        { title: 'Flash Sale', discount: '80% OFF', url: '/flash-sale', endTime: '6 hours' }
      ]
    }
  } as Partial<HeaderMarketplaceProps>,
  
  // Available variants
  variants: {
    layout: [
      'ecommerce',
      'services',
      'digital',
      'community',
      'enterprise'
    ] as HeaderMarketplaceVariant[],
    
    style: [
      'modern',
      'classic',
      'minimal',
      'vibrant',
      'professional'
    ] as HeaderMarketplaceStyle[]
  },
  
  // AI metadata focused on marketplace characteristics
  ai: {
    description: 'Comprehensive marketplace header with shopping cart, product search, category navigation, seller tools, and multi-vendor platform features for e-commerce websites.',
    
    keywords: [
      'multi-vendor', 'platform', 'directory', 'comparison', 'search-focused',
      'marketplace-header', 'ecommerce-platform', 'shopping-cart', 'product-search', 'seller-tools',
      'categories', 'mega-menu', 'notifications', 'wishlist', 'compare', 'multi-currency',
      'seller-dashboard', 'buyer-account', 'promotional-banner', 'trust-badges', 'help-center',
      'location-based', 'featured-deals', 'cart-preview', 'search-filters', 'platform-stats'
    ],
    
    useCases: [
      'Multi-vendor marketplaces with seller tools',
      'E-commerce platforms with advanced search',
      'Service marketplaces with categories',
      'Digital goods platforms with instant delivery',
      'Community marketplaces with local sellers',
      'B2B enterprise platforms with bulk ordering',
      'Global marketplaces with multi-currency',
      'Fashion marketplaces with wishlist features',
      'Electronics stores with compare functionality',
      'Food delivery platforms with location services'
    ],
    
    styles: ['modern', 'classic', 'minimal', 'vibrant', 'professional'],
    variants: ['ecommerce', 'services', 'digital', 'community', 'enterprise'],
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    related: [],
    intents: ['marketplace header', 'ecommerce navigation', 'platform header'],
    industries: ['ecommerce', 'marketplace', 'retail', 'platform', 'services'],
    
    patterns: [
      'Display categories prominently with product counts',
      'Include comprehensive search with filters',
      'Show cart with item count and preview',
      'Add seller/buyer mode switching',
      'Implement real-time notifications',
      'Include multi-currency and location support'
    ]
  },
  
  // Preview configurations
  previews: [
    {
      name: 'Electronics Store',
      demoProps: {
        variant: 'ecommerce',
        style: 'modern',
        logo: { text: 'ElectroMarket', icon: '⚡' },
        categories: [
          { name: 'Smartphones', icon: '📱', count: 1234, featured: true },
          { name: 'Laptops', icon: '💻', count: 789 },
          { name: 'Gaming', icon: '🎮', count: 456 }
        ],
        cart: { count: 3, total: '$1,299.97' },
        promotion: { enabled: true, text: '🔥 Black Friday Sale - Up to 70% Off!' },
        search: { enabled: true, placeholder: 'Search electronics...' }
      }
    },
    {
      name: 'Fashion Marketplace',
      demoProps: {
        variant: 'community',
        style: 'vibrant',
        logo: { text: 'StyleHub', icon: '👗' },
        categories: [
          { name: 'Women\'s Fashion', icon: '👗', count: 2345 },
          { name: 'Men\'s Fashion', icon: '👔', count: 1890 },
          { name: 'Accessories', icon: '👜', count: 678 }
        ],
        wishlist: { enabled: true, count: 24 },
        sellerTools: { enabled: true },
        featuredDeals: {
          enabled: true,
          items: [
            { title: 'Summer Collection', discount: '50% OFF', endTime: '3 days' }
          ]
        }
      }
    },
    {
      name: 'Service Platform',
      demoProps: {
        variant: 'services',
        style: 'professional',
        logo: { text: 'ServicePro', icon: '🔧' },
        categories: [
          { name: 'Home Services', icon: '🏠', count: 567 },
          { name: 'Digital Services', icon: '💻', count: 890 },
          { name: 'Consulting', icon: '💼', count: 234 }
        ],
        user: { mode: 'both' },
        messages: { enabled: true, count: 5 },
        trustBadges: { enabled: true }
      }
    }
  ]
};

export default headerMarketplaceComponent;