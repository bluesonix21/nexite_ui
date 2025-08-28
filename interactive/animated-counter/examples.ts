/**
 * @fileoverview Animated Counter example configurations
 * Ready-to-use examples for different use cases
 */

import { AnimatedCounterProps } from './types';

/**
 * Company statistics dashboard
 */
export const companyStatsExample: AnimatedCounterProps = {
  counters: [
    {
      id: 'customers',
      end: 50000,
      label: 'Happy Customers',
      description: 'Across 150+ countries',
      icon: 'users',
      iconColor: 'text-blue-600',
      suffix: '+',
      separator: true
    },
    {
      id: 'revenue',
      end: 25000000,
      label: 'Annual Revenue',
      description: 'Year over year growth',
      icon: 'dollar',
      iconColor: 'text-green-600',
      prefix: '$',
      separator: true
    },
    {
      id: 'projects',
      end: 1200,
      label: 'Projects Completed',
      description: 'With 100% satisfaction',
      icon: 'trophy',
      iconColor: 'text-purple-600',
      suffix: '+'
    },
    {
      id: 'team',
      end: 85,
      label: 'Team Members',
      description: 'Expert professionals',
      icon: 'heart',
      iconColor: 'text-red-500',
      suffix: '+'
    }
  ],
  variant: 'cards',
  style: 'modern',
  easing: 'easeInOut',
  duration: 2500,
  trigger: 'viewport',
  stagger: true,
  staggerDelay: 100,
  showProgress: true,
  progressPosition: 'bottom',
  iconPosition: 'top',
  iconSize: 'lg',
  numberSize: '2xl',
  columns: 4,
  gap: 'relaxed',
  title: 'Trusted by Thousands',
  subtitle: 'Our Numbers',
  description: 'Building success stories since 2014'
};

/**
 * SaaS metrics dashboard
 */
export const saasMetricsExample: AnimatedCounterProps = {
  counters: [
    {
      id: 'mrr',
      end: 450000,
      label: 'MRR',
      description: 'Monthly Recurring Revenue',
      icon: 'chart',
      iconColor: 'text-green-500',
      prefix: '$',
      separator: true,
      valueColor: 'text-green-600'
    },
    {
      id: 'churn',
      end: 2.3,
      decimals: 1,
      label: 'Churn Rate',
      description: 'Industry leading retention',
      icon: 'trending-down',
      iconColor: 'text-blue-500',
      suffix: '%',
      valueColor: 'text-blue-600'
    },
    {
      id: 'nps',
      end: 72,
      label: 'NPS Score',
      description: 'Customer satisfaction',
      icon: 'star',
      iconColor: 'text-yellow-500',
      valueColor: 'text-yellow-600'
    },
    {
      id: 'cac',
      end: 1200,
      label: 'CAC',
      description: 'Customer Acquisition Cost',
      icon: 'user-plus',
      iconColor: 'text-purple-500',
      prefix: '$',
      separator: true,
      valueColor: 'text-purple-600'
    },
    {
      id: 'ltv',
      end: 18500,
      label: 'LTV',
      description: 'Customer Lifetime Value',
      icon: 'dollar',
      iconColor: 'text-indigo-500',
      prefix: '$',
      separator: true,
      valueColor: 'text-indigo-600'
    },
    {
      id: 'uptime',
      end: 99.99,
      decimals: 2,
      label: 'Uptime',
      description: 'System reliability',
      icon: 'clock',
      iconColor: 'text-green-500',
      suffix: '%',
      valueColor: 'text-green-600'
    }
  ],
  variant: 'dashboard',
  style: 'minimal',
  easing: 'easeOut',
  duration: 2000,
  trigger: 'viewport',
  stagger: true,
  staggerDelay: 80,
  showProgress: true,
  progressPosition: 'bottom',
  progressHeight: 'thin',
  iconPosition: 'left',
  iconSize: 'md',
  numberSize: 'lg',
  columns: 3,
  gap: 'normal',
  title: 'Real-Time Metrics',
  description: 'Live dashboard updated every minute'
};

/**
 * Achievement milestones with circular progress
 */
export const achievementsCircularExample: AnimatedCounterProps = {
  counters: [
    {
      id: 'efficiency',
      end: 95,
      label: 'Efficiency',
      icon: 'rocket',
      suffix: '%'
    },
    {
      id: 'quality',
      end: 98,
      label: 'Quality Score',
      icon: 'star',
      suffix: '%'
    },
    {
      id: 'satisfaction',
      end: 92,
      label: 'Satisfaction',
      icon: 'heart',
      suffix: '%'
    },
    {
      id: 'performance',
      end: 88,
      label: 'Performance',
      icon: 'chart',
      suffix: '%'
    }
  ],
  variant: 'circular',
  style: 'gradient',
  easing: 'bounce',
  duration: 3000,
  trigger: 'viewport',
  stagger: true,
  staggerDelay: 200,
  showProgress: true,
  iconPosition: 'inline',
  iconSize: 'sm',
  numberSize: 'xl',
  columns: 4,
  gap: 'relaxed',
  title: 'Performance Metrics',
  subtitle: 'Q4 2024',
  description: 'Exceeding targets across all key metrics'
};

/**
 * Neon style gaming stats
 */
export const gamingStatsNeonExample: AnimatedCounterProps = {
  counters: [
    {
      id: 'players',
      end: 2500000,
      label: 'Active Players',
      icon: 'users',
      separator: true,
      suffix: '+'
    },
    {
      id: 'matches',
      end: 10000000,
      label: 'Matches Played',
      icon: 'game',
      separator: true,
      suffix: '+'
    },
    {
      id: 'tournaments',
      end: 500,
      label: 'Tournaments',
      icon: 'trophy',
      suffix: '+'
    },
    {
      id: 'prize',
      end: 5000000,
      label: 'Prize Pool',
      icon: 'dollar',
      prefix: '$',
      separator: true
    }
  ],
  variant: 'grid',
  style: 'neon',
  easing: 'elastic',
  duration: 3000,
  trigger: 'immediate',
  stagger: true,
  staggerDelay: 150,
  showProgress: false,
  iconPosition: 'top',
  iconSize: 'xl',
  numberSize: '3xl',
  columns: 4,
  gap: 'loose',
  glow: true,
  glowColor: 'rgba(0, 255, 255, 0.5)',
  pulseOnComplete: true,
  title: 'Game Statistics',
  background: {
    type: 'color',
    value: '#000000'
  }
};

/**
 * E-commerce sales metrics
 */
export const ecommerceSalesExample: AnimatedCounterProps = {
  counters: [
    {
      id: 'orders-today',
      end: 342,
      label: 'Orders Today',
      description: '↑ 12% from yesterday',
      icon: 'shopping-bag',
      iconColor: 'text-blue-600'
    },
    {
      id: 'revenue-today',
      end: 45678,
      label: 'Today\'s Revenue',
      description: '↑ 8% from average',
      icon: 'dollar',
      iconColor: 'text-green-600',
      prefix: '$',
      separator: true
    },
    {
      id: 'conversion',
      end: 3.8,
      decimals: 1,
      label: 'Conversion Rate',
      description: 'Above industry average',
      icon: 'chart',
      iconColor: 'text-purple-600',
      suffix: '%'
    },
    {
      id: 'cart-value',
      end: 125,
      label: 'Avg Cart Value',
      description: '↑ $15 this month',
      icon: 'shopping-cart',
      iconColor: 'text-orange-600',
      prefix: '$'
    },
    {
      id: 'products-sold',
      end: 1234,
      label: 'Products Sold',
      description: 'This week',
      icon: 'package',
      iconColor: 'text-indigo-600'
    },
    {
      id: 'customers-new',
      end: 89,
      label: 'New Customers',
      description: 'Today',
      icon: 'user-plus',
      iconColor: 'text-pink-600'
    }
  ],
  variant: 'stacked',
  style: 'modern',
  easing: 'easeInOut',
  duration: 2000,
  trigger: 'viewport',
  stagger: true,
  staggerDelay: 100,
  showProgress: true,
  progressPosition: 'bottom',
  progressHeight: 'thin',
  iconPosition: 'left',
  iconSize: 'md',
  numberSize: 'lg',
  title: 'Sales Dashboard',
  subtitle: 'Live Updates',
  description: 'Real-time sales performance metrics'
};

/**
 * Social media analytics
 */
export const socialMediaAnalyticsExample: AnimatedCounterProps = {
  counters: [
    {
      id: 'followers',
      end: 125000,
      label: 'Followers',
      icon: 'users',
      separator: true,
      suffix: '+'
    },
    {
      id: 'engagement',
      end: 8.5,
      decimals: 1,
      label: 'Engagement Rate',
      icon: 'heart',
      suffix: '%'
    },
    {
      id: 'posts',
      end: 2456,
      label: 'Total Posts',
      icon: 'image',
      separator: true
    },
    {
      id: 'reach',
      end: 3500000,
      label: 'Monthly Reach',
      icon: 'globe',
      separator: true,
      suffix: '+'
    },
    {
      id: 'stories',
      end: 890,
      label: 'Stories',
      icon: 'camera'
    },
    {
      id: 'likes',
      end: 450000,
      label: 'Total Likes',
      icon: 'thumbs-up',
      separator: true,
      suffix: '+'
    }
  ],
  variant: 'horizontal',
  style: 'gradient',
  easing: 'bounce',
  duration: 2500,
  trigger: 'hover',
  showProgress: true,
  progressPosition: 'bottom',
  progressHeight: 'medium',
  iconPosition: 'top',
  iconSize: 'lg',
  numberSize: 'xl',
  gap: 'normal',
  title: 'Social Media Performance',
  description: 'Across all platforms'
};

/**
 * Fitness tracker stats
 */
export const fitnessTrackerExample: AnimatedCounterProps = {
  counters: [
    {
      id: 'steps',
      end: 8456,
      label: 'Steps Today',
      icon: 'activity',
      iconColor: 'text-green-600',
      separator: true
    },
    {
      id: 'calories',
      end: 420,
      label: 'Calories Burned',
      icon: 'fire',
      iconColor: 'text-orange-600',
      suffix: ' kcal'
    },
    {
      id: 'distance',
      end: 5.2,
      decimals: 1,
      label: 'Distance',
      icon: 'map',
      iconColor: 'text-blue-600',
      suffix: ' km'
    },
    {
      id: 'heart-rate',
      end: 72,
      label: 'Heart Rate',
      icon: 'heart',
      iconColor: 'text-red-600',
      suffix: ' bpm'
    }
  ],
  variant: 'inline',
  style: 'bold',
  easing: 'linear',
  duration: 1500,
  trigger: 'immediate',
  iconPosition: 'left',
  iconSize: 'sm',
  numberSize: 'md',
  title: 'Today\'s Activity',
  loop: true,
  loopDelay: 5000
};

/**
 * Countdown timer example
 */
export const countdownExample: AnimatedCounterProps = {
  counters: [
    {
      id: 'days',
      start: 30,
      end: 0,
      label: 'Days',
      countDown: true
    },
    {
      id: 'hours',
      start: 23,
      end: 0,
      label: 'Hours',
      countDown: true
    },
    {
      id: 'minutes',
      start: 59,
      end: 0,
      label: 'Minutes',
      countDown: true
    },
    {
      id: 'seconds',
      start: 59,
      end: 0,
      label: 'Seconds',
      countDown: true
    }
  ],
  variant: 'inline',
  style: 'brutalist',
  easing: 'linear',
  duration: 60000, // 1 minute for demo
  trigger: 'immediate',
  numberSize: '3xl',
  gap: 'relaxed',
  title: 'Launch Countdown',
  subtitle: 'Something Big is Coming',
  description: 'Get ready for the next generation'
};

/**
 * All examples export
 */
export const animatedCounterExamples = {
  companyStats: companyStatsExample,
  saasMetrics: saasMetricsExample,
  achievementsCircular: achievementsCircularExample,
  gamingStatsNeon: gamingStatsNeonExample,
  ecommerceSales: ecommerceSalesExample,
  socialMediaAnalytics: socialMediaAnalyticsExample,
  fitnessTracker: fitnessTrackerExample,
  countdown: countdownExample
};