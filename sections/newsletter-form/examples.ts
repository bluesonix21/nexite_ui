/**
 * @fileoverview Dynamic Newsletter Form component usage examples
 */

import { newsletterFormComponent } from './index';

// Example 1: Simple Email Newsletter
export const simpleNewsletter = newsletterFormComponent.template({
  title: 'Stay Updated',
  subtitle: 'Get the latest news delivered to your inbox',
  fields: [
    {
      name: 'email',
      type: 'email',
      placeholder: 'Enter your email',
      required: true,
      icon: 'email'
    }
  ],
  layout: {
    type: 'inline',
    alignment: 'center'
  },
  style: {
    variant: 'solid',
    inputStyle: 'default',
    buttonStyle: 'primary',
    radius: 'lg',
    shadow: 'md'
  },
  animation: {
    enabled: true,
    entryAnimation: 'fade',
    buttonAnimation: 'pulse'
  },
  submitText: 'Subscribe',
  submitIcon: '→',
  privacy: {
    showConsent: true,
    consentText: 'I agree to receive marketing emails',
    privacyUrl: '/privacy'
  }
});

// Example 2: Multi-field Form with Incentive
export const leadGenerationForm = newsletterFormComponent.template({
  title: '🎁 Get Your Free eBook',
  subtitle: 'The Ultimate Guide to Growth Marketing',
  description: 'Join 10,000+ marketers and get instant access',
  fields: [
    {
      name: 'firstName',
      type: 'text',
      label: 'First Name',
      placeholder: 'John',
      required: true,
      icon: 'name',
      width: 'half'
    },
    {
      name: 'lastName',
      type: 'text',
      label: 'Last Name',
      placeholder: 'Doe',
      required: true,
      icon: 'name',
      width: 'half'
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email Address',
      placeholder: 'john@example.com',
      required: true,
      icon: 'email'
    },
    {
      name: 'company',
      type: 'text',
      label: 'Company',
      placeholder: 'Acme Inc.',
      icon: 'company'
    }
  ],
  layout: {
    type: 'stacked',
    columns: 1,
    gap: 'md'
  },
  style: {
    variant: 'gradient',
    inputStyle: 'outlined',
    buttonStyle: 'gradient',
    radius: 'xl',
    shadow: 'xl',
    size: 'lg'
  },
  incentive: {
    type: 'ebook',
    title: 'Free Growth Marketing eBook',
    description: '200+ pages of actionable strategies',
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400',
    value: '$49 Value',
    showPreview: true
  },
  socialProof: {
    enabled: true,
    subscriberCount: '10,000',
    badges: [
      { icon: '🔒', text: 'SSL Secured' },
      { icon: '📧', text: 'No Spam' },
      { icon: '✨', text: 'Instant Download' }
    ],
    testimonials: [
      {
        text: 'This eBook transformed our marketing strategy!',
        author: 'Sarah Johnson, CMO',
        rating: 5
      }
    ]
  },
  validation: {
    enabled: true,
    trigger: 'blur',
    showErrors: true,
    validateEmail: true
  },
  successState: {
    message: '🎉 Check your email!',
    animation: 'confetti',
    content: 'Your eBook is on its way. Check your inbox in the next few minutes.',
    downloadLink: '#download'
  },
  animation: {
    enabled: true,
    entryAnimation: 'scale',
    formAnimation: 'float',
    buttonAnimation: 'gradient',
    successAnimation: 'confetti'
  },
  theme: 'gradient',
  submitText: 'Get Free eBook',
  showLabels: true,
  showIcons: true
});

// Example 3: Glassmorphism Floating Bar
export const floatingNewsletterBar = newsletterFormComponent.template({
  title: '📬 Don\'t miss out!',
  subtitle: 'Weekly tips & tricks',
  fields: [
    {
      name: 'email',
      type: 'email',
      placeholder: 'Your email address',
      required: true,
      icon: 'email'
    }
  ],
  layout: {
    type: 'floating',
    position: 'bottom',
    alignment: 'center',
    compact: true
  },
  style: {
    variant: 'glass',
    inputStyle: 'rounded',
    buttonStyle: 'gradient',
    radius: 'full',
    shadow: 'xl',
    glassIntensity: 'strong'
  },
  socialProof: {
    enabled: true,
    recentSubscribers: [
      {
        name: 'Alex',
        location: 'New York',
        time: '2 min ago'
      }
    ],
    showRecent: true
  },
  animation: {
    enabled: true,
    entryAnimation: 'slide',
    buttonAnimation: 'pulse',
    hoverEffects: true
  },
  background: {
    type: 'gradient',
    opacity: 0.1
  },
  theme: 'auto',
  submitText: 'Join',
  submitIcon: '✨',
  sticky: true
});

// Example 4: Modal Popup with Multi-step
export const modalNewsletterForm = newsletterFormComponent.template({
  title: '🚀 Level Up Your Skills',
  subtitle: 'Join our exclusive community',
  fields: [
    {
      name: 'interests',
      type: 'select',
      label: 'What are you interested in?',
      required: true,
      options: [
        { value: 'design', label: 'Design' },
        { value: 'development', label: 'Development' },
        { value: 'marketing', label: 'Marketing' },
        { value: 'business', label: 'Business' }
      ]
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email Address',
      placeholder: 'your@email.com',
      required: true,
      icon: 'email'
    },
    {
      name: 'frequency',
      type: 'radio',
      label: 'How often would you like to hear from us?',
      options: [
        { value: 'daily', label: 'Daily' },
        { value: 'weekly', label: 'Weekly' },
        { value: 'monthly', label: 'Monthly' }
      ]
    }
  ],
  layout: {
    type: 'modal',
    position: 'center',
    multiStep: true
  },
  style: {
    variant: 'floating',
    inputStyle: 'filled',
    buttonStyle: 'gradient',
    radius: 'xl',
    shadow: 'colored',
    size: 'lg'
  },
  incentive: {
    type: 'course',
    title: '5-Day Email Course',
    description: 'Master the fundamentals in just 5 days',
    value: 'Free'
  },
  socialProof: {
    enabled: true,
    stats: [
      { label: 'Students', value: '50K+' },
      { label: 'Countries', value: '120+' },
      { label: 'Rating', value: '4.9★' }
    ]
  },
  successState: {
    message: 'Welcome aboard!',
    animation: 'fireworks',
    content: 'Check your inbox for day 1 of the course.',
    showShare: true
  },
  animation: {
    enabled: true,
    entryAnimation: 'bounce',
    formAnimation: 'glow',
    buttonAnimation: 'gradient',
    successAnimation: 'fireworks',
    loadingAnimation: 'dots'
  },
  privacy: {
    showConsent: true,
    requireConsent: true,
    consentText: 'I agree to the',
    privacyUrl: '/privacy',
    termsUrl: '/terms',
    showDataUsage: true,
    showUnsubscribe: true
  },
  theme: 'dark',
  submitText: 'Start Learning',
  showLabels: true,
  showIcons: true
});

// Example 5: Sidebar Widget
export const sidebarNewsletterWidget = newsletterFormComponent.template({
  title: 'Newsletter',
  subtitle: 'Get updates in your inbox',
  fields: [
    {
      name: 'name',
      type: 'text',
      placeholder: 'Your name',
      icon: 'name'
    },
    {
      name: 'email',
      type: 'email',
      placeholder: 'Your email',
      required: true,
      icon: 'email'
    }
  ],
  layout: {
    type: 'sidebar',
    position: 'right',
    alignment: 'left'
  },
  style: {
    variant: 'neumorphic',
    inputStyle: 'filled',
    buttonStyle: 'primary',
    radius: 'xl',
    size: 'md'
  },
  socialProof: {
    enabled: true,
    subscriberCount: '5,000',
    badges: [
      { icon: '🔒', text: 'Privacy First' },
      { icon: '📱', text: 'Mobile Friendly' }
    ]
  },
  animation: {
    enabled: true,
    entryAnimation: 'fade',
    hoverEffects: true
  },
  theme: 'light',
  submitText: 'Subscribe',
  showIcons: true
});

// Example 6: Hero Section Newsletter
export const heroNewsletter = newsletterFormComponent.template({
  title: '✨ Join the Revolution',
  subtitle: 'Be part of something amazing',
  description: 'Get exclusive access to new features, tips, and community updates',
  fields: [
    {
      name: 'email',
      type: 'email',
      placeholder: 'Enter your email to get started',
      required: true,
      icon: 'email'
    }
  ],
  layout: {
    type: 'hero',
    alignment: 'center'
  },
  style: {
    variant: 'glass',
    inputStyle: 'rounded',
    buttonStyle: 'gradient',
    radius: 'full',
    shadow: 'colored',
    glassIntensity: 'medium',
    size: 'xl'
  },
  incentive: {
    type: 'discount',
    title: '20% OFF Your First Purchase',
    description: 'Exclusive for newsletter subscribers',
    value: 'Save 20%'
  },
  socialProof: {
    enabled: true,
    subscriberCount: '25,000',
    testimonials: [
      {
        text: 'Best newsletter I\'ve ever subscribed to!',
        author: 'Mike Chen',
        avatar: 'https://i.pravatar.cc/150?img=8',
        rating: 5
      }
    ],
    badges: [
      { icon: '⚡', text: 'Instant Access' },
      { icon: '🎯', text: 'Curated Content' },
      { icon: '🔄', text: 'Cancel Anytime' }
    ]
  },
  validation: {
    enabled: true,
    trigger: 'change',
    showErrors: true,
    errorStyle: 'tooltip',
    showSuccess: true,
    validateEmail: true
  },
  successState: {
    message: '🎊 You\'re in!',
    animation: 'hearts',
    content: 'Welcome to our community! Check your email for your discount code.',
    showShare: true
  },
  animation: {
    enabled: true,
    entryAnimation: 'scale',
    formAnimation: 'pulse',
    buttonAnimation: 'gradient',
    successAnimation: 'hearts',
    loadingAnimation: 'progress',
    hoverEffects: true
  },
  background: {
    type: 'gradient',
    opacity: 0.3,
    blur: true
  },
  privacy: {
    showConsent: true,
    consentText: 'By subscribing, you agree to our',
    privacyUrl: '/privacy',
    showUnsubscribe: true
  },
  theme: 'gradient',
  submitText: 'Get Instant Access',
  submitIcon: '🚀',
  showIcons: true,
  autoFocus: true
});

// AI Usage Examples
export const aiExamples = {
  'I need a simple newsletter form': simpleNewsletter,
  'Create lead generation form with ebook': leadGenerationForm,
  'Add floating newsletter bar': floatingNewsletterBar,
  'Build modal newsletter popup': modalNewsletterForm,
  'Make sidebar newsletter widget': sidebarNewsletterWidget,
  'Create hero section newsletter': heroNewsletter
};