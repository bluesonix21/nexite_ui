# Content Components

> **Reusable content blocks and display components**

## 📍 **Available Components**

### **Article & Blog Content**
- **article** - Blog post and article layouts
- **blog-card** - Blog post preview cards
- **author-bio** - Author information blocks
- **related-posts** - Related content suggestions

### **Team & People**
- **team-member** - Team member profiles
- **team-grid** - Team member showcases
- **employee-card** - Staff directory cards
- **speaker-profile** - Event speaker profiles

### **Product & Service**
- **product-card** - Product showcase cards
- **service-block** - Service description blocks
- **feature-highlight** - Feature callout blocks
- **benefit-list** - Benefits and advantages lists

### **Media & Gallery**
- **image-gallery** - Photo gallery layouts
- **video-embed** - Video player embeds
- **media-card** - Media content cards
- **carousel** - Content carousels and sliders

---

## 🎯 **AI Keywords for This Category**

**Primary**: card, article, blog, team, product, gallery, content, media
**Usage**: content-display, information-blocks, product-showcase, team-profiles
**Style**: card-layout, grid-system, content-blocks, media-display
**Context**: blog-site, portfolio, e-commerce, corporate-site, content-marketing

---

## 📋 **Component Checklist**

### **Content Cards**
- [ ] Basic Content Card
- [ ] Card with Image
- [ ] Card with Actions
- [ ] Pricing Card
- [ ] Statistics Card
- [ ] Quote Card

### **Article Content**
- [ ] Blog Post Layout
- [ ] Article Header
- [ ] Article Body
- [ ] Article Footer
- [ ] Related Articles
- [ ] Article Navigation

### **Team Components**
- [ ] Team Member Card
- [ ] Team Grid Layout
- [ ] Team Member Profile
- [ ] Team Stats
- [ ] Team Contact Info
- [ ] Team Social Links

### **Product Display**
- [ ] Product Card
- [ ] Product Grid
- [ ] Product Details
- [ ] Product Comparison
- [ ] Product Reviews
- [ ] Product Gallery

---

## 🎨 **Design Variants**

### **Card Variants**
- `minimal` - Clean, simple cards
- `elevated` - Cards with shadows
- `bordered` - Cards with borders
- `image-top` - Image at top layout
- `horizontal` - Side-by-side layout

### **Grid Variants**
- `2-column` - Two items per row
- `3-column` - Three items per row
- `4-column` - Four items per row
- `masonry` - Pinterest-style layout

### **Style Variants**
- `modern` - Contemporary design
- `classic` - Traditional layout
- `creative` - Artistic presentation
- `corporate` - Professional appearance

---

## 🚀 **Quick Start Example**

```typescript
// Team member card usage
const teamMember = NexiteComponents.get('nx-content-team-member');

const teamHTML = teamMember.template({
  name: 'Jane Smith',
  position: 'Lead Developer',
  bio: 'Experienced full-stack developer with expertise in modern web technologies.',
  image: '/images/team/jane.jpg',
  social: {
    linkedin: 'https://linkedin.com/in/janesmith',
    twitter: 'https://twitter.com/janesmith'
  },
  variant: 'elevated'
});
```

---

## 📱 **Responsive Features**

All content components include:
- Responsive grid systems
- Mobile-optimized card layouts
- Flexible image handling
- Readable typography scaling
- Touch-friendly interactions