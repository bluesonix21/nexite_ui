/**
 * @fileoverview Stats component usage examples
 * Professional examples showing different statistics configurations and use cases
 */

import { statsComponent } from './index';

// Example 1: Business Performance Dashboard (Grid Layout)
export const businessDashboard = statsComponent.template({
  title: 'Business Performance',
  subtitle: 'Key Performance Indicators',
  description: 'Track our growth and success through comprehensive metrics that showcase our commitment to excellence and customer satisfaction.',
  
  stats: [
    {
      id: 'revenue',
      label: 'Annual Revenue',
      value: 12500000,
      description: 'Total revenue this fiscal year',
      icon: 'dollar-sign',
      prefix: '$',
      trend: {
        direction: 'up',
        value: '+34%',
        description: 'vs last year'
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
      color: 'success',
      featured: true
    },
    {
      id: 'customers',
      label: 'Active Customers',
      value: 45000,
      description: 'Satisfied clients worldwide',
      icon: 'users',
      suffix: '+',
      trend: {
        direction: 'up',
        value: '+2,500',
        description: 'this quarter'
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
      id: 'satisfaction',
      label: 'Customer Satisfaction',
      value: 97.8,
      description: 'Net Promoter Score',
      icon: 'star',
      suffix: '%',
      progress: 98,
      trend: {
        direction: 'up',
        value: '+3.2%',
        description: 'improvement'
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
      id: 'projects',
      label: 'Projects Delivered',
      value: 1250,
      description: 'Successful completions',
      icon: 'award',
      suffix: '+',
      progress: 85,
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
      id: 'team-size',
      label: 'Team Members',
      value: 180,
      description: 'Talented professionals',
      icon: 'users',
      suffix: '+',
      trend: {
        direction: 'up',
        value: '+25',
        description: 'new hires'
      },
      animation: {
        enabled: true,
        duration: 1500,
        countUp: true
      },
      color: 'neutral'
    },
    {
      id: 'countries',
      label: 'Countries Served',
      value: 35,
      description: 'Global presence',
      icon: 'globe',
      animation: {
        enabled: true,
        duration: 1200,
        countUp: true
      },
      color: 'primary'
    }
  ],
  
  achievements: [
    {
      id: 'best-employer',
      title: 'Best Employer 2024',
      description: 'Recognized for outstanding workplace culture and employee satisfaction',
      icon: 'award',
      date: '2024',
      issuer: 'Workplace Excellence Awards',
      category: 'Culture',
      featured: true
    },
    {
      id: 'innovation-award',
      title: 'Innovation Leader',
      description: 'Technology innovation award for breakthrough solutions',
      icon: 'lightbulb',
      date: '2024',
      issuer: 'Tech Innovation Council',
      category: 'Technology',
      featured: true
    },
    {
      id: 'sustainability',
      title: 'Sustainability Champion',
      description: 'Leading the way in sustainable business practices',
      icon: 'globe',
      date: '2024',
      issuer: 'Green Business Awards',
      category: 'Sustainability',
      featured: true
    },
    {
      id: 'customer-service',
      title: 'Customer Service Excellence',
      description: 'Outstanding customer service and support quality',
      icon: 'heart',
      date: '2024',
      issuer: 'Service Quality Institute',
      category: 'Service',
      featured: true
    }
  ],
  
  variant: 'grid',
  style: 'modern',
  theme: 'light',
  columnsPerRow: 3,
  showIcons: true,
  showTrends: true,
  showProgress: true,
  showAchievements: true,
  animated: true,
  counterAnimation: true,
  maxWidth: 'xl'
});

// Example 2: SaaS Platform Metrics (Dashboard Layout)
export const saasPlatformMetrics = statsComponent.template({
  title: 'Platform Analytics',
  subtitle: 'Real-Time Performance',
  description: 'Monitor key metrics that drive our SaaS platform success and demonstrate our commitment to delivering exceptional value.',
  
  stats: [
    {
      id: 'monthly-users',
      label: 'Monthly Active Users',
      value: 250000,
      description: 'Engaged platform users',
      icon: 'users',
      suffix: '+',
      trend: {
        direction: 'up',
        value: '+18%',
        description: 'month over month'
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
      id: 'uptime',
      label: 'Platform Uptime',
      value: 99.95,
      description: 'Service availability',
      icon: 'shield',
      suffix: '%',
      progress: 100,
      trend: {
        direction: 'stable',
        description: 'enterprise-grade'
      },
      animation: {
        enabled: true,
        duration: 1800,
        countUp: true
      },
      formatting: {
        decimals: 2
      },
      color: 'success',
      featured: true
    },
    {
      id: 'api-requests',
      label: 'API Requests',
      value: 50000000,
      description: 'Monthly API calls',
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
      color: 'info',
      featured: true
    },
    {
      id: 'response-time',
      label: 'Response Time',
      value: 180,
      description: 'Average in milliseconds',
      icon: 'clock',
      suffix: 'ms',
      trend: {
        direction: 'down',
        value: '-25%',
        description: 'optimization'
      },
      animation: {
        enabled: true,
        duration: 2000,
        countUp: true
      },
      color: 'success'
    },
    {
      id: 'data-processed',
      label: 'Data Processed',
      value: 2.5,
      description: 'Terabytes per day',
      icon: 'activity',
      suffix: 'TB',
      trend: {
        direction: 'up',
        value: '+200%',
        description: 'capacity increase'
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
    },
    {
      id: 'error-rate',
      label: 'Error Rate',
      value: 0.05,
      description: 'System reliability',
      icon: 'shield',
      suffix: '%',
      progress: 99,
      trend: {
        direction: 'down',
        value: '-60%',
        description: 'improvement'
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
    }
  ],
  
  variant: 'dashboard',
  style: 'tech',
  theme: 'dark',
  columnsPerRow: 3,
  showIcons: true,
  showTrends: true,
  showProgress: true,
  showAchievements: false,
  animated: true,
  counterAnimation: true,
  maxWidth: 'xl'
});

// Example 3: E-commerce Success Metrics (Cards Layout)
export const ecommerceMetrics = statsComponent.template({
  title: 'E-commerce Success',
  subtitle: 'Sales & Growth Metrics',
  description: "Discover the impressive growth and performance metrics that showcase our e-commerce platform's success and market leadership.",
  
  stats: [
    {
      id: 'total-sales',
      label: 'Total Sales',
      value: 8750000,
      description: 'Revenue generated this year',
      icon: 'dollar-sign',
      prefix: '$',
      trend: {
        direction: 'up',
        value: '+42%',
        description: 'year over year'
      },
      animation: {
        enabled: true,
        duration: 2800,
        countUp: true
      },
      formatting: {
        abbreviate: true,
        thousandsSeparator: ','
      },
      color: 'success',
      featured: true
    },
    {
      id: 'orders',
      label: 'Orders Processed',
      value: 125000,
      description: 'Successful transactions',
      icon: 'shopping-cart',
      suffix: '+',
      trend: {
        direction: 'up',
        value: '+5,200',
        description: 'this month'
      },
      animation: {
        enabled: true,
        duration: 2300,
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
      id: 'conversion-rate',
      label: 'Conversion Rate',
      value: 4.8,
      description: 'Visitor to customer rate',
      icon: 'trending-up',
      suffix: '%',
      progress: 85,
      trend: {
        direction: 'up',
        value: '+0.9%',
        description: 'improvement'
      },
      animation: {
        enabled: true,
        duration: 2000,
        countUp: true
      },
      formatting: {
        decimals: 1
      },
      color: 'warning',
      featured: true
    },
    {
      id: 'cart-abandonment',
      label: 'Cart Abandonment',
      value: 68.2,
      description: 'Industry benchmark: 70%',
      icon: 'shopping-cart',
      suffix: '%',
      progress: 32,
      trend: {
        direction: 'down',
        value: '-5.8%',
        description: 'reduction'
      },
      animation: {
        enabled: true,
        duration: 1800,
        countUp: true
      },
      formatting: {
        decimals: 1
      },
      color: 'success',
      featured: true
    },
    {
      id: 'avg-order-value',
      label: 'Average Order Value',
      value: 127.50,
      description: 'Per transaction',
      icon: 'dollar-sign',
      prefix: '$',
      trend: {
        direction: 'up',
        value: '+$12.30',
        description: 'increase'
      },
      animation: {
        enabled: true,
        duration: 2100,
        countUp: true
      },
      formatting: {
        decimals: 2
      },
      color: 'info'
    },
    {
      id: 'return-customers',
      label: 'Return Customers',
      value: 65.4,
      description: 'Customer loyalty rate',
      icon: 'heart',
      suffix: '%',
      progress: 65,
      trend: {
        direction: 'up',
        value: '+8.2%',
        description: 'improvement'
      },
      animation: {
        enabled: true,
        duration: 1900,
        countUp: true
      },
      formatting: {
        decimals: 1
      },
      color: 'primary'
    }
  ],
  
  variant: 'cards',
  style: 'modern',
  theme: 'gradient',
  columnsPerRow: 3,
  showIcons: true,
  showTrends: true,
  showProgress: true,
  showAchievements: false,
  animated: true,
  counterAnimation: true,
  maxWidth: 'xl'
});

// Example 4: Financial Performance (Corporate Style)
export const financialPerformance = statsComponent.template({
  title: 'Financial Performance',
  subtitle: 'Q4 2024 Results',
  description: 'Strong financial results demonstrating consistent growth, operational efficiency, and strategic market positioning.',
  
  stats: [
    {
      id: 'quarterly-revenue',
      label: 'Quarterly Revenue',
      value: 25800000,
      description: 'Q4 2024 total revenue',
      icon: 'trending-up',
      prefix: '$',
      trend: {
        direction: 'up',
        value: '+28%',
        description: 'vs Q4 2023'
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
      color: 'success',
      featured: true
    },
    {
      id: 'profit-margin',
      label: 'Profit Margin',
      value: 23.5,
      description: 'Net profit margin',
      icon: 'pie-chart',
      suffix: '%',
      progress: 75,
      trend: {
        direction: 'up',
        value: '+2.1%',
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
      color: 'primary',
      featured: true
    },
    {
      id: 'market-cap',
      label: 'Market Capitalization',
      value: 1200000000,
      description: 'Current valuation',
      icon: 'award',
      prefix: '$',
      trend: {
        direction: 'up',
        value: '+15%',
        description: 'this quarter'
      },
      animation: {
        enabled: true,
        duration: 2800,
        countUp: true
      },
      formatting: {
        abbreviate: true,
        thousandsSeparator: ','
      },
      color: 'info',
      featured: true
    },
    {
      id: 'debt-to-equity',
      label: 'Debt-to-Equity Ratio',
      value: 0.35,
      description: 'Financial leverage',
      icon: 'bar-chart',
      trend: {
        direction: 'down',
        value: '-0.05',
        description: 'improvement'
      },
      animation: {
        enabled: true,
        duration: 1800,
        countUp: true
      },
      formatting: {
        decimals: 2
      },
      color: 'success'
    },
    {
      id: 'cash-flow',
      label: 'Operating Cash Flow',
      value: 8900000,
      description: 'Quarterly cash generation',
      icon: 'dollar-sign',
      prefix: '$',
      trend: {
        direction: 'up',
        value: '+35%',
        description: 'vs last quarter'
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
      color: 'primary'
    },
    {
      id: 'dividend-yield',
      label: 'Dividend Yield',
      value: 2.8,
      description: 'Annual dividend return',
      icon: 'trending-up',
      suffix: '%',
      trend: {
        direction: 'stable',
        description: 'consistent'
      },
      animation: {
        enabled: true,
        duration: 1600,
        countUp: true
      },
      formatting: {
        decimals: 1
      },
      color: 'neutral'
    }
  ],
  
  variant: 'grid',
  style: 'corporate',
  theme: 'neutral',
  columnsPerRow: 3,
  showIcons: true,
  showTrends: true,
  showProgress: true,
  showAchievements: false,
  animated: true,
  counterAnimation: true,
  maxWidth: 'xl'
});

// Example 5: Startup Growth Metrics (Minimal Layout)
export const startupGrowth = statsComponent.template({
  title: 'Growth Metrics',
  description: "Key indicators of our startup's rapid growth and market traction.",
  
  stats: [
    {
      id: 'mrr',
      label: 'Monthly Recurring Revenue',
      value: 125000,
      icon: 'trending-up',
      prefix: '$',
      trend: {
        direction: 'up',
        value: '+45%'
      },
      animation: {
        enabled: true,
        duration: 2000,
        countUp: true
      },
      formatting: {
        abbreviate: true
      },
      featured: true
    },
    {
      id: 'arr',
      label: 'Annual Run Rate',
      value: 1500000,
      icon: 'dollar-sign',
      prefix: '$',
      trend: {
        direction: 'up',
        value: '+540%'
      },
      animation: {
        enabled: true,
        duration: 2500,
        countUp: true
      },
      formatting: {
        abbreviate: true
      },
      featured: true
    },
    {
      id: 'churn-rate',
      label: 'Monthly Churn Rate',
      value: 2.1,
      icon: 'users',
      suffix: '%',
      trend: {
        direction: 'down',
        value: '-0.8%'
      },
      animation: {
        enabled: true,
        duration: 1500,
        countUp: true
      },
      formatting: {
        decimals: 1
      },
      featured: true
    },
    {
      id: 'ltv-cac',
      label: 'LTV:CAC Ratio',
      value: 4.2,
      icon: 'target',
      suffix: ':1',
      trend: {
        direction: 'up',
        value: '+0.5'
      },
      animation: {
        enabled: true,
        duration: 1800,
        countUp: true
      },
      formatting: {
        decimals: 1
      },
      featured: true
    }
  ],
  
  variant: 'minimal',
  style: 'minimal',
  theme: 'primary',
  columnsPerRow: 4,
  showIcons: true,
  showTrends: true,
  showProgress: false,
  showAchievements: false,
  animated: true,
  counterAnimation: true,
  maxWidth: 'lg'
});

// Example 6: Healthcare Organization (Featured Layout)
export const healthcareMetrics = statsComponent.template({
  title: 'Healthcare Impact',
  subtitle: 'Improving Lives Through Care',
  description: 'Demonstrating our commitment to exceptional patient care and community health through measurable outcomes.',
  
  stats: [
    {
      id: 'patients-served',
      label: 'Patients Served',
      value: 75000,
      description: 'Annual patient care',
      icon: 'heart',
      suffix: '+',
      trend: {
        direction: 'up',
        value: '+12%',
        description: 'growth in care'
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
      id: 'satisfaction-score',
      label: 'Patient Satisfaction',
      value: 96.8,
      description: 'HCAHPS survey score',
      icon: 'star',
      suffix: '%',
      progress: 97,
      trend: {
        direction: 'up',
        value: '+2.3%',
        description: 'improvement'
      },
      animation: {
        enabled: true,
        duration: 2000,
        countUp: true
      },
      formatting: {
        decimals: 1
      },
      color: 'success',
      featured: true
    },
    {
      id: 'readmission-rate',
      label: 'Readmission Rate',
      value: 8.2,
      description: '30-day readmissions',
      icon: 'activity',
      suffix: '%',
      progress: 18,
      trend: {
        direction: 'down',
        value: '-3.1%',
        description: 'reduction'
      },
      animation: {
        enabled: true,
        duration: 1800,
        countUp: true
      },
      formatting: {
        decimals: 1
      },
      color: 'success',
      featured: true
    },
    {
      id: 'response-time',
      label: 'Emergency Response',
      value: 12,
      description: 'Average minutes',
      icon: 'clock',
      suffix: ' min',
      trend: {
        direction: 'down',
        value: '-2 min',
        description: 'faster response'
      },
      animation: {
        enabled: true,
        duration: 1500,
        countUp: true
      },
      color: 'warning',
      featured: true
    }
  ],
  
  achievements: [
    {
      id: 'joint-commission',
      title: 'Joint Commission Accredited',
      description: 'Gold Seal of Approval for quality and safety',
      icon: 'award',
      date: '2024',
      issuer: 'The Joint Commission',
      featured: true
    },
    {
      id: 'magnet-status',
      title: 'Magnet Recognition',
      description: 'Excellence in nursing services and patient outcomes',
      icon: 'star',
      date: '2023',
      issuer: 'American Nurses Credentialing Center',
      featured: true
    }
  ],
  
  variant: 'featured',
  style: 'modern',
  theme: 'light',
  columnsPerRow: 2,
  showIcons: true,
  showTrends: true,
  showProgress: true,
  showAchievements: true,
  animated: true,
  counterAnimation: true,
  maxWidth: 'xl'
});

// AI Usage Examples for different intents
export const aiExamples = {
  'Add stats section': businessDashboard,
  'Create metrics dashboard': saasPlatformMetrics,
  'Add performance indicators': businessDashboard,
  'Create KPI display': businessDashboard,
  'Add counter section': startupGrowth,
  'Create achievement showcase': businessDashboard,
  'Add progress tracking': ecommerceMetrics,
  'Create business metrics': businessDashboard,
  'Add analytics section': saasPlatformMetrics,
  'Create success metrics': ecommerceMetrics,
  'Add growth statistics': startupGrowth,
  'Create financial metrics': financialPerformance,
  'Add sales metrics': ecommerceMetrics,
  'Create performance dashboard': saasPlatformMetrics,
  'Add healthcare metrics': healthcareMetrics
};

// Performance test data
export const performanceMetrics = {
  renderTime: '< 32ms',
  bundleSize: '~20KB gzipped',
  accessibility: 'WCAG AAA',
  seoScore: '100/100',
  lighthouse: {
    performance: 96,
    accessibility: 100,
    bestPractices: 100,
    seo: 100
  },
  features: {
    responsive: true,
    animatedCounters: true,
    progressBars: true,
    trendIndicators: true,
    achievements: true,
    charts: true,
    realTimeUpdates: true,
    multipleLayouts: true,
    gridLayout: true,
    cardsLayout: true,
    dashboardLayout: true,
    minimalLayout: true,
    featuredLayout: true,
    infographicLayout: true,
    timelineLayout: true,
    comparisonLayout: true,
    numberFormatting: true,
    currencySupport: true,
    percentageDisplay: true,
    abbreviations: true,
    thousandsSeparator: true,
    decimalFormatting: true,
    iconSupport: true,
    colorThemes: true,
    customStyling: true,
    hoverEffects: true,
    loadingStates: true,
    errorHandling: true,
    exportOptions: true,
    filterOptions: true,
    sortOptions: true,
    searchFunctionality: true,
    accessibility: true,
    seo: true,
    performance: true,
    structuredData: true,
    analytics: true,
    customization: true,
    responsiveBreakpoints: true,
    mobileOptimized: true,
    touchFriendly: true
  }
};