# Form Components

> **Interactive forms for user input and data collection**

## 📍 **Available Components**

### **Contact & Communication**
- **contact-form** - Multi-field contact forms
- **newsletter** - Email subscription forms
- **feedback** - User feedback and rating forms
- **support** - Help desk and support forms

### **Authentication & User**
- **login** - User login forms
- **register** - User registration forms
- **forgot-password** - Password reset forms
- **profile** - User profile edit forms

### **Business & E-commerce**
- **booking** - Appointment and reservation forms
- **quote** - Request quote forms
- **order** - Order and checkout forms
- **survey** - Survey and questionnaire forms

### **Utility & Search**
- **search** - Search input forms
- **filter** - Content filtering forms
- **upload** - File upload forms
- **subscription** - Service subscription forms

---

## 🎯 **AI Keywords for This Category**

**Primary**: form, contact, newsletter, login, signup, booking, search, feedback
**Usage**: user-input, data-collection, lead-generation, user-authentication
**Style**: modern-forms, clean-inputs, validation, user-friendly, accessible
**Context**: contact-page, authentication, e-commerce, lead-capture, user-interaction

---

## 📋 **Component Checklist**

### **Contact Forms**
- [ ] Basic Contact Form
- [ ] Contact with File Upload
- [ ] Multi-step Contact Form
- [ ] Contact with Map
- [ ] Quick Contact (minimal)
- [ ] Contact with Scheduling

### **Authentication Forms**
- [ ] Simple Login
- [ ] Login with Social Auth
- [ ] Registration Form
- [ ] Password Reset
- [ ] Two-Factor Auth
- [ ] Account Settings

### **Lead Generation**
- [ ] Newsletter Signup
- [ ] Free Trial Signup
- [ ] Download Form
- [ ] Webinar Registration
- [ ] Quote Request
- [ ] Demo Request

### **E-commerce Forms**
- [ ] Checkout Form
- [ ] Shipping Information
- [ ] Payment Forms
- [ ] Product Reviews
- [ ] Wishlist Forms
- [ ] Comparison Forms

---

## 🎨 **Design Variants**

### **Layout Variants**
- `single-column` - Stacked form fields
- `two-column` - Side-by-side fields
- `inline` - Horizontal form layout
- `modal` - Popup form overlay

### **Style Variants**
- `modern` - Contemporary form design
- `minimal` - Clean, simple forms
- `corporate` - Professional appearance
- `creative` - Unique, artistic design

### **Size Variants**
- `compact` - Space-efficient forms
- `default` - Standard form sizing
- `large` - Prominent, larger forms

---

## 🚀 **Quick Start Example**

```typescript
// Newsletter form usage
const newsletter = NexiteComponents.get('nx-forms-newsletter');

const newsletterHTML = newsletter.template({
  title: 'Subscribe to our newsletter',
  description: 'Get weekly updates and insights',
  placeholder: 'Enter your email address',
  buttonText: 'Subscribe',
  variant: 'minimal',
  layout: 'inline'
});
```

---

## 📱 **Responsive & Accessibility**

All form components include:
- Mobile-optimized input sizes
- Proper form labels and ARIA attributes
- Keyboard navigation support
- Error state management
- Loading states for submissions
- Success/failure feedback