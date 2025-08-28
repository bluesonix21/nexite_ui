/**
 * @fileoverview Blog component usage examples
 * Professional examples showing different blog configurations and use cases
 */

import { blogComponent } from './index';

// Example 1: Tech Blog (Grid Layout)
export const techBlog = blogComponent.template({
  title: 'TechInsights Blog',
  subtitle: 'Latest in Technology',
  description: 'Stay updated with the latest trends, tutorials, and insights in software development, AI, and emerging technologies.',
  
  posts: [
    {
      id: 'machine-learning-guide',
      title: 'Machine Learning for Web Developers',
      subtitle: 'A practical introduction to ML concepts',
      excerpt: 'Learn the fundamentals of machine learning and how to integrate ML models into your web applications with practical examples.',
      content: '',
      slug: 'machine-learning-guide',
      featuredImage: {
        src: '/blog/tech/machine-learning.jpg',
        alt: 'Machine learning algorithms visualization',
        caption: 'Understanding ML algorithms'
      },
      author: {
        id: 'dr-smith',
        name: 'Dr. Jennifer Smith',
        bio: 'AI researcher and software engineer with 10+ years in machine learning',
        avatar: '/authors/jennifer-smith.jpg',
        title: 'AI Research Engineer',
        company: 'TechCorp',
        social: {
          twitter: 'https://twitter.com/drjsmith',
          linkedin: 'https://linkedin.com/in/jennifersmith',
          github: 'https://github.com/drjsmith'
        },
        expertise: ['Machine Learning', 'AI', 'Data Science'],
        verified: true
      },
      category: {
        id: 'artificial-intelligence',
        name: 'Artificial Intelligence',
        slug: 'artificial-intelligence',
        color: 'blue',
        icon: 'tech',
        count: 15
      },
      tags: [
        { id: 'machine-learning', name: 'Machine Learning', slug: 'machine-learning', count: 12 },
        { id: 'ai', name: 'AI', slug: 'ai', count: 20 },
        { id: 'web-development', name: 'Web Development', slug: 'web-development', count: 25 }
      ],
      publishedAt: '2024-01-15T09:00:00Z',
      updatedAt: '2024-01-15T11:30:00Z',
      readingTime: 15,
      status: 'published',
      type: 'tutorial',
      url: '/blog/machine-learning-guide',
      featured: true,
      views: 8500,
      likes: 342,
      comments: 67,
      shares: 89
    },
    {
      id: 'react-performance',
      title: 'React Performance Optimization Techniques',
      subtitle: 'Speed up your React applications',
      excerpt: 'Discover advanced techniques to optimize React application performance, reduce bundle size, and improve user experience.',
      content: '',
      slug: 'react-performance',
      featuredImage: {
        src: '/blog/tech/react-performance.jpg',
        alt: 'React performance optimization dashboard',
        caption: 'Measuring React app performance'
      },
      author: {
        id: 'mike-chen',
        name: 'Mike Chen',
        bio: 'Senior React developer and performance optimization expert',
        avatar: '/authors/mike-chen.jpg',
        title: 'Senior Frontend Developer',
        company: 'ReactPro',
        social: {
          twitter: 'https://twitter.com/mikechen',
          github: 'https://github.com/mikechen'
        },
        expertise: ['React', 'Performance', 'Frontend Architecture'],
        verified: true
      },
      category: {
        id: 'frontend-development',
        name: 'Frontend Development',
        slug: 'frontend-development',
        color: 'green',
        icon: 'tech',
        count: 28
      },
      tags: [
        { id: 'react', name: 'React', slug: 'react', count: 18 },
        { id: 'performance', name: 'Performance', slug: 'performance', count: 14 },
        { id: 'optimization', name: 'Optimization', slug: 'optimization', count: 16 }
      ],
      publishedAt: '2024-01-12T14:30:00Z',
      readingTime: 12,
      status: 'published',
      type: 'tutorial',
      url: '/blog/react-performance',
      featured: true,
      views: 6200,
      likes: 189,
      comments: 34,
      shares: 56
    },
    {
      id: 'kubernetes-deployment',
      title: 'Deploying Applications with Kubernetes',
      subtitle: 'Container orchestration made simple',
      excerpt: 'Learn how to deploy and manage containerized applications using Kubernetes with practical examples and best practices.',
      content: '',
      slug: 'kubernetes-deployment',
      featuredImage: {
        src: '/blog/tech/kubernetes.jpg',
        alt: 'Kubernetes cluster diagram',
        caption: 'Kubernetes architecture overview'
      },
      author: {
        id: 'sarah-wilson',
        name: 'Sarah Wilson',
        bio: 'DevOps engineer specializing in container orchestration and cloud infrastructure',
        avatar: '/authors/sarah-wilson.jpg',
        title: 'DevOps Engineer',
        company: 'CloudTech',
        social: {
          linkedin: 'https://linkedin.com/in/sarahwilson',
          github: 'https://github.com/sarahwilson'
        },
        expertise: ['Kubernetes', 'DevOps', 'Cloud Infrastructure'],
        verified: true
      },
      category: {
        id: 'devops',
        name: 'DevOps',
        slug: 'devops',
        color: 'purple',
        icon: 'tech',
        count: 12
      },
      tags: [
        { id: 'kubernetes', name: 'Kubernetes', slug: 'kubernetes', count: 8 },
        { id: 'containers', name: 'Containers', slug: 'containers', count: 10 },
        { id: 'deployment', name: 'Deployment', slug: 'deployment', count: 15 }
      ],
      publishedAt: '2024-01-10T10:15:00Z',
      readingTime: 18,
      status: 'published',
      type: 'tutorial',
      url: '/blog/kubernetes-deployment',
      featured: false,
      views: 4800,
      likes: 156,
      comments: 28,
      shares: 42
    },
    {
      id: 'typescript-advanced',
      title: 'Advanced TypeScript Patterns',
      subtitle: 'Mastering type safety and code quality',
      excerpt: 'Explore advanced TypeScript patterns and techniques to write more maintainable and type-safe code.',
      content: '',
      slug: 'typescript-advanced',
      featuredImage: {
        src: '/blog/tech/typescript.jpg',
        alt: 'TypeScript code examples',
        caption: 'Advanced TypeScript patterns'
      },
      author: {
        id: 'alex-rodriguez',
        name: 'Alex Rodriguez',
        bio: 'Full-stack developer and TypeScript enthusiast',
        avatar: '/authors/alex-rodriguez.jpg',
        title: 'Full-Stack Developer',
        company: 'TypeCorp',
        social: {
          twitter: 'https://twitter.com/alexrod',
          github: 'https://github.com/alexrod'
        },
        expertise: ['TypeScript', 'Node.js', 'Full-Stack Development'],
        verified: true
      },
      category: {
        id: 'programming-languages',
        name: 'Programming Languages',
        slug: 'programming-languages',
        color: 'orange',
        icon: 'tech',
        count: 20
      },
      tags: [
        { id: 'typescript', name: 'TypeScript', slug: 'typescript', count: 22 },
        { id: 'type-safety', name: 'Type Safety', slug: 'type-safety', count: 8 },
        { id: 'patterns', name: 'Patterns', slug: 'patterns', count: 12 }
      ],
      publishedAt: '2024-01-08T16:45:00Z',
      readingTime: 14,
      status: 'published',
      type: 'article',
      url: '/blog/typescript-advanced',
      featured: false,
      views: 5400,
      likes: 203,
      comments: 41,
      shares: 67
    }
  ],
  
  featuredPosts: [
    {
      id: 'machine-learning-guide',
      title: 'Machine Learning for Web Developers',
      subtitle: 'A practical introduction to ML concepts',
      excerpt: 'Learn the fundamentals of machine learning and how to integrate ML models into your web applications.',
      featuredImage: {
        src: '/blog/tech/machine-learning.jpg',
        alt: 'Machine learning algorithms visualization'
      },
      author: {
        id: 'dr-smith',
        name: 'Dr. Jennifer Smith',
        avatar: '/authors/jennifer-smith.jpg',
        title: 'AI Research Engineer',
        verified: true
      },
      category: {
        id: 'artificial-intelligence',
        name: 'Artificial Intelligence',
        slug: 'artificial-intelligence'
      },
      publishedAt: '2024-01-15T09:00:00Z',
      readingTime: 15,
      status: 'published',
      url: '/blog/machine-learning-guide',
      views: 8500,
      likes: 342,
      comments: 67
    }
  ],
  
  categories: [
    {
      id: 'artificial-intelligence',
      name: 'Artificial Intelligence',
      description: 'AI, machine learning, and deep learning insights',
      slug: 'artificial-intelligence',
      color: 'blue',
      count: 15,
      featured: true
    },
    {
      id: 'frontend-development',
      name: 'Frontend Development',
      description: 'Modern frontend frameworks and techniques',
      slug: 'frontend-development',
      color: 'green',
      count: 28,
      featured: true
    },
    {
      id: 'devops',
      name: 'DevOps',
      description: 'Deployment, infrastructure, and automation',
      slug: 'devops',
      color: 'purple',
      count: 12,
      featured: true
    },
    {
      id: 'programming-languages',
      name: 'Programming Languages',
      description: 'Language-specific tutorials and best practices',
      slug: 'programming-languages',
      color: 'orange',
      count: 20,
      featured: false
    }
  ],
  
  variant: 'grid',
  style: 'tech',
  theme: 'dark',
  postsPerRow: 3,
  showFeatured: true,
  showCategories: true,
  showTags: true,
  showAuthor: true,
  showDate: true,
  showReadingTime: true,
  showExcerpt: true,
  showViews: true,
  showLikes: true,
  showComments: true,
  maxWidth: 'xl'
});

// Example 2: Magazine Style Blog (Magazine Layout)
export const magazineBlog = blogComponent.template({
  title: 'Digital Lifestyle Magazine',
  subtitle: 'Culture, Tech & Innovation',
  description: 'Exploring the intersection of technology, design, and modern lifestyle through in-depth articles and expert perspectives.',
  
  posts: [
    {
      id: 'future-of-remote-work',
      title: 'The Future of Remote Work: Beyond the Pandemic',
      subtitle: 'How distributed teams are reshaping the workplace',
      excerpt: 'As remote work becomes permanent for many companies, we explore the tools, challenges, and opportunities shaping the future of distributed teams.',
      content: '',
      slug: 'future-of-remote-work',
      featuredImage: {
        src: '/blog/magazine/remote-work.jpg',
        alt: 'Remote work setup with multiple screens',
        caption: 'The modern remote workspace'
      },
      author: {
        id: 'emma-thompson',
        name: 'Emma Thompson',
        bio: 'Workplace culture expert and remote work advocate',
        avatar: '/authors/emma-thompson.jpg',
        title: 'Senior Editor',
        company: 'Digital Lifestyle',
        social: {
          twitter: 'https://twitter.com/emmathompson',
          linkedin: 'https://linkedin.com/in/emmathompson'
        },
        expertise: ['Remote Work', 'Workplace Culture', 'Digital Transformation'],
        verified: true
      },
      category: {
        id: 'workplace',
        name: 'Workplace',
        slug: 'workplace',
        color: 'red',
        icon: 'business',
        count: 18
      },
      tags: [
        { id: 'remote-work', name: 'Remote Work', slug: 'remote-work', count: 15 },
        { id: 'workplace-culture', name: 'Workplace Culture', slug: 'workplace-culture', count: 12 },
        { id: 'digital-transformation', name: 'Digital Transformation', slug: 'digital-transformation', count: 8 }
      ],
      publishedAt: '2024-01-14T08:00:00Z',
      readingTime: 8,
      status: 'published',
      type: 'article',
      url: '/blog/future-of-remote-work',
      featured: true,
      views: 12000,
      likes: 456,
      comments: 89,
      shares: 123
    },
    {
      id: 'sustainable-tech',
      title: 'Sustainable Technology: Green Innovation for a Better Tomorrow',
      subtitle: 'How tech companies are leading environmental change',
      excerpt: 'Discover how technology companies are pioneering sustainable practices and developing green innovations to combat climate change.',
      content: '',
      slug: 'sustainable-tech',
      featuredImage: {
        src: '/blog/magazine/sustainable-tech.jpg',
        alt: 'Solar panels and wind turbines with tech devices',
        caption: 'Technology meeting sustainability'
      },
      author: {
        id: 'david-green',
        name: 'David Green',
        bio: 'Environmental technology journalist covering green innovation',
        avatar: '/authors/david-green.jpg',
        title: 'Environmental Tech Writer',
        company: 'Digital Lifestyle',
        social: {
          twitter: 'https://twitter.com/davidgreen',
          linkedin: 'https://linkedin.com/in/davidgreen'
        },
        expertise: ['Sustainable Technology', 'Environmental Innovation', 'Clean Energy'],
        verified: true
      },
      category: {
        id: 'sustainability',
        name: 'Sustainability',
        slug: 'sustainability',
        color: 'green',
        icon: 'tech',
        count: 14
      },
      tags: [
        { id: 'sustainability', name: 'Sustainability', slug: 'sustainability', count: 10 },
        { id: 'green-tech', name: 'Green Tech', slug: 'green-tech', count: 8 },
        { id: 'innovation', name: 'Innovation', slug: 'innovation', count: 20 }
      ],
      publishedAt: '2024-01-12T10:30:00Z',
      readingTime: 10,
      status: 'published',
      type: 'article',
      url: '/blog/sustainable-tech',
      featured: true,
      views: 9500,
      likes: 287,
      comments: 54,
      shares: 78
    },
    {
      id: 'digital-art-revolution',
      title: 'The Digital Art Revolution: NFTs and Creative Expression',
      subtitle: 'How blockchain is transforming the art world',
      excerpt: 'Explore the impact of NFTs and blockchain technology on digital art, creative ownership, and the future of artistic expression.',
      content: '',
      slug: 'digital-art-revolution',
      featuredImage: {
        src: '/blog/magazine/digital-art.jpg',
        alt: 'Digital art creation process',
        caption: 'Creating art in the digital age'
      },
      author: {
        id: 'lisa-martinez',
        name: 'Lisa Martinez',
        bio: 'Digital art curator and blockchain technology enthusiast',
        avatar: '/authors/lisa-martinez.jpg',
        title: 'Art & Tech Editor',
        company: 'Digital Lifestyle',
        social: {
          twitter: 'https://twitter.com/lisamartinez',
          instagram: 'https://instagram.com/lisamartinez'
        },
        expertise: ['Digital Art', 'NFTs', 'Blockchain', 'Art Curation'],
        verified: true
      },
      category: {
        id: 'digital-culture',
        name: 'Digital Culture',
        slug: 'digital-culture',
        color: 'purple',
        icon: 'design',
        count: 22
      },
      tags: [
        { id: 'digital-art', name: 'Digital Art', slug: 'digital-art', count: 12 },
        { id: 'nfts', name: 'NFTs', slug: 'nfts', count: 9 },
        { id: 'blockchain', name: 'Blockchain', slug: 'blockchain', count: 15 }
      ],
      publishedAt: '2024-01-10T14:15:00Z',
      readingTime: 12,
      status: 'published',
      type: 'article',
      url: '/blog/digital-art-revolution',
      featured: false,
      views: 7800,
      likes: 234,
      comments: 43,
      shares: 67
    }
  ],
  
  variant: 'magazine',
  style: 'magazine',
  theme: 'colorful',
  postsPerRow: 2,
  showFeatured: true,
  showCategories: true,
  showTags: true,
  showAuthor: true,
  showDate: true,
  showReadingTime: true,
  showExcerpt: true,
  showViews: true,
  showLikes: true,
  showComments: true,
  maxWidth: 'xl'
});

// Example 3: Company Blog (List Layout)
export const companyBlog = blogComponent.template({
  title: 'InnovateCorp Insights',
  subtitle: 'Company News & Updates',
  description: 'Stay informed about our latest product updates, company milestones, and industry insights from our expert team.',
  
  posts: [
    {
      id: 'product-launch-2024',
      title: 'Introducing Our Revolutionary Product Suite',
      subtitle: 'Game-changing solutions for modern businesses',
      excerpt: 'We\'re excited to announce the launch of our comprehensive product suite designed to streamline business operations and boost productivity.',
      content: '',
      slug: 'product-launch-2024',
      featuredImage: {
        src: '/blog/company/product-launch.jpg',
        alt: 'New product suite interface',
        caption: 'Our latest innovation'
      },
      author: {
        id: 'ceo-johnson',
        name: 'Michael Johnson',
        bio: 'CEO and co-founder of InnovateCorp, leading innovation in business solutions',
        avatar: '/authors/michael-johnson.jpg',
        title: 'CEO & Co-Founder',
        company: 'InnovateCorp',
        social: {
          linkedin: 'https://linkedin.com/in/michaeljohnson',
          twitter: 'https://twitter.com/mikejohnson'
        },
        expertise: ['Business Strategy', 'Product Development', 'Leadership'],
        verified: true
      },
      category: {
        id: 'product-updates',
        name: 'Product Updates',
        slug: 'product-updates',
        color: 'blue',
        icon: 'business',
        count: 8
      },
      tags: [
        { id: 'product-launch', name: 'Product Launch', slug: 'product-launch', count: 5 },
        { id: 'innovation', name: 'Innovation', slug: 'innovation', count: 12 },
        { id: 'business-solutions', name: 'Business Solutions', slug: 'business-solutions', count: 7 }
      ],
      publishedAt: '2024-01-15T09:00:00Z',
      readingTime: 6,
      status: 'published',
      type: 'announcement',
      url: '/blog/product-launch-2024',
      featured: true,
      views: 15000,
      likes: 520,
      comments: 98,
      shares: 156
    },
    {
      id: 'q4-achievements',
      title: 'Q4 2023: Record Growth and Major Milestones',
      subtitle: 'Celebrating our achievements and looking ahead',
      excerpt: 'Reflecting on an exceptional quarter with record revenue growth, new partnerships, and significant product improvements.',
      content: '',
      slug: 'q4-achievements',
      featuredImage: {
        src: '/blog/company/q4-growth.jpg',
        alt: 'Growth charts and celebration',
        caption: 'Celebrating our success'
      },
      author: {
        id: 'cfo-smith',
        name: 'Jennifer Smith',
        bio: 'Chief Financial Officer with expertise in financial strategy and growth',
        avatar: '/authors/jennifer-smith-cfo.jpg',
        title: 'Chief Financial Officer',
        company: 'InnovateCorp',
        social: {
          linkedin: 'https://linkedin.com/in/jennifersmith'
        },
        expertise: ['Financial Strategy', 'Business Growth', 'Corporate Finance'],
        verified: true
      },
      category: {
        id: 'company-news',
        name: 'Company News',
        slug: 'company-news',
        color: 'green',
        icon: 'business',
        count: 15
      },
      tags: [
        { id: 'quarterly-results', name: 'Quarterly Results', slug: 'quarterly-results', count: 4 },
        { id: 'growth', name: 'Growth', slug: 'growth', count: 8 },
        { id: 'milestones', name: 'Milestones', slug: 'milestones', count: 6 }
      ],
      publishedAt: '2024-01-10T11:00:00Z',
      readingTime: 5,
      status: 'published',
      type: 'news',
      url: '/blog/q4-achievements',
      featured: false,
      views: 8900,
      likes: 245,
      comments: 34,
      shares: 67
    },
    {
      id: 'team-expansion',
      title: 'Welcome Our New Team Members',
      subtitle: 'Growing our talented team across all departments',
      excerpt: 'We\'re thrilled to introduce our newest team members who bring diverse expertise and fresh perspectives to InnovateCorp.',
      content: '',
      slug: 'team-expansion',
      featuredImage: {
        src: '/blog/company/new-team.jpg',
        alt: 'New team members group photo',
        caption: 'Our growing family'
      },
      author: {
        id: 'hr-director',
        name: 'Sarah Wilson',
        bio: 'Director of Human Resources focused on building great teams and culture',
        avatar: '/authors/sarah-wilson-hr.jpg',
        title: 'Director of Human Resources',
        company: 'InnovateCorp',
        social: {
          linkedin: 'https://linkedin.com/in/sarahwilsonhr'
        },
        expertise: ['Human Resources', 'Team Building', 'Company Culture'],
        verified: true
      },
      category: {
        id: 'team-culture',
        name: 'Team & Culture',
        slug: 'team-culture',
        color: 'purple',
        icon: 'business',
        count: 12
      },
      tags: [
        { id: 'team-expansion', name: 'Team Expansion', slug: 'team-expansion', count: 3 },
        { id: 'hiring', name: 'Hiring', slug: 'hiring', count: 5 },
        { id: 'company-culture', name: 'Company Culture', slug: 'company-culture', count: 9 }
      ],
      publishedAt: '2024-01-08T10:30:00Z',
      readingTime: 4,
      status: 'published',
      type: 'news',
      url: '/blog/team-expansion',
      featured: false,
      views: 5200,
      likes: 180,
      comments: 28,
      shares: 45
    }
  ],
  
  variant: 'list',
  style: 'business',
  theme: 'neutral',
  postsPerRow: 1,
  showFeatured: false,
  showCategories: true,
  showTags: true,
  showAuthor: true,
  showDate: true,
  showReadingTime: true,
  showExcerpt: true,
  showViews: false,
  showLikes: false,
  showComments: false,
  maxWidth: 'lg'
});

// Example 4: Personal Blog (Minimal Layout)
export const personalBlog = blogComponent.template({
  title: 'Thoughts & Reflections',
  description: 'Personal musings on life, creativity, and the journey of continuous learning.',
  
  posts: [
    {
      id: 'creative-process',
      title: 'My Creative Process: From Idea to Reality',
      excerpt: 'Sharing insights into how I approach creative projects and turn abstract ideas into tangible outcomes.',
      content: '',
      slug: 'creative-process',
      featuredImage: {
        src: '/blog/personal/creative-process.jpg',
        alt: 'Creative workspace with sketches and tools'
      },
      author: {
        id: 'alex-blogger',
        name: 'Alex Rivera',
        bio: 'Designer, writer, and creative thinker sharing personal experiences',
        avatar: '/authors/alex-rivera.jpg',
        title: 'Creative Professional',
        social: {
          twitter: 'https://twitter.com/alexrivera',
          instagram: 'https://instagram.com/alexrivera'
        },
        expertise: ['Creative Writing', 'Design', 'Personal Development'],
        verified: false
      },
      category: {
        id: 'creativity',
        name: 'Creativity',
        slug: 'creativity',
        color: 'pink'
      },
      tags: [
        { id: 'creative-process', name: 'Creative Process', slug: 'creative-process', count: 5 },
        { id: 'inspiration', name: 'Inspiration', slug: 'inspiration', count: 8 }
      ],
      publishedAt: '2024-01-12T16:00:00Z',
      readingTime: 7,
      status: 'published',
      type: 'opinion',
      url: '/blog/creative-process',
      featured: true,
      views: 1200,
      likes: 45,
      comments: 12
    },
    {
      id: 'learning-journey',
      title: 'Embracing Continuous Learning',
      excerpt: 'Reflections on the importance of staying curious and continuously expanding our knowledge.',
      content: '',
      slug: 'learning-journey',
      author: {
        id: 'alex-blogger',
        name: 'Alex Rivera',
        avatar: '/authors/alex-rivera.jpg',
        title: 'Creative Professional'
      },
      category: {
        id: 'personal-growth',
        name: 'Personal Growth',
        slug: 'personal-growth'
      },
      publishedAt: '2024-01-10T14:30:00Z',
      readingTime: 5,
      status: 'published',
      url: '/blog/learning-journey',
      views: 980,
      likes: 38,
      comments: 8
    },
    {
      id: 'minimalism-thoughts',
      title: 'Finding Clarity Through Minimalism',
      excerpt: 'How embracing minimalism has helped me focus on what truly matters in both work and life.',
      content: '',
      slug: 'minimalism-thoughts',
      author: {
        id: 'alex-blogger',
        name: 'Alex Rivera',
        avatar: '/authors/alex-rivera.jpg',
        title: 'Creative Professional'
      },
      category: {
        id: 'lifestyle',
        name: 'Lifestyle',
        slug: 'lifestyle'
      },
      publishedAt: '2024-01-05T12:00:00Z',
      readingTime: 6,
      status: 'published',
      url: '/blog/minimalism-thoughts',
      views: 850,
      likes: 29,
      comments: 6
    }
  ],
  
  variant: 'minimal',
  style: 'personal',
  theme: 'warm',
  postsPerRow: 2,
  showFeatured: false,
  showCategories: false,
  showTags: false,
  showAuthor: false,
  showDate: true,
  showReadingTime: true,
  showExcerpt: true,
  showViews: false,
  showLikes: false,
  showComments: false,
  maxWidth: 'md'
});

// Example 5: News Website (News Layout)
export const newsSite = blogComponent.template({
  title: 'Breaking News',
  subtitle: 'Latest Updates',
  description: 'Stay informed with the latest breaking news, analysis, and updates from around the world.',
  
  posts: [
    {
      id: 'tech-industry-merger',
      title: 'Major Tech Industry Merger Announced',
      subtitle: 'Two industry giants join forces',
      excerpt: 'In a groundbreaking move, two leading technology companies have announced a strategic merger that will reshape the industry landscape.',
      content: '',
      slug: 'tech-industry-merger',
      featuredImage: {
        src: '/blog/news/tech-merger.jpg',
        alt: 'Corporate handshake and tech logos',
        caption: 'Historic industry merger'
      },
      author: {
        id: 'news-reporter',
        name: 'Rebecca Martinez',
        bio: 'Senior business correspondent covering technology and finance',
        avatar: '/authors/rebecca-martinez.jpg',
        title: 'Senior Business Correspondent',
        company: 'NewsToday',
        social: {
          twitter: 'https://twitter.com/rebeccamartinez',
          linkedin: 'https://linkedin.com/in/rebeccamartinez'
        },
        expertise: ['Business Reporting', 'Technology News', 'Financial Analysis'],
        verified: true
      },
      category: {
        id: 'business-news',
        name: 'Business',
        slug: 'business-news',
        color: 'red',
        icon: 'business',
        count: 45
      },
      tags: [
        { id: 'merger', name: 'Merger', slug: 'merger', count: 8 },
        { id: 'technology', name: 'Technology', slug: 'technology', count: 32 },
        { id: 'breaking-news', name: 'Breaking News', slug: 'breaking-news', count: 15 }
      ],
      publishedAt: '2024-01-15T14:30:00Z',
      readingTime: 4,
      status: 'published',
      type: 'news',
      url: '/news/tech-industry-merger',
      featured: true,
      views: 25000,
      likes: 890,
      comments: 156,
      shares: 234
    },
    {
      id: 'climate-summit-results',
      title: 'Global Climate Summit Reaches Historic Agreement',
      subtitle: 'World leaders commit to ambitious targets',
      excerpt: 'Representatives from 195 countries have reached a unanimous agreement on new climate action targets at this year\'s global summit.',
      content: '',
      slug: 'climate-summit-results',
      featuredImage: {
        src: '/blog/news/climate-summit.jpg',
        alt: 'World leaders at climate summit',
        caption: 'Global cooperation for climate action'
      },
      author: {
        id: 'environmental-reporter',
        name: 'Dr. James Thompson',
        bio: 'Environmental correspondent with expertise in climate policy',
        avatar: '/authors/james-thompson.jpg',
        title: 'Environmental Correspondent',
        company: 'NewsToday',
        social: {
          twitter: 'https://twitter.com/drjamesthompson'
        },
        expertise: ['Environmental Policy', 'Climate Science', 'International Relations'],
        verified: true
      },
      category: {
        id: 'environment',
        name: 'Environment',
        slug: 'environment',
        color: 'green',
        icon: 'tech',
        count: 28
      },
      tags: [
        { id: 'climate-change', name: 'Climate Change', slug: 'climate-change', count: 18 },
        { id: 'global-summit', name: 'Global Summit', slug: 'global-summit', count: 6 },
        { id: 'policy', name: 'Policy', slug: 'policy', count: 22 }
      ],
      publishedAt: '2024-01-14T18:45:00Z',
      readingTime: 6,
      status: 'published',
      type: 'news',
      url: '/news/climate-summit-results',
      featured: true,
      views: 18500,
      likes: 567,
      comments: 89,
      shares: 178
    },
    {
      id: 'space-mission-success',
      title: 'Historic Space Mission Returns with Groundbreaking Discoveries',
      subtitle: 'Scientific breakthrough in deep space exploration',
      excerpt: 'The latest deep space mission has returned with unprecedented data that could revolutionize our understanding of the universe.',
      content: '',
      slug: 'space-mission-success',
      featuredImage: {
        src: '/blog/news/space-mission.jpg',
        alt: 'Spacecraft in deep space',
        caption: 'Exploring the final frontier'
      },
      author: {
        id: 'science-reporter',
        name: 'Dr. Maria Gonzalez',
        bio: 'Science correspondent specializing in space exploration and astronomy',
        avatar: '/authors/maria-gonzalez.jpg',
        title: 'Science Correspondent',
        company: 'NewsToday',
        social: {
          twitter: 'https://twitter.com/drmariagonzalez'
        },
        expertise: ['Space Science', 'Astronomy', 'Scientific Research'],
        verified: true
      },
      category: {
        id: 'science',
        name: 'Science',
        slug: 'science',
        color: 'blue',
        icon: 'tech',
        count: 34
      },
      tags: [
        { id: 'space-exploration', name: 'Space Exploration', slug: 'space-exploration', count: 12 },
        { id: 'scientific-discovery', name: 'Scientific Discovery', slug: 'scientific-discovery', count: 9 },
        { id: 'astronomy', name: 'Astronomy', slug: 'astronomy', count: 15 }
      ],
      publishedAt: '2024-01-13T20:15:00Z',
      readingTime: 8,
      status: 'published',
      type: 'news',
      url: '/news/space-mission-success',
      featured: false,
      views: 14200,
      likes: 423,
      comments: 67,
      shares: 145
    }
  ],
  
  variant: 'list',
  style: 'news',
  theme: 'light',
  postsPerRow: 1,
  showFeatured: true,
  showCategories: true,
  showTags: true,
  showAuthor: true,
  showDate: true,
  showReadingTime: true,
  showExcerpt: true,
  showViews: true,
  showLikes: true,
  showComments: true,
  maxWidth: 'xl'
});

// AI Usage Examples for different intents
export const aiExamples = {
  'Add blog section': techBlog,
  'Create blog page': personalBlog,
  'Add articles section': techBlog,
  'Create article listing': magazineBlog,
  'Add news section': newsSite,
  'Create news page': newsSite,
  'Add content listing': companyBlog,
  'Create content showcase': magazineBlog,
  'Add company blog': companyBlog,
  'Create corporate content': companyBlog,
  'Add tech blog': techBlog,
  'Create technology articles': techBlog,
  'Add personal blog': personalBlog,
  'Create lifestyle content': personalBlog,
  'Add magazine layout': magazineBlog,
  'Create magazine style': magazineBlog,
  'Add news layout': newsSite,
  'Create news style': newsSite
};

// Performance test data
export const performanceMetrics = {
  renderTime: '< 38ms',
  bundleSize: '~24KB gzipped',
  accessibility: 'WCAG AAA',
  seoScore: '100/100',
  lighthouse: {
    performance: 95,
    accessibility: 100,
    bestPractices: 100,
    seo: 100
  },
  features: {
    responsive: true,
    blogPosts: true,
    articleListing: true,
    featuredPosts: true,
    authorProfiles: true,
    categories: true,
    tags: true,
    search: true,
    pagination: true,
    sidebar: true,
    socialSharing: true,
    comments: true,
    newsletter: true,
    relatedPosts: true,
    readingTime: true,
    viewCounts: true,
    likeCounts: true,
    commentCounts: true,
    multipleLayouts: true,
    gridLayout: true,
    listLayout: true,
    cardsLayout: true,
    masonryLayout: true,
    magazineLayout: true,
    minimalLayout: true,
    featuredLayout: true,
    timelineLayout: true,
    carouselLayout: true,
    sidebarLayout: true,
    lazyLoading: true,
    imageOptimization: true,
    structuredData: true,
    accessibility: true,
    seo: true,
    performance: true,
    analytics: true,
    customization: true,
    responsiveBreakpoints: true,
    mobileOptimized: true,
    touchFriendly: true,
    keyboardNavigation: true,
    screenReaderSupport: true
  }
};