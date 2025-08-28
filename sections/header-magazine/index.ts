/**
 * @component Header Magazine Section
 * @description Magazine and blog header with categories, trending articles, and editorial features
 * @category sections
 * @usage magazine, blog, news-site, editorial, publication, media-outlet, content-platform
 * @style classic, modern, newspaper, minimal, editorial, sepia, contrast, colorful
 * @responsive mobile-first design, responsive navigation, touch-optimized, mobile menu
 * @dependencies tailwindcss, magazine-components, newsletter-system, social-links, breaking-news
 * @keywords header, magazine, blog, news, editorial, publication, categories, trending, breaking-news, newsletter
 * @difficulty intermediate
 * @performance optimized, lazy-loading, efficient-rendering, mobile-optimized, ticker-animation
 * @accessibility WCAG compliant, keyboard-navigation, screen-reader-support, focus-management, aria-labels
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

/**
 * @fileoverview Header Magazine section component
 * Magazine-style header with editorial features
 */

import { NexiteComponent, BaseComponentProps } from '@nexite/types';
import { headerMagazineTemplate } from './template';
import { 
  HeaderMagazineProps, 
  HeaderMagazineVariant, 
  HeaderMagazineStyle 
} from './types';

/**
 * Header Magazine section component for editorial and blog websites
 * 
 * Features:
 * - Magazine logo with tagline
 * - Category navigation with mega menus
 * - Trending articles ticker
 * - Breaking news banner
 * - Newsletter subscription
 * - Social media integration
 * - Weather widget
 * - Date and edition display
 * - User account options
 * - Language selector
 * - Search with popular terms
 * - Featured content section
 * - Advertisement placement
 * - Multiple layout variants (classic, modern, newspaper, minimal, editorial)
 * - Multiple style variants (light, dark, sepia, contrast, colorful)
 * - Responsive mobile menu
 * - Category color coding
 * - Article metadata (author, date, reading time)
 * - Subscriber count display
 * - Mega menu for subcategories
 * - Breaking news ticker animation
 * - Social media follower counts
 * - Weather information widget
 * - Edition and volume display
 * - Featured media sections
 * - Accessibility features
 * - Performance optimized
 */
export const headerMagazineComponent: NexiteComponent<HeaderMagazineProps> = {
  id: 'nx-sections-header-magazine',
  label: 'Header – Magazine',
  icon: 'header',
  version: '1.0.0',
  category: 'sections',
  
  template: headerMagazineTemplate,
  
  // Default props
  defaultProps: {
    logo: {
      text: 'The Magazine',
      tagline: 'Your Daily Source of News',
      url: '/',
      style: 'text'
    },
    categories: [
      {
        name: 'Politics',
        url: '/politics',
        icon: '🏛️',
        featured: true,
        count: 234,
        subcategories: [
          { name: 'US Politics', url: '/politics/us', count: 120 },
          { name: 'International', url: '/politics/international', count: 85 },
          { name: 'Elections', url: '/politics/elections', count: 29 }
        ]
      },
      {
        name: 'Technology',
        url: '/tech',
        icon: '💻',
        count: 189,
        subcategories: [
          { name: 'AI & ML', url: '/tech/ai', count: 67 },
          { name: 'Startups', url: '/tech/startups', count: 78 },
          { name: 'Gadgets', url: '/tech/gadgets', count: 44 }
        ]
      },
      {
        name: 'Business',
        url: '/business',
        icon: '💼',
        count: 156
      },
      {
        name: 'Entertainment',
        url: '/entertainment',
        icon: '🎬',
        count: 267
      },
      {
        name: 'Sports',
        url: '/sports',
        icon: '⚽',
        count: 198
      },
      {
        name: 'Health',
        url: '/health',
        icon: '🏥',
        count: 142
      },
      {
        name: 'Science',
        url: '/science',
        icon: '🔬',
        count: 98
      },
      {
        name: 'Lifestyle',
        url: '/lifestyle',
        icon: '✨',
        count: 312
      }
    ],
    navigation: [
      { label: 'Home', url: '/' },
      { label: 'Politics', url: '/politics' },
      { label: 'Technology', url: '/tech' },
      { label: 'Business', url: '/business' },
      { label: 'Opinion', url: '/opinion' },
      { label: 'Culture', url: '/culture' },
      { label: 'Subscribe', url: '/subscribe', badge: 'NEW' }
    ],
    search: {
      enabled: true,
      placeholder: 'Search articles...',
      popular: ['Election 2024', 'AI Revolution', 'Climate Change', 'Stock Market'],
      suggestions: true
    },
    trending: {
      enabled: true,
      title: 'Trending Now',
      articles: [
        {
          title: 'Breaking: Major Policy Change Announced',
          url: '/article/1',
          category: 'Politics',
          views: 45234,
          trending: true
        },
        {
          title: 'Tech Giant Unveils Revolutionary Product',
          url: '/article/2',
          category: 'Technology',
          views: 38921,
          trending: true
        },
        {
          title: 'Market Hits Record High Amid Economic Growth',
          url: '/article/3',
          category: 'Business',
          views: 31456,
          trending: true
        },
        {
          title: 'Celebrity Couple Announces Engagement',
          url: '/article/4',
          category: 'Entertainment',
          views: 28743
        },
        {
          title: 'Scientists Make Breakthrough Discovery',
          url: '/article/5',
          category: 'Science',
          views: 24532
        }
      ]
    },
    latest: {
      enabled: false,
      title: 'Latest News',
      articles: []
    },
    social: [
      { platform: 'Facebook', url: 'https://facebook.com', followers: '2.3M' },
      { platform: 'Twitter', url: 'https://twitter.com', followers: '1.8M' },
      { platform: 'Instagram', url: 'https://instagram.com', followers: '900K' },
      { platform: 'YouTube', url: 'https://youtube.com', followers: '1.2M' }
    ],
    newsletter: {
      enabled: true,
      title: 'Stay Updated',
      description: 'Get the latest news delivered to your inbox',
      placeholder: 'Enter your email',
      buttonText: 'Subscribe',
      subscriberCount: '250,000',
      successMessage: 'Thank you for subscribing!'
    },
    weather: {
      enabled: true,
      location: 'New York',
      temperature: '72°F',
      condition: 'Sunny',
      icon: '☀️'
    },
    dateDisplay: {
      enabled: true,
      format: 'long'
    },
    breakingNews: {
      enabled: true,
      label: 'BREAKING',
      items: [
        {
          text: 'Major earthquake strikes Pacific region',
          url: '/breaking/1',
          time: '2 min ago'
        },
        {
          text: 'Stock market sees biggest gain in 6 months',
          url: '/breaking/2',
          time: '15 min ago'
        },
        {
          text: 'World leaders gather for climate summit',
          url: '/breaking/3',
          time: '1 hour ago'
        }
      ]
    },
    edition: {
      enabled: false,
      text: 'Digital Edition',
      volume: 'Vol. 156',
      issue: 'No. 42'
    },
    userAccount: {
      enabled: true,
      loginText: 'Sign In',
      signupText: 'Subscribe',
      profileUrl: '/login',
      subscribeUrl: '/subscribe'
    },
    language: {
      enabled: false,
      current: 'en',
      options: [
        { code: 'en', label: 'English' },
        { code: 'es', label: 'Español' },
        { code: 'fr', label: 'Français' }
      ]
    },
    variant: 'modern',
    style: 'light',
    sticky: true,
    showTopBar: true,
    showCategories: true,
    megaMenu: true,
    containerWidth: 'boxed',
    mobileMenu: 'slide',
    advertisement: {
      enabled: false,
      position: 'top',
      content: '<img src="/ad-728x90.jpg" alt="Advertisement" />',
      url: '/advertise'
    },
    featuredContent: {
      enabled: true,
      type: 'article',
      title: 'Exclusive Interview with Industry Leader',
      description: 'Deep insights into the future of technology',
      url: '/featured/interview',
      media: '/featured-thumb.jpg'
    }
  } as Partial<HeaderMagazineProps>,
  
  // Available variants
  variants: {
    layout: [
      'classic',
      'modern',
      'newspaper',
      'minimal',
      'editorial'
    ] as HeaderMagazineVariant[],
    
    style: [
      'light',
      'dark',
      'sepia',
      'contrast',
      'colorful'
    ] as HeaderMagazineStyle[]
  },
  
  // AI metadata focused on editorial characteristics
  ai: {
    description: 'Magazine and editorial header with category navigation, trending articles, breaking news ticker, and newsletter signup for news sites, blogs, and publications.',
    
    keywords: [
      'editorial', 'publishing', 'news', 'content-focused', 'typography', 'journalistic',
      'magazine-header', 'blog-header', 'news-header', 'editorial-design', 'publication-header',
      'categories', 'trending-articles', 'breaking-news', 'newsletter', 'news-ticker',
      'article-navigation', 'content-categories', 'mega-menu', 'social-media', 'search-articles',
      'weather-widget', 'date-display', 'subscriber-count', 'featured-content', 'advertisement-space'
    ],
    
    useCases: [
      'Online magazines with rich content categories',
      'News websites with breaking news alerts',
      'Blog platforms with newsletter integration',
      'Editorial sites with featured articles',
      'Digital newspapers with weather widgets',
      'Content platforms with social sharing',
      'Media outlets with subscriber features',
      'Publications with mega menu navigation',
      'News portals with search functionality',
      'Magazines with advertisement placement'
    ],
    
    styles: ['light', 'dark', 'sepia', 'contrast', 'colorful'],
    variants: ['classic', 'modern', 'newspaper', 'minimal', 'editorial'],
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    related: [],
    intents: ['magazine header', 'news navigation', 'editorial header'],
    industries: ['media', 'publishing', 'journalism', 'content', 'news'],
    
    patterns: [
      'Display categories prominently for easy navigation',
      'Show trending articles to increase engagement',
      'Include breaking news ticker for urgent updates',
      'Add newsletter signup for reader retention',
      'Integrate social media links for sharing',
      'Implement search with article suggestions'
    ]
  },
  
  // Preview configuration
  preview: {
    demoProps: {
      logo: { text: 'The Magazine', tagline: 'Your Daily News' },
      navigation: [
        { label: 'Home', url: '/' },
        { label: 'Politics', url: '/politics' },
        { label: 'Technology', url: '/tech' },
        { label: 'Business', url: '/business' }
      ],
      categories: [
        { name: 'Politics', url: '/politics', icon: '🏛️', count: 234 },
        { name: 'Technology', url: '/tech', icon: '💻', count: 189 }
      ],
      trending: {
        enabled: true,
        articles: [
          { title: 'Breaking News Story', category: 'Politics', views: 45234 }
        ]
      },
      newsletter: { enabled: true, subscriberCount: '250,000' }
    }
  },
  
  // Preview configurations
  previews: [
    {
      name: 'Tech News',
      demoProps: {
        variant: 'modern',
        style: 'light',
        logo: { text: 'TechDaily', tagline: 'Future of Technology' },
        categories: [
          { name: 'AI & ML', url: '/ai', icon: '🤖', count: 234, featured: true },
          { name: 'Startups', url: '/startups', icon: '🚀', count: 189 },
          { name: 'Gadgets', url: '/gadgets', icon: '📱', count: 156 }
        ],
        trending: {
          enabled: true,
          articles: [
            { title: 'AI Breakthrough in Healthcare', category: 'AI & ML', views: 15234 },
            { title: 'Startup Raises $50M Series A', category: 'Startups', views: 12890 }
          ]
        },
        newsletter: { enabled: true, subscriberCount: '125,000' }
      }
    },
    {
      name: 'Classic Newspaper',
      demoProps: {
        variant: 'newspaper',
        style: 'sepia',
        logo: { text: 'The Herald', tagline: 'Established 1892' },
        breakingNews: {
          enabled: true,
          items: [
            { text: 'Election results announced', time: '10 min ago' },
            { text: 'Market reaches all-time high', time: '1 hour ago' }
          ]
        },
        weather: { enabled: true, location: 'New York', temperature: '68°F' },
        dateDisplay: { enabled: true, format: 'long' }
      }
    },
    {
      name: 'Lifestyle Blog',
      demoProps: {
        variant: 'minimal',
        style: 'colorful',
        logo: { text: 'LifeStyle', tagline: 'Live Better' },
        categories: [
          { name: 'Fashion', url: '/fashion', icon: '👗', count: 345 },
          { name: 'Food', url: '/food', icon: '🍳', count: 234 },
          { name: 'Travel', url: '/travel', icon: '✈️', count: 189 }
        ],
        social: [
          { platform: 'Instagram', followers: '500K' },
          { platform: 'Pinterest', followers: '200K' }
        ],
        featuredContent: {
          enabled: true,
          title: '10 Must-Visit Destinations in 2024',
          type: 'article'
        }
      }
    }
  ]
};

export default headerMagazineComponent;