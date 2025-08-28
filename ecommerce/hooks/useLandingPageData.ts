import { useQuery } from 'react-query';
import type { Features, Pricing, Testimonials, FAQ, Newsletter, Footer } from '@nexite/types';

interface LandingPageData {
  header: any; // Header type not defined in types.ts
  hero: any; // Hero type not defined in types.ts
  features: Features;
  pricing: Pricing;
  testimonials: Testimonials;
  faq: FAQ;
  newsletter: Newsletter;
  footer: Footer;
}

const fetchLandingPageData = async (): Promise<LandingPageData> => {
  const response = await fetch('/api/landing-page-data');
  if (!response.ok) {
    throw new Error('Failed to fetch landing page data');
  }
  return response.json();
};

const useLandingPageData = () => {
  return useQuery<LandingPageData, Error>('landingPageData', fetchLandingPageData);
};

export default useLandingPageData;