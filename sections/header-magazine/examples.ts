/**
 * @fileoverview Header Magazine component examples
 * Comprehensive examples showcasing different magazine header configurations
 */

import { HeaderMagazineProps } from './types';

/**
 * Classic newspaper header
 */
export const classicNewspaperHeader: HeaderMagazineProps = {
  logo: {
    text: 'The Daily Tribune',
    tagline: 'All the News That\'s Fit to Print',
    url: '/',
    style: 'text'
  },
  categories: [
    { name: 'World', url: '/world', count: 234, featured: true },
    { name: 'Politics', url: '/politics', count: 189 },
    { name: 'Business', url: '/business', count: 156 },
    { name: 'Opinion', url: '/opinion', count: 87 },
    { name: 'Sports', url: '/sports', count: 198 },
    { name: 'Arts', url: '/arts', count: 142 },
    { name: 'Science', url: '/science', count: 98 },
    { name: 'Style', url: '/style', count: 167 }
  ],
  navigation: [
    { label: 'Today\'s Paper', url: '/today' },
    { label: 'Video', url: '/video' },
    { label: 'Podcasts', url: '/podcasts' },
    { label: 'Subscribe', url: '/subscribe' }
  ],
  breakingNews: {
    enabled: true,
    label: 'BREAKING NEWS',
    items: [
      { text: 'Senate passes major infrastructure bill', url: '/breaking/1', time: 'Just now' },
      { text: 'Historic peace agreement signed', url: '/breaking/2', time: '30 min ago' },
      { text: 'Market reaches all-time high', url: '/breaking/3', time: '1 hour ago' }
    ]
  },
  edition: {
    enabled: true,
    text: 'Digital Edition',
    volume: 'Vol. 173',
    issue: 'No. 60,234'
  },
  dateDisplay: {
    enabled: true,
    format: 'long'
  },
  weather: {
    enabled: true,
    location: 'Washington, D.C.',
    temperature: '68°F',
    condition: 'Partly Cloudy',
    icon: '⛅'
  },
  variant: 'newspaper',
  style: 'light',
  showTopBar: true,
  showCategories: true,
  containerWidth: 'boxed'
};

/**
 * Modern tech blog header
 */
export const modernTechBlogHeader: HeaderMagazineProps = {
  logo: {
    text: 'TechPulse',
    tagline: 'Innovation at the Speed of Light',
    image: {
      src: '/techpulse-logo.svg',
      alt: 'TechPulse',
      width: 150,
      height: 40
    },
    url: '/'
  },
  categories: [
    {
      name: 'AI & ML',
      url: '/ai',
      icon: '🤖',
      color: '#FF6B6B',
      featured: true,
      count: 456,
      subcategories: [
        { name: 'ChatGPT & LLMs', url: '/ai/llm', count: 234 },
        { name: 'Computer Vision', url: '/ai/vision', count: 123 },
        { name: 'Ethics & Safety', url: '/ai/ethics', count: 99 }
      ]
    },
    {
      name: 'Startups',
      url: '/startups',
      icon: '🚀',
      color: '#4ECDC4',
      count: 342
    },
    {
      name: 'Gadgets',
      url: '/gadgets',
      icon: '📱',
      color: '#45B7D1',
      count: 289
    },
    {
      name: 'Crypto',
      url: '/crypto',
      icon: '₿',
      color: '#96CEB4',
      count: 178
    },
    {
      name: 'Gaming',
      url: '/gaming',
      icon: '🎮',
      color: '#DDA0DD',
      count: 267
    }
  ],
  search: {
    enabled: true,
    placeholder: 'Search tech news...',
    popular: ['GPT-4', 'iPhone 15', 'Tesla', 'Metaverse', 'Web3'],
    suggestions: true
  },
  trending: {
    enabled: true,
    title: '🔥 Hot Topics',
    articles: [
      {
        title: 'OpenAI Announces GPT-5 with Breakthrough Capabilities',
        url: '/article/gpt5',
        category: 'AI',
        author: 'Sarah Chen',
        readTime: '5 min',
        views: 125000,
        trending: true
      },
      {
        title: 'Apple Vision Pro 2: Everything We Know So Far',
        url: '/article/vision-pro-2',
        category: 'Gadgets',
        author: 'Mike Johnson',
        readTime: '8 min',
        views: 98000,
        trending: true
      }
    ]
  },
  social: [
    { platform: 'Twitter', url: 'https://twitter.com/techpulse', followers: '500K' },
    { platform: 'YouTube', url: 'https://youtube.com/techpulse', followers: '1.2M' },
    { platform: 'Instagram', url: 'https://instagram.com/techpulse', followers: '300K' }
  ],
  newsletter: {
    enabled: true,
    title: 'Tech Brief',
    description: 'Daily dose of tech news in your inbox',
    placeholder: 'your@email.com',
    buttonText: 'Get Updates',
    subscriberCount: '100,000'
  },
  variant: 'modern',
  style: 'dark',
  sticky: true,
  megaMenu: true,
  containerWidth: 'wide'
};

/**
 * Fashion magazine header
 */
export const fashionMagazineHeader: HeaderMagazineProps = {
  logo: {
    text: 'VOGUE',
    tagline: 'Fashion • Beauty • Culture',
    url: '/',
    style: 'text'
  },
  categories: [
    { name: 'Fashion', url: '/fashion', icon: '👗', featured: true },
    { name: 'Beauty', url: '/beauty', icon: '💄' },
    { name: 'Culture', url: '/culture', icon: '🎨' },
    { name: 'Living', url: '/living', icon: '🏡' },
    { name: 'Runway', url: '/runway', icon: '✨' },
    { name: 'Shopping', url: '/shopping', icon: '🛍️' },
    { name: 'Video', url: '/video', icon: '📹' }
  ],
  featuredContent: {
    enabled: true,
    type: 'gallery',
    title: 'Paris Fashion Week Highlights',
    description: 'The best looks from the runway',
    url: '/fashion-week',
    media: '/fashion-week-hero.jpg'
  },
  social: [
    { platform: 'Instagram', url: 'https://instagram.com/vogue', followers: '35M' },
    { platform: 'Pinterest', url: 'https://pinterest.com/vogue', followers: '15M' },
    { platform: 'TikTok', url: 'https://tiktok.com/@vogue', followers: '10M' }
  ],
  userAccount: {
    enabled: true,
    loginText: 'My Account',
    signupText: 'Subscribe to Premium',
    profileUrl: '/account',
    subscribeUrl: '/premium'
  },
  variant: 'editorial',
  style: 'light',
  showTopBar: true,
  containerWidth: 'wide'
};

/**
 * Minimal blog header
 */
export const minimalBlogHeader: HeaderMagazineProps = {
  logo: {
    text: 'Minimal',
    url: '/'
  },
  navigation: [
    { label: 'Articles', url: '/articles' },
    { label: 'About', url: '/about' },
    { label: 'Contact', url: '/contact' },
    { label: 'Newsletter', url: '/newsletter' }
  ],
  search: {
    enabled: true,
    placeholder: 'Search...'
  },
  variant: 'minimal',
  style: 'light',
  showTopBar: false,
  showCategories: false,
  containerWidth: 'boxed'
};

/**
 * Sports news header
 */
export const sportsNewsHeader: HeaderMagazineProps = {
  logo: {
    text: 'SPORTS DAILY',
    tagline: 'Your #1 Source for Sports',
    image: {
      src: '/sports-logo.png',
      alt: 'Sports Daily',
      width: 180,
      height: 50
    }
  },
  categories: [
    { name: 'NFL', url: '/nfl', icon: '🏈', color: '#013369', featured: true },
    { name: 'NBA', url: '/nba', icon: '🏀', color: '#C9082A', featured: true },
    { name: 'MLB', url: '/mlb', icon: '⚾', color: '#002D72' },
    { name: 'NHL', url: '/nhl', icon: '🏒', color: '#000000' },
    { name: 'Soccer', url: '/soccer', icon: '⚽', color: '#00A652' },
    { name: 'Tennis', url: '/tennis', icon: '🎾', color: '#0082C9' },
    { name: 'Golf', url: '/golf', icon: '⛳', color: '#006747' },
    { name: 'MMA', url: '/mma', icon: '🥊', color: '#D20A0A' }
  ],
  breakingNews: {
    enabled: true,
    label: 'LIVE SCORES',
    items: [
      { text: 'Lakers 112 - Celtics 108 (Final)', url: '/scores/nba' },
      { text: 'Cowboys 24 - Eagles 21 (4th Quarter)', url: '/scores/nfl' },
      { text: 'Yankees 5 - Red Sox 3 (7th Inning)', url: '/scores/mlb' }
    ]
  },
  trending: {
    enabled: true,
    title: '🏆 TOP STORIES',
    articles: [
      {
        title: 'Championship Game Preview: Everything You Need to Know',
        url: '/championship-preview',
        category: 'NFL',
        views: 250000,
        trending: true
      },
      {
        title: 'Trade Deadline: Major Moves Shake Up the League',
        url: '/trade-deadline',
        category: 'NBA',
        views: 180000
      }
    ]
  },
  variant: 'modern',
  style: 'colorful',
  sticky: true,
  showCategories: true
};

/**
 * Food & lifestyle magazine
 */
export const foodLifestyleHeader: HeaderMagazineProps = {
  logo: {
    text: 'Saveur',
    tagline: 'Authentic Recipes • Wine • Travel',
    url: '/'
  },
  categories: [
    { name: 'Recipes', url: '/recipes', icon: '🍳', count: 1234 },
    { name: 'Wine', url: '/wine', icon: '🍷', count: 345 },
    { name: 'Travel', url: '/travel', icon: '✈️', count: 289 },
    { name: 'Restaurants', url: '/restaurants', icon: '🍽️', count: 567 },
    { name: 'Cooking Tips', url: '/tips', icon: '👨‍🍳', count: 423 },
    { name: 'Seasonal', url: '/seasonal', icon: '🎃', featured: true }
  ],
  newsletter: {
    enabled: true,
    title: 'Recipe of the Week',
    description: 'Get delicious recipes delivered weekly',
    placeholder: 'Enter your email',
    buttonText: 'Subscribe',
    subscriberCount: '75,000'
  },
  featuredContent: {
    enabled: true,
    type: 'video',
    title: 'Master Class: Perfect Pasta',
    description: 'Learn from Michelin-starred chef',
    url: '/masterclass',
    media: '/pasta-video.jpg'
  },
  variant: 'classic',
  style: 'sepia',
  showTopBar: true
};

/**
 * Business magazine header
 */
export const businessMagazineHeader: HeaderMagazineProps = {
  logo: {
    text: 'Fortune',
    tagline: 'Business • Finance • Leadership',
    url: '/'
  },
  categories: [
    {
      name: 'Markets',
      url: '/markets',
      icon: '📈',
      featured: true,
      subcategories: [
        { name: 'Stocks', url: '/markets/stocks' },
        { name: 'Crypto', url: '/markets/crypto' },
        { name: 'Commodities', url: '/markets/commodities' }
      ]
    },
    { name: 'Tech', url: '/tech', icon: '💻' },
    { name: 'Finance', url: '/finance', icon: '💰' },
    { name: 'Leadership', url: '/leadership', icon: '👔' },
    { name: 'Fortune 500', url: '/fortune500', icon: '🏢', badge: '2024' }
  ],
  breakingNews: {
    enabled: true,
    label: 'MARKET UPDATE',
    items: [
      { text: 'DOW +245.67 (0.73%)', url: '/markets' },
      { text: 'NASDAQ +189.23 (1.2%)', url: '/markets' },
      { text: 'S&P 500 +32.45 (0.85%)', url: '/markets' }
    ]
  },
  userAccount: {
    enabled: true,
    loginText: 'Sign In',
    signupText: 'Get Premium Access',
    profileUrl: '/login',
    subscribeUrl: '/premium'
  },
  variant: 'modern',
  style: 'dark',
  sticky: true,
  megaMenu: true
};

/**
 * Scientific journal header
 */
export const scientificJournalHeader: HeaderMagazineProps = {
  logo: {
    text: 'Nature',
    tagline: 'International Journal of Science',
    url: '/'
  },
  categories: [
    { name: 'Research', url: '/research' },
    { name: 'News', url: '/news' },
    { name: 'Opinion', url: '/opinion' },
    { name: 'Careers', url: '/careers' },
    { name: 'Podcasts', url: '/podcasts' }
  ],
  search: {
    enabled: true,
    placeholder: 'Search articles, authors, keywords...',
    popular: ['COVID-19', 'Climate Change', 'CRISPR', 'Quantum Computing']
  },
  edition: {
    enabled: true,
    text: 'Online First',
    volume: 'Volume 615',
    issue: 'Issue 7952'
  },
  userAccount: {
    enabled: true,
    loginText: 'Login',
    signupText: 'Subscribe',
    profileUrl: '/login',
    subscribeUrl: '/subscribe'
  },
  variant: 'minimal',
  style: 'light',
  showCategories: false,
  containerWidth: 'boxed'
};

/**
 * Entertainment news header
 */
export const entertainmentNewsHeader: HeaderMagazineProps = {
  logo: {
    text: 'Entertainment Weekly',
    tagline: 'Movies • TV • Music • Books',
    image: {
      src: '/ew-logo.svg',
      alt: 'Entertainment Weekly',
      width: 200,
      height: 40
    }
  },
  categories: [
    { name: 'Movies', url: '/movies', icon: '🎬', color: '#E50914' },
    { name: 'TV', url: '/tv', icon: '📺', color: '#00B4D8' },
    { name: 'Music', url: '/music', icon: '🎵', color: '#1DB954' },
    { name: 'Books', url: '/books', icon: '📚', color: '#FF6B6B' },
    { name: 'Awards', url: '/awards', icon: '🏆', color: '#FFD700', featured: true },
    { name: 'Streaming', url: '/streaming', icon: '📱', color: '#5E2BFF' }
  ],
  trending: {
    enabled: true,
    title: '🌟 TRENDING',
    articles: [
      {
        title: 'Exclusive: Behind the Scenes of the Biggest Movie of 2024',
        url: '/exclusive-movie',
        category: 'Movies',
        author: 'Emma Stone',
        views: 450000,
        trending: true,
        featured: true
      },
      {
        title: 'Grammy Nominations: Full List and Surprises',
        url: '/grammy-noms',
        category: 'Music',
        views: 380000,
        trending: true
      }
    ]
  },
  social: [
    { platform: 'Instagram', url: 'https://instagram.com/ew', followers: '5.2M' },
    { platform: 'Twitter', url: 'https://twitter.com/ew', followers: '8.7M' },
    { platform: 'TikTok', url: 'https://tiktok.com/@ew', followers: '3.1M' }
  ],
  variant: 'modern',
  style: 'colorful',
  sticky: true,
  showCategories: true
};

/**
 * Travel magazine header
 */
export const travelMagazineHeader: HeaderMagazineProps = {
  logo: {
    text: 'Wanderlust',
    tagline: 'Travel • Adventure • Culture',
    url: '/'
  },
  categories: [
    { name: 'Destinations', url: '/destinations', icon: '🗺️' },
    { name: 'Adventures', url: '/adventures', icon: '🏔️' },
    { name: 'Culture', url: '/culture', icon: '🎭' },
    { name: 'Food & Drink', url: '/food', icon: '🍜' },
    { name: 'Hotels', url: '/hotels', icon: '🏨' },
    { name: 'Tips', url: '/tips', icon: '💡' }
  ],
  weather: {
    enabled: false
  },
  featuredContent: {
    enabled: true,
    type: 'gallery',
    title: 'Hidden Gems of Southeast Asia',
    description: '10 destinations you\'ve never heard of',
    url: '/hidden-gems',
    media: '/asia-feature.jpg'
  },
  newsletter: {
    enabled: true,
    title: 'Travel Inspiration',
    description: 'Weekly destination guides and travel tips',
    placeholder: 'Your email',
    buttonText: 'Explore',
    subscriberCount: '150,000'
  },
  variant: 'editorial',
  style: 'light',
  containerWidth: 'wide'
};

/**
 * AI usage examples mapping for different magazine contexts
 */
export const headerMagazineAIUsageExamples = {
  news: {
    context: 'News magazine website',
    aiPrompt: 'Create a news magazine header with breaking news ticker',
    expectedContent: 'breaking news, categories, trending articles, weather, date',
    businessValue: 'reader engagement, news discovery, real-time updates'
  },
  
  tech: {
    context: 'Technology blog',
    aiPrompt: 'Design a tech blog header with trending topics',
    expectedContent: 'tech categories, search, trending posts, newsletter, social',
    businessValue: 'content discovery, subscriber growth, community building'
  },
  
  fashion: {
    context: 'Fashion magazine',
    aiPrompt: 'Build a fashion magazine header with editorial style',
    expectedContent: 'style categories, featured gallery, social media, premium access',
    businessValue: 'brand presentation, visual appeal, premium conversions'
  },
  
  business: {
    context: 'Business publication',
    aiPrompt: 'Create business magazine header with market data',
    expectedContent: 'market updates, financial categories, premium content, analysis',
    businessValue: 'professional audience, real-time data, subscription revenue'
  },
  
  lifestyle: {
    context: 'Lifestyle magazine',
    aiPrompt: 'Design lifestyle blog header with newsletter signup',
    expectedContent: 'lifestyle categories, newsletter, featured content, recipes',
    businessValue: 'audience building, email marketing, content promotion'
  }
};

/**
 * Performance metrics for magazine headers
 */
export const headerMagazinePerformanceMetrics = {
  loadTime: '< 150ms initial render',
  tickerAnimation: 'CSS-based, 60fps',
  searchResponse: '< 200ms suggestions',
  menuInteraction: '< 50ms hover response',
  mobileMenu: 'Hardware accelerated',
  imageLoading: 'Lazy load with blur placeholder',
  newsletterSubmit: 'Async with feedback',
  socialIcons: 'SVG optimized',
  megaMenu: 'Preload on hover intent',
  breakingNews: 'WebSocket for real-time'
};