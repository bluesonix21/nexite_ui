/**
 * @fileoverview Blog/Article Cards component usage examples
 */

import { blogCardsComponent } from './index';
import { BlogPost } from './types';

// Sample blog posts data
const samplePosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Modern Web Applications with Next.js 14',
    excerpt: 'Explore the latest features in Next.js 14 and learn how to build performant, scalable web applications with the new App Router, Server Components, and more.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    url: '/blog/nextjs-14-guide',
    author: {
      name: 'Sarah Chen',
      avatar: 'https://i.pravatar.cc/150?img=1',
      bio: 'Senior Frontend Developer',
      url: '/authors/sarah-chen'
    },
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    readingTime: '8 min read',
    categories: ['Development', 'React'],
    tags: ['nextjs', 'react', 'javascript', 'web-development'],
    featured: true,
    views: 15420,
    likes: 342,
    comments: 48,
    shares: 125,
    format: 'standard'
  },
  {
    id: '2',
    title: 'The Future of AI in Software Development',
    excerpt: 'How artificial intelligence is revolutionizing the way we write code, test applications, and deploy software. From GitHub Copilot to ChatGPT.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    url: '/blog/ai-in-development',
    author: {
      name: 'Michael Roberts',
      avatar: 'https://i.pravatar.cc/150?img=3',
      bio: 'AI Researcher & Developer',
      url: '/authors/michael-roberts'
    },
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    readingTime: '12 min read',
    categories: ['AI', 'Technology'],
    tags: ['artificial-intelligence', 'machine-learning', 'automation'],
    views: 28650,
    likes: 892,
    comments: 156,
    shares: 412,
    format: 'video',
    videoUrl: 'https://youtube.com/watch?v=example'
  },
  {
    id: '3',
    title: 'Mastering TypeScript: Advanced Patterns and Best Practices',
    excerpt: 'Deep dive into TypeScript\'s advanced features including conditional types, mapped types, and template literal types.',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
    url: '/blog/typescript-advanced',
    author: {
      name: 'Alex Thompson',
      avatar: 'https://i.pravatar.cc/150?img=5',
      bio: 'TypeScript Expert',
      url: '/authors/alex-thompson'
    },
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
    readingTime: '15 min read',
    categories: ['Development', 'TypeScript'],
    tags: ['typescript', 'javascript', 'programming', 'types'],
    views: 9830,
    likes: 245,
    comments: 32,
    shares: 78,
    format: 'standard'
  },
  {
    id: '4',
    title: 'Design Systems: Creating Consistent User Experiences',
    excerpt: 'Learn how to build and maintain a design system that scales across your organization, ensuring consistency and efficiency.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    url: '/blog/design-systems',
    author: {
      name: 'Emma Wilson',
      avatar: 'https://i.pravatar.cc/150?img=9',
      bio: 'UX Design Lead',
      url: '/authors/emma-wilson'
    },
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
    readingTime: '10 min read',
    categories: ['Design', 'UX'],
    tags: ['design-systems', 'ui', 'ux', 'components'],
    sponsored: true,
    views: 12450,
    likes: 423,
    comments: 67,
    shares: 189,
    format: 'gallery',
    gallery: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
      'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800'
    ]
  },
  {
    id: '5',
    title: 'Optimizing React Performance: Tips and Techniques',
    excerpt: 'Discover proven strategies to optimize your React applications for better performance and user experience.',
    image: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800',
    url: '/blog/react-performance',
    author: {
      name: 'David Kim',
      avatar: 'https://i.pravatar.cc/150?img=7',
      bio: 'React Developer',
      url: '/authors/david-kim'
    },
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 2 weeks ago
    readingTime: '6 min read',
    categories: ['Development', 'React'],
    tags: ['react', 'performance', 'optimization'],
    views: 7620,
    likes: 198,
    comments: 24,
    shares: 56,
    format: 'standard'
  },
  {
    id: '6',
    title: 'The Complete Guide to CSS Grid Layout',
    excerpt: 'Master CSS Grid with this comprehensive guide covering everything from basics to advanced techniques.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    url: '/blog/css-grid-guide',
    author: {
      name: 'Lisa Anderson',
      avatar: 'https://i.pravatar.cc/150?img=11',
      bio: 'CSS Specialist',
      url: '/authors/lisa-anderson'
    },
    date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), // 20 days ago
    readingTime: '20 min read',
    categories: ['CSS', 'Web Design'],
    tags: ['css', 'grid', 'layout', 'responsive'],
    views: 18920,
    likes: 567,
    comments: 89,
    shares: 234,
    format: 'standard'
  }
];

// Example 1: Modern Grid Layout
export const modernGridLayout = blogCardsComponent.template({
  posts: samplePosts,
  title: 'Latest Articles',
  subtitle: 'Insights and tutorials from our team',
  layout: {
    type: 'grid',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg',
    aspectRatio: 'video'
  },
  style: {
    variant: 'modern',
    imagePosition: 'top',
    imageSize: 'lg',
    radius: 'xl',
    shadow: 'lg',
    hoverEffect: 'scale',
    textAlign: 'left'
  },
  display: {
    showTitle: true,
    titleLines: 2,
    showExcerpt: true,
    excerptLength: 120,
    showAuthor: true,
    authorDisplay: 'both',
    showDate: true,
    dateFormat: 'relative',
    showReadingTime: true,
    showCategories: true,
    showTags: true,
    maxTags: 3,
    showStats: true,
    statsToShow: ['views', 'likes', 'comments'],
    showBadges: true
  },
  interaction: {
    clickable: true,
    openInNewTab: false,
    bookmarkable: true,
    shareable: true,
    sharePlatforms: ['twitter', 'facebook', 'linkedin', 'copy']
  },
  filters: {
    enabled: true,
    position: 'top',
    categories: true,
    sortOptions: ['date', 'views', 'likes'],
    defaultSort: 'date',
    sortOrder: 'desc',
    search: true,
    searchPlaceholder: 'Search articles...'
  },
  pagination: {
    enabled: true,
    type: 'numbers',
    postsPerPage: 9,
    showPageInfo: true,
    alignment: 'center'
  },
  animation: {
    enabled: true,
    entryAnimation: 'slide',
    stagger: 100,
    hoverAnimation: true,
    imageAnimation: 'zoom',
    scrollAnimation: true
  },
  theme: 'light'
});

// Example 2: Magazine Layout
export const magazineLayout = blogCardsComponent.template({
  posts: samplePosts,
  title: 'Featured Stories',
  layout: {
    type: 'magazine',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg',
    featuredFirst: true,
    aspectRatio: 'auto'
  },
  style: {
    variant: 'modern',
    imagePosition: 'top',
    imageSize: 'cover',
    radius: 'lg',
    shadow: 'xl',
    hoverEffect: 'lift'
  },
  display: {
    showTitle: true,
    titleLines: 3,
    showExcerpt: true,
    excerptLength: 150,
    showAuthor: true,
    authorDisplay: 'both',
    showDate: true,
    dateFormat: 'short',
    showReadingTime: true,
    showCategories: true,
    showStats: true,
    statsToShow: ['views', 'likes'],
    showBadges: true,
    showFormatIcon: true
  },
  animation: {
    enabled: true,
    entryAnimation: 'scale',
    stagger: 150,
    hoverAnimation: true,
    imageAnimation: 'pan'
  },
  theme: 'light'
});

// Example 3: Minimal List
export const minimalListLayout = blogCardsComponent.template({
  posts: samplePosts,
  layout: {
    type: 'list',
    gap: 'md',
    aspectRatio: 'landscape'
  },
  style: {
    variant: 'minimal',
    imagePosition: 'left',
    imageSize: 'sm',
    radius: 'none',
    shadow: 'none',
    border: 'none',
    hoverEffect: 'none',
    textAlign: 'left'
  },
  display: {
    showTitle: true,
    titleLines: 2,
    showExcerpt: true,
    excerptLength: 200,
    showAuthor: false,
    showDate: true,
    dateFormat: 'relative',
    showReadingTime: true,
    showCategories: true,
    showTags: false,
    showStats: false,
    showBadges: false
  },
  interaction: {
    clickable: true
  },
  animation: {
    enabled: true,
    entryAnimation: 'fade',
    stagger: 50
  },
  theme: 'light'
});

// Example 4: Overlay Cards
export const overlayCards = blogCardsComponent.template({
  posts: samplePosts,
  title: 'Trending Now',
  layout: {
    type: 'grid',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg',
    aspectRatio: 'portrait'
  },
  style: {
    variant: 'overlay',
    imagePosition: 'background',
    imageSize: 'cover',
    radius: 'xl',
    shadow: 'xl',
    hoverEffect: 'overlay',
    textAlign: 'left',
    gradientOverlay: true
  },
  display: {
    showTitle: true,
    titleLines: 2,
    showExcerpt: false,
    showAuthor: true,
    authorDisplay: 'name',
    showDate: true,
    dateFormat: 'short',
    showCategories: true,
    showBadges: true
  },
  interaction: {
    clickable: true,
    quickView: true,
    shareable: true
  },
  animation: {
    enabled: true,
    entryAnimation: 'zoom',
    stagger: 100,
    hoverAnimation: true,
    imageAnimation: 'parallax'
  },
  theme: 'dark'
});

// Example 5: Timeline Layout
export const timelineLayout = blogCardsComponent.template({
  posts: samplePosts,
  title: 'Our Journey',
  subtitle: 'A chronological view of our posts',
  layout: {
    type: 'timeline',
    gap: 'lg',
    alternating: true,
    alignment: 'center',
    aspectRatio: 'landscape'
  },
  style: {
    variant: 'classic',
    imagePosition: 'top',
    imageSize: 'md',
    radius: 'lg',
    shadow: 'md',
    border: 'solid',
    hoverEffect: 'lift'
  },
  display: {
    showTitle: true,
    showExcerpt: true,
    excerptLength: 100,
    showAuthor: true,
    authorDisplay: 'both',
    showDate: true,
    dateFormat: 'long',
    showReadingTime: true,
    showCategories: true
  },
  animation: {
    enabled: true,
    entryAnimation: 'slide',
    stagger: 200,
    scrollAnimation: true
  },
  theme: 'light'
});

// Example 6: Masonry Layout
export const masonryLayout = blogCardsComponent.template({
  posts: samplePosts,
  title: 'Explore Our Blog',
  layout: {
    type: 'masonry',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg',
    aspectRatio: 'auto'
  },
  style: {
    variant: 'material',
    imagePosition: 'top',
    imageSize: 'lg',
    radius: 'md',
    shadow: 'md',
    hoverEffect: 'lift'
  },
  display: {
    showTitle: true,
    showExcerpt: true,
    excerptLength: 150,
    showAuthor: true,
    authorDisplay: 'both',
    showDate: true,
    showReadingTime: true,
    showCategories: true,
    showTags: true,
    maxTags: 2,
    showStats: true,
    statsToShow: ['likes', 'comments']
  },
  interaction: {
    clickable: true,
    bookmarkable: true,
    likeable: true,
    lazyLoad: true
  },
  pagination: {
    enabled: true,
    type: 'infinite',
    postsPerPage: 12
  },
  animation: {
    enabled: true,
    entryAnimation: 'scale',
    stagger: 50,
    hoverAnimation: true,
    imageAnimation: 'zoom',
    scrollAnimation: true,
    loadingAnimation: 'skeleton'
  },
  theme: 'auto'
});

// Example 7: Compact Grid
export const compactGrid = blogCardsComponent.template({
  posts: samplePosts,
  layout: {
    type: 'compact',
    columns: {
      mobile: 2,
      tablet: 3,
      desktop: 4
    },
    gap: 'sm',
    aspectRatio: 'square'
  },
  style: {
    variant: 'modern',
    imagePosition: 'top',
    imageSize: 'md',
    radius: 'md',
    shadow: 'sm',
    hoverEffect: 'scale'
  },
  display: {
    showTitle: true,
    titleLines: 2,
    showExcerpt: false,
    showAuthor: false,
    showDate: false,
    showCategories: true,
    showTags: false,
    showStats: false,
    showBadges: false
  },
  interaction: {
    clickable: true,
    showTooltip: true,
    tooltipContent: 'excerpt'
  },
  animation: {
    enabled: true,
    entryAnimation: 'fade',
    stagger: 30,
    hoverAnimation: true
  },
  theme: 'light'
});

// Example 8: Dark Theme with Glass Effect
export const darkGlassCards = blogCardsComponent.template({
  posts: samplePosts,
  title: '✨ Featured Articles',
  subtitle: 'Handpicked stories for you',
  layout: {
    type: 'grid',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg'
  },
  style: {
    variant: 'glass',
    imagePosition: 'background',
    imageSize: 'cover',
    radius: 'xl',
    shadow: 'xl',
    hoverEffect: 'glow',
    textAlign: 'center',
    gradientOverlay: true
  },
  display: {
    showTitle: true,
    titleLines: 2,
    showExcerpt: true,
    excerptLength: 100,
    showAuthor: true,
    authorDisplay: 'avatar',
    showDate: true,
    dateFormat: 'relative',
    showCategories: true,
    showBadges: true
  },
  interaction: {
    clickable: true,
    quickView: true,
    bookmarkable: true,
    shareable: true
  },
  filters: {
    enabled: true,
    position: 'left',
    categories: true,
    tags: true,
    dateRange: true,
    search: true
  },
  animation: {
    enabled: true,
    entryAnimation: 'flip',
    stagger: 100,
    hoverAnimation: true,
    imageAnimation: 'parallax'
  },
  theme: 'dark'
});

// AI Usage Examples
export const aiExamples = {
  'I need a blog grid layout': modernGridLayout,
  'Create magazine style blog': magazineLayout,
  'Build minimal blog list': minimalListLayout,
  'Make overlay blog cards': overlayCards,
  'Add timeline blog layout': timelineLayout,
  'Create masonry blog grid': masonryLayout,
  'Build compact blog grid': compactGrid,
  'Make dark glass blog cards': darkGlassCards
};