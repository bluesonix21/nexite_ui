# Layout Components

> **Structural components for page organization and content arrangement**

## 📍 **Available Components**

### **Page Structure**
- **header** - Page headers with navigation and branding
- **footer** - Page footers with links and information
- **main** - Main content area wrappers
- **sidebar** - Side content areas

### **Content Organization**
- **container** - Content width containers
- **section** - Content section wrappers
- **grid** - Grid layout systems
- **flexbox** - Flexible layout containers

### **Visual Separation**
- **divider** - Section dividers and separators
- **spacer** - Spacing and margin controllers
- **border** - Border and outline elements
- **background** - Background pattern containers

### **Layout Utilities**
- **wrapper** - General purpose wrappers
- **stack** - Vertical stacking layouts
- **cluster** - Horizontal grouping layouts
- **center** - Centering containers

---

## 🎯 **AI Keywords for This Category**

**Primary**: layout, container, grid, header, footer, wrapper, section, structure
**Usage**: page-layout, content-structure, responsive-design, layout-system
**Style**: flexible-layout, grid-system, responsive-containers, modern-layout
**Context**: website-structure, page-organization, content-arrangement, layout-framework

---

## 📋 **Component Checklist**

### **Page Structure**
- [ ] Site Header
- [ ] Site Footer
- [ ] Page Header
- [ ] Page Footer
- [ ] Main Content Area
- [ ] Sidebar Layout

### **Content Containers**
- [ ] Max-width Container
- [ ] Full-width Container
- [ ] Centered Container
- [ ] Offset Container
- [ ] Padded Container
- [ ] Responsive Container

### **Grid Systems**
- [ ] 12-Column Grid
- [ ] CSS Grid Layout
- [ ] Flexbox Grid
- [ ] Masonry Grid
- [ ] Auto Grid
- [ ] Responsive Grid

### **Layout Utilities**
- [ ] Vertical Stack
- [ ] Horizontal Cluster
- [ ] Center Alignment
- [ ] Space Between
- [ ] Equal Height
- [ ] Sticky Positioning

---

## 🎨 **Design Variants**

### **Container Variants**
- `narrow` - Narrow content width
- `medium` - Standard content width
- `wide` - Wide content width
- `full` - Full viewport width

### **Header Variants**
- `minimal` - Simple header design
- `navigation` - Header with navigation
- `hero` - Header with hero content
- `sticky` - Fixed position header

### **Footer Variants**
- `simple` - Basic footer
- `links` - Footer with link sections
- `newsletter` - Footer with signup
- `social` - Footer with social links

---

## 🚀 **Quick Start Example**

```typescript
// Container usage
const container = NexiteComponents.get('nx-layout-container');

const containerHTML = container.template({
  maxWidth: 'medium',
  padding: 'default',
  centered: true,
  content: 'Your content here',
  variant: 'responsive'
});
```

---

## 📱 **Responsive Design**

All layout components include:
- Mobile-first responsive design
- Flexible container widths
- Adaptive grid systems
- Scalable spacing systems
- Touch-friendly layouts