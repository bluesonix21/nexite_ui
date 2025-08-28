/**
 * @fileoverview Animated Progress Tracker component usage examples
 */

import { progressTrackerComponent } from './index';

// Example 1: Onboarding Process
export const onboardingProgress = progressTrackerComponent.template({
  title: 'Welcome Aboard!',
  subtitle: "Let's get you set up in just a few steps",
  tagline: 'Getting Started',
  currentStep: 1,
  layout: {
    type: 'horizontal',
    showConnectors: true,
    connectorStyle: 'solid'
  },
  stepStyle: {
    variant: 'solid',
    shape: 'circle',
    size: 'lg',
    showNumbers: true,
    activeIndicator: 'pulse',
    completeIndicator: 'check'
  },
  animation: {
    enabled: true,
    type: 'scale',
    stagger: 100,
    progressAnimation: true,
    hover: true
  },
  progressBar: {
    show: true,
    position: 'top',
    style: 'gradient',
    showPercentage: true,
    radius: 'full'
  },
  navigation: {
    enabled: true,
    type: 'buttons',
    showButtons: true,
    buttonPosition: 'bottom',
    allowSkip: true,
    allowBackward: true
  },
  theme: 'gradient',
  showSummary: true,
  summary: {
    title: 'Account Setup',
    description: 'Complete your profile to unlock all features',
    showProgress: true,
    showCompletedSteps: true
  },
  steps: [
    {
      id: 'account',
      number: 1,
      title: 'Create Account',
      description: 'Sign up with email',
      icon: '👤',
      status: 'completed',
      completedAt: '2 minutes ago',
      duration: '1 min'
    },
    {
      id: 'profile',
      number: 2,
      title: 'Complete Profile',
      description: 'Add your details',
      icon: '✏️',
      status: 'current',
      progress: 60,
      subSteps: [
        { id: 'name', title: 'Full name', completed: true },
        { id: 'photo', title: 'Profile photo', completed: true },
        { id: 'bio', title: 'Bio', completed: false },
        { id: 'skills', title: 'Skills & interests', completed: false }
      ]
    },
    {
      id: 'preferences',
      number: 3,
      title: 'Set Preferences',
      description: 'Customize your experience',
      icon: '⚙️',
      status: 'upcoming',
      duration: '2 min'
    },
    {
      id: 'team',
      number: 4,
      title: 'Invite Team',
      description: 'Add team members',
      icon: '👥',
      status: 'upcoming',
      badge: 'Optional',
      duration: '3 min'
    },
    {
      id: 'complete',
      number: 5,
      title: 'All Set!',
      description: 'Start exploring',
      icon: '🎉',
      status: 'upcoming',
      duration: '1 min'
    }
  ]
});

// Example 2: Order Tracking Timeline
export const orderTimeline = progressTrackerComponent.template({
  title: 'Order Status',
  subtitle: 'Track your package in real-time',
  currentStep: 'shipped',
  layout: {
    type: 'timeline',
    orientation: 'alternate',
    showConnectors: true,
    connectorStyle: 'dashed'
  },
  stepStyle: {
    variant: 'outline',
    shape: 'circle',
    size: 'md',
    showIcons: true,
    activeIndicator: 'ring'
  },
  animation: {
    enabled: true,
    type: 'slide',
    stagger: 150,
    connectorAnimation: true
  },
  theme: 'light',
  steps: [
    {
      id: 'placed',
      title: 'Order Placed',
      description: 'Your order has been received',
      icon: '📦',
      status: 'completed',
      completedAt: 'March 15, 2024 - 10:30 AM',
      content: 'Order #12345 confirmed'
    },
    {
      id: 'processing',
      title: 'Processing',
      description: 'Preparing your items',
      icon: '⚙️',
      status: 'completed',
      completedAt: 'March 15, 2024 - 2:00 PM',
      content: 'Items picked and packed'
    },
    {
      id: 'shipped',
      title: 'Shipped',
      description: 'On the way to you',
      icon: '🚚',
      status: 'current',
      completedAt: 'March 16, 2024 - 9:00 AM',
      content: 'Tracking: UPS123456789',
      badge: 'In Transit'
    },
    {
      id: 'out-for-delivery',
      title: 'Out for Delivery',
      description: 'Arriving today',
      icon: '📍',
      status: 'upcoming'
    },
    {
      id: 'delivered',
      title: 'Delivered',
      description: 'Package delivered',
      icon: '✅',
      status: 'upcoming'
    }
  ]
});

// Example 3: Product Roadmap
export const productRoadmap = progressTrackerComponent.template({
  title: 'Product Roadmap 2024',
  subtitle: 'Our development journey',
  currentStep: 2,
  layout: {
    type: 'roadmap',
    showConnectors: true,
    connectorStyle: 'gradient'
  },
  stepStyle: {
    variant: 'glass',
    shape: 'square',
    size: 'lg',
    showIcons: true,
    showProgress: true,
    activeIndicator: 'glow'
  },
  animation: {
    enabled: true,
    type: 'wave',
    stagger: 100,
    connectorAnimation: true,
    parallax: true
  },
  progressBar: {
    show: true,
    position: 'bottom',
    style: 'striped',
    showPercentage: true
  },
  theme: 'cosmic',
  backgroundPattern: 'dots',
  steps: [
    {
      id: 'q1',
      title: 'Q1 2024',
      description: 'Foundation & Infrastructure',
      icon: '🏗️',
      status: 'completed',
      progress: 100,
      duration: '3 months',
      subSteps: [
        { id: 'auth', title: 'Authentication system', completed: true },
        { id: 'db', title: 'Database architecture', completed: true },
        { id: 'api', title: 'API development', completed: true }
      ]
    },
    {
      id: 'q2',
      title: 'Q2 2024',
      description: 'Core Features',
      icon: '⚡',
      status: 'completed',
      progress: 100,
      duration: '3 months',
      subSteps: [
        { id: 'dashboard', title: 'User dashboard', completed: true },
        { id: 'analytics', title: 'Analytics engine', completed: true },
        { id: 'notifications', title: 'Notification system', completed: true }
      ]
    },
    {
      id: 'q3',
      title: 'Q3 2024',
      description: 'Advanced Features',
      icon: '🚀',
      status: 'current',
      progress: 65,
      duration: '3 months',
      badge: 'In Progress',
      badgeColor: 'bg-green-500 text-white',
      subSteps: [
        { id: 'ml', title: 'Machine learning integration', completed: true },
        { id: 'automation', title: 'Workflow automation', completed: true },
        { id: 'mobile', title: 'Mobile app', completed: false },
        { id: 'integrations', title: 'Third-party integrations', completed: false }
      ]
    },
    {
      id: 'q4',
      title: 'Q4 2024',
      description: 'Scale & Optimize',
      icon: '📈',
      status: 'upcoming',
      duration: '3 months',
      subSteps: [
        { id: 'performance', title: 'Performance optimization', completed: false },
        { id: 'security', title: 'Security audit', completed: false },
        { id: 'global', title: 'Global expansion', completed: false }
      ]
    }
  ]
});

// Example 4: Circular Progress
export const circularProgress = progressTrackerComponent.template({
  title: 'Project Phases',
  subtitle: 'Agile development cycle',
  currentStep: 3,
  layout: {
    type: 'circular',
    showConnectors: true,
    connectorStyle: 'solid'
  },
  stepStyle: {
    variant: 'gradient',
    shape: 'circle',
    size: 'lg',
    showIcons: true,
    activeIndicator: 'pulse'
  },
  animation: {
    enabled: true,
    type: 'scale',
    stagger: 100,
    hover: true
  },
  theme: 'gradient',
  steps: [
    {
      id: 'planning',
      title: 'Planning',
      icon: '📋',
      gradient: ['#667eea', '#764ba2']
    },
    {
      id: 'design',
      title: 'Design',
      icon: '🎨',
      gradient: ['#f093fb', '#f5576c']
    },
    {
      id: 'development',
      title: 'Development',
      icon: '💻',
      gradient: ['#4facfe', '#00f2fe']
    },
    {
      id: 'testing',
      title: 'Testing',
      icon: '🧪',
      gradient: ['#43e97b', '#38f9d7']
    },
    {
      id: 'deployment',
      title: 'Deployment',
      icon: '🚀',
      gradient: ['#fa709a', '#fee140']
    },
    {
      id: 'monitoring',
      title: 'Monitoring',
      icon: '📊',
      gradient: ['#30cfd0', '#330867']
    }
  ]
});

// Example 5: Course Progress
export const courseProgress = progressTrackerComponent.template({
  title: 'JavaScript Mastery',
  subtitle: 'Your learning journey',
  currentStep: 2,
  layout: {
    type: 'vertical',
    showConnectors: true,
    connectorStyle: 'solid'
  },
  stepStyle: {
    variant: 'solid',
    shape: 'circle',
    size: 'md',
    showNumbers: true,
    showProgress: true
  },
  animation: {
    enabled: true,
    type: 'fade',
    stagger: 100
  },
  navigation: {
    enabled: true,
    type: 'all',
    showButtons: true,
    allowBackward: true,
    allowSkip: false
  },
  progressBar: {
    show: true,
    position: 'top',
    style: 'gradient',
    showPercentage: true,
    gradient: ['#667eea', '#764ba2']
  },
  theme: 'light',
  steps: [
    {
      id: 'basics',
      number: '1',
      title: 'JavaScript Basics',
      description: 'Variables, functions, and data types',
      status: 'completed',
      progress: 100,
      duration: '2 hours',
      content: `
        <ul class="list-disc list-inside space-y-1 text-sm">
          <li>Variables and constants</li>
          <li>Data types and operators</li>
          <li>Functions and scope</li>
          <li>Arrays and objects</li>
        </ul>
      `
    },
    {
      id: 'dom',
      number: '2',
      title: 'DOM Manipulation',
      description: 'Working with HTML elements',
      status: 'completed',
      progress: 100,
      duration: '3 hours',
      content: `
        <ul class="list-disc list-inside space-y-1 text-sm">
          <li>Selecting elements</li>
          <li>Event handling</li>
          <li>Creating and modifying elements</li>
          <li>Animation and transitions</li>
        </ul>
      `
    },
    {
      id: 'async',
      number: '3',
      title: 'Asynchronous JavaScript',
      description: 'Promises, async/await, and APIs',
      status: 'current',
      progress: 45,
      duration: '4 hours',
      badge: 'In Progress',
      content: `
        <ul class="list-disc list-inside space-y-1 text-sm">
          <li>✅ Callbacks</li>
          <li>✅ Promises</li>
          <li>⏳ Async/await</li>
          <li>⏳ Fetch API</li>
        </ul>
      `
    },
    {
      id: 'advanced',
      number: '4',
      title: 'Advanced Concepts',
      description: 'ES6+, modules, and patterns',
      status: 'upcoming',
      duration: '5 hours'
    },
    {
      id: 'project',
      number: '5',
      title: 'Final Project',
      description: 'Build a complete application',
      status: 'upcoming',
      duration: '8 hours',
      badge: 'Required'
    }
  ]
});

// Example 6: Neon Gaming Progress
export const gamingProgress = progressTrackerComponent.template({
  title: '🎮 Level Progress',
  subtitle: 'Unlock new abilities as you advance',
  currentStep: 2,
  layout: {
    type: 'horizontal',
    showConnectors: true,
    connectorStyle: 'animated'
  },
  stepStyle: {
    variant: 'neon',
    shape: 'hexagon',
    size: 'xl',
    showIcons: true,
    activeIndicator: 'glow'
  },
  animation: {
    enabled: true,
    type: 'bounce',
    stagger: 200,
    progressAnimation: true,
    autoAdvance: true,
    autoAdvanceInterval: 8000
  },
  theme: 'neon',
  backgroundPattern: 'grid',
  steps: [
    {
      id: 'novice',
      title: 'Novice',
      icon: '⚔️',
      gradient: ['#00ffff', '#0080ff'],
      tooltip: 'Starting your journey'
    },
    {
      id: 'apprentice',
      title: 'Apprentice',
      icon: '🛡️',
      gradient: ['#00ff00', '#00ff80'],
      tooltip: 'Learning the basics'
    },
    {
      id: 'warrior',
      title: 'Warrior',
      icon: '🗡️',
      gradient: ['#ffff00', '#ff8000'],
      tooltip: 'Mastering combat',
      badge: 'Current',
      badgeColor: 'bg-yellow-500 text-black'
    },
    {
      id: 'champion',
      title: 'Champion',
      icon: '👑',
      gradient: ['#ff00ff', '#ff0080'],
      tooltip: 'Elite fighter'
    },
    {
      id: 'legend',
      title: 'Legend',
      icon: '🏆',
      gradient: ['#ff0000', '#ff0080'],
      tooltip: 'Ultimate achievement'
    }
  ]
});

// AI Usage Examples
export const aiExamples = {
  'I need onboarding progress steps': onboardingProgress,
  'Create order tracking timeline': orderTimeline,
  'Add product roadmap tracker': productRoadmap,
  'Build circular progress indicator': circularProgress,
  'Make course progress tracker': courseProgress,
  'Show gaming level progress': gamingProgress
};