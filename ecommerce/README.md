# E-commerce Components

> **Specialized components for online stores and e-commerce websites**

## 📍 **Available Components**

### **Product Display**
- **product-card** - Product showcase cards
- **product-grid** - Product listing grids
- **product-detail** - Product detail layouts
- **product-gallery** - Product image galleries

### **Shopping & Cart**
- **cart** - Shopping cart displays
- **checkout** - Checkout process forms
- **wishlist** - Product wishlist items
- **compare** - Product comparison tables

### **Pricing & Offers**
- **pricing-table** - Service/product pricing
- **discount-badge** - Sale and discount labels
- **price-display** - Price formatting displays
- **offer-banner** - Promotional banners

### **Reviews & Social**
- **review** - Customer review displays
- **rating** - Star rating displays
- **testimonial** - Customer testimonials
- **social-proof** - Trust indicators

---

## 🎯 **AI Keywords for This Category**

**Primary**: ecommerce, product, cart, checkout, pricing, shop, store, buy
**Usage**: online-store, e-commerce-site, shopping, product-catalog, retail
**Style**: product-cards, shopping-cart, checkout-form, pricing-table
**Context**: online-shop, retail-site, marketplace, store-front, commerce

---

## 📋 **Component Checklist**

### **Product Components**
- [ ] Product Card
- [ ] Product List Item
- [ ] Product Detail Page
- [ ] Product Gallery
- [ ] Product Variants
- [ ] Product Reviews

### **Shopping Components**
- [ ] Shopping Cart
- [ ] Cart Summary
- [ ] Wishlist
- [ ] Compare Products
- [ ] Recently Viewed
- [ ] Related Products

### **Checkout Components**
- [ ] Checkout Form
- [ ] Payment Methods
- [ ] Shipping Options
- [ ] Order Summary
- [ ] Order Confirmation
- [ ] Invoice Display

### **Marketing Components**
- [ ] Promotional Banner
- [ ] Discount Code
- [ ] Sales Badge
- [ ] Featured Products
- [ ] Best Sellers
- [ ] New Arrivals

---

## 🎨 **Design Variants**

### **Product Variants**
- `minimal` - Clean product display
- `detailed` - Rich product information
- `compact` - Space-efficient layout
- `featured` - Highlighted products

### **Cart Variants**
- `sidebar` - Side panel cart
- `dropdown` - Dropdown cart
- `page` - Full page cart
- `mini` - Compact cart display

### **Pricing Variants**
- `simple` - Basic pricing
- `comparison` - Side-by-side pricing
- `tiered` - Multi-tier pricing
- `promotional` - Sale pricing

---

## 🚀 **Quick Start Example**

```typescript
// Product card usage
const productCard = NexiteComponents.get('nx-ecommerce-product-card');

const productHTML = productCard.template({
  name: 'Premium Headphones',
  price: { current: 199.99, original: 249.99 },
  image: '/products/headphones.jpg',
  rating: 4.5,
  reviews: 128,
  badge: 'Sale',
  variant: 'featured'
});
```

---

## 📱 **E-commerce Features**

All e-commerce components include:
- Mobile-optimized shopping experience
- Touch-friendly product interactions
- Accessible pricing information
- SEO-friendly product markup
- Performance-optimized images
- Conversion-focused design