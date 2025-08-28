/**
 * @component Blog Post Cards
 * @description Professional blog post card layouts with multiple styles and features
 * @category content
 * @usage blog, articles, news, content, posts, publishing
 * @style modern, minimal, bordered, shadowed, filled, outlined, magazine, newspaper
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for interactions
 * @keywords blog-cards, article-cards, post-grid, content-cards, blog-layout
 * @difficulty intermediate
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { blogPostCardsTemplate } from './template';
import { BlogPostCardsProps } from './types';
import { blogPostCardsVariants } from './variants';

export const blogPostCardsComponent: NexiteComponent<BlogPostCardsProps> = {
  // Basic Information
  id: 'nx-content-blog-post-cards',
  label: 'Blog Post Cards',
  category: 'content',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
    <polyline points="14,2 14,8 20,8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10,9 9,9 8,9"/>
  </svg>`,
  description: 'Professional blog post cards with multiple layouts and styles',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive blog post cards component for displaying articles, blog posts, and news content. Features multiple layouts including grid, list, masonry, featured, timeline, magazine, minimal, and carousel. Supports advanced features like filtering, search, pagination, infinite scroll, author information, categories, tags, reading time, engagement stats, and various styling options. Perfect for blogs, news sites, content platforms, magazines, and publishing websites.',
    keywords: [
      // Primary keywords
      'blog-cards', 'article-cards', 'post-cards', 'content-cards', 'blog-grid',
      'article-grid', 'post-layout', 'blog-layout', 'content-layout', 'news-cards',
      
      // Layout variations
      'grid-layout', 'list-layout', 'masonry-layout', 'featured-layout', 'timeline-layout',
      'magazine-layout', 'minimal-layout', 'carousel-layout', 'card-grid', 'post-grid',
      
      // Content types
      'blog-posts', 'articles', 'news-articles', 'content-items', 'publications',
      'editorial-content', 'magazine-articles', 'newspaper-articles', 'journal-entries',
      
      // Features
      'post-filtering', 'article-search', 'content-filtering', 'blog-search', 'post-pagination',
      'infinite-scroll', 'load-more', 'content-pagination', 'article-sorting', 'post-sorting',
      
      // Metadata
      'author-info', 'publication-date', 'reading-time', 'post-categories', 'article-tags',
      'blog-tags', 'content-categories', 'post-metadata', 'article-metadata', 'author-avatar',
      
      // Engagement
      'post-views', 'article-likes', 'comment-count', 'social-engagement', 'post-stats',
      'reading-stats', 'engagement-metrics', 'article-engagement', 'post-interactions',
      
      // Visual elements
      'post-images', 'article-images', 'featured-images', 'blog-thumbnails', 'content-media',
      'image-cards', 'media-cards', 'visual-content', 'post-previews', 'article-previews',
      
      // Content display
      'post-excerpts', 'article-summaries', 'content-previews', 'blog-summaries',
      'post-descriptions', 'article-descriptions', 'content-snippets', 'read-more',
      
      // Publishing features
      'featured-posts', 'pinned-articles', 'highlighted-content', 'trending-posts',
      'popular-articles', 'recent-posts', 'latest-articles', 'top-content',
      
      // Organization
      'content-organization', 'blog-organization', 'article-organization', 'post-grouping',
      'content-grouping', 'category-filtering', 'tag-filtering', 'content-discovery',
      
      // Responsive design
      'responsive-cards', 'mobile-blog', 'tablet-layout', 'desktop-layout',
      'adaptive-cards', 'fluid-layout', 'responsive-grid', 'mobile-first',
      
      // Content management
      'cms-content', 'headless-cms', 'content-api', 'blog-api', 'article-api',
      'content-delivery', 'dynamic-content', 'static-content', 'content-rendering',
      
      // SEO and performance
      'seo-friendly', 'meta-data', 'structured-data', 'lazy-loading', 'performance-optimized',
      'fast-loading', 'optimized-images', 'content-performance', 'seo-cards',
      
      // User experience
      'content-discovery', 'reading-experience', 'user-engagement', 'content-navigation',
      'intuitive-layout', 'accessible-content', 'user-friendly', 'content-consumption'
    ],
    
    useCases: [
      'blog-homepage', 'news-website', 'magazine-site', 'content-platform', 'publishing-site',
      'article-listing', 'blog-archive', 'news-feed', 'content-hub', 'editorial-site',
      'personal-blog', 'company-blog', 'news-portal', 'online-magazine', 'content-aggregator'
    ],
    
    styles: [
      'modern', 'minimal', 'bordered', 'shadowed', 'filled',
      'outlined', 'magazine', 'newspaper'
    ],
    
    variants: [
      'grid', 'list', 'masonry', 'featured', 'timeline',
      'magazine', 'minimal', 'carousel'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [
      'nx-interactive-data-table',
      'nx-content-testimonials-carousel',
      'nx-sections-hero'
    ],
    
    intents: [
      'Add blog cards',
      'Create article grid',
      'Add post layout',
      'Create blog layout',
      'Add content cards',
      'Create news layout',
      'Add article cards',
      'Create magazine layout',
      'Add blog grid',
      'Create content grid',
      'Add post cards',
      'Create article layout',
      'Add blog section',
      'Create content section',
      'Add news cards'
    ],
    
    industries: [
      'publishing', 'media', 'news', 'blogging', 'content-marketing',
      'journalism', 'magazines', 'newspapers', 'digital-media', 'education'
    ]
  },

  // Template & Rendering
  template: blogPostCardsTemplate,
  
  // Default Props
  defaultProps: {
    posts: [
      {
        id: '1',
        title: 'Getting Started with Modern Web Development',
        excerpt: 'Learn the fundamentals of modern web development with the latest tools and best practices. This comprehensive guide covers everything from HTML5 and CSS3 to JavaScript frameworks.',
        publishedAt: '2024-01-15T10:00:00Z',
        author: {
          name: 'John Doe',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
          bio: 'Senior Web Developer at TechCorp'
        },
        category: {
          name: 'Development',
          slug: 'development',
          color: '#3B82F6'
        },
        tags: ['web-development', 'javascript', 'frontend'],
        readingTime: 8,
        image: {
          src: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop',
          alt: 'Web development workspace'
        },
        url: '/blog/getting-started-web-development',
        views: 1250,
        likes: 43,
        comments: 12
      },
      {
        id: '2',
        title: 'The Future of Artificial Intelligence in Business',
        excerpt: 'Explore how AI is transforming various industries and what it means for the future of business operations, customer service, and decision-making processes.',
        publishedAt: '2024-01-12T14:30:00Z',
        author: {
          name: 'Sarah Wilson',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1ad?w=32&h=32&fit=crop&crop=face',
          bio: 'AI Research Scientist'
        },
        category: {
          name: 'Technology',
          slug: 'technology',
          color: '#8B5CF6'
        },
        tags: ['artificial-intelligence', 'business', 'automation'],
        readingTime: 12,
        image: {
          src: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=600&h=400&fit=crop',
          alt: 'AI and robotics'
        },
        url: '/blog/ai-future-business',
        featured: true,
        views: 2180,
        likes: 67,
        comments: 24
      },
      {
        id: '3',
        title: 'Sustainable Design Practices for Modern Websites',
        excerpt: 'Discover eco-friendly web design principles that reduce carbon footprint while maintaining excellent user experience and performance.',
        publishedAt: '2024-01-10T09:15:00Z',
        author: {
          name: 'Michael Chen',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
          bio: 'UX Designer & Sustainability Advocate'
        },
        category: {
          name: 'Design',
          slug: 'design',
          color: '#10B981'
        },
        tags: ['design', 'sustainability', 'environment'],
        readingTime: 6,
        image: {
          src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop',
          alt: 'Green technology and nature'
        },
        url: '/blog/sustainable-design-practices',
        views: 890,
        likes: 32,
        comments: 8
      },
      {
        id: '4',
        title: 'Building Scalable APIs with Node.js and Express',
        excerpt: 'A comprehensive guide to creating robust, scalable REST APIs using Node.js, Express, and modern database solutions.',
        publishedAt: '2024-01-08T16:45:00Z',
        author: {
          name: 'Emily Rodriguez',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
          bio: 'Backend Engineer'
        },
        category: {
          name: 'Development',
          slug: 'development',
          color: '#3B82F6'
        },
        tags: ['nodejs', 'api', 'backend'],
        readingTime: 15,
        image: {
          src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
          alt: 'Server and database infrastructure'
        },
        url: '/blog/scalable-apis-nodejs',
        views: 1560,
        likes: 58,
        comments: 19
      },
      {
        id: '5',
        title: 'The Psychology of User Interface Design',
        excerpt: 'Understanding cognitive principles and psychological factors that influence how users interact with digital interfaces.',
        publishedAt: '2024-01-05T11:20:00Z',
        author: {
          name: 'David Park',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face',
          bio: 'UX Researcher'
        },
        category: {
          name: 'Design',
          slug: 'design',
          color: '#10B981'
        },
        tags: ['ux', 'psychology', 'interface'],
        readingTime: 10,
        image: {
          src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
          alt: 'User interface design process'
        },
        url: '/blog/psychology-ui-design',
        views: 1120,
        likes: 41,
        comments: 15
      },
      {
        id: '6',
        title: 'Cybersecurity Best Practices for Small Businesses',
        excerpt: 'Essential security measures and protocols that small businesses should implement to protect their digital assets and customer data.',
        publishedAt: '2024-01-03T13:10:00Z',
        author: {
          name: 'Lisa Thompson',
          avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=32&h=32&fit=crop&crop=face',
          bio: 'Cybersecurity Consultant'
        },
        category: {
          name: 'Security',
          slug: 'security',
          color: '#EF4444'
        },
        tags: ['cybersecurity', 'business', 'data-protection'],
        readingTime: 9,
        image: {
          src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop',
          alt: 'Cybersecurity and data protection'
        },
        url: '/blog/cybersecurity-small-business',
        views: 950,
        likes: 28,
        comments: 7
      }
    ],
    layout: 'grid',
    style: 'modern',
    size: 'md',
    title: 'Latest Blog Posts',
    subtitle: 'Our Blog',
    description: 'Stay updated with the latest insights, tutorials, and industry news from our expert team.',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    spacing: 'normal',
    showImages: true,
    imageAspectRatio: '16:9',
    showAuthor: true,
    showDate: true,
    dateFormat: 'relative',
    showCategory: true,
    showTags: true,
    showReadingTime: true,
    showExcerpt: true,
    excerptLength: 25,
    showEngagement: true,
    showViews: true,
    showComments: true,
    showLikes: true,
    enableFiltering: true,
    enableSearch: true,
    enablePagination: true,
    postsPerPage: 6,
    enableAnimations: true,
    animationType: 'fade',
    enableLazyLoading: true,
    readMoreText: 'Read More',
    searchPlaceholder: 'Search articles...',
    padding: 'lg',
    maxWidth: 'xl',
    filters: [
      {
        type: 'category',
        key: 'category',
        label: 'Category',
        options: [
          { value: 'development', label: 'Development', count: 2 },
          { value: 'design', label: 'Design', count: 2 },
          { value: 'technology', label: 'Technology', count: 1 },
          { value: 'security', label: 'Security', count: 1 }
        ]
      }
    ]
  },

  // Variants Configuration
  variants: blogPostCardsVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: true,
    animations: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: ['posts'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Featured Articles',
      subtitle: 'Tech Blog',
      description: 'Discover the latest trends and insights in technology, design, and development from our expert contributors.',
      posts: [
        {
          id: 'demo-1',
          title: 'The Evolution of Frontend Frameworks in 2024',
          excerpt: 'A comprehensive analysis of how modern frontend frameworks are evolving to meet the demands of contemporary web development, including performance optimizations, developer experience improvements, and emerging patterns.',
          publishedAt: '2024-01-16T08:00:00Z',
          author: {
            name: 'Alex Johnson',
            avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=32&h=32&fit=crop&crop=face',
            bio: 'Frontend Architect at TechFlow',
            url: '/authors/alex-johnson'
          },
          category: {
            name: 'Frontend',
            slug: 'frontend',
            color: '#06B6D4'
          },
          tags: ['react', 'vue', 'frameworks', '2024'],
          readingTime: 12,
          image: {
            src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
            alt: 'Modern web development setup with multiple monitors'
          },
          url: '/blog/frontend-frameworks-2024',
          featured: true,
          views: 3420,
          likes: 89,
          comments: 34
        },
        {
          id: 'demo-2',
          title: 'Mastering CSS Grid and Flexbox for Responsive Design',
          excerpt: 'Learn advanced techniques for creating flexible, responsive layouts using CSS Grid and Flexbox. Includes practical examples and best practices for modern web design.',
          publishedAt: '2024-01-14T15:30:00Z',
          author: {
            name: 'Maria Garcia',
            avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face',
            bio: 'CSS Specialist & Design Systems Expert'
          },
          category: {
            name: 'CSS',
            slug: 'css',
            color: '#8B5CF6'
          },
          tags: ['css', 'grid', 'flexbox', 'responsive'],
          readingTime: 8,
          image: {
            src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
            alt: 'CSS code on screen with responsive design examples'
          },
          url: '/blog/css-grid-flexbox-responsive',
          views: 2156,
          likes: 64,
          comments: 18
        },
        {
          id: 'demo-3',
          title: 'Building Performant Web Applications with Next.js 14',
          excerpt: 'Explore the latest features in Next.js 14 and learn how to build fast, SEO-friendly web applications with server-side rendering and static site generation.',
          publishedAt: '2024-01-12T10:15:00Z',
          author: {
            name: 'Kevin Liu',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
            bio: 'Full-Stack Developer'
          },
          category: {
            name: 'React',
            slug: 'react',
            color: '#F59E0B'
          },
          tags: ['nextjs', 'react', 'performance', 'ssr'],
          readingTime: 14,
          image: {
            src: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop',
            alt: 'Next.js development environment'
          },
          url: '/blog/nextjs-14-performance',
          views: 1890,
          likes: 52,
          comments: 22
        },
        {
          id: 'demo-4',
          title: 'Design Systems: Creating Consistency at Scale',
          excerpt: 'How to build and maintain design systems that scale across large organizations while maintaining consistency and improving development velocity.',
          publishedAt: '2024-01-10T14:45:00Z',
          author: {
            name: 'Sophie Chen',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1ad?w=32&h=32&fit=crop&crop=face',
            bio: 'Design Systems Lead'
          },
          category: {
            name: 'Design',
            slug: 'design',
            color: '#10B981'
          },
          tags: ['design-systems', 'ui', 'consistency', 'scale'],
          readingTime: 11,
          image: {
            src: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=600&fit=crop',
            alt: 'Design system components and guidelines'
          },
          url: '/blog/design-systems-scale',
          views: 1445,
          likes: 38,
          comments: 16
        }
      ],
      layout: 'featured',
      style: 'shadowed',
      size: 'lg',
      showFeatured: true,
      featuredLayout: 'large',
      enableFiltering: true,
      enableSearch: true,
      enableAnimations: true,
      animationType: 'slide',
      staggerAnimations: true,
      filters: [
        {
          type: 'category',
          key: 'category',
          label: 'Category',
          options: [
            { value: 'frontend', label: 'Frontend', count: 1 },
            { value: 'css', label: 'CSS', count: 1 },
            { value: 'react', label: 'React', count: 1 },
            { value: 'design', label: 'Design', count: 1 }
          ]
        }
      ],
      padding: 'xl',
      maxWidth: '2xl'
    },
    containerClasses: '',
    description: 'Professional blog post cards with multiple layouts, filtering, and interactive features'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['blog', 'content', 'articles', 'cards', 'grid', 'layout', 'responsive']
};

export default blogPostCardsComponent;

// Export types for external use
export type { 
  BlogPostCardsProps, 
  BlogPost,
  BlogLayout,
  BlogStyle,
  BlogSize,
  BlogFilter,
  BlogSort
} from './types';
export { blogPostCardsVariants } from './variants';
export { blogPostCardsTemplate } from './template';