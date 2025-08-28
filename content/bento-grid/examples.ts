/**
 * @fileoverview Bento Grid Gallery example configurations
 * Ready-to-use examples for different use cases
 */

import { BentoGridProps } from './types';

/**
 * Portfolio showcase example
 */
export const portfolioExample: BentoGridProps = {
  title: 'Our Portfolio',
  description: 'Selected works from our creative studio',
  items: [
    {
      id: 'port-1',
      title: 'Brand Identity Design',
      description: 'Complete brand overhaul for Tech Startup',
      image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1',
      category: 'Branding',
      featured: true,
      span: { cols: 2, rows: 2 },
      author: {
        name: 'Design Team',
        role: 'Creative Studio'
      },
      stats: {
        views: '24.5k',
        likes: '5.2k'
      },
      href: '/portfolio/brand-identity'
    },
    {
      id: 'port-2',
      title: 'Mobile App UI',
      description: 'Banking app redesign',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c',
      category: 'UI/UX',
      span: { cols: 1, rows: 1 },
      href: '/portfolio/mobile-app'
    },
    {
      id: 'port-3',
      title: 'E-commerce Platform',
      description: 'Full-stack development project',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d',
      category: 'Development',
      span: { cols: 1, rows: 2 },
      author: {
        name: 'Dev Team',
        role: 'Engineering'
      },
      href: '/portfolio/ecommerce'
    },
    {
      id: 'port-4',
      title: 'Marketing Campaign',
      description: 'Social media campaign with 300% ROI',
      image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312',
      category: 'Marketing',
      span: { cols: 2, rows: 1 },
      stats: {
        views: '45.8k',
        likes: '12.3k'
      },
      href: '/portfolio/marketing'
    },
    {
      id: 'port-5',
      title: '3D Visualization',
      description: 'Architectural renders',
      image: 'https://images.unsplash.com/photo-1486718448742-163732cd1544',
      category: '3D Design',
      span: { cols: 1, rows: 1 },
      href: '/portfolio/3d-viz'
    }
  ],
  variant: 'magazine',
  style: 'modern',
  animation: 'smooth',
  columns: 4,
  gap: 'normal',
  showOverlay: true,
  filters: {
    enabled: true,
    categories: ['Branding', 'UI/UX', 'Development', 'Marketing', '3D Design']
  }
};

/**
 * Blog/Magazine layout example
 */
export const magazineExample: BentoGridProps = {
  title: 'Latest Stories',
  description: 'Insights, tutorials, and industry news',
  items: [
    {
      id: 'blog-1',
      title: 'The Future of AI in Design',
      description: 'How artificial intelligence is reshaping creative industries',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485',
      category: 'Technology',
      featured: true,
      span: { cols: 2, rows: 2 },
      author: {
        name: 'Alex Rivera',
        avatar: 'https://i.pravatar.cc/150?img=8',
        role: 'Tech Editor'
      },
      stats: {
        views: '18.2k',
        likes: '3.8k',
        comments: '142'
      },
      href: '/blog/ai-design-future'
    },
    {
      id: 'blog-2',
      title: '10 Design Trends for 2024',
      description: 'What\'s hot in the design world',
      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb',
      category: 'Design',
      span: { cols: 1, rows: 1 },
      stats: {
        views: '12.5k',
        likes: '2.3k'
      },
      href: '/blog/design-trends-2024'
    },
    {
      id: 'blog-3',
      title: 'Sustainable Web Development',
      description: 'Building eco-friendly digital experiences',
      image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9',
      category: 'Sustainability',
      span: { cols: 1, rows: 1 },
      author: {
        name: 'Green Dev',
        role: 'Eco Expert'
      },
      href: '/blog/sustainable-web'
    },
    {
      id: 'blog-4',
      title: 'Remote Work Revolution',
      description: 'How distributed teams are changing the workplace',
      image: 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b',
      category: 'Culture',
      span: { cols: 1, rows: 1 },
      href: '/blog/remote-work'
    },
    {
      id: 'blog-5',
      title: 'Cybersecurity Best Practices',
      description: 'Protecting your digital assets in 2024',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b',
      category: 'Security',
      span: { cols: 1, rows: 1 },
      stats: {
        views: '9.7k',
        likes: '1.8k'
      },
      href: '/blog/cybersecurity'
    }
  ],
  variant: 'editorial',
  style: 'modern',
  animation: 'subtle',
  columns: 3,
  gap: 'tight',
  showOverlay: true,
  viewAll: {
    text: 'Read All Articles',
    href: '/blog'
  }
};

/**
 * Team showcase example
 */
export const teamExample: BentoGridProps = {
  title: 'Meet Our Team',
  description: 'The talented people behind our success',
  items: [
    {
      id: 'team-1',
      title: 'Sarah Chen',
      description: 'CEO & Founder - Visionary leader with 15 years experience',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2',
      category: 'Leadership',
      featured: true,
      span: { cols: 2, rows: 2 },
      align: 'bottom-left',
      overlay: 'gradient',
      href: '/team/sarah-chen'
    },
    {
      id: 'team-2',
      title: 'Marcus Johnson',
      description: 'CTO - Tech innovator',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7',
      category: 'Technology',
      span: { cols: 1, rows: 1 },
      href: '/team/marcus-johnson'
    },
    {
      id: 'team-3',
      title: 'Emma Wilson',
      description: 'Head of Design - Creative genius',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956',
      category: 'Design',
      span: { cols: 1, rows: 1 },
      href: '/team/emma-wilson'
    },
    {
      id: 'team-4',
      title: 'Development Team',
      description: '12 talented engineers building the future',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c',
      category: 'Engineering',
      span: { cols: 2, rows: 1 },
      href: '/team/developers'
    },
    {
      id: 'team-5',
      title: 'Lisa Park',
      description: 'Marketing Director',
      image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5',
      category: 'Marketing',
      span: { cols: 1, rows: 1 },
      href: '/team/lisa-park'
    },
    {
      id: 'team-6',
      title: 'Join Our Team',
      description: 'We\'re hiring! View open positions',
      icon: 'users-plus',
      category: 'Careers',
      span: { cols: 1, rows: 1 },
      background: {
        type: 'gradient',
        value: 'bg-gradient-to-br from-blue-500 to-purple-600'
      },
      href: '/careers'
    }
  ],
  variant: 'balanced',
  style: 'glassmorphic',
  animation: 'dynamic',
  columns: 4,
  gap: 'normal',
  showOverlay: true
};

/**
 * Product showcase example
 */
export const productExample: BentoGridProps = {
  title: 'Featured Products',
  description: 'Discover our best-selling items',
  items: [
    {
      id: 'prod-1',
      title: 'Premium Headphones',
      description: 'Wireless noise-canceling headphones',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
      category: 'Audio',
      featured: true,
      span: { cols: 2, rows: 2 },
      stats: {
        views: '32.4k',
        likes: '8.7k'
      },
      href: '/products/headphones'
    },
    {
      id: 'prod-2',
      title: 'Smart Watch',
      description: 'Track your fitness',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
      category: 'Wearables',
      span: { cols: 1, rows: 1 },
      href: '/products/smartwatch'
    },
    {
      id: 'prod-3',
      title: 'Camera Lens',
      description: 'Professional photography',
      image: 'https://images.unsplash.com/photo-1606986628253-05620e9bc0fc',
      category: 'Photography',
      span: { cols: 1, rows: 1 },
      href: '/products/camera-lens'
    },
    {
      id: 'prod-4',
      title: 'Laptop Stand',
      description: 'Ergonomic workspace solution',
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46',
      category: 'Accessories',
      span: { cols: 1, rows: 1 },
      href: '/products/laptop-stand'
    },
    {
      id: 'prod-5',
      title: 'Wireless Keyboard',
      description: 'Mechanical gaming keyboard',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3',
      category: 'Gaming',
      span: { cols: 1, rows: 1 },
      href: '/products/keyboard'
    }
  ],
  variant: 'compact',
  style: 'material',
  animation: 'smooth',
  columns: 3,
  gap: 'tight',
  showOverlay: true,
  filters: {
    enabled: true,
    categories: ['Audio', 'Wearables', 'Photography', 'Accessories', 'Gaming']
  },
  viewAll: {
    text: 'Shop All Products',
    href: '/shop'
  }
};

/**
 * Gallery/Art example
 */
export const galleryExample: BentoGridProps = {
  title: 'Art Exhibition',
  description: 'Contemporary works from emerging artists',
  items: [
    {
      id: 'art-1',
      title: 'Abstract Horizons',
      description: 'Oil on canvas, 2024',
      image: 'https://images.unsplash.com/photo-1549490349-8643362247b5',
      category: 'Abstract',
      featured: true,
      span: { cols: 2, rows: 2 },
      author: {
        name: 'Maya Patel',
        role: 'Artist'
      },
      overlay: 'dark',
      href: '/gallery/abstract-horizons'
    },
    {
      id: 'art-2',
      title: 'Urban Dreams',
      description: 'Digital art',
      image: 'https://images.unsplash.com/photo-1549887534-1541e9326642',
      category: 'Digital',
      span: { cols: 1, rows: 2 },
      href: '/gallery/urban-dreams'
    },
    {
      id: 'art-3',
      title: 'Nature\'s Palette',
      description: 'Watercolor series',
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5',
      category: 'Watercolor',
      span: { cols: 1, rows: 1 },
      href: '/gallery/natures-palette'
    },
    {
      id: 'art-4',
      title: 'Geometric Forms',
      description: 'Sculpture installation',
      image: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853',
      category: 'Sculpture',
      span: { cols: 1, rows: 1 },
      href: '/gallery/geometric-forms'
    },
    {
      id: 'art-5',
      title: 'Light Studies',
      description: 'Photography series exploring light and shadow',
      image: 'https://images.unsplash.com/photo-1502759683299-cdcd6974244f',
      category: 'Photography',
      span: { cols: 2, rows: 1 },
      author: {
        name: 'John Doe',
        role: 'Photographer'
      },
      href: '/gallery/light-studies'
    }
  ],
  variant: 'mosaic',
  style: 'organic',
  animation: 'morphing',
  columns: 4,
  gap: 'relaxed',
  showOverlay: true,
  lightbox: true
};

/**
 * All examples export
 */
export const bentoGridExamples = {
  portfolio: portfolioExample,
  magazine: magazineExample,
  team: teamExample,
  products: productExample,
  gallery: galleryExample
};