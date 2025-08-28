// content/bento-grid/variants.ts
var layoutVariants = {
  magazine: {
    container: "w-full",
    grid: "grid-flow-dense",
    item: "transform-gpu",
    overlay: "backdrop-blur-sm",
    content: "z-10 relative"
  },
  mosaic: {
    container: "w-full overflow-hidden",
    grid: "auto-rows-[200px] md:auto-rows-[250px] lg:auto-rows-[300px]",
    item: "transform-gpu perspective-1000",
    overlay: "backdrop-blur-md",
    content: "z-20 relative"
  },
  featured: {
    container: "w-full",
    grid: "grid-flow-row",
    item: "transition-all duration-300",
    overlay: "backdrop-blur-sm",
    content: "z-10 relative"
  },
  balanced: {
    container: "w-full",
    grid: "auto-rows-fr",
    item: "aspect-square",
    overlay: "backdrop-blur-sm",
    content: "z-10 relative"
  },
  cascade: {
    container: "w-full",
    grid: "columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4",
    item: "break-inside-avoid mb-4",
    overlay: "backdrop-blur-sm",
    content: "z-10 relative"
  },
  minimal: {
    container: "w-full",
    grid: "gap-8 lg:gap-12",
    item: "shadow-sm hover:shadow-xl",
    overlay: "bg-white/95 dark:bg-black/95",
    content: "z-10 relative"
  },
  compact: {
    container: "w-full",
    grid: "gap-2 lg:gap-3",
    item: "rounded-lg overflow-hidden",
    overlay: "backdrop-blur-sm",
    content: "z-10 relative"
  },
  editorial: {
    container: "w-full bg-gray-50 dark:bg-gray-900",
    grid: "gap-px bg-gray-200 dark:bg-gray-800",
    item: "bg-white dark:bg-gray-900",
    overlay: "bg-gradient-to-t from-black/80 to-transparent",
    content: "z-10 relative"
  }
};
var styleVariants = {
  modern: {
    container: "bg-white dark:bg-gray-950",
    item: "rounded-xl lg:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300",
    overlay: "bg-gradient-to-t from-black/70 via-black/30 to-transparent",
    text: "text-white",
    accent: "bg-blue-500"
  },
  glassmorphic: {
    container: "bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950",
    item: "rounded-2xl overflow-hidden backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10",
    overlay: "backdrop-blur-xl bg-gradient-to-t from-white/40 to-transparent dark:from-black/40",
    text: "text-gray-900 dark:text-white",
    accent: "bg-gradient-to-r from-purple-500 to-pink-500"
  },
  brutalist: {
    container: "bg-yellow-50 dark:bg-gray-950",
    item: "border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,1)]",
    overlay: "bg-black dark:bg-white text-white dark:text-black",
    text: "font-mono uppercase",
    accent: "bg-red-500"
  },
  neomorphic: {
    container: "bg-gray-100 dark:bg-gray-900",
    item: "rounded-2xl bg-gray-100 dark:bg-gray-900 shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff] dark:shadow-[20px_20px_60px_#1a1a1a,-20px_-20px_60px_#2a2a2a]",
    overlay: "bg-white/80 dark:bg-black/80 backdrop-blur-sm",
    text: "text-gray-800 dark:text-gray-200",
    accent: "bg-gradient-to-r from-blue-400 to-purple-400"
  },
  flat: {
    container: "bg-white dark:bg-gray-900",
    item: "rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800",
    overlay: "bg-primary/90",
    text: "text-gray-900 dark:text-white",
    accent: "bg-primary"
  },
  material: {
    container: "bg-gray-50 dark:bg-gray-900",
    item: "rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-1",
    overlay: "bg-gradient-to-t from-black/60 to-transparent",
    text: "text-white",
    accent: "bg-indigo-500"
  },
  organic: {
    container: "bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-950",
    item: "rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]",
    overlay: "bg-gradient-to-br from-green-500/20 to-blue-500/20 backdrop-blur-md",
    text: "text-gray-900 dark:text-white",
    accent: "bg-gradient-to-r from-green-400 to-blue-400"
  },
  cyberpunk: {
    container: "bg-black",
    item: "clip-path-polygon-[0_0,100%_0,100%_calc(100%-20px),calc(100%-20px)_100%,0_100%] border-2 border-cyan-500 shadow-[0_0_20px_rgba(0,255,255,0.5)] hover:shadow-[0_0_40px_rgba(0,255,255,0.8)]",
    overlay: "bg-gradient-to-t from-purple-900/90 via-pink-900/50 to-transparent",
    text: "text-cyan-300 font-mono",
    accent: "bg-gradient-to-r from-cyan-500 to-purple-500"
  }
};
var animationVariants = {
  subtle: {
    container: "",
    item: "transition-transform duration-300 hover:scale-[1.02]",
    overlay: "transition-opacity duration-300"
  },
  dynamic: {
    container: "",
    item: "transition-all duration-500 hover:scale-105 hover:rotate-1",
    overlay: "transition-all duration-500"
  },
  smooth: {
    container: "",
    item: "transition-all duration-700 ease-in-out hover:scale-[1.03]",
    overlay: "transition-all duration-700 ease-in-out"
  },
  bouncy: {
    container: "",
    item: "transition-transform duration-300 hover:scale-110 hover:-rotate-2 hover:animate-bounce",
    overlay: "transition-opacity duration-300"
  },
  glitch: {
    container: "",
    item: "hover:animate-glitch",
    overlay: "hover:animate-pulse"
  },
  morphing: {
    container: "",
    item: "transition-all duration-500 hover:rounded-[3rem] hover:scale-105",
    overlay: "transition-all duration-500"
  },
  parallax: {
    container: "perspective-1000",
    item: "transform-gpu transition-transform duration-700 hover:translateZ-10",
    overlay: "transition-opacity duration-700"
  },
  none: {
    container: "",
    item: "",
    overlay: ""
  }
};
var gapVariants = {
  none: "gap-0",
  tight: "gap-2",
  normal: "gap-4 lg:gap-6",
  relaxed: "gap-6 lg:gap-8",
  loose: "gap-8 lg:gap-12"
};
var overlayStyles = {
  none: "",
  dark: "bg-black/60",
  light: "bg-white/60",
  gradient: "bg-gradient-to-t from-black/80 via-black/40 to-transparent"
};
var itemAnimations = {
  zoom: "hover:scale-105",
  slide: "hover:translate-x-2",
  fade: "hover:opacity-90",
  parallax: "hover:translateZ-10"
};
var bentoGridVariants = {
  layout: layoutVariants,
  style: styleVariants,
  animation: animationVariants,
  gap: gapVariants
};

// content/bento-grid/template.ts
function getSpanClasses(item, variant) {
  if (variant === "magazine" && item.featured) {
    return "col-span-2 row-span-2 lg:col-span-3 lg:row-span-2";
  }
  const cols = item.span?.cols || 1;
  const rows = item.span?.rows || 1;
  const colClasses = {
    1: "col-span-1",
    2: "col-span-1 lg:col-span-2",
    3: "col-span-1 lg:col-span-2 xl:col-span-3",
    4: "col-span-2 lg:col-span-3 xl:col-span-4"
  };
  const rowClasses = {
    1: "row-span-1",
    2: "row-span-1 lg:row-span-2",
    3: "row-span-1 lg:row-span-2 xl:row-span-3"
  };
  return `${colClasses[cols]} ${rowClasses[rows]}`;
}
function generateOverlay(item, showOverlay) {
  if (!showOverlay) return "";
  const overlayClass = overlayStyles[item.overlay || "gradient"];
  return `
    <div class="${overlayClass} absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <div class="absolute bottom-0 left-0 right-0 p-4 lg:p-6">
        ${item.category ? `
          <span class="inline-block px-3 py-1 mb-2 text-xs font-semibold text-white bg-white/20 backdrop-blur-sm rounded-full">
            ${item.category}
          </span>
        ` : ""}
        
        <h3 class="text-lg lg:text-xl font-bold text-white mb-2 line-clamp-2">
          ${item.title}
        </h3>
        
        ${item.description ? `
          <p class="text-sm text-white/90 line-clamp-2 mb-3">
            ${item.description}
          </p>
        ` : ""}
        
        ${item.author ? `
          <div class="flex items-center gap-3">
            ${item.author.avatar ? `
              <img src="${item.author.avatar}" alt="${item.author.name}" 
                class="w-8 h-8 rounded-full object-cover ring-2 ring-white/30" />
            ` : ""}
            <div class="text-sm">
              <p class="font-medium text-white">${item.author.name}</p>
              ${item.author.role ? `
                <p class="text-white/70 text-xs">${item.author.role}</p>
              ` : ""}
            </div>
          </div>
        ` : ""}
        
        ${item.stats ? `
          <div class="flex items-center gap-4 mt-3 text-xs text-white/80">
            ${item.stats.views ? `
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                ${item.stats.views}
              </span>
            ` : ""}
            ${item.stats.likes ? `
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                ${item.stats.likes}
              </span>
            ` : ""}
          </div>
        ` : ""}
      </div>
    </div>
  `;
}
function generateGridItem(item, props2, index) {
  const spanClasses = getSpanClasses(item, props2.variant || "magazine");
  const animationClass = itemAnimations[props2.animation || "subtle"];
  const alignmentClasses = {
    "top-left": "items-start justify-start text-left",
    "top-right": "items-start justify-end text-right",
    "center": "items-center justify-center text-center",
    "bottom-left": "items-end justify-start text-left",
    "bottom-right": "items-end justify-end text-right"
  };
  const bgColor = item.background?.type === "gradient" ? item.background.value : item.background?.type === "color" ? item.background.value : "bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900";
  const wrapperTag = item.href ? "a" : "div";
  const wrapperAttrs = item.href ? `href="${item.href}"` : "";
  return `
    <${wrapperTag} ${wrapperAttrs}
      class="group relative overflow-hidden rounded-xl lg:rounded-2xl ${spanClasses} ${animationClass} ${item.className || ""}"
      data-bento-item="${item.id}"
      ${props2.lazyLoad ? 'data-lazy="true"' : ""}
    >
      <div class="relative w-full h-full min-h-[200px] lg:min-h-[250px] ${bgColor}">
        ${item.image ? `
          <img src="${item.image}" alt="${item.title}" 
            class="absolute inset-0 w-full h-full object-cover"
            ${props2.lazyLoad ? 'loading="lazy"' : ""} />
        ` : item.video ? `
          <video class="absolute inset-0 w-full h-full object-cover" 
            autoplay muted loop playsinline>
            <source src="${item.video}" type="video/mp4" />
          </video>
        ` : item.icon ? `
          <div class="absolute inset-0 flex ${alignmentClasses[item.align || "center"]} p-8">
            <svg class="w-16 h-16 lg:w-24 lg:h-24 text-gray-600 dark:text-gray-400" 
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <!-- Icon SVG content would go here -->
            </svg>
          </div>
        ` : ""}
        
        ${!props2.showOverlay && (item.title || item.description) ? `
          <div class="absolute inset-0 flex flex-col ${alignmentClasses[item.align || "bottom-left"]} p-4 lg:p-6 
            bg-gradient-to-t from-black/60 via-black/20 to-transparent">
            ${item.category ? `
              <span class="inline-block px-2 py-1 mb-2 text-xs font-semibold text-white/90 
                bg-white/20 backdrop-blur-sm rounded-full w-fit">
                ${item.category}
              </span>
            ` : ""}
            <h3 class="text-lg lg:text-xl font-bold text-white mb-1">
              ${item.title}
            </h3>
            ${item.description ? `
              <p class="text-sm text-white/90 line-clamp-2">
                ${item.description}
              </p>
            ` : ""}
          </div>
        ` : ""}
        
        ${generateOverlay(item, props2.showOverlay || false)}
      </div>
    </${wrapperTag}>
  `;
}
function generateFilters(props2) {
  if (!props2.filters?.enabled) return "";
  return `
    <div class="flex flex-wrap items-center gap-2 mb-8">
      <button 
        class="px-4 py-2 text-sm font-medium rounded-full transition-colors
          ${!props2.filters.activeCategory ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"}"
        data-filter="all">
        All
      </button>
      ${props2.filters.categories.map((cat) => `
        <button 
          class="px-4 py-2 text-sm font-medium rounded-full transition-colors
            ${props2.filters?.activeCategory === cat ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"}"
          data-filter="${cat}">
          ${cat}
        </button>
      `).join("")}
    </div>
  `;
}
function bentoGridTemplate(props2) {
  const variant = props2.variant || "magazine";
  const style = props2.style || "modern";
  const animation = props2.animation || "subtle";
  const gap = props2.gap || "normal";
  const columns = props2.columns || 4;
  const maxWidth = props2.maxWidth || "xl";
  const padding = props2.padding || "md";
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const animationConfig = animationVariants[animation];
  const gapClass = gapVariants[gap];
  const maxWidthClasses4 = {
    "md": "max-w-3xl",
    "lg": "max-w-5xl",
    "xl": "max-w-7xl",
    "2xl": "max-w-[1536px]",
    "full": "max-w-full"
  };
  const paddingClasses = {
    "none": "",
    "sm": "px-4 py-8",
    "md": "px-6 py-12",
    "lg": "px-8 py-16",
    "xl": "px-12 py-20"
  };
  const gridColumns2 = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    5: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
    6: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
  };
  return `
    <section id="${props2.sectionId || "bento-grid"}" 
      class="${layoutConfig.container} ${styleConfig.container} ${animationConfig.container} 
        ${paddingClasses[padding]} ${props2.containerClassName || ""}">
      
      <div class="${maxWidthClasses4[maxWidth]} mx-auto">
        ${props2.title || props2.description ? `
          <div class="mb-8 lg:mb-12 text-center">
            ${props2.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4">
                ${props2.title}
              </h2>
            ` : ""}
            ${props2.description ? `
              <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                ${props2.description}
              </p>
            ` : ""}
          </div>
        ` : ""}
        
        ${generateFilters(props2)}
        
        <div class="grid ${gridColumns2[columns]} ${gapClass} ${props2.masonry ? "auto-rows-auto" : "auto-rows-fr"} 
          ${props2.gridClassName || ""}">
          ${props2.items.map((item, index) => generateGridItem(item, props2)).join("")}
        </div>
        
        ${props2.viewAll ? `
          <div class="mt-12 text-center">
            <a href="${props2.viewAll.href}" 
              class="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium 
                bg-primary text-white rounded-full hover:bg-primary-dark transition-colors">
              ${props2.viewAll.text}
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        ` : ""}
      </div>
    </section>
  `;
}

// content/bento-grid/index.ts
var bentoGridComponent = {
  // Basic Information
  id: "nx-content-bento-grid",
  label: "Bento Grid Gallery",
  category: "content",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="7" height="7" x="3" y="3" rx="1"/>
    <rect width="7" height="7" x="14" y="3" rx="1"/>
    <rect width="7" height="7" x="14" y="14" rx="1"/>
    <rect width="7" height="7" x="3" y="14" rx="1"/>
  </svg>`,
  description: "Modern magazine-style grid layout with asymmetric tiles and rich media support",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A sophisticated bento grid gallery component inspired by modern magazine layouts. Features asymmetric grid tiles, support for mixed media (images, videos, icons), multiple layout variants (magazine, mosaic, featured, balanced), rich styling options (glassmorphic, brutalist, neomorphic), hover animations, overlay effects, and responsive design. Perfect for portfolios, galleries, blogs, and showcase sections.",
    keywords: [
      // Primary keywords
      "bento",
      "grid",
      "gallery",
      "magazine",
      "mosaic",
      "masonry",
      // Layout keywords
      "asymmetric",
      "tiles",
      "cards",
      "blocks",
      "layout",
      "showcase",
      "portfolio",
      "media-grid",
      "image-grid",
      "content-grid",
      // Style keywords
      "modern",
      "contemporary",
      "editorial",
      "artistic",
      "creative",
      "glassmorphic",
      "brutalist",
      "neomorphic",
      "material",
      "organic",
      // Feature keywords
      "responsive",
      "adaptive",
      "lazy-loading",
      "hover-effects",
      "overlay",
      "filters",
      "categories",
      "lightbox",
      "infinite-scroll",
      // Use case keywords
      "featured-content",
      "highlights",
      "collection",
      "exhibition",
      "work-showcase",
      "project-gallery",
      "media-library",
      "content-hub"
    ],
    useCases: [
      "portfolio",
      "gallery",
      "blog",
      "magazine",
      "showcase",
      "featured-content",
      "media-grid",
      "homepage",
      "landing-page",
      "about-page",
      "work-page",
      "projects-page"
    ],
    styles: [
      "modern",
      "glassmorphic",
      "brutalist",
      "neomorphic",
      "flat",
      "material",
      "organic",
      "cyberpunk",
      "minimal"
    ],
    variants: [
      "magazine",
      "mosaic",
      "featured",
      "balanced",
      "cascade",
      "minimal",
      "compact",
      "editorial"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [
      "nx-sections-portfolio"
    ],
    intents: [
      "Add bento grid",
      "Create magazine layout",
      "Add portfolio grid",
      "Create gallery section",
      "Add mosaic layout",
      "Create masonry grid",
      "Add featured content grid",
      "Create showcase section",
      "Add media gallery",
      "Create asymmetric grid",
      "Add content tiles",
      "Create editorial layout"
    ],
    industries: [
      "creative",
      "design",
      "photography",
      "art",
      "media",
      "publishing",
      "portfolio",
      "agency",
      "studio",
      "gallery",
      "magazine",
      "blog",
      "news",
      "entertainment"
    ]
  },
  // Template & Rendering
  template: bentoGridTemplate,
  // Default Props
  defaultProps: {
    items: [
      {
        id: "1",
        title: "Featured Project",
        description: "An innovative solution that pushes boundaries",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe",
        category: "Innovation",
        featured: true,
        span: { cols: 2, rows: 2 },
        overlay: "gradient",
        animation: "zoom"
      },
      {
        id: "2",
        title: "Creative Design",
        description: "Beautiful and functional",
        image: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
        category: "Design",
        span: { cols: 1, rows: 1 },
        overlay: "gradient"
      },
      {
        id: "3",
        title: "Tech Innovation",
        description: "Cutting-edge technology",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64",
        category: "Technology",
        span: { cols: 1, rows: 2 },
        overlay: "gradient"
      },
      {
        id: "4",
        title: "Brand Story",
        description: "Our journey and vision",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
        category: "Story",
        span: { cols: 2, rows: 1 },
        overlay: "gradient"
      },
      {
        id: "5",
        title: "Team Culture",
        description: "Meet our amazing team",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
        category: "People",
        span: { cols: 1, rows: 1 },
        overlay: "gradient"
      }
    ],
    variant: "magazine",
    style: "modern",
    animation: "subtle",
    columns: 4,
    gap: "normal",
    padding: "md",
    maxWidth: "xl",
    showOverlay: true,
    lazyLoad: true,
    aspectRatio: "auto",
    responsive: {
      mobile: {
        columns: 1,
        gap: "tight"
      },
      tablet: {
        columns: 2,
        gap: "normal"
      }
    }
  },
  // Variants Configuration
  variants: bentoGridVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: true,
    animations: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss"],
  responsive: true,
  requiredProps: ["items"],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "Discover Our Work",
      description: "Explore our latest projects and creative solutions",
      items: [
        {
          id: "demo-1",
          title: "AI-Powered Platform",
          description: "Next-generation artificial intelligence solutions for modern businesses",
          image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
          category: "AI & Technology",
          featured: true,
          span: { cols: 2, rows: 2 },
          author: {
            name: "Sarah Johnson",
            avatar: "https://i.pravatar.cc/150?img=1",
            role: "Lead Designer"
          },
          stats: {
            views: "12.5k",
            likes: "3.2k"
          }
        },
        {
          id: "demo-2",
          title: "Sustainable Design",
          description: "Eco-friendly solutions for a better tomorrow",
          image: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1",
          category: "Sustainability",
          span: { cols: 1, rows: 1 },
          stats: {
            views: "8.3k",
            likes: "2.1k"
          }
        },
        {
          id: "demo-3",
          title: "Digital Transformation",
          description: "Revolutionizing business through technology",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
          category: "Innovation",
          span: { cols: 1, rows: 2 },
          author: {
            name: "Mike Chen",
            avatar: "https://i.pravatar.cc/150?img=3",
            role: "Tech Lead"
          }
        },
        {
          id: "demo-4",
          title: "Creative Campaign",
          description: "Award-winning marketing campaign that drove results",
          image: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
          category: "Marketing",
          span: { cols: 2, rows: 1 },
          stats: {
            views: "15.7k",
            likes: "4.5k"
          }
        },
        {
          id: "demo-5",
          title: "User Experience",
          description: "Intuitive interfaces that delight users",
          image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e",
          category: "UX Design",
          span: { cols: 1, rows: 1 }
        },
        {
          id: "demo-6",
          title: "Brand Evolution",
          description: "Transforming brands for the digital age",
          image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3",
          category: "Branding",
          span: { cols: 1, rows: 1 },
          author: {
            name: "Emma Wilson",
            avatar: "https://i.pravatar.cc/150?img=5",
            role: "Brand Director"
          }
        }
      ],
      variant: "magazine",
      style: "glassmorphic",
      animation: "smooth",
      columns: 4,
      gap: "normal",
      showOverlay: true,
      filters: {
        enabled: true,
        categories: ["AI & Technology", "Sustainability", "Innovation", "Marketing", "UX Design", "Branding"]
      },
      viewAll: {
        text: "View All Projects",
        href: "/portfolio"
      }
    },
    containerClasses: "min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950",
    description: "Modern magazine-style grid layout perfect for showcasing portfolio items, blog posts, or featured content"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["bento", "grid", "gallery", "magazine", "portfolio", "showcase", "modern", "responsive"]
};
var bento_grid_default = bentoGridComponent;

// content/blog-cards/variants.ts
var cardStylePresets = {
  classic: {
    variant: "classic",
    imagePosition: "top",
    imageSize: "md",
    radius: "lg",
    shadow: "md",
    border: "solid",
    hoverEffect: "lift",
    textAlign: "left",
    gradientOverlay: false
  },
  modern: {
    variant: "modern",
    imagePosition: "top",
    imageSize: "lg",
    radius: "xl",
    shadow: "lg",
    border: "none",
    hoverEffect: "scale",
    textAlign: "left",
    gradientOverlay: false
  },
  minimal: {
    variant: "minimal",
    imagePosition: "none",
    imageSize: "sm",
    radius: "none",
    shadow: "none",
    border: "none",
    hoverEffect: "none",
    textAlign: "left",
    gradientOverlay: false
  },
  overlay: {
    variant: "overlay",
    imagePosition: "background",
    imageSize: "cover",
    radius: "lg",
    shadow: "xl",
    border: "none",
    hoverEffect: "overlay",
    textAlign: "left",
    gradientOverlay: true
  },
  glass: {
    variant: "glass",
    imagePosition: "background",
    imageSize: "cover",
    radius: "xl",
    shadow: "xl",
    border: "none",
    hoverEffect: "glow",
    textAlign: "center",
    gradientOverlay: true
  },
  neumorphic: {
    variant: "neumorphic",
    imagePosition: "top",
    imageSize: "md",
    radius: "xl",
    shadow: "none",
    border: "none",
    hoverEffect: "lift",
    textAlign: "left",
    gradientOverlay: false
  },
  material: {
    variant: "material",
    imagePosition: "top",
    imageSize: "lg",
    radius: "md",
    shadow: "md",
    border: "none",
    hoverEffect: "lift",
    textAlign: "left",
    gradientOverlay: false
  }
};
var layoutPresets = {
  grid: {
    type: "grid",
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: "lg",
    aspectRatio: "video",
    featuredFirst: false,
    alternating: false,
    alignment: "left"
  },
  list: {
    type: "list",
    columns: {
      mobile: 1,
      tablet: 1,
      desktop: 1
    },
    gap: "md",
    aspectRatio: "landscape",
    featuredFirst: false,
    alternating: false,
    alignment: "left"
  },
  masonry: {
    type: "masonry",
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: "lg",
    aspectRatio: "auto",
    featuredFirst: false,
    alternating: false,
    alignment: "left"
  },
  magazine: {
    type: "magazine",
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: "lg",
    aspectRatio: "auto",
    featuredFirst: true,
    alternating: false,
    alignment: "left"
  },
  minimal: {
    type: "minimal",
    columns: {
      mobile: 1,
      tablet: 1,
      desktop: 1
    },
    gap: "xl",
    aspectRatio: "auto",
    featuredFirst: false,
    alternating: false,
    alignment: "left"
  },
  timeline: {
    type: "timeline",
    columns: {
      mobile: 1,
      tablet: 1,
      desktop: 1
    },
    gap: "lg",
    aspectRatio: "landscape",
    featuredFirst: false,
    alternating: true,
    alignment: "center"
  },
  compact: {
    type: "compact",
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 4
    },
    gap: "sm",
    aspectRatio: "square",
    featuredFirst: false,
    alternating: false,
    alignment: "left"
  }
};
var displayPresets = {
  full: {
    showTitle: true,
    titleLines: 2,
    showExcerpt: true,
    excerptLength: 150,
    showAuthor: true,
    authorDisplay: "both",
    showDate: true,
    dateFormat: "relative",
    showReadingTime: true,
    showCategories: true,
    showTags: true,
    maxTags: 3,
    showStats: true,
    statsToShow: ["views", "likes", "comments"],
    showBadges: true,
    showFormatIcon: true
  },
  standard: {
    showTitle: true,
    titleLines: 2,
    showExcerpt: true,
    excerptLength: 120,
    showAuthor: true,
    authorDisplay: "name",
    showDate: true,
    dateFormat: "short",
    showReadingTime: true,
    showCategories: true,
    showTags: false,
    showStats: false,
    showBadges: false,
    showFormatIcon: false
  },
  minimal: {
    showTitle: true,
    titleLines: 2,
    showExcerpt: false,
    showAuthor: false,
    showDate: true,
    dateFormat: "relative",
    showReadingTime: false,
    showCategories: false,
    showTags: false,
    showStats: false,
    showBadges: false,
    showFormatIcon: false
  },
  detailed: {
    showTitle: true,
    titleLines: 3,
    showExcerpt: true,
    excerptLength: 200,
    showAuthor: true,
    authorDisplay: "both",
    showDate: true,
    dateFormat: "long",
    showReadingTime: true,
    showCategories: true,
    showTags: true,
    maxTags: 5,
    showStats: true,
    statsToShow: ["views", "likes", "comments", "shares"],
    showBadges: true,
    showFormatIcon: true
  },
  compact: {
    showTitle: true,
    titleLines: 1,
    showExcerpt: false,
    showAuthor: false,
    showDate: false,
    showReadingTime: false,
    showCategories: true,
    showTags: false,
    showStats: false,
    showBadges: false,
    showFormatIcon: false
  }
};
var animationPresets = {
  none: {
    enabled: false
  },
  subtle: {
    enabled: true,
    entryAnimation: "fade",
    stagger: 100,
    hoverAnimation: true,
    imageAnimation: "none",
    scrollAnimation: false,
    loadingAnimation: "skeleton"
  },
  smooth: {
    enabled: true,
    entryAnimation: "slide",
    stagger: 150,
    hoverAnimation: true,
    imageAnimation: "zoom",
    scrollAnimation: true,
    loadingAnimation: "pulse"
  },
  dynamic: {
    enabled: true,
    entryAnimation: "scale",
    stagger: 100,
    hoverAnimation: true,
    imageAnimation: "pan",
    scrollAnimation: true,
    loadingAnimation: "skeleton"
  },
  energetic: {
    enabled: true,
    entryAnimation: "flip",
    stagger: 200,
    hoverAnimation: true,
    imageAnimation: "parallax",
    scrollAnimation: true,
    loadingAnimation: "spinner"
  }
};
var cardVariantStyles = {
  classic: `
    bg-white dark:bg-gray-800
    border border-gray-200 dark:border-gray-700
    overflow-hidden
    transition-all duration-300
  `,
  modern: `
    bg-white dark:bg-gray-800
    overflow-hidden
    transition-all duration-300
  `,
  minimal: `
    bg-transparent
    transition-all duration-300
  `,
  overlay: `
    relative
    overflow-hidden
    bg-cover bg-center
    text-white
  `,
  glass: `
    bg-white/20 dark:bg-black/20
    backdrop-blur-md
    border border-white/20 dark:border-white/10
    overflow-hidden
  `,
  neumorphic: `
    bg-gray-100 dark:bg-gray-800
    shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]
    dark:shadow-[20px_20px_60px_#1a1a1a,-20px_-20px_60px_#2e2e2e]
    overflow-hidden
  `,
  material: `
    bg-white dark:bg-gray-800
    overflow-hidden
    transition-all duration-300
  `
};
var hoverEffectStyles = {
  none: "",
  lift: `
    hover:-translate-y-2
    hover:shadow-2xl
  `,
  scale: `
    hover:scale-105
    hover:shadow-xl
  `,
  rotate: `
    hover:rotate-1
    hover:shadow-xl
  `,
  flip: `
    transform-style: preserve-3d
    hover:rotateY-180
  `,
  glow: `
    hover:shadow-[0_0_30px_rgba(var(--primary-rgb),0.3)]
  `,
  overlay: `
    hover:before:opacity-100
    before:absolute before:inset-0
    before:bg-gradient-to-t before:from-black/80 before:to-transparent
    before:opacity-0 before:transition-opacity
  `
};
var badgeStyles = {
  featured: "px-2 py-1 text-xs font-bold bg-yellow-500 text-white rounded",
  new: "px-2 py-1 text-xs font-bold bg-green-500 text-white rounded",
  sponsored: "px-2 py-1 text-xs font-bold bg-blue-500 text-white rounded",
  trending: "px-2 py-1 text-xs font-bold bg-red-500 text-white rounded",
  premium: "px-2 py-1 text-xs font-bold bg-purple-500 text-white rounded"
};
var formatIcons = {
  standard: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
  </svg>`,
  video: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
  </svg>`,
  audio: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>
  </svg>`,
  gallery: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
  </svg>`,
  quote: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
  </svg>`,
  link: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
  </svg>`
};
var statIcons = {
  views: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
  </svg>`,
  likes: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
  </svg>`,
  comments: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
  </svg>`,
  shares: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9.032 4.026a3 3 0 10-4.026-4.026m4.026 4.026a3 3 0 00-4.026-4.026M6 12a3 3 0 110-6 3 3 0 010 6zm12 0a3 3 0 110-6 3 3 0 010 6zm-6 6a3 3 0 110-6 3 3 0 010 6z"/>
  </svg>`
};
var themeConfigs = {
  light: {
    container: "bg-gray-50",
    card: "bg-white",
    text: "text-gray-900",
    muted: "text-gray-600",
    accent: "text-primary",
    border: "border-gray-200",
    hover: "hover:bg-gray-50"
  },
  dark: {
    container: "bg-gray-900",
    card: "bg-gray-800",
    text: "text-white",
    muted: "text-gray-400",
    accent: "text-primary",
    border: "border-gray-700",
    hover: "hover:bg-gray-700"
  },
  gradient: {
    container: "bg-gradient-to-br from-purple-50 to-pink-50",
    card: "bg-white/90 backdrop-blur-sm",
    text: "text-gray-900",
    muted: "text-gray-700",
    accent: "text-purple-600",
    border: "border-purple-200/50",
    hover: "hover:bg-white"
  },
  auto: {
    container: "",
    card: "bg-card",
    text: "text-foreground",
    muted: "text-muted-foreground",
    accent: "text-primary",
    border: "border-border",
    hover: "hover:bg-muted"
  }
};
var skeletonStyles = {
  card: `
    animate-pulse
    bg-gray-200 dark:bg-gray-700
    rounded-lg
  `,
  image: `
    h-48 w-full
    bg-gray-300 dark:bg-gray-600
    rounded-t-lg
  `,
  title: `
    h-6 w-3/4
    bg-gray-300 dark:bg-gray-600
    rounded
    mb-2
  `,
  text: `
    h-4 w-full
    bg-gray-300 dark:bg-gray-600
    rounded
    mb-2
  `,
  avatar: `
    h-8 w-8
    bg-gray-300 dark:bg-gray-600
    rounded-full
  `
};
var blogPresets = {
  modernGrid: {
    name: "Modern Grid",
    description: "Clean grid layout with modern cards",
    config: {
      layout: layoutPresets.grid,
      style: cardStylePresets.modern,
      display: displayPresets.standard,
      animation: animationPresets.smooth
    }
  },
  minimalList: {
    name: "Minimal List",
    description: "Simple list layout with minimal styling",
    config: {
      layout: layoutPresets.list,
      style: cardStylePresets.minimal,
      display: displayPresets.minimal,
      animation: animationPresets.subtle
    }
  },
  magazineLayout: {
    name: "Magazine Layout",
    description: "Magazine-style layout with featured post",
    config: {
      layout: layoutPresets.magazine,
      style: cardStylePresets.modern,
      display: displayPresets.full,
      animation: animationPresets.dynamic
    }
  },
  masonryCards: {
    name: "Masonry Cards",
    description: "Pinterest-style masonry layout",
    config: {
      layout: layoutPresets.masonry,
      style: cardStylePresets.material,
      display: displayPresets.standard,
      animation: animationPresets.smooth
    }
  },
  overlayCards: {
    name: "Overlay Cards",
    description: "Cards with text overlay on images",
    config: {
      layout: layoutPresets.grid,
      style: cardStylePresets.overlay,
      display: displayPresets.minimal,
      animation: animationPresets.dynamic
    }
  },
  timeline: {
    name: "Timeline",
    description: "Chronological timeline layout",
    config: {
      layout: layoutPresets.timeline,
      style: cardStylePresets.classic,
      display: displayPresets.standard,
      animation: animationPresets.smooth
    }
  },
  compactGrid: {
    name: "Compact Grid",
    description: "Space-efficient compact grid",
    config: {
      layout: layoutPresets.compact,
      style: cardStylePresets.minimal,
      display: displayPresets.compact,
      animation: animationPresets.subtle
    }
  }
};
var blogCardsVariants = {
  styles: cardStylePresets,
  layouts: layoutPresets,
  displays: displayPresets,
  animations: animationPresets,
  presets: blogPresets,
  components: {
    cards: cardVariantStyles,
    hovers: hoverEffectStyles,
    badges: badgeStyles,
    formatIcons,
    statIcons,
    themes: themeConfigs,
    skeletons: skeletonStyles
  }
};

// content/blog-cards/template.ts
function formatDate(date, format = "relative") {
  const d = new Date(date);
  const now = /* @__PURE__ */ new Date();
  const diffTime = Math.abs(now.getTime() - d.getTime());
  const diffDays = Math.ceil(diffTime / (1e3 * 60 * 60 * 24));
  switch (format) {
    case "relative":
      if (diffDays === 0) return "Today";
      if (diffDays === 1) return "Yesterday";
      if (diffDays < 7) return `${diffDays} days ago`;
      if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
      if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
      return `${Math.floor(diffDays / 365)} years ago`;
    case "short":
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    case "long":
      return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    default:
      return d.toLocaleDateString();
  }
}
function generateAuthor(author, display = "both", theme) {
  if (!author) return "";
  if (display === "avatar") {
    return author.avatar ? `
      <img src="${author.avatar}" alt="${author.name}" class="w-8 h-8 rounded-full" />
    ` : `
      <div class="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
        ${author.name ? author.name.charAt(0).toUpperCase() : "A"}
      </div>
    `;
  }
  if (display === "name") {
    return `<span class="text-sm ${theme.muted}">${author.name}</span>`;
  }
  return `
    <div class="flex items-center gap-2">
      ${author.avatar ? `
        <img src="${author.avatar}" alt="${author.name}" class="w-6 h-6 rounded-full" />
      ` : `
        <div class="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">
          ${author.name ? author.name.charAt(0).toUpperCase() : "A"}
        </div>
      `}
      <span class="text-sm ${theme.muted}">${author.name}</span>
    </div>
  `;
}
function generateStats(post, statsToShow, theme) {
  if (!statsToShow || statsToShow.length === 0) return "";
  return `
    <div class="flex items-center gap-3 text-sm ${theme.muted}">
      ${statsToShow.includes("views") && post.views ? `
        <span class="flex items-center gap-1">
          ${statIcons.views}
          ${post.views.toLocaleString()}
        </span>
      ` : ""}
      ${statsToShow.includes("likes") && post.likes ? `
        <span class="flex items-center gap-1">
          ${statIcons.likes}
          ${post.likes.toLocaleString()}
        </span>
      ` : ""}
      ${statsToShow.includes("comments") && post.comments ? `
        <span class="flex items-center gap-1">
          ${statIcons.comments}
          ${post.comments.toLocaleString()}
        </span>
      ` : ""}
      ${statsToShow.includes("shares") && post.shares ? `
        <span class="flex items-center gap-1">
          ${statIcons.shares}
          ${post.shares.toLocaleString()}
        </span>
      ` : ""}
    </div>
  `;
}
function generateBadges(post) {
  const badges = [];
  if (post.featured) {
    badges.push(`<span class="${badgeStyles.featured}">Featured</span>`);
  }
  if (post.sponsored) {
    badges.push(`<span class="${badgeStyles.sponsored}">Sponsored</span>`);
  }
  if (post.status === "draft") {
    badges.push(`<span class="px-2 py-1 text-xs font-bold bg-gray-500 text-white rounded">Draft</span>`);
  }
  const isNew = post.date && (/* @__PURE__ */ new Date()).getTime() - new Date(post.date).getTime() < 7 * 24 * 60 * 60 * 1e3;
  if (isNew) {
    badges.push(`<span class="${badgeStyles.new}">New</span>`);
  }
  return badges.length > 0 ? `
    <div class="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
      ${badges.join("")}
    </div>
  ` : "";
}
function generateCardImage(post, style, layout) {
  const image = post.image || post.thumbnail || "https://via.placeholder.com/600x400";
  if (style.imagePosition === "none") return "";
  if (style.imagePosition === "background") {
    return `
      <div class="absolute inset-0 z-0">
        <img src="${image}" alt="${post.title}" class="w-full h-full object-cover" />
        ${style.gradientOverlay ? `
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        ` : ""}
      </div>
    `;
  }
  const aspectClasses = {
    square: "aspect-square",
    video: "aspect-video",
    portrait: "aspect-[3/4]",
    landscape: "aspect-[4/3]",
    auto: ""
  };
  const aspectClass = aspectClasses[layout.aspectRatio || "video"];
  const sizeClasses = {
    sm: "h-32",
    md: "h-48",
    lg: "h-64",
    full: "h-full",
    cover: "h-80"
  };
  const sizeClass = style.imageSize === "full" || style.imageSize === "cover" ? sizeClasses[style.imageSize] : "";
  return `
    <div class="relative overflow-hidden ${aspectClass} ${sizeClass} ${style.imagePosition === "left" || style.imagePosition === "right" ? "flex-shrink-0 w-1/3" : ""}">
      <img src="${image}" alt="${post.title}" class="w-full h-full object-cover transition-transform duration-300 hover:scale-110" />
      ${post.format && post.format !== "standard" ? `
        <div class="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full">
          ${formatIcons[post.format]}
        </div>
      ` : ""}
    </div>
  `;
}
function generateBlogCard(post, props2, index, isFeatured = false) {
  const {
    layout = { type: "grid" },
    style = { variant: "modern" },
    display = {},
    interaction = { clickable: true },
    animation = { enabled: true },
    theme = "light"
  } = props2;
  const themeConfig = themeConfigs[theme] || themeConfigs.light;
  const cardClass = cardVariantStyles[style.variant || "modern"];
  const hoverClass = hoverEffectStyles[style.hoverEffect || "lift"];
  const radiusClasses = {
    none: "",
    sm: "rounded",
    md: "rounded-lg",
    lg: "rounded-xl",
    xl: "rounded-2xl",
    full: "rounded-3xl"
  };
  const radiusClass = radiusClasses[style.radius || "lg"];
  const shadowClasses2 = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",
    colored: "shadow-2xl shadow-primary/20"
  };
  const shadowClass = shadowClasses2[style.shadow || "md"];
  const cardClasses = [
    cardClass,
    hoverClass,
    radiusClass,
    shadowClass,
    themeConfig.card,
    interaction.clickable ? "cursor-pointer" : "",
    animation?.enabled && animation.entryAnimation ? `animate-${animation.entryAnimation}-in` : "",
    isFeatured ? "col-span-full lg:col-span-2 row-span-2" : "",
    layout.type === "list" ? "flex gap-6" : "",
    layout.type === "timeline" && index % 2 === 1 ? "lg:ml-auto" : ""
  ].filter(Boolean).join(" ");
  const animationDelay = animation?.enabled && animation.stagger ? `animation-delay: ${index * animation.stagger}ms` : "";
  return `
    <article class="${cardClasses} group relative" 
             style="${animationDelay}"
             data-post-id="${post.id}"
             ${interaction.clickable ? `onclick="window.open('${post.url}', '${interaction.openInNewTab ? "_blank" : "_self"}')"` : ""}>
      
      ${generateBadges(post)}
      
      ${style.imagePosition === "background" ? generateCardImage(post, style, layout) : ""}
      
      ${style.imagePosition === "left" ? `
        <div class="flex gap-6">
          ${generateCardImage(post, style, layout)}
          <div class="flex-1">
      ` : ""}
      
      ${style.imagePosition === "top" ? generateCardImage(post, style, layout) : ""}
      
      <div class="${style.imagePosition === "background" ? "relative z-10" : ""} p-6">
        ${display.showCategories && post.categories?.length ? `
          <div class="flex flex-wrap gap-2 mb-3">
            ${post.categories.map((cat) => `
              <span class="text-xs font-semibold uppercase tracking-wider ${themeConfig.accent}">
                ${cat}
              </span>
            `).join("")}
          </div>
        ` : ""}
        
        ${display.showTitle !== false ? `
          <h3 class="text-xl font-bold ${themeConfig.text} mb-2 line-clamp-${display.titleLines || 2} group-hover:text-primary transition-colors">
            ${post.title}
          </h3>
        ` : ""}
        
        ${display.showExcerpt && post.excerpt ? `
          <p class="${themeConfig.muted} mb-4 line-clamp-3">
            ${post.excerpt.substring(0, display.excerptLength || 150)}${post.excerpt.length > (display.excerptLength || 150) ? "..." : ""}
          </p>
        ` : ""}
        
        ${display.showTags && post.tags?.length ? `
          <div class="flex flex-wrap gap-2 mb-4">
            ${post.tags.slice(0, display.maxTags || 3).map((tag) => `
              <span class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded">
                #${tag}
              </span>
            `).join("")}
            ${post.tags.length > (display.maxTags || 3) ? `
              <span class="px-2 py-1 text-xs ${themeConfig.muted}">
                +${post.tags.length - (display.maxTags || 3)} more
              </span>
            ` : ""}
          </div>
        ` : ""}
        
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            ${display.showAuthor ? generateAuthor(post.author, display.authorDisplay, themeConfig) : ""}
            
            ${display.showDate ? `
              <span class="text-sm ${themeConfig.muted}">
                ${formatDate(post.date, display.dateFormat)}
              </span>
            ` : ""}
            
            ${display.showReadingTime && post.readingTime ? `
              <span class="text-sm ${themeConfig.muted}">
                ${post.readingTime}
              </span>
            ` : ""}
          </div>
          
          ${display.showStats && display.statsToShow ? generateStats(post, display.statsToShow, themeConfig) : ""}
        </div>
        
        ${interaction.shareable || interaction.bookmarkable ? `
          <div class="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            ${interaction.bookmarkable ? `
              <button class="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors" onclick="event.stopPropagation()">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
                </svg>
              </button>
            ` : ""}
            ${interaction.shareable ? `
              <button class="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors" onclick="event.stopPropagation()">
                ${statIcons.shares}
              </button>
            ` : ""}
          </div>
        ` : ""}
      </div>
      
      ${style.imagePosition === "right" ? `
        ${generateCardImage(post, style, layout)}
      ` : ""}
      
      ${style.imagePosition === "left" ? `
          </div>
        </div>
      ` : ""}
    </article>
  `;
}
function generateLoadingSkeleton(count = 6) {
  return Array(count).fill(0).map(() => `
    <div class="${skeletonStyles.card} p-0">
      <div class="${skeletonStyles.image}"></div>
      <div class="p-6">
        <div class="${skeletonStyles.title}"></div>
        <div class="${skeletonStyles.text}"></div>
        <div class="${skeletonStyles.text} w-2/3"></div>
        <div class="flex items-center gap-3 mt-4">
          <div class="${skeletonStyles.avatar}"></div>
          <div class="${skeletonStyles.text} w-24"></div>
        </div>
      </div>
    </div>
  `).join("");
}
function generateFilters2(filters, theme) {
  if (!filters?.enabled) return "";
  return `
    <div class="mb-8 ${filters.position === "left" || filters.position === "right" ? "lg:sticky lg:top-4" : ""}">
      ${filters.search ? `
        <div class="mb-4">
          <input
            type="search"
            placeholder="${filters.searchPlaceholder || "Search posts..."}"
            class="w-full px-4 py-2 border ${theme.border} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      ` : ""}
      
      ${filters.categories ? `
        <div class="mb-4">
          <h4 class="font-semibold ${theme.text} mb-2">Categories</h4>
          <div class="flex flex-wrap gap-2">
            <button class="px-3 py-1 bg-primary text-white rounded-full text-sm">All</button>
            <button class="px-3 py-1 ${theme.hover} rounded-full text-sm">Technology</button>
            <button class="px-3 py-1 ${theme.hover} rounded-full text-sm">Design</button>
            <button class="px-3 py-1 ${theme.hover} rounded-full text-sm">Business</button>
          </div>
        </div>
      ` : ""}
      
      ${filters.sortOptions ? `
        <div class="mb-4">
          <select class="px-4 py-2 border ${theme.border} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
            <option value="date">Latest</option>
            <option value="views">Most Viewed</option>
            <option value="likes">Most Liked</option>
            <option value="comments">Most Discussed</option>
          </select>
        </div>
      ` : ""}
    </div>
  `;
}
function generatePagination(pagination, theme) {
  if (!pagination?.enabled) return "";
  const alignmentClasses = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end"
  };
  const alignmentClass = alignmentClasses[pagination.alignment || "center"];
  if (pagination.type === "loadmore") {
    return `
      <div class="flex ${alignmentClass} mt-12">
        <button class="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
          Load More Posts
        </button>
      </div>
    `;
  }
  if (pagination.type === "simple") {
    return `
      <div class="flex items-center justify-between mt-12">
        <button class="px-4 py-2 ${theme.hover} rounded-lg transition-colors">
          \u2190 Previous
        </button>
        ${pagination.showPageInfo ? `
          <span class="${theme.muted}">Page 1 of 10</span>
        ` : ""}
        <button class="px-4 py-2 ${theme.hover} rounded-lg transition-colors">
          Next \u2192
        </button>
      </div>
    `;
  }
  return `
    <div class="flex ${alignmentClass} gap-2 mt-12">
      <button class="px-3 py-2 ${theme.hover} rounded-lg transition-colors">\u2190</button>
      <button class="px-3 py-2 bg-primary text-white rounded-lg">1</button>
      <button class="px-3 py-2 ${theme.hover} rounded-lg transition-colors">2</button>
      <button class="px-3 py-2 ${theme.hover} rounded-lg transition-colors">3</button>
      <span class="px-3 py-2">...</span>
      <button class="px-3 py-2 ${theme.hover} rounded-lg transition-colors">10</button>
      <button class="px-3 py-2 ${theme.hover} rounded-lg transition-colors">\u2192</button>
    </div>
  `;
}
var blogCardsTemplate = (props2) => {
  const {
    posts,
    title,
    subtitle,
    description,
    layout = { type: "grid" },
    style = { variant: "modern" },
    display = {},
    interaction = { clickable: true },
    filters,
    pagination,
    animation = { enabled: true },
    theme = "light",
    loading = false,
    emptyState,
    containerClassName = "",
    sectionId = "blog-section",
    className = ""
  } = props2;
  const themeConfig = themeConfigs[theme] || themeConfigs.light;
  const getGridClasses = () => {
    const { columns = { mobile: 1, tablet: 2, desktop: 3 } } = layout;
    return `grid-cols-${columns.mobile} sm:grid-cols-${columns.tablet} lg:grid-cols-${columns.desktop}`;
  };
  const gapClasses3 = {
    none: "gap-0",
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
    xl: "gap-12"
  };
  const gapClass = gapClasses3[layout.gap || "lg"];
  const containerClasses = [
    themeConfig.container,
    "py-12 px-4 sm:px-6 lg:px-8",
    containerClassName,
    className
  ].filter(Boolean).join(" ");
  if (!loading && (!posts || posts.length === 0)) {
    return `
      <section id="${sectionId}" class="${containerClasses}">
        <div class="max-w-7xl mx-auto">
          ${emptyState ? `
            <div class="text-center py-16">
              ${emptyState.icon ? `
                <div class="text-6xl mb-4">${emptyState.icon}</div>
              ` : ""}
              <h3 class="text-2xl font-bold ${themeConfig.text} mb-2">
                ${emptyState.title || "No posts found"}
              </h3>
              <p class="${themeConfig.muted} mb-6">
                ${emptyState.description || "There are no posts to display at the moment."}
              </p>
              ${emptyState.action ? `
                <a href="${emptyState.action.url}" class="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  ${emptyState.action.text}
                </a>
              ` : ""}
            </div>
          ` : `
            <p class="text-center ${themeConfig.muted}">No posts available.</p>
          `}
        </div>
      </section>
    `;
  }
  return `
    <!-- Blog/Article Cards Section -->
    <section id="${sectionId}"
             class="${containerClasses}"
             data-nexite-component="blog-cards"
             data-nexite-layout="${layout.type}"
             data-nexite-version="1.0.0"
             role="region"
             aria-label="Blog posts">
      
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        ${title || subtitle || description ? `
          <div class="text-center mb-12">
            ${title ? `
              <h2 class="text-3xl sm:text-4xl font-bold ${themeConfig.text} mb-4">
                ${title}
              </h2>
            ` : ""}
            
            ${subtitle ? `
              <p class="text-xl ${themeConfig.accent} mb-2">
                ${subtitle}
              </p>
            ` : ""}
            
            ${description ? `
              <p class="${themeConfig.muted} max-w-2xl mx-auto">
                ${description}
              </p>
            ` : ""}
          </div>
        ` : ""}
        
        <!-- Main Content -->
        <div class="${filters?.enabled && (filters.position === "left" || filters.position === "right") ? "lg:flex lg:gap-8" : ""}">
          <!-- Left Filters -->
          ${filters?.enabled && filters.position === "left" ? `
            <aside class="lg:w-64 mb-8 lg:mb-0">
              ${generateFilters2(filters, themeConfig)}
            </aside>
          ` : ""}
          
          <!-- Posts Grid/List -->
          <div class="flex-1">
            <!-- Top Filters -->
            ${filters?.enabled && filters.position === "top" ? generateFilters2(filters, themeConfig) : ""}
            
            <!-- Loading State -->
            ${loading ? `
              <div class="grid ${getGridClasses()} ${gapClass}">
                ${generateLoadingSkeleton(layout.columns?.desktop || 3)}
              </div>
            ` : ""}
            
            <!-- Posts -->
            ${!loading && posts ? `
              ${layout.type === "list" ? `
                <div class="space-y-${layout.gap === "sm" ? "4" : layout.gap === "lg" ? "8" : "6"}">
                  ${posts.map((post, index) => generateBlogCard(post, props2, index)).join("")}
                </div>
              ` : layout.type === "masonry" ? `
                <div class="columns-1 sm:columns-2 lg:columns-${layout.columns?.desktop || 3} ${gapClass}">
                  ${posts.map((post, index) => `
                    <div class="break-inside-avoid mb-${layout.gap === "sm" ? "4" : layout.gap === "lg" ? "8" : "6"}">
                      ${generateBlogCard(post, props2, index)}
                    </div>
                  `).join("")}
                </div>
              ` : layout.type === "timeline" ? `
                <div class="relative">
                  <div class="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700 -translate-x-1/2"></div>
                  <div class="space-y-12">
                    ${posts.map((post, index) => `
                      <div class="relative ${index % 2 === 0 ? "lg:pr-1/2" : "lg:pl-1/2 lg:ml-auto"}">
                        <div class="absolute left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2"></div>
                        <div class="${index % 2 === 0 ? "lg:pr-8" : "lg:pl-8"}">
                          ${generateBlogCard(post, props2, index)}
                        </div>
                      </div>
                    `).join("")}
                  </div>
                </div>
              ` : layout.type === "magazine" && layout.featuredFirst && posts.length > 0 ? `
                <div class="grid ${getGridClasses()} ${gapClass}">
                  ${generateBlogCard(posts[0], props2, 0, true)}
                  ${posts.slice(1).map((post, index) => generateBlogCard(post, props2, index + 1)).join("")}
                </div>
              ` : `
                <div class="grid ${getGridClasses()} ${gapClass}">
                  ${posts.map((post, index) => generateBlogCard(post, props2, index, layout.featuredFirst && index === 0)).join("")}
                </div>
              `}
            ` : ""}
            
            <!-- Pagination -->
            ${!loading && pagination ? generatePagination(pagination, themeConfig) : ""}
          </div>
          
          <!-- Right Filters -->
          ${filters?.enabled && filters.position === "right" ? `
            <aside class="lg:w-64 mt-8 lg:mt-0">
              ${generateFilters2(filters, themeConfig)}
            </aside>
          ` : ""}
        </div>
      </div>
    </section>
    
    <!-- Styles -->
    <style>
      /* Entry animations */
      @keyframes fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes slide-in {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      @keyframes scale-in {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
      }
      
      @keyframes flip-in {
        from { opacity: 0; transform: rotateX(-90deg); }
        to { opacity: 1; transform: rotateX(0); }
      }
      
      @keyframes zoom-in {
        from { opacity: 0; transform: scale(0.5); }
        to { opacity: 1; transform: scale(1); }
      }
      
      .animate-fade-in { animation: fade-in 0.5s ease-out; }
      .animate-slide-in { animation: slide-in 0.6s ease-out; }
      .animate-scale-in { animation: scale-in 0.5s ease-out; }
      .animate-flip-in { animation: flip-in 0.7s ease-out; }
      .animate-zoom-in { animation: zoom-in 0.5s ease-out; }
      
      /* Line clamp utilities */
      .line-clamp-1 {
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
      }
      
      .line-clamp-2 {
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      
      .line-clamp-3 {
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
      }
      
      /* Image animations */
      ${animation?.imageAnimation === "parallax" ? `
        [data-nexite-component="blog-cards"] img {
          transform: translateY(0);
          transition: transform 0.5s ease-out;
        }
        
        [data-nexite-component="blog-cards"] article:hover img {
          transform: translateY(-10px);
        }
      ` : ""}
      
      /* Skeleton animation */
      @keyframes skeleton-pulse {
        0%, 100% { opacity: 0.5; }
        50% { opacity: 1; }
      }
      
      .animate-pulse {
        animation: skeleton-pulse 2s ease-in-out infinite;
      }
      
      /* Responsive adjustments */
      @media (max-width: 1024px) {
        .lg\\:pr-1\\/2 { padding-right: 0; }
        .lg\\:pl-1\\/2 { padding-left: 0; }
        .lg\\:ml-auto { margin-left: 0; }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        [data-nexite-component="blog-cards"] article {
          border: 2px solid currentColor;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        * {
          animation: none !important;
          transition: none !important;
        }
      }
    </style>
    
    <!-- Scripts -->
    <script>
      (function() {
        const section = document.getElementById('${sectionId}');
        
        // Infinite scroll
        ${pagination?.type === "infinite" ? `
          let loading = false;
          const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting && !loading) {
                loading = true;
                console.log('Load more posts...');
                // Trigger load more
                setTimeout(() => { loading = false; }, 1000);
              }
            });
          }, { threshold: 0.1 });
          
          const lastCard = section.querySelector('article:last-child');
          if (lastCard) observer.observe(lastCard);
        ` : ""}
        
        // Share functionality
        ${interaction?.shareable ? `
          section.querySelectorAll('[data-share]').forEach(btn => {
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const postId = btn.closest('article').dataset.postId;
              console.log('Share post:', postId);
            });
          });
        ` : ""}
        
        // Bookmark functionality
        ${interaction?.bookmarkable ? `
          section.querySelectorAll('[data-bookmark]').forEach(btn => {
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const postId = btn.closest('article').dataset.postId;
              console.log('Bookmark post:', postId);
            });
          });
        ` : ""}
        
        // Filter functionality
        ${filters?.enabled ? `
          // Category filter
          section.querySelectorAll('[data-category]').forEach(btn => {
            btn.addEventListener('click', () => {
              const category = btn.dataset.category;
              console.log('Filter by category:', category);
            });
          });
          
          // Sort
          const sortSelect = section.querySelector('[data-sort]');
          if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
              console.log('Sort by:', e.target.value);
            });
          }
          
          // Search
          const searchInput = section.querySelector('[data-search]');
          if (searchInput) {
            let searchTimeout;
            searchInput.addEventListener('input', (e) => {
              clearTimeout(searchTimeout);
              searchTimeout = setTimeout(() => {
                console.log('Search:', e.target.value);
              }, 300);
            });
          }
        ` : ""}
        
        // Lazy loading images
        ${interaction?.lazyLoad ? `
          const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
              }
            });
          });
          
          section.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
          });
        ` : ""}
      })();
    </script>
  `.trim();
};

// content/blog-cards/index.ts
var blogCardsComponent = {
  // Basic Information
  id: "nx-content-blog-cards",
  label: "Blog/Article Cards",
  category: "content",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    <line x1="12" y1="6" x2="16" y2="6"/>
    <line x1="12" y1="10" x2="16" y2="10"/>
  </svg>`,
  description: "Blog and article cards with multiple layouts",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive blog/article cards component featuring multiple layout options (grid, list, masonry, magazine, timeline, compact), rich content display options (title, excerpt, author, date, reading time, categories, tags, stats), interactive features (bookmarking, sharing, liking, commenting), advanced filtering and sorting capabilities, pagination options (numbers, load more, infinite scroll), various card styles (classic, modern, minimal, overlay, glass, neumorphic, material), and extensive animation support. Perfect for blogs, news sites, content platforms, and magazines.",
    keywords: [
      // Primary keywords
      "blog",
      "articles",
      "posts",
      "cards",
      "news",
      "content",
      "magazine",
      "stories",
      "updates",
      "feed",
      // Layout keywords
      "grid",
      "list",
      "masonry",
      "pinterest",
      "magazine",
      "timeline",
      "compact",
      "featured",
      "alternating",
      // Feature keywords
      "excerpt",
      "author",
      "date",
      "reading-time",
      "categories",
      "tags",
      "views",
      "likes",
      "comments",
      "shares",
      "bookmark",
      "save",
      "favorite",
      "filter",
      "sort",
      // Style keywords
      "modern",
      "minimal",
      "overlay",
      "glassmorphism",
      "neumorphic",
      "material",
      "classic",
      "clean",
      // Content type keywords
      "blog-posts",
      "news-articles",
      "tutorials",
      "guides",
      "case-studies",
      "stories",
      "updates",
      "announcements",
      // Industry keywords
      "publishing",
      "media",
      "journalism",
      "blogging",
      "content-marketing",
      "editorial",
      "news-site"
    ],
    useCases: [
      "blog",
      "news",
      "articles",
      "posts",
      "content",
      "magazine",
      "journal",
      "publication",
      "feed",
      "updates",
      "announcements",
      "tutorials",
      "guides"
    ],
    styles: [
      "classic",
      "modern",
      "minimal",
      "overlay",
      "glass",
      "neumorphic",
      "material",
      "clean",
      "magazine",
      "editorial"
    ],
    variants: [
      "grid",
      "list",
      "masonry",
      "magazine",
      "timeline",
      "compact",
      "featured",
      "overlay",
      "minimal",
      "detailed"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [],
    intents: [
      "I need blog cards",
      "Create article cards",
      "Build blog grid",
      "Make news cards",
      "Add content cards",
      "Create post grid",
      "Build article list",
      "Make magazine layout",
      "Add masonry blog",
      "Create timeline posts",
      "Build pinterest grid",
      "Make blog feed",
      "Add news feed",
      "Create content grid",
      "Build article gallery"
    ],
    industries: [
      "media",
      "publishing",
      "journalism",
      "blogging",
      "news",
      "magazine",
      "education",
      "marketing",
      "technology",
      "entertainment",
      "lifestyle",
      "business"
    ]
  },
  // Template & Rendering
  template: blogCardsTemplate,
  // Default Props
  defaultProps: {
    posts: [
      {
        id: "1",
        title: "Getting Started with Web Development",
        excerpt: "Learn the fundamentals of web development and start building amazing websites.",
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800",
        url: "/blog/getting-started",
        author: {
          name: "John Doe",
          avatar: "https://i.pravatar.cc/150?img=1"
        },
        date: /* @__PURE__ */ new Date(),
        readingTime: "5 min read",
        categories: ["Development"],
        tags: ["web", "html", "css", "javascript"],
        views: 1250,
        likes: 42,
        comments: 8,
        format: "standard"
      },
      {
        id: "2",
        title: "Modern CSS Techniques You Should Know",
        excerpt: "Explore the latest CSS features and techniques to create stunning layouts.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
        url: "/blog/modern-css",
        author: {
          name: "Jane Smith",
          avatar: "https://i.pravatar.cc/150?img=5"
        },
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1e3),
        readingTime: "8 min read",
        categories: ["Design", "CSS"],
        tags: ["css", "flexbox", "grid", "animations"],
        views: 2840,
        likes: 156,
        comments: 23,
        featured: true,
        format: "standard"
      },
      {
        id: "3",
        title: "JavaScript Best Practices in 2024",
        excerpt: "Write cleaner, more maintainable JavaScript code with these best practices.",
        image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800",
        url: "/blog/js-best-practices",
        author: {
          name: "Mike Johnson",
          avatar: "https://i.pravatar.cc/150?img=3"
        },
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1e3),
        readingTime: "10 min read",
        categories: ["Development", "JavaScript"],
        tags: ["javascript", "es6", "async", "modules"],
        views: 4520,
        likes: 234,
        comments: 45,
        format: "standard"
      }
    ],
    layout: {
      type: "grid",
      columns: {
        mobile: 1,
        tablet: 2,
        desktop: 3
      },
      gap: "lg",
      aspectRatio: "video"
    },
    style: {
      variant: "modern",
      imagePosition: "top",
      imageSize: "md",
      radius: "lg",
      shadow: "md",
      hoverEffect: "lift",
      textAlign: "left"
    },
    display: {
      showTitle: true,
      titleLines: 2,
      showExcerpt: true,
      excerptLength: 120,
      showAuthor: true,
      authorDisplay: "name",
      showDate: true,
      dateFormat: "relative",
      showReadingTime: true,
      showCategories: true,
      showTags: false,
      showStats: false,
      showBadges: false
    },
    interaction: {
      clickable: true,
      openInNewTab: false,
      lazyLoad: true
    },
    animation: {
      enabled: true,
      entryAnimation: "fade",
      stagger: 100,
      hoverAnimation: true,
      loadingAnimation: "skeleton"
    },
    theme: "light"
  },
  // Variants Configuration
  variants: blogCardsVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    filters: true,
    pagination: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss"],
  responsive: true,
  requiredProps: ["posts"],
  // Preview Configuration
  preview: {
    demoProps: {
      posts: [
        {
          id: "1",
          title: "\u{1F680} Building Scalable Web Applications with Modern Architecture",
          excerpt: "Dive deep into microservices, containerization, and cloud-native development. Learn how to build applications that scale effortlessly with growing demand.",
          image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
          url: "/blog/scalable-architecture",
          author: {
            name: "Sarah Chen",
            avatar: "https://i.pravatar.cc/150?img=1",
            bio: "Senior Cloud Architect"
          },
          date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1e3),
          readingTime: "12 min read",
          categories: ["Architecture", "Cloud"],
          tags: ["microservices", "kubernetes", "docker", "aws", "scalability"],
          featured: true,
          views: 24580,
          likes: 892,
          comments: 147,
          shares: 423,
          format: "standard"
        },
        {
          id: "2",
          title: "\u2728 The Art of User Experience: Designing for Delight",
          excerpt: "Explore the principles of exceptional UX design and learn how to create interfaces that users love. From user research to prototyping.",
          image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
          url: "/blog/ux-design-principles",
          author: {
            name: "Emma Wilson",
            avatar: "https://i.pravatar.cc/150?img=9",
            bio: "UX Design Lead"
          },
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1e3),
          readingTime: "8 min read",
          categories: ["Design", "UX"],
          tags: ["user-experience", "design-thinking", "prototyping", "figma"],
          views: 18420,
          likes: 654,
          comments: 89,
          shares: 267,
          format: "video",
          videoUrl: "https://youtube.com/watch?v=example"
        },
        {
          id: "3",
          title: "\u{1F916} AI-Powered Development: The Future is Here",
          excerpt: "How artificial intelligence is revolutionizing software development. From code generation to automated testing and deployment.",
          image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
          url: "/blog/ai-development",
          author: {
            name: "Dr. Michael Roberts",
            avatar: "https://i.pravatar.cc/150?img=3",
            bio: "AI Research Director"
          },
          date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1e3),
          readingTime: "15 min read",
          categories: ["AI", "Technology"],
          tags: ["artificial-intelligence", "machine-learning", "copilot", "automation"],
          sponsored: true,
          views: 35670,
          likes: 1243,
          comments: 234,
          shares: 789,
          format: "standard"
        },
        {
          id: "4",
          title: "\u{1F3A8} CSS Grid Mastery: Complex Layouts Made Simple",
          excerpt: "Master CSS Grid with real-world examples and create responsive layouts that adapt beautifully to any screen size.",
          image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
          url: "/blog/css-grid-mastery",
          author: {
            name: "Lisa Anderson",
            avatar: "https://i.pravatar.cc/150?img=11",
            bio: "Frontend Specialist"
          },
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1e3),
          readingTime: "10 min read",
          categories: ["CSS", "Web Design"],
          tags: ["css-grid", "flexbox", "responsive", "layout"],
          views: 12890,
          likes: 432,
          comments: 67,
          shares: 189,
          format: "gallery",
          gallery: [
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
            "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800"
          ]
        },
        {
          id: "5",
          title: "\u26A1 Performance Optimization: Making Your Apps Lightning Fast",
          excerpt: "Learn advanced techniques to optimize web application performance, from code splitting to lazy loading and caching strategies.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
          url: "/blog/performance-optimization",
          author: {
            name: "David Kim",
            avatar: "https://i.pravatar.cc/150?img=7",
            bio: "Performance Engineer"
          },
          date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1e3),
          readingTime: "14 min read",
          categories: ["Development", "Performance"],
          tags: ["optimization", "speed", "lighthouse", "web-vitals"],
          views: 9870,
          likes: 324,
          comments: 45,
          shares: 123,
          format: "standard"
        },
        {
          id: "6",
          title: "\u{1F512} Security Best Practices for Modern Web Applications",
          excerpt: "Protect your applications from common vulnerabilities. A comprehensive guide to web security in 2024.",
          image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800",
          url: "/blog/security-best-practices",
          author: {
            name: "Alex Thompson",
            avatar: "https://i.pravatar.cc/150?img=5",
            bio: "Security Expert"
          },
          date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1e3),
          readingTime: "20 min read",
          categories: ["Security", "Development"],
          tags: ["security", "owasp", "authentication", "encryption"],
          views: 15230,
          likes: 567,
          comments: 98,
          shares: 345,
          format: "standard"
        }
      ],
      title: "\u{1F4DA} Latest Articles & Insights",
      subtitle: "Stay updated with the latest in tech",
      description: "Curated content from industry experts and thought leaders",
      layout: {
        type: "magazine",
        columns: {
          mobile: 1,
          tablet: 2,
          desktop: 3
        },
        gap: "lg",
        featuredFirst: true,
        aspectRatio: "auto"
      },
      style: {
        variant: "modern",
        imagePosition: "top",
        imageSize: "lg",
        radius: "xl",
        shadow: "lg",
        hoverEffect: "scale",
        textAlign: "left"
      },
      display: {
        showTitle: true,
        titleLines: 2,
        showExcerpt: true,
        excerptLength: 150,
        showAuthor: true,
        authorDisplay: "both",
        showDate: true,
        dateFormat: "relative",
        showReadingTime: true,
        showCategories: true,
        showTags: true,
        maxTags: 3,
        showStats: true,
        statsToShow: ["views", "likes", "comments"],
        showBadges: true,
        showFormatIcon: true
      },
      interaction: {
        clickable: true,
        openInNewTab: false,
        quickView: true,
        bookmarkable: true,
        shareable: true,
        sharePlatforms: ["twitter", "facebook", "linkedin", "copy"],
        likeable: true,
        lazyLoad: true
      },
      filters: {
        enabled: true,
        position: "top",
        categories: true,
        tags: true,
        sortOptions: ["date", "views", "likes", "comments"],
        defaultSort: "date",
        sortOrder: "desc",
        search: true,
        searchPlaceholder: "Search articles..."
      },
      pagination: {
        enabled: true,
        type: "loadmore",
        postsPerPage: 9,
        alignment: "center"
      },
      animation: {
        enabled: true,
        entryAnimation: "slide",
        stagger: 100,
        hoverAnimation: true,
        imageAnimation: "zoom",
        scrollAnimation: true,
        loadingAnimation: "skeleton"
      },
      theme: "light"
    },
    containerClasses: "min-h-screen bg-gray-50",
    description: "Advanced blog cards with filtering, pagination, and rich interactions"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["blog", "articles", "posts", "cards", "news", "content", "magazine"]
};
var blog_cards_default = blogCardsComponent;

// content/blog-post-cards/variants.ts
var layoutVariants2 = {
  grid: {
    container: "space-y-8",
    grid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
    card: "bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300",
    imageContainer: "relative overflow-hidden",
    image: "w-full h-48 object-cover transition-transform duration-300 hover:scale-105",
    content: "p-6",
    meta: "flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3",
    title: "text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
    excerpt: "text-gray-600 dark:text-gray-400 mb-4 line-clamp-3",
    footer: "flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700"
  },
  list: {
    container: "space-y-6",
    item: "bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow duration-300",
    content: "flex flex-col md:flex-row",
    imageContainer: "md:w-1/3 relative overflow-hidden",
    image: "w-full h-48 md:h-full object-cover transition-transform duration-300 hover:scale-105",
    textContent: "md:w-2/3 p-6",
    meta: "flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3",
    title: "text-2xl font-bold text-gray-900 dark:text-white mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
    excerpt: "text-gray-600 dark:text-gray-400 mb-4",
    footer: "flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700"
  },
  masonry: {
    container: "columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6",
    card: "bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 break-inside-avoid mb-6 hover:shadow-xl transition-shadow duration-300",
    imageContainer: "relative overflow-hidden",
    image: "w-full object-cover transition-transform duration-300 hover:scale-105",
    content: "p-6",
    meta: "flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3",
    title: "text-lg font-bold text-gray-900 dark:text-white mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
    excerpt: "text-gray-600 dark:text-gray-400 mb-4",
    footer: "flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700"
  },
  featured: {
    container: "space-y-12",
    featuredPost: "bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700 mb-12",
    featuredContent: "md:flex",
    featuredImageContainer: "md:w-1/2 relative overflow-hidden",
    featuredImage: "w-full h-64 md:h-80 lg:h-96 object-cover",
    featuredTextContent: "md:w-1/2 p-8 lg:p-12",
    featuredTitle: "text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
    regularGrid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
    regularCard: "bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300"
  },
  timeline: {
    container: "relative space-y-8",
    timeline: "absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600 transform md:-translate-x-1/2",
    item: "relative flex items-start",
    marker: "absolute left-0 md:left-1/2 w-8 h-8 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900 transform md:-translate-x-1/2 z-10",
    content: "ml-12 md:w-1/2 md:ml-0",
    contentLeft: "md:pr-8 md:text-right",
    contentRight: "md:pl-8 md:ml-auto",
    card: "bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700",
    date: "text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2",
    title: "text-xl font-bold text-gray-900 dark:text-white mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
  },
  magazine: {
    container: "space-y-12",
    header: "grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12",
    primaryPost: "bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700",
    secondaryPosts: "space-y-6",
    secondaryPost: "bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 flex hover:shadow-lg transition-shadow duration-300",
    grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
    gridItem: "bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300"
  },
  minimal: {
    container: "space-y-8",
    item: "group cursor-pointer",
    content: "space-y-4",
    meta: "flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400",
    title: "text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors",
    excerpt: "text-gray-600 dark:text-gray-400 leading-relaxed",
    divider: "border-b border-gray-200 dark:border-gray-700 pb-8"
  },
  carousel: {
    container: "relative",
    wrapper: "overflow-hidden rounded-xl",
    track: "flex transition-transform duration-300 ease-in-out",
    slide: "min-w-full md:min-w-1/2 lg:min-w-1/3 px-3",
    card: "bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 h-full",
    navigation: "absolute inset-y-0 flex items-center",
    navButton: "w-10 h-10 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors",
    prevButton: "left-4 z-10",
    nextButton: "right-4 z-10",
    indicators: "flex justify-center mt-6 space-x-2",
    indicator: "w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full cursor-pointer transition-colors",
    indicatorActive: "bg-blue-600 dark:bg-blue-400"
  }
};
var styleVariants2 = {
  modern: {
    card: "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300",
    image: "object-cover transition-transform duration-300 hover:scale-105",
    category: "inline-block px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full",
    title: "font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
    excerpt: "text-gray-600 dark:text-gray-400 leading-relaxed",
    meta: "text-gray-500 dark:text-gray-400",
    author: "font-medium text-gray-700 dark:text-gray-300",
    date: "text-gray-500 dark:text-gray-400",
    readingTime: "text-gray-500 dark:text-gray-400",
    tags: "inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-md mr-2 mb-2",
    readMore: "text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
  },
  minimal: {
    card: "bg-transparent border-0 shadow-none",
    image: "object-cover grayscale hover:grayscale-0 transition-all duration-300",
    category: "text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
    title: "font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
    excerpt: "text-gray-600 dark:text-gray-400 leading-relaxed",
    meta: "text-gray-400 dark:text-gray-500",
    author: "font-normal text-gray-600 dark:text-gray-400",
    date: "text-gray-400 dark:text-gray-500",
    readingTime: "text-gray-400 dark:text-gray-500",
    tags: "text-gray-400 dark:text-gray-500 mr-3",
    readMore: "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-normal transition-colors underline"
  },
  bordered: {
    card: "bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-300",
    image: "object-cover",
    category: "inline-block px-3 py-1 text-xs font-bold border border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400 rounded",
    title: "font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
    excerpt: "text-gray-600 dark:text-gray-400",
    meta: "text-gray-500 dark:text-gray-400",
    author: "font-semibold text-gray-700 dark:text-gray-300",
    date: "text-gray-500 dark:text-gray-400",
    readingTime: "text-gray-500 dark:text-gray-400",
    tags: "inline-block px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 rounded mr-2 mb-2",
    readMore: "text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors border-b border-blue-600 dark:border-blue-400"
  },
  shadowed: {
    card: "bg-white dark:bg-gray-800 rounded-xl shadow-2xl hover:shadow-3xl transition-shadow duration-300 border-0",
    image: "object-cover",
    category: "inline-block px-3 py-1 text-xs font-semibold bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-md",
    title: "font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
    excerpt: "text-gray-600 dark:text-gray-400 leading-relaxed",
    meta: "text-gray-500 dark:text-gray-400",
    author: "font-medium text-gray-700 dark:text-gray-300",
    date: "text-gray-500 dark:text-gray-400",
    readingTime: "text-gray-500 dark:text-gray-400",
    tags: "inline-block px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full mr-2 mb-2 shadow-sm",
    readMore: "text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
  },
  filled: {
    card: "bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 hover:from-blue-50 hover:to-blue-100 dark:hover:from-blue-900/20 dark:hover:to-blue-800/20 transition-all duration-300",
    image: "object-cover",
    category: "inline-block px-3 py-1 text-xs font-bold bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded shadow-sm",
    title: "font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
    excerpt: "text-gray-700 dark:text-gray-300",
    meta: "text-gray-600 dark:text-gray-400",
    author: "font-medium text-gray-800 dark:text-gray-200",
    date: "text-gray-600 dark:text-gray-400",
    readingTime: "text-gray-600 dark:text-gray-400",
    tags: "inline-block px-2 py-1 text-xs bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded mr-2 mb-2 shadow-sm",
    readMore: "text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
  },
  outlined: {
    card: "bg-transparent border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-500 dark:hover:border-blue-400 hover:bg-white dark:hover:bg-gray-800/50 transition-all duration-300",
    image: "object-cover",
    category: "inline-block px-3 py-1 text-xs font-semibold border-2 border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded",
    title: "font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
    excerpt: "text-gray-600 dark:text-gray-400",
    meta: "text-gray-500 dark:text-gray-400",
    author: "font-medium text-gray-700 dark:text-gray-300",
    date: "text-gray-500 dark:text-gray-400",
    readingTime: "text-gray-500 dark:text-gray-400",
    tags: "inline-block px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 rounded mr-2 mb-2",
    readMore: "text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
  },
  magazine: {
    card: "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300",
    image: "object-cover sepia-0 hover:sepia transition-all duration-300",
    category: "inline-block px-2 py-0.5 text-xs font-bold bg-red-600 text-white uppercase tracking-wider",
    title: "font-black text-gray-900 dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors uppercase tracking-tight leading-tight",
    excerpt: "text-gray-700 dark:text-gray-300 font-serif leading-relaxed",
    meta: "text-gray-500 dark:text-gray-400 font-sans text-xs uppercase tracking-wider",
    author: "font-bold text-gray-900 dark:text-white uppercase",
    date: "text-gray-500 dark:text-gray-400",
    readingTime: "text-gray-500 dark:text-gray-400",
    tags: "inline-block px-2 py-0.5 text-xs bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 uppercase tracking-wider mr-1 mb-1",
    readMore: "text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-bold transition-colors uppercase tracking-wider"
  },
  newspaper: {
    card: "bg-white dark:bg-gray-800 border-b-2 border-gray-900 dark:border-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200",
    image: "object-cover border-2 border-gray-900 dark:border-gray-100",
    category: "inline-block text-xs font-bold text-gray-900 dark:text-white uppercase tracking-widest border-b border-gray-900 dark:border-gray-100 pb-0.5",
    title: "font-black text-gray-900 dark:text-white hover:underline transition-all duration-200 font-serif leading-tight",
    excerpt: "text-gray-800 dark:text-gray-200 font-serif leading-relaxed",
    meta: "text-gray-600 dark:text-gray-400 font-mono text-xs",
    author: "font-bold text-gray-900 dark:text-white uppercase font-sans tracking-wide",
    date: "text-gray-600 dark:text-gray-400 font-mono",
    readingTime: "text-gray-600 dark:text-gray-400 font-mono",
    tags: "inline-block text-xs text-gray-600 dark:text-gray-400 mr-2 font-mono",
    readMore: "text-gray-900 dark:text-white hover:underline font-bold transition-all duration-200 uppercase tracking-wide"
  }
};
var sizeVariants = {
  sm: {
    container: "text-sm",
    title: "text-lg",
    excerpt: "text-sm",
    meta: "text-xs",
    image: "h-32",
    featuredImage: "h-40 md:h-48",
    padding: "p-4",
    spacing: "space-y-3",
    gap: "gap-4"
  },
  md: {
    container: "text-base",
    title: "text-xl",
    excerpt: "text-base",
    meta: "text-sm",
    image: "h-48",
    featuredImage: "h-64 md:h-80",
    padding: "p-6",
    spacing: "space-y-4",
    gap: "gap-6"
  },
  lg: {
    container: "text-lg",
    title: "text-2xl",
    excerpt: "text-lg",
    meta: "text-base",
    image: "h-64",
    featuredImage: "h-80 md:h-96",
    padding: "p-8",
    spacing: "space-y-6",
    gap: "gap-8"
  },
  xl: {
    container: "text-xl",
    title: "text-3xl",
    excerpt: "text-xl",
    meta: "text-lg",
    image: "h-80",
    featuredImage: "h-96 md:h-[28rem]",
    padding: "p-10",
    spacing: "space-y-8",
    gap: "gap-10"
  }
};
var aspectRatioClasses = {
  "1:1": "aspect-square",
  "4:3": "aspect-4/3",
  "16:9": "aspect-video",
  "3:2": "aspect-3/2",
  "auto": ""
};
var paddingPresets = {
  none: "",
  sm: "py-8 px-4",
  md: "py-12 px-6",
  lg: "py-16 px-8",
  xl: "py-20 px-12"
};
var maxWidthClasses = {
  sm: "max-w-4xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  "2xl": "max-w-[1536px]",
  full: "max-w-full"
};
var gridColumns = {
  mobile: {
    1: "grid-cols-1",
    2: "grid-cols-2"
  },
  tablet: {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3"
  },
  desktop: {
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
    6: "lg:grid-cols-6"
  }
};
var dateFormats = {
  relative: (date) => {
    const now = /* @__PURE__ */ new Date();
    const postDate = new Date(date);
    const diffTime = Math.abs(now.getTime() - postDate.getTime());
    const diffDays = Math.ceil(diffTime / (1e3 * 60 * 60 * 24));
    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`;
    return `${Math.ceil(diffDays / 365)} years ago`;
  },
  absolute: (date) => new Date(date).toLocaleDateString(),
  short: (date) => new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }),
  long: (date) => new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  })
};
var blogPostCardsVariants = {
  layout: layoutVariants2,
  style: styleVariants2,
  size: sizeVariants
};

// content/blog-post-cards/template.ts
function generateAuthorInfo(post, showAuthor, styleConfig) {
  if (!post.author) return "";
  return `
    <div class="flex items-center gap-2">
      ${post.author.avatar ? `
        <img src="${post.author.avatar}" 
          alt="${post.author.name}" 
          class="w-6 h-6 rounded-full object-cover">
      ` : `
        <div class="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-xs font-semibold text-gray-600 dark:text-gray-400">
          ${post.author.name.charAt(0).toUpperCase()}
        </div>
      `}
      <span class="${styleConfig.author}">
        ${post.author.url ? `
          <a href="${post.author.url}" class="hover:underline">
            ${post.author.name}
          </a>
        ` : post.author.name}
      </span>
    </div>
  `;
}
function generatePostMeta(post, props2, styleConfig) {
  const metaItems = [];
  if (props2.showAuthor && post.author) {
    metaItems.push(generateAuthorInfo(post, true, styleConfig));
  }
  if (props2.showDate && post.publishedAt) {
    const dateFormat = props2.dateFormat || "relative";
    const formattedDate = dateFormats[dateFormat] ? dateFormats[dateFormat](post.publishedAt) : new Date(post.publishedAt).toLocaleDateString();
    metaItems.push(`
      <time datetime="${post.publishedAt}" class="${styleConfig.date}">
        ${formattedDate}
      </time>
    `);
  }
  if (props2.showReadingTime && post.readingTime) {
    metaItems.push(`
      <span class="${styleConfig.readingTime}">
        ${post.readingTime} min read
      </span>
    `);
  }
  if (metaItems.length === 0) return "";
  return `
    <div class="${layoutVariants2[props2.layout || "grid"].meta}">
      ${metaItems.join(`
        <span class="text-gray-300 dark:text-gray-600">\u2022</span>
      `)}
    </div>
  `;
}
function generateCategory(post, showCategory, styleConfig) {
  if (!showCategory || !post.category) return "";
  const categoryStyle = post.category.color ? `style="background-color: ${post.category.color}; color: white;"` : "";
  return `
    <span class="${styleConfig.category}" ${categoryStyle}>
      ${post.category.name}
    </span>
  `;
}
function generateTags(post, showTags, styleConfig) {
  if (!showTags || !post.tags?.length) return "";
  return `
    <div class="flex flex-wrap gap-2 mt-3">
      ${post.tags.map((tag) => `
        <span class="${styleConfig.tags}">#${tag}</span>
      `).join("")}
    </div>
  `;
}
function generateEngagementStats(post, showEngagement, styleConfig) {
  if (!showEngagement) return "";
  const stats = [];
  if (props.showViews && post.views) {
    stats.push(`
      <span class="flex items-center gap-1 ${styleConfig.meta}">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
        </svg>
        ${post.views.toLocaleString()}
      </span>
    `);
  }
  if (props.showComments && post.comments) {
    stats.push(`
      <span class="flex items-center gap-1 ${styleConfig.meta}">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
        </svg>
        ${post.comments}
      </span>
    `);
  }
  if (props.showLikes && post.likes) {
    stats.push(`
      <span class="flex items-center gap-1 ${styleConfig.meta}">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
        ${post.likes}
      </span>
    `);
  }
  if (stats.length === 0) return "";
  return `
    <div class="flex items-center gap-4 mt-3">
      ${stats.join("")}
    </div>
  `;
}
function generatePostImage(post, props2, layoutConfig, sizeConfig) {
  if (!props2.showImages || !post.image) return "";
  const aspectRatio = props2.imageAspectRatio || "16:9";
  const aspectClass = aspectRatioClasses[aspectRatio];
  return `
    <div class="${layoutConfig.imageContainer}">
      <img src="${post.image.src}" 
        alt="${post.image.alt}" 
        class="${layoutConfig.image} ${aspectClass} ${sizeConfig.image}"
        ${post.image.width ? `width="${post.image.width}"` : ""}
        ${post.image.height ? `height="${post.image.height}"` : ""}
        ${props2.enableLazyLoading ? 'loading="lazy"' : ""}>
      
      ${post.featured ? `
        <div class="absolute top-4 left-4">
          <span class="inline-flex items-center px-3 py-1 text-xs font-semibold bg-yellow-500 text-white rounded-full">
            <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            Featured
          </span>
        </div>
      ` : ""}
      
      ${generateCategory(post, props2.showCategory || false, styleVariants2[props2.style || "modern"])}
    </div>
  `;
}
function generateExcerpt(post, props2, styleConfig) {
  if (!props2.showExcerpt || !post.excerpt) return "";
  let excerpt = post.excerpt;
  if (props2.excerptLength && excerpt.split(" ").length > props2.excerptLength) {
    excerpt = excerpt.split(" ").slice(0, props2.excerptLength).join(" ") + "...";
  }
  return `
    <p class="${styleConfig.excerpt}">
      ${excerpt}
    </p>
  `;
}
function generateReadMore(post, props2, styleConfig) {
  const readMoreText = props2.readMoreText || "Read More";
  const postUrl = post.url || post.slug ? `/${post.slug}` : "#";
  return `
    <a href="${postUrl}" 
      class="${styleConfig.readMore}"
      ${props2.onPostClick ? `onclick="${props2.onPostClick}('${post.id}')"` : ""}>
      ${readMoreText}
      <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </a>
  `;
}
function generateBlogCard2(post, props2, layoutConfig, styleConfig, sizeConfig) {
  const postUrl = post.url || (post.slug ? `/${post.slug}` : "#");
  return `
    <article class="${layoutConfig.card} ${styleConfig.card} ${post.className || ""}"
      data-post-id="${post.id}">
      
      ${generatePostImage(post, props2, layoutConfig, sizeConfig)}
      
      <div class="${layoutConfig.content} ${sizeConfig.padding}">
        ${generateCategory(post, props2.showCategory || false, styleConfig)}
        
        <h3 class="${layoutConfig.title} ${sizeConfig.title} ${styleConfig.title}">
          <a href="${postUrl}" 
            ${props2.onPostClick ? `onclick="${props2.onPostClick}('${post.id}')"` : ""}>
            ${post.title}
          </a>
        </h3>
        
        ${generatePostMeta(post, props2, styleConfig)}
        
        ${generateExcerpt(post, props2, styleConfig)}
        
        ${generateTags(post, props2.showTags || false, styleConfig)}
        
        ${generateEngagementStats(post, props2.showEngagement || false, styleConfig)}
        
        <div class="${layoutConfig.footer}">
          ${generateReadMore(post, props2, styleConfig)}
        </div>
      </div>
    </article>
  `;
}
function generateGridLayout(props2, layoutConfig, styleConfig, sizeConfig) {
  const posts = props2.posts || [];
  const columns = props2.columns || { mobile: 1, tablet: 2, desktop: 3 };
  const gridClasses = [
    gridColumns.mobile[columns.mobile || 1],
    gridColumns.tablet[columns.tablet || 2],
    gridColumns.desktop[columns.desktop || 3]
  ].join(" ");
  return `
    <div class="${layoutConfig.container}">
      <div class="${layoutConfig.grid} ${gridClasses} ${sizeConfig.gap}">
        ${posts.map((post) => generateBlogCard2(post, props2, layoutConfig, styleConfig, sizeConfig)).join("")}
      </div>
    </div>
  `;
}
function generateListLayout(props2, layoutConfig, styleConfig, sizeConfig) {
  const posts = props2.posts || [];
  return `
    <div class="${layoutConfig.container} ${sizeConfig.spacing}">
      ${posts.map((post) => {
    const postUrl = post.url || (post.slug ? `/${post.slug}` : "#");
    return `
          <article class="${layoutConfig.item} ${styleConfig.card} ${post.className || ""}"
            data-post-id="${post.id}">
            
            <div class="${layoutConfig.content}">
              ${post.image && props2.showImages ? `
                <div class="${layoutConfig.imageContainer}">
                  <img src="${post.image.src}" 
                    alt="${post.image.alt}" 
                    class="${layoutConfig.image} ${sizeConfig.image}"
                    ${props2.enableLazyLoading ? 'loading="lazy"' : ""}>
                </div>
              ` : ""}
              
              <div class="${layoutConfig.textContent} ${sizeConfig.padding}">
                ${generateCategory(post, props2.showCategory || false, styleConfig)}
                
                <h3 class="${layoutConfig.title} ${sizeConfig.title} ${styleConfig.title}">
                  <a href="${postUrl}" 
                    ${props2.onPostClick ? `onclick="${props2.onPostClick}('${post.id}')"` : ""}>
                    ${post.title}
                  </a>
                </h3>
                
                ${generatePostMeta(post, props2, styleConfig)}
                
                ${generateExcerpt(post, props2, styleConfig)}
                
                ${generateTags(post, props2.showTags || false, styleConfig)}
                
                <div class="${layoutConfig.footer}">
                  ${generateReadMore(post, props2, styleConfig)}
                </div>
              </div>
            </div>
          </article>
        `;
  }).join("")}
    </div>
  `;
}
function generateFeaturedLayout(props2, layoutConfig, styleConfig, sizeConfig) {
  const posts = props2.posts || [];
  const featuredPost = posts.find((post) => post.featured) || posts[0];
  const regularPosts = posts.filter((post) => post.id !== featuredPost?.id);
  if (!featuredPost) return generateGridLayout(props2, layoutVariants2.grid, styleConfig, sizeConfig);
  return `
    <div class="${layoutConfig.container}">
      <!-- Featured Post -->
      <article class="${layoutConfig.featuredPost}"
        data-post-id="${featuredPost.id}">
        
        <div class="${layoutConfig.featuredContent}">
          ${featuredPost.image && props2.showImages ? `
            <div class="${layoutConfig.featuredImageContainer}">
              <img src="${featuredPost.image.src}" 
                alt="${featuredPost.image.alt}" 
                class="${layoutConfig.featuredImage}"
                ${props2.enableLazyLoading ? 'loading="lazy"' : ""}>
            </div>
          ` : ""}
          
          <div class="${layoutConfig.featuredTextContent}">
            ${generateCategory(featuredPost, props2.showCategory || false, styleConfig)}
            
            <h2 class="${layoutConfig.featuredTitle} ${styleConfig.title}">
              <a href="${featuredPost.url || `/${featuredPost.slug}` || "#"}" 
                ${props2.onPostClick ? `onclick="${props2.onPostClick}('${featuredPost.id}')"` : ""}>
                ${featuredPost.title}
              </a>
            </h2>
            
            ${generatePostMeta(featuredPost, props2, styleConfig)}
            
            ${generateExcerpt(featuredPost, props2, styleConfig)}
            
            ${generateReadMore(featuredPost, props2, styleConfig)}
          </div>
        </div>
      </article>
      
      <!-- Regular Posts -->
      ${regularPosts.length > 0 ? `
        <div class="${layoutConfig.regularGrid} ${sizeConfig.gap}">
          ${regularPosts.map((post) => generateBlogCard2(post, props2, { ...layoutConfig, card: layoutConfig.regularCard }, styleConfig, sizeConfig)).join("")}
        </div>
      ` : ""}
    </div>
  `;
}
function generateFiltersAndSearch(props2) {
  if (!props2.enableFiltering && !props2.enableSearch) return "";
  return `
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
      data-blog-filters>
      
      <div class="flex flex-wrap items-center gap-4">
        ${props2.enableSearch ? `
          <div class="relative">
            <input type="text" 
              class="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 w-64"
              placeholder="${props2.searchPlaceholder || "Search posts..."}"
              data-post-search>
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" 
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>
        ` : ""}
        
        ${props2.enableFiltering && props2.filters ? `
          ${props2.filters.map((filter) => `
            <select class="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
              data-filter="${filter.key}">
              <option value="">${filter.label}</option>
              ${filter.options.map((option) => `
                <option value="${option.value}" ${option.value === filter.defaultValue ? "selected" : ""}>
                  ${option.label} ${option.count ? `(${option.count})` : ""}
                </option>
              `).join("")}
            </select>
          `).join("")}
        ` : ""}
      </div>
      
      ${props2.enableSorting && props2.sortOptions ? `
        <div class="flex items-center gap-3">
          <label class="text-sm text-gray-600 dark:text-gray-400">Sort by:</label>
          <select class="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
            data-sort>
            ${props2.sortOptions.map((option) => `
              <option value="${option.key}" ${option.key === props2.defaultSort ? "selected" : ""}>
                ${option.label}
              </option>
            `).join("")}
          </select>
        </div>
      ` : ""}
    </div>
  `;
}
function generatePagination2(props2) {
  if (!props2.enablePagination && !props2.showLoadMore) return "";
  return `
    <div class="flex justify-center mt-12" data-blog-pagination>
      ${props2.showLoadMore ? `
        <button class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          data-load-more>
          ${props2.loadMoreText || "Load More Posts"}
        </button>
      ` : `
        <nav class="flex items-center space-x-2">
          <button class="px-3 py-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            data-prev-page disabled>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <span class="px-4 py-2 bg-blue-600 text-white rounded-lg">1</span>
          <button class="px-3 py-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            data-next-page>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </nav>
      `}
    </div>
  `;
}
function generateScript(props2) {
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-blog-posts]');
        if (!container) return;
        
        // Post search
        ${props2.enableSearch ? `
          const searchInput = container.querySelector('[data-post-search]');
          searchInput?.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const posts = container.querySelectorAll('[data-post-id]');
            
            posts.forEach(post => {
              const title = post.querySelector('h2, h3')?.textContent.toLowerCase() || '';
              const excerpt = post.querySelector('p')?.textContent.toLowerCase() || '';
              
              if (title.includes(query) || excerpt.includes(query)) {
                post.style.display = '';
              } else {
                post.style.display = 'none';
              }
            });
            
            ${props2.onSearchChange ? `
              if (window.${props2.onSearchChange}) {
                window.${props2.onSearchChange}(query);
              }
            ` : ""}
          });
        ` : ""}
        
        // Post filtering
        ${props2.enableFiltering ? `
          const filterSelects = container.querySelectorAll('[data-filter]');
          filterSelects.forEach(select => {
            select.addEventListener('change', (e) => {
              const filterKey = select.dataset.filter;
              const filterValue = e.target.value;
              
              ${props2.onFilterChange ? `
                if (window.${props2.onFilterChange}) {
                  window.${props2.onFilterChange}(filterKey, filterValue);
                }
              ` : ""}
            });
          });
        ` : ""}
        
        // Post sorting
        ${props2.enableSorting ? `
          const sortSelect = container.querySelector('[data-sort]');
          sortSelect?.addEventListener('change', (e) => {
            const sortKey = e.target.value;
            
            ${props2.onSortChange ? `
              if (window.${props2.onSortChange}) {
                window.${props2.onSortChange}(sortKey);
              }
            ` : ""}
          });
        ` : ""}
        
        // Load more functionality
        ${props2.showLoadMore ? `
          const loadMoreBtn = container.querySelector('[data-load-more]');
          loadMoreBtn?.addEventListener('click', () => {
            ${props2.onLoadMore ? `
              if (window.${props2.onLoadMore}) {
                window.${props2.onLoadMore}();
              }
            ` : ""}
          });
        ` : ""}
        
        // Post interactions
        container.querySelectorAll('[data-post-id]').forEach(post => {
          const postId = post.dataset.postId;
          
          // Post view tracking
          ${props2.onPostView ? `
            if (window.${props2.onPostView}) {
              const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                  if (entry.isIntersecting) {
                    window.${props2.onPostView}(postId);
                    observer.unobserve(entry.target);
                  }
                });
              });
              observer.observe(post);
            }
          ` : ""}
          
          // Like button functionality
          const likeBtn = post.querySelector('[data-like-post]');
          likeBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            ${props2.onPostLike ? `
              if (window.${props2.onPostLike}) {
                window.${props2.onPostLike}(postId);
              }
            ` : ""}
          });
        });
        
        // Author clicks
        container.querySelectorAll('[data-author]').forEach(author => {
          author.addEventListener('click', (e) => {
            const authorName = author.dataset.author;
            ${props2.onAuthorClick ? `
              if (window.${props2.onAuthorClick}) {
                window.${props2.onAuthorClick}(authorName);
              }
            ` : ""}
          });
        });
        
        // Category clicks
        container.querySelectorAll('[data-category]').forEach(category => {
          category.addEventListener('click', (e) => {
            const categoryName = category.dataset.category;
            ${props2.onCategoryClick ? `
              if (window.${props2.onCategoryClick}) {
                window.${props2.onCategoryClick}(categoryName);
              }
            ` : ""}
          });
        });
        
        // Tag clicks
        container.querySelectorAll('[data-tag]').forEach(tag => {
          tag.addEventListener('click', (e) => {
            const tagName = tag.dataset.tag;
            ${props2.onTagClick ? `
              if (window.${props2.onTagClick}) {
                window.${props2.onTagClick}(tagName);
              }
            ` : ""}
          });
        });
      })();
    </script>
  `;
}
function blogPostCardsTemplate(props2) {
  const layout = props2.layout || "grid";
  const style = props2.style || "modern";
  const size = props2.size || "md";
  const padding = props2.padding || "lg";
  const maxWidth = props2.maxWidth || "xl";
  const layoutConfig = layoutVariants2[layout];
  const styleConfig = styleVariants2[style];
  const sizeConfig = sizeVariants[size];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  const backgroundStyles = props2.background ? {
    "color": `background-color: ${props2.background.value}`,
    "gradient": `background: ${props2.background.value}`,
    "pattern": `background-image: url('${props2.background.value}')`,
    "image": `background-image: url('${props2.background.value}'); background-size: cover; background-position: center;`
  }[props2.background.type] : "";
  let layoutContent = "";
  switch (layout) {
    case "list":
      layoutContent = generateListLayout(props2, layoutConfig, styleConfig, sizeConfig);
      break;
    case "featured":
      layoutContent = generateFeaturedLayout(props2, layoutConfig, styleConfig, sizeConfig);
      break;
    case "grid":
    default:
      layoutContent = generateGridLayout(props2, layoutConfig, styleConfig, sizeConfig);
      break;
  }
  return `
    <section id="${props2.sectionId || "blog-posts"}" 
      class="${paddingClass} ${props2.containerClassName || ""}"
      style="${backgroundStyles}"
      data-blog-posts>
      
      <div class="${maxWidthClass} mx-auto">
        ${props2.loading ? `
          <div class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ` : props2.error ? `
          <div class="text-center py-12">
            <div class="text-red-600 dark:text-red-400 mb-4">
              <svg class="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              ${props2.error}
            </div>
          </div>
        ` : !props2.posts?.length ? `
          <div class="text-center py-12 text-gray-500 dark:text-gray-400">
            ${props2.emptyMessage || "No blog posts available"}
          </div>
        ` : `
          ${props2.title || props2.subtitle || props2.description ? `
            <div class="text-center mb-12">
              ${props2.subtitle ? `
                <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                  ${props2.subtitle}
                </p>
              ` : ""}
              ${props2.title ? `
                <h2 class="${sizeConfig.title} font-bold mb-4 text-gray-900 dark:text-white">
                  ${props2.title}
                </h2>
              ` : ""}
              ${props2.description ? `
                <p class="${sizeConfig.container} text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                  ${props2.description}
                </p>
              ` : ""}
            </div>
          ` : ""}
          
          ${generateFiltersAndSearch(props2)}
          
          <div class="relative ${props2.enableAnimations ? "transition-all duration-300" : ""}">
            ${layoutContent}
          </div>
          
          ${generatePagination2(props2)}
        `}
      </div>
    </section>
    
    ${generateScript(props2)}
    
    <style>
      ${props2.enableAnimations ? `
        @keyframes blog-card-hover {
          0% { transform: translateY(0); }
          100% { transform: translateY(-5px); }
        }
        
        [data-post-id]:hover {
          animation: blog-card-hover 0.3s ease-in-out forwards;
        }
        
        ${props2.staggerAnimations ? `
          [data-post-id] {
            animation-delay: calc(var(--post-index, 0) * 0.1s);
          }
        ` : ""}
      ` : ""}
      
      /* Text truncation utilities */
      .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      
      .line-clamp-3 {
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      
      /* Responsive image aspect ratios */
      .aspect-square { aspect-ratio: 1 / 1; }
      .aspect-4/3 { aspect-ratio: 4 / 3; }
      .aspect-video { aspect-ratio: 16 / 9; }
      .aspect-3/2 { aspect-ratio: 3 / 2; }
      
      /* Blog layout specific styles */
      ${layout === "masonry" ? `
        @supports (columns: 1) {
          .masonry-container {
            columns: 1;
            column-gap: 1.5rem;
          }
          
          @media (min-width: 640px) {
            .masonry-container {
              columns: 2;
            }
          }
          
          @media (min-width: 1024px) {
            .masonry-container {
              columns: 3;
            }
          }
          
          .masonry-item {
            break-inside: avoid;
            margin-bottom: 1.5rem;
          }
        }
      ` : ""}
      
      /* Loading and error states */
      .blog-skeleton {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading 1.5s infinite;
      }
      
      @keyframes loading {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }
    </style>
  `;
}

// content/blog-post-cards/index.ts
var blogPostCardsComponent = {
  // Basic Information
  id: "nx-content-blog-post-cards",
  label: "Blog Post Cards",
  category: "content",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
    <polyline points="14,2 14,8 20,8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10,9 9,9 8,9"/>
  </svg>`,
  description: "Professional blog post cards with multiple layouts and styles",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive blog post cards component for displaying articles, blog posts, and news content. Features multiple layouts including grid, list, masonry, featured, timeline, magazine, minimal, and carousel. Supports advanced features like filtering, search, pagination, infinite scroll, author information, categories, tags, reading time, engagement stats, and various styling options. Perfect for blogs, news sites, content platforms, magazines, and publishing websites.",
    keywords: [
      // Primary keywords
      "blog-cards",
      "article-cards",
      "post-cards",
      "content-cards",
      "blog-grid",
      "article-grid",
      "post-layout",
      "blog-layout",
      "content-layout",
      "news-cards",
      // Layout variations
      "grid-layout",
      "list-layout",
      "masonry-layout",
      "featured-layout",
      "timeline-layout",
      "magazine-layout",
      "minimal-layout",
      "carousel-layout",
      "card-grid",
      "post-grid",
      // Content types
      "blog-posts",
      "articles",
      "news-articles",
      "content-items",
      "publications",
      "editorial-content",
      "magazine-articles",
      "newspaper-articles",
      "journal-entries",
      // Features
      "post-filtering",
      "article-search",
      "content-filtering",
      "blog-search",
      "post-pagination",
      "infinite-scroll",
      "load-more",
      "content-pagination",
      "article-sorting",
      "post-sorting",
      // Metadata
      "author-info",
      "publication-date",
      "reading-time",
      "post-categories",
      "article-tags",
      "blog-tags",
      "content-categories",
      "post-metadata",
      "article-metadata",
      "author-avatar",
      // Engagement
      "post-views",
      "article-likes",
      "comment-count",
      "social-engagement",
      "post-stats",
      "reading-stats",
      "engagement-metrics",
      "article-engagement",
      "post-interactions",
      // Visual elements
      "post-images",
      "article-images",
      "featured-images",
      "blog-thumbnails",
      "content-media",
      "image-cards",
      "media-cards",
      "visual-content",
      "post-previews",
      "article-previews",
      // Content display
      "post-excerpts",
      "article-summaries",
      "content-previews",
      "blog-summaries",
      "post-descriptions",
      "article-descriptions",
      "content-snippets",
      "read-more",
      // Publishing features
      "featured-posts",
      "pinned-articles",
      "highlighted-content",
      "trending-posts",
      "popular-articles",
      "recent-posts",
      "latest-articles",
      "top-content",
      // Organization
      "content-organization",
      "blog-organization",
      "article-organization",
      "post-grouping",
      "content-grouping",
      "category-filtering",
      "tag-filtering",
      "content-discovery",
      // Responsive design
      "responsive-cards",
      "mobile-blog",
      "tablet-layout",
      "desktop-layout",
      "adaptive-cards",
      "fluid-layout",
      "responsive-grid",
      "mobile-first",
      // Content management
      "cms-content",
      "headless-cms",
      "content-api",
      "blog-api",
      "article-api",
      "content-delivery",
      "dynamic-content",
      "static-content",
      "content-rendering",
      // SEO and performance
      "seo-friendly",
      "meta-data",
      "structured-data",
      "lazy-loading",
      "performance-optimized",
      "fast-loading",
      "optimized-images",
      "content-performance",
      "seo-cards",
      // User experience
      "content-discovery",
      "reading-experience",
      "user-engagement",
      "content-navigation",
      "intuitive-layout",
      "accessible-content",
      "user-friendly",
      "content-consumption"
    ],
    useCases: [
      "blog-homepage",
      "news-website",
      "magazine-site",
      "content-platform",
      "publishing-site",
      "article-listing",
      "blog-archive",
      "news-feed",
      "content-hub",
      "editorial-site",
      "personal-blog",
      "company-blog",
      "news-portal",
      "online-magazine",
      "content-aggregator"
    ],
    styles: [
      "modern",
      "minimal",
      "bordered",
      "shadowed",
      "filled",
      "outlined",
      "magazine",
      "newspaper"
    ],
    variants: [
      "grid",
      "list",
      "masonry",
      "featured",
      "timeline",
      "magazine",
      "minimal",
      "carousel"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [
      "nx-interactive-data-table",
      "nx-content-testimonials-carousel",
      "nx-sections-hero"
    ],
    intents: [
      "Add blog cards",
      "Create article grid",
      "Add post layout",
      "Create blog layout",
      "Add content cards",
      "Create news layout",
      "Add article cards",
      "Create magazine layout",
      "Add blog grid",
      "Create content grid",
      "Add post cards",
      "Create article layout",
      "Add blog section",
      "Create content section",
      "Add news cards"
    ],
    industries: [
      "publishing",
      "media",
      "news",
      "blogging",
      "content-marketing",
      "journalism",
      "magazines",
      "newspapers",
      "digital-media",
      "education"
    ]
  },
  // Template & Rendering
  template: blogPostCardsTemplate,
  // Default Props
  defaultProps: {
    posts: [
      {
        id: "1",
        title: "Getting Started with Modern Web Development",
        excerpt: "Learn the fundamentals of modern web development with the latest tools and best practices. This comprehensive guide covers everything from HTML5 and CSS3 to JavaScript frameworks.",
        publishedAt: "2024-01-15T10:00:00Z",
        author: {
          name: "John Doe",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
          bio: "Senior Web Developer at TechCorp"
        },
        category: {
          name: "Development",
          slug: "development",
          color: "#3B82F6"
        },
        tags: ["web-development", "javascript", "frontend"],
        readingTime: 8,
        image: {
          src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
          alt: "Web development workspace"
        },
        url: "/blog/getting-started-web-development",
        views: 1250,
        likes: 43,
        comments: 12
      },
      {
        id: "2",
        title: "The Future of Artificial Intelligence in Business",
        excerpt: "Explore how AI is transforming various industries and what it means for the future of business operations, customer service, and decision-making processes.",
        publishedAt: "2024-01-12T14:30:00Z",
        author: {
          name: "Sarah Wilson",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b1ad?w=32&h=32&fit=crop&crop=face",
          bio: "AI Research Scientist"
        },
        category: {
          name: "Technology",
          slug: "technology",
          color: "#8B5CF6"
        },
        tags: ["artificial-intelligence", "business", "automation"],
        readingTime: 12,
        image: {
          src: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=600&h=400&fit=crop",
          alt: "AI and robotics"
        },
        url: "/blog/ai-future-business",
        featured: true,
        views: 2180,
        likes: 67,
        comments: 24
      },
      {
        id: "3",
        title: "Sustainable Design Practices for Modern Websites",
        excerpt: "Discover eco-friendly web design principles that reduce carbon footprint while maintaining excellent user experience and performance.",
        publishedAt: "2024-01-10T09:15:00Z",
        author: {
          name: "Michael Chen",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
          bio: "UX Designer & Sustainability Advocate"
        },
        category: {
          name: "Design",
          slug: "design",
          color: "#10B981"
        },
        tags: ["design", "sustainability", "environment"],
        readingTime: 6,
        image: {
          src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop",
          alt: "Green technology and nature"
        },
        url: "/blog/sustainable-design-practices",
        views: 890,
        likes: 32,
        comments: 8
      },
      {
        id: "4",
        title: "Building Scalable APIs with Node.js and Express",
        excerpt: "A comprehensive guide to creating robust, scalable REST APIs using Node.js, Express, and modern database solutions.",
        publishedAt: "2024-01-08T16:45:00Z",
        author: {
          name: "Emily Rodriguez",
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face",
          bio: "Backend Engineer"
        },
        category: {
          name: "Development",
          slug: "development",
          color: "#3B82F6"
        },
        tags: ["nodejs", "api", "backend"],
        readingTime: 15,
        image: {
          src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
          alt: "Server and database infrastructure"
        },
        url: "/blog/scalable-apis-nodejs",
        views: 1560,
        likes: 58,
        comments: 19
      },
      {
        id: "5",
        title: "The Psychology of User Interface Design",
        excerpt: "Understanding cognitive principles and psychological factors that influence how users interact with digital interfaces.",
        publishedAt: "2024-01-05T11:20:00Z",
        author: {
          name: "David Park",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face",
          bio: "UX Researcher"
        },
        category: {
          name: "Design",
          slug: "design",
          color: "#10B981"
        },
        tags: ["ux", "psychology", "interface"],
        readingTime: 10,
        image: {
          src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
          alt: "User interface design process"
        },
        url: "/blog/psychology-ui-design",
        views: 1120,
        likes: 41,
        comments: 15
      },
      {
        id: "6",
        title: "Cybersecurity Best Practices for Small Businesses",
        excerpt: "Essential security measures and protocols that small businesses should implement to protect their digital assets and customer data.",
        publishedAt: "2024-01-03T13:10:00Z",
        author: {
          name: "Lisa Thompson",
          avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=32&h=32&fit=crop&crop=face",
          bio: "Cybersecurity Consultant"
        },
        category: {
          name: "Security",
          slug: "security",
          color: "#EF4444"
        },
        tags: ["cybersecurity", "business", "data-protection"],
        readingTime: 9,
        image: {
          src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
          alt: "Cybersecurity and data protection"
        },
        url: "/blog/cybersecurity-small-business",
        views: 950,
        likes: 28,
        comments: 7
      }
    ],
    layout: "grid",
    style: "modern",
    size: "md",
    title: "Latest Blog Posts",
    subtitle: "Our Blog",
    description: "Stay updated with the latest insights, tutorials, and industry news from our expert team.",
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    spacing: "normal",
    showImages: true,
    imageAspectRatio: "16:9",
    showAuthor: true,
    showDate: true,
    dateFormat: "relative",
    showCategory: true,
    showTags: true,
    showReadingTime: true,
    showExcerpt: true,
    excerptLength: 25,
    showEngagement: true,
    showViews: true,
    showComments: true,
    showLikes: true,
    enableFiltering: true,
    enableSearch: true,
    enablePagination: true,
    postsPerPage: 6,
    enableAnimations: true,
    animationType: "fade",
    enableLazyLoading: true,
    readMoreText: "Read More",
    searchPlaceholder: "Search articles...",
    padding: "lg",
    maxWidth: "xl",
    filters: [
      {
        type: "category",
        key: "category",
        label: "Category",
        options: [
          { value: "development", label: "Development", count: 2 },
          { value: "design", label: "Design", count: 2 },
          { value: "technology", label: "Technology", count: 1 },
          { value: "security", label: "Security", count: 1 }
        ]
      }
    ]
  },
  // Variants Configuration
  variants: blogPostCardsVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: true,
    animations: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss", "javascript"],
  responsive: true,
  requiredProps: ["posts"],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "Featured Articles",
      subtitle: "Tech Blog",
      description: "Discover the latest trends and insights in technology, design, and development from our expert contributors.",
      posts: [
        {
          id: "demo-1",
          title: "The Evolution of Frontend Frameworks in 2024",
          excerpt: "A comprehensive analysis of how modern frontend frameworks are evolving to meet the demands of contemporary web development, including performance optimizations, developer experience improvements, and emerging patterns.",
          publishedAt: "2024-01-16T08:00:00Z",
          author: {
            name: "Alex Johnson",
            avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=32&h=32&fit=crop&crop=face",
            bio: "Frontend Architect at TechFlow",
            url: "/authors/alex-johnson"
          },
          category: {
            name: "Frontend",
            slug: "frontend",
            color: "#06B6D4"
          },
          tags: ["react", "vue", "frameworks", "2024"],
          readingTime: 12,
          image: {
            src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
            alt: "Modern web development setup with multiple monitors"
          },
          url: "/blog/frontend-frameworks-2024",
          featured: true,
          views: 3420,
          likes: 89,
          comments: 34
        },
        {
          id: "demo-2",
          title: "Mastering CSS Grid and Flexbox for Responsive Design",
          excerpt: "Learn advanced techniques for creating flexible, responsive layouts using CSS Grid and Flexbox. Includes practical examples and best practices for modern web design.",
          publishedAt: "2024-01-14T15:30:00Z",
          author: {
            name: "Maria Garcia",
            avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face",
            bio: "CSS Specialist & Design Systems Expert"
          },
          category: {
            name: "CSS",
            slug: "css",
            color: "#8B5CF6"
          },
          tags: ["css", "grid", "flexbox", "responsive"],
          readingTime: 8,
          image: {
            src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
            alt: "CSS code on screen with responsive design examples"
          },
          url: "/blog/css-grid-flexbox-responsive",
          views: 2156,
          likes: 64,
          comments: 18
        },
        {
          id: "demo-3",
          title: "Building Performant Web Applications with Next.js 14",
          excerpt: "Explore the latest features in Next.js 14 and learn how to build fast, SEO-friendly web applications with server-side rendering and static site generation.",
          publishedAt: "2024-01-12T10:15:00Z",
          author: {
            name: "Kevin Liu",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
            bio: "Full-Stack Developer"
          },
          category: {
            name: "React",
            slug: "react",
            color: "#F59E0B"
          },
          tags: ["nextjs", "react", "performance", "ssr"],
          readingTime: 14,
          image: {
            src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop",
            alt: "Next.js development environment"
          },
          url: "/blog/nextjs-14-performance",
          views: 1890,
          likes: 52,
          comments: 22
        },
        {
          id: "demo-4",
          title: "Design Systems: Creating Consistency at Scale",
          excerpt: "How to build and maintain design systems that scale across large organizations while maintaining consistency and improving development velocity.",
          publishedAt: "2024-01-10T14:45:00Z",
          author: {
            name: "Sophie Chen",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b1ad?w=32&h=32&fit=crop&crop=face",
            bio: "Design Systems Lead"
          },
          category: {
            name: "Design",
            slug: "design",
            color: "#10B981"
          },
          tags: ["design-systems", "ui", "consistency", "scale"],
          readingTime: 11,
          image: {
            src: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=600&fit=crop",
            alt: "Design system components and guidelines"
          },
          url: "/blog/design-systems-scale",
          views: 1445,
          likes: 38,
          comments: 16
        }
      ],
      layout: "featured",
      style: "shadowed",
      size: "lg",
      showFeatured: true,
      featuredLayout: "large",
      enableFiltering: true,
      enableSearch: true,
      enableAnimations: true,
      animationType: "slide",
      staggerAnimations: true,
      filters: [
        {
          type: "category",
          key: "category",
          label: "Category",
          options: [
            { value: "frontend", label: "Frontend", count: 1 },
            { value: "css", label: "CSS", count: 1 },
            { value: "react", label: "React", count: 1 },
            { value: "design", label: "Design", count: 1 }
          ]
        }
      ],
      padding: "xl",
      maxWidth: "2xl"
    },
    containerClasses: "",
    description: "Professional blog post cards with multiple layouts, filtering, and interactive features"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["blog", "content", "articles", "cards", "grid", "layout", "responsive"]
};
var blog_post_cards_default = blogPostCardsComponent;

// content/floating-cards/variants.ts
var layoutVariants3 = {
  standard: {
    container: "relative",
    card: "group relative transition-all duration-500 cursor-pointer",
    inner: "p-6 h-full",
    front: "p-6",
    back: "p-6",
    shadow: ""
  },
  stacked: {
    container: "relative transform-style-preserve-3d",
    card: "absolute top-0 left-0 group transition-all duration-500 cursor-pointer",
    inner: "p-6 h-full",
    front: "p-6",
    back: "p-6",
    shadow: ""
  },
  scattered: {
    container: "relative h-[600px]",
    card: "absolute group transition-all duration-500 cursor-pointer",
    inner: "p-6 h-full",
    front: "p-6",
    back: "p-6",
    shadow: ""
  },
  grid: {
    container: "",
    card: "group relative transition-all duration-500 cursor-pointer",
    inner: "p-6 h-full",
    front: "p-6",
    back: "p-6",
    shadow: ""
  },
  masonry: {
    container: "columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4",
    card: "break-inside-avoid mb-4 group transition-all duration-500 cursor-pointer",
    inner: "p-6",
    front: "p-6",
    back: "p-6",
    shadow: ""
  },
  carousel: {
    container: "flex overflow-x-auto gap-6 snap-x snap-mandatory",
    card: "flex-shrink-0 snap-center group transition-all duration-500 cursor-pointer",
    inner: "p-6 h-full",
    front: "p-6",
    back: "p-6",
    shadow: ""
  },
  helix: {
    container: "relative h-[800px] transform-style-preserve-3d",
    card: "absolute group transition-all duration-500 cursor-pointer",
    inner: "p-6",
    front: "p-6",
    back: "p-6",
    shadow: ""
  },
  wave: {
    container: "relative",
    card: "group inline-block transition-all duration-500 cursor-pointer",
    inner: "p-6",
    front: "p-6",
    back: "p-6",
    shadow: ""
  }
};
var styleVariants3 = {
  modern: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    card: "bg-white dark:bg-gray-800 rounded-xl overflow-hidden",
    front: "bg-white dark:bg-gray-800 rounded-xl",
    back: "bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl flex items-center justify-center",
    title: "text-gray-900 dark:text-white",
    description: "text-gray-600 dark:text-gray-400",
    tag: "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full",
    statValue: "text-blue-600 dark:text-blue-400",
    statLabel: "text-gray-500 dark:text-gray-500",
    border: "border-gray-200 dark:border-gray-700",
    authorName: "text-gray-900 dark:text-white",
    authorRole: "text-gray-500 dark:text-gray-400",
    ctaPrimary: "bg-blue-600 text-white hover:bg-blue-700",
    ctaOutline: "border border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20",
    ctaSecondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200"
  },
  glassmorphic: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    card: "backdrop-blur-xl bg-white/10 dark:bg-white/5 rounded-2xl overflow-hidden border border-white/20 dark:border-white/10",
    front: "backdrop-blur-xl bg-white/10 dark:bg-white/5 rounded-2xl",
    back: "backdrop-blur-xl bg-white/20 dark:bg-white/10 rounded-2xl flex items-center justify-center",
    title: "text-gray-900 dark:text-white",
    description: "text-gray-700 dark:text-gray-300",
    tag: "bg-white/20 dark:bg-white/10 text-gray-800 dark:text-gray-200 rounded-full backdrop-blur-sm",
    statValue: "text-blue-600 dark:text-blue-400",
    statLabel: "text-gray-600 dark:text-gray-400",
    border: "border-white/20 dark:border-white/10",
    authorName: "text-gray-900 dark:text-white",
    authorRole: "text-gray-600 dark:text-gray-400",
    ctaPrimary: "bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm",
    ctaOutline: "border border-white/30 text-white hover:bg-white/10",
    ctaSecondary: "bg-white/10 text-white hover:bg-white/20"
  },
  neumorphic: {
    container: "bg-gray-100 dark:bg-gray-900",
    heading: "text-gray-900 dark:text-white",
    card: "bg-gray-100 dark:bg-gray-900 rounded-2xl",
    front: "bg-gray-100 dark:bg-gray-900 rounded-2xl",
    back: "bg-gray-100 dark:bg-gray-900 rounded-2xl flex items-center justify-center",
    title: "text-gray-900 dark:text-white",
    description: "text-gray-600 dark:text-gray-400",
    tag: "bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full",
    statValue: "text-gray-800 dark:text-gray-200",
    statLabel: "text-gray-500 dark:text-gray-500",
    border: "border-gray-200 dark:border-gray-800",
    authorName: "text-gray-900 dark:text-white",
    authorRole: "text-gray-500 dark:text-gray-400",
    ctaPrimary: "bg-gray-800 text-white hover:bg-gray-900 dark:bg-gray-100 dark:text-gray-900",
    ctaOutline: "border border-gray-400 text-gray-700 hover:bg-gray-200",
    ctaSecondary: "bg-gray-200 text-gray-800 hover:bg-gray-300"
  },
  brutalist: {
    container: "",
    heading: "text-black dark:text-white font-black uppercase",
    card: "bg-yellow-400 border-4 border-black dark:border-white",
    front: "bg-yellow-400",
    back: "bg-red-500 text-white flex items-center justify-center font-bold",
    title: "text-black dark:text-white font-black uppercase",
    description: "text-black dark:text-white font-bold",
    tag: "bg-black text-yellow-400 dark:bg-white dark:text-black font-bold uppercase px-3 py-1",
    statValue: "text-black dark:text-white font-black",
    statLabel: "text-black dark:text-white font-bold uppercase",
    border: "border-black dark:border-white border-4",
    authorName: "text-black dark:text-white font-bold",
    authorRole: "text-black dark:text-white",
    ctaPrimary: "bg-black text-yellow-400 hover:bg-gray-900 font-black uppercase",
    ctaOutline: "border-4 border-black text-black hover:bg-black hover:text-yellow-400 font-black uppercase",
    ctaSecondary: "bg-red-500 text-white hover:bg-red-600 font-black uppercase"
  },
  gradient: {
    container: "",
    heading: "bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent",
    card: "bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl overflow-hidden text-white",
    front: "bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl",
    back: "bg-gradient-to-br from-pink-500 to-orange-500 text-white rounded-2xl flex items-center justify-center",
    title: "text-white font-bold",
    description: "text-white/90",
    tag: "bg-white/20 text-white rounded-full backdrop-blur-sm",
    statValue: "text-white font-bold",
    statLabel: "text-white/80",
    border: "border-white/30",
    authorName: "text-white",
    authorRole: "text-white/80",
    ctaPrimary: "bg-white text-purple-600 hover:bg-white/90 font-semibold",
    ctaOutline: "border-2 border-white text-white hover:bg-white/20",
    ctaSecondary: "bg-white/20 text-white hover:bg-white/30"
  },
  neon: {
    container: "bg-black",
    heading: "text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text",
    card: "bg-black border border-cyan-400 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(0,255,255,0.5)]",
    front: "bg-black border border-cyan-400 rounded-xl",
    back: "bg-black border border-purple-400 rounded-xl flex items-center justify-center shadow-[inset_0_0_20px_rgba(147,51,234,0.5)]",
    title: "text-cyan-300 text-shadow-neon",
    description: "text-cyan-200/80",
    tag: "bg-cyan-400/20 text-cyan-300 rounded-full border border-cyan-400/50",
    statValue: "text-cyan-400 text-shadow-neon",
    statLabel: "text-cyan-300/60",
    border: "border-cyan-400/50",
    authorName: "text-cyan-300",
    authorRole: "text-cyan-300/60",
    ctaPrimary: "bg-cyan-400 text-black hover:bg-cyan-300 font-bold shadow-[0_0_10px_rgba(0,255,255,0.8)]",
    ctaOutline: "border border-cyan-400 text-cyan-400 hover:bg-cyan-400/20",
    ctaSecondary: "bg-purple-500 text-white hover:bg-purple-400 shadow-[0_0_10px_rgba(147,51,234,0.8)]"
  },
  minimal: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    card: "bg-white dark:bg-gray-900 rounded-lg overflow-hidden",
    front: "bg-white dark:bg-gray-900 rounded-lg",
    back: "bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center",
    title: "text-gray-900 dark:text-white",
    description: "text-gray-600 dark:text-gray-400",
    tag: "text-gray-500 dark:text-gray-500 text-xs",
    statValue: "text-gray-900 dark:text-white",
    statLabel: "text-gray-500 dark:text-gray-500",
    border: "border-gray-200 dark:border-gray-800",
    authorName: "text-gray-900 dark:text-white",
    authorRole: "text-gray-500 dark:text-gray-500",
    ctaPrimary: "text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium",
    ctaOutline: "text-gray-600 hover:text-gray-900 dark:text-gray-400",
    ctaSecondary: "text-gray-500 hover:text-gray-700"
  },
  holographic: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    card: "bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 rounded-2xl overflow-hidden",
    front: "bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 rounded-2xl backdrop-blur-sm",
    back: "bg-gradient-to-br from-indigo-400 via-purple-300 to-pink-300 rounded-2xl flex items-center justify-center",
    title: "text-white font-bold drop-shadow-lg",
    description: "text-white/90 drop-shadow",
    tag: "bg-white/30 text-white rounded-full backdrop-blur-sm",
    statValue: "text-white font-bold drop-shadow-lg",
    statLabel: "text-white/80",
    border: "border-white/40",
    authorName: "text-white drop-shadow",
    authorRole: "text-white/80",
    ctaPrimary: "bg-white/30 text-white hover:bg-white/40 backdrop-blur-sm font-semibold",
    ctaOutline: "border-2 border-white/50 text-white hover:bg-white/20",
    ctaSecondary: "bg-white/20 text-white hover:bg-white/30"
  }
};
var hoverEffects = {
  tilt: "hover:scale-105 transition-transform duration-300",
  lift: "hover:-translate-y-4 hover:shadow-2xl transition-all duration-300",
  rotate: "hover:rotate-3 hover:scale-105 transition-all duration-300",
  flip: "transform-style-preserve-3d",
  zoom: "hover:scale-110 hover:z-10 transition-all duration-300",
  glitch: "hover:animate-glitch",
  morph: "hover:rounded-3xl hover:scale-105 transition-all duration-500",
  parallax: "transform-gpu transition-transform duration-300"
};
var animationClasses = {
  float: "[&>*]:animate-float",
  bounce: "[&>*]:animate-bounce",
  pulse: "[&>*]:animate-pulse",
  wave: "[&>*]:animate-wave",
  orbit: "[&>*]:animate-orbit",
  none: ""
};
var cardSizes = {
  sm: "w-64 h-64",
  md: "w-80 h-80",
  lg: "w-96 h-96",
  xl: "w-[28rem] h-[28rem]"
};
var gapClasses = {
  none: "gap-0",
  tight: "gap-2",
  normal: "gap-4 lg:gap-6",
  relaxed: "gap-6 lg:gap-8",
  loose: "gap-8 lg:gap-12"
};
var shadowClasses = {
  light: "shadow-md hover:shadow-lg",
  medium: "shadow-lg hover:shadow-xl",
  heavy: "shadow-xl hover:shadow-2xl"
};
var floatingCardsVariants = {
  layout: layoutVariants3,
  style: styleVariants3,
  hover: hoverEffects,
  animation: animationClasses
};

// content/floating-cards/template.ts
function generateBackground(card, style) {
  if (card.background) {
    if (card.background.type === "gradient") {
      return `background: ${card.background.value};`;
    } else if (card.background.type === "image") {
      return `background-image: url('${card.background.value}'); background-size: cover; background-position: center;`;
    } else {
      return `background-color: ${card.background.value};`;
    }
  }
  const defaultGradients = {
    modern: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    glassmorphic: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
    neumorphic: "#e0e5ec",
    brutalist: "#ffeb3b",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    neon: "linear-gradient(135deg, #00ffff 0%, #ff00ff 100%)",
    minimal: "#ffffff",
    holographic: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
  };
  return `background: ${defaultGradients[style] || defaultGradients.modern};`;
}
function generateIcon(icon, color) {
  if (!icon) return "";
  const iconMap = {
    "star": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>',
    "heart": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>',
    "lightning": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>',
    "rocket": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z"/>'
  };
  const iconContent = icon.startsWith("<") ? icon : iconMap[icon] || iconMap["star"];
  const colorClass = color || "text-white";
  return `
    <div class="mb-4">
      <svg class="w-12 h-12 ${colorClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        ${iconContent}
      </svg>
    </div>
  `;
}
function generateBadge(badge) {
  if (!badge) return "";
  const variants = {
    "default": "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
    "primary": "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
    "success": "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
    "warning": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
    "danger": "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
  };
  return `
    <span class="absolute top-4 right-4 px-3 py-1 text-xs font-semibold rounded-full 
      ${variants[badge.variant || "default"]}">
      ${badge.text}
    </span>
  `;
}
function generateCard(card, props2, index) {
  const style = props2.style || "modern";
  const hoverEffect = props2.hoverEffect || "tilt";
  const cardSize = props2.cardSize || "md";
  const variant = props2.variant || "standard";
  const styleConfig = styleVariants3[style];
  const hoverClass = hoverEffects[hoverEffect];
  const sizeClass = cardSizes[cardSize];
  const layoutConfig = layoutVariants3[variant];
  const delay = card.delay || index * 0.1;
  const depth = card.depth || 0;
  const positionStyles = variant === "scattered" ? `
    transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) 
      rotate(${Math.random() * 10 - 5}deg);
  ` : variant === "stacked" ? `
    transform: translateZ(${depth * 50}px);
  ` : "";
  const wrapperTag = card.href ? "a" : "div";
  const wrapperAttrs = card.href ? `href="${card.href}"` : "";
  const isFlipCard = hoverEffect === "flip";
  return `
    <${wrapperTag} ${wrapperAttrs}
      class="${layoutConfig.card} ${styleConfig.card} ${sizeClass} ${hoverClass} 
        ${props2.shadows ? shadowClasses[props2.shadowIntensity || "medium"] : ""} 
        ${card.featured ? "ring-2 ring-blue-500" : ""} 
        ${card.className || ""}"
      style="animation-delay: ${delay}s; ${positionStyles} ${generateBackground(card, style)}"
      data-floating-card="${card.id}"
      data-index="${index}"
      data-tilt="${hoverEffect === "tilt" ? "true" : "false"}"
      ${props2.onCardClick ? `onclick="${props2.onCardClick}('${card.id}')"` : ""}
      ${props2.onCardHover ? `onmouseenter="${props2.onCardHover}('${card.id}')"` : ""}>
      
      ${isFlipCard ? `
        <!-- Flip Card Structure -->
        <div class="card-flipper">
          <div class="card-front ${styleConfig.front}">
      ` : `
        <div class="${layoutConfig.inner}">
      `}
      
        ${generateBadge(card.badge)}
        
        ${card.image && !isFlipCard ? `
          <div class="mb-4 -mx-6 -mt-6">
            <img src="${card.image}" alt="${card.title}" 
              class="w-full h-48 object-cover rounded-t-xl" />
          </div>
        ` : ""}
        
        ${card.icon ? generateIcon(card.icon, card.iconColor) : ""}
        
        <h3 class="text-xl font-bold mb-2 ${styleConfig.title}">
          ${card.title}
        </h3>
        
        ${card.description ? `
          <p class="text-sm mb-4 ${styleConfig.description}">
            ${card.description}
          </p>
        ` : ""}
        
        ${card.tags && card.tags.length > 0 ? `
          <div class="flex flex-wrap gap-2 mb-4">
            ${card.tags.map((tag) => `
              <span class="px-2 py-1 text-xs font-medium ${styleConfig.tag}">
                ${tag}
              </span>
            `).join("")}
          </div>
        ` : ""}
        
        ${card.stats && card.stats.length > 0 ? `
          <div class="grid grid-cols-${Math.min(card.stats.length, 3)} gap-2 mb-4">
            ${card.stats.map((stat) => `
              <div class="text-center">
                <div class="text-lg font-bold ${styleConfig.statValue}">${stat.value}</div>
                <div class="text-xs ${styleConfig.statLabel}">${stat.label}</div>
              </div>
            `).join("")}
          </div>
        ` : ""}
        
        ${card.author ? `
          <div class="flex items-center gap-3 mt-4 pt-4 border-t ${styleConfig.border}">
            ${card.author.avatar ? `
              <img src="${card.author.avatar}" alt="${card.author.name}" 
                class="w-8 h-8 rounded-full object-cover" />
            ` : ""}
            <div>
              <p class="text-sm font-medium ${styleConfig.authorName}">${card.author.name}</p>
              ${card.author.role ? `
                <p class="text-xs ${styleConfig.authorRole}">${card.author.role}</p>
              ` : ""}
            </div>
          </div>
        ` : ""}
        
        ${card.cta && !isFlipCard ? `
          <button class="mt-4 px-4 py-2 text-sm font-medium rounded-lg transition-colors
            ${card.cta.variant === "primary" ? styleConfig.ctaPrimary : card.cta.variant === "outline" ? styleConfig.ctaOutline : styleConfig.ctaSecondary}">
            ${card.cta.text}
          </button>
        ` : ""}
      
      ${isFlipCard ? `
          </div>
          <div class="card-back ${styleConfig.back}">
            ${card.content ? `
              <div class="prose prose-sm">
                ${card.content}
              </div>
            ` : `
              <p class="text-center">
                ${card.description || "Learn more about " + card.title}
              </p>
            `}
            ${card.cta ? `
              <button class="mt-4 px-4 py-2 text-sm font-medium rounded-lg
                ${styleConfig.ctaPrimary}">
                ${card.cta.text}
              </button>
            ` : ""}
          </div>
        </div>
      ` : `
        </div>
      `}
      
      ${props2.glow ? `
        <div class="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity
          blur-xl bg-gradient-to-r ${props2.glowColor || "from-blue-400 to-purple-400"}"></div>
      ` : ""}
    </${wrapperTag}>
  `;
}
function generateParticles(props2) {
  if (!props2.particles?.enabled) return "";
  const particleCount = props2.particles.density === "high" ? 50 : props2.particles.density === "medium" ? 30 : 15;
  const particleType = props2.particles.type || "stars";
  const particleColor = props2.particles.color || "rgba(255, 255, 255, 0.5)";
  return `
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      ${Array.from({ length: particleCount }, (_, i) => `
        <div class="particle particle-${particleType}" 
          style="
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
            animation-duration: ${10 + Math.random() * 20}s;
            width: ${particleType === "stars" ? "2px" : "4px"};
            height: ${particleType === "stars" ? "2px" : "4px"};
            background: ${particleColor};
            ${particleType === "stars" ? "border-radius: 50%;" : ""}
          ">
        </div>
      `).join("")}
    </div>
  `;
}
function generateScript2(props2) {
  if (!props2.mouseTracking && props2.hoverEffect !== "tilt") return "";
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-floating-cards]');
        const cards = container.querySelectorAll('[data-floating-card]');
        
        ${props2.hoverEffect === "tilt" ? `
          // 3D Tilt Effect
          cards.forEach(card => {
            if (card.dataset.tilt !== 'true') return;
            
            card.addEventListener('mousemove', (e) => {
              const rect = card.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              
              const centerX = rect.width / 2;
              const centerY = rect.height / 2;
              
              const rotateX = (y - centerY) / 10;
              const rotateY = (centerX - x) / 10;
              
              card.style.transform = \`perspective(1000px) rotateX(\${rotateX}deg) rotateY(\${rotateY}deg) scale(1.05)\`;
            });
            
            card.addEventListener('mouseleave', () => {
              card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            });
          });
        ` : ""}
        
        ${props2.mouseTracking ? `
          // Mouse tracking for parallax
          container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            
            cards.forEach((card, index) => {
              const depth = parseFloat(card.dataset.index) || 0;
              const moveX = (x - 0.5) * depth * 20;
              const moveY = (y - 0.5) * depth * 20;
              
              card.style.transform = \`translate(\${moveX}px, \${moveY}px)\`;
            });
          });
        ` : ""}
        
        ${props2.autoRotate ? `
          // Auto-rotate animation
          let rotation = 0;
          const speed = ${props2.rotationSpeed === "fast" ? 2 : props2.rotationSpeed === "slow" ? 0.5 : 1};
          
          function rotate() {
            rotation += speed;
            cards.forEach((card, index) => {
              const angle = (rotation + index * (360 / cards.length)) * Math.PI / 180;
              const x = Math.cos(angle) * 100;
              const z = Math.sin(angle) * 100;
              
              card.style.transform = \`translateX(\${x}px) translateZ(\${z}px)\`;
            });
            
            requestAnimationFrame(rotate);
          }
          
          rotate();
        ` : ""}
        
        ${props2.blurOthers ? `
          // Blur non-hovered cards
          cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
              cards.forEach(otherCard => {
                if (otherCard !== card) {
                  otherCard.style.filter = 'blur(2px)';
                  otherCard.style.opacity = '0.7';
                }
              });
            });
            
            card.addEventListener('mouseleave', () => {
              cards.forEach(otherCard => {
                otherCard.style.filter = '';
                otherCard.style.opacity = '';
              });
            });
          });
        ` : ""}
      })();
    </script>
  `;
}
function floatingCardsTemplate(props2) {
  const variant = props2.variant || "standard";
  const style = props2.style || "modern";
  const animation = props2.animation || "float";
  const padding = props2.padding || "lg";
  const maxWidth = props2.maxWidth || "xl";
  const gap = props2.gap || "normal";
  const columns = props2.columns || 3;
  const layoutConfig = layoutVariants3[variant];
  const styleConfig = styleVariants3[style];
  const animationClass = animationClasses[animation];
  const gapClass = gapClasses[gap];
  const paddingClasses = {
    "none": "",
    "sm": "py-8 px-4",
    "md": "py-12 px-6",
    "lg": "py-16 px-8",
    "xl": "py-20 px-12"
  };
  const maxWidthClasses4 = {
    "md": "max-w-3xl",
    "lg": "max-w-5xl",
    "xl": "max-w-7xl",
    "2xl": "max-w-[1536px]",
    "full": "max-w-full"
  };
  const gridColumns2 = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
    6: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
  };
  const backgroundStyles = props2.background ? {
    "color": `background-color: ${props2.background.value}`,
    "gradient": `background: ${props2.background.value}`,
    "pattern": `background-image: url('${props2.background.value}')`,
    "animated": `background: ${props2.background.value}; animation: gradient-shift 10s ease infinite;`
  }[props2.background.type] : "";
  let displayCards = props2.cards;
  if (props2.filters?.enabled && props2.filters.activeCategory) {
    displayCards = props2.cards.filter(
      (card) => card.tags?.includes(props2.filters.activeCategory)
    );
  }
  return `
    <section id="${props2.sectionId || "floating-cards"}" 
      class="${paddingClasses[padding]} ${styleConfig.container} ${props2.containerClassName || ""} 
        ${props2.perspective ? "perspective-1000" : ""}"
      style="${backgroundStyles}"
      data-floating-cards>
      
      ${generateParticles(props2)}
      
      <div class="${maxWidthClasses4[maxWidth]} mx-auto relative">
        ${props2.title || props2.subtitle || props2.description ? `
          <div class="text-center mb-12 lg:mb-16">
            ${props2.subtitle ? `
              <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                ${props2.subtitle}
              </p>
            ` : ""}
            ${props2.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 ${styleConfig.heading}">
                ${props2.title}
              </h2>
            ` : ""}
            ${props2.description ? `
              <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                ${props2.description}
              </p>
            ` : ""}
          </div>
        ` : ""}
        
        ${props2.filters?.enabled ? `
          <div class="flex flex-wrap items-center justify-center gap-2 mb-8">
            <button 
              class="px-4 py-2 text-sm font-medium rounded-full transition-colors
                ${!props2.filters.activeCategory ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"}"
              data-filter="all">
              All
            </button>
            ${props2.filters.categories.map((cat) => `
              <button 
                class="px-4 py-2 text-sm font-medium rounded-full transition-colors
                  ${props2.filters?.activeCategory === cat ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"}"
                data-filter="${cat}">
                ${cat}
              </button>
            `).join("")}
          </div>
        ` : ""}
        
        <div class="${layoutConfig.container} ${variant === "grid" ? `grid ${gridColumns2[columns]} ${gapClass}` : ""} 
          ${animationClass} ${props2.gridClassName || ""}">
          ${displayCards.map((card, index) => generateCard(card, props2, index)).join("")}
        </div>
      </div>
    </section>
    
    ${generateScript2(props2)}
    
    <style>
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-20px); }
      }
      
      @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
      
      @keyframes wave {
        0% { transform: translateX(0) translateY(0); }
        25% { transform: translateX(10px) translateY(-10px); }
        50% { transform: translateX(0) translateY(0); }
        75% { transform: translateX(-10px) translateY(-10px); }
        100% { transform: translateX(0) translateY(0); }
      }
      
      @keyframes orbit {
        from { transform: rotate(0deg) translateX(100px) rotate(0deg); }
        to { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
      }
      
      @keyframes gradient-shift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }
      
      .perspective-1000 {
        perspective: 1000px;
      }
      
      .card-flipper {
        transition: transform 0.6s;
        transform-style: preserve-3d;
        position: relative;
        height: 100%;
      }
      
      .group:hover .card-flipper {
        transform: rotateY(180deg);
      }
      
      .card-front, .card-back {
        -webkit-backface-visibility: hidden;
        backface-visibility: hidden;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
      }
      
      .card-back {
        transform: rotateY(180deg);
      }
      
      .particle {
        position: absolute;
        animation: particle-float 20s infinite linear;
      }
      
      @keyframes particle-float {
        from { transform: translateY(100vh) rotate(0deg); }
        to { transform: translateY(-100vh) rotate(360deg); }
      }
    </style>
  `;
}

// content/floating-cards/index.ts
var floatingCardsComponent = {
  // Basic Information
  id: "nx-content-floating-cards",
  label: "Floating Cards",
  category: "content",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="4" width="10" height="10" rx="2"/>
    <rect x="10" y="10" width="10" height="10" rx="2"/>
    <path d="M8 8h2v2H8z"/>
    <path d="M14 14h2v2h-2z"/>
  </svg>`,
  description: "Interactive 3D cards with hover effects, animations, and dynamic layouts",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A sophisticated floating cards component featuring 3D hover effects, parallax animations, and multiple layout patterns. Includes tilt effects, card flipping, glow effects, particle backgrounds, mouse tracking, and auto-rotation. Perfect for portfolios, team showcases, product features, and interactive galleries. Supports 8 layout variants and 8 visual styles with extensive customization.",
    keywords: [
      // Primary keywords
      "floating",
      "cards",
      "3d",
      "hover",
      "tilt",
      "parallax",
      // Feature keywords
      "interactive",
      "animated",
      "flip",
      "rotate",
      "zoom",
      "glitch",
      "morph",
      "glow",
      "particles",
      "mouse-tracking",
      "touch-gestures",
      // Layout keywords
      "grid",
      "masonry",
      "stacked",
      "scattered",
      "carousel",
      "helix",
      "wave",
      "standard",
      "floating-layout",
      "card-deck",
      // Style keywords
      "modern",
      "glassmorphic",
      "neumorphic",
      "brutalist",
      "gradient",
      "neon",
      "minimal",
      "holographic",
      "3d-cards",
      "depth",
      // Use case keywords
      "portfolio",
      "team",
      "products",
      "features",
      "gallery",
      "showcase",
      "projects",
      "testimonials",
      "pricing",
      "services"
    ],
    useCases: [
      "portfolio",
      "team",
      "products",
      "features",
      "gallery",
      "showcase",
      "projects",
      "cards",
      "interactive-display",
      "product-showcase",
      "team-members",
      "service-cards"
    ],
    styles: [
      "modern",
      "glassmorphic",
      "neumorphic",
      "brutalist",
      "gradient",
      "neon",
      "minimal",
      "holographic"
    ],
    variants: [
      "standard",
      "stacked",
      "scattered",
      "grid",
      "masonry",
      "carousel",
      "helix",
      "wave"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [
      "nx-content-bento-grid",
      "nx-sections-team"
    ],
    intents: [
      "Add floating cards",
      "Create 3D cards",
      "Add hover effects",
      "Create interactive cards",
      "Add card gallery",
      "Create portfolio cards",
      "Add team cards",
      "Create product cards",
      "Add animated cards",
      "Create card showcase",
      "Add parallax cards",
      "Create tilt cards"
    ],
    industries: [
      "portfolio",
      "agency",
      "startup",
      "technology",
      "creative",
      "e-commerce",
      "saas",
      "corporate",
      "education",
      "entertainment"
    ]
  },
  // Template & Rendering
  template: floatingCardsTemplate,
  // Default Props
  defaultProps: {
    cards: [
      {
        id: "card-1",
        title: "Innovation Lab",
        description: "Exploring cutting-edge technologies and breakthrough solutions",
        icon: "rocket",
        tags: ["Research", "AI", "Future"],
        stats: [
          { label: "Projects", value: "42" },
          { label: "Team", value: "15" }
        ],
        featured: true,
        href: "#"
      },
      {
        id: "card-2",
        title: "Creative Studio",
        description: "Transforming ideas into stunning visual experiences",
        icon: "star",
        tags: ["Design", "Art", "UX"],
        stats: [
          { label: "Designs", value: "120" },
          { label: "Awards", value: "8" }
        ],
        href: "#"
      },
      {
        id: "card-3",
        title: "Development Hub",
        description: "Building scalable solutions with modern technologies",
        icon: "lightning",
        tags: ["Code", "DevOps", "Cloud"],
        stats: [
          { label: "Apps", value: "35" },
          { label: "Users", value: "50K" }
        ],
        href: "#"
      }
    ],
    variant: "grid",
    style: "modern",
    hoverEffect: "tilt",
    animation: "float",
    perspective: true,
    mouseTracking: false,
    shadows: true,
    shadowIntensity: "medium",
    glow: false,
    blurOthers: false,
    columns: 3,
    gap: "normal",
    cardSize: "md",
    padding: "lg",
    maxWidth: "xl",
    animated: true,
    title: "Our Services",
    description: "Discover what we can do for you"
  },
  // Variants Configuration
  variants: floatingCardsVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: true,
    animations: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss", "javascript"],
  responsive: true,
  requiredProps: ["cards"],
  // Preview Configuration
  preview: {
    demoProps: {
      cards: [
        {
          id: "demo-1",
          title: "Cloud Architecture",
          description: "Scalable infrastructure solutions for modern applications",
          icon: "lightning",
          iconColor: "text-blue-500",
          background: {
            type: "gradient",
            value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          },
          tags: ["AWS", "Azure", "DevOps"],
          stats: [
            { label: "Uptime", value: "99.9%" },
            { label: "Servers", value: "200+" },
            { label: "Regions", value: "12" }
          ],
          badge: {
            text: "Popular",
            variant: "primary"
          },
          author: {
            name: "Tech Team",
            avatar: "https://i.pravatar.cc/150?u=tech",
            role: "Infrastructure"
          },
          cta: {
            text: "Learn More",
            href: "#",
            variant: "primary"
          },
          featured: true
        },
        {
          id: "demo-2",
          title: "AI Solutions",
          description: "Intelligent automation powered by machine learning",
          icon: "star",
          iconColor: "text-purple-500",
          background: {
            type: "gradient",
            value: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
          },
          tags: ["ML", "NLP", "Vision"],
          stats: [
            { label: "Models", value: "50+" },
            { label: "Accuracy", value: "98%" },
            { label: "Speed", value: "10ms" }
          ],
          badge: {
            text: "New",
            variant: "success"
          },
          author: {
            name: "AI Lab",
            avatar: "https://i.pravatar.cc/150?u=ai",
            role: "Research"
          },
          cta: {
            text: "Explore",
            href: "#",
            variant: "outline"
          }
        },
        {
          id: "demo-3",
          title: "Mobile Development",
          description: "Native and cross-platform mobile applications",
          icon: "heart",
          iconColor: "text-red-500",
          background: {
            type: "gradient",
            value: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
          },
          tags: ["iOS", "Android", "Flutter"],
          stats: [
            { label: "Apps", value: "120" },
            { label: "Downloads", value: "5M+" },
            { label: "Rating", value: "4.8\u2605" }
          ],
          author: {
            name: "Mobile Team",
            avatar: "https://i.pravatar.cc/150?u=mobile",
            role: "Development"
          },
          cta: {
            text: "View Apps",
            href: "#",
            variant: "secondary"
          }
        },
        {
          id: "demo-4",
          title: "Security Suite",
          description: "Enterprise-grade security and compliance solutions",
          icon: "rocket",
          iconColor: "text-green-500",
          background: {
            type: "gradient",
            value: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
          },
          tags: ["Security", "Compliance", "Audit"],
          stats: [
            { label: "Threats", value: "0" },
            { label: "Scans", value: "24/7" },
            { label: "Certified", value: "ISO" }
          ],
          badge: {
            text: "Enterprise",
            variant: "warning"
          },
          author: {
            name: "Security Team",
            avatar: "https://i.pravatar.cc/150?u=security",
            role: "Protection"
          },
          cta: {
            text: "Get Protected",
            href: "#",
            variant: "primary"
          }
        },
        {
          id: "demo-5",
          title: "Data Analytics",
          description: "Transform raw data into actionable insights",
          icon: "chart",
          background: {
            type: "gradient",
            value: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)"
          },
          tags: ["BI", "Analytics", "Insights"],
          stats: [
            { label: "Reports", value: "500+" },
            { label: "Data", value: "10TB" }
          ],
          author: {
            name: "Data Team",
            avatar: "https://i.pravatar.cc/150?u=data",
            role: "Analytics"
          }
        },
        {
          id: "demo-6",
          title: "UX Design",
          description: "User-centered design for exceptional experiences",
          icon: "heart",
          iconColor: "text-pink-500",
          background: {
            type: "gradient",
            value: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)"
          },
          tags: ["Design", "Research", "Testing"],
          stats: [
            { label: "Projects", value: "200+" },
            { label: "Users", value: "1M+" }
          ],
          badge: {
            text: "Award Winner",
            variant: "primary"
          },
          author: {
            name: "Design Team",
            avatar: "https://i.pravatar.cc/150?u=design",
            role: "Creative"
          },
          cta: {
            text: "See Portfolio",
            href: "#",
            variant: "primary"
          },
          featured: true
        }
      ],
      variant: "grid",
      style: "glassmorphic",
      hoverEffect: "tilt",
      animation: "float",
      perspective: true,
      mouseTracking: true,
      shadows: true,
      shadowIntensity: "heavy",
      glow: true,
      glowColor: "from-purple-400 to-pink-400",
      blurOthers: true,
      columns: 3,
      gap: "relaxed",
      cardSize: "lg",
      padding: "xl",
      maxWidth: "2xl",
      title: "Explore Our Solutions",
      subtitle: "Innovation at Every Level",
      description: "Discover our comprehensive suite of services designed to transform your business",
      filters: {
        enabled: true,
        categories: ["Development", "Design", "Infrastructure", "Analytics"],
        activeCategory: void 0
      },
      particles: {
        enabled: true,
        type: "stars",
        color: "rgba(147, 51, 234, 0.3)",
        density: "medium"
      },
      background: {
        type: "gradient",
        value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }
    },
    containerClasses: "",
    description: "Interactive 3D cards with hover effects, animations, and particle backgrounds"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["floating", "cards", "3d", "hover", "tilt", "parallax", "interactive", "animated", "gallery"]
};
var floating_cards_default = floatingCardsComponent;

// content/interactive-faq/variants.ts
var layoutVariants4 = {
  single: {
    container: "max-w-3xl mx-auto",
    item: "mb-4",
    question: "w-full text-left",
    answer: "mt-4",
    icon: "ml-auto",
    category: "hidden"
  },
  "two-column": {
    container: "grid grid-cols-1 lg:grid-cols-2 gap-6",
    item: "mb-4",
    question: "w-full text-left",
    answer: "mt-4",
    icon: "ml-auto",
    category: "hidden"
  },
  grid: {
    container: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6",
    item: "",
    question: "w-full text-left",
    answer: "mt-4",
    icon: "ml-auto",
    category: "mb-2"
  },
  sidebar: {
    container: "grid grid-cols-1 lg:grid-cols-4 gap-8",
    item: "mb-4",
    question: "w-full text-left",
    answer: "mt-4",
    icon: "ml-auto",
    category: "lg:col-span-1"
  },
  tabbed: {
    container: "",
    item: "mb-4",
    question: "w-full text-left",
    answer: "mt-4",
    icon: "ml-auto",
    category: "border-b"
  },
  minimal: {
    container: "max-w-2xl mx-auto",
    item: "py-4 border-b",
    question: "w-full text-left",
    answer: "mt-3",
    icon: "ml-auto",
    category: "hidden"
  },
  cards: {
    container: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6",
    item: "bg-white dark:bg-gray-800 rounded-lg shadow-md p-6",
    question: "w-full text-left",
    answer: "mt-4",
    icon: "ml-auto",
    category: "mb-3"
  },
  timeline: {
    container: "relative",
    item: "pl-8 pb-8 relative before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-gray-300 dark:before:bg-gray-700",
    question: "w-full text-left",
    answer: "mt-4",
    icon: "absolute left-0 top-0 w-2 h-2 bg-blue-600 rounded-full -translate-x-1/2",
    category: "mb-2"
  }
};
var styleVariants4 = {
  modern: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    item: "bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow",
    question: "flex items-center justify-between p-5 font-medium text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors rounded-lg",
    answer: "px-5 pb-5 text-gray-600 dark:text-gray-400",
    icon: "text-gray-500 dark:text-gray-400 transition-transform",
    iconExpanded: "rotate-180",
    category: "text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400",
    badge: "px-2 py-1 text-xs font-semibold rounded-full",
    divider: "border-gray-200 dark:border-gray-700",
    search: "bg-gray-100 dark:bg-gray-800 rounded-lg px-4 py-3 text-gray-900 dark:text-white placeholder-gray-500"
  },
  minimal: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    item: "",
    question: "flex items-center justify-between py-4 font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
    answer: "pb-4 text-gray-600 dark:text-gray-400",
    icon: "text-gray-400 transition-transform",
    iconExpanded: "rotate-45",
    category: "text-xs text-gray-500 dark:text-gray-500",
    badge: "text-xs text-gray-500",
    divider: "border-gray-200 dark:border-gray-800",
    search: "border-b border-gray-200 dark:border-gray-800 py-3 text-gray-900 dark:text-white placeholder-gray-500 focus:border-blue-500"
  },
  bordered: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    item: "border-2 border-gray-200 dark:border-gray-700 rounded-lg mb-4",
    question: "flex items-center justify-between p-5 font-medium text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors",
    answer: "px-5 pb-5 text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-5",
    icon: "text-gray-500 dark:text-gray-400 transition-transform",
    iconExpanded: "rotate-180",
    category: "text-sm font-medium text-gray-500 dark:text-gray-400",
    badge: "px-2 py-1 text-xs font-semibold border rounded",
    divider: "",
    search: "border-2 border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:border-blue-500"
  },
  shadowed: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    item: "bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all mb-6",
    question: "flex items-center justify-between p-6 font-semibold text-gray-900 dark:text-white",
    answer: "px-6 pb-6 text-gray-600 dark:text-gray-400",
    icon: "text-gray-500 dark:text-gray-400 transition-transform",
    iconExpanded: "rotate-180",
    category: "text-sm font-semibold text-blue-600 dark:text-blue-400",
    badge: "px-3 py-1 text-xs font-bold rounded-full shadow-sm",
    divider: "",
    search: "bg-white dark:bg-gray-800 rounded-xl shadow-lg px-5 py-4 text-gray-900 dark:text-white"
  },
  gradient: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    item: "bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-lg mb-4",
    question: "flex items-center justify-between p-5 font-semibold text-gray-900 dark:text-white",
    answer: "px-5 pb-5 text-gray-700 dark:text-gray-300",
    icon: "text-purple-600 dark:text-purple-400 transition-transform",
    iconExpanded: "rotate-180",
    category: "text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
    badge: "px-2 py-1 text-xs font-semibold bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-full",
    divider: "",
    search: "bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-lg px-4 py-3"
  },
  glassmorphic: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    item: "backdrop-blur-xl bg-white/30 dark:bg-white/10 rounded-xl border border-white/20 dark:border-white/10 mb-4",
    question: "flex items-center justify-between p-5 font-medium text-gray-900 dark:text-white",
    answer: "px-5 pb-5 text-gray-700 dark:text-gray-300",
    icon: "text-gray-600 dark:text-gray-400 transition-transform",
    iconExpanded: "rotate-180",
    category: "text-sm font-semibold text-gray-700 dark:text-gray-300",
    badge: "px-2 py-1 text-xs font-semibold bg-white/30 backdrop-blur-sm rounded-full",
    divider: "",
    search: "backdrop-blur-xl bg-white/30 dark:bg-white/10 rounded-xl border border-white/20 px-4 py-3"
  },
  neon: {
    container: "bg-black",
    heading: "text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text",
    item: "bg-gray-900 border border-cyan-400/30 rounded-lg mb-4 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all",
    question: "flex items-center justify-between p-5 font-bold text-cyan-400",
    answer: "px-5 pb-5 text-gray-400",
    icon: "text-cyan-400 transition-transform",
    iconExpanded: "rotate-180",
    category: "text-xs font-bold text-purple-400 uppercase tracking-wider",
    badge: "px-2 py-1 text-xs font-bold text-cyan-400 border border-cyan-400/50 rounded",
    divider: "",
    search: "bg-gray-900 border border-cyan-400/30 rounded-lg px-4 py-3 text-cyan-400 placeholder-gray-600"
  },
  brutalist: {
    container: "",
    heading: "text-black dark:text-white font-black uppercase",
    item: "bg-yellow-400 border-4 border-black dark:border-white mb-4",
    question: "flex items-center justify-between p-5 font-black uppercase text-black dark:text-white",
    answer: "px-5 pb-5 text-black dark:text-white font-medium",
    icon: "text-black dark:text-white transition-transform",
    iconExpanded: "rotate-90",
    category: "text-sm font-black uppercase text-black dark:text-white",
    badge: "px-3 py-1 text-xs font-black uppercase bg-black text-yellow-400 dark:bg-white dark:text-black",
    divider: "",
    search: "bg-yellow-400 border-4 border-black dark:border-white px-4 py-3 text-black dark:text-white font-bold placeholder-black/50"
  }
};
var animationConfigs = {
  slide: "transition-all duration-300 ease-in-out",
  fade: "transition-opacity duration-200 ease-in-out",
  collapse: "transition-[height,opacity] duration-300 ease-in-out",
  none: ""
};
var expandIcons = {
  plus: {
    collapsed: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
    </svg>`,
    expanded: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 12H6"/>
    </svg>`
  },
  chevron: {
    collapsed: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
    </svg>`,
    expanded: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
    </svg>`
  },
  arrow: {
    collapsed: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
    </svg>`,
    expanded: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
    </svg>`
  },
  caret: {
    collapsed: `<span class="text-lg">\u25B6</span>`,
    expanded: `<span class="text-lg">\u25BC</span>`
  }
};
var gapClasses2 = {
  none: "",
  tight: "space-y-2",
  normal: "space-y-4",
  relaxed: "space-y-6",
  loose: "space-y-8"
};
var paddingPresets2 = {
  none: "",
  sm: "py-8 px-4",
  md: "py-12 px-6",
  lg: "py-16 px-8",
  xl: "py-20 px-12"
};
var maxWidthClasses2 = {
  sm: "max-w-2xl",
  md: "max-w-3xl",
  lg: "max-w-5xl",
  xl: "max-w-7xl",
  "2xl": "max-w-[1536px]",
  full: "max-w-full"
};
var badgeVariants = {
  default: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
  primary: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  success: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  warning: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  danger: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  new: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  popular: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300"
};
var interactiveFAQVariants = {
  layout: layoutVariants4,
  style: styleVariants4,
  animation: animationConfigs
};

// content/interactive-faq/template.ts
function generateExpandIcon(type, position) {
  const icons = expandIcons[type] || expandIcons.chevron;
  return `
    <span class="expand-icon transition-transform duration-200" data-icon-collapsed>
      ${icons.collapsed}
    </span>
    <span class="expand-icon transition-transform duration-200 hidden" data-icon-expanded>
      ${icons.expanded}
    </span>
  `;
}
function generateBadge2(badge) {
  if (!badge) return "";
  const variant = badgeVariants[badge.variant || "default"];
  return `
    <span class="ml-2 px-2 py-1 text-xs font-semibold rounded-full ${variant}">
      ${badge.text}
    </span>
  `;
}
function generateRelatedLinks(links) {
  if (!links || links.length === 0) return "";
  return `
    <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">Related links:</p>
      <div class="flex flex-wrap gap-2">
        ${links.map((link) => `
          <a href="${link.url}" 
            class="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline"
            ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ""}>
            ${link.text}
            ${link.external ? `
              <svg class="inline-block w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            ` : ""}
          </a>
        `).join("")}
      </div>
    </div>
  `;
}
function generateVoting(item, enabled) {
  if (!enabled) return "";
  return `
    <div class="flex items-center gap-2 mt-4">
      <span class="text-sm text-gray-500 dark:text-gray-400">Was this helpful?</span>
      <button class="p-1 text-gray-400 hover:text-green-600 transition-colors" 
        data-vote="up" data-item="${item.id}">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/>
        </svg>
      </button>
      <button class="p-1 text-gray-400 hover:text-red-600 transition-colors"
        data-vote="down" data-item="${item.id}">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5"/>
        </svg>
      </button>
      ${item.votes !== void 0 ? `
        <span class="text-sm text-gray-500 dark:text-gray-400 ml-2">
          (${item.votes} votes)
        </span>
      ` : ""}
    </div>
  `;
}
function generateFAQItem(item, props2, index) {
  const layout = props2.layout || "single";
  const style = props2.style || "modern";
  const animation = props2.animation || "slide";
  const iconPosition = props2.iconPosition || "right";
  const expandIcon = props2.expandIcon || "chevron";
  const layoutConfig = layoutVariants4[layout];
  const styleConfig = styleVariants4[style];
  const animationClass = animationConfigs[animation];
  return `
    <div class="${layoutConfig.item} ${styleConfig.item} ${item.className || ""}"
      data-faq-item="${item.id}"
      data-category="${item.category || ""}"
      ${item.featured ? 'data-featured="true"' : ""}>
      
      ${item.category && props2.showCategories ? `
        <div class="${styleConfig.category} ${layoutConfig.category}">
          ${item.category}
        </div>
      ` : ""}
      
      <button class="${layoutConfig.question} ${styleConfig.question}"
        data-faq-question="${item.id}"
        aria-expanded="${item.defaultOpen ? "true" : "false"}"
        aria-controls="answer-${item.id}">
        
        <div class="flex items-start gap-3 flex-1">
          ${props2.showNumbers ? `
            <span class="font-bold text-gray-400">
              ${String(index + 1).padStart(2, "0")}.
            </span>
          ` : ""}
          
          ${item.icon && iconPosition === "left" ? `
            <span class="text-gray-500 dark:text-gray-400">
              ${item.icon}
            </span>
          ` : ""}
          
          <span class="${props2.questionClassName || ""}">
            ${item.question}
            ${generateBadge2(item.badge)}
          </span>
        </div>
        
        ${iconPosition !== "none" ? `
          <div class="${styleConfig.icon} ${iconPosition === "left" ? "order-first mr-3" : "ml-3"}">
            ${generateExpandIcon(expandIcon)}
          </div>
        ` : ""}
      </button>
      
      <div id="answer-${item.id}"
        class="${animationClass} overflow-hidden"
        data-faq-answer="${item.id}"
        ${item.defaultOpen ? "" : 'style="height: 0; opacity: 0;"'}>
        
        <div class="${layoutConfig.answer} ${styleConfig.answer} ${props2.answerClassName || ""}">
          <div class="prose prose-sm max-w-none">
            ${item.answer}
          </div>
          
          ${props2.showRelatedLinks ? generateRelatedLinks(item.links) : ""}
          
          ${generateVoting(item, props2.votingEnabled || false)}
          
          ${props2.copyEnabled || props2.shareEnabled ? `
            <div class="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              ${props2.copyEnabled ? `
                <button class="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 
                  flex items-center gap-1 transition-colors"
                  data-copy-answer="${item.id}">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                  </svg>
                  Copy
                </button>
              ` : ""}
              
              ${props2.shareEnabled ? `
                <button class="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 
                  flex items-center gap-1 transition-colors"
                  data-share-faq="${item.id}">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9.032 4.026a3 3 0 10-4.056-4.056m4.056 4.056a3 3 0 00-4.056-4.056M6 12a3 3 0 110-6 3 3 0 010 6z"/>
                  </svg>
                  Share
                </button>
              ` : ""}
            </div>
          ` : ""}
        </div>
      </div>
    </div>
  `;
}
function generateCategories(categories, props2) {
  if (!categories || categories.length === 0) return "";
  const style = styleVariants4[props2.style || "modern"];
  if (props2.layout === "tabbed") {
    return `
      <div class="flex flex-wrap gap-2 mb-6 pb-4 border-b ${style.divider}">
        <button class="px-4 py-2 rounded-lg font-medium transition-colors
          ${!props2.activeCategory ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"}"
          data-category-filter="all">
          All ${props2.showItemCount ? `(${props2.items.length})` : ""}
        </button>
        ${categories.map((cat) => `
          <button class="px-4 py-2 rounded-lg font-medium transition-colors
            ${props2.activeCategory === cat.id ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"}"
            data-category-filter="${cat.id}">
            ${cat.icon ? cat.icon : ""}
            ${cat.name}
            ${props2.showItemCount && cat.count ? `(${cat.count})` : ""}
          </button>
        `).join("")}
      </div>
    `;
  }
  if (props2.layout === "sidebar") {
    return `
      <div class="lg:col-span-1">
        <div class="${props2.stickyHeader ? "sticky top-20" : ""}">
          <h3 class="font-semibold text-gray-900 dark:text-white mb-4">Categories</h3>
          <nav class="space-y-2">
            <a href="#" class="block px-3 py-2 rounded-lg transition-colors
              ${!props2.activeCategory ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}"
              data-category-filter="all">
              All FAQs ${props2.showItemCount ? `(${props2.items.length})` : ""}
            </a>
            ${categories.map((cat) => `
              <a href="#" class="block px-3 py-2 rounded-lg transition-colors
                ${props2.activeCategory === cat.id ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}"
                data-category-filter="${cat.id}">
                <div class="flex items-center justify-between">
                  <span class="flex items-center gap-2">
                    ${cat.icon ? cat.icon : ""}
                    ${cat.name}
                  </span>
                  ${props2.showItemCount && cat.count ? `
                    <span class="text-sm text-gray-500 dark:text-gray-400">${cat.count}</span>
                  ` : ""}
                </div>
                ${cat.description ? `
                  <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">${cat.description}</p>
                ` : ""}
              </a>
            `).join("")}
          </nav>
        </div>
      </div>
    `;
  }
  return "";
}
function generateSearch(props2) {
  if (!props2.searchEnabled) return "";
  const style = styleVariants4[props2.style || "modern"];
  return `
    <div class="mb-8">
      <div class="relative max-w-xl mx-auto">
        ${props2.showSearchIcon !== false ? `
          <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" 
            fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        ` : ""}
        <input type="text" 
          class="w-full ${props2.showSearchIcon !== false ? "pl-10" : ""} pr-4 ${style.search}"
          placeholder="${props2.searchPlaceholder || "Search FAQs..."}"
          data-faq-search>
      </div>
    </div>
  `;
}
function generateScript3(props2) {
  const expandBehavior = props2.expandBehavior || "single";
  const animation = props2.animation || "slide";
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-faq-container]');
        const items = container.querySelectorAll('[data-faq-item]');
        const questions = container.querySelectorAll('[data-faq-question]');
        const searchInput = container.querySelector('[data-faq-search]');
        const categoryFilters = container.querySelectorAll('[data-category-filter]');
        
        // Toggle FAQ item
        function toggleItem(question, forceState = null) {
          const itemId = question.dataset.faqQuestion;
          const answer = container.querySelector(\`[data-faq-answer="\${itemId}"]\`);
          const item = container.querySelector(\`[data-faq-item="\${itemId}"]\`);
          const isExpanded = forceState !== null ? !forceState : question.getAttribute('aria-expanded') === 'true';
          
          if (isExpanded) {
            // Collapse
            question.setAttribute('aria-expanded', 'false');
            ${animation === "slide" ? `
              answer.style.height = answer.scrollHeight + 'px';
              answer.offsetHeight; // Force reflow
              answer.style.height = '0';
              answer.style.opacity = '0';
            ` : animation === "fade" ? `
              answer.style.opacity = '0';
              setTimeout(() => answer.style.height = '0', 200);
            ` : `
              answer.style.height = '0';
              answer.style.opacity = '0';
            `}
            
            // Update icons
            const iconCollapsed = question.querySelector('[data-icon-collapsed]');
            const iconExpanded = question.querySelector('[data-icon-expanded]');
            if (iconCollapsed) iconCollapsed.classList.remove('hidden');
            if (iconExpanded) iconExpanded.classList.add('hidden');
            
            ${props2.onItemCollapse ? `
              if (window.${props2.onItemCollapse}) {
                window.${props2.onItemCollapse}(itemId);
              }
            ` : ""}
          } else {
            // Expand
            ${expandBehavior === "single" ? `
              // Close other items
              questions.forEach(q => {
                if (q !== question) toggleItem(q, true);
              });
            ` : ""}
            
            question.setAttribute('aria-expanded', 'true');
            answer.style.height = 'auto';
            const autoHeight = answer.scrollHeight;
            answer.style.height = '0';
            answer.offsetHeight; // Force reflow
            ${animation === "slide" ? `
              answer.style.height = autoHeight + 'px';
              answer.style.opacity = '1';
              setTimeout(() => answer.style.height = 'auto', 300);
            ` : animation === "fade" ? `
              answer.style.height = 'auto';
              setTimeout(() => answer.style.opacity = '1', 10);
            ` : `
              answer.style.height = 'auto';
              answer.style.opacity = '1';
            `}
            
            // Update icons
            const iconCollapsed = question.querySelector('[data-icon-collapsed]');
            const iconExpanded = question.querySelector('[data-icon-expanded]');
            if (iconCollapsed) iconCollapsed.classList.add('hidden');
            if (iconExpanded) iconExpanded.classList.remove('hidden');
            
            ${props2.smoothScroll ? `
              // Smooth scroll to item
              setTimeout(() => {
                item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              }, 100);
            ` : ""}
            
            ${props2.onItemExpand ? `
              if (window.${props2.onItemExpand}) {
                window.${props2.onItemExpand}(itemId);
              }
            ` : ""}
          }
        }
        
        // Add click handlers
        questions.forEach(question => {
          question.addEventListener('click', () => toggleItem(question));
        });
        
        // Search functionality
        ${props2.searchEnabled ? `
          if (searchInput) {
            searchInput.addEventListener('input', (e) => {
              const query = e.target.value.toLowerCase();
              
              items.forEach(item => {
                const question = item.querySelector('[data-faq-question]').textContent.toLowerCase();
                const answer = item.querySelector('[data-faq-answer]').textContent.toLowerCase();
                
                if (question.includes(query) || answer.includes(query)) {
                  item.style.display = '';
                  // Highlight matching text
                  if (query) {
                    item.classList.add('ring-2', 'ring-blue-500/20');
                  } else {
                    item.classList.remove('ring-2', 'ring-blue-500/20');
                  }
                } else {
                  item.style.display = 'none';
                }
              });
              
              ${props2.onSearch ? `
                if (window.${props2.onSearch}) {
                  window.${props2.onSearch}(query);
                }
              ` : ""}
            });
          }
        ` : ""}
        
        // Category filtering
        ${props2.showCategories ? `
          categoryFilters.forEach(filter => {
            filter.addEventListener('click', (e) => {
              e.preventDefault();
              const category = filter.dataset.categoryFilter;
              
              // Update active state
              categoryFilters.forEach(f => {
                f.classList.remove('bg-blue-600', 'text-white', 'bg-blue-50', 'text-blue-600');
                f.classList.add('bg-gray-100', 'text-gray-700');
              });
              filter.classList.remove('bg-gray-100', 'text-gray-700');
              filter.classList.add('bg-blue-600', 'text-white');
              
              // Filter items
              items.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                  item.style.display = '';
                } else {
                  item.style.display = 'none';
                }
              });
            });
          });
        ` : ""}
        
        // Voting
        ${props2.votingEnabled ? `
          container.querySelectorAll('[data-vote]').forEach(button => {
            button.addEventListener('click', () => {
              const vote = button.dataset.vote;
              const itemId = button.dataset.item;
              
              // Update UI
              button.classList.add(vote === 'up' ? 'text-green-600' : 'text-red-600');
              button.disabled = true;
              
              ${props2.onVote ? `
                if (window.${props2.onVote}) {
                  window.${props2.onVote}(itemId, vote);
                }
              ` : ""}
            });
          });
        ` : ""}
        
        // Copy answer
        ${props2.copyEnabled ? `
          container.querySelectorAll('[data-copy-answer]').forEach(button => {
            button.addEventListener('click', async () => {
              const itemId = button.dataset.copyAnswer;
              const answer = container.querySelector(\`[data-faq-answer="\${itemId}"]\`);
              const text = answer.querySelector('.prose').textContent;
              
              try {
                await navigator.clipboard.writeText(text);
                const originalText = button.innerHTML;
                button.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> Copied!';
                setTimeout(() => button.innerHTML = originalText, 2000);
              } catch (err) {
                console.error('Failed to copy:', err);
              }
            });
          });
        ` : ""}
        
        // Share
        ${props2.shareEnabled ? `
          container.querySelectorAll('[data-share-faq]').forEach(button => {
            button.addEventListener('click', async () => {
              const itemId = button.dataset.shareFaq;
              const item = container.querySelector(\`[data-faq-item="\${itemId}"]\`);
              const question = item.querySelector('[data-faq-question]').textContent;
              const url = window.location.href + '#faq-' + itemId;
              
              if (navigator.share) {
                try {
                  await navigator.share({
                    title: 'FAQ',
                    text: question,
                    url: url
                  });
                } catch (err) {
                  console.log('Share cancelled:', err);
                }
              } else {
                // Fallback: copy link
                await navigator.clipboard.writeText(url);
                const originalText = button.innerHTML;
                button.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg> Link copied!';
                setTimeout(() => button.innerHTML = originalText, 2000);
              }
              
              ${props2.onShare ? `
                if (window.${props2.onShare}) {
                  window.${props2.onShare}(itemId);
                }
              ` : ""}
            });
          });
        ` : ""}
        
        // Open item from URL hash
        const hash = window.location.hash;
        if (hash && hash.startsWith('#faq-')) {
          const itemId = hash.replace('#faq-', '');
          const question = container.querySelector(\`[data-faq-question="\${itemId}"]\`);
          if (question) {
            setTimeout(() => {
              toggleItem(question, false);
              question.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
          }
        }
      })();
    </script>
  `;
}
function interactiveFAQTemplate(props2) {
  const layout = props2.layout || "single";
  const style = props2.style || "modern";
  const padding = props2.padding || "lg";
  const maxWidth = props2.maxWidth || "xl";
  const gap = props2.gap || "normal";
  const layoutConfig = layoutVariants4[layout];
  const styleConfig = styleVariants4[style];
  const paddingClass = paddingPresets2[padding];
  const maxWidthClass = maxWidthClasses2[maxWidth];
  const gapClass = gapClasses2[gap];
  const backgroundStyles = props2.background ? {
    "color": `background-color: ${props2.background.value}`,
    "gradient": `background: ${props2.background.value}`,
    "pattern": `background-image: url('${props2.background.value}')`,
    "image": `background-image: url('${props2.background.value}'); background-size: cover; background-position: center;`
  }[props2.background.type] : "";
  let displayItems = props2.items;
  if (props2.activeCategory && props2.showCategories) {
    displayItems = props2.items.filter((item) => item.category === props2.activeCategory);
  }
  return `
    <section id="${props2.sectionId || "faq"}" 
      class="${paddingClass} ${styleConfig.container} ${props2.containerClassName || ""}"
      style="${backgroundStyles}"
      data-faq-container>
      
      <div class="${maxWidthClass} mx-auto">
        ${props2.title || props2.subtitle || props2.description ? `
          <div class="text-center mb-12">
            ${props2.subtitle ? `
              <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                ${props2.subtitle}
              </p>
            ` : ""}
            ${props2.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 ${styleConfig.heading}">
                ${props2.title}
              </h2>
            ` : ""}
            ${props2.description ? `
              <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                ${props2.description}
              </p>
            ` : ""}
            ${props2.showLastUpdated && props2.lastUpdated ? `
              <p class="text-sm text-gray-500 dark:text-gray-500 mt-2">
                Last updated: ${props2.lastUpdated}
              </p>
            ` : ""}
          </div>
        ` : ""}
        
        ${generateSearch(props2)}
        
        ${layout === "tabbed" ? generateCategories(props2.categories || [], props2) : ""}
        
        <div class="${layoutConfig.container}">
          ${layout === "sidebar" ? generateCategories(props2.categories || [], props2) : ""}
          
          <div class="${layout === "sidebar" ? "lg:col-span-3" : ""} ${gapClass}">
            ${displayItems.map((item, index) => generateFAQItem(item, props2, index)).join("")}
          </div>
        </div>
        
        ${props2.showCTA && props2.cta ? `
          <div class="mt-16 text-center bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 lg:p-12">
            <h3 class="text-2xl font-bold mb-4 ${styleConfig.heading}">
              ${props2.cta.title}
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
              ${props2.cta.description}
            </p>
            <a href="${props2.cta.buttonHref}" 
              class="inline-block px-6 py-3 font-semibold rounded-lg transition-colors
                ${props2.cta.buttonVariant === "primary" ? "bg-blue-600 text-white hover:bg-blue-700" : props2.cta.buttonVariant === "secondary" ? "bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200" : "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"}">
              ${props2.cta.buttonText}
            </a>
          </div>
        ` : ""}
      </div>
    </section>
    
    ${generateScript3(props2)}
    
    <style>
      ${props2.highlightOnHover ? `
        [data-faq-item]:hover {
          background-color: rgba(59, 130, 246, 0.05);
        }
      ` : ""}
      
      .prose a {
        color: #3b82f6;
        text-decoration: underline;
      }
      
      .prose a:hover {
        color: #2563eb;
      }
      
      ${props2.responsive?.mobile ? `
        @media (max-width: 640px) {
          ${props2.responsive.mobile.hideSearch ? "[data-faq-search] { display: none; }" : ""}
        }
      ` : ""}
    </style>
  `;
}

// content/interactive-faq/index.ts
var interactiveFAQComponent = {
  // Basic Information
  id: "nx-content-interactive-faq",
  label: "Interactive FAQ",
  category: "content",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>`,
  description: "Accordion-style frequently asked questions section with search and filtering",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive FAQ component featuring accordion-style expandable items, search functionality, category filtering, voting system, and sharing capabilities. Supports multiple layouts including single column, two-column, grid, sidebar navigation, and tabbed categories. Perfect for help centers, support pages, documentation, and customer service sections.",
    keywords: [
      // Primary keywords
      "faq",
      "accordion",
      "questions",
      "help",
      "support",
      "collapsible",
      // Feature keywords
      "expandable",
      "searchable",
      "filterable",
      "categories",
      "voting",
      "sharing",
      "copy-to-clipboard",
      "frequently-asked-questions",
      "q&a",
      "help-center",
      "support-center",
      "knowledge-base",
      // Layout keywords
      "single-column",
      "two-column",
      "grid",
      "sidebar",
      "tabbed",
      "minimal",
      "cards",
      "timeline",
      "accordion-menu",
      "collapsible-content",
      // Style keywords
      "modern",
      "minimal",
      "bordered",
      "shadowed",
      "gradient",
      "glassmorphic",
      "neon",
      "brutalist",
      "clean-design",
      "professional",
      // Use case keywords
      "customer-support",
      "documentation",
      "help-section",
      "troubleshooting",
      "user-guide",
      "product-questions",
      "service-faq",
      "website-faq"
    ],
    useCases: [
      "faq",
      "questions",
      "support",
      "help",
      "accordion",
      "collapsible",
      "help-center",
      "support-page",
      "documentation",
      "knowledge-base",
      "customer-service",
      "troubleshooting",
      "user-guide"
    ],
    styles: [
      "modern",
      "minimal",
      "bordered",
      "shadowed",
      "gradient",
      "glassmorphic",
      "neon",
      "brutalist"
    ],
    variants: [
      "single",
      "two-column",
      "grid",
      "sidebar",
      "tabbed",
      "minimal",
      "cards",
      "timeline"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [],
    intents: [
      "Add FAQ section",
      "Create help center",
      "Add accordion FAQ",
      "Create support page",
      "Add questions section",
      "Create knowledge base",
      "Add collapsible FAQ",
      "Create Q&A section",
      "Add help documentation",
      "Create troubleshooting guide",
      "Add customer support",
      "Create user guide"
    ],
    industries: [
      "saas",
      "e-commerce",
      "education",
      "healthcare",
      "finance",
      "technology",
      "corporate",
      "startup",
      "agency",
      "nonprofit"
    ]
  },
  // Template & Rendering
  template: interactiveFAQTemplate,
  // Default Props
  defaultProps: {
    items: [
      {
        id: "faq-1",
        question: "What is your refund policy?",
        answer: "We offer a 30-day money-back guarantee for all our products. If you're not satisfied with your purchase, you can request a full refund within 30 days of the purchase date.",
        category: "Billing",
        featured: true,
        badge: {
          text: "Popular",
          variant: "popular"
        }
      },
      {
        id: "faq-2",
        question: "How do I reset my password?",
        answer: `To reset your password, click on the "Forgot Password" link on the login page. Enter your email address, and we'll send you instructions to reset your password.`,
        category: "Account",
        links: [
          { text: "Reset Password", url: "/reset-password", external: false },
          { text: "Contact Support", url: "/support", external: false }
        ]
      },
      {
        id: "faq-3",
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for enterprise customers.",
        category: "Billing"
      },
      {
        id: "faq-4",
        question: "Can I upgrade or downgrade my plan?",
        answer: "Yes, you can upgrade or downgrade your plan at any time from your account settings. Changes will be reflected in your next billing cycle.",
        category: "Billing"
      },
      {
        id: "faq-5",
        question: "How secure is my data?",
        answer: "We take security very seriously. All data is encrypted at rest and in transit using industry-standard encryption protocols. We are SOC 2 Type II certified and comply with GDPR regulations.",
        category: "Security",
        badge: {
          text: "Important",
          variant: "warning"
        }
      }
    ],
    layout: "single",
    style: "modern",
    expandBehavior: "single",
    animation: "slide",
    animationDuration: 300,
    showCategories: false,
    searchEnabled: true,
    searchPlaceholder: "Search for answers...",
    showSearchIcon: true,
    expandIcon: "chevron",
    iconPosition: "right",
    showNumbers: false,
    votingEnabled: false,
    showRelatedLinks: true,
    copyEnabled: false,
    shareEnabled: false,
    gap: "normal",
    padding: "lg",
    maxWidth: "xl",
    highlightOnHover: false,
    showDividers: false
  },
  // Variants Configuration
  variants: interactiveFAQVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: false,
    animations: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss", "javascript"],
  responsive: true,
  requiredProps: ["items"],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "Frequently Asked Questions",
      subtitle: "Help Center",
      description: "Find answers to common questions about our products and services",
      items: [
        {
          id: "demo-1",
          question: "How do I get started with your platform?",
          answer: "Getting started is easy! Simply sign up for a free account, complete the onboarding process, and you'll have access to all our features. We also provide comprehensive documentation and video tutorials to help you get the most out of our platform.",
          category: "Getting Started",
          featured: true,
          badge: {
            text: "Most Asked",
            variant: "primary"
          },
          links: [
            { text: "Quick Start Guide", url: "/docs/quickstart", external: false },
            { text: "Video Tutorials", url: "/tutorials", external: false }
          ],
          votes: 245
        },
        {
          id: "demo-2",
          question: "What integrations do you support?",
          answer: "We support integrations with over 100+ popular tools including Slack, Google Workspace, Microsoft 365, Salesforce, HubSpot, Zapier, and many more. You can also use our API to build custom integrations.",
          category: "Integrations",
          badge: {
            text: "Updated",
            variant: "new"
          },
          votes: 189
        },
        {
          id: "demo-3",
          question: "Is there a free trial available?",
          answer: "Yes! We offer a 14-day free trial with full access to all features. No credit card required. After the trial ends, you can choose the plan that best fits your needs.",
          category: "Billing",
          featured: true,
          votes: 312
        },
        {
          id: "demo-4",
          question: "How do I cancel my subscription?",
          answer: "You can cancel your subscription at any time from your account settings. Your access will continue until the end of your current billing period. We'll also send you a confirmation email with details.",
          category: "Billing",
          links: [
            { text: "Cancellation Policy", url: "/policies/cancellation", external: false }
          ],
          votes: 67
        },
        {
          id: "demo-5",
          question: "What kind of support do you offer?",
          answer: "We offer multiple support channels: 24/7 email support for all plans, live chat support for Pro plans, and dedicated account managers for Enterprise customers. We also have an extensive knowledge base and community forum.",
          category: "Support",
          badge: {
            text: "24/7",
            variant: "success"
          },
          votes: 156
        },
        {
          id: "demo-6",
          question: "Can I export my data?",
          answer: "Absolutely! You own your data and can export it at any time. We support various export formats including CSV, JSON, and PDF. You can export individual records or your entire database.",
          category: "Data Management",
          votes: 98
        },
        {
          id: "demo-7",
          question: "Do you offer custom enterprise solutions?",
          answer: "Yes, we offer custom enterprise solutions tailored to your specific needs. This includes custom features, dedicated infrastructure, SLAs, and priority support. Contact our sales team to discuss your requirements.",
          category: "Enterprise",
          badge: {
            text: "Enterprise",
            variant: "warning"
          },
          links: [
            { text: "Contact Sales", url: "/contact/sales", external: false },
            { text: "Enterprise Features", url: "/enterprise", external: false }
          ],
          votes: 43
        },
        {
          id: "demo-8",
          question: "Is my data secure and private?",
          answer: "Security and privacy are our top priorities. We use bank-level encryption, regular security audits, and comply with GDPR, CCPA, and SOC 2 Type II standards. Your data is never shared with third parties without your explicit consent.",
          category: "Security",
          featured: true,
          badge: {
            text: "Certified",
            variant: "success"
          },
          votes: 423
        }
      ],
      layout: "sidebar",
      style: "modern",
      expandBehavior: "single",
      animation: "slide",
      showCategories: true,
      categories: [
        {
          id: "getting-started",
          name: "Getting Started",
          description: "Learn the basics",
          icon: "\u{1F680}",
          count: 8
        },
        {
          id: "billing",
          name: "Billing",
          description: "Pricing and payments",
          icon: "\u{1F4B3}",
          count: 12
        },
        {
          id: "integrations",
          name: "Integrations",
          description: "Connect your tools",
          icon: "\u{1F517}",
          count: 15
        },
        {
          id: "support",
          name: "Support",
          description: "Get help",
          icon: "\u{1F4AC}",
          count: 6
        },
        {
          id: "security",
          name: "Security",
          description: "Data protection",
          icon: "\u{1F512}",
          count: 9
        },
        {
          id: "enterprise",
          name: "Enterprise",
          description: "Business solutions",
          icon: "\u{1F3E2}",
          count: 5
        }
      ],
      searchEnabled: true,
      searchPlaceholder: "Search FAQs...",
      showSearchIcon: true,
      filterEnabled: true,
      showItemCount: true,
      expandIcon: "chevron",
      iconPosition: "right",
      showNumbers: false,
      votingEnabled: true,
      showRelatedLinks: true,
      copyEnabled: true,
      shareEnabled: true,
      showLastUpdated: true,
      lastUpdated: "January 16, 2024",
      gap: "normal",
      padding: "xl",
      maxWidth: "2xl",
      smoothScroll: true,
      highlightOnHover: true,
      showDividers: false,
      stickyHeader: true,
      showCTA: true,
      cta: {
        title: "Still have questions?",
        description: "Can't find the answer you're looking for? Our support team is here to help.",
        buttonText: "Contact Support",
        buttonHref: "/contact",
        buttonVariant: "primary"
      },
      responsive: {
        mobile: {
          layout: "single",
          expandBehavior: "single",
          hideSearch: false
        },
        tablet: {
          layout: "single",
          columns: 1
        }
      }
    },
    containerClasses: "",
    description: "Comprehensive FAQ section with search, categories, voting, and sharing capabilities"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["faq", "accordion", "questions", "help", "support", "collapsible", "expandable", "content"]
};
var interactive_faq_default = interactiveFAQComponent;

// content/testimonials-carousel/variants.ts
var layoutVariants5 = {
  single: {
    container: "max-w-4xl mx-auto",
    wrapper: "overflow-hidden",
    track: "flex transition-transform duration-500",
    item: "w-full flex-shrink-0",
    content: "text-center",
    author: "text-center mt-8"
  },
  multiple: {
    container: "max-w-7xl mx-auto",
    wrapper: "overflow-hidden",
    track: "flex gap-6 transition-transform duration-500",
    item: "w-full md:w-1/2 lg:w-1/3 flex-shrink-0",
    content: "h-full",
    author: "mt-auto pt-4"
  },
  centered: {
    container: "max-w-6xl mx-auto",
    wrapper: "overflow-hidden relative",
    track: "flex items-center transition-transform duration-500",
    item: "w-full md:w-2/3 flex-shrink-0 px-4",
    content: "text-center",
    author: "text-center mt-6",
    sideOpacity: "opacity-50 scale-90"
  },
  stacked: {
    container: "max-w-2xl mx-auto",
    wrapper: "relative h-96",
    track: "relative h-full",
    item: "absolute inset-0 w-full",
    content: "h-full flex flex-col justify-center",
    author: "mt-auto",
    stackOffset: "transform translate-x-4 translate-y-4"
  },
  masonry: {
    container: "max-w-7xl mx-auto",
    wrapper: "columns-1 md:columns-2 lg:columns-3 gap-6",
    track: "",
    item: "break-inside-avoid mb-6",
    content: "",
    author: "mt-4"
  },
  timeline: {
    container: "max-w-4xl mx-auto",
    wrapper: "relative",
    track: "space-y-8",
    item: "relative pl-8 pb-8 border-l-2 border-gray-200 dark:border-gray-700",
    content: "",
    author: "mt-4",
    dot: "absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full"
  },
  quotes: {
    container: "max-w-5xl mx-auto",
    wrapper: "relative",
    track: "flex transition-transform duration-700",
    item: "w-full flex-shrink-0",
    content: "text-center text-2xl lg:text-3xl font-light italic",
    author: "text-center mt-8",
    quoteMark: "text-6xl lg:text-8xl text-blue-600/20 font-serif"
  },
  compact: {
    container: "max-w-xl mx-auto",
    wrapper: "overflow-hidden",
    track: "flex transition-transform duration-300",
    item: "w-full flex-shrink-0",
    content: "text-sm",
    author: "mt-3 text-sm"
  }
};
var styleVariants5 = {
  modern: {
    container: "",
    card: "bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6",
    content: "text-gray-600 dark:text-gray-300",
    author: "font-semibold text-gray-900 dark:text-white",
    role: "text-sm text-gray-500 dark:text-gray-400",
    rating: "text-yellow-400",
    avatar: "w-12 h-12 rounded-full",
    quote: "text-gray-400",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 px-2 py-1 rounded-full text-xs font-semibold"
  },
  minimal: {
    container: "",
    card: "bg-transparent",
    content: "text-gray-700 dark:text-gray-300",
    author: "font-medium text-gray-900 dark:text-white",
    role: "text-sm text-gray-500 dark:text-gray-500",
    rating: "text-gray-600",
    avatar: "w-10 h-10 rounded-full",
    quote: "text-gray-300",
    badge: "text-blue-600 dark:text-blue-400 text-sm"
  },
  cards: {
    container: "",
    card: "bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow",
    content: "text-gray-600 dark:text-gray-300 mb-6",
    author: "font-bold text-gray-900 dark:text-white",
    role: "text-gray-500 dark:text-gray-400",
    rating: "text-yellow-500",
    avatar: "w-14 h-14 rounded-xl",
    quote: "text-blue-500",
    badge: "bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold"
  },
  bubbles: {
    container: "",
    card: "bg-gray-100 dark:bg-gray-700 rounded-3xl rounded-bl-none p-6 relative",
    content: "text-gray-700 dark:text-gray-200",
    author: "font-semibold text-gray-900 dark:text-white mt-4",
    role: "text-sm text-gray-500 dark:text-gray-400",
    rating: "text-orange-400",
    avatar: "w-12 h-12 rounded-full",
    quote: "hidden",
    badge: "bg-green-500 text-white px-2 py-1 rounded-full text-xs",
    tail: "absolute bottom-0 left-0 w-8 h-8 bg-gray-100 dark:bg-gray-700 transform translate-y-4 -translate-x-4 rotate-45"
  },
  gradient: {
    container: "",
    card: "bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8",
    content: "text-gray-700 dark:text-gray-300",
    author: "font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
    role: "text-gray-600 dark:text-gray-400",
    rating: "text-purple-500",
    avatar: "w-16 h-16 rounded-2xl ring-4 ring-white dark:ring-gray-800",
    quote: "text-purple-400",
    badge: "bg-white/80 backdrop-blur text-purple-700 px-3 py-1 rounded-full text-sm font-semibold shadow-sm"
  },
  glassmorphic: {
    container: "p-4",
    card: "backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20 p-8",
    content: "text-gray-700 dark:text-gray-300",
    author: "font-semibold text-gray-900 dark:text-white",
    role: "text-gray-600 dark:text-gray-400",
    rating: "text-yellow-400",
    avatar: "w-12 h-12 rounded-full ring-2 ring-white/50",
    quote: "text-white/30",
    badge: "backdrop-blur bg-white/20 text-white px-3 py-1 rounded-full text-xs font-medium"
  },
  neon: {
    container: "bg-gray-900",
    card: "bg-gray-900 border border-cyan-500/30 rounded-lg p-6 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all",
    content: "text-gray-300",
    author: "font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text",
    role: "text-gray-500",
    rating: "text-cyan-400",
    avatar: "w-12 h-12 rounded-full border-2 border-cyan-400/50",
    quote: "text-cyan-400/30",
    badge: "bg-purple-500 text-white px-2 py-1 rounded text-xs font-bold animate-pulse"
  },
  elegant: {
    container: "",
    card: "bg-white dark:bg-gray-900 rounded-none border-y border-gray-200 dark:border-gray-700 py-12",
    content: "text-lg text-gray-700 dark:text-gray-300 font-light leading-relaxed",
    author: "font-serif text-xl text-gray-900 dark:text-white mt-8",
    role: "text-sm text-gray-500 dark:text-gray-500 uppercase tracking-widest mt-1",
    rating: "hidden",
    avatar: "w-20 h-20 rounded-full grayscale",
    quote: "text-gray-300 dark:text-gray-700",
    badge: "border border-gray-400 text-gray-600 dark:text-gray-400 px-3 py-1 text-xs uppercase tracking-wider"
  }
};
var navigationStyles = {
  arrows: {
    showArrows: true,
    showDots: false,
    arrowClass: "absolute top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-800 rounded-full shadow-lg p-3 hover:shadow-xl transition-all",
    prevArrow: "left-4",
    nextArrow: "right-4"
  },
  dots: {
    showArrows: false,
    showDots: true,
    dotsContainer: "flex justify-center gap-2 mt-8",
    dot: "w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full transition-all cursor-pointer hover:bg-gray-400",
    activeDot: "w-8 bg-blue-600 dark:bg-blue-400"
  },
  both: {
    showArrows: true,
    showDots: true,
    arrowClass: "absolute top-1/2 -translate-y-1/2 z-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-full shadow-md p-2 hover:bg-white dark:hover:bg-gray-800 transition-all",
    prevArrow: "left-2",
    nextArrow: "right-2",
    dotsContainer: "flex justify-center gap-2 mt-6",
    dot: "w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full transition-all cursor-pointer",
    activeDot: "w-6 bg-blue-600"
  },
  thumbnails: {
    showArrows: false,
    showDots: false,
    showThumbnails: true,
    thumbnailContainer: "flex justify-center gap-2 mt-6 overflow-x-auto",
    thumbnail: "w-12 h-12 rounded-full opacity-50 cursor-pointer transition-opacity hover:opacity-75",
    activeThumbnail: "opacity-100 ring-2 ring-blue-600"
  },
  numbers: {
    showArrows: true,
    showDots: false,
    showNumbers: true,
    numberContainer: "absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm",
    arrowClass: "absolute top-1/2 -translate-y-1/2 z-10 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors",
    prevArrow: "left-4",
    nextArrow: "right-4"
  },
  none: {
    showArrows: false,
    showDots: false
  }
};
var animationConfigs2 = {
  slide: "transition-transform duration-500 ease-in-out",
  fade: "transition-opacity duration-700 ease-in-out",
  scale: "transition-all duration-500 ease-in-out transform",
  flip: "transition-all duration-700 ease-in-out transform-gpu",
  rotate: "transition-all duration-600 ease-in-out transform-gpu",
  none: ""
};
var spacingClasses = {
  none: "",
  tight: "gap-2",
  normal: "gap-4",
  relaxed: "gap-6",
  loose: "gap-8"
};
var paddingPresets3 = {
  none: "",
  sm: "py-8 px-4",
  md: "py-12 px-6",
  lg: "py-16 px-8",
  xl: "py-20 px-12"
};
var maxWidthClasses3 = {
  sm: "max-w-3xl",
  md: "max-w-4xl",
  lg: "max-w-5xl",
  xl: "max-w-6xl",
  "2xl": "max-w-7xl",
  full: "max-w-full"
};
var cardShadowClasses = {
  none: "",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  xl: "shadow-xl"
};
var testimonialsCarouselVariants = {
  layout: layoutVariants5,
  style: styleVariants5,
  navigation: navigationStyles,
  animation: animationConfigs2
};

// content/testimonials-carousel/template.ts
function generateRating(rating, style, ratingStyle) {
  if (!rating) return "";
  const maxRating = 5;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const starIcon = ratingStyle === "hearts" ? "\u2665" : ratingStyle === "circles" ? "\u25CF" : ratingStyle === "numbers" ? rating.toString() : "\u2605";
  if (ratingStyle === "numbers") {
    return `<span class="${style} font-bold">${rating}/5</span>`;
  }
  const stars = [];
  for (let i = 0; i < maxRating; i++) {
    if (i < fullStars) {
      stars.push(`<span class="${style}">${starIcon}</span>`);
    } else if (i === fullStars && hasHalfStar) {
      stars.push(`<span class="${style} opacity-50">${starIcon}</span>`);
    } else {
      stars.push(`<span class="text-gray-300 dark:text-gray-600">${starIcon}</span>`);
    }
  }
  return `<div class="flex gap-1">${stars.join("")}</div>`;
}
function generateAuthor2(testimonial, props2, style) {
  return `
    <div class="${style.author} flex items-center gap-4">
      ${props2.showAvatars !== false && testimonial.avatar ? `
        <img src="${testimonial.avatar}" alt="${testimonial.author}" 
          class="${style.avatar} ${props2.avatarStyle === "square" ? "" : props2.avatarStyle === "rounded" ? "rounded-lg" : "rounded-full"} object-cover">
      ` : ""}
      
      <div class="${props2.layout === "single" || props2.layout === "quotes" ? "text-center" : ""}">
        <div class="${style.author}">${testimonial.author}</div>
        
        ${testimonial.role || testimonial.company ? `
          <div class="${style.role}">
            ${testimonial.role ? testimonial.role : ""}
            ${testimonial.role && testimonial.company ? " at " : ""}
            ${testimonial.company ? testimonial.company : ""}
          </div>
        ` : ""}
        
        ${props2.showDates && testimonial.date ? `
          <div class="text-xs text-gray-400 dark:text-gray-500 mt-1">
            ${props2.dateFormat === "relative" ? "Posted " + testimonial.date : testimonial.date}
          </div>
        ` : ""}
      </div>
      
      ${props2.showVerifiedBadge && testimonial.verified ? `
        <div class="ml-auto">
          <span class="text-green-500 text-sm flex items-center gap-1">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            Verified
          </span>
        </div>
      ` : ""}
    </div>
  `;
}
function generateTestimonialCard(testimonial, props2, index) {
  const layout = props2.layout || "single";
  const style = props2.style || "modern";
  const quoteStyle = props2.quoteStyle || "default";
  const layoutConfig = layoutVariants5[layout];
  const styleConfig = styleVariants5[style];
  const shadowClass = cardShadowClasses[props2.cardShadow || "md"];
  const content = props2.maxContentLength && testimonial.content.length > props2.maxContentLength ? testimonial.content.substring(0, props2.maxContentLength) + "..." : testimonial.content;
  return `
    <div class="${layoutConfig.item} ${styleConfig.card} ${shadowClass} ${testimonial.className || ""}"
      data-testimonial="${testimonial.id}"
      data-index="${index}">
      
      ${testimonial.badge ? `
        <div class="mb-4">
          <span class="${styleConfig.badge}" ${testimonial.badge.color ? `style="background-color: ${testimonial.badge.color}"` : ""}>
            ${testimonial.badge.text}
          </span>
        </div>
      ` : ""}
      
      ${props2.showRatings && testimonial.rating ? `
        <div class="mb-4">
          ${generateRating(testimonial.rating, styleConfig.rating, props2.ratingStyle)}
        </div>
      ` : ""}
      
      ${props2.showQuoteMarks !== false && layout === "quotes" ? `
        <div class="${styleConfig.quoteMark} -mt-8 -ml-4">"</div>
      ` : ""}
      
      <div class="${layoutConfig.content} ${styleConfig.content} 
        ${quoteStyle === "large" ? "text-xl lg:text-2xl" : quoteStyle === "italic" ? "italic" : quoteStyle === "decorative" ? "font-serif italic text-lg" : ""}">
        ${props2.showQuoteMarks && layout !== "quotes" ? `
          <span class="${styleConfig.quote} text-2xl mr-2">"</span>
        ` : ""}
        ${content}
        ${props2.showQuoteMarks && layout !== "quotes" ? `
          <span class="${styleConfig.quote} text-2xl ml-2">"</span>
        ` : ""}
        
        ${props2.showReadMore && props2.maxContentLength && testimonial.content.length > props2.maxContentLength ? `
          <button class="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm ml-2"
            data-read-more="${testimonial.id}">
            Read more
          </button>
        ` : ""}
      </div>
      
      ${layout === "bubbles" ? `<div class="${styleConfig.tail}"></div>` : ""}
      
      ${generateAuthor2(testimonial, props2, styleConfig)}
      
      ${props2.showSource && testimonial.source ? `
        <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <a href="${testimonial.source.url || "#"}" 
            class="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2 hover:text-gray-700 dark:hover:text-gray-300"
            ${testimonial.source.url ? 'target="_blank" rel="noopener noreferrer"' : ""}>
            ${testimonial.source.icon || ""}
            Posted on ${testimonial.source.name}
          </a>
        </div>
      ` : ""}
    </div>
  `;
}
function generateNavigation(props2) {
  const navigation = props2.navigation || "both";
  const navConfig = navigationStyles[navigation];
  if (navigation === "none") return "";
  let html = "";
  if (navConfig.showArrows) {
    html += `
      <button class="${navConfig.arrowClass} ${navConfig.prevArrow}" 
        data-carousel-prev aria-label="Previous testimonial">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
      </button>
      <button class="${navConfig.arrowClass} ${navConfig.nextArrow}" 
        data-carousel-next aria-label="Next testimonial">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </button>
    `;
  }
  if (navConfig.showDots) {
    html += `
      <div class="${navConfig.dotsContainer}" data-carousel-dots>
        ${props2.testimonials.map((_, index) => `
          <button class="${navConfig.dot} ${index === 0 ? navConfig.activeDot : ""}" 
            data-dot="${index}" aria-label="Go to testimonial ${index + 1}"></button>
        `).join("")}
      </div>
    `;
  }
  if (navConfig.showThumbnails) {
    html += `
      <div class="${navConfig.thumbnailContainer}" data-carousel-thumbnails>
        ${props2.testimonials.map((testimonial, index) => `
          <img src="${testimonial.avatar || "https://via.placeholder.com/48"}" 
            alt="${testimonial.author}"
            class="${navConfig.thumbnail} ${index === 0 ? navConfig.activeThumbnail : ""}"
            data-thumbnail="${index}">
        `).join("")}
      </div>
    `;
  }
  if (navConfig.showNumbers) {
    html += `
      <div class="${navConfig.numberContainer}" data-carousel-numbers>
        <span data-current>1</span> / <span data-total>${props2.testimonials.length}</span>
      </div>
    `;
  }
  return html;
}
function generateStats2(props2) {
  if (!props2.stats) return "";
  return `
    <div class="grid grid-cols-3 gap-6 text-center mb-12">
      ${props2.stats.totalReviews ? `
        <div>
          <div class="text-3xl font-bold text-gray-900 dark:text-white">
            ${props2.stats.totalReviews.toLocaleString()}+
          </div>
          <div class="text-sm text-gray-500 dark:text-gray-400">Reviews</div>
        </div>
      ` : ""}
      
      ${props2.stats.averageRating ? `
        <div>
          <div class="text-3xl font-bold text-gray-900 dark:text-white">
            ${props2.stats.averageRating}
          </div>
          <div class="text-sm text-gray-500 dark:text-gray-400">Average Rating</div>
        </div>
      ` : ""}
      
      ${props2.stats.satisfactionRate ? `
        <div>
          <div class="text-3xl font-bold text-gray-900 dark:text-white">
            ${props2.stats.satisfactionRate}
          </div>
          <div class="text-sm text-gray-500 dark:text-gray-400">Satisfaction</div>
        </div>
      ` : ""}
    </div>
  `;
}
function generateScript4(props2) {
  const autoplay = props2.autoplay;
  const interval = props2.autoplayInterval || 5e3;
  const loop = props2.loop !== false;
  const animation = props2.animation || "slide";
  return `
    <script>
      (function() {
        const carousel = document.querySelector('[data-testimonials-carousel]');
        const track = carousel.querySelector('[data-carousel-track]');
        const items = carousel.querySelectorAll('[data-testimonial]');
        const prevBtn = carousel.querySelector('[data-carousel-prev]');
        const nextBtn = carousel.querySelector('[data-carousel-next]');
        const dots = carousel.querySelectorAll('[data-dot]');
        const thumbnails = carousel.querySelectorAll('[data-thumbnail]');
        
        let currentIndex = 0;
        let autoplayTimer = null;
        const totalItems = items.length;
        
        function updateCarousel() {
          // Update transform
          ${animation === "slide" ? `
            const offset = -currentIndex * 100;
            track.style.transform = \`translateX(\${offset}%)\`;
          ` : animation === "fade" ? `
            items.forEach((item, index) => {
              item.style.opacity = index === currentIndex ? '1' : '0';
              item.style.position = index === currentIndex ? 'relative' : 'absolute';
            });
          ` : animation === "scale" ? `
            items.forEach((item, index) => {
              if (index === currentIndex) {
                item.style.transform = 'scale(1)';
                item.style.opacity = '1';
              } else {
                item.style.transform = 'scale(0.8)';
                item.style.opacity = '0';
              }
            });
          ` : ""}
          
          // Update dots
          dots.forEach((dot, index) => {
            if (index === currentIndex) {
              dot.classList.add('${navigationStyles.dots.activeDot}');
            } else {
              dot.classList.remove('${navigationStyles.dots.activeDot}');
            }
          });
          
          // Update thumbnails
          thumbnails.forEach((thumb, index) => {
            if (index === currentIndex) {
              thumb.classList.add('${navigationStyles.thumbnails.activeThumbnail}');
            } else {
              thumb.classList.remove('${navigationStyles.thumbnails.activeThumbnail}');
            }
          });
          
          // Update numbers
          const currentNum = carousel.querySelector('[data-current]');
          if (currentNum) {
            currentNum.textContent = currentIndex + 1;
          }
          
          ${props2.onTestimonialChange ? `
            if (window.${props2.onTestimonialChange}) {
              window.${props2.onTestimonialChange}(currentIndex, items[currentIndex].dataset.testimonial);
            }
          ` : ""}
        }
        
        function goToNext() {
          currentIndex = ${loop} ? (currentIndex + 1) % totalItems : Math.min(currentIndex + 1, totalItems - 1);
          updateCarousel();
          resetAutoplay();
        }
        
        function goToPrev() {
          currentIndex = ${loop} ? (currentIndex - 1 + totalItems) % totalItems : Math.max(currentIndex - 1, 0);
          updateCarousel();
          resetAutoplay();
        }
        
        function goToIndex(index) {
          currentIndex = index;
          updateCarousel();
          resetAutoplay();
        }
        
        function startAutoplay() {
          ${autoplay ? `
            autoplayTimer = setInterval(goToNext, ${interval});
          ` : ""}
        }
        
        function stopAutoplay() {
          if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
          }
        }
        
        function resetAutoplay() {
          stopAutoplay();
          startAutoplay();
        }
        
        // Event listeners
        prevBtn?.addEventListener('click', goToPrev);
        nextBtn?.addEventListener('click', goToNext);
        
        dots.forEach((dot, index) => {
          dot.addEventListener('click', () => goToIndex(index));
        });
        
        thumbnails.forEach((thumb, index) => {
          thumb.addEventListener('click', () => goToIndex(index));
        });
        
        ${props2.pauseOnHover ? `
          carousel.addEventListener('mouseenter', stopAutoplay);
          carousel.addEventListener('mouseleave', startAutoplay);
        ` : ""}
        
        ${props2.enableSwipe ? `
          let touchStartX = 0;
          let touchEndX = 0;
          
          carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
          });
          
          carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
          });
          
          function handleSwipe() {
            const threshold = 50;
            if (touchEndX < touchStartX - threshold) goToNext();
            if (touchEndX > touchStartX + threshold) goToPrev();
          }
        ` : ""}
        
        ${props2.enableKeyboard ? `
          document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') goToPrev();
            if (e.key === 'ArrowRight') goToNext();
          });
        ` : ""}
        
        // Initialize
        updateCarousel();
        startAutoplay();
      })();
    </script>
  `;
}
function testimonialsCarouselTemplate(props2) {
  const layout = props2.layout || "single";
  const style = props2.style || "modern";
  const padding = props2.padding || "lg";
  const maxWidth = props2.maxWidth || "xl";
  const spacing = props2.spacing || "normal";
  const layoutConfig = layoutVariants5[layout];
  const styleConfig = styleVariants5[style];
  const paddingClass = paddingPresets3[padding];
  const maxWidthClass = maxWidthClasses3[maxWidth];
  const spacingClass = spacingClasses[spacing];
  const backgroundStyles = props2.background ? {
    "color": `background-color: ${props2.background.value}`,
    "gradient": `background: ${props2.background.value}`,
    "pattern": `background-image: url('${props2.background.value}')`,
    "image": `background-image: url('${props2.background.value}'); background-size: cover; background-position: center;`
  }[props2.background.type] : "";
  let displayTestimonials = [...props2.testimonials];
  if (props2.minRating) {
    displayTestimonials = displayTestimonials.filter((t) => (t.rating || 0) >= props2.minRating);
  }
  if (props2.highlightFeatured) {
    displayTestimonials.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }
  if (props2.randomize) {
    displayTestimonials.sort(() => Math.random() - 0.5);
  }
  return `
    <section id="${props2.sectionId || "testimonials"}" 
      class="${paddingClass} ${styleConfig.container} ${props2.containerClassName || ""}"
      style="${backgroundStyles}"
      data-testimonials-carousel>
      
      <div class="${maxWidthClass} mx-auto">
        ${props2.title || props2.subtitle || props2.description ? `
          <div class="text-center mb-12">
            ${props2.subtitle ? `
              <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                ${props2.subtitle}
              </p>
            ` : ""}
            ${props2.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                ${props2.title}
              </h2>
            ` : ""}
            ${props2.description ? `
              <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                ${props2.description}
              </p>
            ` : ""}
          </div>
        ` : ""}
        
        ${generateStats2(props2)}
        
        <div class="${layoutConfig.container} relative">
          <div class="${layoutConfig.wrapper}">
            <div class="${layoutConfig.track} ${spacingClass}" data-carousel-track>
              ${displayTestimonials.map(
    (testimonial, index) => generateTestimonialCard(testimonial, props2, index)
  ).join("")}
            </div>
          </div>
          
          ${generateNavigation(props2)}
        </div>
        
        ${props2.cta ? `
          <div class="text-center mt-12">
            <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">
              ${props2.cta.text}
            </p>
            <a href="${props2.cta.buttonUrl}" 
              class="inline-block px-8 py-3 font-semibold rounded-lg transition-colors
                ${props2.cta.buttonVariant === "secondary" ? "bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200" : props2.cta.buttonVariant === "outline" ? "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20" : "bg-blue-600 text-white hover:bg-blue-700"}">
              ${props2.cta.buttonText}
            </a>
          </div>
        ` : ""}
      </div>
    </section>
    
    ${generateScript4(props2)}
    
    <style>
      ${props2.parallax ? `
        [data-testimonials-carousel] {
          position: relative;
        }
        
        [data-testimonials-carousel]::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%);
          animation: parallax-float 20s ease-in-out infinite;
        }
        
        @keyframes parallax-float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(120deg); }
          66% { transform: translate(-20px, 20px) rotate(240deg); }
        }
      ` : ""}
    </style>
  `;
}

// content/testimonials-carousel/index.ts
var testimonialsCarouselComponent = {
  // Basic Information
  id: "nx-content-testimonials-carousel",
  label: "Testimonials Carousel",
  category: "content",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
    <path d="M8 12h.01"/>
    <path d="M12 12h.01"/>
    <path d="M16 12h.01"/>
  </svg>`,
  description: "Customer reviews and testimonials slider",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A versatile testimonials carousel component for displaying customer reviews, feedback, and social proof. Features multiple layouts including single, multiple cards, centered, stacked, and timeline views. Includes ratings, avatars, autoplay, navigation controls, and various animation styles.",
    keywords: [
      // Primary keywords
      "testimonials",
      "reviews",
      "carousel",
      "slider",
      "feedback",
      "customer-reviews",
      "user-feedback",
      "ratings",
      "social-proof",
      // Feature keywords
      "testimonial-slider",
      "review-carousel",
      "customer-testimonials",
      "feedback-slider",
      "rating-stars",
      "autoplay-carousel",
      "quote-slider",
      "client-reviews",
      "user-testimonials",
      "success-stories",
      "case-studies",
      // Layout keywords
      "single-testimonial",
      "multiple-cards",
      "centered-carousel",
      "stacked-cards",
      "masonry-testimonials",
      "timeline-reviews",
      "quote-carousel",
      "compact-slider",
      // Style keywords
      "modern-testimonials",
      "minimal-reviews",
      "card-testimonials",
      "bubble-quotes",
      "gradient-cards",
      "glassmorphic-reviews",
      "neon-testimonials",
      "elegant-quotes",
      // Use case keywords
      "customer-feedback",
      "product-reviews",
      "service-testimonials",
      "team-feedback",
      "client-testimonials",
      "user-reviews",
      "app-reviews",
      "course-testimonials"
    ],
    useCases: [
      "testimonials",
      "reviews",
      "feedback",
      "ratings",
      "social-proof",
      "customer-reviews",
      "client-testimonials",
      "product-feedback",
      "service-reviews",
      "team-testimonials",
      "success-stories"
    ],
    styles: [
      "modern",
      "minimal",
      "cards",
      "bubbles",
      "gradient",
      "glassmorphic",
      "neon",
      "elegant"
    ],
    variants: [
      "single",
      "multiple",
      "centered",
      "stacked",
      "masonry",
      "timeline",
      "quotes",
      "compact"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [],
    intents: [
      "Add testimonials section",
      "Create review carousel",
      "Add customer feedback",
      "Create testimonial slider",
      "Add social proof",
      "Create client reviews",
      "Add user testimonials",
      "Create feedback carousel",
      "Add rating system",
      "Create quote slider",
      "Add success stories",
      "Create case studies"
    ],
    industries: [
      "saas",
      "e-commerce",
      "agency",
      "consulting",
      "education",
      "healthcare",
      "finance",
      "startup",
      "corporate",
      "nonprofit"
    ]
  },
  // Template & Rendering
  template: testimonialsCarouselTemplate,
  // Default Props
  defaultProps: {
    testimonials: [
      {
        id: "1",
        content: "This product has completely transformed our workflow. The intuitive interface and powerful features have saved us countless hours. Highly recommended!",
        author: "Sarah Johnson",
        role: "Product Manager",
        company: "TechCorp Inc.",
        avatar: "https://i.pravatar.cc/150?img=1",
        rating: 5,
        featured: true,
        verified: true
      },
      {
        id: "2",
        content: "Outstanding service and support! The team went above and beyond to ensure our success. We couldn't be happier with the results.",
        author: "Michael Chen",
        role: "CEO",
        company: "StartupHub",
        avatar: "https://i.pravatar.cc/150?img=2",
        rating: 5
      },
      {
        id: "3",
        content: "The best investment we've made this year. ROI was visible within the first month. Game-changing platform!",
        author: "Emily Davis",
        role: "Marketing Director",
        company: "Growth Agency",
        avatar: "https://i.pravatar.cc/150?img=3",
        rating: 4.5
      }
    ],
    layout: "single",
    style: "modern",
    autoplay: true,
    autoplayInterval: 5e3,
    pauseOnHover: true,
    loop: true,
    navigation: "both",
    animation: "slide",
    showRatings: true,
    showAvatars: true,
    showQuoteMarks: true,
    enableSwipe: true,
    enableKeyboard: true,
    padding: "lg",
    maxWidth: "xl",
    cardShadow: "md"
  },
  // Variants Configuration
  variants: testimonialsCarouselVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    media: false,
    animations: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss", "javascript"],
  responsive: true,
  requiredProps: ["testimonials"],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "What Our Customers Say",
      subtitle: "Testimonials",
      description: "Don't just take our word for it. Here's what our customers have to say about their experience.",
      testimonials: [
        {
          id: "demo-1",
          content: "I've been using this platform for over a year now, and it has exceeded all my expectations. The continuous updates and new features show the team's commitment to excellence. The customer support is phenomenal - they respond quickly and always have helpful solutions.",
          author: "Alexandra Thompson",
          role: "Head of Operations",
          company: "Digital Innovations Ltd",
          avatar: "https://i.pravatar.cc/150?img=5",
          rating: 5,
          featured: true,
          verified: true,
          badge: {
            text: "TOP RATED"
          },
          source: {
            name: "Trustpilot",
            icon: "\u2B50",
            url: "https://trustpilot.com"
          },
          date: "2 weeks ago"
        },
        {
          id: "demo-2",
          content: "As a small business owner, finding the right tools is crucial. This solution not only met our needs but helped us scale beyond what we thought possible. The pricing is fair, the features are robust, and the learning curve was minimal.",
          author: "James Wilson",
          role: "Founder & CEO",
          company: "Wilson Enterprises",
          avatar: "https://i.pravatar.cc/150?img=8",
          rating: 5,
          verified: true,
          date: "1 month ago"
        },
        {
          id: "demo-3",
          content: "The integration capabilities are fantastic! We were able to connect all our existing tools seamlessly. The API documentation is clear and comprehensive, making custom integrations a breeze.",
          author: "Maria Garcia",
          role: "Technical Lead",
          company: "Tech Solutions Pro",
          avatar: "https://i.pravatar.cc/150?img=9",
          rating: 4.5,
          source: {
            name: "G2",
            icon: "\u{1F3C6}",
            url: "https://g2.com"
          },
          date: "3 weeks ago"
        },
        {
          id: "demo-4",
          content: "Our team productivity has increased by 40% since implementing this solution. The collaboration features are intuitive and the real-time updates keep everyone on the same page.",
          author: "David Park",
          role: "Project Manager",
          company: "Innovate Corp",
          avatar: "https://i.pravatar.cc/150?img=12",
          rating: 5,
          featured: true,
          verified: true,
          badge: {
            text: "VERIFIED BUYER"
          },
          date: "1 week ago"
        },
        {
          id: "demo-5",
          content: "Exceptional value for money! We've tried several competitors, but none come close to the feature set and reliability offered here. Highly recommended for any serious business.",
          author: "Sophie Laurent",
          role: "Operations Manager",
          company: "Laurent & Associates",
          avatar: "https://i.pravatar.cc/150?img=16",
          rating: 5,
          verified: true,
          date: "2 months ago"
        },
        {
          id: "demo-6",
          content: "The customer support team deserves special mention. They're knowledgeable, patient, and always go the extra mile. It's rare to find such dedication in today's market.",
          author: "Robert Chen",
          role: "IT Director",
          company: "Global Tech Systems",
          avatar: "https://i.pravatar.cc/150?img=18",
          rating: 4.5,
          source: {
            name: "Capterra",
            icon: "\u2705",
            url: "https://capterra.com"
          },
          date: "5 days ago"
        }
      ],
      layout: "multiple",
      style: "cards",
      autoplay: true,
      autoplayInterval: 6e3,
      pauseOnHover: true,
      loop: true,
      itemsPerView: {
        mobile: 1,
        tablet: 2,
        desktop: 3
      },
      spacing: "normal",
      navigation: "both",
      arrowPosition: "outside",
      animation: "slide",
      animationDuration: 500,
      showRatings: true,
      ratingStyle: "stars",
      showAvatars: true,
      avatarStyle: "circle",
      showDates: true,
      dateFormat: "relative",
      showSource: true,
      showVerifiedBadge: true,
      showQuoteMarks: false,
      enableSwipe: true,
      enableKeyboard: true,
      highlightFeatured: true,
      stats: {
        totalReviews: 2847,
        averageRating: 4.8,
        satisfactionRate: "98%"
      },
      cta: {
        text: "Join thousands of satisfied customers",
        buttonText: "Start Your Free Trial",
        buttonUrl: "/signup",
        buttonVariant: "primary"
      },
      padding: "xl",
      maxWidth: "2xl",
      cardShadow: "lg"
    },
    containerClasses: "",
    description: "Carousel component for displaying customer testimonials with ratings and navigation"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["testimonials", "reviews", "carousel", "slider", "feedback", "ratings", "content"]
};
var testimonials_carousel_default = testimonialsCarouselComponent;

export { bento_grid_default as bentoGrid, blog_cards_default as blogCards, blog_post_cards_default as blogPostCards, floating_cards_default as floatingCards, interactive_faq_default as interactiveFaq, testimonials_carousel_default as testimonialsCarousel };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map