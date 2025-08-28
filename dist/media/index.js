// media/before-after/variants.ts
var layoutVariants = {
  standard: {
    container: "relative",
    wrapper: "w-full",
    before: "select-none pointer-events-none",
    after: "select-none pointer-events-none",
    handle: "z-30",
    label: "px-3 py-1 rounded-full text-sm font-medium"
  },
  minimal: {
    container: "relative",
    wrapper: "w-full",
    before: "select-none pointer-events-none",
    after: "select-none pointer-events-none",
    handle: "z-30 opacity-50 hover:opacity-100 transition-opacity",
    label: "px-2 py-1 text-xs font-medium"
  },
  detailed: {
    container: "relative",
    wrapper: "w-full",
    before: "select-none pointer-events-none",
    after: "select-none pointer-events-none",
    handle: "z-30",
    label: "px-4 py-2 rounded-lg text-sm font-semibold shadow-lg"
  },
  split: {
    container: "relative",
    wrapper: "w-full",
    before: "select-none pointer-events-none",
    after: "select-none pointer-events-none transition-all duration-300",
    handle: "z-30",
    label: "px-3 py-1 rounded text-sm"
  },
  overlay: {
    container: "relative",
    wrapper: "w-full",
    before: "select-none pointer-events-none opacity-50",
    after: "select-none pointer-events-none",
    handle: "z-30",
    label: "px-3 py-1 rounded-full backdrop-blur-sm"
  },
  spotlight: {
    container: "relative",
    wrapper: "w-full",
    before: "select-none pointer-events-none filter brightness-50",
    after: "select-none pointer-events-none",
    handle: "z-30 mix-blend-screen",
    label: "px-3 py-1 rounded-full"
  },
  reveal: {
    container: "relative overflow-hidden",
    wrapper: "w-full",
    before: "select-none pointer-events-none",
    after: "select-none pointer-events-none transition-all duration-500",
    handle: "z-30",
    label: "px-3 py-1 rounded-lg"
  }
};
var styleVariants = {
  modern: {
    container: "",
    handle: "bg-white shadow-lg",
    labelBefore: "bg-gray-900 text-white",
    labelAfter: "bg-white text-gray-900",
    accent: "bg-blue-500"
  },
  classic: {
    container: "border-2 border-gray-300",
    handle: "bg-gray-800",
    labelBefore: "bg-black text-white",
    labelAfter: "bg-white text-black border border-gray-300",
    accent: "bg-gray-600"
  },
  elegant: {
    container: "",
    handle: "bg-gradient-to-b from-white to-gray-100",
    labelBefore: "bg-gradient-to-r from-purple-600 to-blue-600 text-white",
    labelAfter: "bg-gradient-to-r from-blue-600 to-cyan-600 text-white",
    accent: "bg-gradient-to-r from-purple-500 to-cyan-500"
  },
  bold: {
    container: "ring-4 ring-yellow-400",
    handle: "bg-yellow-400",
    labelBefore: "bg-red-600 text-white font-bold uppercase tracking-wider",
    labelAfter: "bg-green-600 text-white font-bold uppercase tracking-wider",
    accent: "bg-yellow-400"
  },
  minimal: {
    container: "",
    handle: "bg-gray-400/50",
    labelBefore: "text-gray-700 bg-white/80",
    labelAfter: "text-gray-700 bg-white/80",
    accent: "bg-gray-400"
  },
  glassmorphic: {
    container: "",
    handle: "backdrop-blur-lg bg-white/30 border border-white/50",
    labelBefore: "backdrop-blur-lg bg-black/30 text-white border border-white/20",
    labelAfter: "backdrop-blur-lg bg-white/30 text-white border border-white/20",
    accent: "bg-gradient-to-r from-white/30 to-white/10"
  },
  neon: {
    container: "ring-2 ring-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.5)]",
    handle: "bg-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.8)]",
    labelBefore: "bg-purple-600 text-cyan-300 shadow-[0_0_10px_rgba(147,51,234,0.8)]",
    labelAfter: "bg-pink-600 text-cyan-300 shadow-[0_0_10px_rgba(236,72,153,0.8)]",
    accent: "bg-gradient-to-r from-cyan-400 to-purple-400"
  }
};
var handleStyles = {
  line: {
    wrapper: "flex items-center justify-center",
    line: "w-0.5 h-full bg-white shadow-lg",
    arrows: "",
    custom: ""
  },
  circle: {
    wrapper: "flex items-center justify-center",
    inner: "w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center ring-2 ring-white/50",
    arrows: "",
    custom: ""
  },
  arrow: {
    wrapper: "flex items-center justify-center",
    line: "w-0.5 h-full bg-white/80",
    arrows: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-6 text-white",
    custom: ""
  },
  custom: {
    wrapper: "flex items-center justify-center",
    custom: "flex items-center justify-center",
    line: "",
    arrows: ""
  }
};
var aspectRatios = {
  "square": "aspect-square",
  "16:9": "aspect-video",
  "4:3": "aspect-4/3",
  "21:9": "aspect-[21/9]",
  "auto": ""
};
var roundedClasses = {
  "none": "",
  "sm": "rounded-sm",
  "md": "rounded-md",
  "lg": "rounded-lg",
  "xl": "rounded-xl",
  "2xl": "rounded-2xl",
  "full": "rounded-full"
};
var shadowClasses = {
  "none": "",
  "sm": "shadow-sm",
  "md": "shadow-md",
  "lg": "shadow-lg",
  "xl": "shadow-xl",
  "2xl": "shadow-2xl"
};
var beforeAfterVariants = {
  layout: layoutVariants,
  style: styleVariants,
  handle: handleStyles
};

// media/before-after/template.ts
function generateHandle(style, orientation) {
  const isHorizontal = orientation === "horizontal";
  const baseClasses = isHorizontal ? "absolute top-0 bottom-0 w-1 cursor-col-resize" : "absolute left-0 right-0 h-1 cursor-row-resize";
  const handleConfig = handleStyles[style] || handleStyles.line;
  switch (style) {
    case "circle":
      return `
        <div class="${baseClasses} flex items-center justify-center">
          <div class="${handleConfig.wrapper}">
            <div class="${handleConfig.inner}">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="${isHorizontal ? "M8 9l4-4 4 4m0 6l-4 4-4-4" : "M15 19l-4-4-4 4m0-6l4-4 4 4"}" />
              </svg>
            </div>
          </div>
        </div>
      `;
    case "arrow":
      return `
        <div class="${baseClasses} ${handleConfig.wrapper}">
          <div class="${handleConfig.line}"></div>
          <div class="${handleConfig.arrows}">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8.707 7.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l2-2a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"/>
            </svg>
            <svg class="w-5 h-5 rotate-180" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8.707 7.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l2-2a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"/>
            </svg>
          </div>
        </div>
      `;
    case "custom":
      return `
        <div class="${baseClasses} ${handleConfig.wrapper}">
          <div class="${handleConfig.custom}">
            <div class="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center">
              <span class="text-xs font-bold text-gray-700">DRAG</span>
            </div>
          </div>
        </div>
      `;
    default:
      return `
        <div class="${baseClasses} ${handleConfig.wrapper}">
          <div class="${handleConfig.line}"></div>
        </div>
      `;
  }
}
function generateLabels(item, position, style) {
  if (!item.beforeLabel && !item.afterLabel) return "";
  const positionClasses = {
    "top": "top-4",
    "bottom": "bottom-4",
    "overlay": "top-1/2 -translate-y-1/2"
  };
  const styleConfig = styleVariants[style];
  return `
    ${item.beforeLabel ? `
      <div class="absolute left-4 ${positionClasses[position]} z-20">
        <span class="${styleConfig.labelBefore}">
          ${item.beforeLabel}
        </span>
      </div>
    ` : ""}
    
    ${item.afterLabel ? `
      <div class="absolute right-4 ${positionClasses[position]} z-20">
        <span class="${styleConfig.labelAfter}">
          ${item.afterLabel}
        </span>
      </div>
    ` : ""}
  `;
}
function generateStats(item) {
  if (!item.stats) return "";
  return `
    <div class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
      <div class="grid grid-cols-2 gap-4 text-white">
        ${item.stats.before ? `
          <div>
            <p class="text-xs uppercase tracking-wider mb-2 opacity-80">Before</p>
            ${item.stats.before.map((stat) => `
              <div class="flex justify-between text-sm">
                <span class="opacity-80">${stat.label}:</span>
                <span class="font-semibold">${stat.value}</span>
              </div>
            `).join("")}
          </div>
        ` : ""}
        
        ${item.stats.after ? `
          <div>
            <p class="text-xs uppercase tracking-wider mb-2 opacity-80">After</p>
            ${item.stats.after.map((stat) => `
              <div class="flex justify-between text-sm">
                <span class="opacity-80">${stat.label}:</span>
                <span class="font-semibold">${stat.value}</span>
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>
    </div>
  `;
}
function generateSlider(item, props, index = 0) {
  const variant = props.variant || "standard";
  const style = props.style || "modern";
  const orientation = props.orientation || "horizontal";
  const handleStyle = props.handleStyle || "line";
  const labelPosition = props.labelPosition || "top";
  const initialPosition = item.initialPosition || 50;
  const aspectRatio = props.aspectRatio || "16:9";
  const rounded = props.rounded || "lg";
  const shadow = props.shadow || "lg";
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const aspectClass = aspectRatios[aspectRatio];
  const roundedClass = roundedClasses[rounded];
  const shadowClass = shadowClasses[shadow];
  const isHorizontal = orientation === "horizontal";
  const clipPath = isHorizontal ? `clip-path: inset(0 ${100 - initialPosition}% 0 0)` : `clip-path: inset(0 0 ${100 - initialPosition}% 0)`;
  return `
    <div class="${layoutConfig.container} ${styleConfig.container} ${roundedClass} ${shadowClass} 
      ${props.sliderClassName || ""}" 
      data-before-after="${index}"
      data-orientation="${orientation}"
      data-position="${initialPosition}">
      
      <div class="relative ${aspectClass} ${layoutConfig.wrapper} overflow-hidden ${roundedClass}">
        <!-- Before Image (Background) -->
        <div class="absolute inset-0 ${layoutConfig.before}">
          <img src="${item.beforeImage}" 
            alt="${item.alt || "Before"}" 
            class="w-full h-full object-cover ${item.enableZoom ? "hover:scale-110 transition-transform duration-700" : ""}" />
        </div>
        
        <!-- After Image (Foreground with clip) -->
        <div class="absolute inset-0 ${layoutConfig.after}" 
          style="${clipPath}">
          <img src="${item.afterImage}" 
            alt="${item.alt || "After"}" 
            class="w-full h-full object-cover ${item.enableZoom ? "hover:scale-110 transition-transform duration-700" : ""}" />
        </div>
        
        <!-- Handle -->
        <div class="slider-handle" style="${isHorizontal ? `left: ${initialPosition}%` : `top: ${initialPosition}%`}">
          ${generateHandle(handleStyle, orientation)}
        </div>
        
        <!-- Labels -->
        ${props.showLabels ? generateLabels(item, labelPosition, style) : ""}
        
        <!-- Stats Overlay -->
        ${generateStats(item)}
        
        <!-- Title/Description Overlay -->
        ${item.title || item.description ? `
          <div class="absolute top-4 left-4 right-4 z-20">
            ${item.title ? `
              <h3 class="text-xl font-bold text-white mb-2 drop-shadow-lg">
                ${item.title}
              </h3>
            ` : ""}
            ${item.description ? `
              <p class="text-sm text-white/90 drop-shadow-lg">
                ${item.description}
              </p>
            ` : ""}
          </div>
        ` : ""}
      </div>
    </div>
  `;
}
function generateGallery(props) {
  if (!props.gallery?.enabled || !props.items || props.items.length === 0) return "";
  const columns = props.gallery.columns || 2;
  const gap = props.gallery.gap || "normal";
  const columnClasses = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
  };
  const gapClasses = {
    "tight": "gap-4",
    "normal": "gap-6",
    "relaxed": "gap-8"
  };
  return `
    <div class="grid ${columnClasses[columns]} ${gapClasses[gap]} mt-8">
      ${props.items.map((item, index) => generateSlider(item, props, index + 1)).join("")}
    </div>
  `;
}
function generateScript(props) {
  return `
    <script>
      (function() {
        const sliders = document.querySelectorAll('[data-before-after]');
        
        sliders.forEach((slider) => {
          const handle = slider.querySelector('.slider-handle');
          const afterImage = slider.querySelector('.${layoutVariants[props.variant || "standard"].after}');
          const orientation = slider.dataset.orientation;
          const isHorizontal = orientation === 'horizontal';
          
          let isDragging = false;
          
          const updateSlider = (e) => {
            if (!isDragging) return;
            
            const rect = slider.querySelector('.relative').getBoundingClientRect();
            let percentage;
            
            if (isHorizontal) {
              const x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
              percentage = ((x - rect.left) / rect.width) * 100;
            } else {
              const y = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
              percentage = ((y - rect.top) / rect.height) * 100;
            }
            
            percentage = Math.max(0, Math.min(100, percentage));
            
            if (isHorizontal) {
              handle.style.left = percentage + '%';
              afterImage.style.clipPath = 'inset(0 ' + (100 - percentage) + '% 0 0)';
            } else {
              handle.style.top = percentage + '%';
              afterImage.style.clipPath = 'inset(0 0 ' + (100 - percentage) + '% 0)';
            }
            
            ${props.onSliderChange ? `window.${props.onSliderChange}?.(percentage);` : ""}
          };
          
          const startDrag = () => {
            isDragging = true;
            slider.style.userSelect = 'none';
          };
          
          const stopDrag = () => {
            isDragging = false;
            slider.style.userSelect = '';
            ${props.onSliderComplete ? `window.${props.onSliderComplete}?.();` : ""}
          };
          
          // Mouse events
          handle.addEventListener('mousedown', startDrag);
          document.addEventListener('mousemove', updateSlider);
          document.addEventListener('mouseup', stopDrag);
          
          // Touch events
          handle.addEventListener('touchstart', startDrag);
          document.addEventListener('touchmove', updateSlider);
          document.addEventListener('touchend', stopDrag);
          
          ${props.keyboard ? `
            // Keyboard navigation
            slider.addEventListener('keydown', (e) => {
              const step = 5;
              const currentPos = parseFloat(handle.style.left || handle.style.top || 50);
              
              if ((e.key === 'ArrowLeft' || e.key === 'ArrowUp') && currentPos > 0) {
                const newPos = Math.max(0, currentPos - step);
                if (isHorizontal) {
                  handle.style.left = newPos + '%';
                  afterImage.style.clipPath = 'inset(0 ' + (100 - newPos) + '% 0 0)';
                } else {
                  handle.style.top = newPos + '%';
                  afterImage.style.clipPath = 'inset(0 0 ' + (100 - newPos) + '% 0)';
                }
              } else if ((e.key === 'ArrowRight' || e.key === 'ArrowDown') && currentPos < 100) {
                const newPos = Math.min(100, currentPos + step);
                if (isHorizontal) {
                  handle.style.left = newPos + '%';
                  afterImage.style.clipPath = 'inset(0 ' + (100 - newPos) + '% 0 0)';
                } else {
                  handle.style.top = newPos + '%';
                  afterImage.style.clipPath = 'inset(0 0 ' + (100 - newPos) + '% 0)';
                }
              }
            });
          ` : ""}
          
          ${props.autoPlay?.enabled ? `
            // Auto-play
            let autoPlayInterval;
            let direction = 1;
            let currentPosition = ${props.item.initialPosition || 50};
            
            const autoPlay = () => {
              currentPosition += direction * 0.5;
              
              if (currentPosition >= 100 || currentPosition <= 0) {
                direction *= -1;
              }
              
              currentPosition = Math.max(0, Math.min(100, currentPosition));
              
              if (isHorizontal) {
                handle.style.left = currentPosition + '%';
                afterImage.style.clipPath = 'inset(0 ' + (100 - currentPosition) + '% 0 0)';
              } else {
                handle.style.top = currentPosition + '%';
                afterImage.style.clipPath = 'inset(0 0 ' + (100 - currentPosition) + '% 0)';
              }
            };
            
            autoPlayInterval = setInterval(autoPlay, ${props.autoPlay.duration || 50});
            
            ${props.autoPlay.pauseOnHover ? `
              slider.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
              slider.addEventListener('mouseleave', () => {
                autoPlayInterval = setInterval(autoPlay, ${props.autoPlay.duration || 50});
              });
            ` : ""}
          ` : ""}
        });
      })();
    </script>
  `;
}
function beforeAfterTemplate(props) {
  const maxWidth = props.maxWidth || "lg";
  const padding = props.padding || "md";
  const maxWidthClasses = {
    "sm": "max-w-xl",
    "md": "max-w-2xl",
    "lg": "max-w-4xl",
    "xl": "max-w-6xl",
    "2xl": "max-w-7xl",
    "full": "max-w-full"
  };
  const paddingClasses = {
    "none": "",
    "sm": "py-8 px-4",
    "md": "py-12 px-6",
    "lg": "py-16 px-8",
    "xl": "py-20 px-12"
  };
  const backgroundStyles = props.background ? {
    "color": `background-color: ${props.background.value}`,
    "gradient": `background: ${props.background.value}`,
    "pattern": `background-image: url('${props.background.value}')`,
    "image": `background-image: url('${props.background.value}'); background-size: cover; background-position: center`
  }[props.background.type] : "";
  return `
    <section id="${props.sectionId || "before-after"}" 
      class="${paddingClasses[padding]} ${props.containerClassName || ""}"
      style="${backgroundStyles}">
      
      <div class="${maxWidthClasses[maxWidth]} mx-auto">
        ${props.title || props.description ? `
          <div class="text-center mb-8 lg:mb-12">
            ${props.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4">
                ${props.title}
              </h2>
            ` : ""}
            ${props.description ? `
              <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                ${props.description}
              </p>
            ` : ""}
          </div>
        ` : ""}
        
        ${generateSlider(props.item, props)}
        
        ${generateGallery(props)}
        
        ${props.cta ? `
          <div class="mt-8 text-center">
            <a href="${props.cta.href}" 
              class="inline-block px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 
                rounded-lg font-medium transition-colors">
              ${props.cta.text}
            </a>
          </div>
        ` : ""}
      </div>
    </section>
    
    ${generateScript(props)}
  `;
}

// media/before-after/index.ts
var beforeAfterComponent = {
  // Basic Information
  id: "nx-media-before-after",
  label: "Before/After Slider",
  category: "media",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <line x1="12" y1="3" x2="12" y2="21"/>
    <path d="M7 8l3 3-3 3M17 8l-3 3 3 3"/>
  </svg>`,
  description: "Interactive comparison slider for images and content transformation",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "An interactive before/after comparison slider component perfect for showcasing transformations, renovations, edits, or any visual comparison. Features draggable slider handle, multiple orientations (horizontal, vertical, diagonal), various handle styles, keyboard navigation, touch support, auto-play mode, and gallery layouts. Ideal for portfolios, case studies, product comparisons, and transformation showcases.",
    keywords: [
      // Primary keywords
      "before-after",
      "comparison",
      "slider",
      "image-compare",
      "transformation",
      "reveal",
      // Feature keywords
      "interactive",
      "draggable",
      "swipe",
      "compare",
      "contrast",
      "difference",
      "side-by-side",
      "split-view",
      "overlay",
      "transition",
      "morph",
      // Use case keywords
      "renovation",
      "makeover",
      "restoration",
      "improvement",
      "evolution",
      "progress",
      "results",
      "case-study",
      "portfolio",
      "showcase",
      // Industry keywords
      "photography",
      "editing",
      "real-estate",
      "medical",
      "beauty",
      "construction",
      "design",
      "fitness",
      "dental",
      "cosmetic",
      // Style keywords
      "modern",
      "classic",
      "elegant",
      "bold",
      "minimal",
      "glassmorphic",
      "neon"
    ],
    useCases: [
      "portfolio",
      "case-studies",
      "transformations",
      "comparisons",
      "renovations",
      "medical",
      "beauty",
      "real-estate",
      "product-showcase",
      "photography",
      "editing",
      "design-process"
    ],
    styles: [
      "modern",
      "classic",
      "elegant",
      "bold",
      "minimal",
      "glassmorphic",
      "neon"
    ],
    variants: [
      "standard",
      "minimal",
      "detailed",
      "split",
      "overlay",
      "spotlight",
      "reveal"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [
      "nx-sections-portfolio"
    ],
    intents: [
      "Add before after slider",
      "Create comparison slider",
      "Add image comparison",
      "Create transformation showcase",
      "Add renovation gallery",
      "Create split view",
      "Add contrast slider",
      "Create reveal effect",
      "Add progress comparison",
      "Create makeover showcase",
      "Add results display",
      "Create case study slider"
    ],
    industries: [
      "photography",
      "real-estate",
      "medical",
      "beauty",
      "fitness",
      "construction",
      "renovation",
      "design",
      "dental",
      "cosmetic",
      "automotive",
      "cleaning",
      "restoration",
      "landscaping"
    ]
  },
  // Template & Rendering
  template: beforeAfterTemplate,
  // Default Props
  defaultProps: {
    item: {
      beforeImage: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800",
      afterImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      beforeLabel: "Before",
      afterLabel: "After",
      title: "Home Renovation",
      description: "Complete interior transformation",
      alt: "Home renovation comparison",
      initialPosition: 50,
      enableZoom: false
    },
    variant: "standard",
    style: "modern",
    orientation: "horizontal",
    handleStyle: "circle",
    mode: "slider",
    showLabels: true,
    labelPosition: "top",
    keyboard: true,
    touch: true,
    animationSpeed: 300,
    aspectRatio: "16:9",
    maxWidth: "lg",
    rounded: "lg",
    shadow: "lg",
    padding: "md",
    responsive: {
      mobile: {
        orientation: "horizontal",
        showLabels: true,
        handleStyle: "line"
      },
      tablet: {
        maxWidth: "lg"
      }
    }
  },
  // Variants Configuration
  variants: beforeAfterVariants,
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
  requiredProps: ["item"],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "Transformation Gallery",
      description: "See the incredible before and after results",
      item: {
        beforeImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200",
        afterImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
        beforeLabel: "Original",
        afterLabel: "Enhanced",
        title: "Professional Photo Editing",
        description: "Color grading and retouching showcase",
        alt: "Photo editing comparison",
        initialPosition: 30,
        enableZoom: true,
        stats: {
          before: [
            { label: "Brightness", value: "60%" },
            { label: "Contrast", value: "40%" },
            { label: "Saturation", value: "30%" }
          ],
          after: [
            { label: "Brightness", value: "85%" },
            { label: "Contrast", value: "70%" },
            { label: "Saturation", value: "60%" }
          ]
        }
      },
      items: [
        {
          beforeImage: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600",
          afterImage: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=600",
          beforeLabel: "Before",
          afterLabel: "After",
          title: "Kitchen Renovation",
          initialPosition: 40
        },
        {
          beforeImage: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600",
          afterImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600",
          beforeLabel: "Before",
          afterLabel: "After",
          title: "Living Room Makeover",
          initialPosition: 60
        }
      ],
      variant: "detailed",
      style: "glassmorphic",
      orientation: "horizontal",
      handleStyle: "arrow",
      showLabels: true,
      labelPosition: "overlay",
      keyboard: true,
      touch: true,
      aspectRatio: "16:9",
      maxWidth: "xl",
      rounded: "xl",
      shadow: "xl",
      gallery: {
        enabled: true,
        columns: 2,
        gap: "normal"
      },
      cta: {
        text: "View All Projects",
        href: "/portfolio"
      }
    },
    containerClasses: "min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950",
    description: "Interactive comparison slider perfect for showcasing transformations and improvements"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["before-after", "comparison", "slider", "interactive", "transformation", "media"]
};
var before_after_default = beforeAfterComponent;

// media/gallery-bento/variants.ts
var layoutPresets = {
  bento: {
    name: "Classic Bento",
    description: "Japanese bento box inspired layout",
    columns: 4,
    pattern: [
      "large",
      "small",
      "small",
      "tall",
      "small",
      "small",
      "small",
      "wide",
      "wide",
      "small",
      "small",
      "large"
    ]
  },
  magazine: {
    name: "Magazine Layout",
    description: "Editorial magazine style",
    columns: 3,
    pattern: [
      "featured",
      "tall",
      "small",
      "small",
      "tall",
      "small",
      "wide",
      "wide",
      "small",
      "small",
      "small",
      "small"
    ]
  },
  mosaic: {
    name: "Mosaic Pattern",
    description: "Artistic mosaic arrangement",
    columns: 5,
    pattern: [
      "small",
      "medium",
      "small",
      "small",
      "tall",
      "small",
      "medium",
      "wide",
      "wide",
      "tall",
      "wide",
      "wide",
      "small",
      "small",
      "small",
      "medium",
      "medium",
      "small",
      "medium",
      "small"
    ]
  },
  dashboard: {
    name: "Dashboard Grid",
    description: "Analytics dashboard layout",
    columns: 4,
    pattern: [
      "wide",
      "wide",
      "small",
      "small",
      "tall",
      "medium",
      "medium",
      "small",
      "tall",
      "small",
      "small",
      "small",
      "wide",
      "wide",
      "wide",
      "wide"
    ]
  },
  pinterest: {
    name: "Pinterest Style",
    description: "Masonry pinterest layout",
    columns: 4,
    pattern: []
    // Dynamic height based on content
  }
};
var sizeConfigs = {
  small: "col-span-1 row-span-1",
  medium: "col-span-2 row-span-2",
  large: "col-span-2 row-span-2 lg:col-span-3 lg:row-span-3",
  tall: "col-span-1 row-span-2 lg:col-span-1 lg:row-span-3",
  wide: "col-span-2 row-span-1 lg:col-span-3 lg:row-span-1",
  featured: "col-span-2 row-span-2 lg:col-span-4 lg:row-span-4"
};
var cardStyleVariants = {
  solid: {
    base: "bg-card text-card-foreground",
    hover: "hover:shadow-2xl hover:scale-[1.02]",
    border: "border border-border",
    overlay: "bg-gradient-to-t from-black/60 via-black/20 to-transparent"
  },
  glass: {
    base: "backdrop-blur-xl bg-white/10 dark:bg-black/10",
    hover: "hover:bg-white/20 dark:hover:bg-black/20 hover:shadow-xl",
    border: "border border-white/20 dark:border-white/10",
    overlay: "bg-gradient-to-t from-black/80 via-black/40 to-transparent backdrop-blur-sm"
  },
  gradient: {
    base: "bg-gradient-to-br",
    hover: "hover:shadow-2xl hover:scale-[1.02]",
    border: "",
    overlay: "bg-gradient-to-t from-black/70 via-transparent to-transparent"
  },
  neumorphic: {
    base: `bg-background
      shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]
      dark:shadow-[20px_20px_60px_#0a0a0a,-20px_-20px_60px_#2a2a2a]`,
    hover: "hover:shadow-inner",
    border: "",
    overlay: "bg-gradient-to-t from-black/50 to-transparent"
  },
  minimal: {
    base: "bg-transparent",
    hover: "hover:bg-muted/50",
    border: "",
    overlay: "bg-gradient-to-t from-white/90 to-transparent dark:from-black/90"
  },
  bordered: {
    base: "bg-card",
    hover: "hover:border-primary hover:shadow-lg",
    border: "border-2 border-border",
    overlay: "bg-gradient-to-t from-black/60 to-transparent"
  }
};
var hoverEffects = {
  zoom: `
    transition-all duration-300 ease-out
    hover:scale-105 hover:z-10
  `,
  tilt: `
    transition-all duration-300 ease-out
    hover:rotate-1 hover:scale-105 hover:z-10
    hover:[transform:perspective(1000px)_rotateX(10deg)_rotateY(-10deg)]
  `,
  fade: `
    transition-all duration-300 ease-out
    hover:opacity-90
  `,
  blur: `
    transition-all duration-300 ease-out
    hover:blur-[2px] hover:brightness-110
  `,
  slide: `
    transition-all duration-300 ease-out
    hover:-translate-y-2 hover:shadow-2xl
  `,
  none: ""
};
var gridConfigs = {
  bento: {
    container: "grid gap-4 lg:gap-6 auto-rows-[120px] lg:auto-rows-[150px]",
    columns: {
      mobile: "grid-cols-2",
      tablet: "sm:grid-cols-3",
      desktop: "lg:grid-cols-4 xl:grid-cols-5"
    }
  },
  masonry: {
    container: "columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 lg:gap-6",
    item: "break-inside-avoid mb-4 lg:mb-6"
  },
  magazine: {
    container: "grid gap-4 lg:gap-6 auto-rows-[100px] lg:auto-rows-[120px]",
    columns: {
      mobile: "grid-cols-2",
      tablet: "sm:grid-cols-3",
      desktop: "lg:grid-cols-4"
    }
  },
  mosaic: {
    container: "grid gap-2 lg:gap-3 auto-rows-[80px] lg:auto-rows-[100px]",
    columns: {
      mobile: "grid-cols-3",
      tablet: "sm:grid-cols-4",
      desktop: "lg:grid-cols-5 xl:grid-cols-6"
    }
  },
  dashboard: {
    container: "grid gap-4 lg:gap-6 auto-rows-[100px] lg:auto-rows-[120px]",
    columns: {
      mobile: "grid-cols-2",
      tablet: "sm:grid-cols-3",
      desktop: "lg:grid-cols-4"
    }
  },
  pinterest: {
    container: "columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-4",
    item: "break-inside-avoid mb-4"
  }
};
var themeVariants = {
  light: {
    container: "bg-background",
    text: "text-foreground",
    muted: "text-muted-foreground"
  },
  dark: {
    container: "bg-background dark",
    text: "text-foreground",
    muted: "text-muted-foreground"
  },
  gradient: {
    container: "bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5",
    text: "text-foreground",
    muted: "text-muted-foreground"
  },
  neon: {
    container: "bg-black",
    text: "text-white",
    muted: "text-gray-400"
  },
  monochrome: {
    container: "bg-gray-50 dark:bg-gray-900",
    text: "text-gray-900 dark:text-gray-100",
    muted: "text-gray-600 dark:text-gray-400"
  },
  auto: {
    container: "",
    text: "text-foreground",
    muted: "text-muted-foreground"
  }
};
var animations = `
  @keyframes fade-in {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes scale-in {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes slide-up {
    from {
      opacity: 0;
      transform: translateY(40px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes rotate-in {
    from {
      opacity: 0;
      transform: rotate(-10deg) scale(0.9);
    }
    to {
      opacity: 1;
      transform: rotate(0) scale(1);
    }
  }
  
  @keyframes cascade {
    0% {
      opacity: 0;
      transform: translateY(30px) scale(0.95);
    }
    50% {
      opacity: 0.5;
      transform: translateY(15px) scale(0.98);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  
  @keyframes wave {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
  
  .animate-fade-in {
    animation: fade-in 0.6s ease-out forwards;
    opacity: 0;
  }
  
  .animate-scale-in {
    animation: scale-in 0.5s ease-out forwards;
    opacity: 0;
  }
  
  .animate-slide-up {
    animation: slide-up 0.7s ease-out forwards;
    opacity: 0;
  }
  
  .animate-rotate-in {
    animation: rotate-in 0.6s ease-out forwards;
    opacity: 0;
  }
  
  .animate-cascade {
    animation: cascade 0.8s ease-out forwards;
    opacity: 0;
  }
  
  .animate-wave {
    animation: wave 3s ease-in-out infinite;
  }
  
  /* Stagger animation delays */
  .stagger-1 { animation-delay: 50ms; }
  .stagger-2 { animation-delay: 100ms; }
  .stagger-3 { animation-delay: 150ms; }
  .stagger-4 { animation-delay: 200ms; }
  .stagger-5 { animation-delay: 250ms; }
  .stagger-6 { animation-delay: 300ms; }
  .stagger-7 { animation-delay: 350ms; }
  .stagger-8 { animation-delay: 400ms; }
  
  /* 3D Tilt effect */
  .tilt-3d {
    transform-style: preserve-3d;
    transform: perspective(1000px);
  }
  
  .tilt-3d:hover {
    transform: perspective(1000px) rotateX(10deg) rotateY(-10deg) scale(1.05);
  }
  
  /* Parallax layers */
  .parallax-layer {
    transform: translateZ(0);
    will-change: transform;
  }
  
  .parallax-layer-1 { transform: translateZ(-1px) scale(1.1); }
  .parallax-layer-2 { transform: translateZ(-2px) scale(1.2); }
  .parallax-layer-3 { transform: translateZ(-3px) scale(1.3); }
`;
var filterStyles = {
  tabs: "flex gap-1 p-1 bg-muted rounded-lg",
  pills: "flex flex-wrap gap-2",
  dropdown: "relative inline-block",
  minimal: "flex gap-4 border-b border-border pb-2"
};
var lightboxStyles = {
  modal: "fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md",
  fullscreen: "fixed inset-0 z-50 bg-black",
  sidebar: "fixed right-0 top-0 bottom-0 w-full lg:w-1/2 z-50 bg-background",
  minimal: "fixed inset-0 z-50 flex items-center justify-center bg-white/95 dark:bg-black/95"
};
var bentoGalleryVariants = {
  layouts: layoutPresets,
  sizes: sizeConfigs,
  cardStyles: cardStyleVariants,
  hoverEffects,
  grids: gridConfigs,
  themes: themeVariants,
  filters: filterStyles,
  lightbox: lightboxStyles,
  animations
};

// media/gallery-bento/template.ts
function getIconSVG(iconName) {
  const icons = {
    "image": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>',
    "video": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>',
    "quote": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>',
    "stats": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>',
    "play": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    "expand": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>',
    "heart": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>',
    "share": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9.032 4.026a3 3 0 10-4.026 4.026 3 3 0 004.026-4.026zM9.032 8.658a3 3 0 10-4.026-4.026 3 3 0 004.026 4.026z"/>',
    "download": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>',
    "filter": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>',
    "search": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>'
  };
  return icons[iconName] || icons.image;
}
function generateBentoItem(item, index, cardStyle, hoverEffect, showOptions, animation, radius) {
  const {
    type,
    src,
    thumbnail,
    alt,
    title,
    description,
    content,
    author,
    value,
    label,
    icon,
    span,
    size = "medium",
    background,
    gradient,
    textColor,
    tags,
    href,
    target = "_self",
    className = "",
    featured,
    overlay,
    actions
  } = item;
  const sizeClass = sizeConfigs[size] || sizeConfigs.medium;
  const animationClass = animation?.enabled ? `animate-${animation.type || "fade"}-in stagger-${Math.min(index + 1, 8)}` : "";
  const radiusClasses = {
    none: "",
    sm: "rounded",
    md: "rounded-lg",
    lg: "rounded-xl",
    xl: "rounded-2xl",
    full: "rounded-3xl"
  };
  const itemClasses = [
    sizeClass,
    cardStyle.base,
    cardStyle.border,
    hoverEffect,
    radiusClasses[radius] || radiusClasses.lg,
    "relative overflow-hidden group cursor-pointer",
    featured ? "ring-2 ring-primary shadow-2xl z-10" : "",
    animationClass,
    className
  ].filter(Boolean).join(" ");
  const gradientStyle = gradient ? `background: linear-gradient(135deg, ${gradient[0]}, ${gradient[1]});` : background ? `background: ${background};` : "";
  let itemContent = "";
  switch (type) {
    case "image":
      itemContent = `
        <img src="${src}" 
             alt="${alt || title || "Gallery image"}" 
             class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
             loading="lazy" />
      `;
      break;
    case "video":
      itemContent = `
        <div class="relative w-full h-full">
          ${thumbnail ? `
            <img src="${thumbnail}" 
                 alt="${alt || title || "Video thumbnail"}" 
                 class="w-full h-full object-cover"
                 loading="lazy" />
          ` : `
            <video src="${src}" 
                   class="w-full h-full object-cover"
                   muted
                   loop
                   ${animation?.hover ? 'onmouseenter="this.play()" onmouseleave="this.pause()"' : ""}>
            </video>
          `}
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
              <svg class="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                ${getIconSVG("play")}
              </svg>
            </div>
          </div>
        </div>
      `;
      break;
    case "text":
      itemContent = `
        <div class="p-6 h-full flex flex-col justify-center">
          ${icon ? `
            <div class="mb-4">
              <svg class="w-12 h-12 ${textColor || "text-primary"}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${getIconSVG(icon)}
              </svg>
            </div>
          ` : ""}
          ${title ? `<h3 class="text-xl font-bold mb-2 ${textColor || "text-foreground"}">${title}</h3>` : ""}
          ${content ? `<p class="${textColor || "text-muted-foreground"}">${content}</p>` : ""}
        </div>
      `;
      break;
    case "quote":
      itemContent = `
        <div class="p-6 h-full flex flex-col justify-center ${textColor || "text-foreground"}">
          <svg class="w-8 h-8 mb-4 opacity-30" fill="currentColor" viewBox="0 0 32 32">
            <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z"/>
          </svg>
          <blockquote class="text-lg italic mb-4">"${content}"</blockquote>
          ${author ? `<cite class="text-sm opacity-70">\u2014 ${author}</cite>` : ""}
        </div>
      `;
      break;
    case "stat":
      itemContent = `
        <div class="p-6 h-full flex flex-col justify-center items-center text-center">
          ${icon ? `
            <svg class="w-12 h-12 mb-4 ${textColor || "text-primary"}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              ${getIconSVG(icon)}
            </svg>
          ` : ""}
          <div class="text-4xl font-bold mb-2 ${textColor || "text-foreground"}">${value}</div>
          ${label ? `<div class="text-sm ${textColor || "text-muted-foreground"}">${label}</div>` : ""}
        </div>
      `;
      break;
    case "icon":
      itemContent = `
        <div class="p-6 h-full flex items-center justify-center">
          <svg class="w-1/2 h-1/2 ${textColor || "text-primary"} group-hover:scale-110 transition-transform" 
               fill="none" stroke="currentColor" viewBox="0 0 24 24">
            ${getIconSVG(icon || "image")}
          </svg>
        </div>
      `;
      break;
    default:
      itemContent = `
        <div class="p-6 h-full">
          ${src ? `
            <img src="${src}" 
                 alt="${alt || title || ""}" 
                 class="w-full h-32 object-cover rounded mb-4"
                 loading="lazy" />
          ` : ""}
          ${title ? `<h3 class="text-lg font-bold mb-2 ${textColor || "text-foreground"}">${title}</h3>` : ""}
          ${description ? `<p class="text-sm ${textColor || "text-muted-foreground"}">${description}</p>` : ""}
        </div>
      `;
  }
  const wrapperTag = href ? "a" : "div";
  const wrapperAttrs = href ? `href="${href}" target="${target}"` : "";
  return `
    <${wrapperTag} ${wrapperAttrs}
                   class="${itemClasses}"
                   style="${gradientStyle}"
                   data-bento-item="${index}"
                   data-bento-type="${type}"
                   ${featured ? 'data-featured="true"' : ""}>
      
      <!-- Content -->
      ${itemContent}
      
      <!-- Overlay -->
      ${overlay?.show ? `
        <div class="absolute inset-0 ${cardStyle.overlay} opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          ${showOptions.showTitles && title ? `
            <h3 class="text-white text-xl font-bold mb-2">${title}</h3>
          ` : ""}
          ${showOptions.showDescriptions && description ? `
            <p class="text-white/90 text-sm mb-3">${description}</p>
          ` : ""}
          ${showOptions.showTags && tags && tags.length > 0 ? `
            <div class="flex flex-wrap gap-2 mb-3">
              ${tags.map((tag) => `
                <span class="text-xs px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white">
                  ${tag}
                </span>
              `).join("")}
            </div>
          ` : ""}
          ${actions && actions.length > 0 ? `
            <div class="flex gap-2">
              ${actions.map((action) => `
                <button class="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors"
                        title="${action.label}">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    ${getIconSVG(action.icon)}
                  </svg>
                </button>
              `).join("")}
            </div>
          ` : ""}
        </div>
      ` : ""}
      
      <!-- Quick Actions (always visible) -->
      ${type === "image" || type === "video" ? `
        <div class="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button class="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors shadow-lg"
                  data-action="expand"
                  title="Expand">
            <svg class="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              ${getIconSVG("expand")}
            </svg>
          </button>
        </div>
      ` : ""}
    </${wrapperTag}>
  `;
}
function generateFilters(filter, items) {
  if (!filter?.enabled) return "";
  const { categories = [], style = "pills", position = "top", search, sort } = filter;
  const allTags = categories.length > 0 ? categories : [...new Set(items.flatMap((item) => item.tags || []))];
  const filterClass = filterStyles[style] || filterStyles.pills;
  return `
    <div class="mb-8 ${position === "left" ? "lg:fixed lg:left-4 lg:top-1/2 lg:-translate-y-1/2" : ""}">
      <div class="flex flex-wrap items-center gap-4">
        ${search ? `
          <div class="relative flex-1 max-w-xs">
            <input type="text" 
                   placeholder="Search gallery..." 
                   class="w-full px-4 py-2 pl-10 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                   data-search-input />
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              ${getIconSVG("search")}
            </svg>
          </div>
        ` : ""}
        
        <div class="${filterClass}">
          <button class="px-4 py-2 rounded-lg bg-primary text-primary-foreground" 
                  data-filter="all">
            All
          </button>
          ${allTags.map((tag) => `
            <button class="px-4 py-2 rounded-lg hover:bg-muted transition-colors" 
                    data-filter="${tag}">
              ${tag}
            </button>
          `).join("")}
        </div>
        
        ${sort ? `
          <select class="px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  data-sort-select>
            <option value="default">Default</option>
            <option value="title">Title</option>
            <option value="date">Date</option>
            <option value="random">Random</option>
          </select>
        ` : ""}
      </div>
    </div>
  `;
}
function generateLightbox(lightbox) {
  if (!lightbox?.enabled) return "";
  const { style = "modal", showThumbnails, showCaptions, enableZoom, enableDownload, enableShare } = lightbox;
  const lightboxClass = lightboxStyles[style] || lightboxStyles.modal;
  return `
    <div class="${lightboxClass} hidden" data-lightbox>
      <div class="relative w-full h-full flex items-center justify-center p-4">
        <!-- Close button -->
        <button class="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors z-10"
                data-lightbox-close>
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
        
        <!-- Navigation -->
        <button class="absolute left-4 p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                data-lightbox-prev>
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
        <button class="absolute right-4 p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                data-lightbox-next>
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </button>
        
        <!-- Content -->
        <div class="max-w-7xl max-h-full" data-lightbox-content>
          <!-- Dynamic content will be inserted here -->
        </div>
        
        <!-- Controls -->
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          ${enableZoom ? `
            <button class="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                    data-lightbox-zoom>
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/>
              </svg>
            </button>
          ` : ""}
          ${enableDownload ? `
            <button class="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                    data-lightbox-download>
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${getIconSVG("download")}
              </svg>
            </button>
          ` : ""}
          ${enableShare ? `
            <button class="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                    data-lightbox-share>
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${getIconSVG("share")}
              </svg>
            </button>
          ` : ""}
        </div>
        
        <!-- Thumbnails -->
        ${showThumbnails ? `
          <div class="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2 max-w-full overflow-x-auto p-2"
               data-lightbox-thumbnails>
            <!-- Dynamic thumbnails will be inserted here -->
          </div>
        ` : ""}
      </div>
    </div>
  `;
}
var bentoGalleryTemplate = (props) => {
  const {
    title,
    subtitle,
    tagline,
    items,
    layout = { type: "bento" },
    animation = { enabled: true, type: "stagger" },
    filter,
    lightbox,
    cardStyle = "glass",
    theme = "light",
    radius = "lg",
    shadow = "lg",
    showTitles = true,
    showDescriptions = true,
    showTags = true,
    lazyLoad = true,
    maxItems,
    showLoadMore = true,
    containerClassName = "",
    itemClassName = "",
    sectionId = "gallery",
    backgroundPattern = "none",
    enable3D = false,
    cursorStyle = "pointer",
    className = ""
  } = props;
  const cardStyleConfig = cardStyleVariants[cardStyle] || cardStyleVariants.glass;
  const themeStyle = themeVariants[theme] || themeVariants.light;
  const gridConfig = gridConfigs[layout.type] || gridConfigs.bento;
  const hoverEffect = items[0]?.hoverEffect ? hoverEffects[items[0].hoverEffect] : hoverEffects.zoom;
  const displayItems = maxItems ? items.slice(0, maxItems) : items;
  const containerClasses = [
    themeStyle.container,
    containerClassName,
    className
  ].filter(Boolean).join(" ");
  const gridClasses = layout.type === "masonry" || layout.type === "pinterest" ? gridConfig.container : [
    gridConfig.container,
    gridConfig.columns.mobile,
    gridConfig.columns.tablet,
    gridConfig.columns.desktop
  ].join(" ");
  const showOptions = {
    showTitles,
    showDescriptions,
    showTags
  };
  return `
    <!-- Bento Gallery Section -->
    <section id="${sectionId}"
             class="${containerClasses} px-4 sm:px-6 lg:px-8 py-16 lg:py-24"
             data-nexite-component="gallery-bento"
             data-nexite-layout="${layout.type}"
             data-nexite-version="1.0.0"
             style="cursor: ${cursorStyle}"
             role="region"
             aria-label="Gallery">
      
      <!-- Header -->
      ${title || subtitle || tagline ? `
        <div class="text-center mb-12 lg:mb-16">
          ${tagline ? `
            <p class="text-sm font-medium text-primary uppercase tracking-wide mb-2">
              ${tagline}
            </p>
          ` : ""}
          
          ${title ? `
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold ${themeStyle.text} mb-4">
              ${title}
            </h2>
          ` : ""}
          
          ${subtitle ? `
            <p class="text-lg sm:text-xl ${themeStyle.muted} max-w-3xl mx-auto">
              ${subtitle}
            </p>
          ` : ""}
        </div>
      ` : ""}
      
      <!-- Filters -->
      ${generateFilters(filter, items)}
      
      <!-- Gallery Grid -->
      <div class="${gridClasses} ${enable3D ? "perspective-[1000px]" : ""}"
           data-bento-grid>
        ${displayItems.map(
    (item, index) => generateBentoItem(
      item,
      index,
      cardStyleConfig,
      hoverEffect,
      showOptions,
      animation,
      radius
    )
  ).join("")}
      </div>
      
      <!-- Load More -->
      ${showLoadMore && maxItems && items.length > maxItems ? `
        <div class="text-center mt-12">
          <button class="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  data-load-more>
            Load More
          </button>
        </div>
      ` : ""}
      
      <!-- Lightbox -->
      ${generateLightbox(lightbox)}
    </section>
    
    <!-- Styles and Animations -->
    <style>
      ${animations}
      
      /* Custom grid auto-flow */
      [data-nexite-layout="bento"] [data-bento-grid] {
        grid-auto-flow: ${layout.autoFlow || "dense"};
      }
      
      /* 3D perspective for items */
      ${enable3D ? `
        [data-bento-item] {
          transform-style: preserve-3d;
          transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
        }
        
        [data-bento-item]:hover {
          transform: perspective(1000px) rotateX(5deg) rotateY(-5deg) translateZ(50px);
        }
      ` : ""}
      
      /* Parallax scrolling */
      ${animation?.parallax ? `
        [data-bento-item] {
          transform: translateY(var(--parallax-offset, 0));
          transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
        }
      ` : ""}
      
      /* Custom cursor */
      ${cursorStyle === "zoom" ? `
        [data-bento-item] {
          cursor: zoom-in;
        }
      ` : ""}
      
      /* Responsive columns override */
      @media (max-width: 640px) {
        [data-nexite-layout="bento"] [data-bento-grid] {
          grid-template-columns: repeat(2, 1fr) !important;
        }
        
        [data-bento-item] {
          grid-column: span 1 !important;
          grid-row: span 1 !important;
        }
        
        [data-bento-item][data-featured="true"] {
          grid-column: span 2 !important;
          grid-row: span 2 !important;
        }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        .backdrop-blur-xl {
          backdrop-filter: none;
          background: hsl(var(--card)) !important;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        [data-bento-item],
        .animate-fade-in,
        .animate-scale-in,
        .animate-slide-up,
        .animate-rotate-in,
        .animate-cascade {
          animation: none !important;
          transition: none !important;
        }
      }
    </style>
    
    <!-- Interactive Scripts -->
    <script>
      (function() {
        // Filter functionality
        const filterBtns = document.querySelectorAll('[data-filter]');
        const items = document.querySelectorAll('[data-bento-item]');
        
        filterBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            
            // Update active state
            filterBtns.forEach(b => b.classList.remove('bg-primary', 'text-primary-foreground'));
            btn.classList.add('bg-primary', 'text-primary-foreground');
            
            // Filter items
            items.forEach(item => {
              if (filter === 'all') {
                item.style.display = '';
              } else {
                // Implementation would check item tags
                item.style.display = '';
              }
            });
          });
        });
        
        // Lightbox functionality
        const lightbox = document.querySelector('[data-lightbox]');
        const expandBtns = document.querySelectorAll('[data-action="expand"]');
        const closeBtn = document.querySelector('[data-lightbox-close]');
        
        expandBtns.forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            lightbox?.classList.remove('hidden');
          });
        });
        
        closeBtn?.addEventListener('click', () => {
          lightbox?.classList.add('hidden');
        });
        
        // Parallax effect
        ${animation?.parallax ? `
          window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            items.forEach((item, index) => {
              const speed = 0.5 + (index * 0.1);
              item.style.setProperty('--parallax-offset', \`\${scrollY * speed * 0.1}px\`);
            });
          });
        ` : ""}
        
        // Load more functionality
        const loadMoreBtn = document.querySelector('[data-load-more]');
        loadMoreBtn?.addEventListener('click', () => {
          // Implementation would load more items
          console.log('Load more items');
        });
      })();
    </script>
  `.trim();
};

// media/gallery-bento/index.ts
var bentoGalleryComponent = {
  // Basic Information
  id: "nx-media-gallery-bento",
  label: "Bento Gallery",
  category: "media",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="7" height="7"/>
    <rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/>
  </svg>`,
  description: "Modern bento-box style gallery with creative layouts",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A sophisticated gallery component with bento-box inspired layouts including bento, masonry, magazine, mosaic, dashboard, and pinterest styles. Features mixed media support (images, videos, text, quotes, stats, icons), glassmorphism and gradient cards, advanced filtering and search, lightbox functionality, lazy loading, parallax effects, and 3D transforms. Perfect for portfolios, showcases, dashboards, and creative galleries.",
    keywords: [
      // Primary keywords
      "bento",
      "gallery",
      "masonry",
      "pinterest",
      "portfolio",
      "showcase",
      "grid",
      "media",
      "images",
      "photos",
      // Layout keywords
      "bento-box",
      "bento-grid",
      "masonry-layout",
      "magazine-layout",
      "mosaic-grid",
      "dashboard-grid",
      "pinterest-style",
      "creative-grid",
      // Media keywords
      "mixed-media",
      "images",
      "videos",
      "text-cards",
      "quotes",
      "statistics",
      "icons",
      "multimedia",
      "rich-content",
      // Feature keywords
      "filtering",
      "search",
      "lightbox",
      "lazy-loading",
      "infinite-scroll",
      "parallax",
      "3d-effects",
      "hover-animations",
      "responsive-grid",
      // Style keywords
      "glassmorphism",
      "gradient",
      "minimal",
      "neon",
      "modern",
      "creative",
      "artistic",
      "professional",
      "elegant",
      // Business keywords
      "portfolio-gallery",
      "project-showcase",
      "work-samples",
      "case-studies",
      "product-gallery",
      "art-gallery",
      "photo-grid"
    ],
    useCases: [
      "portfolio",
      "gallery",
      "showcase",
      "dashboard",
      "magazine",
      "pinterest",
      "art-gallery",
      "photography",
      "products",
      "case-studies",
      "projects",
      "creative",
      "agency"
    ],
    styles: [
      "bento",
      "masonry",
      "mosaic",
      "glass",
      "gradient",
      "minimal",
      "neon",
      "modern",
      "creative",
      "professional"
    ],
    variants: [
      "bento",
      "masonry",
      "magazine",
      "mosaic",
      "dashboard",
      "pinterest",
      "solid",
      "glass",
      "gradient",
      "neumorphic",
      "minimal",
      "bordered"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [
      "nx-sections-portfolio"
    ],
    intents: [
      "I need a bento gallery",
      "Create portfolio gallery",
      "Add masonry layout",
      "Build pinterest gallery",
      "Make magazine layout",
      "Show dashboard grid",
      "Display art gallery",
      "Create photo showcase",
      "Add mixed media gallery",
      "Build creative grid",
      "Show project portfolio",
      "Add image gallery with filters"
    ],
    industries: [
      "creative",
      "agency",
      "photography",
      "design",
      "art",
      "portfolio",
      "media",
      "publishing",
      "ecommerce",
      "technology",
      "architecture",
      "fashion",
      "marketing",
      "education"
    ]
  },
  // Template & Rendering
  template: bentoGalleryTemplate,
  // Default Props
  defaultProps: {
    title: "Gallery Showcase",
    subtitle: "Explore our collection of creative works",
    layout: {
      type: "bento",
      columns: { mobile: 2, tablet: 3, desktop: 4 },
      gap: "md",
      autoFlow: "dense"
    },
    animation: {
      enabled: true,
      type: "stagger",
      stagger: 100,
      hover: true
    },
    cardStyle: "glass",
    theme: "light",
    radius: "lg",
    shadow: "lg",
    showTitles: true,
    showDescriptions: true,
    showTags: true,
    lazyLoad: true,
    cursorStyle: "pointer",
    items: [
      {
        id: "1",
        type: "image",
        src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600",
        alt: "Abstract Art",
        title: "Creative Design",
        description: "Exploring abstract concepts",
        size: "large",
        featured: true,
        hoverEffect: "zoom",
        overlay: { show: true }
      },
      {
        id: "2",
        type: "stat",
        value: "100+",
        label: "Projects",
        icon: "stats",
        size: "small",
        gradient: ["#667eea", "#764ba2"]
      },
      {
        id: "3",
        type: "image",
        src: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=400",
        alt: "Architecture",
        title: "Modern Building",
        size: "tall",
        overlay: { show: true }
      },
      {
        id: "4",
        type: "quote",
        content: "Design is thinking made visual",
        author: "Saul Bass",
        size: "medium",
        gradient: ["#f093fb", "#f5576c"],
        textColor: "white"
      },
      {
        id: "5",
        type: "image",
        src: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400",
        alt: "Gradient",
        title: "Color Study",
        size: "small",
        overlay: { show: true }
      },
      {
        id: "6",
        type: "text",
        title: "Innovation",
        content: "Pushing boundaries",
        icon: "rocket",
        size: "small",
        background: "#f3f4f6"
      }
    ]
  },
  // Variants Configuration
  variants: bentoGalleryVariants,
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
      title: "Creative Portfolio",
      subtitle: "A curated collection of our best work",
      tagline: "Featured Projects",
      layout: {
        type: "bento",
        columns: { mobile: 2, tablet: 3, desktop: 4 },
        gap: "lg",
        autoFlow: "dense"
      },
      cardStyle: "glass",
      theme: "gradient",
      radius: "xl",
      animation: {
        enabled: true,
        type: "stagger",
        stagger: 150,
        hover: true,
        parallax: true
      },
      filter: {
        enabled: true,
        categories: ["Design", "Development", "Photography"],
        style: "pills"
      },
      lightbox: {
        enabled: true,
        style: "modal",
        showCaptions: true,
        enableZoom: true
      },
      items: [
        {
          id: "1",
          type: "image",
          src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
          title: "Abstract Masterpiece",
          description: "Award-winning design",
          size: "featured",
          tags: ["Design"],
          featured: true,
          overlay: { show: true }
        },
        {
          id: "2",
          type: "stat",
          value: "500+",
          label: "Happy Clients",
          icon: "heart",
          size: "small",
          gradient: ["#f093fb", "#f5576c"]
        },
        {
          id: "3",
          type: "video",
          thumbnail: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600",
          title: "Product Demo",
          size: "wide",
          tags: ["Development"],
          overlay: { show: true }
        },
        {
          id: "4",
          type: "quote",
          content: "Exceptional creativity and attention to detail",
          author: "Client Review",
          size: "medium",
          gradient: ["#4facfe", "#00f2fe"],
          textColor: "white"
        }
      ]
    },
    containerClasses: "min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50",
    description: "A modern bento-box gallery with glassmorphism cards and smooth animations"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["gallery", "bento", "masonry", "portfolio", "media", "creative", "modern"]
};
var gallery_bento_default = bentoGalleryComponent;

export { before_after_default as beforeAfter, gallery_bento_default as galleryBento };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map