/**
 * @fileoverview Mega Menu Navigation component usage examples
 */

import { megaMenuComponent } from './index';

// Example 1: E-commerce Mega Menu
export const ecommerceMegaMenu = megaMenuComponent.template({
  brand: {
    logo: 'https://via.placeholder.com/120x40/667eea/ffffff?text=STORE',
    text: 'Store',
    url: '/'
  },
  items: [
    {
      id: 'shop',
      label: 'Shop',
      megaMenu: {
        type: 'featured',
        width: 'full',
        columns: [
          {
            title: 'Categories',
            icon: '📦',
            items: [
              {
                label: 'Electronics',
                url: '/electronics',
                description: 'Latest gadgets and devices',
                icon: '💻',
                isPopular: true
              },
              {
                label: 'Clothing',
                url: '/clothing',
                description: 'Fashion for everyone',
                icon: '👕'
              },
              {
                label: 'Home & Garden',
                url: '/home-garden',
                description: 'Everything for your home',
                icon: '🏠'
              },
              {
                label: 'Sports & Outdoors',
                url: '/sports',
                description: 'Gear for active lifestyle',
                icon: '⚽',
                isNew: true
              }
            ]
          },
          {
            title: 'Popular Brands',
            items: [
              { label: 'Apple', url: '/brand/apple', image: 'https://via.placeholder.com/40' },
              { label: 'Samsung', url: '/brand/samsung', image: 'https://via.placeholder.com/40' },
              { label: 'Nike', url: '/brand/nike', image: 'https://via.placeholder.com/40' },
              { label: 'Adidas', url: '/brand/adidas', image: 'https://via.placeholder.com/40' }
            ]
          }
        ],
        featured: {
          title: 'Summer Sale',
          description: 'Up to 50% off on selected items',
          image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400',
          link: '/sale',
          cta: 'Shop Now'
        },
        footer: {
          text: 'Free shipping on orders over $50',
          links: [
            { label: 'View all categories', url: '/categories' },
            { label: 'Gift cards', url: '/gift-cards' }
          ]
        }
      }
    },
    {
      id: 'deals',
      label: 'Deals',
      badge: { text: 'HOT', style: 'hot' },
      url: '/deals'
    },
    {
      id: 'new',
      label: 'New Arrivals',
      badge: { text: 'NEW', style: 'new' },
      url: '/new'
    },
    {
      id: 'about',
      label: 'About',
      items: [
        { label: 'Our Story', url: '/about' },
        { label: 'Mission', url: '/mission' },
        { label: 'Team', url: '/team' },
        { label: 'Careers', url: '/careers', badge: { text: '5 open', style: 'beta' } }
      ]
    },
    {
      id: 'contact',
      label: 'Contact',
      url: '/contact'
    }
  ],
  layout: {
    type: 'horizontal',
    alignment: 'left',
    sticky: true,
    mobileType: 'drawer',
    mobileBreakpoint: 'lg'
  },
  style: {
    variant: 'solid',
    colorScheme: 'light',
    height: 'lg',
    shadow: 'sm',
    border: 'bottom',
    hoverEffect: 'background',
    activeIndicator: 'underline',
    menuAnimation: 'slide',
    dropdownShadow: 'xl'
  },
  search: {
    enabled: true,
    placeholder: 'Search products...',
    type: 'inline',
    showSuggestions: true,
    popularSearches: ['iPhone', 'Laptop', 'Headphones']
  },
  userMenu: {
    enabled: true,
    user: null,
    loginUrl: '/login',
    signupUrl: '/signup'
  },
  cta: {
    primary: {
      text: 'Start Shopping',
      url: '/shop',
      style: 'gradient',
      icon: '🛒'
    }
  },
  animation: {
    enabled: true,
    menuAnimation: 'slide',
    dropdownDelay: 200,
    hoverAnimation: true,
    mobileAnimation: 'slide',
    scrollAnimation: true
  },
  showThemeToggle: true,
  showLanguageSelector: true,
  languages: {
    current: 'en',
    options: [
      { code: 'en', label: 'English', flag: '🇺🇸' },
      { code: 'es', label: 'Español', flag: '🇪🇸' },
      { code: 'fr', label: 'Français', flag: '🇫🇷' }
    ]
  }
});

// Example 2: SaaS Platform Navigation
export const saasPlatformNav = megaMenuComponent.template({
  brand: {
    text: 'SaaSify',
    logo: 'https://via.placeholder.com/150x40/4f46e5/ffffff?text=SaaSify',
    url: '/'
  },
  items: [
    {
      id: 'product',
      label: 'Product',
      megaMenu: {
        type: 'columns',
        width: 'container',
        columns: [
          {
            title: 'Features',
            icon: '✨',
            items: [
              {
                label: 'Analytics Dashboard',
                url: '/features/analytics',
                description: 'Real-time insights and metrics',
                icon: '📊'
              },
              {
                label: 'Team Collaboration',
                url: '/features/collaboration',
                description: 'Work together seamlessly',
                icon: '👥'
              },
              {
                label: 'Automation',
                url: '/features/automation',
                description: 'Automate repetitive tasks',
                icon: '🤖',
                badge: 'BETA'
              },
              {
                label: 'Integrations',
                url: '/features/integrations',
                description: 'Connect with your tools',
                icon: '🔗'
              }
            ]
          },
          {
            title: 'Use Cases',
            items: [
              {
                label: 'For Startups',
                url: '/use-cases/startups',
                description: 'Scale your business'
              },
              {
                label: 'For Enterprise',
                url: '/use-cases/enterprise',
                description: 'Enterprise-grade solutions'
              },
              {
                label: 'For Agencies',
                url: '/use-cases/agencies',
                description: 'Manage multiple clients'
              }
            ]
          },
          {
            title: 'Resources',
            highlighted: true,
            items: [
              {
                label: 'Documentation',
                url: '/docs',
                description: 'Get started quickly',
                icon: '📚'
              },
              {
                label: 'API Reference',
                url: '/api',
                description: 'Developer resources',
                icon: '🔧'
              },
              {
                label: 'Video Tutorials',
                url: '/tutorials',
                description: 'Learn by watching',
                icon: '🎥',
                isNew: true
              }
            ]
          }
        ]
      }
    },
    {
      id: 'solutions',
      label: 'Solutions',
      megaMenu: {
        type: 'mixed',
        columns: [
          {
            title: 'By Industry',
            items: [
              { label: 'Healthcare', url: '/solutions/healthcare', icon: '🏥' },
              { label: 'Finance', url: '/solutions/finance', icon: '💰' },
              { label: 'Education', url: '/solutions/education', icon: '🎓' },
              { label: 'Retail', url: '/solutions/retail', icon: '🛍️' }
            ]
          },
          {
            title: 'By Size',
            items: [
              { label: 'Small Business', url: '/solutions/small-business' },
              { label: 'Mid-Market', url: '/solutions/mid-market' },
              { label: 'Enterprise', url: '/solutions/enterprise' }
            ]
          }
        ],
        featured: {
          title: 'Customer Success Story',
          description: 'How Acme Corp increased productivity by 40%',
          image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
          link: '/case-studies/acme',
          cta: 'Read Story'
        }
      }
    },
    {
      id: 'pricing',
      label: 'Pricing',
      url: '/pricing'
    },
    {
      id: 'resources',
      label: 'Resources',
      items: [
        { label: 'Blog', url: '/blog', icon: '📝' },
        { label: 'Case Studies', url: '/case-studies', icon: '📈' },
        { label: 'Webinars', url: '/webinars', icon: '🎤', badge: { text: 'Live', style: 'hot' } },
        { label: 'Community', url: '/community', icon: '💬' },
        { label: 'Help Center', url: '/help', icon: '❓' }
      ]
    }
  ],
  layout: {
    type: 'horizontal',
    alignment: 'left',
    sticky: true,
    transparent: false
  },
  style: {
    variant: 'glass',
    colorScheme: 'light',
    height: 'md',
    shadow: 'md',
    hoverEffect: 'glow',
    activeIndicator: 'pill',
    menuAnimation: 'fade'
  },
  userMenu: {
    enabled: true,
    user: {
      name: 'John Doe',
      email: 'john@example.com',
      avatar: 'https://i.pravatar.cc/150?img=5'
    },
    showNotifications: true,
    notificationCount: 3,
    items: [
      { label: 'Dashboard', url: '/dashboard', icon: '📊' },
      { label: 'Settings', url: '/settings', icon: '⚙️' },
      { label: 'Billing', url: '/billing', icon: '💳' },
      { label: 'Sign Out', url: '/logout', icon: '🚪' }
    ]
  },
  cta: {
    primary: {
      text: 'Get Started',
      url: '/signup',
      style: 'solid'
    },
    secondary: {
      text: 'Book Demo',
      url: '/demo',
      style: 'outline'
    }
  },
  animation: {
    enabled: true,
    menuAnimation: 'fade',
    dropdownDelay: 150,
    hoverAnimation: true
  }
});

// Example 3: Minimal Blog Navigation
export const minimalBlogNav = megaMenuComponent.template({
  brand: {
    text: 'Minimal Blog',
    url: '/'
  },
  items: [
    { id: 'home', label: 'Home', url: '/', active: true },
    { id: 'articles', label: 'Articles', url: '/articles' },
    { id: 'about', label: 'About', url: '/about' },
    { id: 'contact', label: 'Contact', url: '/contact' }
  ],
  layout: {
    type: 'centered',
    alignment: 'center',
    sticky: false
  },
  style: {
    variant: 'minimal',
    colorScheme: 'light',
    height: 'md',
    shadow: 'none',
    border: 'none',
    hoverEffect: 'underline',
    activeIndicator: 'underline'
  },
  search: {
    enabled: true,
    type: 'modal',
    placeholder: 'Search articles...'
  },
  animation: {
    enabled: true,
    menuAnimation: 'none',
    hoverAnimation: true
  },
  showThemeToggle: true
});

// Example 4: Corporate Website Navigation
export const corporateNav = megaMenuComponent.template({
  brand: {
    logo: 'https://via.placeholder.com/180x50/1e293b/ffffff?text=CORPORATE',
    text: 'Corporate Inc.',
    url: '/'
  },
  items: [
    {
      id: 'company',
      label: 'Company',
      megaMenu: {
        type: 'grid',
        columns: [
          {
            title: 'About Us',
            items: [
              { label: 'Our Story', url: '/about', icon: '📖' },
              { label: 'Leadership', url: '/leadership', icon: '👔' },
              { label: 'Investors', url: '/investors', icon: '📈' },
              { label: 'Press', url: '/press', icon: '📰' }
            ]
          },
          {
            title: 'Careers',
            items: [
              { label: 'Open Positions', url: '/careers', icon: '💼', badge: '12 new' },
              { label: 'Culture', url: '/culture', icon: '🎯' },
              { label: 'Benefits', url: '/benefits', icon: '🎁' },
              { label: 'Internships', url: '/internships', icon: '🎓' }
            ]
          },
          {
            title: 'Legal',
            items: [
              { label: 'Privacy Policy', url: '/privacy' },
              { label: 'Terms of Service', url: '/terms' },
              { label: 'Cookie Policy', url: '/cookies' },
              { label: 'Compliance', url: '/compliance' }
            ]
          }
        ]
      }
    },
    {
      id: 'services',
      label: 'Services',
      url: '/services'
    },
    {
      id: 'industries',
      label: 'Industries',
      url: '/industries'
    },
    {
      id: 'insights',
      label: 'Insights',
      url: '/insights'
    },
    {
      id: 'contact',
      label: 'Contact',
      url: '/contact'
    }
  ],
  layout: {
    type: 'horizontal',
    alignment: 'left',
    sticky: true,
    fullWidth: true
  },
  style: {
    variant: 'solid',
    colorScheme: 'dark',
    height: 'lg',
    shadow: 'lg',
    border: 'bottom',
    hoverEffect: 'background',
    activeIndicator: 'background',
    menuAnimation: 'scale'
  },
  announcement: {
    text: '🎉 We\'re hiring! Check out our open positions',
    link: '/careers',
    style: 'info',
    dismissible: true
  },
  animation: {
    enabled: true,
    menuAnimation: 'scale',
    dropdownDelay: 200,
    scrollAnimation: true
  }
});

// Example 5: Split Navigation
export const splitNavigation = megaMenuComponent.template({
  items: [
    { id: 'shop', label: 'Shop', url: '/shop' },
    { id: 'collections', label: 'Collections', url: '/collections' },
    { id: 'about', label: 'About', url: '/about' },
    { id: 'contact', label: 'Contact', url: '/contact' }
  ],
  brand: {
    text: 'BRAND',
    url: '/'
  },
  layout: {
    type: 'split',
    alignment: 'justify',
    sticky: true
  },
  style: {
    variant: 'outline',
    colorScheme: 'light',
    height: 'md',
    shadow: 'none',
    border: 'full',
    hoverEffect: 'scale',
    activeIndicator: 'dot'
  },
  search: {
    enabled: true,
    type: 'inline'
  },
  userMenu: {
    enabled: true,
    user: null,
    loginUrl: '/account'
  },
  animation: {
    enabled: true,
    menuAnimation: 'fade',
    hoverAnimation: true
  }
});

// Example 6: Gradient Navigation
export const gradientNav = megaMenuComponent.template({
  brand: {
    text: '✨ Creative Studio',
    url: '/'
  },
  items: [
    { id: 'work', label: 'Work', url: '/work' },
    { id: 'services', label: 'Services', url: '/services' },
    { id: 'studio', label: 'Studio', url: '/studio' },
    { id: 'contact', label: 'Contact', url: '/contact' }
  ],
  layout: {
    type: 'horizontal',
    alignment: 'center',
    sticky: false
  },
  style: {
    variant: 'gradient',
    colorScheme: 'dark',
    height: 'lg',
    shadow: 'xl',
    hoverEffect: 'scale',
    activeIndicator: 'background',
    menuAnimation: 'flip'
  },
  cta: {
    primary: {
      text: 'Start Project',
      url: '/contact',
      style: 'solid',
      icon: '🚀'
    }
  },
  animation: {
    enabled: true,
    menuAnimation: 'flip',
    dropdownDelay: 100,
    hoverAnimation: true
  }
});

// AI Usage Examples
export const aiExamples = {
  'I need an e-commerce mega menu': ecommerceMegaMenu,
  'Create SaaS platform navigation': saasPlatformNav,
  'Build minimal blog navigation': minimalBlogNav,
  'Make corporate website nav': corporateNav,
  'Add split navigation layout': splitNavigation,
  'Create gradient navigation': gradientNav
};