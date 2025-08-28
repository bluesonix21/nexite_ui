/**
 * @fileoverview TypeScript interfaces for Content category components
 * Shared types and configurations for content display components
 */

/**
 * Header Configuration
 * Configuration interface for header components
 */
export interface HeaderConfig {
  logo: string;
  navLinks: Array<{ 
    label: string; 
    href: string; 
  }>;
}

/**
 * Hero Configuration
 * Configuration interface for hero section components
 */
export interface HeroConfig {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  image: string;
}

/**
 * Features Configuration
 * Configuration interface for features section components
 */
export interface FeaturesConfig {
  title: string;
  subtitle: string;
  features: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
}

/**
 * Pricing Configuration
 * Configuration interface for pricing components
 */
export interface PricingConfig {
  title: string;
  subtitle: string;
  plans: Array<{
    name: string;
    price: string;
    features: string[];
    ctaText: string;
    ctaLink: string;
    isPopular?: boolean;
  }>;
}

/**
 * Testimonials Configuration
 * Configuration interface for testimonials components
 */
export interface TestimonialsConfig {
  title: string;
  subtitle: string;
  testimonials: Array<{
    quote: string;
    author: string;
    role: string;
    avatar: string;
  }>;
}

/**
 * FAQ Configuration
 * Configuration interface for FAQ components
 */
export interface FAQConfig {
  title: string;
  subtitle: string;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

/**
 * Newsletter Configuration
 * Configuration interface for newsletter components
 */
export interface NewsletterConfig {
  title: string;
  subtitle: string;
  placeholder: string;
  buttonText: string;
}

/**
 * Footer Configuration
 * Configuration interface for footer components
 */
export interface FooterConfig {
  logo: string;
  description: string;
  quickLinks: Array<{
    label: string;
    href: string;
  }>;
  socialLinks: Array<{
    platform: string;
    icon: string;
    href: string;
  }>;
  copyright: string;
}