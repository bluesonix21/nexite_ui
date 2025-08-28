/**
 * @fileoverview Newsletter component usage examples and configurations
 * @description Real-world usage examples for the newsletter signup component
 * @version 1.0.0
 */

import { NewsletterProps } from './types';

/**
 * Newsletter component usage examples
 */
export const newsletterExamples: Record<string, NewsletterProps> = {
  /**
   * Basic newsletter signup - minimal configuration
   */
  basic: {
    title: 'Subscribe to our newsletter',
    description: 'Get the latest updates and insights delivered to your inbox.',
    placeholder: 'Enter your email address',
    buttonText: 'Subscribe',
    variant: 'stacked',
    size: 'md',
    theme: 'light',
    showIcon: true,
    required: true,
    showPrivacy: true,
    privacyText: 'We respect your privacy. Unsubscribe at any time.'
  },

  /**
   * Modern SaaS newsletter - gradient style with branded theme
   */
  saas: {
    title: 'Stay ahead of the curve',
    description: 'Join 10,000+ professionals getting weekly insights on industry trends, best practices, and exclusive content.',
    placeholder: 'your.email@company.com',
    buttonText: 'Get Weekly Insights',
    variant: 'gradient',
    size: 'lg',
    theme: 'light',
    showIcon: true,
    required: true,
    showPrivacy: true,
    privacyText: 'Join our community. No spam, unsubscribe anytime.',
    containerClassName: 'max-w-2xl mx-auto',
    titleClassName: 'text-2xl font-bold mb-3',
    descriptionClassName: 'text-lg text-gray-600 mb-6'
  },

  /**
   * Minimal blog newsletter - clean and simple
   */
  minimal: {
    title: 'New articles, weekly',
    description: 'The best articles, links and news related to web development delivered once a week to your inbox.',
    placeholder: 'Email address',
    buttonText: 'Subscribe',
    variant: 'minimal',
    size: 'sm',
    theme: 'light',
    showIcon: true,
    required: true,
    showPrivacy: false
  },

  /**
   * E-commerce newsletter - promotional style
   */
  ecommerce: {
    title: 'Exclusive deals & updates',
    description: 'Be the first to know about new products, sales, and exclusive offers.',
    placeholder: 'Enter your email for exclusive deals',
    buttonText: 'Get Exclusive Access',
    variant: 'card',
    size: 'lg',
    theme: 'light',
    showIcon: true,
    required: true,
    showPrivacy: true,
    privacyText: 'Exclusive deals and updates. No spam, guaranteed.',
    containerClassName: 'bg-gradient-to-r from-purple-50 to-pink-50 border-none shadow-xl',
    titleClassName: 'text-2xl font-bold text-purple-900',
    buttonClassName: 'bg-gradient-to-r from-purple-600 to-pink-600'
  },

  /**
   * Corporate newsletter - professional business style
   */
  corporate: {
    title: 'Industry insights & updates',
    description: 'Stay informed with our quarterly industry reports, market analysis, and strategic insights.',
    placeholder: 'Business email address',
    buttonText: 'Subscribe to Updates',
    variant: 'centered',
    size: 'md',
    theme: 'light',
    showIcon: false,
    required: true,
    showPrivacy: true,
    privacyText: 'Professional updates only. We respect your privacy and never share your information.',
    titleClassName: 'text-xl font-semibold text-gray-900',
    descriptionClassName: 'text-gray-700',
    buttonClassName: 'bg-blue-800 hover:bg-blue-900'
  },

  /**
   * Dark theme newsletter - modern dark design
   */
  dark: {
    title: 'Join the community',
    description: 'Get exclusive content, early access to features, and connect with like-minded developers.',
    placeholder: 'Your email address',
    buttonText: 'Join Community',
    variant: 'stacked',
    size: 'lg',
    theme: 'dark',
    showIcon: true,
    required: true,
    showPrivacy: true,
    privacyText: 'Community updates and exclusive content. Unsubscribe anytime.',
    containerClassName: 'bg-gray-900 text-white p-8 rounded-xl'
  },

  /**
   * Inline newsletter - compact horizontal layout
   */
  inline: {
    title: 'Quick updates',
    description: 'Weekly tips and updates',
    placeholder: 'Email',
    buttonText: 'Sign Up',
    variant: 'inline',
    size: 'sm',
    theme: 'light',
    showIcon: false,
    required: true,
    showPrivacy: false
  },

  /**
   * Event newsletter - time-sensitive signup
   */
  event: {
    title: 'Don\'t miss our upcoming event',
    description: 'Get notified about our next webinar, early bird tickets, and exclusive event content.',
    placeholder: 'Enter email for event updates',
    buttonText: 'Notify Me',
    variant: 'card',
    size: 'lg',
    theme: 'light',
    showIcon: true,
    required: true,
    showPrivacy: true,
    privacyText: 'Event updates only. No marketing emails.',
    containerClassName: 'border-2 border-orange-200 bg-orange-50',
    titleClassName: 'text-2xl font-bold text-orange-900',
    buttonClassName: 'bg-orange-600 hover:bg-orange-700'
  },

  /**
   * Creative agency newsletter - artistic and bold
   */
  creative: {
    title: 'Creative inspiration weekly',
    description: 'Curated design inspiration, creative processes, and behind-the-scenes content from our studio.',
    placeholder: 'your@email.com',
    buttonText: 'Get Inspired',
    variant: 'gradient',
    size: 'lg',
    theme: 'light',
    showIcon: true,
    required: true,
    showPrivacy: true,
    privacyText: 'Creative content and inspiration. Always beautiful, never spam.',
    containerClassName: 'bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100',
    titleClassName: 'text-3xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent'
  },

  /**
   * Healthcare newsletter - trustworthy and professional
   */
  healthcare: {
    title: 'Health & wellness updates',
    description: 'Evidence-based health tips, research updates, and wellness insights from our medical team.',
    placeholder: 'Your email address',
    buttonText: 'Subscribe to Health Updates',
    variant: 'centered',
    size: 'md',
    theme: 'light',
    showIcon: true,
    required: true,
    showPrivacy: true,
    privacyText: 'HIPAA-compliant health information. Your privacy is our priority.',
    titleClassName: 'text-xl font-semibold text-blue-900',
    buttonClassName: 'bg-blue-700 hover:bg-blue-800'
  },

  /**
   * Educational newsletter - learning focused
   */
  education: {
    title: 'Learn something new every week',
    description: 'Bite-sized lessons, study tips, course announcements, and educational resources delivered to your inbox.',
    placeholder: 'Student email address',
    buttonText: 'Start Learning',
    variant: 'stacked',
    size: 'md',
    theme: 'light',
    showIcon: true,
    required: true,
    showPrivacy: true,
    privacyText: 'Educational content and course updates. Learn at your own pace.',
    titleClassName: 'text-2xl font-bold text-green-900',
    buttonClassName: 'bg-green-600 hover:bg-green-700'
  },

  /**
   * Startup newsletter - growth and innovation focused
   */
  startup: {
    title: 'Startup insights & growth tips',
    description: 'Weekly insights on startup growth, funding news, product development, and entrepreneurship.',
    placeholder: 'founder@startup.com',
    buttonText: 'Join Founders',
    variant: 'gradient',
    size: 'lg',
    theme: 'light',
    showIcon: true,
    required: true,
    showPrivacy: true,
    privacyText: 'Startup insights and growth tips. No fluff, just actionable advice.',
    containerClassName: 'bg-gradient-to-r from-blue-50 to-cyan-50',
    titleClassName: 'text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600'
  }
};

/**
 * Configuration presets for different industries
 */
export const industryPresets: Record<string, Partial<NewsletterProps>> = {
  saas: {
    variant: 'gradient',
    theme: 'light',
    size: 'lg',
    buttonText: 'Get Updates'
  },
  
  ecommerce: {
    variant: 'card',
    theme: 'light',
    size: 'lg',
    buttonText: 'Get Deals'
  },
  
  corporate: {
    variant: 'centered',
    theme: 'light',
    size: 'md',
    buttonText: 'Subscribe'
  },
  
  creative: {
    variant: 'gradient',
    theme: 'light',
    size: 'lg',
    buttonText: 'Get Inspired'
  },
  
  healthcare: {
    variant: 'centered',
    theme: 'light',
    size: 'md',
    buttonText: 'Subscribe to Updates'
  },
  
  education: {
    variant: 'stacked',
    theme: 'light',
    size: 'md',
    buttonText: 'Start Learning'
  },
  
  startup: {
    variant: 'gradient',
    theme: 'light',
    size: 'lg',
    buttonText: 'Join Community'
  }
};

/**
 * Style presets for different design approaches
 */
export const stylePresets: Record<string, Partial<NewsletterProps>> = {
  modern: {
    variant: 'gradient',
    size: 'lg',
    theme: 'light'
  },
  
  minimal: {
    variant: 'minimal',
    size: 'sm',
    theme: 'light'
  },
  
  corporate: {
    variant: 'centered',
    size: 'md',
    theme: 'light'
  },
  
  creative: {
    variant: 'gradient',
    size: 'lg',
    theme: 'light'
  },
  
  bold: {
    variant: 'card',
    size: 'lg',
    theme: 'light'
  }
};

/**
 * Get example configuration by name
 */
export function getNewsletterExample(name: keyof typeof newsletterExamples): NewsletterProps {
  const example = newsletterExamples[name];
  if (!example) {
    throw new Error(`Newsletter example "${name}" not found`);
  }
  return { ...example };
}

/**
 * Get industry preset configuration
 */
export function getIndustryPreset(industry: keyof typeof industryPresets): Partial<NewsletterProps> {
  const preset = industryPresets[industry];
  if (!preset) {
    throw new Error(`Industry preset "${industry}" not found`);
  }
  return { ...preset };
}

/**
 * Get style preset configuration
 */
export function getStylePreset(style: keyof typeof stylePresets): Partial<NewsletterProps> {
  const preset = stylePresets[style];
  if (!preset) {
    throw new Error(`Style preset "${style}" not found`);
  }
  return { ...preset };
}

/**
 * Generate newsletter configuration based on context
 */
export function generateNewsletterConfig(context: {
  industry?: string;
  style?: string;
  size?: 'sm' | 'md' | 'lg';
  title?: string;
  description?: string;
}): NewsletterProps {
  const { industry, style, size = 'md', title, description } = context;
  
  let config: NewsletterProps = { ...newsletterExamples.basic };
  
  // Apply industry preset
  if (industry && industryPresets[industry]) {
    config = { ...config, ...industryPresets[industry] };
  }
  
  // Apply style preset
  if (style && stylePresets[style]) {
    config = { ...config, ...stylePresets[style] };
  }
  
  // Apply size
  config.size = size;
  
  // Apply custom title and description
  if (title) config.title = title;
  if (description) config.description = description;
  
  return config;
}

/**
 * List all available examples
 */
export function listNewsletterExamples(): Array<{ name: string; description: string; preview: NewsletterProps }> {
  return Object.entries(newsletterExamples).map(([name, config]) => ({
    name,
    description: config.description || 'Newsletter signup form example',
    preview: config
  }));
}