/**
 * @fileoverview Timeline component examples
 * Comprehensive examples showcasing different timeline configurations and use cases
 */

import { TimelineProps, TimelineEvent, ProcessStep, TimelineMilestone, CompanyPhase } from './types';

/**
 * Company history timeline example
 */
export const companyHistoryTimeline: TimelineProps = {
  title: "Our Journey",
  subtitle: "Company History",
  description: "From a small startup to a leading technology company, discover the key milestones that shaped our story.",
  variant: "alternating",
  style: "corporate",
  theme: "light",
  type: "events",
  showDates: true,
  showIcons: true,
  showImages: true,
  showDescriptions: true,
  showMetrics: true,
  showPeople: true,
  animated: true,
  events: [
    {
      id: "founding",
      title: "Company Founded",
      subtitle: "The Beginning",
      description: "Started in a small garage with a vision to revolutionize the technology industry through innovative solutions.",
      date: "2010-03-15",
      type: "milestone",
      status: "completed",
      priority: "high",
      icon: "milestone",
      color: "blue",
      image: {
        src: "/api/placeholder/400/200",
        alt: "Company founding photo",
        caption: "Our founders in the original garage office"
      },
      location: "San Francisco, CA",
      people: [
        {
          name: "John Smith",
          role: "Co-Founder & CEO",
          avatar: "/api/placeholder/40/40"
        },
        {
          name: "Jane Doe",
          role: "Co-Founder & CTO",
          avatar: "/api/placeholder/40/40"
        }
      ],
      metrics: [
        {
          label: "Initial Investment",
          value: "$10K",
          trend: "up"
        },
        {
          label: "Team Size",
          value: "2",
          trend: "neutral"
        }
      ],
      highlights: [
        "Developed the initial product concept",
        "Secured seed funding from family and friends",
        "Built the first prototype"
      ]
    },
    {
      id: "first-product",
      title: "Product Launch",
      subtitle: "Beta Release",
      description: "Launched our first product to a select group of beta users, receiving valuable feedback that shaped our future development.",
      date: "2011-08-22",
      type: "launch",
      status: "completed",
      priority: "high",
      icon: "launch",
      color: "green",
      image: {
        src: "/api/placeholder/400/200",
        alt: "First product launch event"
      },
      metrics: [
        {
          label: "Beta Users",
          value: "500",
          trend: "up"
        },
        {
          label: "User Rating",
          value: "4.2",
          trend: "up"
        }
      ],
      highlights: [
        "50% user adoption rate",
        "Featured in TechCrunch",
        "Positive user feedback"
      ]
    },
    {
      id: "series-a",
      title: "Series A Funding",
      subtitle: "$2M Raised",
      description: "Secured our first major funding round to accelerate product development and expand our team.",
      date: "2012-12-10",
      type: "funding",
      status: "completed",
      priority: "critical",
      icon: "funding",
      color: "purple",
      metrics: [
        {
          label: "Funding Amount",
          value: "$2M",
          trend: "up"
        },
        {
          label: "Team Growth",
          value: "15",
          trend: "up"
        }
      ],
      highlights: [
        "Led by Venture Capital Partners",
        "Expanded engineering team",
        "Opened new office space"
      ]
    },
    {
      id: "expansion",
      title: "International Expansion",
      subtitle: "Global Reach",
      description: "Expanded operations to Europe and Asia, establishing offices in London and Tokyo.",
      date: "2015-06-18",
      type: "expansion",
      status: "completed",
      priority: "high",
      icon: "expansion",
      color: "orange",
      image: {
        src: "/api/placeholder/400/200",
        alt: "International office opening"
      },
      location: "London, UK & Tokyo, Japan",
      metrics: [
        {
          label: "Global Users",
          value: "50K",
          trend: "up"
        },
        {
          label: "Countries",
          value: "25",
          trend: "up"
        }
      ]
    },
    {
      id: "acquisition",
      title: "Strategic Acquisition",
      subtitle: "Major Milestone",
      description: "Acquired by Tech Giant Corp for $500M, marking a new chapter in our growth story.",
      date: "2020-11-30",
      type: "achievement",
      status: "completed",
      priority: "critical",
      icon: "achievement",
      color: "gold",
      metrics: [
        {
          label: "Acquisition Value",
          value: "$500M",
          trend: "up"
        },
        {
          label: "Employees",
          value: "500",
          trend: "up"
        }
      ]
    }
  ],
  enableFiltering: true,
  filterOptions: [
    { value: "all", label: "All Events", count: 5 },
    { value: "milestone", label: "Milestones", count: 2 },
    { value: "funding", label: "Funding", count: 1 },
    { value: "launch", label: "Launches", count: 1 },
    { value: "expansion", label: "Expansion", count: 1 }
  ],
  analytics: {
    trackEventClicks: true,
    trackNavigation: true,
    trackFiltering: true
  }
};

/**
 * Product development roadmap example
 */
export const productRoadmap: TimelineProps = {
  title: "Product Roadmap",
  subtitle: "Development Journey", 
  description: "Track our product evolution from initial concept to current features and future plans.",
  variant: "roadmap",
  style: "tech",
  theme: "dark",
  type: "events",
  showDates: true,
  showIcons: true,
  showImages: false,
  showDescriptions: true,
  showMetrics: true,
  animated: true,
  events: [
    {
      id: "mvp",
      title: "MVP Release",
      subtitle: "Core Features",
      description: "Initial version with basic functionality and user authentication.",
      date: "2023-01-15",
      type: "launch",
      status: "completed",
      priority: "high",
      icon: "launch",
      color: "green",
      highlights: [
        "User registration and login",
        "Basic dashboard",
        "Core API endpoints"
      ],
      metrics: [
        {
          label: "Features",
          value: "15",
          trend: "up"
        },
        {
          label: "API Endpoints",
          value: "25",
          trend: "up"
        }
      ]
    },
    {
      id: "v2",
      title: "Version 2.0",
      subtitle: "Enhanced Features",
      description: "Major update with improved UI, advanced analytics, and team collaboration features.",
      date: "2023-06-30",
      type: "launch",
      status: "completed",
      priority: "high",
      icon: "launch",
      color: "blue",
      highlights: [
        "Redesigned user interface",
        "Real-time collaboration",
        "Advanced analytics dashboard",
        "Mobile app release"
      ],
      metrics: [
        {
          label: "New Features",
          value: "35",
          trend: "up"
        },
        {
          label: "Performance",
          value: "2x",
          trend: "up"
        }
      ]
    },
    {
      id: "ai-integration",
      title: "AI Integration",
      subtitle: "Smart Features",
      description: "Integration of artificial intelligence for automated insights and recommendations.",
      date: "2023-12-15",
      type: "launch",
      status: "current",
      priority: "critical",
      icon: "launch",
      color: "purple",
      highlights: [
        "Machine learning algorithms",
        "Automated insights",
        "Predictive analytics",
        "Smart recommendations"
      ]
    },
    {
      id: "enterprise",
      title: "Enterprise Edition",
      subtitle: "Business Features",
      description: "Advanced enterprise features including SSO, advanced security, and custom integrations.",
      date: "2024-03-20",
      type: "launch",
      status: "upcoming",
      priority: "high",
      icon: "launch",
      color: "orange",
      highlights: [
        "Single Sign-On (SSO)",
        "Advanced security features",
        "Custom integrations",
        "Enterprise support"
      ]
    }
  ],
  maxWidth: "2xl"
};

/**
 * Service process workflow example
 */
export const serviceProcess: TimelineProps = {
  title: "Our Process",
  subtitle: "How We Work",
  description: "A detailed look at our proven methodology for delivering exceptional results to our clients.",
  variant: "process",
  style: "modern",
  theme: "primary",
  type: "process",
  showDescriptions: true,
  animated: true,
  steps: [
    {
      id: "discovery",
      step: 1,
      title: "Discovery & Planning",
      description: "We start by understanding your business goals, target audience, and project requirements through detailed consultation.",
      icon: "process",
      color: "blue",
      status: "completed",
      duration: "1-2 weeks",
      requirements: [
        "Business objectives documentation",
        "Target audience analysis",
        "Budget and timeline requirements",
        "Technical specifications"
      ],
      deliverables: [
        "Project scope document",
        "Timeline and milestones",
        "Resource allocation plan",
        "Risk assessment"
      ],
      tools: [
        {
          name: "Figma",
          description: "Design collaboration",
          icon: "design"
        },
        {
          name: "Notion",
          description: "Project documentation",
          icon: "documentation"
        }
      ],
      responsible: {
        name: "Sarah Wilson",
        role: "Project Manager",
        avatar: "/api/placeholder/40/40"
      },
      timeline: {
        estimated: "1-2 weeks",
        deadline: "2024-02-15"
      }
    },
    {
      id: "design",
      step: 2,
      title: "Design & Prototyping",
      description: "Create wireframes, mockups, and interactive prototypes based on the requirements gathered in the discovery phase.",
      icon: "review",
      color: "purple",
      status: "active",
      duration: "2-3 weeks",
      requirements: [
        "Approved project scope",
        "Brand guidelines",
        "Content strategy",
        "User experience requirements"
      ],
      deliverables: [
        "Wireframes and mockups",
        "Interactive prototypes",
        "Design system",
        "User experience flows"
      ],
      responsible: {
        name: "Mike Chen",
        role: "UX/UI Designer",
        avatar: "/api/placeholder/40/40"
      }
    },
    {
      id: "development",
      step: 3,
      title: "Development & Testing",
      description: "Build the solution using modern technologies with continuous testing and quality assurance throughout the process.",
      icon: "process",
      color: "green",
      status: "pending",
      duration: "4-6 weeks",
      requirements: [
        "Approved designs",
        "Technical architecture",
        "Development environment setup",
        "Quality assurance plan"
      ],
      deliverables: [
        "Fully functional application",
        "Test documentation",
        "Code repository",
        "Deployment package"
      ],
      responsible: {
        name: "Alex Rodriguez",
        role: "Lead Developer",
        avatar: "/api/placeholder/40/40"
      }
    },
    {
      id: "launch",
      step: 4,
      title: "Launch & Support",
      description: "Deploy the solution to production environment and provide ongoing support and maintenance.",
      icon: "delivery",
      color: "orange",
      status: "pending",
      duration: "1 week",
      deliverables: [
        "Production deployment",
        "Documentation and training",
        "Support procedures",
        "Performance monitoring"
      ],
      responsible: {
        name: "David Kim",
        role: "DevOps Engineer",
        avatar: "/api/placeholder/40/40"
      }
    }
  ]
};

/**
 * Company milestones example
 */
export const companyMilestones: TimelineProps = {
  title: "Key Milestones",
  subtitle: "Achievements & Recognition",
  description: "Celebrating the major achievements and recognition that have defined our journey.",
  variant: "milestones",
  style: "elegant",
  theme: "warm",
  type: "milestones",
  showDescriptions: true,
  showMetrics: true,
  animated: true,
  milestones: [
    {
      id: "founding",
      title: "Company Founded",
      description: "Started with a vision to transform the industry",
      date: "2020-01-01",
      type: "founding",
      achievement: "Successful launch with initial team of 5",
      impact: "Laid the foundation for future growth",
      icon: "milestone",
      color: "blue",
      importance: "critical",
      metrics: [
        {
          label: "Initial Investment",
          value: "50K",
          unit: "$"
        },
        {
          label: "Team Size",
          value: "5"
        }
      ]
    },
    {
      id: "first-client",
      title: "First Major Client",
      description: "Secured our first enterprise client contract",
      date: "2020-06-15",
      type: "partnership",
      achievement: "6-figure contract with Fortune 500 company",
      impact: "Validated our business model",
      icon: "partnership",
      color: "green",
      importance: "high",
      metrics: [
        {
          label: "Contract Value",
          value: "250K",
          unit: "$"
        },
        {
          label: "Duration",
          value: "2",
          unit: " years"
        }
      ]
    },
    {
      id: "team-growth",
      title: "Team Expansion",
      description: "Reached 50 employees milestone",
      date: "2021-12-01",
      type: "expansion",
      achievement: "Successful scaling of team and operations",
      impact: "Enhanced our delivery capabilities",
      icon: "expansion",
      color: "purple",
      importance: "medium",
      metrics: [
        {
          label: "Employees",
          value: "50"
        },
        {
          label: "Departments",
          value: "8"
        }
      ]
    },
    {
      id: "award",
      title: "Industry Recognition",
      description: "Winner of Best Innovation Award",
      date: "2022-09-20",
      type: "award",
      achievement: "Recognized for technological innovation",
      impact: "Increased brand credibility and market presence",
      icon: "award",
      color: "gold",
      importance: "high",
      links: [
        {
          title: "Award Announcement",
          url: "#",
          type: "news"
        },
        {
          title: "Press Coverage",
          url: "#",
          type: "press"
        }
      ]
    }
  ]
};

/**
 * Customer journey timeline example
 */
export const customerJourney: TimelineProps = {
  title: "Customer Success Story",
  subtitle: "Project Journey",
  description: "Follow the complete journey of how we helped transform our client's business through strategic partnership.",
  variant: "journey",
  style: "creative",
  theme: "gradient",
  type: "events",
  showDates: true,
  showIcons: true,
  showDescriptions: true,
  showMetrics: true,
  animated: true,
  events: [
    {
      id: "initial-contact",
      title: "Initial Consultation",
      subtitle: "Discovery Phase",
      description: "First meeting to understand client needs and challenges",
      date: "2023-01-10",
      type: "milestone",
      status: "completed",
      icon: "milestone",
      color: "blue",
      metrics: [
        {
          label: "Meeting Duration",
          value: "2h",
          trend: "neutral"
        }
      ]
    },
    {
      id: "proposal",
      title: "Proposal Presentation",
      subtitle: "Solution Design",
      description: "Presented comprehensive solution addressing all client requirements",
      date: "2023-01-25",
      type: "milestone",
      status: "completed",
      icon: "milestone",
      color: "purple"
    },
    {
      id: "project-start",
      title: "Project Kickoff",
      subtitle: "Implementation Begins",
      description: "Official project start with team introductions and initial planning",
      date: "2023-02-15",
      type: "launch",
      status: "completed",
      icon: "launch",
      color: "green"
    },
    {
      id: "milestone-1",
      title: "Phase 1 Complete",
      subtitle: "Foundation Built",
      description: "Successfully completed first phase with core infrastructure",
      date: "2023-04-30",
      type: "achievement",
      status: "completed",
      icon: "achievement",
      color: "orange",
      metrics: [
        {
          label: "Features Delivered",
          value: "25",
          trend: "up"
        },
        {
          label: "Client Satisfaction",
          value: "95%",
          trend: "up"
        }
      ]
    },
    {
      id: "final-delivery",
      title: "Project Completion",
      subtitle: "Success Achieved",
      description: "Final delivery with all objectives met and exceeded",
      date: "2023-08-15",
      type: "achievement",
      status: "completed",
      icon: "achievement",
      color: "gold",
      metrics: [
        {
          label: "ROI Increase",
          value: "300%",
          trend: "up"
        },
        {
          label: "Time Saved",
          value: "40h",
          trend: "up"
        }
      ]
    }
  ]
};

/**
 * AI usage examples mapping for different business contexts
 */
export const timelineAIUsageExamples = {
  companyHistory: {
    context: "About Us page for established company",
    aiPrompt: "Create a company history timeline showing our evolution from startup to industry leader",
    expectedContent: "chronological events, funding rounds, major milestones, team growth",
    businessValue: "builds credibility, shows growth trajectory, humanizes brand story"
  },
  
  productRoadmap: {
    context: "Product page for SaaS platform",
    aiPrompt: "Generate a product development roadmap with past releases and future plans",
    expectedContent: "feature releases, version updates, upcoming enhancements, user feedback integration",
    businessValue: "sets user expectations, shows continuous improvement, builds anticipation"
  },
  
  serviceProcess: {
    context: "Service page for consulting agency",
    aiPrompt: "Design a service delivery process timeline with clear steps and deliverables",
    expectedContent: "process phases, deliverables, timelines, responsible team members",
    businessValue: "builds trust, sets clear expectations, demonstrates expertise"
  },
  
  clientSuccess: {
    context: "Case study page for project showcase",
    aiPrompt: "Create a client success story timeline from initial contact to project completion",
    expectedContent: "project phases, milestones achieved, results delivered, client feedback",
    businessValue: "social proof, demonstrates capabilities, attracts similar clients"
  },
  
  teamGrowth: {
    context: "Careers page for growing startup",
    aiPrompt: "Show our team growth timeline with key hires and team milestones",
    expectedContent: "hiring milestones, team expansions, role additions, culture evolution",
    businessValue: "attracts talent, shows growth opportunities, demonstrates stability"
  }
};

/**
 * Performance metrics for timeline components
 */
export const timelinePerformanceMetrics = {
  loadTime: "< 200ms initial render",
  interactivity: "< 50ms response time",
  animation: "60fps smooth animations",
  accessibility: "WCAG AAA compliant",
  mobile: "Touch-optimized interactions",
  seo: "Structured data support",
  analytics: "Event tracking integration",
  scalability: "1000+ timeline items supported"
};