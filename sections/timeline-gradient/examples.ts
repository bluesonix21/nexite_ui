/**
 * @fileoverview Gradient Timeline component usage examples
 */

import { gradientTimelineComponent } from './index';

// Example 1: Product Development Timeline
export const productTimeline = gradientTimelineComponent.template({
  title: 'Product Evolution',
  subtitle: 'Our journey from idea to market leader',
  tagline: 'Development Milestones',
  variant: 'alternating',
  theme: 'gradient',
  cardStyle: 'glass',
  line: {
    style: 'gradient',
    width: 'medium',
    glow: true,
    particles: true
  },
  node: {
    shape: 'circle',
    size: 'lg',
    style: 'gradient',
    showIcons: true
  },
  animation: {
    enabled: true,
    type: 'fade',
    stagger: 150,
    drawLine: true,
    parallax: true
  },
  background: {
    type: 'dots',
    opacity: 0.05
  },
  showDates: true,
  showTags: true,
  showProgress: true,
  events: [
    {
      title: 'Concept & Ideation',
      description: 'Initial brainstorming and market research to validate the product concept.',
      date: 'January 2023',
      timeLabel: 'Q1',
      type: 'milestone',
      icon: 'rocket',
      gradient: ['#667eea', '#764ba2'],
      tags: ['Research', 'Planning'],
      status: 'completed',
      progress: 100
    },
    {
      title: 'MVP Development',
      description: 'Built the minimum viable product with core features and functionality.',
      date: 'March 2023',
      timeLabel: 'Q1',
      type: 'release',
      icon: 'release',
      gradient: ['#f093fb', '#f5576c'],
      tags: ['Development', 'Testing'],
      status: 'completed',
      progress: 100,
      links: [
        { text: 'View Release Notes', url: '#', icon: 'link' }
      ]
    },
    {
      title: 'Beta Launch',
      description: 'Released beta version to early adopters for feedback and testing.',
      date: 'June 2023',
      timeLabel: 'Q2',
      type: 'event',
      icon: 'flag',
      gradient: ['#4facfe', '#00f2fe'],
      tags: ['Launch', 'Beta'],
      status: 'completed',
      progress: 100,
      featured: true
    },
    {
      title: 'Public Launch',
      description: 'Official product launch with full feature set and marketing campaign.',
      date: 'September 2023',
      timeLabel: 'Q3',
      type: 'announcement',
      icon: 'announcement',
      gradient: ['#43e97b', '#38f9d7'],
      tags: ['Launch', 'Marketing'],
      status: 'current',
      progress: 75,
      featured: true
    },
    {
      title: 'Version 2.0',
      description: 'Major update with AI integration and advanced analytics.',
      date: 'December 2023',
      timeLabel: 'Q4',
      type: 'update',
      icon: 'update',
      gradient: ['#fa709a', '#fee140'],
      tags: ['AI', 'Analytics'],
      status: 'upcoming',
      progress: 30
    },
    {
      title: 'Global Expansion',
      description: 'Expanding to international markets with localization support.',
      date: 'March 2024',
      timeLabel: 'Q1 2024',
      type: 'milestone',
      icon: 'milestone',
      gradient: ['#30cfd0', '#330867'],
      tags: ['Expansion', 'International'],
      status: 'upcoming',
      progress: 0
    }
  ]
});

// Example 2: Company History Timeline
export const companyTimeline = gradientTimelineComponent.template({
  title: 'Our Story',
  subtitle: 'From startup to industry leader',
  variant: 'vertical',
  orientation: 'center',
  theme: 'light',
  cardStyle: 'bordered',
  line: {
    style: 'solid',
    width: 'thick',
    pulse: true
  },
  node: {
    shape: 'hexagon',
    size: 'md',
    style: 'solid',
    showNumbers: true
  },
  animation: {
    enabled: true,
    type: 'slide',
    stagger: 200
  },
  events: [
    {
      title: 'Company Founded',
      description: 'Started in a garage with a vision to revolutionize the industry.',
      date: '2015',
      type: 'milestone',
      status: 'completed'
    },
    {
      title: 'First Investment',
      description: 'Secured $2M seed funding from leading VCs.',
      date: '2016',
      type: 'achievement',
      status: 'completed'
    },
    {
      title: '100 Employees',
      description: 'Reached our first major team milestone.',
      date: '2018',
      type: 'milestone',
      status: 'completed'
    },
    {
      title: 'Series B Funding',
      description: 'Raised $50M to accelerate growth and expansion.',
      date: '2020',
      type: 'achievement',
      status: 'completed',
      featured: true
    },
    {
      title: 'IPO',
      description: 'Successfully went public on NASDAQ.',
      date: '2023',
      type: 'milestone',
      status: 'completed',
      featured: true
    }
  ]
});

// Example 3: Roadmap Timeline - Horizontal
export const roadmapTimeline = gradientTimelineComponent.template({
  title: '2024 Roadmap',
  subtitle: 'What we\'re building next',
  variant: 'horizontal',
  theme: 'cosmic',
  cardStyle: 'gradient',
  line: {
    style: 'animated',
    width: 'thick',
    glow: true
  },
  node: {
    shape: 'diamond',
    size: 'lg',
    style: 'glow',
    showIcons: true
  },
  animation: {
    enabled: true,
    type: 'scale',
    stagger: 100
  },
  background: {
    type: 'waves',
    opacity: 0.1,
    animated: true
  },
  events: [
    {
      title: 'Q1: Foundation',
      description: 'Core infrastructure improvements',
      date: 'Q1 2024',
      icon: 'milestone',
      gradient: ['#667eea', '#764ba2'],
      status: 'completed'
    },
    {
      title: 'Q2: AI Features',
      description: 'Advanced AI capabilities',
      date: 'Q2 2024',
      icon: 'rocket',
      gradient: ['#f093fb', '#f5576c'],
      status: 'current'
    },
    {
      title: 'Q3: Mobile App',
      description: 'Native iOS and Android apps',
      date: 'Q3 2024',
      icon: 'release',
      gradient: ['#4facfe', '#00f2fe'],
      status: 'upcoming'
    },
    {
      title: 'Q4: Enterprise',
      description: 'Enterprise features and SSO',
      date: 'Q4 2024',
      icon: 'achievement',
      gradient: ['#43e97b', '#38f9d7'],
      status: 'upcoming'
    }
  ]
});

// Example 4: Event Timeline - Curved
export const eventTimeline = gradientTimelineComponent.template({
  title: 'Conference Schedule',
  subtitle: 'DevCon 2024 - Day 1',
  variant: 'curved',
  theme: 'neon',
  cardStyle: 'glass',
  line: {
    style: 'glow',
    width: 'medium',
    particles: true
  },
  node: {
    shape: 'star',
    size: 'md',
    style: 'pulse',
    showIcons: true
  },
  animation: {
    enabled: true,
    type: 'glow',
    stagger: 200
  },
  background: {
    type: 'circuit',
    opacity: 0.05
  },
  showTimeLabels: true,
  events: [
    {
      title: 'Registration & Coffee',
      date: 'March 15',
      timeLabel: '8:00 AM',
      icon: 'event',
      color: '#00ffff'
    },
    {
      title: 'Opening Keynote',
      description: 'The Future of Development',
      date: 'March 15',
      timeLabel: '9:00 AM',
      icon: 'announcement',
      color: '#ff00ff',
      featured: true
    },
    {
      title: 'Workshop: AI Integration',
      description: 'Hands-on session with GPT-4',
      date: 'March 15',
      timeLabel: '10:30 AM',
      icon: 'rocket',
      color: '#ffff00'
    },
    {
      title: 'Lunch Break',
      date: 'March 15',
      timeLabel: '12:30 PM',
      icon: 'clock',
      color: '#00ff00'
    },
    {
      title: 'Panel Discussion',
      description: 'Industry leaders share insights',
      date: 'March 15',
      timeLabel: '2:00 PM',
      icon: 'event',
      color: '#ff6600'
    }
  ]
});

// Example 5: Process Timeline - Branched
export const processTimeline = gradientTimelineComponent.template({
  title: 'Development Process',
  subtitle: 'From idea to deployment',
  variant: 'branched',
  theme: 'rainbow',
  cardStyle: 'minimal',
  node: {
    shape: 'square',
    size: 'sm',
    style: 'outline',
    showNumbers: true
  },
  animation: {
    enabled: true,
    type: 'fade',
    stagger: 100
  },
  showProgress: true,
  events: [
    {
      title: 'Planning',
      description: 'Requirements gathering and analysis',
      date: 'Week 1-2',
      progress: 100,
      status: 'completed'
    },
    {
      title: 'Design',
      description: 'UI/UX design and prototyping',
      date: 'Week 3-4',
      progress: 100,
      status: 'completed'
    },
    {
      title: 'Development',
      description: 'Code implementation',
      date: 'Week 5-8',
      progress: 75,
      status: 'current'
    },
    {
      title: 'Testing',
      description: 'QA and bug fixes',
      date: 'Week 9-10',
      progress: 20,
      status: 'upcoming'
    },
    {
      title: 'Deployment',
      description: 'Production release',
      date: 'Week 11',
      progress: 0,
      status: 'upcoming'
    },
    {
      title: 'Monitoring',
      description: 'Post-launch support',
      date: 'Ongoing',
      progress: 0,
      status: 'upcoming'
    }
  ]
});

// Example 6: Achievement Timeline - Spiral
export const achievementTimeline = gradientTimelineComponent.template({
  title: '✨ Achievements Unlocked',
  variant: 'spiral',
  theme: 'cosmic',
  cardStyle: 'glass',
  line: {
    style: 'animated',
    glow: true
  },
  node: {
    shape: 'circle',
    size: 'xl',
    style: 'gradient',
    showIcons: true
  },
  animation: {
    enabled: true,
    type: 'scale',
    stagger: 300
  },
  background: {
    type: 'mesh',
    opacity: 0.2,
    animated: true
  },
  events: [
    {
      title: 'First Customer',
      date: '2020',
      icon: 'star',
      gradient: ['#667eea', '#764ba2']
    },
    {
      title: '1K Users',
      date: '2021',
      icon: 'users',
      gradient: ['#f093fb', '#f5576c']
    },
    {
      title: '$1M Revenue',
      date: '2022',
      icon: 'achievement',
      gradient: ['#4facfe', '#00f2fe'],
      featured: true
    },
    {
      title: 'Award Winner',
      date: '2023',
      icon: 'trophy',
      gradient: ['#43e97b', '#38f9d7']
    },
    {
      title: 'Global Launch',
      date: '2024',
      icon: 'rocket',
      gradient: ['#fa709a', '#fee140'],
      featured: true
    }
  ]
});

// AI Usage Examples
export const aiExamples = {
  'I need a product timeline': productTimeline,
  'Create company history': companyTimeline,
  'Add roadmap timeline': roadmapTimeline,
  'Build event schedule': eventTimeline,
  'Show process timeline': processTimeline,
  'Display achievements': achievementTimeline
};