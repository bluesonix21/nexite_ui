/**
 * @component Stats & Metrics
 * @description Professional statistics, counters, progress bars, and achievement sections for showcasing key performance indicators
 * @category sections
 * @usage stats-page, metrics-dashboard, achievements-section, performance-indicators, kpi-display
 * @style modern, classic, minimal, bold, corporate, creative, tech, financial, dashboard, report
 * @responsive mobile-first design, responsive breakpoints, adaptive layouts, mobile-optimized
 * @dependencies tailwindcss, lucide-icons, counter-animation, charts, responsive-design
 * @keywords stats, metrics, counters, achievements, performance, kpi
 * @difficulty intermediate
 * @performance optimized
 * @accessibility AAA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-15
 */

import { NexiteComponent } from '@nexite/types';
import { statsTemplate } from './template';
import { StatsProps } from './types';
import { statsVariants } from './variants';

export const statsComponent: NexiteComponent<StatsProps> = {
  // Basic Information
  id: 'nx-sections-stats',
  label: 'Stats & Metrics',
  category: 'sections',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="12" y1="20" x2="12" y2="10"/>
    <line x1="18" y1="20" x2="18" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="16"/>
  </svg>`,
  description: 'Professional statistics and metrics sections featuring counters, progress bars, achievements, and performance indicators with animation support',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive statistics and metrics component designed for showcasing key performance indicators, achievements, and business metrics. Features multiple layout variants (grid, row, column, cards, minimal, dashboard, infographic, timeline, comparison, featured), animated counters, progress bars, trend indicators, achievement badges, chart integration, and responsive design. Perfect for dashboards, reports, landing pages, and performance showcases.',
    
    keywords: [
      // Primary keywords
      'stats', 'statistics', 'metrics', 'counters', 'performance', 'kpi',
      
      // Statistics keywords
      'statistics-display', 'stat-counter', 'metric-display', 'performance-metrics',
      'key-performance-indicators', 'business-metrics', 'analytics-display', 'data-visualization',
      
      // Counter keywords
      'counter-animation', 'animated-counters', 'number-counter', 'count-up',
      'incrementing-numbers', 'stat-animation', 'counting-animation', 'numerical-display',
      
      // Progress keywords
      'progress-bars', 'progress-indicators', 'completion-bars', 'status-bars',
      'achievement-progress', 'goal-progress', 'percentage-bars', 'loading-bars',
      
      // Achievement keywords
      'achievements', 'badges', 'awards', 'certifications', 'accomplishments',
      'recognition', 'milestones', 'success-indicators', 'trophy-display', 'medal-showcase',
      
      // Performance keywords
      'performance-dashboard', 'kpi-dashboard', 'metrics-dashboard', 'analytics-section',
      'business-intelligence', 'data-insights', 'performance-tracking', 'metric-tracking',
      
      // Business keywords
      'business-stats', 'company-metrics', 'revenue-stats', 'growth-metrics',
      'sales-statistics', 'user-statistics', 'traffic-stats', 'conversion-metrics',
      
      // Dashboard keywords
      'dashboard-stats', 'admin-dashboard', 'executive-dashboard', 'analytics-dashboard',
      'reporting-dashboard', 'metrics-panel', 'control-panel', 'monitor-display',
      
      // Financial keywords
      'financial-metrics', 'revenue-display', 'profit-stats', 'financial-dashboard',
      'economic-indicators', 'financial-performance', 'budget-metrics', 'cost-analysis',
      
      // Technology keywords
      'tech-metrics', 'system-stats', 'server-metrics', 'performance-monitoring',
      'uptime-stats', 'api-metrics', 'database-stats', 'infrastructure-metrics',
      
      // Growth keywords
      'growth-stats', 'expansion-metrics', 'scaling-indicators', 'development-metrics',
      'improvement-stats', 'optimization-metrics', 'efficiency-indicators', 'productivity-stats',
      
      // Comparison keywords
      'metric-comparison', 'stat-comparison', 'performance-comparison', 'benchmark-stats',
      'competitive-metrics', 'comparison-dashboard', 'versus-stats', 'comparative-analysis',
      
      // Timeline keywords
      'stat-timeline', 'metric-timeline', 'performance-timeline', 'progress-timeline',
      'historical-stats', 'trend-analysis', 'time-series', 'chronological-metrics',
      
      // Chart keywords
      'chart-integration', 'graph-display', 'data-charts', 'statistical-charts',
      'metric-charts', 'performance-graphs', 'analytics-charts', 'visualization-charts',
      
      // Trend keywords
      'trend-indicators', 'trend-analysis', 'performance-trends', 'metric-trends',
      'growth-trends', 'statistical-trends', 'data-trends', 'business-trends',
      
      // Real-time keywords
      'real-time-stats', 'live-metrics', 'dynamic-counters', 'real-time-dashboard',
      'live-dashboard', 'streaming-metrics', 'instant-updates', 'live-tracking',
      
      // Industry keywords
      'healthcare-metrics', 'education-stats', 'ecommerce-metrics', 'saas-metrics',
      'marketing-stats', 'sales-metrics', 'hr-metrics', 'operational-metrics',
      
      // Layout keywords
      'stat-layout', 'metric-layout', 'counter-layout', 'dashboard-layout',
      'grid-stats', 'card-stats', 'minimal-stats', 'featured-stats',
      
      // Animation keywords
      'stat-animations', 'counter-animations', 'metric-animations', 'progress-animations',
      'number-animations', 'counting-effects', 'loading-animations', 'entrance-animations',
      
      // Formatting keywords
      'number-formatting', 'stat-formatting', 'metric-formatting', 'currency-display',
      'percentage-display', 'decimal-formatting', 'thousands-separator', 'abbreviation-formatting',
      
      // Color keywords
      'stat-colors', 'metric-colors', 'counter-colors', 'progress-colors',
      'theme-colors', 'brand-colors', 'accent-colors', 'status-colors',
      
      // Mobile keywords
      'mobile-stats', 'responsive-metrics', 'mobile-dashboard', 'responsive-counters',
      'mobile-friendly', 'touch-optimized', 'mobile-charts', 'responsive-progress',
      
      // Accessibility keywords
      'accessible-stats', 'screen-reader-stats', 'keyboard-navigation', 'aria-stats',
      'inclusive-metrics', 'wcag-compliant', 'a11y-dashboard', 'semantic-stats',
      
      // SEO keywords
      'seo-stats', 'structured-data', 'schema-metrics', 'seo-dashboard',
      'search-optimized', 'semantic-markup', 'microdata-stats', 'rich-snippets',
      
      // Performance keywords
      'fast-stats', 'optimized-counters', 'lightweight-metrics', 'performance-stats',
      'quick-loading', 'efficient-dashboard', 'smooth-animations', 'fast-rendering',
      
      // Customization keywords
      'custom-stats', 'configurable-metrics', 'themeable-counters', 'flexible-dashboard',
      'customizable-progress', 'adjustable-stats', 'modular-metrics', 'adaptable-counters',
      
      // Integration keywords
      'api-integration', 'data-integration', 'analytics-integration', 'crm-integration',
      'database-integration', 'third-party-integration', 'webhook-stats', 'automation-metrics'
    ],
    
    useCases: [
      'stats-section', 'metrics-dashboard', 'performance-indicators', 'achievement-showcase',
      'kpi-display', 'business-metrics', 'analytics-section', 'progress-tracking',
      'counter-display', 'milestone-showcase', 'success-metrics', 'growth-stats'
    ],
    
    styles: [
      'modern', 'classic', 'minimal', 'bold', 'corporate',
      'creative', 'tech', 'financial', 'dashboard', 'report'
    ],
    
    variants: [
      // Layout variants
      'grid', 'row', 'column', 'cards', 'minimal',
      'dashboard', 'infographic', 'timeline', 'comparison', 'featured',
      
      // Style variants
      'modern', 'classic', 'minimal', 'bold', 'corporate',
      'creative', 'tech', 'financial', 'dashboard', 'report',
      
      // Theme variants
      'light', 'dark', 'primary', 'success', 'neutral',
      'gradient', 'colorful', 'monochrome',
      
      // Feature variants
      'with-icons', 'with-trends', 'with-progress', 'with-achievements',
      'with-charts', 'with-animation', 'with-counters', 'with-badges'
    ],
    
    difficulty: 'intermediate',
    performance: 'optimized',
    accessibility: 'AAA',
    browserSupport: 'modern',
    
    related: [
      'nx-sections-hero',
      'nx-sections-features'
    ],
    
    intents: [
      'Add stats section',
      'Create metrics dashboard',
      'Add performance indicators',
      'Create KPI display',
      'Add counter section',
      'Create achievement showcase',
      'Add progress tracking',
      'Create business metrics',
      'Add analytics section',
      'Create success metrics',
      'Add growth statistics',
      'Create milestone display',
      'Add trend indicators',
      'Create performance dashboard',
      'Add financial metrics',
      'Create revenue display',
      'Add user statistics',
      'Create traffic metrics',
      'Add conversion tracking',
      'Create engagement stats',
      'Add sales metrics',
      'Create performance tracking',
      'Add system metrics',
      'Create uptime display',
      'Add server statistics',
      'Create monitoring dashboard',
      'Add real-time stats',
      'Create live metrics',
      'Add animated counters',
      'Create counting animation',
      'Add progress bars',
      'Create completion tracking',
      'Add achievement badges',
      'Create award display',
      'Add certification showcase',
      'Create recognition section',
      'Add milestone tracker',
      'Create goal progress',
      'Add comparison metrics',
      'Create benchmark display',
      'Add competitive stats',
      'Create versus metrics',
      'Add timeline stats',
      'Create historical metrics',
      'Add trend analysis',
      'Create time-series display',
      'Add chart integration',
      'Create graph display',
      'Add data visualization',
      'Create analytics charts',
      'Add metric formatting',
      'Create number display',
      'Add currency stats',
      'Create percentage tracking',
      'Add decimal formatting',
      'Create abbreviation display',
      'Add responsive stats',
      'Create mobile metrics',
      'Add touch-friendly dashboard',
      'Create adaptive counters'
    ],
    
    industries: [
      'technology', 'finance', 'healthcare', 'education', 'ecommerce',
      'saas', 'consulting', 'marketing', 'sales', 'hr', 'operations',
      'manufacturing', 'retail', 'media', 'gaming', 'real-estate'
    ],
    
    contentTypes: [
      'business-metrics', 'financial-stats', 'user-analytics', 'performance-data',
      'growth-indicators', 'achievement-data', 'progress-tracking', 'kpi-data',
      'conversion-metrics', 'engagement-stats', 'revenue-data', 'traffic-analytics'
    ]
  },

  // Template & Rendering
  template: statsTemplate,
  
  // Default Props - User-friendly defaults
  defaultProps: {
    title: 'Our Success in Numbers',
    subtitle: 'Key Performance Indicators',
    description: 'Discover the metrics that drive our success and demonstrate our commitment to excellence in everything we do.',
    
    stats: [
      {
        id: 'customers',
        label: 'Happy Customers',
        value: 25000,
        description: 'Satisfied clients worldwide',
        icon: 'users',
        suffix: '+',
        trend: {
          direction: 'up',
          value: '+12%',
          description: 'this month'
        },
        animation: {
          enabled: true,
          duration: 2000,
          countUp: true
        },
        formatting: {
          abbreviate: true,
          thousandsSeparator: ','
        },
        color: 'primary',
        featured: true
      },
      {
        id: 'revenue',
        label: 'Revenue Growth',
        value: 150,
        description: 'Year over year increase',
        icon: 'trending-up',
        suffix: '%',
        trend: {
          direction: 'up',
          value: '+25%',
          description: 'vs last year'
        },
        animation: {
          enabled: true,
          duration: 2500,
          countUp: true
        },
        color: 'success',
        featured: true
      },
      {
        id: 'projects',
        label: 'Projects Completed',
        value: 500,
        description: 'Successful deliveries',
        icon: 'award',
        suffix: '+',
        progress: 85,
        animation: {
          enabled: true,
          duration: 2000,
          countUp: true
        },
        formatting: {
          thousandsSeparator: ','
        },
        color: 'info',
        featured: true
      },
      {
        id: 'satisfaction',
        label: 'Client Satisfaction',
        value: 98.5,
        description: 'Average rating score',
        icon: 'star',
        suffix: '%',
        trend: {
          direction: 'up',
          value: '+2.1%',
          description: 'improvement'
        },
        animation: {
          enabled: true,
          duration: 1500,
          countUp: true
        },
        formatting: {
          decimals: 1
        },
        color: 'warning',
        featured: true
      },
      {
        id: 'uptime',
        label: 'System Uptime',
        value: 99.9,
        description: 'Service availability',
        icon: 'shield',
        suffix: '%',
        progress: 99,
        trend: {
          direction: 'stable',
          description: 'consistent'
        },
        animation: {
          enabled: true,
          duration: 1800,
          countUp: true
        },
        formatting: {
          decimals: 1
        },
        color: 'success'
      },
      {
        id: 'response-time',
        label: 'Response Time',
        value: 2.3,
        description: 'Average in seconds',
        icon: 'clock',
        suffix: 's',
        trend: {
          direction: 'down',
          value: '-15%',
          description: 'improvement'
        },
        animation: {
          enabled: true,
          duration: 2200,
          countUp: true
        },
        formatting: {
          decimals: 1
        },
        color: 'primary'
      }
    ],
    
    achievements: [
      {
        id: 'aws-partner',
        title: 'AWS Advanced Partner',
        description: 'Certified Amazon Web Services Advanced Consulting Partner',
        icon: 'award',
        date: '2024',
        issuer: 'Amazon Web Services',
        category: 'Technology',
        featured: true
      },
      {
        id: 'iso-certification',
        title: 'ISO 27001 Certified',
        description: 'Information Security Management System certification',
        icon: 'shield',
        date: '2023',
        issuer: 'ISO Organization',
        category: 'Security',
        featured: true
      },
      {
        id: 'industry-award',
        title: 'Best Tech Company 2024',
        description: 'Recognized for innovation and customer satisfaction',
        icon: 'star',
        date: '2024',
        issuer: 'Tech Excellence Awards',
        category: 'Recognition',
        featured: true
      },
      {
        id: 'google-partner',
        title: 'Google Cloud Partner',
        description: 'Certified Google Cloud Platform partner',
        icon: 'globe',
        date: '2023',
        issuer: 'Google Cloud',
        category: 'Technology',
        featured: false
      }
    ],
    
    variant: 'grid',
    style: 'modern',
    theme: 'light',
    columnsPerRow: 4,
    showIcons: true,
    showTrends: true,
    showProgress: true,
    showAchievements: true,
    showCharts: false,
    animated: true,
    counterAnimation: true,
    animationDuration: 2000,
    animationDelay: 0,
    enableHover: true,
    realTime: false,
    maxWidth: 'xl',
    centered: true,
    
    spacing: {
      section: 'normal',
      items: 'normal'
    },
    
    responsive: {
      mobile: {
        variant: 'grid',
        columnsPerRow: 2,
        compactView: true
      },
      tablet: {
        columnsPerRow: 3,
        itemSize: 'medium'
      }
    },
    
    comparison: {
      enabled: false,
      period: 'month',
      showDifference: true,
      showPercentage: true
    },
    
    export: {
      enabled: false,
      formats: ['pdf', 'excel'],
      includeCharts: true
    },
    
    optimization: {
      lazyLoad: true,
      memoryLimit: 1000
    },
    
    analytics: {
      trackViews: true,
      trackInteractions: true,
      trackExports: false,
      trackFilters: false
    },
    
    accessibility: {
      announceUpdates: true,
      highContrast: false,
      reducedMotion: false,
      screenReaderOptimized: true
    },
    
    seo: {
      structuredData: true,
      organizationSchema: true,
      achievementSchema: true
    },
    
    sectionId: 'stats'
  },

  // Variants Configuration
  variants: statsVariants,

  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    stats: true,
    achievements: true,
    progress: true,
    trends: true,
    icons: true,
    animations: true,
    charts: true,
    formatting: true,
    responsive: true,
    accessibility: true,
    analytics: true,
    seo: true
  },

  // Technical Specifications
  dependencies: ['tailwindcss', 'lucide-icons', 'counter-animation', 'charts', 'responsive-design'],
  responsive: true,
  requiredProps: [],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'Nexite Platform Metrics',
      subtitle: 'Performance at Scale',
      description: "Discover how Nexite's AI-powered platform delivers exceptional results for businesses worldwide through cutting-edge technology and innovation.",
      
      stats: [
        {
          id: 'websites-generated',
          label: 'Websites Generated',
          value: 100000,
          description: 'AI-powered sites created',
          icon: 'globe',
          suffix: '+',
          trend: {
            direction: 'up',
            value: '+2,500',
            description: 'this week'
          },
          animation: {
            enabled: true,
            duration: 2500,
            countUp: true
          },
          formatting: {
            abbreviate: true,
            thousandsSeparator: ','
          },
          color: 'primary',
          featured: true
        },
        {
          id: 'generation-time',
          label: 'Average Generation Time',
          value: 28,
          description: 'Seconds to create a website',
          icon: 'clock',
          suffix: 's',
          trend: {
            direction: 'down',
            value: '-40%',
            description: 'faster than competitors'
          },
          animation: {
            enabled: true,
            duration: 2000,
            countUp: true
          },
          color: 'success',
          featured: true
        },
        {
          id: 'user-satisfaction',
          label: 'User Satisfaction',
          value: 99.2,
          description: 'Customer happiness score',
          icon: 'star',
          suffix: '%',
          progress: 99,
          trend: {
            direction: 'up',
            value: '+1.8%',
            description: 'this quarter'
          },
          animation: {
            enabled: true,
            duration: 1800,
            countUp: true
          },
          formatting: {
            decimals: 1
          },
          color: 'warning',
          featured: true
        },
        {
          id: 'components-available',
          label: 'Components Available',
          value: 500,
          description: 'Professional templates',
          icon: 'award',
          suffix: '+',
          animation: {
            enabled: true,
            duration: 2200,
            countUp: true
          },
          formatting: {
            thousandsSeparator: ','
          },
          color: 'info',
          featured: true
        },
        {
          id: 'uptime',
          label: 'Platform Uptime',
          value: 99.98,
          description: 'Service reliability',
          icon: 'shield',
          suffix: '%',
          progress: 100,
          trend: {
            direction: 'stable',
            description: 'enterprise-grade'
          },
          animation: {
            enabled: true,
            duration: 1500,
            countUp: true
          },
          formatting: {
            decimals: 2
          },
          color: 'success'
        },
        {
          id: 'api-calls',
          label: 'API Calls Per Month',
          value: 50000000,
          description: 'Platform usage volume',
          icon: 'activity',
          suffix: '+',
          trend: {
            direction: 'up',
            value: '+125%',
            description: 'growth rate'
          },
          animation: {
            enabled: true,
            duration: 3000,
            countUp: true
          },
          formatting: {
            abbreviate: true,
            thousandsSeparator: ','
          },
          color: 'primary'
        }
      ],
      
      achievements: [
        {
          id: 'tech-innovator',
          title: 'Tech Innovator 2024',
          description: 'Recognized for breakthrough AI technology in web development',
          icon: 'lightbulb',
          date: '2024',
          issuer: 'Global Tech Awards',
          category: 'Innovation',
          featured: true
        },
        {
          id: 'fastest-growing',
          title: 'Fastest Growing Startup',
          description: 'Ranked #1 in SaaS category for growth metrics',
          icon: 'trending-up',
          date: '2024',
          issuer: 'Startup Excellence',
          category: 'Growth',
          featured: true
        },
        {
          id: 'customer-choice',
          title: 'Customer Choice Award',
          description: 'Highest rated platform for user satisfaction',
          icon: 'heart',
          date: '2024',
          issuer: 'Customer Review Awards',
          category: 'Satisfaction',
          featured: true
        },
        {
          id: 'ai-excellence',
          title: 'AI Excellence Award',
          description: 'Outstanding achievement in artificial intelligence',
          icon: 'award',
          date: '2024',
          issuer: 'AI Innovation Council',
          category: 'Technology',
          featured: true
        }
      ],
      
      variant: 'grid',
      style: 'modern',
      theme: 'primary',
      columnsPerRow: 3,
      showIcons: true,
      showTrends: true,
      showProgress: true,
      showAchievements: true,
      animated: true,
      counterAnimation: true,
      maxWidth: 'xl',
      
      spacing: {
        section: 'normal',
        items: 'normal'
      },
      
      analytics: {
        trackViews: true,
        trackInteractions: true
      }
    },
    containerClasses: 'min-h-screen bg-background flex flex-col',
    description: 'Professional statistics and metrics section with animated counters, progress tracking, and achievement showcase'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-15',
  tags: ['stats', 'metrics', 'counters', 'achievements', 'performance', 'kpi', 'dashboard', 'analytics']
};

export default statsComponent;

// Export types for external use
export type { 
  StatsProps, 
  StatItem,
  Achievement,
  ChartData,
  StatsVariant, 
  StatsStyle, 
  StatsTheme
} from './types';
export { statsVariants } from './variants';
export { statsTemplate } from './template';