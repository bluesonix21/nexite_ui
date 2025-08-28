/**
 * @fileoverview Header Bold component examples
 * Comprehensive examples showcasing different bold header configurations
 */

import { HeaderBoldProps } from './types';

/**
 * Sports brand header
 */
export const sportsBrandHeader: HeaderBoldProps = {
  logo: {
    text: 'SPORTMAX',
    tagline: 'UNLEASH YOUR POTENTIAL',
    icon: '⚡',
    size: 'huge',
    style: 'impact',
    animation: 'slam'
  },
  navigation: [
    { 
      label: 'GEAR', 
      url: '/gear',
      icon: '🏋️',
      badge: { text: 'NEW', style: 'new', animated: true },
      submenu: [
        { label: 'Running', url: '/running', icon: '🏃', featured: true },
        { label: 'Training', url: '/training', icon: '💪' },
        { label: 'Basketball', url: '/basketball', icon: '🏀' },
        { label: 'Football', url: '/football', icon: '⚽' }
      ]
    },
    { 
      label: 'APPAREL', 
      url: '/apparel',
      icon: '👕',
      hoverEffect: 'punch'
    },
    { 
      label: 'SALE', 
      url: '/sale',
      icon: '🔥',
      highlighted: true,
      badge: { text: '70% OFF', style: 'sale', animated: true }
    },
    { 
      label: 'ATHLETES', 
      url: '/athletes',
      icon: '🏆'
    },
    { 
      label: 'CLUB', 
      url: '/club',
      icon: '⭐'
    }
  ],
  cta: {
    text: 'JOIN THE TEAM',
    url: '/join',
    style: 'gradient',
    size: 'huge',
    icon: '💪',
    animation: 'pulse',
    arrow: true
  },
  promo: {
    enabled: true,
    text: '⚡ FLASH SALE',
    highlight: 'UP TO 70% OFF',
    cta: {
      text: 'SHOP NOW',
      url: '/flash-sale'
    },
    timer: {
      enabled: true,
      endDate: '2024-12-31',
      text: 'ENDS IN'
    },
    style: 'gradient',
    animated: true
  },
  variant: 'sports',
  style: 'gradient',
  theme: 'vibrant',
  socialProof: {
    enabled: true,
    text: 'PRO ATHLETES TRUST US',
    count: 10000,
    icon: '🏅'
  },
  urgency: {
    sale: {
      enabled: true,
      percentage: 70,
      text: 'BIGGEST SALE EVER'
    }
  }
};

/**
 * Gaming platform header
 */
export const gamingPlatformHeader: HeaderBoldProps = {
  logo: {
    text: 'GAMEZONE',
    icon: '🎮',
    size: 'huge',
    style: 'explosive',
    animation: 'shake'
  },
  navigation: [
    { 
      label: 'GAMES', 
      url: '/games',
      icon: '🎯',
      badge: { text: 'HOT', style: 'hot', animated: true }
    },
    { 
      label: 'TOURNAMENTS', 
      url: '/tournaments',
      icon: '🏆',
      badge: { text: '$10K PRIZE', style: 'limited', animated: true }
    },
    { 
      label: 'STREAMING', 
      url: '/streaming',
      icon: '📺',
      highlighted: true
    },
    { 
      label: 'COMMUNITY', 
      url: '/community',
      icon: '👥'
    },
    { 
      label: 'SHOP', 
      url: '/shop',
      icon: '🛒'
    }
  ],
  cta: {
    text: 'PLAY NOW',
    url: '/play',
    style: 'neon',
    size: 'huge',
    icon: '🚀',
    animation: 'shake',
    urgency: 'FREE TO PLAY!'
  },
  promo: {
    enabled: true,
    text: '🎮 WEEKEND TOURNAMENT',
    highlight: '$10,000 PRIZE POOL',
    cta: {
      text: 'REGISTER',
      url: '/tournament'
    },
    style: 'gradient',
    animated: true
  },
  variant: 'gaming',
  style: 'neon',
  theme: 'dark',
  effects: {
    shadow: true,
    glow: true,
    gradient: true,
    particles: true
  },
  urgency: {
    viewers: {
      enabled: true,
      count: 5234,
      text: 'PLAYERS ONLINE'
    }
  }
};

/**
 * Fitness gym header
 */
export const fitnessGymHeader: HeaderBoldProps = {
  logo: {
    text: 'POWERFIT',
    tagline: 'NO PAIN NO GAIN',
    icon: '💪',
    size: 'huge',
    style: 'stamp',
    animation: 'bounce'
  },
  navigation: [
    { 
      label: 'PROGRAMS', 
      url: '/programs',
      icon: '📋',
      submenu: [
        { label: 'Weight Loss', url: '/weight-loss', icon: '🔥', featured: true },
        { label: 'Muscle Gain', url: '/muscle', icon: '💪' },
        { label: 'CrossFit', url: '/crossfit', icon: '⚡' },
        { label: 'Cardio', url: '/cardio', icon: '🏃' }
      ]
    },
    { 
      label: 'TRAINERS', 
      url: '/trainers',
      icon: '🏋️'
    },
    { 
      label: 'CLASSES', 
      url: '/classes',
      icon: '🎯',
      badge: { text: 'NEW', style: 'new' }
    },
    { 
      label: 'NUTRITION', 
      url: '/nutrition',
      icon: '🥗'
    },
    { 
      label: 'RESULTS', 
      url: '/results',
      icon: '📈'
    }
  ],
  cta: {
    text: 'START FREE TRIAL',
    url: '/trial',
    style: 'impact',
    size: 'huge',
    icon: '🔥',
    animation: 'pulse',
    arrow: true,
    urgency: '7 DAYS FREE!'
  },
  secondaryCTA: {
    text: 'BOOK CONSULTATION',
    url: '/consultation',
    style: 'outline'
  },
  variant: 'fitness',
  style: 'solid',
  theme: 'contrast',
  socialProof: {
    enabled: true,
    text: 'MEMBERS TRANSFORMED',
    count: 25000,
    icon: '💪'
  },
  urgency: {
    stock: {
      enabled: true,
      count: 3,
      text: 'SPOTS LEFT TODAY'
    }
  }
};

/**
 * Energy drink header
 */
export const energyDrinkHeader: HeaderBoldProps = {
  logo: {
    text: 'VOLTAGE',
    icon: '⚡',
    size: 'huge',
    style: 'explosive',
    animation: 'shake'
  },
  navigation: [
    { label: 'FLAVORS', url: '/flavors', icon: '🍊' },
    { label: 'ENERGY', url: '/energy', icon: '⚡' },
    { label: 'ATHLETES', url: '/athletes', icon: '🏆' },
    { label: 'EVENTS', url: '/events', icon: '🎪' },
    { label: 'SHOP', url: '/shop', icon: '🛒' }
  ],
  cta: {
    text: 'GET ENERGIZED',
    url: '/shop',
    style: 'explosive',
    size: 'huge',
    icon: '⚡',
    animation: 'shake'
  },
  promo: {
    enabled: true,
    text: '⚡ EXTREME ENERGY',
    highlight: 'BUY 2 GET 1 FREE',
    style: 'gradient',
    animated: true
  },
  variant: 'action',
  style: 'explosive',
  theme: 'vibrant',
  effects: {
    shadow: true,
    glow: true,
    gradient: true,
    pattern: true,
    particles: true
  }
};

/**
 * Action sports header
 */
export const actionSportsHeader: HeaderBoldProps = {
  logo: {
    text: 'EXTREME',
    tagline: 'PUSH YOUR LIMITS',
    icon: '🏂',
    size: 'huge',
    style: 'impact'
  },
  navigation: [
    { 
      label: 'GEAR', 
      url: '/gear',
      icon: '🎿',
      submenu: [
        { label: 'Snowboard', url: '/snowboard', icon: '🏂' },
        { label: 'Skateboard', url: '/skateboard', icon: '🛹' },
        { label: 'BMX', url: '/bmx', icon: '🚴' },
        { label: 'Surf', url: '/surf', icon: '🏄' }
      ]
    },
    { label: 'VIDEOS', url: '/videos', icon: '📹' },
    { label: 'EVENTS', url: '/events', icon: '🏆' },
    { label: 'TEAM', url: '/team', icon: '👥' },
    { label: 'SPONSORS', url: '/sponsors', icon: '🤝' }
  ],
  cta: {
    text: 'WATCH LIVE',
    url: '/live',
    style: 'gradient',
    size: 'large',
    icon: '📺',
    animation: 'pulse'
  },
  variant: 'action',
  style: 'gradient',
  theme: 'dark'
};

/**
 * Bold startup header
 */
export const boldStartupHeader: HeaderBoldProps = {
  logo: {
    text: 'DISRUPTOR',
    tagline: 'BREAK THE RULES',
    size: 'large',
    style: 'impact',
    animation: 'slam'
  },
  navigation: [
    { label: 'PRODUCT', url: '/product', icon: '🚀' },
    { label: 'FEATURES', url: '/features', icon: '✨' },
    { label: 'PRICING', url: '/pricing', icon: '💰' },
    { label: 'ABOUT', url: '/about', icon: '🎯' },
    { label: 'BLOG', url: '/blog', icon: '📝' }
  ],
  cta: {
    text: 'LAUNCH NOW',
    url: '/signup',
    style: 'impact',
    size: 'large',
    icon: '🚀',
    animation: 'bounce',
    urgency: 'LIMITED BETA ACCESS'
  },
  variant: 'default',
  style: 'impact',
  theme: 'contrast',
  socialProof: {
    enabled: true,
    text: 'STARTUPS LAUNCHED',
    count: 1000,
    icon: '🚀'
  }
};

/**
 * Sale-focused header
 */
export const saleFocusedHeader: HeaderBoldProps = {
  logo: {
    text: 'MEGASALE',
    icon: '🏷️',
    size: 'huge',
    style: 'explosive',
    animation: 'bounce'
  },
  navigation: [
    { 
      label: 'DEALS', 
      url: '/deals',
      icon: '🔥',
      badge: { text: 'HOT', style: 'hot', animated: true }
    },
    { 
      label: 'CLEARANCE', 
      url: '/clearance',
      icon: '💥',
      badge: { text: '80% OFF', style: 'sale', animated: true }
    },
    { label: 'NEW', url: '/new', icon: '✨' },
    { label: 'BRANDS', url: '/brands', icon: '🏪' },
    { label: 'CATEGORIES', url: '/categories', icon: '📦' }
  ],
  cta: {
    text: 'SHOP SALE',
    url: '/sale',
    style: 'explosive',
    size: 'huge',
    icon: '🛒',
    animation: 'shake',
    urgency: 'ENDS TONIGHT!'
  },
  promo: {
    enabled: true,
    text: '💥 MEGA CLEARANCE',
    highlight: 'UP TO 80% OFF',
    timer: {
      enabled: true,
      endDate: '2024-12-25'
    },
    style: 'gradient',
    animated: true
  },
  variant: 'default',
  style: 'explosive',
  theme: 'vibrant',
  urgency: {
    stock: {
      enabled: true,
      count: 15,
      text: 'items left'
    },
    viewers: {
      enabled: true,
      count: 342
    },
    sale: {
      enabled: true,
      percentage: 80,
      text: 'FINAL HOURS'
    }
  }
};

/**
 * Music festival header
 */
export const musicFestivalHeader: HeaderBoldProps = {
  logo: {
    text: 'LOUDEST',
    tagline: 'MUSIC FESTIVAL 2024',
    icon: '🎸',
    size: 'huge',
    style: 'explosive',
    animation: 'shake'
  },
  navigation: [
    { label: 'LINEUP', url: '/lineup', icon: '🎤' },
    { label: 'TICKETS', url: '/tickets', icon: '🎫', badge: { text: 'SELLING FAST', style: 'hot', animated: true } },
    { label: 'SCHEDULE', url: '/schedule', icon: '📅' },
    { label: 'MAP', url: '/map', icon: '🗺️' },
    { label: 'INFO', url: '/info', icon: 'ℹ️' }
  ],
  cta: {
    text: 'GET TICKETS',
    url: '/tickets',
    style: 'neon',
    size: 'huge',
    icon: '🎫',
    animation: 'pulse',
    urgency: 'ALMOST SOLD OUT!'
  },
  promo: {
    enabled: true,
    text: '🎸 3-DAY FESTIVAL',
    highlight: '100+ ARTISTS',
    style: 'gradient',
    animated: true
  },
  variant: 'action',
  style: 'neon',
  theme: 'dark',
  effects: {
    glow: true,
    particles: true
  }
};

/**
 * Boxing gym header
 */
export const boxingGymHeader: HeaderBoldProps = {
  logo: {
    text: 'KNOCKOUT',
    tagline: 'BOXING GYM',
    icon: '🥊',
    size: 'huge',
    style: 'stamp',
    animation: 'slam'
  },
  navigation: [
    { label: 'TRAINING', url: '/training', icon: '🥊' },
    { label: 'COACHES', url: '/coaches', icon: '👨‍🏫' },
    { label: 'SCHEDULE', url: '/schedule', icon: '📅' },
    { label: 'MEMBERSHIP', url: '/membership', icon: '💳' },
    { label: 'CHAMPIONS', url: '/champions', icon: '🏆' }
  ],
  cta: {
    text: 'TRAIN LIKE A CHAMPION',
    url: '/join',
    style: 'solid',
    size: 'huge',
    icon: '🥊',
    animation: 'pulse'
  },
  variant: 'fitness',
  style: 'solid',
  theme: 'contrast',
  typography: {
    font: 'impact',
    size: 'huge',
    transform: 'uppercase',
    weight: 'black'
  }
};

/**
 * Motorcycle brand header
 */
export const motorcycleBrandHeader: HeaderBoldProps = {
  logo: {
    text: 'THUNDER',
    tagline: 'RIDE WILD',
    icon: '🏍️',
    size: 'huge',
    style: 'impact',
    animation: 'slam'
  },
  navigation: [
    { label: 'BIKES', url: '/bikes', icon: '🏍️' },
    { label: 'GEAR', url: '/gear', icon: '🪖' },
    { label: 'PARTS', url: '/parts', icon: '⚙️' },
    { label: 'RIDES', url: '/rides', icon: '🛣️' },
    { label: 'DEALERS', url: '/dealers', icon: '📍' }
  ],
  cta: {
    text: 'BUILD YOUR RIDE',
    url: '/customize',
    style: 'gradient',
    size: 'large',
    icon: '🔧',
    animation: 'bounce'
  },
  variant: 'action',
  style: 'gradient',
  theme: 'dark',
  effects: {
    shadow: true,
    gradient: true
  }
};

/**
 * AI usage examples mapping for different business contexts
 */
export const headerBoldAIUsageExamples = {
  sports: {
    context: 'Sports brand website',
    aiPrompt: 'Create a bold header for sports brand with urgency',
    expectedContent: 'large CTAs, sale badges, countdown timer, athlete imagery',
    businessValue: 'high conversion, urgency creation, brand energy'
  },
  
  gaming: {
    context: 'Gaming platform',
    aiPrompt: 'Design an explosive header for gaming site',
    expectedContent: 'neon effects, tournament info, player count, animated elements',
    businessValue: 'engagement, excitement, community building'
  },
  
  fitness: {
    context: 'Fitness gym website',
    aiPrompt: 'Build a powerful header for gym with social proof',
    expectedContent: 'transformation stats, trial offers, trainer info, class schedules',
    businessValue: 'trust building, conversion, motivation'
  },
  
  sale: {
    context: 'E-commerce sale event',
    aiPrompt: 'Create urgent sale header with countdown',
    expectedContent: 'timer, stock counter, percentage off, flash sale banner',
    businessValue: 'urgency, scarcity, immediate action'
  },
  
  startup: {
    context: 'Bold startup landing',
    aiPrompt: 'Design disruptive header for startup',
    expectedContent: 'impact typography, beta access, social proof, bold CTA',
    businessValue: 'differentiation, early adoption, buzz creation'
  }
};

/**
 * Performance metrics for bold headers
 */
export const headerBoldPerformanceMetrics = {
  loadTime: '< 200ms initial render',
  animationFPS: '60fps consistent',
  ctaResponseTime: '< 50ms click response',
  mobileMenuAnimation: '< 300ms open',
  countdownAccuracy: 'Real-time updates',
  stockCounterSync: 'Live data connection',
  accessibility: 'WCAG AA compliant',
  browserSupport: 'Modern browsers',
  mobilePerformance: 'GPU accelerated',
  conversionOptimized: 'A/B tested design'
};