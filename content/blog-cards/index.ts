/**
 * @component Blog/Article Cards
 * @description Advanced blog and article cards with multiple layouts and rich features
 * @category content
 * @usage blog, articles, posts, news, content-display, cards
 * @style classic, modern, minimal, overlay, glass, neumorphic, material
 * @responsive mobile-first design, adaptive layouts, masonry, timeline
 * @dependencies tailwindcss, lazy-loading, infinite-scroll, filters
 * @keywords blog, articles, posts, cards, news, content, magazine, timeline
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { blogCardsTemplate } from './template';
import { BlogCardsProps } from './types';
import { blogCardsVariants } from './variants';

export const blogCardsComponent: NexiteComponent<BlogCardsProps> = {
  // Basic Information
  id: 'nx-content-blog-cards',
  label: 'Blog/Article Cards',
  category: 'content',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    <line x1="12" y1="6" x2="16" y2="6"/>
    <line x1="12" y1="10" x2="16" y2="10"/>
  </svg>`,
  description: 'Blog and article cards with multiple layouts',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive blog/article cards component featuring multiple layout options (grid, list, masonry, magazine, timeline, compact), rich content display options (title, excerpt, author, date, reading time, categories, tags, stats), interactive features (bookmarking, sharing, liking, commenting), advanced filtering and sorting capabilities, pagination options (numbers, load more, infinite scroll), various card styles (classic, modern, minimal, overlay, glass, neumorphic, material), and extensive animation support. Perfect for blogs, news sites, content platforms, and magazines.',
    
    keywords: [
      // Primary keywords
      'blog', 'articles', 'posts', 'cards', 'news',
      'content', 'magazine', 'stories', 'updates', 'feed',
      
      // Layout keywords
      'grid', 'list', 'masonry', 'pinterest', 'magazine',
      'timeline', 'compact', 'featured', 'alternating',
      
      // Feature keywords
      'excerpt', 'author', 'date', 'reading-time', 'categories',
      'tags', 'views', 'likes', 'comments', 'shares',
      'bookmark', 'save', 'favorite', 'filter', 'sort',
      
      // Style keywords
      'modern', 'minimal', 'overlay', 'glassmorphism',
      'neumorphic', 'material', 'classic', 'clean',
      
      // Content type keywords
      'blog-posts', 'news-articles', 'tutorials', 'guides',
      'case-studies', 'stories', 'updates', 'announcements',
      
      // Industry keywords
      'publishing', 'media', 'journalism', 'blogging',
      'content-marketing', 'editorial', 'news-site'
    ],
    
    useCases: [
      'blog', 'news', 'articles', 'posts', 'content',
      'magazine', 'journal', 'publication', 'feed',
      'updates', 'announcements', 'tutorials', 'guides'
    ],
    
    styles: [
      'classic', 'modern', 'minimal', 'overlay', 'glass',
      'neumorphic', 'material', 'clean', 'magazine', 'editorial'
    ],
    
    variants: [
      'grid', 'list', 'masonry', 'magazine', 'timeline',
      'compact', 'featured', 'overlay', 'minimal', 'detailed'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'I need blog cards',
      'Create article cards',
      'Build blog grid',
      'Make news cards',
      'Add content cards',
      'Create post grid',
      'Build article list',
      'Make magazine layout',
      'Add masonry blog',
      'Create timeline posts',
      'Build pinterest grid',
      'Make blog feed',
      'Add news feed',
      'Create content grid',
      'Build article gallery'
    ],
    
    industries: [
      'media', 'publishing', 'journalism', 'blogging',
      'news', 'magazine', 'education', 'marketing',
      'technology', 'entertainment', 'lifestyle', 'business'
    ]
  },

  // Template & Rendering
  template: blogCardsTemplate,
  
  // Default Props
  defaultProps: {
    posts: [
      {
        id: '1',
        title: 'Getting Started with Web Development',
        excerpt: 'Learn the fundamentals of web development and start building amazing websites.',
        image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
        url: '/blog/getting-started',
        author: {
          name: 'John Doe',
          avatar: 'https://i.pravatar.cc/150?img=1'
        },
        date: new Date(),
        readingTime: '5 min read',
        categories: ['Development'],
        tags: ['web', 'html', 'css', 'javascript'],
        views: 1250,
        likes: 42,
        comments: 8,
        format: 'standard'
      },
      {
        id: '2',
        title: 'Modern CSS Techniques You Should Know',
        excerpt: 'Explore the latest CSS features and techniques to create stunning layouts.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
        url: '/blog/modern-css',
        author: {
          name: 'Jane Smith',
          avatar: 'https://i.pravatar.cc/150?img=5'
        },
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        readingTime: '8 min read',
        categories: ['Design', 'CSS'],
        tags: ['css', 'flexbox', 'grid', 'animations'],
        views: 2840,
        likes: 156,
        comments: 23,
        featured: true,
        format: 'standard'
      },
      {
        id: '3',
        title: 'JavaScript Best Practices in 2024',
        excerpt: 'Write cleaner, more maintainable JavaScript code with these best practices.',
        image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800',
        url: '/blog/js-best-practices',
        author: {
          name: 'Mike Johnson',
          avatar: 'https://i.pravatar.cc/150?img=3'
        },
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        readingTime: '10 min read',
        categories: ['Development', 'JavaScript'],
        tags: ['javascript', 'es6', 'async', 'modules'],
        views: 4520,
        likes: 234,
        comments: 45,
        format: 'standard'
      }
    ],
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
      imageSize: 'md',
      radius: 'lg',
      shadow: 'md',
      hoverEffect: 'lift',
      textAlign: 'left'
    },
    display: {
      showTitle: true,
      titleLines: 2,
      showExcerpt: true,
      excerptLength: 120,
      showAuthor: true,
      authorDisplay: 'name',
      showDate: true,
      dateFormat: 'relative',
      showReadingTime: true,
      showCategories: true,
      showTags: false,
      showStats: false,
      showBadges: false
    },
    interaction: {
      clickable: true,
      openInNewTab: false,
      lazyLoad: true
    },
    animation: {
      enabled: true,
      entryAnimation: 'fade',
      stagger: 100,
      hoverAnimation: true,
      loadingAnimation: 'skeleton'
    },
    theme: 'light'
  },

  // Variants Configuration
  variants: blogCardsVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    filters: true,
    pagination: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss'],
  responsive: true,
  requiredProps: ['posts'],

  // Preview Configuration
  preview: {
    demoProps: {
      posts: [
        {
          id: '1',
          title: '🚀 Building Scalable Web Applications with Modern Architecture',
          excerpt: 'Dive deep into microservices, containerization, and cloud-native development. Learn how to build applications that scale effortlessly with growing demand.',
          image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
          url: '/blog/scalable-architecture',
          author: {
            name: 'Sarah Chen',
            avatar: 'https://i.pravatar.cc/150?img=1',
            bio: 'Senior Cloud Architect'
          },
          date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
          readingTime: '12 min read',
          categories: ['Architecture', 'Cloud'],
          tags: ['microservices', 'kubernetes', 'docker', 'aws', 'scalability'],
          featured: true,
          views: 24580,
          likes: 892,
          comments: 147,
          shares: 423,
          format: 'standard'
        },
        {
          id: '2',
          title: '✨ The Art of User Experience: Designing for Delight',
          excerpt: 'Explore the principles of exceptional UX design and learn how to create interfaces that users love. From user research to prototyping.',
          image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
          url: '/blog/ux-design-principles',
          author: {
            name: 'Emma Wilson',
            avatar: 'https://i.pravatar.cc/150?img=9',
            bio: 'UX Design Lead'
          },
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
          readingTime: '8 min read',
          categories: ['Design', 'UX'],
          tags: ['user-experience', 'design-thinking', 'prototyping', 'figma'],
          views: 18420,
          likes: 654,
          comments: 89,
          shares: 267,
          format: 'video',
          videoUrl: 'https://youtube.com/watch?v=example'
        },
        {
          id: '3',
          title: '🤖 AI-Powered Development: The Future is Here',
          excerpt: 'How artificial intelligence is revolutionizing software development. From code generation to automated testing and deployment.',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
          url: '/blog/ai-development',
          author: {
            name: 'Dr. Michael Roberts',
            avatar: 'https://i.pravatar.cc/150?img=3',
            bio: 'AI Research Director'
          },
          date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          readingTime: '15 min read',
          categories: ['AI', 'Technology'],
          tags: ['artificial-intelligence', 'machine-learning', 'copilot', 'automation'],
          sponsored: true,
          views: 35670,
          likes: 1243,
          comments: 234,
          shares: 789,
          format: 'standard'
        },
        {
          id: '4',
          title: '🎨 CSS Grid Mastery: Complex Layouts Made Simple',
          excerpt: 'Master CSS Grid with real-world examples and create responsive layouts that adapt beautifully to any screen size.',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
          url: '/blog/css-grid-mastery',
          author: {
            name: 'Lisa Anderson',
            avatar: 'https://i.pravatar.cc/150?img=11',
            bio: 'Frontend Specialist'
          },
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          readingTime: '10 min read',
          categories: ['CSS', 'Web Design'],
          tags: ['css-grid', 'flexbox', 'responsive', 'layout'],
          views: 12890,
          likes: 432,
          comments: 67,
          shares: 189,
          format: 'gallery',
          gallery: [
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
            'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800'
          ]
        },
        {
          id: '5',
          title: '⚡ Performance Optimization: Making Your Apps Lightning Fast',
          excerpt: 'Learn advanced techniques to optimize web application performance, from code splitting to lazy loading and caching strategies.',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
          url: '/blog/performance-optimization',
          author: {
            name: 'David Kim',
            avatar: 'https://i.pravatar.cc/150?img=7',
            bio: 'Performance Engineer'
          },
          date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
          readingTime: '14 min read',
          categories: ['Development', 'Performance'],
          tags: ['optimization', 'speed', 'lighthouse', 'web-vitals'],
          views: 9870,
          likes: 324,
          comments: 45,
          shares: 123,
          format: 'standard'
        },
        {
          id: '6',
          title: '🔒 Security Best Practices for Modern Web Applications',
          excerpt: 'Protect your applications from common vulnerabilities. A comprehensive guide to web security in 2024.',
          image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800',
          url: '/blog/security-best-practices',
          author: {
            name: 'Alex Thompson',
            avatar: 'https://i.pravatar.cc/150?img=5',
            bio: 'Security Expert'
          },
          date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
          readingTime: '20 min read',
          categories: ['Security', 'Development'],
          tags: ['security', 'owasp', 'authentication', 'encryption'],
          views: 15230,
          likes: 567,
          comments: 98,
          shares: 345,
          format: 'standard'
        }
      ],
      title: '📚 Latest Articles & Insights',
      subtitle: 'Stay updated with the latest in tech',
      description: 'Curated content from industry experts and thought leaders',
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
        excerptLength: 150,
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
        showBadges: true,
        showFormatIcon: true
      },
      interaction: {
        clickable: true,
        openInNewTab: false,
        quickView: true,
        bookmarkable: true,
        shareable: true,
        sharePlatforms: ['twitter', 'facebook', 'linkedin', 'copy'],
        likeable: true,
        lazyLoad: true
      },
      filters: {
        enabled: true,
        position: 'top',
        categories: true,
        tags: true,
        sortOptions: ['date', 'views', 'likes', 'comments'],
        defaultSort: 'date',
        sortOrder: 'desc',
        search: true,
        searchPlaceholder: 'Search articles...'
      },
      pagination: {
        enabled: true,
        type: 'loadmore',
        postsPerPage: 9,
        alignment: 'center'
      },
      animation: {
        enabled: true,
        entryAnimation: 'slide',
        stagger: 100,
        hoverAnimation: true,
        imageAnimation: 'zoom',
        scrollAnimation: true,
        loadingAnimation: 'skeleton'
      },
      theme: 'light'
    },
    containerClasses: 'min-h-screen bg-gray-50',
    description: 'Advanced blog cards with filtering, pagination, and rich interactions'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['blog', 'articles', 'posts', 'cards', 'news', 'content', 'magazine']
};

export default blogCardsComponent;

// Export types for external use
export type { 
  BlogCardsProps, 
  BlogPost,
  CardLayout,
  CardStyle,
  ContentDisplay,
  CardInteraction,
  FilterConfig,
  PaginationConfig,
  BlogAnimation
} from './types';
export { blogCardsVariants } from './variants';
export { blogCardsTemplate } from './template';