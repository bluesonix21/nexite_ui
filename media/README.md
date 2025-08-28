# Media Components

> **Rich media elements for visual content and multimedia experiences**

## 📍 **Available Components**

### **Image & Gallery**
- **image** - Responsive image displays
- **gallery** - Photo gallery layouts
- **lightbox** - Image zoom and overlay
- **slider** - Image carousel sliders

### **Video & Audio**
- **video** - Video player embeds
- **audio** - Audio player controls
- **youtube** - YouTube video embeds
- **vimeo** - Vimeo video embeds

### **Icons & Graphics**
- **icon** - Icon display components
- **logo** - Brand logo displays
- **avatar** - User profile images
- **badge** - Status and notification badges

### **Media Cards**
- **media-card** - Media with content cards
- **video-card** - Video preview cards
- **image-card** - Image with description cards
- **portfolio-item** - Portfolio showcase items

---

## 🎯 **AI Keywords for This Category**

**Primary**: image, video, gallery, media, slider, carousel, player, multimedia
**Usage**: visual-content, media-display, image-gallery, video-player, multimedia
**Style**: responsive-images, media-grid, gallery-layout, video-embed
**Context**: portfolio, media-site, photo-gallery, video-content, visual-showcase

---

## 📋 **Component Checklist**

### **Image Components**
- [ ] Responsive Image
- [ ] Image with Caption
- [ ] Image Gallery Grid
- [ ] Image Carousel
- [ ] Image Lightbox
- [ ] Before/After Image

### **Video Components**
- [ ] Video Player
- [ ] Video Embed
- [ ] Video Thumbnail
- [ ] Video Playlist
- [ ] Video Background
- [ ] Video Gallery

### **Gallery Components**
- [ ] Photo Gallery
- [ ] Masonry Gallery
- [ ] Slideshow Gallery
- [ ] Portfolio Gallery
- [ ] Product Gallery
- [ ] Event Gallery

### **Media Display**
- [ ] Media Card
- [ ] Media List
- [ ] Media Grid
- [ ] Media Carousel
- [ ] Media Timeline
- [ ] Media Comparison

---

## 🎨 **Design Variants**

### **Gallery Variants**
- `grid` - Grid layout gallery
- `masonry` - Pinterest-style layout
- `carousel` - Sliding gallery
- `fullscreen` - Full viewport gallery

### **Image Variants**
- `rounded` - Rounded corners
- `circle` - Circular images
- `shadow` - Drop shadow effect
- `border` - Border frame

### **Video Variants**
- `responsive` - Responsive video embed
- `fullwidth` - Full width video
- `thumbnail` - Video with thumbnail
- `autoplay` - Auto-playing video

---

## 🚀 **Quick Start Example**

```typescript
// Image gallery usage
const gallery = NexiteComponents.get('nx-media-gallery');

const galleryHTML = gallery.template({
  images: [
    { src: '/image1.jpg', alt: 'Description 1' },
    { src: '/image2.jpg', alt: 'Description 2' },
    { src: '/image3.jpg', alt: 'Description 3' }
  ],
  layout: 'grid',
  columns: 3,
  lightbox: true,
  variant: 'modern'
});
```

---

## 📱 **Responsive & Performance**

All media components include:
- Responsive image sizing
- Lazy loading support
- Optimized media formats
- Touch-friendly interactions
- Performance optimization
- SEO-friendly markup