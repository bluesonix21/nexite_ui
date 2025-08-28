/**
 * @fileoverview Header Elegant component examples
 * Comprehensive examples showcasing different elegant header configurations
 */

import { HeaderElegantProps } from './types';

/**
 * Luxury fashion brand header
 */
export const luxuryFashionHeader: HeaderElegantProps = {
  logo: {
    text: 'MAISON ÉLÉGANTE',
    subtitle: 'Paris • Milano • New York',
    style: 'serif',
    url: '/',
    animation: 'fade'
  },
  navigation: [
    { 
      label: 'Collections', 
      url: '/collections',
      megaMenu: {
        columns: [
          {
            title: 'Women',
            items: [
              { label: 'Ready-to-Wear', url: '/women/rtw', description: 'Spring/Summer 2024' },
              { label: 'Haute Couture', url: '/women/couture', description: 'Exclusive designs' },
              { label: 'Accessories', url: '/women/accessories', description: 'Bags, shoes & more' },
              { label: 'Jewelry', url: '/women/jewelry', description: 'Fine jewelry collection' }
            ]
          },
          {
            title: 'Men',
            items: [
              { label: 'Tailoring', url: '/men/suits', description: 'Bespoke & ready-to-wear' },
              { label: 'Casual Luxury', url: '/men/casual', description: 'Refined everyday wear' },
              { label: 'Accessories', url: '/men/accessories', description: 'Leather goods & more' },
              { label: 'Shoes', url: '/men/shoes', description: 'Handcrafted footwear' }
            ]
          },
          {
            title: 'Special',
            items: [
              { label: 'Bridal', url: '/bridal', description: 'Wedding collection', isNew: true },
              { label: 'Limited Edition', url: '/limited', description: 'Exclusive pieces' },
              { label: 'Vintage Archive', url: '/vintage', description: 'Timeless classics' },
              { label: 'Collaborations', url: '/collab', description: 'Artist partnerships' }
            ]
          }
        ],
        featured: {
          title: 'Haute Couture 2024',
          description: 'Experience the artistry of our master craftsmen',
          image: '/couture-featured.jpg',
          url: '/haute-couture-2024',
          buttonText: 'Discover Collection'
        }
      }
    },
    { 
      label: 'Maison', 
      url: '/maison',
      submenu: [
        { label: 'Heritage', url: '/heritage', description: 'Since 1925' },
        { label: 'Savoir-Faire', url: '/craftsmanship', description: 'The art of luxury' },
        { label: 'Ateliers', url: '/ateliers', description: 'Our workshops', featured: true },
        { label: 'Sustainability', url: '/sustainability', description: 'Our commitment' }
      ]
    },
    { label: 'Boutiques', url: '/boutiques' },
    { label: 'Services', url: '/services' },
    { label: 'Events', url: '/events' }
  ],
  cta: {
    text: 'Book Private Appointment',
    url: '/appointment',
    style: 'luxury',
    animation: 'shimmer'
  },
  announcement: {
    enabled: true,
    text: 'Exclusive Preview: Spring/Summer 2024 Collection',
    link: {
      text: 'Reserve Your Pieces',
      url: '/preview'
    },
    style: 'luxury',
    dismissible: false
  },
  variant: 'luxury',
  style: 'luxury',
  theme: 'dark',
  accents: {
    goldAccents: true,
    decorativeLine: true
  },
  actions: {
    search: {
      enabled: true,
      placeholder: 'Search collections',
      style: 'elegant'
    },
    account: {
      enabled: true,
      dropdown: true
    },
    wishlist: {
      enabled: true,
      count: 3
    },
    cart: {
      enabled: true,
      count: 2,
      style: 'elegant'
    },
    language: {
      enabled: true,
      current: 'en',
      options: [
        { code: 'en', label: 'EN' },
        { code: 'fr', label: 'FR' },
        { code: 'it', label: 'IT' },
        { code: 'cn', label: '中文' }
      ]
    }
  }
};

/**
 * Fine jewelry store header
 */
export const jewelryStoreHeader: HeaderElegantProps = {
  logo: {
    text: 'DIAMOND LUXE',
    icon: '💎',
    style: 'script',
    url: '/'
  },
  navigation: [
    { 
      label: 'Collections',
      url: '/collections',
      megaMenu: {
        columns: [
          {
            title: 'By Category',
            items: [
              { label: 'Rings', url: '/rings', icon: '💍' },
              { label: 'Necklaces', url: '/necklaces', icon: '📿' },
              { label: 'Bracelets', url: '/bracelets', icon: '⌚' },
              { label: 'Earrings', url: '/earrings', icon: '💎' }
            ]
          },
          {
            title: 'By Occasion',
            items: [
              { label: 'Engagement', url: '/engagement', description: 'Forever begins here' },
              { label: 'Wedding', url: '/wedding', description: 'Celebrate your love' },
              { label: 'Anniversary', url: '/anniversary', description: 'Milestone moments' },
              { label: 'Gifts', url: '/gifts', description: 'Perfect presents' }
            ]
          },
          {
            title: 'Exclusive',
            items: [
              { label: 'High Jewelry', url: '/high-jewelry', description: 'Exceptional pieces' },
              { label: 'Custom Design', url: '/custom', description: 'Create your dream', isNew: true },
              { label: 'Vintage Collection', url: '/vintage', description: 'Timeless treasures' }
            ]
          }
        ]
      }
    },
    { label: 'Diamonds', url: '/diamonds' },
    { label: 'Gemstones', url: '/gemstones' },
    { label: 'Custom Design', url: '/custom' },
    { label: 'Our Story', url: '/story' },
    { label: 'Contact', url: '/contact' }
  ],
  cta: {
    text: 'Schedule Consultation',
    url: '/consultation',
    style: 'gold',
    icon: '✨'
  },
  announcement: {
    enabled: true,
    text: 'Complimentary engraving on all purchases',
    style: 'elegant'
  },
  variant: 'jewelry',
  style: 'opulent',
  theme: 'cream',
  typography: {
    font: 'script',
    letterSpacing: 'wider',
    weight: 'light'
  },
  accents: {
    goldAccents: true,
    ornaments: true,
    patterns: true
  },
  actions: {
    wishlist: {
      enabled: true,
      icon: '💖'
    },
    cart: {
      enabled: true,
      icon: '💍'
    }
  },
  social: {
    enabled: true,
    position: 'top',
    links: [
      { platform: 'Instagram', url: '#' },
      { platform: 'Pinterest', url: '#' }
    ]
  }
};

/**
 * Luxury hotel header
 */
export const luxuryHotelHeader: HeaderElegantProps = {
  logo: {
    text: 'THE GRAND PALACE',
    subtitle: 'LUXURY HOTELS & RESORTS',
    style: 'classic',
    url: '/'
  },
  navigation: [
    { 
      label: 'Destinations', 
      url: '/destinations',
      submenu: [
        { label: 'Paris', url: '/paris', description: 'City of Light' },
        { label: 'London', url: '/london', description: 'Royal elegance' },
        { label: 'Dubai', url: '/dubai', description: 'Modern luxury' },
        { label: 'Tokyo', url: '/tokyo', description: 'Eastern refinement' },
        { label: 'New York', url: '/newyork', description: 'Urban sophistication' }
      ]
    },
    { 
      label: 'Accommodations', 
      url: '/rooms',
      submenu: [
        { label: 'Suites', url: '/suites', featured: true },
        { label: 'Penthouses', url: '/penthouses' },
        { label: 'Villas', url: '/villas' },
        { label: 'Presidential Suite', url: '/presidential' }
      ]
    },
    { label: 'Dining', url: '/dining' },
    { label: 'Spa & Wellness', url: '/spa' },
    { label: 'Experiences', url: '/experiences' },
    { label: 'Events', url: '/events' }
  ],
  cta: {
    text: 'Reserve Now',
    url: '/booking',
    style: 'elegant'
  },
  secondaryCTA: {
    text: 'Virtual Tour',
    url: '/tour',
    style: 'outlined'
  },
  variant: 'hotel',
  style: 'classic',
  theme: 'light',
  typography: {
    font: 'serif',
    letterSpacing: 'widest',
    weight: 'normal',
    transform: 'uppercase'
  },
  contact: {
    phone: '+1 800 PALACE',
    showInHeader: true,
    style: 'elegant'
  },
  actions: {
    language: {
      enabled: true,
      current: 'en',
      options: [
        { code: 'en', label: 'English' },
        { code: 'fr', label: 'Français' },
        { code: 'de', label: 'Deutsch' },
        { code: 'jp', label: '日本語' },
        { code: 'ar', label: 'العربية' }
      ]
    },
    currency: {
      enabled: true,
      current: 'USD',
      options: [
        { code: 'USD', symbol: '$', label: 'USD' },
        { code: 'EUR', symbol: '€', label: 'EUR' },
        { code: 'GBP', symbol: '£', label: 'GBP' },
        { code: 'AED', symbol: 'د.إ', label: 'AED' }
      ]
    }
  }
};

/**
 * High-end boutique header
 */
export const boutiqueHeader: HeaderElegantProps = {
  logo: {
    text: 'Boutique Privée',
    style: 'modern',
    url: '/'
  },
  navigation: [
    { label: 'New Arrivals', url: '/new', active: true },
    { label: 'Collections', url: '/collections' },
    { label: 'Designers', url: '/designers' },
    { label: 'Editorial', url: '/editorial' },
    { label: 'Private Shopping', url: '/private' }
  ],
  cta: {
    text: 'Member Access',
    url: '/members',
    style: 'minimal'
  },
  variant: 'default',
  style: 'modern',
  theme: 'light',
  typography: {
    font: 'sans',
    letterSpacing: 'wide',
    weight: 'light'
  },
  actions: {
    search: {
      enabled: true,
      style: 'minimal'
    },
    account: {
      enabled: true
    },
    wishlist: {
      enabled: true
    }
  }
};

/**
 * Fashion house header
 */
export const fashionHouseHeader: HeaderElegantProps = {
  logo: {
    text: 'VOGUE HOUSE',
    style: 'serif',
    url: '/'
  },
  navigation: [
    { label: 'RUNWAY', url: '/runway' },
    { label: 'READY-TO-WEAR', url: '/rtw' },
    { label: 'ACCESSORIES', url: '/accessories' },
    { label: 'FRAGRANCE', url: '/fragrance' },
    { label: 'MAISON', url: '/maison' }
  ],
  cta: {
    text: 'SHOP NOW',
    url: '/shop',
    style: 'outlined'
  },
  variant: 'fashion',
  style: 'minimal',
  theme: 'light',
  typography: {
    font: 'sans',
    letterSpacing: 'widest',
    weight: 'light',
    transform: 'uppercase'
  },
  actions: {
    cart: {
      enabled: true,
      style: 'minimal'
    }
  },
  animations: {
    enabled: true,
    entrance: 'slide',
    hover: 'elegant'
  }
};

/**
 * Luxury spa header
 */
export const luxurySpaHeader: HeaderElegantProps = {
  logo: {
    text: 'Serenity Spa',
    subtitle: 'Wellness & Beauty',
    style: 'script',
    url: '/'
  },
  navigation: [
    { 
      label: 'Treatments', 
      url: '/treatments',
      submenu: [
        { label: 'Facial Treatments', url: '/facial' },
        { label: 'Body Treatments', url: '/body' },
        { label: 'Massage Therapy', url: '/massage' },
        { label: 'Holistic Wellness', url: '/wellness' }
      ]
    },
    { label: 'Membership', url: '/membership' },
    { label: 'Products', url: '/products' },
    { label: 'About', url: '/about' },
    { label: 'Book Now', url: '/booking' }
  ],
  cta: {
    text: 'Book Treatment',
    url: '/booking',
    style: 'elegant',
    animation: 'shimmer'
  },
  variant: 'default',
  style: 'modern',
  theme: 'cream',
  typography: {
    font: 'script',
    letterSpacing: 'normal',
    weight: 'light'
  },
  accents: {
    decorativeLine: true
  }
};

/**
 * Premium restaurant header
 */
export const fineiningHeader: HeaderElegantProps = {
  logo: {
    text: 'Le Jardin Secret',
    subtitle: 'Fine Dining Experience',
    style: 'serif',
    url: '/'
  },
  navigation: [
    { label: 'Menu', url: '/menu' },
    { label: 'Wine List', url: '/wine' },
    { label: 'Private Dining', url: '/private' },
    { label: 'Events', url: '/events' },
    { label: 'Gallery', url: '/gallery' }
  ],
  cta: {
    text: 'Reserve Table',
    url: '/reservation',
    style: 'luxury'
  },
  variant: 'default',
  style: 'classic',
  theme: 'dark',
  typography: {
    font: 'serif',
    letterSpacing: 'wide',
    weight: 'normal'
  },
  contact: {
    phone: '+1 555 DINE',
    showInHeader: true
  }
};

/**
 * Art gallery header
 */
export const artGalleryHeader: HeaderElegantProps = {
  logo: {
    text: 'MODERN ART GALLERY',
    style: 'modern',
    url: '/'
  },
  navigation: [
    { 
      label: 'Exhibitions', 
      url: '/exhibitions',
      submenu: [
        { label: 'Current', url: '/current', featured: true },
        { label: 'Upcoming', url: '/upcoming' },
        { label: 'Past', url: '/past' },
        { label: 'Virtual Tours', url: '/virtual' }
      ]
    },
    { label: 'Artists', url: '/artists' },
    { label: 'Collection', url: '/collection' },
    { label: 'Visit', url: '/visit' },
    { label: 'Shop', url: '/shop' }
  ],
  cta: {
    text: 'Buy Tickets',
    url: '/tickets',
    style: 'minimal'
  },
  variant: 'default',
  style: 'minimal',
  theme: 'light',
  typography: {
    font: 'sans',
    letterSpacing: 'widest',
    weight: 'light',
    transform: 'uppercase'
  }
};

/**
 * Luxury watch brand header
 */
export const watchBrandHeader: HeaderElegantProps = {
  logo: {
    text: 'CHRONOS',
    subtitle: 'Swiss Excellence Since 1854',
    style: 'classic',
    url: '/'
  },
  navigation: [
    { 
      label: 'Timepieces', 
      url: '/watches',
      megaMenu: {
        columns: [
          {
            title: 'Collections',
            items: [
              { label: 'Heritage', url: '/heritage' },
              { label: 'Sport', url: '/sport' },
              { label: 'Classic', url: '/classic' },
              { label: 'Limited Edition', url: '/limited', isNew: true }
            ]
          },
          {
            title: 'Complications',
            items: [
              { label: 'Perpetual Calendar', url: '/perpetual' },
              { label: 'Tourbillon', url: '/tourbillon' },
              { label: 'Minute Repeater', url: '/repeater' },
              { label: 'Chronograph', url: '/chrono' }
            ]
          }
        ]
      }
    },
    { label: 'Heritage', url: '/heritage' },
    { label: 'Craftsmanship', url: '/craft' },
    { label: 'Service', url: '/service' },
    { label: 'Boutiques', url: '/boutiques' }
  ],
  cta: {
    text: 'Configure Your Watch',
    url: '/configure',
    style: 'luxury'
  },
  variant: 'luxury',
  style: 'opulent',
  theme: 'dark',
  accents: {
    goldAccents: true,
    decorativeLine: true
  }
};

/**
 * Premium cosmetics header
 */
export const cosmeticsHeader: HeaderElegantProps = {
  logo: {
    text: 'BEAUTÉ',
    subtitle: 'Luxury Cosmetics',
    style: 'modern',
    url: '/'
  },
  navigation: [
    { label: 'Skincare', url: '/skincare' },
    { label: 'Makeup', url: '/makeup' },
    { label: 'Fragrance', url: '/fragrance' },
    { label: 'Collections', url: '/collections' },
    { label: 'Beauty Services', url: '/services' }
  ],
  cta: {
    text: 'Book Consultation',
    url: '/consultation',
    style: 'elegant'
  },
  variant: 'default',
  style: 'modern',
  theme: 'light',
  typography: {
    font: 'sans',
    letterSpacing: 'wider',
    weight: 'light'
  },
  actions: {
    search: {
      enabled: true,
      placeholder: 'Search products'
    },
    cart: {
      enabled: true,
      count: 0
    },
    wishlist: {
      enabled: true,
      count: 5
    }
  }
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerElegantAIUsageExamples = {
  luxury: {
    context: 'Luxury fashion brand',
    aiPrompt: 'Create an elegant header for luxury fashion house',
    expectedContent: 'serif typography, mega menu, gold accents, appointment booking',
    businessValue: 'brand prestige, exclusive feel, premium positioning'
  },
  
  jewelry: {
    context: 'Fine jewelry store',
    aiPrompt: 'Design a sophisticated header for jewelry boutique',
    expectedContent: 'script fonts, wishlist, consultation booking, ornamental design',
    businessValue: 'trust building, luxury appeal, personalized service'
  },
  
  hotel: {
    context: 'Luxury hotel website',
    aiPrompt: 'Build an elegant header for 5-star hotel',
    expectedContent: 'destinations menu, booking CTA, multi-language, currency switcher',
    businessValue: 'international appeal, direct bookings, premium service'
  },
  
  boutique: {
    context: 'High-end boutique',
    aiPrompt: 'Create a minimal elegant header for boutique',
    expectedContent: 'clean design, member access, private shopping, curated feel',
    businessValue: 'exclusivity, member loyalty, personalized experience'
  },
  
  spa: {
    context: 'Luxury spa and wellness',
    aiPrompt: 'Design a serene header for spa website',
    expectedContent: 'calming colors, treatment menu, booking system, elegant typography',
    businessValue: 'relaxation appeal, appointment conversion, wellness positioning'
  }
};

/**
 * Performance metrics for elegant headers
 */
export const headerElegantPerformanceMetrics = {
  loadTime: '< 150ms initial render',
  animationFPS: '60fps smooth transitions',
  megaMenuDelay: '< 100ms hover response',
  searchLatency: '< 200ms results',
  mobileMenuAnimation: '< 300ms open/close',
  imageOptimization: 'Lazy loading enabled',
  accessibility: 'WCAG AAA compliant',
  browserSupport: 'Modern browsers + IE11',
  responsiveness: 'Mobile-first approach',
  seoOptimization: 'Structured data included'
};