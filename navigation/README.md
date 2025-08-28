# Navigation Components

> **Navigation elements for website structure and user flow**

## 📍 **Available Components**

### **Primary Navigation**
- **navbar** - Main site navigation with logo and menu items
- **sidebar** - Side navigation panel for dashboards and apps
- **mobile-menu** - Mobile-optimized hamburger menu

### **Secondary Navigation**
- **breadcrumb** - Navigation path indicator
- **pagination** - Content pagination controls
- **tabs** - Tabbed content navigation
- **stepper** - Multi-step process navigation

### **Utility Navigation**
- **back-to-top** - Scroll to top button
- **skip-links** - Accessibility skip navigation
- **social-links** - Social media navigation

---

## 🎯 **AI Keywords for This Category**

**Primary**: navigation, navbar, menu, header, sidebar, breadcrumb, pagination, tabs
**Usage**: website-navigation, main-menu, site-header, user-navigation, page-navigation
**Style**: sticky-nav, dropdown-menu, mobile-menu, responsive-navigation, hamburger-menu
**Context**: website-header, app-navigation, dashboard-nav, mobile-navigation

---

## 📋 **Component Checklist**

### **Navbar Components**
- [ ] Basic Navbar (logo + links)
- [ ] Navbar with Dropdown
- [ ] Navbar with CTA Button
- [ ] Transparent Navbar
- [ ] Sticky Navbar
- [ ] Multi-level Navbar

### **Mobile Navigation**
- [ ] Hamburger Menu
- [ ] Off-canvas Menu
- [ ] Bottom Navigation
- [ ] Tab Bar Navigation

### **Secondary Navigation**
- [ ] Breadcrumb Trail
- [ ] Page Pagination
- [ ] Tab Navigation
- [ ] Progress Stepper

---

## 🎨 **Design Variants**

### **Style Variants**
- `minimal` - Clean, minimal design
- `modern` - Contemporary styling
- `corporate` - Professional appearance
- `creative` - Unique, artistic design

### **Color Variants**
- `light` - Light background theme
- `dark` - Dark background theme
- `transparent` - Transparent background
- `primary` - Brand color theme

### **Size Variants**
- `compact` - Smaller, space-efficient
- `default` - Standard sizing
- `large` - Prominent, larger size

---

## 🚀 **Quick Start Example**

```typescript
// Basic navbar usage
const navbar = NexiteComponents.get('nx-navigation-navbar');

const navbarHTML = navbar.template({
  logo: 'My Brand',
  menuItems: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' }
  ],
  variant: 'modern',
  theme: 'light'
});
```

---

## 📱 **Responsive Behavior**

All navigation components are mobile-first and include:
- Automatic hamburger menu on small screens
- Touch-friendly button sizes
- Proper spacing for mobile interaction
- Accessibility considerations for screen readers