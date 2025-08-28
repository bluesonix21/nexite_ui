/**
 * @fileoverview Timeline Zigzag example configurations
 * Ready-to-use examples for different use cases
 */

import { TimelineZigzagProps } from './types';

/**
 * Company history example
 */
export const companyHistoryExample: TimelineZigzagProps = {
  title: 'Our Story',
  subtitle: 'Since 2010',
  description: 'Building the future, one milestone at a time',
  items: [
    {
      id: 'founding',
      date: '2010',
      title: 'Company Founded',
      description: 'Started in a small garage with big dreams',
      content: 'Two college friends decided to change the world of technology.',
      icon: '🏠',
      status: 'completed',
      tags: ['milestone'],
      stats: [
        { label: 'Founders', value: '2' },
        { label: 'Investment', value: '$10K' }
      ]
    },
    {
      id: 'first-product',
      date: '2012',
      title: 'First Product Launch',
      description: 'Revolutionary software that changed the industry',
      image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1',
      icon: '📱',
      status: 'completed',
      tags: ['product', 'milestone'],
      stats: [
        { label: 'Downloads', value: '100K+' },
        { label: 'Rating', value: '4.8★' }
      ]
    },
    {
      id: 'series-a',
      date: '2015',
      title: 'Series A Funding',
      description: 'Secured major investment for expansion',
      icon: '💰',
      status: 'completed',
      highlight: true,
      tags: ['funding', 'milestone'],
      stats: [
        { label: 'Raised', value: '$5M' },
        { label: 'Investors', value: '8' }
      ]
    },
    {
      id: 'global',
      date: '2018',
      title: 'Global Expansion',
      description: 'Opened offices in 10 countries',
      image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1',
      icon: '🌍',
      status: 'completed',
      tags: ['expansion'],
      stats: [
        { label: 'Countries', value: '10' },
        { label: 'Employees', value: '500+' }
      ]
    },
    {
      id: 'unicorn',
      date: '2021',
      title: 'Unicorn Status',
      description: 'Reached $1B valuation',
      icon: '🦄',
      status: 'completed',
      highlight: true,
      tags: ['milestone', 'funding'],
      stats: [
        { label: 'Valuation', value: '$1B+' },
        { label: 'Users', value: '10M+' }
      ]
    },
    {
      id: 'ipo',
      date: '2024',
      title: 'IPO Launch',
      description: 'Going public on NASDAQ',
      icon: '📈',
      status: 'active',
      tags: ['milestone'],
      cta: {
        text: 'Learn More',
        href: '#',
        variant: 'primary'
      }
    },
    {
      id: 'future',
      date: '2025',
      title: 'Next Chapter',
      description: 'AI-powered future',
      icon: '🚀',
      status: 'upcoming',
      tags: ['future']
    }
  ],
  variant: 'zigzag',
  style: 'elegant',
  connectorStyle: 'gradient',
  showDates: true,
  showIcons: true,
  animated: true,
  showProgress: true,
  progress: 85
};

/**
 * Product roadmap example
 */
export const productRoadmapExample: TimelineZigzagProps = {
  title: 'Product Roadmap',
  subtitle: '2024',
  description: 'Exciting features and improvements coming your way',
  items: [
    {
      id: 'q1-2024',
      date: 'Q1 2024',
      title: 'Performance Improvements',
      description: '3x faster load times and optimized workflows',
      icon: '⚡',
      status: 'completed',
      tags: ['performance', 'backend'],
      stats: [
        { label: 'Speed', value: '+300%' },
        { label: 'Efficiency', value: '+250%' }
      ]
    },
    {
      id: 'q2-2024',
      date: 'Q2 2024',
      title: 'AI Integration',
      description: 'Smart features powered by machine learning',
      icon: '🤖',
      status: 'active',
      tags: ['AI', 'feature'],
      author: {
        name: 'Product Team',
        role: 'Engineering',
        avatar: 'https://i.pravatar.cc/150?img=8'
      }
    },
    {
      id: 'q3-2024',
      date: 'Q3 2024',
      title: 'Mobile App Launch',
      description: 'Native iOS and Android applications',
      icon: '📱',
      status: 'upcoming',
      tags: ['mobile', 'feature'],
      cta: {
        text: 'Join Beta',
        href: '#',
        variant: 'primary'
      }
    },
    {
      id: 'q4-2024',
      date: 'Q4 2024',
      title: 'Enterprise Features',
      description: 'Advanced tools for large organizations',
      icon: '🏢',
      status: 'upcoming',
      tags: ['enterprise', 'feature']
    }
  ],
  variant: 'roadmap',
  style: 'modern',
  connectorStyle: 'dashed',
  showDates: true,
  showIcons: true,
  animated: true,
  filters: {
    enabled: true,
    categories: ['performance', 'AI', 'mobile', 'enterprise', 'feature']
  }
};

/**
 * Project timeline example
 */
export const projectTimelineExample: TimelineZigzagProps = {
  title: 'Project Timeline',
  description: 'Website redesign project phases',
  items: [
    {
      id: 'research',
      date: 'Week 1-2',
      title: 'Research & Discovery',
      description: 'User research and competitive analysis',
      icon: '🔍',
      status: 'completed',
      tags: ['research'],
      stats: [
        { label: 'Interviews', value: '25' },
        { label: 'Surveys', value: '500' }
      ]
    },
    {
      id: 'design',
      date: 'Week 3-6',
      title: 'Design Phase',
      description: 'Creating wireframes and mockups',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5',
      icon: '🎨',
      status: 'completed',
      tags: ['design'],
      author: {
        name: 'Design Team',
        avatar: 'https://i.pravatar.cc/150?img=20'
      }
    },
    {
      id: 'development',
      date: 'Week 7-12',
      title: 'Development',
      description: 'Building the new website',
      icon: '💻',
      status: 'active',
      tags: ['development'],
      stats: [
        { label: 'Progress', value: '65%' },
        { label: 'Sprints', value: '3/5' }
      ]
    },
    {
      id: 'testing',
      date: 'Week 13-14',
      title: 'Testing & QA',
      description: 'Comprehensive testing across all devices',
      icon: '🧪',
      status: 'upcoming',
      tags: ['testing']
    },
    {
      id: 'launch',
      date: 'Week 15',
      title: 'Launch',
      description: 'Go live with the new website',
      icon: '🚀',
      status: 'upcoming',
      highlight: true,
      tags: ['milestone'],
      cta: {
        text: 'Notify Me',
        href: '#',
        variant: 'primary'
      }
    }
  ],
  variant: 'left',
  style: 'minimal',
  connectorStyle: 'solid',
  showDates: true,
  showIcons: true,
  showImages: true,
  animated: true,
  showProgress: true,
  progress: 60
};

/**
 * Educational journey example
 */
export const educationalJourneyExample: TimelineZigzagProps = {
  title: 'Learning Path',
  subtitle: 'Full Stack Development',
  description: 'Your journey to becoming a full stack developer',
  items: [
    {
      id: 'html-css',
      date: 'Month 1',
      title: 'HTML & CSS Fundamentals',
      description: 'Master the basics of web structure and styling',
      icon: '🎨',
      status: 'completed',
      tags: ['frontend', 'basics'],
      stats: [
        { label: 'Modules', value: '12' },
        { label: 'Projects', value: '5' }
      ]
    },
    {
      id: 'javascript',
      date: 'Month 2-3',
      title: 'JavaScript Mastery',
      description: 'Learn modern JavaScript and ES6+',
      icon: '⚡',
      status: 'completed',
      tags: ['frontend', 'programming']
    },
    {
      id: 'react',
      date: 'Month 4-5',
      title: 'React Framework',
      description: 'Build dynamic user interfaces',
      icon: '⚛️',
      status: 'active',
      tags: ['frontend', 'framework']
    },
    {
      id: 'backend',
      date: 'Month 6-7',
      title: 'Backend Development',
      description: 'Node.js, Express, and databases',
      icon: '🔧',
      status: 'upcoming',
      tags: ['backend', 'api']
    },
    {
      id: 'deployment',
      date: 'Month 8',
      title: 'DevOps & Deployment',
      description: 'Deploy applications to production',
      icon: '☁️',
      status: 'upcoming',
      tags: ['devops', 'deployment']
    }
  ],
  variant: 'centered',
  style: 'creative',
  connectorStyle: 'animated',
  showDates: true,
  showIcons: true,
  animated: true,
  cardStyle: {
    shadow: 'xl',
    rounded: 'xl',
    padding: 'lg'
  }
};

/**
 * Career progression example
 */
export const careerProgressionExample: TimelineZigzagProps = {
  title: 'Career Journey',
  description: 'Professional growth and achievements',
  items: [
    {
      id: 'intern',
      date: '2018',
      title: 'Software Engineering Intern',
      description: 'Started career at TechCorp',
      icon: '👨‍💻',
      status: 'completed',
      tags: ['position']
    },
    {
      id: 'junior',
      date: '2019',
      title: 'Junior Developer',
      description: 'First full-time position',
      icon: '💼',
      status: 'completed',
      tags: ['position', 'promotion']
    },
    {
      id: 'mid',
      date: '2021',
      title: 'Mid-Level Developer',
      description: 'Led multiple projects',
      icon: '📈',
      status: 'completed',
      tags: ['position', 'promotion'],
      stats: [
        { label: 'Projects', value: '8' },
        { label: 'Team Size', value: '5' }
      ]
    },
    {
      id: 'senior',
      date: '2023',
      title: 'Senior Developer',
      description: 'Technical leadership role',
      icon: '🎯',
      status: 'active',
      highlight: true,
      tags: ['position', 'promotion', 'current']
    },
    {
      id: 'lead',
      date: '2025',
      title: 'Tech Lead',
      description: 'Next career goal',
      icon: '🚀',
      status: 'upcoming',
      tags: ['goal']
    }
  ],
  variant: 'milestone',
  style: 'corporate',
  connectorStyle: 'solid',
  showDates: true,
  showIcons: true,
  animated: true
};

/**
 * All examples export
 */
export const timelineZigzagExamples = {
  companyHistory: companyHistoryExample,
  productRoadmap: productRoadmapExample,
  projectTimeline: projectTimelineExample,
  educationalJourney: educationalJourneyExample,
  careerProgression: careerProgressionExample
};