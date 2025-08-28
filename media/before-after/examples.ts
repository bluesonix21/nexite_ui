/**
 * @fileoverview Before/After Slider example configurations
 * Ready-to-use examples for different use cases
 */

import { BeforeAfterProps } from './types';

/**
 * Real estate renovation example
 */
export const realEstateExample: BeforeAfterProps = {
  title: 'Property Transformations',
  description: 'See how we transform spaces into dream homes',
  item: {
    beforeImage: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=1200',
    afterImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200',
    beforeLabel: 'Before Renovation',
    afterLabel: 'After Renovation',
    title: 'Modern Kitchen Makeover',
    description: 'Complete kitchen remodel with premium finishes',
    initialPosition: 50,
    enableZoom: true,
    stats: {
      before: [
        { label: 'Value', value: '$450K' },
        { label: 'Style', value: 'Outdated' },
        { label: 'Condition', value: 'Fair' }
      ],
      after: [
        { label: 'Value', value: '$650K' },
        { label: 'Style', value: 'Modern' },
        { label: 'Condition', value: 'Excellent' }
      ]
    }
  },
  variant: 'detailed',
  style: 'elegant',
  orientation: 'horizontal',
  handleStyle: 'arrow',
  showLabels: true,
  labelPosition: 'bottom',
  aspectRatio: '16:9',
  maxWidth: 'xl',
  rounded: 'xl',
  shadow: '2xl'
};

/**
 * Photo editing/retouching example
 */
export const photoEditingExample: BeforeAfterProps = {
  title: 'Professional Photo Editing',
  description: 'High-end retouching and color grading services',
  item: {
    beforeImage: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=1200',
    afterImage: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=1200',
    beforeLabel: 'RAW',
    afterLabel: 'Edited',
    title: 'Portrait Enhancement',
    description: 'Professional retouching with natural results',
    initialPosition: 35,
    enableZoom: true
  },
  variant: 'standard',
  style: 'modern',
  orientation: 'horizontal',
  handleStyle: 'circle',
  showLabels: true,
  labelPosition: 'overlay',
  keyboard: true,
  aspectRatio: '4:3',
  maxWidth: 'lg',
  rounded: 'lg',
  shadow: 'xl',
  cta: {
    text: 'Book a Session',
    href: '/contact'
  }
};

/**
 * Medical/dental example
 */
export const medicalExample: BeforeAfterProps = {
  title: 'Treatment Results',
  description: 'Real patient transformations',
  item: {
    beforeImage: 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=1200',
    afterImage: 'https://images.unsplash.com/photo-1609207825181-52d3214556dd?w=1200',
    beforeLabel: 'Before Treatment',
    afterLabel: 'After Treatment',
    title: 'Smile Transformation',
    description: '6-month orthodontic treatment',
    initialPosition: 50,
    stats: {
      before: [
        { label: 'Alignment', value: 'Moderate' },
        { label: 'Treatment', value: 'Required' }
      ],
      after: [
        { label: 'Alignment', value: 'Perfect' },
        { label: 'Result', value: 'Complete' }
      ]
    }
  },
  variant: 'detailed',
  style: 'classic',
  orientation: 'horizontal',
  handleStyle: 'line',
  showLabels: true,
  labelPosition: 'top',
  aspectRatio: '16:9',
  maxWidth: 'lg',
  rounded: 'md',
  shadow: 'lg'
};

/**
 * Fitness transformation example
 */
export const fitnessExample: BeforeAfterProps = {
  title: 'Fitness Transformations',
  description: '90-day challenge results',
  item: {
    beforeImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200',
    afterImage: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1200',
    beforeLabel: 'Day 1',
    afterLabel: 'Day 90',
    title: 'Total Body Transformation',
    description: 'Dedicated training and nutrition program',
    initialPosition: 40,
    stats: {
      before: [
        { label: 'Weight', value: '195 lbs' },
        { label: 'Body Fat', value: '28%' },
        { label: 'Muscle', value: '35%' }
      ],
      after: [
        { label: 'Weight', value: '175 lbs' },
        { label: 'Body Fat', value: '15%' },
        { label: 'Muscle', value: '42%' }
      ]
    }
  },
  variant: 'detailed',
  style: 'bold',
  orientation: 'horizontal',
  handleStyle: 'arrow',
  showLabels: true,
  labelPosition: 'overlay',
  aspectRatio: '4:3',
  maxWidth: 'lg',
  rounded: 'lg',
  shadow: 'xl',
  background: {
    type: 'gradient',
    value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  }
};

/**
 * Web design showcase example
 */
export const webDesignExample: BeforeAfterProps = {
  title: 'Website Redesigns',
  description: 'Modernizing digital experiences',
  item: {
    beforeImage: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200',
    afterImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200',
    beforeLabel: 'Old Design',
    afterLabel: 'New Design',
    title: 'E-commerce Platform Redesign',
    description: 'Modern UI/UX with improved conversion',
    initialPosition: 30,
    enableZoom: false,
    stats: {
      before: [
        { label: 'Conversion', value: '1.2%' },
        { label: 'Bounce Rate', value: '68%' },
        { label: 'Load Time', value: '4.2s' }
      ],
      after: [
        { label: 'Conversion', value: '3.8%' },
        { label: 'Bounce Rate', value: '42%' },
        { label: 'Load Time', value: '1.8s' }
      ]
    }
  },
  variant: 'spotlight',
  style: 'glassmorphic',
  orientation: 'horizontal',
  handleStyle: 'circle',
  showLabels: true,
  labelPosition: 'bottom',
  aspectRatio: '16:9',
  maxWidth: 'xl',
  rounded: 'xl',
  shadow: '2xl'
};

/**
 * Landscape/garden example
 */
export const landscapeExample: BeforeAfterProps = {
  title: 'Garden Transformations',
  description: 'From ordinary to extraordinary outdoor spaces',
  item: {
    beforeImage: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1200',
    afterImage: 'https://images.unsplash.com/photo-1584738766473-61c083514bf4?w=1200',
    beforeLabel: 'Before',
    afterLabel: 'After',
    title: 'Complete Garden Makeover',
    description: 'Professional landscaping and design',
    initialPosition: 45,
    enableZoom: true
  },
  variant: 'standard',
  style: 'elegant',
  orientation: 'horizontal',
  handleStyle: 'arrow',
  showLabels: true,
  labelPosition: 'top',
  aspectRatio: '16:9',
  maxWidth: 'xl',
  rounded: 'lg',
  shadow: 'xl',
  autoPlay: {
    enabled: true,
    duration: 50,
    pauseOnHover: true
  }
};

/**
 * Car detailing example
 */
export const carDetailingExample: BeforeAfterProps = {
  title: 'Auto Detailing Services',
  description: 'Professional car restoration and detailing',
  item: {
    beforeImage: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200',
    afterImage: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200',
    beforeLabel: 'Before Detail',
    afterLabel: 'After Detail',
    title: 'Premium Detailing Package',
    description: 'Complete interior and exterior restoration',
    initialPosition: 50,
    enableZoom: false
  },
  variant: 'minimal',
  style: 'modern',
  orientation: 'horizontal',
  handleStyle: 'line',
  showLabels: true,
  labelPosition: 'overlay',
  aspectRatio: '16:9',
  maxWidth: 'lg',
  rounded: 'lg',
  shadow: 'lg'
};

/**
 * Gallery mode example with multiple comparisons
 */
export const galleryModeExample: BeforeAfterProps = {
  title: 'Project Portfolio',
  description: 'A collection of our best transformations',
  item: {
    beforeImage: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200',
    afterImage: 'https://images.unsplash.com/photo-1565183997392-2f6f122e5912?w=1200',
    beforeLabel: 'Before',
    afterLabel: 'After',
    title: 'Living Room Renovation',
    initialPosition: 50
  },
  items: [
    {
      beforeImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
      afterImage: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800',
      beforeLabel: 'Before',
      afterLabel: 'After',
      title: 'Bathroom Remodel',
      initialPosition: 40
    },
    {
      beforeImage: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800',
      afterImage: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=800',
      beforeLabel: 'Before',
      afterLabel: 'After',
      title: 'Kitchen Update',
      initialPosition: 60
    },
    {
      beforeImage: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800',
      afterImage: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
      beforeLabel: 'Before',
      afterLabel: 'After',
      title: 'Office Redesign',
      initialPosition: 35
    }
  ],
  variant: 'standard',
  style: 'modern',
  orientation: 'horizontal',
  handleStyle: 'circle',
  showLabels: true,
  gallery: {
    enabled: true,
    columns: 2,
    gap: 'normal'
  },
  aspectRatio: '4:3',
  maxWidth: '2xl',
  rounded: 'lg',
  shadow: 'lg',
  padding: 'lg'
};

/**
 * All examples export
 */
export const beforeAfterExamples = {
  realEstate: realEstateExample,
  photoEditing: photoEditingExample,
  medical: medicalExample,
  fitness: fitnessExample,
  webDesign: webDesignExample,
  landscape: landscapeExample,
  carDetailing: carDetailingExample,
  gallery: galleryModeExample
};