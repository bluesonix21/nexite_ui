/**
 * @fileoverview Scroll Progress example configurations
 * Ready-to-use examples for different use cases
 */

import { ScrollProgressProps } from './types';

/**
 * Article reading progress
 */
export const articleReadingExample: ScrollProgressProps = {
  position: 'top',
  style: 'gradient',
  target: 'document',
  animation: 'smooth',
  size: 'medium',
  showPercentage: true,
  percentagePosition: 'inline',
  gradient: true,
  gradientColors: ['#06B6D4', '#3B82F6', '#8B5CF6'],
  showReadingTime: true,
  wordsPerMinute: 200,
  hideOnScrollUp: false,
  autoHide: true,
  autoHideDelay: 2000,
  shadow: true,
  shadowIntensity: 'medium',
  rounded: 'none',
  milestones: [
    {
      position: 25,
      icon: '📖',
      tooltip: 'Introduction Complete'
    },
    {
      position: 50,
      icon: '⭐',
      tooltip: 'Halfway Through'
    },
    {
      position: 75,
      icon: '🎯',
      tooltip: 'Key Points Covered'
    },
    {
      position: 100,
      icon: '✅',
      tooltip: 'Article Complete'
    }
  ],
  showMilestones: true,
  pulseOnMilestone: true
};

/**
 * Documentation navigation with chapters
 */
export const documentationNavExample: ScrollProgressProps = {
  position: 'left',
  style: 'segmented',
  target: 'document',
  animation: 'smooth',
  size: 'thick',
  showPercentage: false,
  showSections: true,
  sections: [
    {
      id: 'intro',
      title: 'Introduction',
      selector: '#introduction',
      color: 'bg-blue-500'
    },
    {
      id: 'setup',
      title: 'Setup',
      selector: '#setup',
      color: 'bg-green-500'
    },
    {
      id: 'api',
      title: 'API Reference',
      selector: '#api',
      color: 'bg-purple-500'
    },
    {
      id: 'examples',
      title: 'Examples',
      selector: '#examples',
      color: 'bg-orange-500'
    },
    {
      id: 'faq',
      title: 'FAQ',
      selector: '#faq',
      color: 'bg-pink-500'
    }
  ],
  showChapters: true,
  chapters: [
    {
      id: 'ch-intro',
      title: '1. Introduction',
      selector: '#introduction'
    },
    {
      id: 'ch-setup',
      title: '2. Installation & Setup',
      selector: '#setup'
    },
    {
      id: 'ch-api',
      title: '3. API Reference',
      selector: '#api'
    },
    {
      id: 'ch-examples',
      title: '4. Code Examples',
      selector: '#examples'
    },
    {
      id: 'ch-faq',
      title: '5. FAQ & Support',
      selector: '#faq'
    }
  ],
  smoothScroll: true,
  scrollDuration: 600,
  sticky: true,
  offset: 100
};

/**
 * Minimal blog progress
 */
export const minimalBlogExample: ScrollProgressProps = {
  position: 'bottom',
  style: 'minimal',
  target: 'document',
  animation: 'smooth',
  size: 'thin',
  showPercentage: false,
  showMilestones: false,
  hideOnScrollUp: true,
  shadow: false,
  rounded: 'none',
  blurBackdrop: false
};

/**
 * Neon gaming progress
 */
export const neonGamingExample: ScrollProgressProps = {
  position: 'top',
  style: 'neon',
  target: 'document',
  animation: 'elastic',
  size: 'thick',
  showPercentage: true,
  percentagePosition: 'floating',
  gradient: false,
  colors: {
    start: '#00FFFF',
    end: '#FF00FF',
    background: '#000000',
    text: '#00FFFF'
  },
  shadow: true,
  shadowIntensity: 'heavy',
  rounded: 'full',
  pulseOnMilestone: true,
  soundOnComplete: true,
  soundUrl: '/sounds/level-complete.mp3',
  milestones: [
    {
      position: 20,
      label: 'Level 1',
      icon: '🎮',
      color: 'text-cyan-400'
    },
    {
      position: 40,
      label: 'Level 2',
      icon: '🎯',
      color: 'text-blue-400'
    },
    {
      position: 60,
      label: 'Level 3',
      icon: '⚡',
      color: 'text-purple-400'
    },
    {
      position: 80,
      label: 'Level 4',
      icon: '🔥',
      color: 'text-pink-400'
    },
    {
      position: 100,
      label: 'Boss',
      icon: '👑',
      color: 'text-yellow-400'
    }
  ],
  showMilestones: true
};

/**
 * Circular progress indicator
 */
export const circularProgressExample: ScrollProgressProps = {
  position: 'circular',
  style: 'gradient',
  target: 'document',
  animation: 'smooth',
  size: 'medium',
  showPercentage: true,
  gradient: true,
  gradientColors: ['#10B981', '#3B82F6', '#8B5CF6'],
  shadow: true,
  shadowIntensity: 'heavy',
  autoHide: false,
  pulseOnMilestone: true,
  milestones: [
    { position: 100, icon: '✓' }
  ],
  showMilestones: true
};

/**
 * Wave animation progress
 */
export const waveAnimationExample: ScrollProgressProps = {
  position: 'top',
  style: 'waves',
  target: 'document',
  animation: 'smooth',
  size: 'thick',
  showPercentage: true,
  percentagePosition: 'inline',
  gradient: true,
  gradientColors: ['#60A5FA', '#A78BFA', '#F472B6'],
  shadow: true,
  shadowIntensity: 'medium',
  rounded: 'sm',
  blurBackdrop: true
};

/**
 * Dot indicator progress
 */
export const dotIndicatorExample: ScrollProgressProps = {
  position: 'bottom',
  style: 'dots',
  target: 'document',
  animation: 'spring',
  size: 'medium',
  showPercentage: false,
  showSections: true,
  sections: [
    {
      id: 'section1',
      title: 'Section 1',
      selector: '#section1'
    },
    {
      id: 'section2',
      title: 'Section 2',
      selector: '#section2'
    },
    {
      id: 'section3',
      title: 'Section 3',
      selector: '#section3'
    },
    {
      id: 'section4',
      title: 'Section 4',
      selector: '#section4'
    },
    {
      id: 'section5',
      title: 'Section 5',
      selector: '#section5'
    }
  ],
  shadow: false,
  rounded: 'full'
};

/**
 * Tutorial progress with tooltips
 */
export const tutorialProgressExample: ScrollProgressProps = {
  position: 'top',
  style: 'linear',
  target: 'container',
  targetSelector: '.tutorial-content',
  animation: 'smooth',
  size: 'thick',
  showPercentage: true,
  percentagePosition: 'tooltip',
  colors: {
    start: '#10B981',
    end: '#10B981',
    background: '#E5E7EB',
    text: '#111827'
  },
  showMilestones: true,
  milestones: [
    {
      position: 0,
      label: 'Start',
      icon: '🏁',
      tooltip: 'Begin Tutorial'
    },
    {
      position: 33,
      label: 'Step 1',
      icon: '1️⃣',
      tooltip: 'Basic Concepts'
    },
    {
      position: 66,
      label: 'Step 2',
      icon: '2️⃣',
      tooltip: 'Advanced Features'
    },
    {
      position: 100,
      label: 'Complete',
      icon: '🎉',
      tooltip: 'Tutorial Complete!'
    }
  ],
  showReadingTime: true,
  wordsPerMinute: 150,
  shadow: true,
  shadowIntensity: 'light',
  rounded: 'md',
  sticky: true,
  autoHide: false
};

/**
 * Portfolio page scroll
 */
export const portfolioScrollExample: ScrollProgressProps = {
  position: 'right',
  style: 'glow',
  target: 'document',
  animation: 'elastic',
  size: 'medium',
  showPercentage: false,
  gradient: true,
  gradientColors: ['#F59E0B', '#EF4444', '#EC4899', '#8B5CF6'],
  shadow: true,
  shadowIntensity: 'heavy',
  rounded: 'full',
  hideOnScrollUp: false,
  showSections: true,
  sections: [
    {
      id: 'hero',
      title: 'Hero',
      selector: '#hero',
      color: 'bg-yellow-500'
    },
    {
      id: 'about',
      title: 'About',
      selector: '#about',
      color: 'bg-red-500'
    },
    {
      id: 'work',
      title: 'Work',
      selector: '#work',
      color: 'bg-pink-500'
    },
    {
      id: 'contact',
      title: 'Contact',
      selector: '#contact',
      color: 'bg-purple-500'
    }
  ],
  pulseOnMilestone: true,
  milestones: [
    { position: 25, icon: '👋' },
    { position: 50, icon: '💼' },
    { position: 75, icon: '🎨' },
    { position: 100, icon: '📧' }
  ],
  showMilestones: true
};

/**
 * All examples export
 */
export const scrollProgressExamples = {
  articleReading: articleReadingExample,
  documentationNav: documentationNavExample,
  minimalBlog: minimalBlogExample,
  neonGaming: neonGamingExample,
  circularProgress: circularProgressExample,
  waveAnimation: waveAnimationExample,
  dotIndicator: dotIndicatorExample,
  tutorialProgress: tutorialProgressExample,
  portfolioScroll: portfolioScrollExample
};