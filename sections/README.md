# Section Components

> **Full-width page sections for building complete web pages**

## 📍 **Available Components**

### **Landing Page Sections**
- **hero** - Hero sections with headlines, descriptions, and CTAs
- **features** - Feature showcases with icons and descriptions
- **testimonials** - Customer testimonials and reviews
- **pricing** - Pricing tables and plans
- **cta** - Call-to-action sections

### **Content Sections**
- **about** - About us sections with team, story, values
- **services** - Service descriptions and offerings
- **portfolio** - Work showcases and case studies
- **blog** - Blog post listings and featured articles
- **gallery** - Image and media galleries

### **Business Sections**
- **stats** - Statistics and numbers display
- **timeline** - Timeline layouts for history/process
- **faq** - Frequently asked questions
- **contact** - Contact information and forms
- **newsletter** - Email subscription sections

---

## 🎯 **AI Keywords for This Category**

**Primary**: hero, features, testimonials, pricing, about, services, portfolio, cta
**Usage**: landing-page, homepage, website-sections, page-builder, content-blocks
**Style**: full-width, responsive-sections, modern-layout, professional-design
**Context**: business-website, saas-landing, portfolio-site, corporate-pages

---

## 📋 **Component Checklist**

### **Hero Sections**
- [ ] Simple Hero (heading + CTA)
- [ ] Hero with Image/Video
- [ ] Split Hero (text + visual)
- [ ] Animated Hero
- [ ] Hero with Form
- [ ] Multi-CTA Hero

### **Feature Sections**
- [ ] 3-Column Features
- [ ] Feature Grid
- [ ] Features with Icons
- [ ] Alternating Features
- [ ] Feature Comparison
- [ ] Interactive Features

### **Social Proof**
- [ ] Testimonial Carousel
- [ ] Testimonial Grid
- [ ] Review Cards
- [ ] Customer Logos
- [ ] Case Studies
- [ ] Success Stories

### **Conversion Sections**
- [ ] Pricing Tables
- [ ] Call-to-Action Blocks
- [ ] Newsletter Signup
- [ ] Contact Sections
- [ ] Lead Generation Forms

---

## 🎨 **Design Variants**

### **Layout Variants**
- `centered` - Center-aligned content
- `split` - Two-column layout
- `full-width` - Edge-to-edge design
- `contained` - Max-width container

### **Style Variants**
- `minimal` - Clean, spacious design
- `modern` - Contemporary styling
- `bold` - Strong, impactful design
- `elegant` - Sophisticated appearance

### **Background Variants**
- `white` - White background
- `gray` - Light gray background
- `dark` - Dark background
- `gradient` - Gradient background
- `image` - Background image

---

## 🚀 **Quick Start Example**

```typescript
// Hero section usage
const hero = NexiteComponents.get('nx-sections-hero');

const heroHTML = hero.template({
  title: 'Build Amazing Websites',
  subtitle: 'Create professional sites with our AI-powered builder',
  primaryCTA: { text: 'Get Started', href: '/signup' },
  secondaryCTA: { text: 'Learn More', href: '/about' },
  variant: 'split',
  background: 'gradient'
});
```

---

## 📱 **Responsive Design**

All section components include:
- Mobile-first responsive design
- Flexible grid systems
- Optimized typography scaling
- Touch-friendly interactive elements
- Performance-optimized images