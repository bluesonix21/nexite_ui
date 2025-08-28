/**
 * @fileoverview Infinite Marquee example configurations
 * Ready-to-use examples for different use cases
 */

import { InfiniteMarqueeProps } from './types';

/**
 * Company logos example
 */
export const logosExample: InfiniteMarqueeProps = {
  title: 'Trusted by Leading Companies',
  items: [
    {
      id: 'google',
      type: 'logo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
      alt: 'Google',
      href: 'https://google.com'
    },
    {
      id: 'microsoft',
      type: 'logo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
      alt: 'Microsoft',
      href: 'https://microsoft.com'
    },
    {
      id: 'amazon',
      type: 'logo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
      alt: 'Amazon',
      href: 'https://amazon.com'
    },
    {
      id: 'apple',
      type: 'logo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
      alt: 'Apple',
      href: 'https://apple.com'
    },
    {
      id: 'meta',
      type: 'logo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg',
      alt: 'Meta',
      href: 'https://meta.com'
    },
    {
      id: 'netflix',
      type: 'logo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
      alt: 'Netflix',
      href: 'https://netflix.com'
    }
  ],
  variant: 'logos',
  style: 'modern',
  direction: 'left',
  speed: 'normal',
  pauseOnHover: true,
  gradient: true,
  gap: 'relaxed',
  size: 'md',
  background: 'light'
};

/**
 * Customer testimonials example
 */
export const testimonialsExample: InfiniteMarqueeProps = {
  title: 'What Our Customers Say',
  description: 'Real feedback from real users',
  items: [
    {
      id: 't1',
      type: 'testimonial',
      content: 'This product has completely transformed our workflow. We\'re now 3x more productive!',
      author: {
        name: 'Jennifer Smith',
        role: 'Product Manager',
        company: 'TechStart',
        avatar: 'https://i.pravatar.cc/150?img=10'
      },
      rating: 5
    },
    {
      id: 't2',
      type: 'testimonial',
      content: 'Best decision we\'ve made this year. The ROI has been incredible.',
      author: {
        name: 'Robert Chen',
        role: 'CEO',
        company: 'Growth Labs',
        avatar: 'https://i.pravatar.cc/150?img=11'
      },
      rating: 5
    },
    {
      id: 't3',
      type: 'testimonial',
      content: 'Outstanding support and amazing features. Couldn\'t ask for more!',
      author: {
        name: 'Maria Garcia',
        role: 'Designer',
        company: 'Creative Studio',
        avatar: 'https://i.pravatar.cc/150?img=12'
      },
      rating: 5
    },
    {
      id: 't4',
      type: 'testimonial',
      content: 'The automation features alone have saved us 20 hours per week.',
      author: {
        name: 'James Wilson',
        role: 'Operations Manager',
        company: 'Efficiency Inc',
        avatar: 'https://i.pravatar.cc/150?img=13'
      },
      rating: 5
    },
    {
      id: 't5',
      type: 'testimonial',
      content: 'Intuitive, powerful, and reliable. Everything we needed and more.',
      author: {
        name: 'Lisa Park',
        role: 'CTO',
        company: 'Innovation Works',
        avatar: 'https://i.pravatar.cc/150?img=14'
      },
      rating: 5
    }
  ],
  variant: 'testimonials',
  style: 'glassmorphic',
  direction: 'left',
  speed: 'slow',
  pauseOnHover: true,
  gradient: true,
  gap: 'normal',
  background: 'gradient',
  padding: 'lg'
};

/**
 * News/Announcements ticker example
 */
export const newsTickerExample: InfiniteMarqueeProps = {
  items: [
    {
      id: 'news1',
      type: 'text',
      content: '🎉 New Feature: AI-powered analytics now available!'
    },
    {
      id: 'news2',
      type: 'text',
      content: '📈 Q4 Results: Revenue up 150% year-over-year'
    },
    {
      id: 'news3',
      type: 'text',
      content: '🚀 Product Launch: Version 3.0 coming next week'
    },
    {
      id: 'news4',
      type: 'text',
      content: '🏆 Award Winner: Best SaaS Product of 2024'
    },
    {
      id: 'news5',
      type: 'text',
      content: '💼 We\'re Hiring: 50+ open positions worldwide'
    }
  ],
  variant: 'text',
  style: 'bold',
  direction: 'left',
  speed: 'normal',
  pauseOnHover: true,
  gradient: false,
  gap: 'loose',
  size: 'sm',
  background: 'dark',
  padding: 'sm'
};

/**
 * Press/Media mentions example
 */
export const pressExample: InfiniteMarqueeProps = {
  title: 'As Featured In',
  items: [
    {
      id: 'forbes',
      type: 'logo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Forbes_Logo.svg',
      alt: 'Forbes',
      href: '#'
    },
    {
      id: 'techcrunch',
      type: 'logo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/TechCrunch_logo.svg',
      alt: 'TechCrunch',
      href: '#'
    },
    {
      id: 'wired',
      type: 'logo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Wired_logo.svg',
      alt: 'Wired',
      href: '#'
    },
    {
      id: 'verge',
      type: 'logo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/af/The_Verge_logo.svg',
      alt: 'The Verge',
      href: '#'
    },
    {
      id: 'wsj',
      type: 'logo',
      image: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/WSJ_Logo.svg',
      alt: 'Wall Street Journal',
      href: '#'
    }
  ],
  variant: 'logos',
  style: 'subtle',
  direction: 'right',
  speed: 'slow',
  pauseOnHover: true,
  gradient: true,
  gap: 'relaxed',
  size: 'sm',
  background: 'transparent'
};

/**
 * Product showcase example
 */
export const productsExample: InfiniteMarqueeProps = {
  title: 'Featured Products',
  items: [
    {
      id: 'prod1',
      type: 'image',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
      alt: 'Red Sneakers',
      href: '/products/sneakers'
    },
    {
      id: 'prod2',
      type: 'image',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
      alt: 'Smart Watch',
      href: '/products/watch'
    },
    {
      id: 'prod3',
      type: 'image',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
      alt: 'Headphones',
      href: '/products/headphones'
    },
    {
      id: 'prod4',
      type: 'image',
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944',
      alt: 'Sunglasses',
      href: '/products/sunglasses'
    },
    {
      id: 'prod5',
      type: 'image',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f',
      alt: 'Camera',
      href: '/products/camera'
    }
  ],
  variant: 'mixed',
  style: 'modern',
  direction: 'left',
  speed: 'normal',
  pauseOnHover: true,
  gradient: true,
  gap: 'normal',
  size: 'lg',
  background: 'light',
  padding: 'md'
};

/**
 * Stats/Numbers ticker example
 */
export const statsExample: InfiniteMarqueeProps = {
  items: [
    {
      id: 'stat1',
      type: 'custom',
      html: '<div class="text-center px-8"><div class="text-3xl font-bold text-blue-600">10M+</div><div class="text-sm text-gray-600">Active Users</div></div>'
    },
    {
      id: 'stat2',
      type: 'custom',
      html: '<div class="text-center px-8"><div class="text-3xl font-bold text-green-600">99.9%</div><div class="text-sm text-gray-600">Uptime</div></div>'
    },
    {
      id: 'stat3',
      type: 'custom',
      html: '<div class="text-center px-8"><div class="text-3xl font-bold text-purple-600">150+</div><div class="text-sm text-gray-600">Countries</div></div>'
    },
    {
      id: 'stat4',
      type: 'custom',
      html: '<div class="text-center px-8"><div class="text-3xl font-bold text-orange-600">24/7</div><div class="text-sm text-gray-600">Support</div></div>'
    },
    {
      id: 'stat5',
      type: 'custom',
      html: '<div class="text-center px-8"><div class="text-3xl font-bold text-red-600">5⭐</div><div class="text-sm text-gray-600">Rating</div></div>'
    }
  ],
  variant: 'mixed',
  style: 'modern',
  direction: 'left',
  speed: 'slow',
  pauseOnHover: false,
  gradient: true,
  gap: 'relaxed',
  size: 'md',
  background: 'transparent',
  padding: 'md'
};

/**
 * All examples export
 */
export const infiniteMarqueeExamples = {
  logos: logosExample,
  testimonials: testimonialsExample,
  newsTicker: newsTickerExample,
  press: pressExample,
  products: productsExample,
  stats: statsExample
};