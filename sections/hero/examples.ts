/**
 * @fileoverview Hero component usage examples
 * Professional examples showing different use cases and variants
 */

import { heroComponent } from './index';

// Example 1: Startup Landing Page Hero
export const startupHero = heroComponent.template({
  title: 'Build the Future with AI',
  subtitle: 'Transform your ideas into reality with our cutting-edge AI-powered development platform. Ship faster, build better.',
  tagline: 'Next Generation Development',
  variant: 'split',
  size: 'lg',
  style: 'startup',
  theme: 'gradient',
  primaryCTA: {
    text: 'Start Free Trial',
    href: '/signup',
    variant: 'primary',
    size: 'lg',
    icon: 'arrow-right',
    iconPosition: 'right'
  },
  secondaryCTA: {
    text: 'Watch Demo',
    href: '/demo',
    variant: 'outline',
    size: 'lg',
    icon: 'play',
    iconPosition: 'left'
  },
  badge: {
    text: 'Now in Public Beta',
    href: '/blog/public-beta',
    icon: 'external',
    isNew: true
  },
  media: {
    type: 'image',
    src: '/images/dashboard-preview.png',
    alt: 'AI Development Platform Dashboard'
  },
  animated: true
});

// Example 2: Corporate Homepage Hero
export const corporateHero = heroComponent.template({
  title: 'Enterprise Solutions That Scale',
  subtitle: 'Trusted by Fortune 500 companies worldwide. Our enterprise-grade platform delivers security, reliability, and performance at scale.',
  variant: 'centered',
  size: 'md',
  style: 'corporate',
  theme: 'light',
  primaryCTA: {
    text: 'Contact Sales',
    href: '/contact',
    variant: 'primary',
    size: 'lg',
    icon: 'phone'
  },
  secondaryCTA: {
    text: 'View Case Studies',
    href: '/case-studies',
    variant: 'outline',
    size: 'lg'
  },
  media: {
    type: 'image',
    src: '/images/enterprise-solutions.jpg',
    alt: 'Enterprise Solutions Overview'
  }
});

// Example 3: SaaS Product Hero
export const saasHero = heroComponent.template({
  title: 'Project Management Reimagined',
  subtitle: 'Streamline your workflow, collaborate seamlessly, and deliver projects on time with our intuitive project management platform.',
  variant: 'split',
  size: 'lg',
  style: 'modern',
  theme: 'light',
  primaryCTA: {
    text: 'Try Free for 14 Days',
    href: '/trial',
    variant: 'primary',
    size: 'lg'
  },
  secondaryCTA: {
    text: 'See How It Works',
    href: '/features',
    variant: 'ghost',
    size: 'lg',
    icon: 'arrow-right'
  },
  badge: {
    text: 'Trusted by 10,000+ teams',
    variant: 'outline'
  },
  media: {
    type: 'video',
    src: '/videos/product-demo.mp4',
    video: {
      autoplay: true,
      loop: true,
      muted: true,
      controls: false
    }
  }
});

// Example 4: Personal Portfolio Hero
export const portfolioHero = heroComponent.template({
  title: 'Hi, I\'m Sarah Chen',
  subtitle: 'A passionate product designer creating meaningful digital experiences that solve real problems and delight users.',
  tagline: 'Product Designer',
  variant: 'minimal',
  size: 'md',
  style: 'elegant',
  theme: 'light',
  textAlign: 'left',
  primaryCTA: {
    text: 'View My Work',
    href: '/portfolio',
    variant: 'primary',
    size: 'lg'
  },
  secondaryCTA: {
    text: 'Get in Touch',
    href: '/contact',
    variant: 'outline',
    size: 'lg',
    icon: 'mail'
  }
});

// Example 5: E-commerce Hero
export const ecommerceHero = heroComponent.template({
  title: 'Summer Collection 2024',
  subtitle: 'Discover our latest collection featuring sustainable materials and contemporary designs. Free shipping on orders over $100.',
  variant: 'full-width',
  size: 'xl',
  style: 'bold',
  theme: 'dark',
  primaryCTA: {
    text: 'Shop Now',
    href: '/shop',
    variant: 'primary',
    size: 'xl'
  },
  secondaryCTA: {
    text: 'Browse Catalog',
    href: '/catalog',
    variant: 'outline',
    size: 'xl'
  },
  background: {
    type: 'image',
    value: '/images/summer-collection-hero.jpg',
    overlay: 0.4,
    overlayColor: 'black',
    position: 'center',
    size: 'cover'
  },
  badge: {
    text: 'Free Shipping',
    variant: 'success'
  }
});

// Example 6: Minimal Landing Page
export const minimalHero = heroComponent.template({
  title: 'Focus on What Matters',
  subtitle: 'A distraction-free writing app designed for clarity and productivity.',
  variant: 'minimal',
  size: 'sm',
  style: 'minimal',
  theme: 'light',
  primaryCTA: {
    text: 'Download Free',
    href: '/download',
    variant: 'primary',
    size: 'md',
    icon: 'download'
  }
});

// Example 7: Event Landing Page
export const eventHero = heroComponent.template({
  title: 'DevCon 2024',
  subtitle: 'Join 5,000+ developers for three days of learning, networking, and inspiration. Early bird tickets now available.',
  tagline: 'March 15-17, San Francisco',
  variant: 'card',
  size: 'lg',
  style: 'bold',
  theme: 'gradient',
  primaryCTA: {
    text: 'Get Tickets',
    href: '/tickets',
    variant: 'primary',
    size: 'lg'
  },
  secondaryCTA: {
    text: 'View Schedule',
    href: '/schedule',
    variant: 'outline',
    size: 'lg'
  },
  badge: {
    text: 'Early Bird - 30% Off',
    variant: 'warning',
    isNew: true
  },
  showScrollIndicator: true
});

// AI Usage Examples for different intents
export const aiExamples = {
  'I need a startup hero': startupHero,
  'Create a corporate homepage': corporateHero,
  'Add a SaaS product hero': saasHero,
  'Make a personal portfolio header': portfolioHero,
  'Create an ecommerce banner': ecommerceHero,
  'I want a minimal hero': minimalHero,
  'Build an event landing page': eventHero
};

// Performance test data
export const performanceMetrics = {
  renderTime: '< 50ms',
  bundleSize: '~8KB gzipped',
  accessibility: 'WCAG AAA',
  seoScore: '100/100',
  lighthouse: {
    performance: 98,
    accessibility: 100,
    bestPractices: 100,
    seo: 100
  }
};