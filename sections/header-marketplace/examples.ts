/**
 * @fileoverview Header Marketplace component examples
 * Comprehensive examples showcasing different marketplace header configurations
 */

import { HeaderMarketplaceProps } from './types';

/**
 * Amazon-style e-commerce marketplace
 */
export const amazonStyleHeader: HeaderMarketplaceProps = {
  logo: {
    text: 'ShopZone',
    image: {
      src: '/shopzone-logo.svg',
      alt: 'ShopZone',
      width: 120,
      height: 35
    },
    url: '/'
  },
  categories: [
    {
      name: 'All Departments',
      url: '/departments',
      icon: '☰',
      featured: true,
      subcategories: [
        { name: 'Electronics & Computers', url: '/dept/electronics', count: 45678 },
        { name: 'Home, Garden & Tools', url: '/dept/home', count: 34567 },
        { name: 'Beauty & Health', url: '/dept/beauty', count: 23456 },
        { name: 'Toys, Kids & Baby', url: '/dept/kids', count: 12345 },
        { name: 'Clothing & Accessories', url: '/dept/fashion', count: 56789 },
        { name: 'Sports & Outdoors', url: '/dept/sports', count: 9876 }
      ]
    }
  ],
  search: {
    enabled: true,
    placeholder: 'Search millions of products',
    categoryFilter: true,
    suggestions: {
      trending: ['wireless earbuds', 'laptop stand', 'yoga mat', 'coffee maker'],
      recent: ['bluetooth speaker', 'phone case'],
      categories: ['Electronics', 'Home', 'Fashion', 'Books', 'Toys']
    }
  },
  user: {
    mode: 'buyer',
    auth: {
      loginText: 'Hello, Sign in',
      signupText: 'Start here',
      loginUrl: '/login',
      signupUrl: '/register'
    },
    menu: {
      profile: true,
      orders: true,
      wishlist: true,
      settings: true
    }
  },
  cart: {
    enabled: true,
    count: 5,
    total: '$459.99',
    preview: {
      enabled: true,
      items: [
        {
          id: '1',
          name: 'Apple AirPods Pro',
          price: '$249.99',
          quantity: 1,
          image: '/products/airpods.jpg'
        },
        {
          id: '2',
          name: 'Echo Dot (4th Gen)',
          price: '$49.99',
          quantity: 2,
          image: '/products/echo.jpg'
        }
      ]
    },
    url: '/cart'
  },
  location: {
    enabled: true,
    current: 'New York 10001',
    options: [
      { name: 'New York 10001', code: 'NY' },
      { name: 'Los Angeles 90001', code: 'CA' },
      { name: 'Chicago 60601', code: 'IL' }
    ]
  },
  quickLinks: [
    { label: "Today's Deals", url: '/deals', icon: '🔥' },
    { label: 'Customer Service', url: '/help' },
    { label: 'Registry', url: '/registry' },
    { label: 'Gift Cards', url: '/giftcards' },
    { label: 'Sell', url: '/sell' }
  ],
  variant: 'ecommerce',
  style: 'classic',
  sticky: true,
  megaMenu: true
};

/**
 * Etsy-style handmade marketplace
 */
export const etsyStyleHeader: HeaderMarketplaceProps = {
  logo: {
    text: 'Craftsy',
    icon: '🎨',
    url: '/'
  },
  categories: [
    { name: 'Jewelry', url: '/c/jewelry', icon: '💍', count: 23456 },
    { name: 'Clothing', url: '/c/clothing', icon: '👗', count: 34567 },
    { name: 'Home & Living', url: '/c/home', icon: '🏠', count: 45678 },
    { name: 'Wedding', url: '/c/wedding', icon: '💒', count: 12345, badge: 'Popular' },
    { name: 'Art', url: '/c/art', icon: '🎨', count: 9876 },
    { name: 'Craft Supplies', url: '/c/supplies', icon: '✂️', count: 6789 }
  ],
  search: {
    enabled: true,
    placeholder: 'Search for unique handmade items...',
    suggestions: {
      trending: ['Personalized gifts', 'Wall art', 'Handmade jewelry', 'Custom signs'],
      categories: ['Jewelry', 'Home Decor', 'Clothing', 'Art', 'Vintage']
    }
  },
  user: {
    mode: 'both',
    auth: {
      loginText: 'Sign in',
      signupText: 'Register',
      loginUrl: '/signin',
      signupUrl: '/register'
    },
    sellerDashboard: {
      enabled: true,
      url: '/your/shops',
      stats: {
        sales: 47,
        revenue: '$3,450',
        rating: 4.9
      }
    }
  },
  wishlist: {
    enabled: true,
    count: 23,
    url: '/favorites'
  },
  cart: {
    enabled: true,
    count: 2,
    url: '/cart'
  },
  sellerTools: {
    enabled: true,
    listItem: {
      text: 'Sell on Craftsy',
      url: '/sell'
    },
    dashboard: {
      text: 'Shop Manager',
      url: '/your/shops'
    }
  },
  promotion: {
    enabled: true,
    text: '✨ Get 20% off your first order with code WELCOME20',
    dismissible: true
  },
  variant: 'community',
  style: 'vibrant'
};

/**
 * Uber/DoorDash-style service marketplace
 */
export const serviceMarketplaceHeader: HeaderMarketplaceProps = {
  logo: {
    text: 'ServeNow',
    icon: '⚡',
    url: '/'
  },
  categories: [
    { name: 'Food Delivery', url: '/food', icon: '🍔', featured: true },
    { name: 'Grocery', url: '/grocery', icon: '🛒' },
    { name: 'Rides', url: '/rides', icon: '🚗' },
    { name: 'Package', url: '/package', icon: '📦' },
    { name: 'Reserve', url: '/reserve', icon: '📅', badge: 'New' }
  ],
  search: {
    enabled: true,
    placeholder: 'Search for restaurants, stores, or items',
    filters: {
      location: true,
      price: true,
      rating: true
    }
  },
  location: {
    enabled: true,
    current: 'San Francisco, CA',
    options: [
      { name: 'San Francisco, CA', code: 'SF' },
      { name: 'New York, NY', code: 'NY' },
      { name: 'Los Angeles, CA', code: 'LA' }
    ]
  },
  user: {
    mode: 'buyer',
    auth: {
      loginText: 'Log in',
      signupText: 'Sign up',
      loginUrl: '/login',
      signupUrl: '/signup'
    }
  },
  cart: {
    enabled: true,
    count: 3,
    total: '$45.67',
    url: '/checkout'
  },
  help: {
    enabled: true,
    items: [
      { label: 'How it works', url: '/how-it-works' },
      { label: 'Contact support', url: '/support' }
    ]
  },
  variant: 'services',
  style: 'modern',
  sticky: true,
  showCategoryBar: false
};

/**
 * Envato/ThemeForest-style digital marketplace
 */
export const digitalMarketplaceHeader: HeaderMarketplaceProps = {
  logo: {
    text: 'DigiMarket',
    image: {
      src: '/digimarket-logo.png',
      alt: 'DigiMarket',
      width: 140,
      height: 35
    }
  },
  categories: [
    { name: 'WordPress', url: '/wordpress', icon: '🔧', count: 12456 },
    { name: 'HTML Templates', url: '/html', icon: '📄', count: 8976 },
    { name: 'Graphics', url: '/graphics', icon: '🎨', count: 23456 },
    { name: 'Video', url: '/video', icon: '🎬', count: 4567 },
    { name: 'Audio', url: '/audio', icon: '🎵', count: 3456 },
    { name: 'Photos', url: '/photos', icon: '📷', count: 45678 },
    { name: '3D', url: '/3d', icon: '🎭', count: 2345 }
  ],
  search: {
    enabled: true,
    placeholder: 'Search digital assets...',
    categoryFilter: true
  },
  user: {
    mode: 'both',
    auth: {
      loginText: 'Sign In',
      signupText: 'Create Account',
      loginUrl: '/signin',
      signupUrl: '/signup'
    },
    sellerDashboard: {
      enabled: true,
      url: '/author/dashboard',
      stats: {
        sales: 1250,
        revenue: '$45,670',
        rating: 4.7
      }
    }
  },
  cart: {
    enabled: true,
    count: 1,
    total: '$59.00',
    url: '/cart'
  },
  currency: {
    enabled: true,
    current: 'USD',
    options: [
      { code: 'USD', symbol: '$', name: 'US Dollar' },
      { code: 'EUR', symbol: '€', name: 'Euro' },
      { code: 'GBP', symbol: '£', name: 'Pound' }
    ]
  },
  trustBadges: {
    enabled: true,
    items: [
      { name: 'Instant Download', icon: '⚡' },
      { name: 'Quality Checked', icon: '✅' },
      { name: '6 Month Support', icon: '🛡️' },
      { name: 'Regular Updates', icon: '🔄' }
    ]
  },
  variant: 'digital',
  style: 'professional'
};

/**
 * Alibaba-style B2B marketplace
 */
export const b2bMarketplaceHeader: HeaderMarketplaceProps = {
  logo: {
    text: 'B2B Global',
    badge: {
      text: 'PRO',
      color: 'bg-gold-100 text-gold-800'
    }
  },
  categories: [
    {
      name: 'Machinery',
      url: '/machinery',
      icon: '⚙️',
      subcategories: [
        { name: 'Industrial Equipment', url: '/machinery/industrial' },
        { name: 'Construction', url: '/machinery/construction' },
        { name: 'Agricultural', url: '/machinery/agricultural' }
      ]
    },
    {
      name: 'Electronics',
      url: '/electronics',
      icon: '📱',
      subcategories: [
        { name: 'Components', url: '/electronics/components' },
        { name: 'Consumer Electronics', url: '/electronics/consumer' }
      ]
    },
    { name: 'Raw Materials', url: '/materials', icon: '🏭' },
    { name: 'Packaging', url: '/packaging', icon: '📦' },
    { name: 'Chemicals', url: '/chemicals', icon: '🧪' }
  ],
  search: {
    enabled: true,
    placeholder: 'Search products or suppliers',
    filters: {
      location: true,
      price: true,
      rating: true,
      condition: true
    }
  },
  user: {
    mode: 'both',
    auth: {
      loginText: 'Sign In',
      signupText: 'Join Free',
      loginUrl: '/signin',
      signupUrl: '/join'
    }
  },
  messages: {
    enabled: true,
    count: 8,
    url: '/messages'
  },
  quickLinks: [
    { label: 'Get Quotations', url: '/rfq', icon: '📝' },
    { label: 'Trade Shows', url: '/tradeshows', icon: '🎪' },
    { label: 'Verified Suppliers', url: '/verified', icon: '✓' }
  ],
  location: {
    enabled: true,
    current: 'Global',
    options: [
      { name: 'Global', code: 'ALL' },
      { name: 'Asia', code: 'AS' },
      { name: 'Europe', code: 'EU' },
      { name: 'Americas', code: 'AM' }
    ]
  },
  currency: {
    enabled: true,
    current: 'USD',
    options: [
      { code: 'USD', symbol: '$', name: 'USD' },
      { code: 'EUR', symbol: '€', name: 'EUR' },
      { code: 'CNY', symbol: '¥', name: 'CNY' }
    ]
  },
  variant: 'enterprise',
  style: 'professional',
  megaMenu: true
};

/**
 * Airbnb-style booking marketplace
 */
export const bookingMarketplaceHeader: HeaderMarketplaceProps = {
  logo: {
    text: 'StayHub',
    icon: '🏠',
    url: '/'
  },
  navigation: [
    { label: 'Places to stay', url: '/stays', highlight: true },
    { label: 'Experiences', url: '/experiences' },
    { label: 'Online Experiences', url: '/online-experiences' }
  ],
  search: {
    enabled: true,
    placeholder: 'Start your search',
    filters: {
      location: true,
      price: true,
      rating: true
    }
  },
  user: {
    mode: 'both',
    auth: {
      loginText: 'Log in',
      signupText: 'Sign up',
      loginUrl: '/login',
      signupUrl: '/signup'
    },
    menu: {
      profile: true,
      messages: true,
      wishlist: true,
      help: true
    }
  },
  wishlist: {
    enabled: true,
    count: 7,
    url: '/wishlists'
  },
  messages: {
    enabled: true,
    count: 3,
    url: '/messages'
  },
  sellerTools: {
    enabled: true,
    listItem: {
      text: 'Become a Host',
      url: '/host'
    }
  },
  currency: {
    enabled: true,
    current: 'USD',
    options: [
      { code: 'USD', symbol: '$', name: 'USD' },
      { code: 'EUR', symbol: '€', name: 'EUR' },
      { code: 'GBP', symbol: '£', name: 'GBP' }
    ]
  },
  language: {
    enabled: true,
    current: 'en',
    options: [
      { code: 'en', label: 'English' },
      { code: 'es', label: 'Español' },
      { code: 'fr', label: 'Français' }
    ]
  },
  variant: 'services',
  style: 'minimal',
  showCategoryBar: false
};

/**
 * Stock photo marketplace
 */
export const stockPhotoMarketplaceHeader: HeaderMarketplaceProps = {
  logo: {
    text: 'PhotoStock',
    icon: '📸',
    url: '/'
  },
  categories: [
    { name: 'Photos', url: '/photos', count: 5000000 },
    { name: 'Vectors', url: '/vectors', count: 500000 },
    { name: 'Videos', url: '/videos', count: 200000 },
    { name: 'Templates', url: '/templates', count: 50000 },
    { name: 'Editorial', url: '/editorial', badge: 'New' },
    { name: 'Collections', url: '/collections', featured: true }
  ],
  search: {
    enabled: true,
    placeholder: 'Search millions of images, vectors, and videos',
    suggestions: {
      trending: ['business', 'nature', 'technology', 'people', 'abstract']
    }
  },
  user: {
    mode: 'both',
    auth: {
      loginText: 'Sign In',
      signupText: 'Join',
      loginUrl: '/signin',
      signupUrl: '/join'
    },
    sellerDashboard: {
      enabled: true,
      url: '/contributor',
      stats: {
        sales: 342,
        revenue: '$12,450',
        rating: 4.8
      }
    }
  },
  cart: {
    enabled: true,
    count: 5,
    url: '/cart'
  },
  compare: {
    enabled: true,
    count: 3,
    maxItems: 5,
    url: '/lightbox'
  },
  sellerTools: {
    enabled: true,
    listItem: {
      text: 'Sell Your Photos',
      url: '/contributor/signup'
    }
  },
  variant: 'digital',
  style: 'modern'
};

/**
 * Fashion marketplace (ASOS/Zalando style)
 */
export const fashionMarketplaceHeader: HeaderMarketplaceProps = {
  logo: {
    text: 'FASHIONISTA',
    url: '/'
  },
  categories: [
    {
      name: 'Women',
      url: '/women',
      featured: true,
      subcategories: [
        { name: 'New In', url: '/women/new', trending: true },
        { name: 'Clothing', url: '/women/clothing' },
        { name: 'Shoes', url: '/women/shoes' },
        { name: 'Accessories', url: '/women/accessories' }
      ]
    },
    {
      name: 'Men',
      url: '/men',
      subcategories: [
        { name: 'New In', url: '/men/new' },
        { name: 'Clothing', url: '/men/clothing' },
        { name: 'Shoes', url: '/men/shoes' }
      ]
    },
    { name: 'Kids', url: '/kids' },
    { name: 'Sale', url: '/sale', badge: '70% OFF' }
  ],
  search: {
    enabled: true,
    placeholder: 'Search for clothes, shoes, brands',
    suggestions: {
      trending: ['Summer dresses', 'Sneakers', 'Swimwear', 'Sunglasses']
    }
  },
  user: {
    mode: 'buyer',
    auth: {
      loginText: 'Sign In',
      signupText: 'Join',
      loginUrl: '/signin',
      signupUrl: '/join'
    }
  },
  wishlist: {
    enabled: true,
    count: 15,
    url: '/wishlist'
  },
  cart: {
    enabled: true,
    count: 3,
    total: '$234.99',
    url: '/bag'
  },
  promotion: {
    enabled: true,
    text: '🎉 SALE: Up to 70% off selected items',
    link: {
      text: 'Shop Sale',
      url: '/sale'
    },
    color: 'bg-red-600'
  },
  currency: {
    enabled: true,
    current: 'USD',
    options: [
      { code: 'USD', symbol: '$', name: 'USD' },
      { code: 'EUR', symbol: '€', name: 'EUR' },
      { code: 'GBP', symbol: '£', name: 'GBP' }
    ]
  },
  variant: 'ecommerce',
  style: 'vibrant',
  megaMenu: true
};

/**
 * Food delivery marketplace
 */
export const foodDeliveryHeader: HeaderMarketplaceProps = {
  logo: {
    text: 'FoodHub',
    icon: '🍕',
    url: '/'
  },
  categories: [
    { name: 'Restaurants', url: '/restaurants', icon: '🍽️' },
    { name: 'Fast Food', url: '/fast-food', icon: '🍔' },
    { name: 'Groceries', url: '/groceries', icon: '🥑' },
    { name: 'Convenience', url: '/convenience', icon: '🏪' },
    { name: 'Alcohol', url: '/alcohol', icon: '🍺', badge: 'ID' }
  ],
  search: {
    enabled: true,
    placeholder: 'Search for restaurants or dishes',
    filters: {
      location: true,
      price: true,
      rating: true
    }
  },
  location: {
    enabled: true,
    current: 'Deliver to: Home',
    options: [
      { name: 'Home', code: 'home' },
      { name: 'Work', code: 'work' },
      { name: 'Current Location', code: 'current' }
    ]
  },
  user: {
    mode: 'buyer',
    auth: {
      loginText: 'Sign In',
      signupText: 'Sign Up',
      loginUrl: '/signin',
      signupUrl: '/signup'
    }
  },
  cart: {
    enabled: true,
    count: 4,
    total: '$67.45',
    url: '/checkout'
  },
  promotion: {
    enabled: true,
    text: '🚚 Free delivery on your first order!',
    dismissible: true,
    color: 'bg-green-600'
  },
  variant: 'services',
  style: 'modern',
  sticky: true,
  showCategoryBar: true,
  mobileMenu: 'bottom'
};

/**
 * Freelance marketplace (Upwork/Fiverr style)
 */
export const freelanceMarketplaceHeader: HeaderMarketplaceProps = {
  logo: {
    text: 'FreelanceHub',
    badge: {
      text: 'PRO',
      color: 'bg-purple-100 text-purple-800'
    }
  },
  navigation: [
    { label: 'Find Talent', url: '/hire' },
    { label: 'Find Work', url: '/jobs' },
    { label: 'How it Works', url: '/how-it-works' },
    { label: 'Enterprise', url: '/enterprise', badge: 'New' }
  ],
  search: {
    enabled: true,
    placeholder: 'Search for services',
    suggestions: {
      trending: ['Logo Design', 'Web Development', 'Content Writing', 'Video Editing']
    }
  },
  user: {
    mode: 'both',
    auth: {
      loginText: 'Log In',
      signupText: 'Join',
      loginUrl: '/login',
      signupUrl: '/join'
    },
    sellerDashboard: {
      enabled: true,
      url: '/seller_dashboard',
      stats: {
        sales: 89,
        revenue: '$15,780',
        rating: 4.9
      }
    }
  },
  messages: {
    enabled: true,
    count: 12,
    url: '/messages'
  },
  notifications: {
    enabled: true,
    count: 5,
    items: [
      {
        id: '1',
        title: 'New order received',
        message: 'Logo design project',
        type: 'order',
        time: '5 min ago',
        read: false
      }
    ]
  },
  sellerTools: {
    enabled: true,
    listItem: {
      text: 'Become a Seller',
      url: '/start_selling'
    },
    dashboard: {
      text: 'Switch to Selling',
      url: '/selling'
    }
  },
  variant: 'services',
  style: 'modern'
};

/**
 * AI usage examples mapping for different marketplace contexts
 */
export const headerMarketplaceAIUsageExamples = {
  ecommerce: {
    context: 'E-commerce marketplace',
    aiPrompt: 'Create an e-commerce marketplace header with categories and cart',
    expectedContent: 'categories mega menu, search with filters, shopping cart, user account',
    businessValue: 'product discovery, cart management, user engagement, conversion'
  },
  
  services: {
    context: 'Service marketplace',
    aiPrompt: 'Design a service marketplace header with location',
    expectedContent: 'service categories, location selector, search, user modes',
    businessValue: 'service discovery, local relevance, provider tools, booking'
  },
  
  digital: {
    context: 'Digital goods marketplace',
    aiPrompt: 'Build a digital marketplace header with seller dashboard',
    expectedContent: 'digital categories, seller stats, instant download, licenses',
    businessValue: 'digital sales, author tools, instant delivery, licensing'
  },
  
  b2b: {
    context: 'B2B marketplace platform',
    aiPrompt: 'Create B2B marketplace header with quotations',
    expectedContent: 'industry categories, RFQ system, verified suppliers, bulk orders',
    businessValue: 'B2B transactions, supplier verification, bulk purchasing, quotes'
  },
  
  community: {
    context: 'Community marketplace',
    aiPrompt: 'Design community marketplace header with seller tools',
    expectedContent: 'handmade categories, seller dashboard, community features, local',
    businessValue: 'community building, seller empowerment, unique products, local economy'
  }
};

/**
 * Performance metrics for marketplace headers
 */
export const headerMarketplacePerformanceMetrics = {
  loadTime: '< 200ms initial render',
  searchLatency: '< 300ms autocomplete',
  cartUpdate: '< 100ms state change',
  notificationFetch: 'WebSocket real-time',
  categoryLoad: 'Lazy load on hover',
  mobileMenu: 'Hardware accelerated',
  priceUpdate: 'Optimistic UI update',
  filterApplication: '< 200ms results',
  imageLoading: 'Progressive with CDN',
  checkoutRedirect: '< 500ms navigation'
};