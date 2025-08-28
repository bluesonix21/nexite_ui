/**
 * @fileoverview Header Ecommerce component examples
 * Comprehensive examples showcasing different e-commerce header configurations
 */

import { HeaderEcommerceProps } from './types';

/**
 * Default Breeze-style e-commerce header
 */
export const breezeHeader: HeaderEcommerceProps = {
  logo: {
    text: 'Breeze',
    type: 'text',
    url: '/',
    badge: {
      text: 'SALE',
      color: 'red'
    }
  },
  categories: [
    {
      label: 'New Arrivals',
      url: '/new',
      featured: true,
      icon: '✨',
      subcategories: [
        {
          title: "This Week's Drops",
          items: [
            { label: 'Trending Now', url: '/new/trending', badge: 'hot' },
            { label: 'Best Sellers', url: '/new/bestsellers' },
            { label: 'Staff Picks', url: '/new/staff-picks' },
            { label: 'Limited Edition', url: '/new/limited', badge: 'exclusive' }
          ]
        }
      ]
    },
    {
      label: 'Women',
      url: '/women',
      subcategories: [
        {
          title: 'Clothing',
          items: [
            { label: 'Dresses', url: '/women/dresses', count: 342 },
            { label: 'Tops & Blouses', url: '/women/tops', count: 567 },
            { label: 'Pants & Jeans', url: '/women/pants', count: 234 },
            { label: 'Skirts', url: '/women/skirts', count: 145 }
          ]
        },
        {
          title: 'Accessories',
          items: [
            { label: 'Bags', url: '/women/bags' },
            { label: 'Jewelry', url: '/women/jewelry' },
            { label: 'Watches', url: '/women/watches' },
            { label: 'Sunglasses', url: '/women/sunglasses' }
          ]
        }
      ],
      featuredProducts: [
        {
          title: 'Summer Collection',
          image: '/api/placeholder/200/150',
          price: 'From $29',
          url: '/women/summer'
        }
      ]
    },
    {
      label: 'Men',
      url: '/men'
    },
    {
      label: 'Kids',
      url: '/kids'
    },
    {
      label: 'Home',
      url: '/home'
    },
    {
      label: 'Sale',
      url: '/sale',
      sale: true
    }
  ],
  search: {
    placeholder: 'Search for products, brands...',
    showCategories: true,
    categories: [
      { label: 'All', value: '' },
      { label: 'Women', value: 'women' },
      { label: 'Men', value: 'men' },
      { label: 'Kids', value: 'kids' }
    ],
    showSuggestions: true,
    popularSearches: ['Summer dress', 'Sneakers', 'Handbags', 'Watches'],
    voiceSearch: true
  },
  cart: {
    count: 2,
    total: '$149.98',
    url: '/cart',
    showPreview: true,
    previewItems: [
      {
        id: '1',
        name: 'Cotton Summer Dress',
        price: '$79.99',
        quantity: 1,
        image: '/api/placeholder/60/60'
      },
      {
        id: '2',
        name: 'Leather Handbag',
        price: '$69.99',
        quantity: 1,
        image: '/api/placeholder/60/60'
      }
    ]
  },
  account: {
    isLoggedIn: false,
    loginUrl: '/login',
    registerUrl: '/register',
    showWishlist: true,
    wishlistCount: 3
  },
  promo: {
    text: '🎉 Summer Sale: Up to 70% OFF!',
    link: {
      text: 'Shop Now',
      url: '/summer-sale'
    },
    code: 'SUMMER70',
    type: 'sale',
    dismissible: true
  },
  variant: 'default',
  style: 'modern',
  theme: 'light',
  sticky: true,
  showOffers: true,
  offersLink: {
    text: 'Flash Deals',
    url: '/flash',
    badge: 'NEW'
  },
  analytics: {
    trackSearch: true,
    trackCart: true
  }
};

/**
 * Electronics store header
 */
export const electronicsHeader: HeaderEcommerceProps = {
  logo: {
    text: 'TechHub',
    type: 'text',
    url: '/'
  },
  categories: [
    {
      label: 'Computers',
      url: '/computers',
      icon: '💻',
      subcategories: [
        {
          title: 'Laptops',
          items: [
            { label: 'Gaming Laptops', url: '/computers/gaming-laptops' },
            { label: 'Business Laptops', url: '/computers/business-laptops' },
            { label: 'Ultrabooks', url: '/computers/ultrabooks' },
            { label: '2-in-1 Laptops', url: '/computers/2in1' }
          ]
        },
        {
          title: 'Desktops',
          items: [
            { label: 'Gaming PCs', url: '/computers/gaming-pcs' },
            { label: 'All-in-One', url: '/computers/all-in-one' },
            { label: 'Mini PCs', url: '/computers/mini' },
            { label: 'Workstations', url: '/computers/workstations' }
          ]
        },
        {
          title: 'Components',
          items: [
            { label: 'Graphics Cards', url: '/components/gpu', badge: 'hot' },
            { label: 'Processors', url: '/components/cpu' },
            { label: 'Memory', url: '/components/ram' },
            { label: 'Storage', url: '/components/storage' }
          ]
        }
      ],
      featuredProducts: [
        {
          title: 'RTX 4090',
          image: '/api/placeholder/100/100',
          price: '$1,599',
          originalPrice: '$1,999',
          url: '/products/rtx-4090'
        },
        {
          title: 'MacBook Pro M3',
          image: '/api/placeholder/100/100',
          price: '$2,499',
          url: '/products/macbook-pro'
        }
      ]
    },
    {
      label: 'Mobile',
      url: '/mobile',
      icon: '📱'
    },
    {
      label: 'Audio',
      url: '/audio',
      icon: '🎧'
    },
    {
      label: 'Gaming',
      url: '/gaming',
      icon: '🎮'
    },
    {
      label: 'Smart Home',
      url: '/smart-home',
      icon: '🏠'
    },
    {
      label: 'Deals',
      url: '/deals',
      sale: true
    }
  ],
  search: {
    placeholder: 'Search products, brands, SKU...',
    showCategories: true,
    categories: [
      { label: 'All Departments', value: '' },
      { label: 'Computers', value: 'computers' },
      { label: 'Mobile', value: 'mobile' },
      { label: 'Audio', value: 'audio' },
      { label: 'Gaming', value: 'gaming' }
    ],
    voiceSearch: true,
    imageSearch: true
  },
  cart: {
    count: 0,
    url: '/cart',
    showPreview: true,
    emptyMessage: 'Your cart is empty',
    checkoutText: 'Checkout'
  },
  account: {
    isLoggedIn: true,
    userName: 'John Doe',
    avatar: '/api/placeholder/32/32',
    showWishlist: true,
    wishlistCount: 12,
    showOrders: true,
    menuItems: [
      { label: 'My Orders', url: '/orders', badge: '2' },
      { label: 'Wishlist', url: '/wishlist', badge: '12' },
      { label: 'Compare', url: '/compare', badge: '3' },
      { label: 'Recently Viewed', url: '/recent' },
      { label: 'Settings', url: '/settings' }
    ]
  },
  quickLinks: [
    { label: 'Build PC', url: '/pc-builder', icon: '🛠️', highlight: true },
    { label: 'Tech Support', url: '/support', icon: '💬' },
    { label: 'Price Match', url: '/price-match', icon: '💰' }
  ],
  topBar: {
    left: ['Free shipping on orders over $99'],
    center: 'Expert Tech Support Available',
    right: ['Store Locator', 'Track Order']
  },
  variant: 'mega',
  style: 'modern',
  theme: 'dark',
  sticky: true,
  showDepartments: true,
  departmentsText: 'All Categories',
  currency: {
    current: 'USD',
    options: [
      { code: 'USD', symbol: '$' },
      { code: 'CAD', symbol: 'C$' }
    ]
  },
  customerService: {
    phone: '1-800-TECH',
    email: 'support@techhub.com',
    chat: true,
    hours: '24/7'
  }
};

/**
 * Fashion marketplace header
 */
export const fashionHeader: HeaderEcommerceProps = {
  logo: {
    text: 'StyleMart',
    type: 'text',
    url: '/'
  },
  categories: [
    {
      label: 'Women',
      url: '/women',
      subcategories: [
        {
          title: 'Clothing',
          items: [
            { label: 'New In', url: '/women/new', badge: 'new' },
            { label: 'Dresses', url: '/women/dresses' },
            { label: 'Tops', url: '/women/tops' },
            { label: 'Bottoms', url: '/women/bottoms' }
          ]
        },
        {
          title: 'Shoes',
          items: [
            { label: 'Sneakers', url: '/women/sneakers' },
            { label: 'Heels', url: '/women/heels' },
            { label: 'Boots', url: '/women/boots' },
            { label: 'Flats', url: '/women/flats' }
          ]
        }
      ]
    },
    {
      label: 'Men',
      url: '/men'
    },
    {
      label: 'Brands',
      url: '/brands',
      featured: true
    },
    {
      label: 'Luxury',
      url: '/luxury',
      icon: '💎'
    },
    {
      label: 'Outlet',
      url: '/outlet',
      sale: true
    }
  ],
  search: {
    placeholder: 'Search by brand, style, or item...',
    showSuggestions: true,
    popularSearches: ['Nike', 'Adidas', 'Zara', 'H&M', 'Gucci']
  },
  cart: {
    count: 5,
    total: '$459.95',
    url: '/cart',
    showPreview: true
  },
  account: {
    isLoggedIn: false,
    loginUrl: '/login',
    registerUrl: '/register',
    showWishlist: true
  },
  promo: {
    text: 'Free Express Shipping on Orders Over $150',
    type: 'shipping',
    dismissible: false
  },
  variant: 'centered',
  style: 'luxury',
  theme: 'light',
  sticky: false
};

/**
 * Minimal grocery store header
 */
export const groceryHeader: HeaderEcommerceProps = {
  logo: {
    text: 'FreshMart',
    type: 'text',
    url: '/',
    badge: {
      text: 'ORGANIC',
      color: 'green'
    }
  },
  categories: [
    {
      label: 'Fresh Produce',
      url: '/produce',
      icon: '🥬'
    },
    {
      label: 'Dairy & Eggs',
      url: '/dairy',
      icon: '🥛'
    },
    {
      label: 'Meat & Seafood',
      url: '/meat',
      icon: '🥩'
    },
    {
      label: 'Bakery',
      url: '/bakery',
      icon: '🍞'
    },
    {
      label: 'Pantry',
      url: '/pantry',
      icon: '🥫'
    },
    {
      label: 'Weekly Deals',
      url: '/deals',
      sale: true
    }
  ],
  search: {
    placeholder: 'Search groceries...',
    showCategories: false
  },
  cart: {
    count: 8,
    total: '$67.43',
    url: '/cart'
  },
  account: {
    isLoggedIn: true,
    userName: 'Sarah',
    showWishlist: false,
    menuItems: [
      { label: 'Shopping Lists', url: '/lists' },
      { label: 'Order History', url: '/orders' },
      { label: 'Delivery Address', url: '/address' },
      { label: 'Preferences', url: '/preferences' }
    ]
  },
  quickLinks: [
    { label: 'Recipes', url: '/recipes', icon: '📖' },
    { label: 'Store Locator', url: '/stores', icon: '📍' }
  ],
  topBar: {
    center: 'Same Day Delivery Available'
  },
  variant: 'minimal',
  style: 'minimal',
  theme: 'light',
  sticky: true,
  mobile: {
    showSearch: true,
    showCategories: true,
    menuStyle: 'accordion'
  }
};

/**
 * Luxury brand header
 */
export const luxuryHeader: HeaderEcommerceProps = {
  logo: {
    text: 'LUXE',
    type: 'text',
    url: '/'
  },
  categories: [
    {
      label: 'COLLECTIONS',
      url: '/collections'
    },
    {
      label: 'WOMEN',
      url: '/women'
    },
    {
      label: 'MEN',
      url: '/men'
    },
    {
      label: 'JEWELRY',
      url: '/jewelry'
    },
    {
      label: 'WATCHES',
      url: '/watches'
    },
    {
      label: 'GIFTS',
      url: '/gifts'
    }
  ],
  search: {
    placeholder: 'Search',
    showCategories: false,
    showSuggestions: false
  },
  cart: {
    count: 1,
    total: '$3,450',
    url: '/shopping-bag'
  },
  account: {
    isLoggedIn: false,
    loginUrl: '/account',
    showWishlist: true
  },
  variant: 'minimal',
  style: 'luxury',
  theme: 'light',
  sticky: false,
  language: {
    current: 'en',
    options: [
      { code: 'en', label: 'English' },
      { code: 'fr', label: 'Français' },
      { code: 'it', label: 'Italiano' },
      { code: 'jp', label: '日本語' }
    ]
  },
  currency: {
    current: 'USD',
    options: [
      { code: 'USD', symbol: '$' },
      { code: 'EUR', symbol: '€' },
      { code: 'GBP', symbol: '£' },
      { code: 'JPY', symbol: '¥' }
    ]
  }
};

/**
 * Kids toy store header
 */
export const toyStoreHeader: HeaderEcommerceProps = {
  logo: {
    text: 'ToyLand',
    type: 'text',
    url: '/',
    badge: {
      text: 'FUN!',
      color: 'purple'
    }
  },
  categories: [
    {
      label: 'Age Groups',
      url: '/age',
      icon: '👶',
      subcategories: [
        {
          title: 'Shop by Age',
          items: [
            { label: 'Baby (0-2)', url: '/age/baby' },
            { label: 'Toddler (2-4)', url: '/age/toddler' },
            { label: 'Kids (5-7)', url: '/age/kids' },
            { label: 'Big Kids (8+)', url: '/age/big-kids' }
          ]
        }
      ]
    },
    {
      label: 'Toys',
      url: '/toys',
      icon: '🧸'
    },
    {
      label: 'Games',
      url: '/games',
      icon: '🎮'
    },
    {
      label: 'Books',
      url: '/books',
      icon: '📚'
    },
    {
      label: 'Outdoor',
      url: '/outdoor',
      icon: '⚽'
    },
    {
      label: 'Sale',
      url: '/sale',
      sale: true
    }
  ],
  search: {
    placeholder: 'Find the perfect toy...',
    popularSearches: ['LEGO', 'Barbie', 'Hot Wheels', 'Pokemon', 'Disney']
  },
  cart: {
    count: 3,
    total: '$89.97',
    url: '/cart'
  },
  account: {
    isLoggedIn: false,
    loginUrl: '/login',
    registerUrl: '/register',
    showWishlist: true,
    wishlistCount: 7
  },
  promo: {
    text: '🎈 Birthday Month Special: Extra 20% OFF with code BDAY20',
    link: {
      text: 'Celebrate',
      url: '/birthday'
    },
    type: 'discount',
    code: 'BDAY20',
    dismissible: true
  },
  variant: 'default',
  style: 'playful',
  theme: 'light',
  sticky: true,
  quickLinks: [
    { label: 'Gift Registry', url: '/registry', icon: '🎁' },
    { label: 'Birthday Club', url: '/birthday-club', icon: '🎂' }
  ]
};

/**
 * Sports equipment store header
 */
export const sportsHeader: HeaderEcommerceProps = {
  logo: {
    text: 'SportZone',
    type: 'text',
    url: '/'
  },
  categories: [
    {
      label: 'Sports',
      url: '/sports',
      subcategories: [
        {
          title: 'Popular Sports',
          items: [
            { label: 'Running', url: '/sports/running' },
            { label: 'Basketball', url: '/sports/basketball' },
            { label: 'Football', url: '/sports/football' },
            { label: 'Tennis', url: '/sports/tennis' }
          ]
        },
        {
          title: 'Fitness',
          items: [
            { label: 'Gym Equipment', url: '/fitness/equipment' },
            { label: 'Yoga', url: '/fitness/yoga' },
            { label: 'Weights', url: '/fitness/weights' },
            { label: 'Cardio', url: '/fitness/cardio' }
          ]
        }
      ]
    },
    {
      label: 'Clothing',
      url: '/clothing'
    },
    {
      label: 'Footwear',
      url: '/footwear'
    },
    {
      label: 'Equipment',
      url: '/equipment'
    },
    {
      label: 'Nutrition',
      url: '/nutrition'
    },
    {
      label: 'Clearance',
      url: '/clearance',
      sale: true
    }
  ],
  search: {
    placeholder: 'Search sports gear...',
    showCategories: true,
    categories: [
      { label: 'All Sports', value: '' },
      { label: 'Running', value: 'running' },
      { label: 'Training', value: 'training' },
      { label: 'Team Sports', value: 'team' }
    ]
  },
  cart: {
    count: 2,
    total: '$189.98',
    url: '/cart'
  },
  account: {
    isLoggedIn: true,
    userName: 'Mike',
    showWishlist: true,
    wishlistCount: 4
  },
  promo: {
    text: '⚡ Flash Sale: 30% OFF Running Shoes',
    link: {
      text: 'Shop Now',
      url: '/flash-sale'
    },
    type: 'sale',
    countdown: {
      endTime: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
      text: 'Ends in:'
    }
  },
  variant: 'default',
  style: 'modern',
  theme: 'dark',
  sticky: true,
  showDepartments: true,
  departmentsText: 'All Sports'
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerEcommerceAIUsageExamples = {
  fashion: {
    context: 'Fashion e-commerce platform like Breeze',
    aiPrompt: 'Create an e-commerce header for fashion marketplace with categories and cart',
    expectedContent: 'clothing categories, shopping cart, user account, wishlist',
    businessValue: 'conversion optimization, easy navigation, cart visibility'
  },
  
  electronics: {
    context: 'Electronics store platform',
    aiPrompt: 'Design a tech store header with product search and departments',
    expectedContent: 'tech categories, advanced search, price match, support',
    businessValue: 'product discovery, technical support, price transparency'
  },
  
  grocery: {
    context: 'Online grocery store',
    aiPrompt: 'Build a grocery store header with fresh categories',
    expectedContent: 'food categories, shopping lists, delivery info, recipes',
    businessValue: 'quick shopping, list management, delivery options'
  },
  
  luxury: {
    context: 'Luxury brand e-commerce',
    aiPrompt: 'Create a luxury retail header with minimal design',
    expectedContent: 'elegant navigation, multi-currency, exclusive collections',
    businessValue: 'brand prestige, international commerce, exclusive feel'
  },
  
  marketplace: {
    context: 'Multi-vendor marketplace',
    aiPrompt: 'Design a marketplace header with vendor categories',
    expectedContent: 'department navigation, vendor search, buyer protection',
    businessValue: 'vendor discovery, trust signals, comprehensive search'
  }
};

/**
 * Performance metrics for e-commerce headers
 */
export const headerEcommercePerformanceMetrics = {
  loadTime: '< 100ms initial render',
  searchLatency: '< 50ms autocomplete',
  cartUpdate: '< 200ms cart operations',
  menuAnimation: '60fps smooth transitions',
  mobileResponse: '< 300ms touch response',
  accessibility: 'WCAG AAA compliant',
  seo: 'Schema.org structured data',
  analytics: 'GTM/GA4 ready',
  caching: 'Edge cache optimized'
};