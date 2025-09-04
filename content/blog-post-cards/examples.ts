/**
 * @fileoverview Blog Post Cards example configurations
 * Ready-to-use blog post card examples for different use cases
 */

import { BlogPostCardsProps } from './types';

/**
 * Tech blog with modern grid layout
 */
export const techBlogExample: BlogPostCardsProps = {
  title: 'Latest Tech Insights',
  subtitle: 'Tech Blog',
  description: 'Stay ahead of the curve with our latest articles on web development, AI, and emerging technologies.',
  posts: [
    {
      id: 'tech-1',
      title: 'The Rise of Edge Computing: Transforming Data Processing',
      excerpt: 'Explore how edge computing is revolutionizing data processing by bringing computation closer to data sources, reducing latency and improving performance for real-time applications.',
      publishedAt: '2024-01-16T09:00:00Z',
      author: {
        name: 'Dr. Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1ad?w=40&h=40&fit=crop&crop=face',
        bio: 'Cloud Architecture Specialist',
        url: '/authors/sarah-chen'
      },
      category: {
        name: 'Cloud Computing',
        slug: 'cloud-computing',
        color: '#3B82F6'
      },
      tags: ['edge-computing', 'cloud', 'performance', 'infrastructure'],
      readingTime: 12,
      image: {
        src: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
        alt: 'Data center servers and cloud infrastructure'
      },
      url: '/blog/edge-computing-data-processing',
      views: 2840,
      likes: 76,
      comments: 28,
      featured: true
    },
    {
      id: 'tech-2',
      title: 'Machine Learning in JavaScript: TensorFlow.js Deep Dive',
      excerpt: 'Learn how to implement machine learning models directly in the browser using TensorFlow.js. Complete with practical examples and performance optimization tips.',
      publishedAt: '2024-01-14T14:30:00Z',
      author: {
        name: 'Marcus Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        bio: 'ML Engineer & JavaScript Expert'
      },
      category: {
        name: 'Machine Learning',
        slug: 'machine-learning',
        color: '#8B5CF6'
      },
      tags: ['tensorflow', 'javascript', 'ml', 'browser'],
      readingTime: 15,
      image: {
        src: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=600&fit=crop',
        alt: 'Machine learning algorithms visualization'
      },
      url: '/blog/tensorflow-js-deep-dive',
      views: 1920,
      likes: 58,
      comments: 19
    },
    {
      id: 'tech-3',
      title: 'Microservices Architecture: Best Practices for 2024',
      excerpt: 'A comprehensive guide to designing and implementing microservices architecture with modern tools, patterns, and deployment strategies.',
      publishedAt: '2024-01-12T11:15:00Z',
      author: {
        name: 'Jennifer Kim',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
        bio: 'Senior Software Architect'
      },
      category: {
        name: 'Architecture',
        slug: 'architecture',
        color: '#10B981'
      },
      tags: ['microservices', 'architecture', 'scalability', 'devops'],
      readingTime: 18,
      image: {
        src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
        alt: 'Microservices architecture diagram'
      },
      url: '/blog/microservices-best-practices-2024',
      views: 3150,
      likes: 89,
      comments: 34
    },
    {
      id: 'tech-4',
      title: 'Web Performance Optimization: Core Web Vitals Guide',
      excerpt: 'Master the art of web performance optimization with detailed strategies for improving Core Web Vitals and delivering exceptional user experiences.',
      publishedAt: '2024-01-10T16:45:00Z',
      author: {
        name: 'Alex Thompson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        bio: 'Performance Engineer'
      },
      category: {
        name: 'Performance',
        slug: 'performance',
        color: '#F59E0B'
      },
      tags: ['performance', 'core-web-vitals', 'optimization', 'user-experience'],
      readingTime: 10,
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
        alt: 'Website performance analytics dashboard'
      },
      url: '/blog/web-performance-core-vitals',
      views: 2460,
      likes: 67,
      comments: 22
    }
  ],
  layout: 'grid',
  style: 'modern',
  size: 'md',
  columns: { mobile: 1, tablet: 2, desktop: 3 },
  showFeatured: true,
  featuredLayout: 'large',
  enableFiltering: true,
  enableSearch: true,
  enableAnimations: true,
  animationType: 'fade',
  filters: [
    {
      type: 'category',
      key: 'category',
      label: 'Technology Area',
      options: [
        { value: 'cloud-computing', label: 'Cloud Computing', count: 1 },
        { value: 'machine-learning', label: 'Machine Learning', count: 1 },
        { value: 'architecture', label: 'Architecture', count: 1 },
        { value: 'performance', label: 'Performance', count: 1 }
      ]
    }
  ],
  maxWidth: 'xl'
};

/**
 * News website with list layout
 */
export const newsWebsiteExample: BlogPostCardsProps = {
  title: 'Breaking News',
  subtitle: 'Daily News',
  description: 'Stay informed with the latest news and current events from around the world.',
  posts: [
    {
      id: 'news-1',
      title: 'Global Climate Summit Reaches Historic Agreement on Renewable Energy',
      excerpt: 'World leaders at the annual climate summit have reached a groundbreaking agreement to accelerate the transition to renewable energy sources, setting ambitious targets for carbon neutrality by 2035.',
      publishedAt: '2024-01-16T06:00:00Z',
      author: {
        name: 'Emily Watson',
        avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=40&h=40&fit=crop&crop=face',
        bio: 'Environmental Correspondent'
      },
      category: {
        name: 'Environment',
        slug: 'environment',
        color: '#10B981'
      },
      tags: ['climate', 'renewable-energy', 'global-summit', 'politics'],
      readingTime: 6,
      image: {
        src: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop',
        alt: 'Solar panels and wind turbines in renewable energy farm'
      },
      url: '/news/climate-summit-renewable-energy-agreement',
      views: 4520,
      likes: 156,
      comments: 78
    },
    {
      id: 'news-2',
      title: 'Tech Industry Sees Major Breakthrough in Quantum Computing',
      excerpt: 'A consortium of leading technology companies has announced a significant advancement in quantum computing, bringing practical quantum applications closer to reality.',
      publishedAt: '2024-01-15T18:30:00Z',
      author: {
        name: 'David Park',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
        bio: 'Technology Reporter'
      },
      category: {
        name: 'Technology',
        slug: 'technology',
        color: '#3B82F6'
      },
      tags: ['quantum-computing', 'technology', 'innovation', 'breakthrough'],
      readingTime: 8,
      image: {
        src: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop',
        alt: 'Quantum computer in laboratory setting'
      },
      url: '/news/quantum-computing-breakthrough',
      views: 3890,
      likes: 124,
      comments: 52
    },
    {
      id: 'news-3',
      title: 'Economic Markets Show Strong Recovery Following Policy Changes',
      excerpt: 'Financial markets have responded positively to recent policy adjustments, with major indices showing significant gains across multiple sectors.',
      publishedAt: '2024-01-15T14:15:00Z',
      author: {
        name: 'Michael Johnson',
        avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=40&h=40&fit=crop&crop=face',
        bio: 'Financial Markets Analyst'
      },
      category: {
        name: 'Economy',
        slug: 'economy',
        color: '#F59E0B'
      },
      tags: ['economy', 'markets', 'policy', 'recovery'],
      readingTime: 5,
      image: {
        src: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop',
        alt: 'Stock market charts showing upward trends'
      },
      url: '/news/economic-markets-recovery',
      views: 2750,
      likes: 89,
      comments: 31
    }
  ],
  layout: 'list',
  style: 'newspaper',
  size: 'lg',
  dateFormat: 'absolute',
  showEngagement: true,
  enableSearch: true,
  searchPlaceholder: 'Search news articles...',
  maxWidth: 'lg'
};

/**
 * Magazine-style featured layout
 */
export const magazineExample: BlogPostCardsProps = {
  title: 'Featured Stories',
  subtitle: 'Digital Magazine',
  description: 'Curated stories and insights from our editorial team, covering culture, lifestyle, and innovation.',
  posts: [
    {
      id: 'mag-1',
      title: 'The Art of Minimalism in Digital Design',
      excerpt: 'Exploring how less can be more in the digital world. From user interfaces to brand identities, minimalism continues to shape our visual landscape.',
      publishedAt: '2024-01-15T12:00:00Z',
      author: {
        name: 'Isabella Martinez',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop&crop=face',
        bio: 'Creative Director'
      },
      category: {
        name: 'Design',
        slug: 'design',
        color: '#8B5CF6'
      },
      tags: ['minimalism', 'design', 'digital', 'aesthetics'],
      readingTime: 12,
      image: {
        src: 'https://images.unsplash.com/photo-1586953135524-6e3dbb760985?w=800&h=600&fit=crop',
        alt: 'Minimalist workspace with clean design elements'
      },
      url: '/magazine/minimalism-digital-design',
      featured: true,
      views: 1850,
      likes: 92,
      comments: 24
    },
    {
      id: 'mag-2',
      title: 'Sustainable Fashion: The Future of Style',
      excerpt: 'How the fashion industry is embracing sustainability without compromising on style or innovation.',
      publishedAt: '2024-01-13T15:30:00Z',
      author: {
        name: 'Sophie Anderson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1ad?w=40&h=40&fit=crop&crop=face',
        bio: 'Fashion & Sustainability Writer'
      },
      category: {
        name: 'Lifestyle',
        slug: 'lifestyle',
        color: '#10B981'
      },
      tags: ['fashion', 'sustainability', 'lifestyle', 'innovation'],
      readingTime: 9,
      image: {
        src: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=600&fit=crop',
        alt: 'Sustainable fashion and eco-friendly clothing'
      },
      url: '/magazine/sustainable-fashion-future',
      views: 1420,
      likes: 68,
      comments: 15
    },
    {
      id: 'mag-3',
      title: 'The Renaissance of Analog in a Digital World',
      excerpt: 'Why vinyl records, film photography, and handwritten notes are making a comeback in our hyper-digital age.',
      publishedAt: '2024-01-11T10:45:00Z',
      author: {
        name: 'Thomas Wright',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        bio: 'Culture Critic'
      },
      category: {
        name: 'Culture',
        slug: 'culture',
        color: '#EF4444'
      },
      tags: ['analog', 'culture', 'nostalgia', 'digital'],
      readingTime: 14,
      image: {
        src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
        alt: 'Vintage vinyl records and analog equipment'
      },
      url: '/magazine/analog-renaissance-digital-world',
      views: 980,
      likes: 45,
      comments: 12
    }
  ],
  layout: 'featured',
  style: 'magazine',
  size: 'lg',
  featuredLayout: 'wide',
  showTags: true,
  enableAnimations: true,
  animationType: 'slide',
  maxWidth: '2xl'
};

/**
 * Minimalist blog with clean layout
 */
export const minimalistBlogExample: BlogPostCardsProps = {
  title: 'Thoughts & Reflections',
  posts: [
    {
      id: 'min-1',
      title: 'On the Nature of Creativity',
      excerpt: 'What drives human creativity and how we can nurture it in ourselves and others.',
      publishedAt: '2024-01-14T09:00:00Z',
      author: {
        name: 'Maria Chen',
        bio: 'Writer & Philosopher'
      },
      readingTime: 7,
      url: '/thoughts/nature-of-creativity'
    },
    {
      id: 'min-2',
      title: 'Finding Balance in a Connected World',
      excerpt: 'Navigating the challenges of constant connectivity while maintaining personal well-being.',
      publishedAt: '2024-01-12T14:20:00Z',
      author: {
        name: 'James Wilson',
        bio: 'Digital Wellness Advocate'
      },
      readingTime: 5,
      url: '/thoughts/finding-balance-connected-world'
    },
    {
      id: 'min-3',
      title: 'The Power of Small Moments',
      excerpt: 'How paying attention to everyday experiences can transform our perspective on life.',
      publishedAt: '2024-01-10T11:30:00Z',
      author: {
        name: 'Elena Rodriguez',
        bio: 'Mindfulness Teacher'
      },
      readingTime: 6,
      url: '/thoughts/power-of-small-moments'
    }
  ],
  layout: 'minimal',
  style: 'minimal',
  size: 'md',
  showImages: false,
  showCategory: false,
  showEngagement: false,
  enableSearch: false,
  enableFiltering: false,
  maxWidth: 'md'
};

/**
 * Company blog with professional styling
 */
export const companyBlogExample: BlogPostCardsProps = {
  title: 'Company Updates & Insights',
  subtitle: 'TechCorp Blog',
  description: 'Stay updated with our latest product announcements, industry insights, and company news.',
  posts: [
    {
      id: 'company-1',
      title: 'Announcing Our Series B Funding Round',
      excerpt: 'We are excited to announce the successful completion of our Series B funding round, enabling us to accelerate product development and expand our global reach.',
      publishedAt: '2024-01-16T10:00:00Z',
      author: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1ad?w=40&h=40&fit=crop&crop=face',
        bio: 'CEO & Founder'
      },
      category: {
        name: 'Company News',
        slug: 'company-news',
        color: '#3B82F6'
      },
      tags: ['funding', 'announcement', 'growth', 'expansion'],
      readingTime: 4,
      image: {
        src: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop',
        alt: 'Business team celebrating funding announcement'
      },
      url: '/blog/series-b-funding-announcement',
      views: 2340,
      likes: 89,
      comments: 56
    },
    {
      id: 'company-2',
      title: 'Building a Remote-First Culture: Lessons Learned',
      excerpt: 'Our journey to becoming a fully remote company and the strategies we implemented to maintain productivity and team cohesion.',
      publishedAt: '2024-01-14T13:15:00Z',
      author: {
        name: 'Michael Davis',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        bio: 'Head of People Operations'
      },
      category: {
        name: 'Culture',
        slug: 'culture',
        color: '#10B981'
      },
      tags: ['remote-work', 'culture', 'productivity', 'team'],
      readingTime: 8,
      image: {
        src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
        alt: 'Remote team collaboration via video conference'
      },
      url: '/blog/remote-first-culture-lessons',
      views: 1890,
      likes: 67,
      comments: 34
    },
    {
      id: 'company-3',
      title: 'Product Roadmap 2024: What\'s Coming Next',
      excerpt: 'A preview of the exciting features and improvements we have planned for the upcoming year.',
      publishedAt: '2024-01-12T16:30:00Z',
      author: {
        name: 'Lisa Wong',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
        bio: 'Product Manager'
      },
      category: {
        name: 'Product',
        slug: 'product',
        color: '#8B5CF6'
      },
      tags: ['roadmap', 'features', 'product', '2024'],
      readingTime: 6,
      image: {
        src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
        alt: 'Product roadmap planning session'
      },
      url: '/blog/product-roadmap-2024',
      views: 1560,
      likes: 45,
      comments: 28
    }
  ],
  layout: 'grid',
  style: 'bordered',
  size: 'md',
  columns: { mobile: 1, tablet: 2, desktop: 3 },
  showAuthor: true,
  showDate: true,
  showCategory: true,
  showEngagement: true,
  enableFiltering: true,
  filters: [
    {
      type: 'category',
      key: 'category',
      label: 'Topic',
      options: [
        { value: 'company-news', label: 'Company News', count: 1 },
        { value: 'culture', label: 'Culture', count: 1 },
        { value: 'product', label: 'Product', count: 1 }
      ]
    }
  ],
  maxWidth: 'lg'
};

/**
 * Personal blog with intimate styling
 */
export const personalBlogExample: BlogPostCardsProps = {
  title: 'Personal Reflections',
  description: 'A space for sharing thoughts, experiences, and discoveries along the journey.',
  posts: [
    {
      id: 'personal-1',
      title: 'Learning to Code at 40: A Personal Journey',
      excerpt: 'My experience transitioning from marketing to software development, the challenges faced, and lessons learned along the way.',
      publishedAt: '2024-01-15T08:30:00Z',
      author: {
        name: 'John Martinez',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        bio: 'Aspiring Developer'
      },
      tags: ['career-change', 'coding', 'learning', 'personal-growth'],
      readingTime: 11,
      image: {
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
        alt: 'Person learning to code on laptop'
      },
      url: '/blog/learning-code-at-40',
      views: 850,
      likes: 32,
      comments: 18
    },
    {
      id: 'personal-2',
      title: 'Rediscovering Photography During Lockdown',
      excerpt: 'How the pandemic led me to pick up my camera again and see the world through a different lens.',
      publishedAt: '2024-01-13T14:45:00Z',
      author: {
        name: 'John Martinez',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        bio: 'Aspiring Developer'
      },
      tags: ['photography', 'hobby', 'creativity', 'pandemic'],
      readingTime: 7,
      image: {
        src: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&h=600&fit=crop',
        alt: 'Vintage camera and photography equipment'
      },
      url: '/blog/rediscovering-photography-lockdown',
      views: 620,
      likes: 28,
      comments: 12
    }
  ],
  layout: 'list',
  style: 'filled',
  size: 'md',
  showCategory: false,
  showEngagement: false,
  enableSearch: false,
  enableFiltering: false,
  maxWidth: 'md'
};

/**
 * All examples export
 */
export const blogPostCardsExamples = {
  techBlog: techBlogExample,
  newsWebsite: newsWebsiteExample,
  magazine: magazineExample,
  minimalistBlog: minimalistBlogExample,
  companyBlog: companyBlogExample,
  personalBlog: personalBlogExample
};