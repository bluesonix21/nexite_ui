/**
 * @fileoverview Floating Stats component usage examples
 */

import { floatingStatsComponent } from './index';

// Example 1: SaaS Dashboard Stats - Floating
export const saasFloatingStats = floatingStatsComponent.template({
  title: 'Growing Every Day',
  subtitle: 'Real-time metrics that showcase our incredible growth',
  tagline: 'Live Stats',
  variant: 'floating',
  size: 'lg',
  theme: 'gradient',
  cardStyle: {
    type: 'glass',
    shadow: 'xl',
    blur: true,
    radius: 'xl'
  },
  animation: {
    enabled: true,
    type: 'float',
    speed: 6,
    parallax: true,
    parallaxIntensity: 0.5,
    stagger: true,
    staggerDelay: 200
  },
  background: {
    type: 'mesh',
    opacity: 0.3
  },
  showIcons: true,
  showTrends: true,
  enableCountAnimation: true,
  stats: [
    {
      value: 2450,
      label: 'Active Users',
      suffix: 'k',
      icon: 'users',
      gradient: ['#667eea', '#764ba2'],
      trend: {
        value: 12.5,
        direction: 'up',
        text: 'vs last month'
      },
      featured: true,
      floatSpeed: 5,
      hoverEffect: 'glow'
    },
    {
      value: 98.5,
      label: 'Uptime',
      suffix: '%',
      icon: 'lightning',
      color: '#10b981',
      trend: {
        value: 0.5,
        direction: 'up'
      },
      floatSpeed: 6,
      floatDelay: 300
    },
    {
      value: 4.9,
      label: 'Customer Rating',
      suffix: '/5',
      icon: 'star',
      gradient: ['#f59e0b', '#ef4444'],
      trend: {
        value: 0.2,
        direction: 'up'
      },
      decimals: 1,
      floatSpeed: 7
    },
    {
      value: 350,
      label: 'Revenue',
      prefix: '$',
      suffix: 'M',
      icon: 'dollar',
      color: '#8b5cf6',
      trend: {
        value: 25,
        direction: 'up',
        text: 'YoY'
      },
      floatSpeed: 5,
      floatDelay: 600
    },
    {
      value: 89,
      label: 'Countries',
      icon: 'target',
      gradient: ['#06b6d4', '#3b82f6'],
      description: 'Global presence',
      floatSpeed: 8
    },
    {
      value: 24,
      label: 'Response Time',
      suffix: 'ms',
      icon: 'rocket',
      color: '#ec4899',
      trend: {
        value: -15,
        direction: 'down',
        text: 'improved'
      },
      floatSpeed: 4
    }
  ]
});

// Example 2: Corporate Grid Stats
export const corporateGridStats = floatingStatsComponent.template({
  title: 'Company Performance',
  subtitle: 'Key metrics driving our success',
  variant: 'grid',
  columns: 4,
  size: 'md',
  theme: 'light',
  cardStyle: {
    type: 'solid',
    border: 'solid',
    shadow: 'lg',
    radius: 'lg'
  },
  animation: {
    enabled: true,
    type: 'pulse',
    pauseOnHover: true
  },
  showIcons: true,
  showTrends: true,
  stats: [
    {
      value: 1250,
      label: 'Employees',
      icon: 'users',
      trend: {
        value: 8,
        direction: 'up'
      }
    },
    {
      value: 45,
      label: 'Offices Worldwide',
      icon: 'target',
      trend: {
        value: 5,
        direction: 'up'
      }
    },
    {
      value: 98,
      label: 'Client Satisfaction',
      suffix: '%',
      icon: 'heart',
      trend: {
        value: 2,
        direction: 'up'
      }
    },
    {
      value: 15,
      label: 'Years of Excellence',
      suffix: '+',
      icon: 'trophy'
    }
  ]
});

// Example 3: Scattered Creative Stats
export const creativeScatteredStats = floatingStatsComponent.template({
  title: '✨ Creative Achievements',
  variant: 'scattered',
  size: 'lg',
  theme: 'cosmic',
  cardStyle: {
    type: 'gradient',
    shadow: 'colored',
    radius: 'xl'
  },
  animation: {
    enabled: true,
    type: 'bounce',
    speed: 4
  },
  background: {
    type: 'aurora',
    opacity: 0.5
  },
  showIcons: true,
  enableCountAnimation: true,
  stats: [
    {
      value: 500,
      label: 'Projects Completed',
      suffix: '+',
      icon: 'rocket',
      gradient: ['#f59e0b', '#ef4444'],
      hoverEffect: 'tilt'
    },
    {
      value: 50,
      label: 'Design Awards',
      icon: 'trophy',
      gradient: ['#8b5cf6', '#ec4899'],
      hoverEffect: 'glow'
    },
    {
      value: 100,
      label: 'Happy Clients',
      suffix: '%',
      icon: 'heart',
      gradient: ['#10b981', '#06b6d4'],
      hoverEffect: 'scale'
    },
    {
      value: 4.8,
      label: 'Avg Rating',
      icon: 'star',
      gradient: ['#3b82f6', '#8b5cf6'],
      decimals: 1,
      hoverEffect: 'tilt'
    },
    {
      value: 25,
      label: 'Team Members',
      icon: 'users',
      gradient: ['#ec4899', '#f59e0b'],
      hoverEffect: 'glow'
    }
  ]
});

// Example 4: Orbit Layout Stats
export const orbitStats = floatingStatsComponent.template({
  title: 'Ecosystem Overview',
  subtitle: 'Our interconnected metrics in motion',
  variant: 'orbit',
  size: 'md',
  theme: 'dark',
  cardStyle: {
    type: 'neon',
    border: 'glow',
    shadow: 'glow'
  },
  animation: {
    enabled: true,
    type: 'orbit',
    speed: 20
  },
  background: {
    type: 'particles',
    particleCount: 100,
    opacity: 0.3
  },
  autoRotate: true,
  rotationSpeed: 30,
  enable3D: true,
  showIcons: true,
  stats: [
    {
      value: 42,
      label: 'APIs',
      icon: 'lightning',
      color: '#00ffff'
    },
    {
      value: 128,
      label: 'Integrations',
      icon: 'target',
      color: '#ff00ff'
    },
    {
      value: 1.2,
      label: 'Requests',
      suffix: 'B',
      icon: 'chart',
      color: '#ffff00'
    },
    {
      value: 99.9,
      label: 'Uptime',
      suffix: '%',
      icon: 'rocket',
      color: '#00ff00',
      decimals: 1
    },
    {
      value: 15,
      label: 'Data Centers',
      icon: 'fire',
      color: '#ff6600'
    },
    {
      value: 5,
      label: 'Continents',
      icon: 'star',
      color: '#9966ff'
    }
  ]
});

// Example 5: Minimal Masonry Stats
export const minimalMasonryStats = floatingStatsComponent.template({
  variant: 'masonry',
  size: 'sm',
  theme: 'auto',
  cardStyle: {
    type: 'minimal',
    radius: 'md'
  },
  animation: {
    enabled: true,
    type: 'wave',
    stagger: true,
    staggerDelay: 100
  },
  showIcons: false,
  showTrends: true,
  enableCountAnimation: true,
  stats: [
    {
      value: 325,
      label: 'Daily Active Users',
      suffix: 'k',
      trend: {
        value: 15,
        direction: 'up'
      }
    },
    {
      value: 45,
      label: 'Conversion Rate',
      suffix: '%',
      trend: {
        value: 5,
        direction: 'up'
      },
      description: 'Above industry average'
    },
    {
      value: 2.5,
      label: 'Avg Session',
      suffix: 'min',
      decimals: 1
    },
    {
      value: 89,
      label: 'NPS Score',
      trend: {
        value: 12,
        direction: 'up'
      },
      featured: true
    },
    {
      value: 1250,
      label: 'Downloads Today',
      trend: {
        value: -5,
        direction: 'down'
      }
    },
    {
      value: 4.7,
      label: 'App Store Rating',
      decimals: 1,
      description: 'From 50k+ reviews'
    },
    {
      value: 18,
      label: 'Languages',
      description: 'Global support'
    }
  ]
});

// Example 6: E-commerce Carousel Stats
export const ecommerceCarouselStats = floatingStatsComponent.template({
  title: 'Black Friday Sale Stats 🔥',
  variant: 'carousel',
  size: 'xl',
  theme: 'gradient',
  cardStyle: {
    type: 'neumorphic',
    shadow: 'xl',
    radius: 'xl'
  },
  animation: {
    enabled: true,
    type: 'float'
  },
  background: {
    type: 'blur',
    blurAmount: 150,
    opacity: 0.5
  },
  showIcons: true,
  showTrends: true,
  enableCountAnimation: true,
  countDuration: 3000,
  stats: [
    {
      value: 12500,
      label: 'Orders Today',
      icon: 'chart',
      gradient: ['#ef4444', '#f59e0b'],
      trend: {
        value: 250,
        direction: 'up',
        text: 'vs yesterday'
      },
      featured: true
    },
    {
      value: 850,
      label: 'Revenue',
      prefix: '$',
      suffix: 'k',
      icon: 'dollar',
      gradient: ['#10b981', '#06b6d4'],
      trend: {
        value: 180,
        direction: 'up'
      }
    },
    {
      value: 35,
      label: 'Cart Value',
      prefix: '$',
      suffix: ' avg',
      icon: 'heart',
      gradient: ['#8b5cf6', '#ec4899'],
      trend: {
        value: 12,
        direction: 'up'
      }
    },
    {
      value: 92,
      label: 'Stock Sold',
      suffix: '%',
      icon: 'fire',
      gradient: ['#ef4444', '#dc2626'],
      description: 'Limited items remaining!'
    },
    {
      value: 4500,
      label: 'Active Shoppers',
      icon: 'users',
      gradient: ['#3b82f6', '#8b5cf6'],
      description: 'Currently browsing'
    },
    {
      value: 15,
      label: 'Flash Deals',
      icon: 'lightning',
      gradient: ['#f59e0b', '#ef4444'],
      description: 'Ending soon!'
    }
  ]
});

// AI Usage Examples
export const aiExamples = {
  'I need floating stats': saasFloatingStats,
  'Create corporate metrics': corporateGridStats,
  'Add creative stats': creativeScatteredStats,
  'Make orbit stats': orbitStats,
  'Build minimal stats': minimalMasonryStats,
  'Show ecommerce stats': ecommerceCarouselStats
};