// interactive/animated-counter/variants.ts
var layoutVariants = {
  single: {
    container: "flex items-center justify-center",
    item: "text-center",
    number: "block",
    label: "block mt-2",
    description: "block mt-1",
    icon: "mb-4",
    progress: "mt-4"
  },
  inline: {
    container: "flex flex-wrap items-center justify-center gap-8",
    item: "flex items-center gap-3",
    number: "inline-block",
    label: "inline-block",
    description: "hidden",
    icon: "",
    progress: ""
  },
  grid: {
    container: "grid gap-6",
    item: "text-center p-6",
    number: "block",
    label: "block mt-3",
    description: "block mt-2",
    icon: "mb-4",
    progress: "mt-4"
  },
  cards: {
    container: "grid gap-6",
    item: "bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg text-center",
    number: "block",
    label: "block mt-3",
    description: "block mt-2",
    icon: "mb-4",
    progress: "mt-4"
  },
  stacked: {
    container: "space-y-6",
    item: "flex items-center justify-between p-4",
    number: "text-right",
    label: "text-left",
    description: "text-left text-sm mt-1",
    icon: "mr-4",
    progress: "absolute bottom-0 left-0 w-full"
  },
  horizontal: {
    container: "flex overflow-x-auto gap-6 snap-x snap-mandatory pb-4",
    item: "flex-shrink-0 snap-center text-center min-w-[200px]",
    number: "block",
    label: "block mt-2",
    description: "block mt-1",
    icon: "mb-3",
    progress: "mt-3"
  },
  circular: {
    container: "grid gap-8",
    item: "relative",
    number: "absolute inset-0 flex items-center justify-center",
    label: "text-center mt-4",
    description: "text-center mt-2",
    icon: "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2",
    progress: "svg-circular"
  },
  dashboard: {
    container: "grid gap-4",
    item: "bg-white dark:bg-gray-800 rounded-lg p-4 flex items-start justify-between",
    number: "text-2xl font-bold",
    label: "text-sm text-gray-600 dark:text-gray-400",
    description: "text-xs text-gray-500 dark:text-gray-500 mt-1",
    icon: "p-2 rounded-lg bg-gray-100 dark:bg-gray-700",
    progress: "h-1 bg-gray-200 dark:bg-gray-700 rounded-full mt-3"
  }
};
var styleVariants = {
  modern: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    item: "",
    number: "text-gray-900 dark:text-white font-bold",
    label: "text-gray-700 dark:text-gray-300 font-medium",
    description: "text-gray-500 dark:text-gray-400",
    icon: "text-blue-600 dark:text-blue-400",
    progress: "bg-blue-600 dark:bg-blue-400",
    progressBg: "bg-gray-200 dark:bg-gray-700"
  },
  minimal: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    item: "",
    number: "text-gray-900 dark:text-white font-light",
    label: "text-gray-600 dark:text-gray-400 font-light",
    description: "text-gray-400 dark:text-gray-500",
    icon: "text-gray-600 dark:text-gray-400",
    progress: "bg-gray-900 dark:bg-white",
    progressBg: "bg-gray-100 dark:bg-gray-800"
  },
  bold: {
    container: "",
    heading: "text-gray-900 dark:text-white font-black",
    item: "",
    number: "text-gray-900 dark:text-white font-black",
    label: "text-gray-800 dark:text-gray-200 font-bold uppercase tracking-wider",
    description: "text-gray-600 dark:text-gray-400 font-semibold",
    icon: "text-gray-900 dark:text-white",
    progress: "bg-gray-900 dark:bg-white",
    progressBg: "bg-gray-300 dark:bg-gray-600"
  },
  gradient: {
    container: "",
    heading: "bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent",
    item: "",
    number: "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold",
    label: "text-gray-700 dark:text-gray-300",
    description: "text-gray-500 dark:text-gray-400",
    icon: "text-purple-600 dark:text-purple-400",
    progress: "bg-gradient-to-r from-blue-600 to-purple-600",
    progressBg: "bg-gray-200 dark:bg-gray-700"
  },
  neon: {
    container: "bg-black",
    heading: "text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text",
    item: "",
    number: "text-cyan-400 font-bold text-shadow-neon",
    label: "text-cyan-300 text-shadow-sm",
    description: "text-cyan-200/60",
    icon: "text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]",
    progress: "bg-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.8)]",
    progressBg: "bg-gray-900"
  },
  retro: {
    container: "bg-gray-900",
    heading: "text-green-400 font-mono",
    item: "font-mono",
    number: "text-green-400 font-mono font-bold tracking-wider",
    label: "text-green-500 font-mono uppercase",
    description: "text-green-600 font-mono text-xs",
    icon: "text-green-400",
    progress: "bg-green-400",
    progressBg: "bg-gray-800"
  },
  glassmorphic: {
    container: "",
    heading: "text-gray-900 dark:text-white",
    item: "backdrop-blur-xl bg-white/10 dark:bg-white/5 rounded-2xl p-6 border border-white/20 dark:border-white/10",
    number: "text-white font-bold drop-shadow-lg",
    label: "text-white/80",
    description: "text-white/60",
    icon: "text-white drop-shadow-lg",
    progress: "bg-white/50",
    progressBg: "bg-white/10"
  },
  brutalist: {
    container: "",
    heading: "text-black dark:text-white font-black uppercase",
    item: "bg-yellow-400 border-4 border-black dark:border-white p-4",
    number: "text-black dark:text-white font-black",
    label: "text-black dark:text-white font-bold uppercase",
    description: "text-black dark:text-white font-medium",
    icon: "text-black dark:text-white",
    progress: "bg-black dark:bg-white",
    progressBg: "bg-transparent border-2 border-black dark:border-white"
  }
};
var easingFunctions = {
  linear: "linear",
  easeIn: "cubic-bezier(0.42, 0, 1, 1)",
  easeOut: "cubic-bezier(0, 0, 0.58, 1)",
  easeInOut: "cubic-bezier(0.42, 0, 0.58, 1)",
  bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  elastic: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  exponential: "cubic-bezier(0.95, 0.05, 0.795, 0.035)",
  custom: "cubic-bezier(0.4, 0, 0.2, 1)"
};
var triggerConfigs = {
  viewport: {
    observer: true,
    threshold: 0.5,
    rootMargin: "0px"
  },
  immediate: {
    delay: 0,
    autoStart: true
  },
  hover: {
    event: "mouseenter",
    reset: true
  },
  click: {
    event: "click",
    reset: true
  },
  delay: {
    delay: 1e3,
    autoStart: true
  },
  scroll: {
    scrollTrigger: true,
    scrollPosition: 0.5
  },
  manual: {
    autoStart: false,
    controlled: true
  }
};
var numberSizes = {
  sm: "text-2xl",
  md: "text-3xl lg:text-4xl",
  lg: "text-4xl lg:text-5xl",
  xl: "text-5xl lg:text-6xl",
  "2xl": "text-6xl lg:text-7xl",
  "3xl": "text-7xl lg:text-8xl"
};
var iconSizes = {
  sm: "w-6 h-6",
  md: "w-8 h-8",
  lg: "w-12 h-12",
  xl: "w-16 h-16"
};
var gapClasses = {
  none: "gap-0",
  tight: "gap-2",
  normal: "gap-4 lg:gap-6",
  relaxed: "gap-6 lg:gap-8",
  loose: "gap-8 lg:gap-12"
};
var progressHeights = {
  thin: "h-1",
  medium: "h-2",
  thick: "h-3"
};
var gridColumns = {
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
  6: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
};
var animatedCounterVariants = {
  layout: layoutVariants,
  style: styleVariants,
  easing: easingFunctions,
  trigger: triggerConfigs
};

// interactive/animated-counter/template.ts
function generateIcon(icon, color, size) {
  if (!icon) return "";
  const iconMap = {
    "users": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>',
    "chart": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>',
    "dollar": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    "trophy": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>',
    "star": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>',
    "clock": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    "rocket": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z"/>',
    "heart": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>'
  };
  const iconContent = icon.startsWith("<") ? icon : iconMap[icon] || iconMap["chart"];
  return `
    <svg class="${iconSizes[size]} ${color}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      ${iconContent}
    </svg>
  `;
}
function generateProgress(item, props, style) {
  if (!props.showProgress) return "";
  const position = props.progressPosition || "bottom";
  const height = progressHeights[props.progressHeight || "medium"];
  if (props.variant === "circular") {
    return `
      <svg class="w-32 h-32" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" 
          stroke-width="10" 
          stroke="${style.progressBg}"
          fill="none"/>
        <circle cx="50" cy="50" r="45" 
          stroke-width="10" 
          stroke="${style.progress}"
          fill="none"
          stroke-dasharray="283"
          stroke-dashoffset="283"
          stroke-linecap="round"
          transform="rotate(-90 50 50)"
          data-progress-circle="${item.id}"/>
      </svg>
    `;
  }
  return `
    <div class="w-full ${height} ${style.progressBg} rounded-full overflow-hidden ${position === "top" ? "mb-4" : position === "bottom" ? "mt-4" : ""}">
      <div class="${height} ${style.progress} rounded-full transition-all duration-1000 ease-out"
        style="width: 0%"
        data-progress-bar="${item.id}">
      </div>
    </div>
  `;
}
function generateCounter(item, props, index) {
  const variant = props.variant || "single";
  const style = props.style || "modern";
  const iconPosition = props.iconPosition || "top";
  const iconSize = props.iconSize || "md";
  const numberSize = props.numberSize || "lg";
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const numberSizeClass = numberSizes[numberSize];
  const iconHtml = item.icon ? generateIcon(item.icon, item.iconColor || styleConfig.icon, iconSize) : "";
  const progressHtml = generateProgress(item, props, styleConfig);
  const delay = props.stagger ? (props.staggerDelay || 100) * index : 0;
  return `
    <div class="${layoutConfig.item} ${item.className || ""}"
      data-counter="${item.id}"
      data-counter-index="${index}"
      data-counter-delay="${delay}">
      
      ${props.variant === "circular" ? `
        <div class="relative inline-block">
          ${progressHtml}
          <div class="${layoutConfig.number}">
      ` : ""}
      
      ${iconPosition === "top" && iconHtml ? `
        <div class="${layoutConfig.icon}">${iconHtml}</div>
      ` : ""}
      
      <div class="${iconPosition === "left" ? "flex items-center gap-3" : iconPosition === "right" ? "flex items-center gap-3 flex-row-reverse" : ""}">
        ${iconPosition === "left" && iconHtml ? iconHtml : ""}
        
        <div>
          ${item.label && variant === "stacked" ? `
            <div class="${layoutConfig.label} ${styleConfig.label}">${item.label}</div>
          ` : ""}
          
          <div class="${layoutConfig.number} ${numberSizeClass} ${styleConfig.number} ${item.valueColor || ""}"
            data-counter-value="${item.id}"
            data-start="${item.start || 0}"
            data-end="${item.end}"
            data-duration="${item.duration || props.duration || 2e3}"
            data-decimals="${item.decimals || 0}"
            data-prefix="${item.prefix || ""}"
            data-suffix="${item.suffix || ""}"
            data-separator="${item.separator !== false ? "true" : "false"}"
            data-countdown="${item.countDown ? "true" : "false"}"
            ${item.formatter ? `data-formatter="${item.formatter}"` : ""}>
            ${item.prefix || ""}${item.start || 0}${item.suffix || ""}
          </div>
          
          ${item.label && variant !== "stacked" ? `
            <div class="${layoutConfig.label} ${styleConfig.label}">${item.label}</div>
          ` : ""}
          
          ${item.description ? `
            <div class="${layoutConfig.description} ${styleConfig.description}">${item.description}</div>
          ` : ""}
        </div>
        
        ${iconPosition === "right" && iconHtml ? iconHtml : ""}
      </div>
      
      ${iconPosition === "bottom" && iconHtml ? `
        <div class="${layoutConfig.icon} mt-3">${iconHtml}</div>
      ` : ""}
      
      ${props.variant === "circular" ? `
          </div>
        </div>
      ` : ""}
      
      ${props.variant !== "circular" && progressHtml ? progressHtml : ""}
    </div>
  `;
}
function generateScript(props) {
  const trigger = props.trigger || "viewport";
  const easing = props.easing || "easeInOut";
  easingFunctions[easing];
  triggerConfigs[trigger];
  return `
    <script>
      (function() {
        const counters = document.querySelectorAll('[data-counter-value]');
        const animated = new Set();
        
        // Easing function
        function easeValue(t, b, c, d) {
          // ${easing} easing
          ${easing === "linear" ? "t /= d; return c * t + b;" : easing === "easeIn" ? "t /= d; return c * t * t + b;" : easing === "easeOut" ? "t /= d; return c * t * (2 - t) + b;" : easing === "easeInOut" ? "t /= d; if (t < 0.5) return 2 * c * t * t + b; return c * (1 - Math.pow(-2 * t + 2, 2) / 2) + b;" : easing === "bounce" ? "t /= d; const n1 = 7.5625; const d1 = 2.75; if (t < 1 / d1) return c * n1 * t * t + b; else if (t < 2 / d1) return c * (n1 * (t -= 1.5 / d1) * t + 0.75) + b; else if (t < 2.5 / d1) return c * (n1 * (t -= 2.25 / d1) * t + 0.9375) + b; else return c * (n1 * (t -= 2.625 / d1) * t + 0.984375) + b;" : "t /= d; return c * t * t + b;"}
        }
        
        // Format number with separator
        function formatNumber(num, decimals, separator) {
          const parts = num.toFixed(decimals).split('.');
          if (separator) {
            parts[0] = parts[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',');
          }
          return parts.join('.');
        }
        
        // Animate counter
        function animateCounter(element) {
          if (animated.has(element)) return;
          animated.add(element);
          
          const start = parseFloat(element.dataset.start);
          const end = parseFloat(element.dataset.end);
          const duration = parseInt(element.dataset.duration);
          const decimals = parseInt(element.dataset.decimals);
          const prefix = element.dataset.prefix;
          const suffix = element.dataset.suffix;
          const separator = element.dataset.separator === 'true';
          const countdown = element.dataset.countdown === 'true';
          const formatter = element.dataset.formatter;
          
          const counterId = element.dataset.counterId;
          const progressBar = document.querySelector(\`[data-progress-bar="\\${counterId}"]\`);
          const progressCircle = document.querySelector(\`[data-progress-circle="\\${counterId}"]\`);
          
          let startTime = null;
          const startValue = countdown ? end : start;
          const endValue = countdown ? start : end;
          
          function updateCounter(timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const currentValue = easeValue(progress, startValue, endValue - startValue, 1);
            
            if (formatter && window[formatter]) {
              element.textContent = window[formatter](currentValue);
            } else {
              element.textContent = prefix + formatNumber(currentValue, decimals, separator) + suffix;
            }
            
            // Update progress indicators
            if (progressBar) {
              progressBar.style.width = (progress * 100) + '%';
            }
            if (progressCircle) {
              const circumference = 283;
              progressCircle.style.strokeDashoffset = circumference - (progress * circumference);
            }
            
            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              // Animation complete
              ${props.pulseOnComplete ? `
                element.classList.add('animate-pulse');
                setTimeout(() => element.classList.remove('animate-pulse'), 1000);
              ` : ""}
              
              ${props.onCounterComplete ? `
                if (window.${props.onCounterComplete}) {
                  window.${props.onCounterComplete}(counterId);
                }
              ` : ""}
              
              // Check if all counters are complete
              if (animated.size === counters.length) {
                ${props.onAllComplete ? `
                  if (window.${props.onAllComplete}) {
                    window.${props.onAllComplete}();
                  }
                ` : ""}
                
                ${props.loop ? `
                  setTimeout(() => {
                    animated.clear();
                    counters.forEach(counter => {
                      const start = parseFloat(counter.dataset.start);
                      const prefix = counter.dataset.prefix;
                      const suffix = counter.dataset.suffix;
                      counter.textContent = prefix + start + suffix;
                      
                      const counterId = counter.dataset.counterId;
                      const progressBar = document.querySelector(\`[data-progress-bar="\\${counterId}"]\`);
                      const progressCircle = document.querySelector(\`[data-progress-circle="\\${counterId}"]\`);
                      if (progressBar) progressBar.style.width = '0%';
                      if (progressCircle) progressCircle.style.strokeDashoffset = '283';
                    });
                    ${trigger === "viewport" ? "observeCounters();" : "startAnimation();"}
                  }, ${props.loopDelay || 3e3});
                ` : ""}
              }
            }
          }
          
          ${props.onCounterStart ? `
            if (window.${props.onCounterStart}) {
              window.${props.onCounterStart}(counterId);
            }
          ` : ""}
          
          const delay = parseInt(element.closest('[data-counter]').dataset.counterDelay) || 0;
          setTimeout(() => requestAnimationFrame(updateCounter), delay);
        }
        
        // Start animation based on trigger
        ${trigger === "viewport" ? `
          function observeCounters() {
            const observer = new IntersectionObserver((entries) => {
              entries.forEach(entry => {
                if (entry.isIntersecting) {
                  const counter = entry.target.querySelector('[data-counter-value]');
                  if (counter && !animated.has(counter)) {
                    animateCounter(counter);
                  }
                }
              });
            }, {
              threshold: ${props.triggerThreshold || 0.5},
              rootMargin: '0px'
            });
            
            document.querySelectorAll('[data-counter]').forEach(el => {
              observer.observe(el);
            });
          }
          observeCounters();
        ` : trigger === "immediate" || trigger === "delay" ? `
          function startAnimation() {
            setTimeout(() => {
              counters.forEach(counter => animateCounter(counter));
            }, ${trigger === "delay" ? props.triggerDelay || 1e3 : 0});
          }
          startAnimation();
        ` : trigger === "hover" ? `
          document.querySelectorAll('[data-counter]').forEach(el => {
            el.addEventListener('mouseenter', () => {
              const counter = el.querySelector('[data-counter-value]');
              if (counter) animateCounter(counter);
            });
          });
        ` : trigger === "click" ? `
          document.querySelectorAll('[data-counter]').forEach(el => {
            el.addEventListener('click', () => {
              const counter = el.querySelector('[data-counter-value]');
              if (counter) animateCounter(counter);
            });
          });
        ` : ""}
        
        ${props.soundEnabled ? `
          // Sound effects
          const audioContext = new (window.AudioContext || window.webkitAudioContext)();
          function playSound(type) {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = type === 'tick' ? 800 : type === 'beep' ? 1000 : type === 'coin' ? 1200 : 600;
            gainNode.gain.value = 0.1;
            
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.05);
          }
        ` : ""}
      })();
    </script>
  `;
}
function animatedCounterTemplate(props) {
  const variant = props.variant || "single";
  const style = props.style || "modern";
  const padding = props.padding || "lg";
  const maxWidth = props.maxWidth || "xl";
  const gap = props.gap || "normal";
  const columns = props.columns || 3;
  const layoutConfig = layoutVariants[variant];
  const styleConfig = styleVariants[style];
  const gapClass = gapClasses[gap];
  const paddingClasses = {
    "none": "",
    "sm": "py-8 px-4",
    "md": "py-12 px-6",
    "lg": "py-16 px-8",
    "xl": "py-20 px-12"
  };
  const maxWidthClasses3 = {
    "sm": "max-w-2xl",
    "md": "max-w-3xl",
    "lg": "max-w-5xl",
    "xl": "max-w-7xl",
    "2xl": "max-w-[1536px]",
    "full": "max-w-full"
  };
  const backgroundStyles = props.background ? {
    "color": `background-color: ${props.background.value}`,
    "gradient": `background: ${props.background.value}`,
    "pattern": `background-image: url('${props.background.value}')`,
    "animated": `background: ${props.background.value}; animation: gradient-shift 10s ease infinite;`
  }[props.background.type] : "";
  const needsGrid = variant === "grid" || variant === "cards" || variant === "circular" || variant === "dashboard";
  return `
    <section id="${props.sectionId || "animated-counter"}" 
      class="${paddingClasses[padding]} ${styleConfig.container} ${props.containerClassName || ""}"
      style="${backgroundStyles}"
      data-animated-counter>
      
      <div class="${maxWidthClasses3[maxWidth]} mx-auto">
        ${props.title || props.subtitle || props.description ? `
          <div class="text-center mb-12 lg:mb-16">
            ${props.subtitle ? `
              <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                ${props.subtitle}
              </p>
            ` : ""}
            ${props.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 ${styleConfig.heading}">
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
        
        <div class="${layoutConfig.container} ${needsGrid ? gridColumns[columns] : ""} ${gapClass} ${props.gridClassName || ""}">
          ${props.counters.map((counter, index) => generateCounter(counter, props, index)).join("")}
        </div>
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      @keyframes gradient-shift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }
      
      .text-shadow-neon {
        text-shadow: 0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor;
      }
      
      .text-shadow-sm {
        text-shadow: 0 0 5px currentColor;
      }
      
      ${props.parallax ? `
        [data-counter] {
          transform: translateY(20px);
          opacity: 0;
          transition: transform 0.6s ease-out, opacity 0.6s ease-out;
        }
        
        [data-counter].in-view {
          transform: translateY(0);
          opacity: 1;
        }
      ` : ""}
      
      ${props.glow ? `
        [data-counter-value] {
          filter: drop-shadow(0 0 20px ${props.glowColor || "rgba(59, 130, 246, 0.5)"});
        }
      ` : ""}
    </style>
  `;
}

// interactive/animated-counter/index.ts
var animatedCounterComponent = {
  // Basic Information
  id: "nx-interactive-animated-counter",
  label: "Animated Counter",
  category: "interactive",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2"/>
    <path d="M9 9l6 6"/>
    <path d="M15 9l-6 6"/>
  </svg>`,
  description: "Numerical animations with various styles and triggers",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "An advanced animated counter component that brings numbers to life with smooth animations. Features multiple trigger options (viewport, hover, click), various easing functions, progress indicators, circular counters, and sound effects. Perfect for displaying statistics, metrics, achievements, and KPIs. Includes 8 visual styles and 8 layout variants with extensive customization options.",
    keywords: [
      // Primary keywords
      "counter",
      "animation",
      "numbers",
      "stats",
      "metrics",
      "countdown",
      // Feature keywords
      "animated-numbers",
      "count-up",
      "count-down",
      "progress-bar",
      "circular-progress",
      "viewport-trigger",
      "scroll-animation",
      "number-animation",
      "statistics",
      // Layout keywords
      "single",
      "inline",
      "grid",
      "cards",
      "stacked",
      "horizontal",
      "circular",
      "dashboard",
      "metrics-display",
      "stats-grid",
      // Style keywords
      "modern",
      "minimal",
      "bold",
      "gradient",
      "neon",
      "retro",
      "glassmorphic",
      "brutalist",
      "animated-counter",
      "number-ticker",
      // Use case keywords
      "achievements",
      "milestones",
      "kpi",
      "analytics",
      "performance",
      "data-visualization",
      "dashboard-metrics",
      "company-stats",
      "user-metrics"
    ],
    useCases: [
      "stats",
      "metrics",
      "achievements",
      "dashboard",
      "analytics",
      "counters",
      "kpi-display",
      "milestones",
      "performance-metrics",
      "company-statistics",
      "user-statistics",
      "data-display"
    ],
    styles: [
      "modern",
      "minimal",
      "bold",
      "gradient",
      "neon",
      "retro",
      "glassmorphic",
      "brutalist"
    ],
    variants: [
      "single",
      "inline",
      "grid",
      "cards",
      "stacked",
      "horizontal",
      "circular",
      "dashboard"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [],
    intents: [
      "Add animated counter",
      "Create number animation",
      "Add statistics display",
      "Create metrics counter",
      "Add countdown timer",
      "Create progress counter",
      "Add achievement counter",
      "Create KPI display",
      "Add dashboard metrics",
      "Create animated stats",
      "Add number ticker",
      "Create count-up animation"
    ],
    industries: [
      "saas",
      "finance",
      "analytics",
      "dashboard",
      "corporate",
      "startup",
      "agency",
      "e-commerce",
      "education",
      "healthcare"
    ]
  },
  // Template & Rendering
  template: animatedCounterTemplate,
  // Default Props
  defaultProps: {
    counters: [
      {
        id: "counter-1",
        end: 1234,
        label: "Happy Customers",
        icon: "users",
        suffix: "+"
      },
      {
        id: "counter-2",
        end: 98.5,
        decimals: 1,
        label: "Satisfaction Rate",
        icon: "star",
        suffix: "%"
      },
      {
        id: "counter-3",
        end: 500,
        label: "Projects Completed",
        icon: "trophy",
        suffix: "+"
      },
      {
        id: "counter-4",
        end: 24,
        label: "Team Members",
        icon: "users"
      }
    ],
    variant: "grid",
    style: "modern",
    easing: "easeInOut",
    duration: 2e3,
    trigger: "viewport",
    triggerThreshold: 0.5,
    stagger: true,
    staggerDelay: 100,
    showProgress: true,
    progressPosition: "bottom",
    progressHeight: "medium",
    iconPosition: "top",
    iconSize: "md",
    numberSize: "xl",
    columns: 4,
    gap: "normal",
    padding: "lg",
    maxWidth: "xl"
  },
  // Variants Configuration
  variants: animatedCounterVariants,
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
  requiredProps: ["counters"],
  // Preview Configuration
  preview: {
    demoProps: {
      counters: [
        {
          id: "demo-1",
          start: 0,
          end: 15e3,
          duration: 2500,
          label: "Active Users",
          description: "Growing every day",
          icon: "users",
          iconColor: "text-blue-600",
          separator: true,
          suffix: "+",
          valueColor: "text-blue-600"
        },
        {
          id: "demo-2",
          start: 0,
          end: 99.9,
          decimals: 1,
          duration: 2e3,
          label: "Uptime",
          description: "Enterprise reliability",
          icon: "clock",
          iconColor: "text-green-600",
          suffix: "%",
          valueColor: "text-green-600"
        },
        {
          id: "demo-3",
          start: 0,
          end: 25e5,
          duration: 3e3,
          label: "Revenue",
          description: "Annual recurring",
          icon: "dollar",
          iconColor: "text-purple-600",
          prefix: "$",
          separator: true,
          valueColor: "text-purple-600"
        },
        {
          id: "demo-4",
          start: 0,
          end: 4.9,
          decimals: 1,
          duration: 2200,
          label: "Customer Rating",
          description: "Based on 10K+ reviews",
          icon: "star",
          iconColor: "text-yellow-500",
          suffix: "\u2605",
          valueColor: "text-yellow-500"
        },
        {
          id: "demo-5",
          start: 0,
          end: 500,
          duration: 2400,
          label: "Projects Delivered",
          description: "On time, every time",
          icon: "trophy",
          iconColor: "text-indigo-600",
          suffix: "+",
          valueColor: "text-indigo-600"
        },
        {
          id: "demo-6",
          start: 0,
          end: 50,
          duration: 1800,
          label: "Team Members",
          description: "Expert professionals",
          icon: "heart",
          iconColor: "text-red-500",
          valueColor: "text-red-500"
        },
        {
          id: "demo-7",
          start: 0,
          end: 150,
          duration: 2100,
          label: "Countries",
          description: "Global presence",
          icon: "globe",
          iconColor: "text-cyan-600",
          suffix: "+",
          valueColor: "text-cyan-600"
        },
        {
          id: "demo-8",
          start: 0,
          end: 10,
          duration: 1500,
          label: "Years Experience",
          description: "Industry expertise",
          icon: "award",
          iconColor: "text-orange-600",
          suffix: "+",
          valueColor: "text-orange-600"
        }
      ],
      variant: "cards",
      style: "gradient",
      easing: "bounce",
      duration: 2500,
      trigger: "viewport",
      triggerThreshold: 0.3,
      stagger: true,
      staggerDelay: 150,
      showProgress: true,
      progressPosition: "bottom",
      progressHeight: "thick",
      pulseOnComplete: true,
      iconPosition: "top",
      iconSize: "lg",
      numberSize: "2xl",
      columns: 4,
      gap: "relaxed",
      padding: "xl",
      maxWidth: "2xl",
      title: "Our Impact in Numbers",
      subtitle: "Statistics",
      description: "Real results that speak for themselves",
      glow: true,
      glowColor: "rgba(99, 102, 241, 0.3)",
      background: {
        type: "gradient",
        value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }
    },
    containerClasses: "",
    description: "Animated counters with smooth animations, progress indicators, and multiple trigger options"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["counter", "animation", "numbers", "stats", "metrics", "countdown", "progress", "interactive"]
};
var animated_counter_default = animatedCounterComponent;

// interactive/command-palette/variants.ts
var layoutVariants2 = {
  modal: {
    container: "overflow-y-auto overflow-x-hidden",
    backdrop: "",
    modal: "relative w-full transform transition-all",
    input: "w-full",
    list: "overflow-y-auto",
    item: "w-full",
    footer: "border-t"
  },
  inline: {
    container: "w-full",
    backdrop: "",
    modal: "w-full",
    input: "w-full",
    list: "overflow-y-auto",
    item: "w-full",
    footer: "border-t"
  },
  dropdown: {
    container: "absolute top-full left-0 right-0 z-50 mt-2",
    backdrop: "",
    modal: "w-full",
    input: "w-full",
    list: "overflow-y-auto",
    item: "w-full",
    footer: "border-t"
  },
  spotlight: {
    container: "overflow-hidden",
    backdrop: "",
    modal: "relative w-full max-w-2xl transform transition-all",
    input: "w-full",
    list: "overflow-y-auto",
    item: "w-full",
    footer: "border-t"
  },
  alfred: {
    container: "overflow-hidden",
    backdrop: "",
    modal: "relative w-full max-w-3xl transform transition-all",
    input: "w-full text-2xl",
    list: "overflow-y-auto",
    item: "w-full py-3",
    footer: "border-t"
  },
  vscode: {
    container: "overflow-hidden font-mono",
    backdrop: "",
    modal: "relative w-full max-w-2xl transform transition-all",
    input: "w-full font-mono",
    list: "overflow-y-auto font-mono",
    item: "w-full font-mono text-sm",
    footer: "border-t font-mono text-xs"
  },
  slack: {
    container: "overflow-hidden",
    backdrop: "",
    modal: "relative w-full max-w-xl transform transition-all",
    input: "w-full",
    list: "overflow-y-auto",
    item: "w-full",
    footer: "border-t"
  },
  notion: {
    container: "overflow-hidden",
    backdrop: "",
    modal: "relative w-full max-w-2xl transform transition-all",
    input: "w-full",
    list: "overflow-y-auto",
    item: "w-full",
    footer: "border-t"
  }
};
var styleVariants2 = {
  modern: {
    container: "bg-white dark:bg-gray-900 rounded-lg shadow-2xl overflow-hidden",
    header: "border-b border-gray-200 dark:border-gray-700",
    input: "w-full pr-4 py-3 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none",
    list: "py-2",
    item: "flex items-center px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors",
    itemTitle: "text-gray-900 dark:text-white",
    itemDescription: "text-gray-500 dark:text-gray-400",
    footer: "px-3 py-2 bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700"
  },
  minimal: {
    container: "bg-white dark:bg-gray-900 rounded-lg shadow-xl overflow-hidden",
    header: "",
    input: "w-full pr-4 py-4 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none text-lg",
    list: "py-1",
    item: "flex items-center px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors",
    itemTitle: "text-gray-800 dark:text-gray-200",
    itemDescription: "text-gray-500 dark:text-gray-500",
    footer: "px-4 py-2 text-gray-400 dark:text-gray-600"
  },
  glassmorphic: {
    container: "bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-xl shadow-2xl overflow-hidden border border-white/20 dark:border-white/10",
    header: "border-b border-white/10",
    input: "w-full pr-4 py-3 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none",
    list: "py-2",
    item: "flex items-center px-3 py-2 hover:bg-white/20 dark:hover:bg-white/5 transition-all backdrop-blur-sm",
    itemTitle: "text-gray-900 dark:text-white",
    itemDescription: "text-gray-600 dark:text-gray-400",
    footer: "px-3 py-2 bg-white/10 dark:bg-white/5 backdrop-blur-sm border-white/10"
  },
  dark: {
    container: "bg-gray-900 rounded-lg shadow-2xl overflow-hidden border border-gray-800",
    header: "border-b border-gray-800",
    input: "w-full pr-4 py-3 bg-transparent text-white placeholder-gray-500 focus:outline-none",
    list: "py-2",
    item: "flex items-center px-3 py-2 hover:bg-gray-800 transition-colors",
    itemTitle: "text-white",
    itemDescription: "text-gray-400",
    footer: "px-3 py-2 bg-gray-800/50 border-gray-800"
  },
  terminal: {
    container: "bg-black text-green-400 rounded-lg shadow-2xl overflow-hidden font-mono border border-green-400/30",
    header: "border-b border-green-400/30",
    input: "w-full pr-4 py-3 bg-transparent text-green-400 placeholder-green-400/50 focus:outline-none font-mono",
    list: "py-2",
    item: "flex items-center px-3 py-2 hover:bg-green-400/10 transition-colors font-mono text-sm",
    itemTitle: "text-green-400",
    itemDescription: "text-green-400/60",
    footer: "px-3 py-2 bg-green-400/5 border-green-400/30 font-mono text-xs"
  },
  elegant: {
    container: "bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 rounded-xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700",
    header: "border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-transparent via-gray-50 to-transparent dark:via-gray-800",
    input: "w-full pr-4 py-4 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none text-lg font-light",
    list: "py-3",
    item: "flex items-center px-4 py-3 hover:bg-gradient-to-r hover:from-gray-50 hover:to-white dark:hover:from-gray-800 dark:hover:to-gray-850 transition-all",
    itemTitle: "text-gray-900 dark:text-white font-medium",
    itemDescription: "text-gray-500 dark:text-gray-400 font-light",
    footer: "px-4 py-3 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-850 border-gray-200 dark:border-gray-700"
  },
  playful: {
    container: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-950 rounded-2xl shadow-2xl overflow-hidden border-2 border-purple-200 dark:border-purple-800",
    header: "border-b-2 border-purple-200 dark:border-purple-800",
    input: "w-full pr-4 py-3 bg-transparent text-purple-900 dark:text-purple-100 placeholder-purple-400 dark:placeholder-purple-500 focus:outline-none font-medium",
    list: "py-2",
    item: "flex items-center px-3 py-2 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all rounded-lg mx-2 my-1",
    itemTitle: "text-purple-900 dark:text-purple-100 font-medium",
    itemDescription: "text-purple-600 dark:text-purple-400",
    footer: "px-3 py-2 bg-purple-100/50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800"
  },
  neon: {
    container: "bg-black rounded-lg overflow-hidden border border-cyan-500 shadow-[0_0_30px_rgba(0,255,255,0.5)]",
    header: "border-b border-cyan-500/50",
    input: "w-full pr-4 py-3 bg-transparent text-cyan-300 placeholder-cyan-500/50 focus:outline-none font-mono text-shadow-neon",
    list: "py-2",
    item: "flex items-center px-3 py-2 hover:bg-cyan-500/10 hover:shadow-[inset_0_0_20px_rgba(0,255,255,0.2)] transition-all",
    itemTitle: "text-cyan-300 text-shadow-neon",
    itemDescription: "text-cyan-500/60",
    footer: "px-3 py-2 bg-cyan-500/5 border-cyan-500/50 text-cyan-400/60"
  }
};
var backdropStyles = {
  transparent: "bg-transparent",
  blur: "bg-gray-900/50 backdrop-blur-sm",
  dark: "bg-gray-900/75",
  none: ""
};
var animationClasses = {
  fade: "transition-opacity duration-300 ease-out",
  slide: "transition-transform duration-300 ease-out",
  scale: "transition-all duration-200 ease-out",
  bounce: "animate-bounce-in"
};
var widthClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  full: "max-w-full"
};
var maxHeightClasses = {
  sm: "max-h-64",
  md: "max-h-96",
  lg: "max-h-[32rem]",
  full: "max-h-[80vh]"
};
var paletteVariants = {
  layout: layoutVariants2,
  style: styleVariants2,
  backdrop: backdropStyles,
  animation: animationClasses
};

// interactive/command-palette/template.ts
function generateIcon2(icon, color) {
  if (!icon) return "";
  const iconMap = {
    "search": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
    "command": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m-4 6l8 4-8 4"/>',
    "home": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>',
    "settings": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>',
    "user": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>',
    "document": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
    "folder": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/>',
    "star": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>',
    "clock": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    "arrow-right": '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>'
  };
  const iconContent = icon.startsWith("<") ? icon : iconMap[icon] || iconMap["command"];
  const colorClass = color || "text-gray-400";
  return `
    <svg class="w-5 h-5 ${colorClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      ${iconContent}
    </svg>
  `;
}
function generateShortcut(shortcut) {
  if (!shortcut) return "";
  const keys = shortcut.split("+").map((key) => {
    const keyMap = {
      "cmd": "\u2318",
      "ctrl": "Ctrl",
      "alt": "Alt",
      "shift": "\u21E7",
      "enter": "\u21B5",
      "tab": "\u21E5",
      "esc": "Esc"
    };
    return keyMap[key.toLowerCase()] || key.toUpperCase();
  });
  return `
    <div class="flex items-center gap-1">
      ${keys.map((key) => `
        <kbd class="px-2 py-1 text-xs font-semibold text-gray-500 bg-gray-100 dark:bg-gray-800 
          dark:text-gray-400 rounded border border-gray-300 dark:border-gray-600">
          ${key}
        </kbd>
      `).join("")}
    </div>
  `;
}
function generateCommandItem(item, props, index) {
  if (item.type === "separator") {
    return '<div class="border-t border-gray-200 dark:border-gray-700 my-2"></div>';
  }
  if (item.type === "category") {
    return `
      <div class="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
        ${item.label}
      </div>
    `;
  }
  const style = props.style || "modern";
  const styleConfig = styleVariants2[style];
  const badgeVariants = {
    "default": "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
    "primary": "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
    "success": "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
    "warning": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
    "danger": "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
  };
  return `
    <button
      class="${styleConfig.item} ${item.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} 
        ${item.featured ? "ring-2 ring-blue-500" : ""} ${item.className || ""}"
      data-command="${item.id}"
      data-index="${index}"
      ${item.disabled ? "disabled" : ""}
      ${item.href ? `data-href="${item.href}"` : ""}
      ${item.action ? `data-action="${item.action}"` : ""}
      role="option"
      aria-selected="false">
      
      <div class="flex items-center justify-between w-full">
        <div class="flex items-center gap-3">
          ${item.icon ? `
            <div class="flex-shrink-0">
              ${generateIcon2(item.icon, item.iconColor)}
            </div>
          ` : ""}
          
          <div class="text-left">
            <div class="font-medium ${styleConfig.itemTitle}">
              ${item.label}
              ${item.badge ? `
                <span class="ml-2 px-2 py-0.5 text-xs font-medium rounded-full 
                  ${badgeVariants[item.badgeVariant || "default"]}">
                  ${item.badge}
                </span>
              ` : ""}
            </div>
            ${item.description ? `
              <div class="text-sm ${styleConfig.itemDescription}">
                ${item.description}
              </div>
            ` : ""}
          </div>
        </div>
        
        ${props.showShortcuts && item.shortcut ? generateShortcut(item.shortcut) : ""}
      </div>
    </button>
  `;
}
function generateSearchInput(props) {
  const style = props.style || "modern";
  const styleConfig = styleVariants2[style];
  return `
    <div class="relative">
      ${props.showSearchIcon !== false ? `
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          ${generateIcon2("search")}
        </div>
      ` : ""}
      
      <input
        type="text"
        class="${styleConfig.input} ${props.showSearchIcon !== false ? "pl-10" : "pl-4"} 
          ${props.inputClassName || ""}"
        placeholder="${props.placeholder || "Search commands..."}"
        autocomplete="off"
        spellcheck="false"
        role="combobox"
        aria-expanded="true"
        aria-controls="command-list"
        ${props.autoFocus ? "autofocus" : ""}
        data-command-input />
    </div>
  `;
}
function generateEmptyState(props) {
  const emptyState = props.emptyState || {
    icon: "search",
    title: "No results found",
    description: "Try adjusting your search"
  };
  return `
    <div class="py-14 px-6 text-center">
      ${emptyState.icon ? `
        <div class="mx-auto w-12 h-12 text-gray-400 mb-4">
          ${generateIcon2(emptyState.icon)}
        </div>
      ` : ""}
      <h3 class="text-sm font-medium text-gray-900 dark:text-gray-100">
        ${emptyState.title}
      </h3>
      ${emptyState.description ? `
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
          ${emptyState.description}
        </p>
      ` : ""}
    </div>
  `;
}
function generateFooter(props) {
  if (!props.showFooter) return "";
  const style = props.style || "modern";
  const styleConfig = styleVariants2[style];
  return `
    <div class="${styleConfig.footer}">
      <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
        <div class="flex items-center gap-4">
          ${props.footer?.left || `
            <span class="flex items-center gap-1">
              <kbd class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-600">\u2191\u2193</kbd>
              Navigate
            </span>
            <span class="flex items-center gap-1">
              <kbd class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-600">\u21B5</kbd>
              Select
            </span>
            <span class="flex items-center gap-1">
              <kbd class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-600">Esc</kbd>
              Close
            </span>
          `}
        </div>
        <div>
          ${props.footer?.right || ""}
        </div>
      </div>
    </div>
  `;
}
function generateScript2(props) {
  const triggerKey = props.triggerKey || "cmd+k,ctrl+k";
  const searchBehavior = props.searchBehavior || "instant";
  const debounceDelay = props.debounceDelay || 300;
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-command-palette]');
        const input = container.querySelector('[data-command-input]');
        const list = container.querySelector('[data-command-list]');
        const items = Array.from(container.querySelectorAll('[data-command]'));
        let selectedIndex = -1;
        let searchTimeout;
        
        // Fuzzy search function
        function fuzzySearch(query, text) {
          ${props.fuzzySearch ? `
            const escapedChars = query.split('').map(char => {
              const specialChars = '.*+?^$()[]{}|\\\\';
              if (specialChars.includes(char)) {
                return '\\\\' + char;
              }
              return char;
            });
            const pattern = escapedChars.join('.*');
            const regex = new RegExp(pattern, 'i');
            return regex.test(text);
          ` : `
            return text.toLowerCase().includes(query.toLowerCase());
          `}
        }
        
        // Filter commands
        function filterCommands(query) {
          if (!query) {
            items.forEach(item => {
              item.style.display = '';
              item.closest('.command-group')?.style.display = '';
            });
            return;
          }
          
          let visibleCount = 0;
          const maxResults = ${props.maxResults || 10};
          
          items.forEach(item => {
            const label = item.querySelector('.font-medium')?.textContent || '';
            const description = item.querySelector('.text-sm')?.textContent || '';
            const keywords = item.dataset.keywords || '';
            const searchText = label + ' ' + description + ' ' + keywords;
            
            if (fuzzySearch(query, searchText) && visibleCount < maxResults) {
              item.style.display = '';
              visibleCount++;
            } else {
              item.style.display = 'none';
            }
          });
          
          // Hide empty groups
          container.querySelectorAll('.command-group').forEach(group => {
            const hasVisible = group.querySelectorAll('[data-command]:not([style*="none"])').length > 0;
            group.style.display = hasVisible ? '' : 'none';
          });
          
          // Show empty state if no results
          const hasResults = visibleCount > 0;
          const emptyState = container.querySelector('[data-empty-state]');
          if (emptyState) {
            emptyState.style.display = hasResults ? 'none' : '';
          }
        }
        
        // Handle search
        function handleSearch() {
          const query = input.value;
          
          ${searchBehavior === "instant" ? `
            filterCommands(query);
          ` : searchBehavior === "debounced" ? `
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => filterCommands(query), ${debounceDelay});
          ` : `
            // Search on submit only
          `}
          
          ${props.onSearch ? `window.${props.onSearch}?.(query);` : ""}
        }
        
        // Handle selection
        function selectItem(index) {
          const visibleItems = items.filter(item => item.style.display !== 'none');
          
          // Clear previous selection
          visibleItems.forEach(item => {
            item.classList.remove('bg-gray-100', 'dark:bg-gray-800');
            item.setAttribute('aria-selected', 'false');
          });
          
          // Set new selection
          if (index >= 0 && index < visibleItems.length) {
            selectedIndex = index;
            const item = visibleItems[index];
            item.classList.add('bg-gray-100', 'dark:bg-gray-800');
            item.setAttribute('aria-selected', 'true');
            item.scrollIntoView({ block: 'nearest' });
          }
        }
        
        // Execute command
        function executeCommand(item) {
          const href = item.dataset.href;
          const action = item.dataset.action;
          const commandId = item.dataset.command;
          
          if (href) {
            window.location.href = href;
          } else if (action) {
            window[action]?.();
          }
          
          ${props.onSelect ? `window.${props.onSelect}?.(commandId);` : ""}
          
          ${props.closeOnSelect ? `closeCommandPalette();` : ""}
        }
        
        // Close palette
        function closeCommandPalette() {
          ${props.variant === "modal" ? `
            container.classList.add('hidden');
          ` : ""}
          input.value = '';
          filterCommands('');
          selectedIndex = -1;
          ${props.onClose ? `window.${props.onClose}?.();` : ""}
        }
        
        // Open palette
        function openCommandPalette() {
          ${props.variant === "modal" ? `
            container.classList.remove('hidden');
          ` : ""}
          input.focus();
          ${props.onOpen ? `window.${props.onOpen}?.();` : ""}
        }
        
        // Event listeners
        input.addEventListener('input', handleSearch);
        
        ${searchBehavior === "on-submit" ? `
          input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              filterCommands(input.value);
            }
          });
        ` : ""}
        
        // Keyboard navigation
        ${props.keyboardNav !== false ? `
          input.addEventListener('keydown', (e) => {
            const visibleItems = items.filter(item => item.style.display !== 'none');
            
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              selectItem((selectedIndex + 1) % visibleItems.length);
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              selectItem(selectedIndex <= 0 ? visibleItems.length - 1 : selectedIndex - 1);
            } else if (e.key === 'Enter' && selectedIndex >= 0) {
              e.preventDefault();
              executeCommand(visibleItems[selectedIndex]);
            } else if (e.key === 'Escape') {
              ${props.closeOnEscape ? `closeCommandPalette();` : ""}
            }
          });
        ` : ""}
        
        // Click handlers
        items.forEach(item => {
          item.addEventListener('click', () => executeCommand(item));
        });
        
        // Global keyboard shortcut
        ${props.variant === "modal" ? `
          document.addEventListener('keydown', (e) => {
            const triggers = '${triggerKey}'.split(',');
            const key = (e.metaKey ? 'cmd+' : '') + 
                       (e.ctrlKey ? 'ctrl+' : '') + 
                       (e.altKey ? 'alt+' : '') + 
                       (e.shiftKey ? 'shift+' : '') + 
                       e.key.toLowerCase();
            
            if (triggers.includes(key)) {
              e.preventDefault();
              if (container.classList.contains('hidden')) {
                openCommandPalette();
              } else {
                closeCommandPalette();
              }
            }
          });
        ` : ""}
        
        // Outside click
        ${props.closeOnOutsideClick && props.variant === "modal" ? `
          container.addEventListener('click', (e) => {
            if (e.target === container) {
              closeCommandPalette();
            }
          });
        ` : ""}
      })();
    </script>
  `;
}
function commandPaletteTemplate(props) {
  const variant = props.variant || "modal";
  const style = props.style || "modern";
  const backdrop = props.backdrop || "blur";
  const width = props.width || "lg";
  const maxHeight = props.maxHeight || "lg";
  const animated = props.animated !== false;
  const animationType = props.animationType || "scale";
  const layoutConfig = layoutVariants2[variant];
  const styleConfig = styleVariants2[style];
  const backdropClass = backdropStyles[backdrop];
  const widthClass = widthClasses[width];
  const maxHeightClass = maxHeightClasses[maxHeight];
  const animationClass = animated ? animationClasses[animationType] : "";
  let allItems = [];
  if (props.showRecent && props.recentItems) {
    allItems.push({ id: "recent-header", type: "category", label: "Recent" });
    allItems.push(...props.recentItems);
  }
  if (props.showSuggestions && props.suggestions) {
    allItems.push({ id: "suggestions-header", type: "category", label: "Suggestions" });
    allItems.push(...props.suggestions);
  }
  if (props.groups) {
    props.groups.forEach((group) => {
      allItems.push({ id: `${group.id}-header`, type: "category", label: group.label });
      allItems.push(...group.items);
    });
  } else {
    allItems.push(...props.commands);
  }
  const isModal = variant === "modal";
  return `
    <div class="${isModal ? `fixed inset-0 z-50 ${backdropClass} ${variant === "modal" ? "hidden" : ""}` : "relative"} 
      ${layoutConfig.container} ${props.containerClassName || ""}"
      data-command-palette>
      
      <div class="${isModal ? `flex items-${props.position || "center"} justify-center min-h-screen p-4` : ""}">
        <div class="${layoutConfig.modal} ${styleConfig.container} ${widthClass} ${animationClass} 
          ${props.className || ""}">
          
          <!-- Search Input -->
          <div class="${styleConfig.header}">
            ${generateSearchInput(props)}
            
            ${props.filters?.enabled ? `
              <div class="flex items-center gap-2 mt-3 px-3">
                ${props.filters.options.map((filter) => `
                  <button class="px-3 py-1 text-sm rounded-full transition-colors
                    ${props.filters?.active === filter ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"}"
                    data-filter="${filter}">
                    ${filter}
                  </button>
                `).join("")}
              </div>
            ` : ""}
          </div>
          
          <!-- Results List -->
          <div class="${layoutConfig.list} ${maxHeightClass} ${props.listClassName || ""}"
            role="listbox"
            id="command-list"
            data-command-list>
            
            ${props.loading ? `
              <div class="py-14 px-6 text-center">
                <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-white"></div>
              </div>
            ` : props.error ? `
              <div class="py-14 px-6 text-center">
                <div class="text-red-500 mb-2">
                  ${generateIcon2("alert-circle")}
                </div>
                <p class="text-sm text-red-600 dark:text-red-400">${props.error}</p>
              </div>
            ` : `
              ${allItems.map((item, index) => generateCommandItem(item, props, index)).join("")}
              
              <div data-empty-state style="display: none;">
                ${generateEmptyState(props)}
              </div>
            `}
          </div>
          
          <!-- Footer -->
          ${generateFooter(props)}
        </div>
      </div>
      
      ${props.showTriggerHint && variant === "modal" ? `
        <div class="fixed bottom-4 right-4 z-40">
          <div class="px-3 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 
            text-sm rounded-lg shadow-lg flex items-center gap-2">
            Press ${generateShortcut(props.triggerKey || "cmd+k")} to open
          </div>
        </div>
      ` : ""}
    </div>
    
    ${generateScript2(props)}
  `;
}

// interactive/command-palette/index.ts
var commandPaletteComponent = {
  // Basic Information
  id: "nx-interactive-command-palette",
  label: "Command Palette",
  category: "interactive",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="14" rx="2" ry="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>`,
  description: "Spotlight-style search and command interface with fuzzy search and keyboard navigation",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A sophisticated command palette component inspired by Spotlight, Alfred, and VS Code. Features fuzzy search, keyboard navigation, command shortcuts, recent items, AI suggestions, grouped commands, modal/inline modes, and extensive customization. Perfect for power users, productivity tools, and modern web applications requiring quick command access.",
    keywords: [
      // Primary keywords
      "command",
      "palette",
      "search",
      "spotlight",
      "alfred",
      "quick-action",
      // Feature keywords
      "fuzzy-search",
      "keyboard-navigation",
      "shortcuts",
      "commands",
      "actions",
      "quick-access",
      "productivity",
      "power-user",
      "command-bar",
      "omnibar",
      // UI keywords
      "modal",
      "overlay",
      "dropdown",
      "search-box",
      "command-menu",
      "action-menu",
      "quick-launcher",
      "universal-search",
      "global-search",
      // Style keywords
      "modern",
      "minimal",
      "glassmorphic",
      "dark",
      "terminal",
      "elegant",
      "playful",
      "neon",
      "spotlight-style",
      "alfred-style",
      "vscode-style",
      // Use case keywords
      "navigation",
      "search",
      "shortcuts",
      "productivity",
      "efficiency",
      "quick-actions",
      "command-execution",
      "app-launcher",
      "task-runner"
    ],
    useCases: [
      "search",
      "commands",
      "navigation",
      "quick-actions",
      "spotlight",
      "shortcuts",
      "productivity-tools",
      "admin-panels",
      "dashboards",
      "developer-tools",
      "content-management",
      "app-launcher"
    ],
    styles: [
      "modern",
      "minimal",
      "glassmorphic",
      "dark",
      "terminal",
      "elegant",
      "playful",
      "neon"
    ],
    variants: [
      "modal",
      "inline",
      "dropdown",
      "spotlight",
      "alfred",
      "vscode",
      "slack",
      "notion"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [],
    intents: [
      "Add command palette",
      "Create search interface",
      "Add quick actions",
      "Create spotlight search",
      "Add keyboard shortcuts",
      "Create command menu",
      "Add universal search",
      "Create action palette",
      "Add productivity tools",
      "Create quick launcher",
      "Add omnibar",
      "Create command bar"
    ],
    industries: [
      "technology",
      "saas",
      "productivity",
      "developer-tools",
      "enterprise",
      "dashboard",
      "admin-panel",
      "content-management",
      "project-management"
    ]
  },
  // Template & Rendering
  template: commandPaletteTemplate,
  // Default Props
  defaultProps: {
    commands: [
      {
        id: "home",
        type: "navigation",
        label: "Go to Home",
        description: "Navigate to homepage",
        icon: "home",
        href: "/",
        shortcut: "cmd+h",
        keywords: ["home", "main", "index"]
      },
      {
        id: "search",
        type: "action",
        label: "Search",
        description: "Search for content",
        icon: "search",
        action: "openSearch",
        shortcut: "cmd+f",
        keywords: ["find", "search", "look"]
      },
      {
        id: "settings",
        type: "navigation",
        label: "Settings",
        description: "Open settings panel",
        icon: "settings",
        href: "/settings",
        shortcut: "cmd+,",
        keywords: ["preferences", "config", "options"]
      },
      {
        id: "profile",
        type: "navigation",
        label: "Profile",
        description: "View your profile",
        icon: "user",
        href: "/profile",
        keywords: ["account", "user", "me"]
      },
      {
        id: "docs",
        type: "navigation",
        label: "Documentation",
        description: "Read the documentation",
        icon: "document",
        href: "/docs",
        badge: "New",
        badgeVariant: "primary",
        keywords: ["help", "guide", "manual"]
      }
    ],
    variant: "modal",
    style: "modern",
    searchBehavior: "instant",
    placeholder: "Search for commands...",
    showSearchIcon: true,
    showShortcuts: true,
    showRecent: false,
    showSuggestions: false,
    fuzzySearch: true,
    maxResults: 10,
    keyboardNav: true,
    triggerKey: "cmd+k,ctrl+k",
    showTriggerHint: true,
    autoFocus: true,
    closeOnSelect: true,
    closeOnEscape: true,
    closeOnOutsideClick: true,
    showFooter: true,
    backdrop: "blur",
    animated: true,
    animationType: "scale",
    width: "lg",
    maxHeight: "lg"
  },
  // Variants Configuration
  variants: paletteVariants,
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
  requiredProps: ["commands"],
  // Preview Configuration
  preview: {
    demoProps: {
      commands: [
        {
          id: "dashboard",
          type: "navigation",
          label: "Dashboard",
          description: "View your dashboard",
          icon: "home",
          href: "/dashboard",
          shortcut: "cmd+d",
          featured: true
        },
        {
          id: "create-project",
          type: "action",
          label: "Create New Project",
          description: "Start a new project",
          icon: "folder",
          action: "createProject",
          shortcut: "cmd+n",
          badge: "Pro",
          badgeVariant: "primary"
        },
        {
          id: "search-files",
          type: "search",
          label: "Search Files",
          description: "Find files in your workspace",
          icon: "search",
          action: "searchFiles",
          shortcut: "cmd+p"
        },
        {
          id: "separator-1",
          type: "separator",
          label: ""
        },
        {
          id: "invite-team",
          type: "action",
          label: "Invite Team Members",
          description: "Add people to your workspace",
          icon: "user",
          action: "inviteTeam",
          badge: "3 pending",
          badgeVariant: "warning"
        },
        {
          id: "notifications",
          type: "navigation",
          label: "Notifications",
          description: "View all notifications",
          icon: "bell",
          href: "/notifications",
          badge: "12",
          badgeVariant: "danger"
        },
        {
          id: "separator-2",
          type: "separator",
          label: ""
        },
        {
          id: "docs",
          type: "navigation",
          label: "Documentation",
          description: "Read the docs",
          icon: "document",
          href: "/docs",
          shortcut: "cmd+?"
        },
        {
          id: "support",
          type: "navigation",
          label: "Support",
          description: "Get help from our team",
          icon: "help-circle",
          href: "/support"
        },
        {
          id: "logout",
          type: "action",
          label: "Sign Out",
          description: "Sign out of your account",
          icon: "logout",
          action: "signOut",
          shortcut: "cmd+shift+q"
        }
      ],
      groups: [
        {
          id: "quick-actions",
          label: "Quick Actions",
          items: [
            {
              id: "new-task",
              type: "action",
              label: "New Task",
              icon: "plus",
              action: "createTask",
              shortcut: "cmd+t"
            },
            {
              id: "new-note",
              type: "action",
              label: "New Note",
              icon: "pencil",
              action: "createNote",
              shortcut: "cmd+shift+n"
            }
          ]
        },
        {
          id: "recent",
          label: "Recent",
          items: [
            {
              id: "recent-1",
              type: "recent",
              label: "Project Alpha",
              description: "Last edited 2 hours ago",
              icon: "clock",
              href: "/projects/alpha"
            },
            {
              id: "recent-2",
              type: "recent",
              label: "Meeting Notes",
              description: "Last edited yesterday",
              icon: "clock",
              href: "/notes/meeting"
            }
          ]
        }
      ],
      variant: "spotlight",
      style: "glassmorphic",
      searchBehavior: "instant",
      placeholder: "Type a command or search...",
      showShortcuts: true,
      showRecent: true,
      fuzzySearch: true,
      keyboardNav: true,
      triggerKey: "cmd+k,ctrl+k",
      showTriggerHint: true,
      emptyState: {
        icon: "search",
        title: "No commands found",
        description: "Try searching for something else"
      },
      footer: {
        left: void 0,
        right: "Press ESC to close"
      }
    },
    containerClasses: "",
    description: "Powerful command palette with fuzzy search, keyboard shortcuts, and quick actions"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["command", "palette", "search", "spotlight", "shortcuts", "productivity", "interactive"]
};
var command_palette_default = commandPaletteComponent;

// interactive/data-table/variants.ts
var layoutVariants3 = {
  default: {
    container: "w-full overflow-x-auto",
    table: "w-full",
    header: "",
    headerCell: "px-6 py-3 text-left text-xs font-medium uppercase tracking-wider",
    body: "divide-y divide-gray-200 dark:divide-gray-700",
    row: "",
    cell: "px-6 py-4 whitespace-nowrap",
    footer: ""
  },
  compact: {
    container: "w-full overflow-x-auto",
    table: "w-full",
    header: "",
    headerCell: "px-4 py-2 text-left text-xs font-medium uppercase tracking-wider",
    body: "divide-y divide-gray-200 dark:divide-gray-700",
    row: "",
    cell: "px-4 py-2 whitespace-nowrap text-sm",
    footer: ""
  },
  comfortable: {
    container: "w-full overflow-x-auto",
    table: "w-full",
    header: "",
    headerCell: "px-8 py-5 text-left text-sm font-semibold",
    body: "divide-y divide-gray-200 dark:divide-gray-700",
    row: "",
    cell: "px-8 py-6 whitespace-nowrap",
    footer: ""
  },
  striped: {
    container: "w-full overflow-x-auto",
    table: "w-full",
    header: "",
    headerCell: "px-6 py-3 text-left text-xs font-medium uppercase tracking-wider",
    body: "",
    row: "even:bg-gray-50 dark:even:bg-gray-800/50",
    cell: "px-6 py-4 whitespace-nowrap",
    footer: ""
  },
  bordered: {
    container: "w-full overflow-x-auto border border-gray-200 dark:border-gray-700 rounded-lg",
    table: "w-full",
    header: "border-b border-gray-200 dark:border-gray-700",
    headerCell: "px-6 py-3 text-left text-xs font-medium uppercase tracking-wider border-r last:border-r-0 border-gray-200 dark:border-gray-700",
    body: "",
    row: "border-b last:border-b-0 border-gray-200 dark:border-gray-700",
    cell: "px-6 py-4 whitespace-nowrap border-r last:border-r-0 border-gray-200 dark:border-gray-700",
    footer: "border-t border-gray-200 dark:border-gray-700"
  },
  borderless: {
    container: "w-full overflow-x-auto",
    table: "w-full",
    header: "",
    headerCell: "px-6 py-3 text-left text-xs font-medium uppercase tracking-wider",
    body: "",
    row: "",
    cell: "px-6 py-4 whitespace-nowrap",
    footer: ""
  },
  cards: {
    container: "w-full",
    table: "hidden lg:table w-full",
    header: "",
    headerCell: "px-6 py-3 text-left text-xs font-medium uppercase tracking-wider",
    body: "divide-y divide-gray-200 dark:divide-gray-700",
    row: "",
    cell: "px-6 py-4 whitespace-nowrap",
    footer: "",
    mobileCard: "lg:hidden space-y-4"
  },
  list: {
    container: "w-full",
    table: "hidden lg:table w-full",
    header: "",
    headerCell: "px-6 py-3 text-left text-xs font-medium uppercase tracking-wider",
    body: "divide-y divide-gray-200 dark:divide-gray-700",
    row: "",
    cell: "px-6 py-4 whitespace-nowrap",
    footer: "",
    mobileList: "lg:hidden divide-y divide-gray-200 dark:divide-gray-700"
  }
};
var styleVariants3 = {
  modern: {
    container: "bg-white dark:bg-gray-800 shadow rounded-lg",
    table: "",
    header: "bg-gray-50 dark:bg-gray-900",
    headerCell: "text-gray-500 dark:text-gray-400",
    headerSortIcon: "ml-2 text-gray-400",
    body: "bg-white dark:bg-gray-800",
    row: "hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors",
    cell: "text-gray-900 dark:text-white",
    footer: "bg-gray-50 dark:bg-gray-900",
    pagination: "bg-white dark:bg-gray-800 px-4 py-3 border-t border-gray-200 dark:border-gray-700",
    searchInput: "bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-lg",
    toolbar: "bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4"
  },
  minimal: {
    container: "",
    table: "",
    header: "",
    headerCell: "text-gray-700 dark:text-gray-300",
    headerSortIcon: "ml-1 text-gray-400",
    body: "",
    row: "hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors",
    cell: "text-gray-900 dark:text-white",
    footer: "",
    pagination: "py-3",
    searchInput: "border-0 border-b-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 bg-transparent",
    toolbar: "pb-4 mb-4 border-b border-gray-200 dark:border-gray-700"
  },
  rounded: {
    container: "bg-white dark:bg-gray-800 shadow-lg rounded-2xl overflow-hidden",
    table: "",
    header: "bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800",
    headerCell: "text-gray-600 dark:text-gray-300",
    headerSortIcon: "ml-2 text-gray-400",
    body: "",
    row: "hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors",
    cell: "text-gray-900 dark:text-white",
    footer: "bg-gray-50 dark:bg-gray-900",
    pagination: "bg-gray-50 dark:bg-gray-900 px-6 py-4",
    searchInput: "rounded-full bg-gray-100 dark:bg-gray-700 border-0",
    toolbar: "bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6 rounded-t-2xl"
  },
  shadowed: {
    container: "bg-white dark:bg-gray-900 shadow-2xl rounded-xl",
    table: "",
    header: "bg-gradient-to-r from-blue-600 to-purple-600 text-white",
    headerCell: "text-white",
    headerSortIcon: "ml-2 text-white/70",
    body: "",
    row: "hover:shadow-md hover:scale-[1.01] transition-all",
    cell: "text-gray-900 dark:text-white",
    footer: "bg-gray-100 dark:bg-gray-800",
    pagination: "bg-gray-100 dark:bg-gray-800 px-6 py-4",
    searchInput: "shadow-inner bg-gray-100 dark:bg-gray-800 border-0 rounded-lg",
    toolbar: "bg-white dark:bg-gray-900 p-6 border-b border-gray-200 dark:border-gray-700"
  },
  gradient: {
    container: "bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-xl",
    table: "",
    header: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
    headerCell: "text-white",
    headerSortIcon: "ml-2 text-white/80",
    body: "bg-white/50 dark:bg-gray-800/50",
    row: "hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 transition-all",
    cell: "text-gray-900 dark:text-white",
    footer: "",
    pagination: "bg-white/50 dark:bg-gray-800/50 px-6 py-4",
    searchInput: "bg-white/50 dark:bg-gray-800/50 backdrop-blur border border-purple-200 dark:border-purple-700 rounded-lg",
    toolbar: "bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6"
  },
  glassmorphic: {
    container: "backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20",
    table: "",
    header: "backdrop-blur-lg bg-white/20 dark:bg-gray-800/20",
    headerCell: "text-gray-700 dark:text-gray-200",
    headerSortIcon: "ml-2 text-gray-500",
    body: "",
    row: "hover:bg-white/20 dark:hover:bg-gray-700/20 transition-colors",
    cell: "text-gray-900 dark:text-white",
    footer: "backdrop-blur-lg bg-white/20 dark:bg-gray-800/20",
    pagination: "backdrop-blur-lg bg-white/20 dark:bg-gray-800/20 px-6 py-4",
    searchInput: "backdrop-blur bg-white/30 dark:bg-gray-800/30 border border-white/30 rounded-lg",
    toolbar: "backdrop-blur-lg bg-white/20 dark:bg-gray-800/20 p-6"
  },
  neon: {
    container: "bg-gray-900 rounded-lg border border-cyan-500/30",
    table: "",
    header: "bg-gray-900 border-b border-cyan-500/30",
    headerCell: "text-cyan-400",
    headerSortIcon: "ml-2 text-cyan-500",
    body: "bg-gray-900",
    row: "hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:bg-cyan-900/20 transition-all border-b border-cyan-500/10",
    cell: "text-gray-100",
    footer: "bg-gray-900 border-t border-cyan-500/30",
    pagination: "bg-gray-900 px-6 py-4 border-t border-cyan-500/30",
    searchInput: "bg-gray-800 border border-cyan-500/30 text-cyan-400 placeholder-cyan-400/50 focus:shadow-[0_0_10px_rgba(6,182,212,0.5)] rounded",
    toolbar: "bg-gray-900 p-4 border-b border-cyan-500/30"
  },
  brutalist: {
    container: "bg-white dark:bg-black border-4 border-black dark:border-white",
    table: "",
    header: "bg-yellow-400 dark:bg-purple-600 border-b-4 border-black dark:border-white",
    headerCell: "text-black dark:text-white font-black uppercase",
    headerSortIcon: "ml-2",
    body: "bg-white dark:bg-black",
    row: "hover:bg-red-400 dark:hover:bg-green-400 hover:text-white dark:hover:text-black transition-all border-b-2 border-black dark:border-white",
    cell: "text-black dark:text-white font-bold",
    footer: "bg-yellow-400 dark:bg-purple-600 border-t-4 border-black dark:border-white",
    pagination: "bg-yellow-400 dark:bg-purple-600 px-6 py-4 font-black",
    searchInput: "border-4 border-black dark:border-white bg-white dark:bg-black font-bold uppercase",
    toolbar: "bg-yellow-400 dark:bg-purple-600 p-4 border-b-4 border-black dark:border-white"
  }
};
var statusColors = {
  active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  inactive: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300",
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  success: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  error: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  warning: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  info: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
};
var actionButtonStyles = {
  view: "text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300",
  edit: "text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-300",
  delete: "text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"};
var dataTableVariants = {
  layout: layoutVariants3,
  style: styleVariants3
};

// interactive/data-table/template.ts
function generateTableHeader(columns, props) {
  const style = styleVariants3[props.style || "modern"];
  const layout = layoutVariants3[props.layout || "default"];
  return `
    <thead class="${layout.header} ${style.header}">
      <tr>
        ${props.showRowNumbers ? `
          <th class="${layout.headerCell} ${style.headerCell} w-12">#</th>
        ` : ""}
        ${props.selectable ? `
          <th class="${layout.headerCell} ${style.headerCell} w-12">
            <input type="checkbox" class="rounded" data-select-all>
          </th>
        ` : ""}
        ${columns.filter((col) => col.visible !== false).map((column) => `
          <th class="${layout.headerCell} ${style.headerCell} ${column.className || ""}"
            ${column.sortable && props.sortable !== false ? `
              data-sortable="${column.key}"
              data-sort-order="none"
              role="button"
            ` : ""}>
            <div class="flex items-center">
              <span>${column.label}</span>
              ${column.sortable && props.sortable !== false ? `
                <span class="${style.headerSortIcon}" data-sort-icon="${column.key}">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/>
                  </svg>
                </span>
              ` : ""}
              ${column.tooltip ? `
                <button class="ml-1 text-gray-400 hover:text-gray-600" data-tooltip="${column.tooltip}">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </button>
              ` : ""}
            </div>
          </th>
        `).join("")}
      </tr>
    </thead>
  `;
}
function formatCellValue(value, column) {
  if (value === null || value === void 0) return "-";
  switch (column.type) {
    case "status":
      const statusClass = statusColors[value.toLowerCase()] || statusColors.info;
      return `<span class="px-2 py-1 text-xs font-semibold rounded-full ${statusClass}">${value}</span>`;
    case "boolean":
      return value ? '<svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>' : '<svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>';
    case "image":
      return `<img src="${value}" alt="" class="w-10 h-10 rounded-full object-cover">`;
    case "date":
      return new Date(value).toLocaleDateString();
    case "number":
      return typeof value === "number" ? value.toLocaleString() : value;
    case "actions":
      return generateActionButtons(value);
    default:
      return String(value);
  }
}
function generateActionButtons(actions) {
  if (!actions) return "";
  const buttons = [];
  if (actions.view) {
    buttons.push(`
      <button class="${actionButtonStyles.view}" data-action="view" title="View">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
        </svg>
      </button>
    `);
  }
  if (actions.edit) {
    buttons.push(`
      <button class="${actionButtonStyles.edit}" data-action="edit" title="Edit">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
        </svg>
      </button>
    `);
  }
  if (actions.delete) {
    buttons.push(`
      <button class="${actionButtonStyles.delete}" data-action="delete" title="Delete">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
        </svg>
      </button>
    `);
  }
  return `<div class="flex items-center gap-2">${buttons.join("")}</div>`;
}
function generateTableRow(row, columns, props, index) {
  const style = styleVariants3[props.style || "modern"];
  const layout = layoutVariants3[props.layout || "default"];
  const isSelected = row._state?.selected;
  const isDisabled = row._state?.disabled;
  const isHighlighted = row._state?.highlight;
  return `
    <tr class="${layout.row} ${style.row} ${isSelected ? "bg-blue-50 dark:bg-blue-900/20" : ""} 
      ${isDisabled ? "opacity-50 pointer-events-none" : ""} 
      ${isHighlighted ? "ring-2 ring-blue-500" : ""}"
      data-row-id="${row.id}"
      ${props.clickableRows ? "cursor-pointer" : ""}>
      
      ${props.showRowNumbers ? `
        <td class="${layout.cell} ${style.cell} font-medium">${index + 1}</td>
      ` : ""}
      
      ${props.selectable ? `
        <td class="${layout.cell} ${style.cell}">
          <input type="checkbox" class="rounded" 
            data-row-select="${row.id}"
            ${isSelected ? "checked" : ""}
            ${isDisabled ? "disabled" : ""}>
        </td>
      ` : ""}
      
      ${columns.filter((col) => col.visible !== false).map((column) => {
    const value = column.key === "_actions" ? row._actions : row[column.key];
    const formattedValue = formatCellValue(value, column);
    const alignment = column.align === "center" ? "text-center" : column.align === "right" ? "text-right" : "text-left";
    return `
          <td class="${layout.cell} ${style.cell} ${alignment} ${column.className || ""}">
            ${formattedValue}
          </td>
        `;
  }).join("")}
    </tr>
    
    ${props.expandable && row._state?.expanded ? `
      <tr class="${style.expandedRow}">
        <td colspan="${columns.length + (props.showRowNumbers ? 1 : 0) + (props.selectable ? 1 : 0)}"
          class="px-6 py-4 bg-gray-50 dark:bg-gray-800">
          ${props.expandedRowTemplate || "Expanded content here..."}
        </td>
      </tr>
    ` : ""}
  `;
}
function generateToolbar(props) {
  if (!props.showToolbar) return "";
  const style = styleVariants3[props.style || "modern"];
  return `
    <div class="${style.toolbar}">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div class="flex items-center gap-4">
          ${props.title ? `
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">${props.title}</h3>
          ` : ""}
          
          ${props.bulkActions && props.bulkActions.length > 0 ? `
            <div class="flex items-center gap-2" data-bulk-actions style="display: none;">
              <span class="text-sm text-gray-600 dark:text-gray-400">
                <span data-selected-count>0</span> selected
              </span>
              ${props.bulkActions.map((action) => `
                <button class="px-3 py-1 text-sm font-medium rounded-lg
                  ${action.variant === "danger" ? "bg-red-600 text-white hover:bg-red-700" : action.variant === "secondary" ? "bg-gray-200 text-gray-800 hover:bg-gray-300" : "bg-blue-600 text-white hover:bg-blue-700"} transition-colors"
                  data-bulk-action="${action.action}">
                  ${action.icon || ""} ${action.label}
                </button>
              `).join("")}
            </div>
          ` : ""}
        </div>
        
        <div class="flex items-center gap-4">
          ${props.searchable ? `
            <div class="relative">
              <input type="text" 
                class="pl-10 pr-4 py-2 ${style.searchInput} w-64"
                placeholder="${props.searchPlaceholder || "Search..."}"
                data-table-search>
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" 
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>
          ` : ""}
          
          ${props.exportable ? `
            <div class="relative">
              <button class="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm font-medium
                hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                data-export-toggle>
                Export
                <svg class="inline-block w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              <div class="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg 
                border border-gray-200 dark:border-gray-700 hidden" data-export-menu>
                ${props.exportFormats?.map((format) => `
                  <button class="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                    data-export-format="${format}">
                    Export as ${format.toUpperCase()}
                  </button>
                `).join("")}
              </div>
            </div>
          ` : ""}
          
          ${props.columnVisibilityControl ? `
            <button class="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              data-column-toggle title="Toggle columns">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>
              </svg>
            </button>
          ` : ""}
          
          ${props.densityControl ? `
            <button class="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              data-density-toggle title="Table density">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          ` : ""}
        </div>
      </div>
    </div>
  `;
}
function generatePagination(props) {
  if (!props.pagination) return "";
  const style = styleVariants3[props.style || "modern"];
  const config = typeof props.pagination === "object" ? props.pagination : {
    currentPage: 1,
    pageSize: 10,
    totalItems: props.data.length
  };
  const totalPages = Math.ceil(config.totalItems / config.pageSize);
  return `
    <div class="${style.pagination}">
      <div class="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div class="flex items-center gap-4">
          ${config.showPageInfo !== false ? `
            <span class="text-sm text-gray-600 dark:text-gray-400">
              Showing ${(config.currentPage - 1) * config.pageSize + 1} to 
              ${Math.min(config.currentPage * config.pageSize, config.totalItems)} of 
              ${config.totalItems} entries
            </span>
          ` : ""}
          
          ${config.showPageSize !== false ? `
            <select class="text-sm border-gray-300 dark:border-gray-600 rounded-lg
              bg-white dark:bg-gray-700" data-page-size>
              ${(config.pageSizeOptions || [10, 25, 50, 100]).map((size) => `
                <option value="${size}" ${size === config.pageSize ? "selected" : ""}>
                  ${size} per page
                </option>
              `).join("")}
            </select>
          ` : ""}
        </div>
        
        <div class="flex items-center gap-2">
          <button class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg
            hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            data-page="first" ${config.currentPage === 1 ? "disabled" : ""}>
            First
          </button>
          <button class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg
            hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            data-page="prev" ${config.currentPage === 1 ? "disabled" : ""}>
            Previous
          </button>
          
          ${Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
    const page = config.currentPage - 2 + i;
    if (page < 1 || page > totalPages) return "";
    return `
              <button class="px-3 py-1 text-sm rounded-lg
                ${page === config.currentPage ? "bg-blue-600 text-white" : "border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"}"
                data-page="${page}">
                ${page}
              </button>
            `;
  }).join("")}
          
          <button class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg
            hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            data-page="next" ${config.currentPage === totalPages ? "disabled" : ""}>
            Next
          </button>
          <button class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg
            hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            data-page="last" ${config.currentPage === totalPages ? "disabled" : ""}>
            Last
          </button>
        </div>
      </div>
    </div>
  `;
}
function dataTableTemplate(props) {
  const layout = props.layout || "default";
  const style = props.style || "modern";
  const layoutConfig = layoutVariants3[layout];
  const styleConfig = styleVariants3[style];
  const visibleColumns = props.columns.filter((col) => col.visible !== false);
  return `
    <div id="${props.tableId || "data-table"}" 
      class="${styleConfig.container} ${props.containerClassName || ""}"
      data-table-container>
      
      ${generateToolbar(props)}
      
      ${props.loading ? `
        <div class="flex items-center justify-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ` : props.data.length === 0 ? `
        <div class="text-center py-12 text-gray-500 dark:text-gray-400">
          ${props.emptyMessage || "No data available"}
        </div>
      ` : `
        <div class="${layoutConfig.container}">
          <table class="${layoutConfig.table} ${props.tableClassName || ""}">
            ${generateTableHeader(visibleColumns, props)}
            
            <tbody class="${layoutConfig.body} ${styleConfig.body}">
              ${props.data.map(
    (row, index) => generateTableRow(row, visibleColumns, props, index)
  ).join("")}
            </tbody>
          </table>
        </div>
        
        ${generatePagination(props)}
      `}
    </div>
    
    <script>
      (function() {
        const container = document.querySelector('[data-table-container]');
        let currentSort = ${JSON.stringify(props.defaultSort || { key: null, order: "none" })};
        
        // Sorting
        ${props.sortable !== false ? `
          container.querySelectorAll('[data-sortable]').forEach(header => {
            header.addEventListener('click', () => {
              const key = header.dataset.sortable;
              const currentOrder = header.dataset.sortOrder;
              const newOrder = currentOrder === 'asc' ? 'desc' : 
                              currentOrder === 'desc' ? 'none' : 'asc';
              
              // Reset other headers
              container.querySelectorAll('[data-sortable]').forEach(h => {
                h.dataset.sortOrder = 'none';
              });
              
              header.dataset.sortOrder = newOrder;
              currentSort = { key, order: newOrder };
              
              ${props.onSort ? `
                if (window.${props.onSort}) {
                  window.${props.onSort}(key, newOrder);
                }
              ` : ""}
            });
          });
        ` : ""}
        
        // Row selection
        ${props.selectable ? `
          const selectAll = container.querySelector('[data-select-all]');
          const rowSelects = container.querySelectorAll('[data-row-select]');
          const bulkActions = container.querySelector('[data-bulk-actions]');
          const selectedCount = container.querySelector('[data-selected-count]');
          
          selectAll?.addEventListener('change', (e) => {
            rowSelects.forEach(checkbox => {
              checkbox.checked = e.target.checked;
            });
            updateBulkActions();
          });
          
          rowSelects.forEach(checkbox => {
            checkbox.addEventListener('change', updateBulkActions);
          });
          
          function updateBulkActions() {
            const selected = Array.from(rowSelects).filter(cb => cb.checked);
            if (bulkActions) {
              bulkActions.style.display = selected.length > 0 ? 'flex' : 'none';
              if (selectedCount) {
                selectedCount.textContent = selected.length;
              }
            }
            
            ${props.onRowSelect ? `
              if (window.${props.onRowSelect}) {
                const selectedIds = selected.map(cb => cb.dataset.rowSelect);
                window.${props.onRowSelect}(selectedIds);
              }
            ` : ""}
          }
        ` : ""}
        
        // Search
        ${props.searchable ? `
          const searchInput = container.querySelector('[data-table-search]');
          searchInput?.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            
            ${props.onSearch ? `
              if (window.${props.onSearch}) {
                window.${props.onSearch}(query);
              }
            ` : ""}
          });
        ` : ""}
        
        // Row click
        ${props.clickableRows ? `
          container.querySelectorAll('[data-row-id]').forEach(row => {
            row.addEventListener('click', (e) => {
              if (e.target.type === 'checkbox' || e.target.closest('button')) return;
              
              const rowId = row.dataset.rowId;
              ${props.onRowClick ? `
                if (window.${props.onRowClick}) {
                  window.${props.onRowClick}(rowId);
                }
              ` : ""}
            });
          });
        ` : ""}
        
        // Export
        ${props.exportable ? `
          const exportToggle = container.querySelector('[data-export-toggle]');
          const exportMenu = container.querySelector('[data-export-menu]');
          
          exportToggle?.addEventListener('click', () => {
            exportMenu?.classList.toggle('hidden');
          });
          
          container.querySelectorAll('[data-export-format]').forEach(button => {
            button.addEventListener('click', () => {
              const format = button.dataset.exportFormat;
              exportMenu?.classList.add('hidden');
              
              ${props.onExport ? `
                if (window.${props.onExport}) {
                  window.${props.onExport}(format);
                }
              ` : ""}
            });
          });
        ` : ""}
        
        // Pagination
        ${props.pagination ? `
          container.querySelectorAll('[data-page]').forEach(button => {
            button.addEventListener('click', () => {
              const action = button.dataset.page;
              let newPage = ${typeof props.pagination === "object" ? props.pagination.currentPage : 1};
              
              if (action === 'first') newPage = 1;
              else if (action === 'last') newPage = ${Math.ceil((typeof props.pagination === "object" ? props.pagination.totalItems : props.data.length) / (typeof props.pagination === "object" ? props.pagination.pageSize : 10))};
              else if (action === 'prev') newPage--;
              else if (action === 'next') newPage++;
              else newPage = parseInt(action);
              
              ${props.onPageChange ? `
                if (window.${props.onPageChange}) {
                  window.${props.onPageChange}(newPage);
                }
              ` : ""}
            });
          });
        ` : ""}
      })();
    </script>
  `;
}

// interactive/data-table/index.ts
var dataTableComponent = {
  // Basic Information
  id: "nx-interactive-data-table",
  label: "Data Table",
  category: "interactive",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <line x1="3" y1="9" x2="21" y2="9"/>
    <line x1="3" y1="15" x2="21" y2="15"/>
    <line x1="9" y1="3" x2="9" y2="21"/>
    <line x1="15" y1="3" x2="15" y2="21"/>
  </svg>`,
  description: "Sortable and filterable data table with advanced features",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive data table component with sorting, filtering, pagination, row selection, and export capabilities. Supports multiple layouts, responsive design, and advanced features like virtualization, column resizing, and bulk actions. Perfect for displaying and managing large datasets.",
    keywords: [
      // Primary keywords
      "data table",
      "table",
      "grid",
      "list",
      "data grid",
      "sortable",
      "filterable",
      "pagination",
      "searchable",
      // Feature keywords
      "sortable-table",
      "filterable-table",
      "paginated-table",
      "searchable-table",
      "row-selection",
      "bulk-actions",
      "export-data",
      "column-sorting",
      "column-filtering",
      "responsive-table",
      "data-management",
      "table-view",
      // Layout keywords
      "striped-table",
      "bordered-table",
      "compact-table",
      "comfortable-table",
      "card-view",
      "list-view",
      "mobile-responsive",
      "adaptive-layout",
      // Use case keywords
      "admin-panel",
      "dashboard-table",
      "user-management",
      "product-list",
      "order-table",
      "inventory-grid",
      "analytics-table",
      "report-table",
      "crm-table",
      "employee-list",
      "transaction-history",
      "log-viewer",
      // Technical keywords
      "virtualized-table",
      "infinite-scroll",
      "lazy-loading",
      "column-resize",
      "column-reorder",
      "sticky-header",
      "fixed-columns",
      "row-expansion"
    ],
    useCases: [
      "data-table",
      "admin-table",
      "dashboard-grid",
      "user-list",
      "product-table",
      "order-management",
      "inventory-tracking",
      "analytics-display",
      "report-viewer",
      "log-table",
      "crm-grid"
    ],
    styles: [
      "modern",
      "minimal",
      "rounded",
      "shadowed",
      "gradient",
      "glassmorphic",
      "neon",
      "brutalist"
    ],
    variants: [
      "default",
      "compact",
      "comfortable",
      "striped",
      "bordered",
      "borderless",
      "cards",
      "list"
    ],
    difficulty: "advanced",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [],
    intents: [
      "Add data table",
      "Create sortable table",
      "Add filterable grid",
      "Create paginated table",
      "Add searchable list",
      "Create admin table",
      "Add user management",
      "Create product grid",
      "Add order table",
      "Create report viewer",
      "Add analytics table",
      "Create dashboard grid"
    ],
    industries: [
      "saas",
      "e-commerce",
      "analytics",
      "admin",
      "crm",
      "erp",
      "dashboard",
      "reporting",
      "finance",
      "healthcare"
    ]
  },
  // Template & Rendering
  template: dataTableTemplate,
  // Default Props
  defaultProps: {
    columns: [
      { key: "id", label: "ID", type: "number", sortable: true, width: "80px" },
      { key: "name", label: "Name", type: "text", sortable: true, filterable: true },
      { key: "email", label: "Email", type: "text", sortable: true, filterable: true },
      { key: "role", label: "Role", type: "text", sortable: true, filterable: true },
      { key: "status", label: "Status", type: "status", sortable: true, filterable: true },
      { key: "created", label: "Created", type: "date", sortable: true },
      { key: "_actions", label: "Actions", type: "actions", align: "center" }
    ],
    data: [
      {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        role: "Admin",
        status: "active",
        created: "2024-01-01",
        _actions: { view: true, edit: true, delete: true }
      },
      {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        role: "Editor",
        status: "active",
        created: "2024-01-02",
        _actions: { view: true, edit: true, delete: false }
      },
      {
        id: 3,
        name: "Bob Johnson",
        email: "bob@example.com",
        role: "Viewer",
        status: "pending",
        created: "2024-01-03",
        _actions: { view: true, edit: false, delete: false }
      }
    ],
    layout: "default",
    style: "modern",
    sortable: true,
    filterable: true,
    searchable: true,
    pagination: {
      currentPage: 1,
      pageSize: 10,
      totalItems: 3,
      showPageSize: true,
      showPageInfo: true
    },
    selectable: true,
    selectionType: "multiple",
    showToolbar: true,
    hoverEffect: true,
    stickyHeader: true,
    exportable: true,
    exportFormats: ["csv", "json", "excel"],
    emptyMessage: "No data available"
  },
  // Variants Configuration
  variants: dataTableVariants,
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
  requiredProps: ["columns", "data"],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "User Management",
      description: "Manage system users and permissions",
      columns: [
        { key: "avatar", label: "", type: "image", width: "50px" },
        { key: "name", label: "Full Name", type: "text", sortable: true, filterable: true },
        { key: "email", label: "Email Address", type: "text", sortable: true, filterable: true },
        { key: "department", label: "Department", type: "text", sortable: true, filterable: true },
        { key: "role", label: "Role", type: "text", sortable: true, filterable: true },
        { key: "status", label: "Status", type: "status", sortable: true, filterable: true, align: "center" },
        { key: "lastActive", label: "Last Active", type: "date", sortable: true },
        { key: "actions", label: "", type: "actions", align: "right", width: "120px" }
      ],
      data: [
        {
          id: 1,
          avatar: "https://i.pravatar.cc/150?img=1",
          name: "Sarah Johnson",
          email: "sarah.johnson@company.com",
          department: "Engineering",
          role: "Senior Developer",
          status: "active",
          lastActive: "2024-01-16",
          actions: { view: true, edit: true, delete: true },
          _state: { highlight: true }
        },
        {
          id: 2,
          avatar: "https://i.pravatar.cc/150?img=2",
          name: "Michael Chen",
          email: "michael.chen@company.com",
          department: "Design",
          role: "UI/UX Designer",
          status: "active",
          lastActive: "2024-01-16",
          actions: { view: true, edit: true, delete: false }
        },
        {
          id: 3,
          avatar: "https://i.pravatar.cc/150?img=3",
          name: "Emily Davis",
          email: "emily.davis@company.com",
          department: "Marketing",
          role: "Marketing Manager",
          status: "active",
          lastActive: "2024-01-15",
          actions: { view: true, edit: true, delete: false }
        },
        {
          id: 4,
          avatar: "https://i.pravatar.cc/150?img=4",
          name: "James Wilson",
          email: "james.wilson@company.com",
          department: "Sales",
          role: "Sales Representative",
          status: "pending",
          lastActive: "2024-01-14",
          actions: { view: true, edit: true, delete: true }
        },
        {
          id: 5,
          avatar: "https://i.pravatar.cc/150?img=5",
          name: "Lisa Anderson",
          email: "lisa.anderson@company.com",
          department: "HR",
          role: "HR Specialist",
          status: "active",
          lastActive: "2024-01-16",
          actions: { view: true, edit: false, delete: false }
        },
        {
          id: 6,
          avatar: "https://i.pravatar.cc/150?img=6",
          name: "Robert Martinez",
          email: "robert.martinez@company.com",
          department: "Finance",
          role: "Financial Analyst",
          status: "inactive",
          lastActive: "2024-01-10",
          actions: { view: true, edit: true, delete: true },
          _state: { disabled: true }
        },
        {
          id: 7,
          avatar: "https://i.pravatar.cc/150?img=7",
          name: "Amanda Thompson",
          email: "amanda.thompson@company.com",
          department: "Operations",
          role: "Operations Manager",
          status: "active",
          lastActive: "2024-01-16",
          actions: { view: true, edit: true, delete: false }
        },
        {
          id: 8,
          avatar: "https://i.pravatar.cc/150?img=8",
          name: "David Brown",
          email: "david.brown@company.com",
          department: "Engineering",
          role: "DevOps Engineer",
          status: "active",
          lastActive: "2024-01-15",
          actions: { view: true, edit: true, delete: false }
        }
      ],
      layout: "striped",
      style: "modern",
      sortable: true,
      defaultSort: { key: "name", order: "asc" },
      filterable: true,
      searchable: true,
      searchPlaceholder: "Search users...",
      pagination: {
        currentPage: 1,
        pageSize: 10,
        totalItems: 8,
        pageSizeOptions: [5, 10, 25, 50],
        showPageSize: true,
        showPageInfo: true
      },
      selectable: true,
      selectionType: "multiple",
      showToolbar: true,
      toolbarActions: [
        { label: "Add User", icon: "+", action: "addUser", variant: "primary" },
        { label: "Import", action: "importUsers", variant: "secondary" }
      ],
      bulkActions: [
        { label: "Export Selected", action: "exportSelected" },
        { label: "Delete Selected", action: "deleteSelected", variant: "danger" }
      ],
      hoverEffect: true,
      clickableRows: true,
      showRowNumbers: false,
      stickyHeader: true,
      exportable: true,
      exportFormats: ["csv", "json", "excel", "pdf"],
      densityControl: true,
      columnVisibilityControl: true,
      responsive: {
        breakpoint: 768,
        mobileLayout: "cards"
      }
    },
    containerClasses: "",
    description: "Advanced data table with sorting, filtering, pagination, and selection"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["table", "data", "grid", "list", "sorting", "filtering", "pagination", "interactive"]
};
var data_table_default = dataTableComponent;

// interactive/feature-comparison/variants.ts
var layoutVariants4 = {
  table: {
    container: "overflow-x-auto",
    table: "w-full border-collapse",
    thead: "sticky top-0 z-10",
    tbody: "",
    row: "border-b border-gray-200 dark:border-gray-700",
    headerRow: "border-b-2 border-gray-300 dark:border-gray-600",
    cell: "px-4 py-3 text-left",
    headerCell: "px-4 py-4 text-left font-semibold",
    planCell: "px-4 py-6 text-center",
    featureCell: "px-4 py-3",
    valueCell: "px-4 py-3 text-center"
  },
  cards: {
    container: "space-y-8",
    grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
    card: "bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700",
    header: "text-center mb-6 pb-6 border-b border-gray-200 dark:border-gray-700",
    features: "space-y-4",
    feature: "flex items-center justify-between py-2",
    cta: "mt-6 pt-6 border-t border-gray-200 dark:border-gray-700"
  },
  accordion: {
    container: "space-y-4",
    section: "border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden",
    header: "bg-gray-50 dark:bg-gray-800 px-6 py-4 cursor-pointer flex items-center justify-between",
    content: "px-6 py-4 space-y-4",
    collapsed: "hidden",
    grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
  },
  tabs: {
    container: "space-y-6",
    tabList: "flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto",
    tab: "px-6 py-3 text-sm font-medium border-b-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600 whitespace-nowrap",
    tabActive: "border-blue-500 text-blue-600 dark:text-blue-400",
    tabContent: "hidden",
    tabContentActive: "block",
    comparison: "grid grid-cols-1 md:grid-cols-2 gap-8",
    planDetails: "space-y-6"
  },
  sidebar: {
    container: "grid grid-cols-1 lg:grid-cols-4 gap-8",
    sidebar: "lg:col-span-1 space-y-4",
    content: "lg:col-span-3",
    sidebarSection: "bg-gray-50 dark:bg-gray-800 rounded-lg p-4",
    planList: "space-y-2",
    planItem: "p-3 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700",
    planActive: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    features: "space-y-4"
  },
  modal: {
    container: "fixed inset-0 z-50 flex items-center justify-center bg-black/50",
    modal: "bg-white dark:bg-gray-800 rounded-2xl max-w-6xl max-h-[90vh] w-full mx-4 overflow-hidden",
    header: "px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between",
    content: "p-6 overflow-y-auto max-h-[calc(90vh-120px)]",
    close: "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
  },
  split: {
    container: "grid grid-cols-1 lg:grid-cols-2 gap-8 h-full",
    side: "space-y-6",
    comparison: "sticky top-8 bg-gray-50 dark:bg-gray-800 rounded-xl p-6",
    features: "space-y-4",
    feature: "flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-0"
  },
  grid: {
    container: "space-y-8",
    header: "text-center mb-8",
    grid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
    item: "bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700",
    features: "space-y-3 mt-4",
    feature: "flex items-center gap-3"
  }
};
var styleVariants4 = {
  modern: {
    container: "",
    table: "bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden",
    header: "bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white",
    cell: "text-gray-700 dark:text-gray-300",
    planHeader: "bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-100",
    popularPlan: "bg-gradient-to-r from-blue-600 to-purple-600 text-white",
    feature: "text-gray-700 dark:text-gray-300",
    value: "text-gray-900 dark:text-white font-medium",
    included: "text-green-600 dark:text-green-400",
    notIncluded: "text-gray-400 dark:text-gray-600",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors",
    secondaryButton: "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors"
  },
  minimal: {
    container: "",
    table: "bg-white dark:bg-gray-900",
    header: "text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-800",
    cell: "text-gray-600 dark:text-gray-400",
    planHeader: "text-gray-900 dark:text-white font-medium",
    popularPlan: "border-2 border-gray-900 dark:border-white",
    feature: "text-gray-700 dark:text-gray-300 text-sm",
    value: "text-gray-900 dark:text-white",
    included: "text-gray-900 dark:text-white",
    notIncluded: "text-gray-300 dark:text-gray-700",
    button: "bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium px-6 py-2 transition-colors",
    secondaryButton: "border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium px-6 py-2 transition-colors"
  },
  bordered: {
    container: "border-2 border-gray-200 dark:border-gray-700 rounded-xl",
    table: "bg-white dark:bg-gray-800",
    header: "bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white border-b-2 border-gray-200 dark:border-gray-700",
    cell: "text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-gray-700 last:border-r-0",
    planHeader: "border-2 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-100",
    popularPlan: "border-2 border-blue-600 bg-blue-600 text-white",
    feature: "text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-gray-700",
    value: "text-gray-900 dark:text-white font-semibold border-r border-gray-200 dark:border-gray-700 last:border-r-0",
    included: "text-green-600 dark:text-green-400",
    notIncluded: "text-gray-400 dark:text-gray-600",
    button: "border-2 border-blue-600 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg transition-all",
    secondaryButton: "border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold px-6 py-3 rounded-lg transition-all"
  },
  shadowed: {
    container: "",
    table: "bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden",
    header: "bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white",
    cell: "text-gray-700 dark:text-gray-300",
    planHeader: "bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/50 dark:to-blue-900/30 text-blue-900 dark:text-blue-100 shadow-md",
    popularPlan: "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg",
    feature: "text-gray-700 dark:text-gray-300",
    value: "text-gray-900 dark:text-white font-medium",
    included: "text-green-600 dark:text-green-400",
    notIncluded: "text-gray-400 dark:text-gray-600",
    button: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all",
    secondaryButton: "bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-300 dark:border-gray-600"
  },
  filled: {
    container: "bg-gray-100 dark:bg-gray-900 rounded-2xl p-8",
    table: "bg-white dark:bg-gray-800 rounded-xl shadow-sm",
    header: "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white",
    cell: "text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800",
    planHeader: "bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-100",
    popularPlan: "bg-blue-600 text-white",
    feature: "text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700",
    value: "text-gray-900 dark:text-white font-medium bg-white dark:bg-gray-800",
    included: "text-green-600 dark:text-green-400",
    notIncluded: "text-gray-400 dark:text-gray-600",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-md",
    secondaryButton: "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors"
  },
  striped: {
    container: "",
    table: "bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden",
    header: "bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white",
    cell: "text-gray-700 dark:text-gray-300",
    planHeader: "bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-100",
    popularPlan: "bg-blue-600 text-white",
    feature: "text-gray-700 dark:text-gray-300",
    value: "text-gray-900 dark:text-white font-medium",
    included: "text-green-600 dark:text-green-400",
    notIncluded: "text-gray-400 dark:text-gray-600",
    button: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors",
    secondaryButton: "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors",
    oddRow: "bg-gray-50 dark:bg-gray-800",
    evenRow: "bg-white dark:bg-gray-900"
  },
  gradient: {
    container: "bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8",
    table: "bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-xl shadow-xl",
    header: "bg-gradient-to-r from-blue-600 to-purple-600 text-white",
    cell: "text-gray-700 dark:text-gray-300",
    planHeader: "bg-gradient-to-r from-blue-500 to-purple-500 text-white",
    popularPlan: "bg-gradient-to-r from-yellow-400 to-orange-500 text-white",
    feature: "text-gray-700 dark:text-gray-300",
    value: "text-gray-900 dark:text-white font-medium",
    included: "text-green-600 dark:text-green-400",
    notIncluded: "text-gray-400 dark:text-gray-600",
    button: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-lg transition-all",
    secondaryButton: "bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 hover:from-gray-300 hover:to-gray-400 dark:hover:from-gray-600 dark:hover:to-gray-500 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-all"
  },
  glassmorphic: {
    container: "backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20 p-8",
    table: "backdrop-blur-lg bg-white/20 dark:bg-gray-800/20 rounded-xl border border-white/30 dark:border-gray-700/30",
    header: "backdrop-blur bg-white/40 dark:bg-gray-800/40 text-gray-900 dark:text-white border-b border-white/30 dark:border-gray-700/30",
    cell: "text-gray-700 dark:text-gray-300",
    planHeader: "backdrop-blur bg-blue-500/20 text-blue-900 dark:text-blue-100 border border-blue-500/30",
    popularPlan: "backdrop-blur bg-blue-600/80 text-white",
    feature: "text-gray-700 dark:text-gray-300",
    value: "text-gray-900 dark:text-white font-medium",
    included: "text-green-600 dark:text-green-400",
    notIncluded: "text-gray-400 dark:text-gray-600",
    button: "backdrop-blur bg-blue-600/80 hover:bg-blue-700/80 text-white font-semibold px-6 py-3 rounded-lg transition-colors",
    secondaryButton: "backdrop-blur bg-white/20 dark:bg-gray-800/20 hover:bg-white/30 dark:hover:bg-gray-800/30 text-gray-700 dark:text-gray-300 font-medium px-6 py-3 rounded-lg transition-colors border border-white/30 dark:border-gray-700/30"
  }
};
var sizeVariants = {
  sm: {
    container: "text-sm",
    cell: "px-3 py-2",
    headerCell: "px-3 py-3",
    planCell: "px-3 py-4",
    button: "px-4 py-2 text-sm",
    title: "text-lg",
    subtitle: "text-sm",
    description: "text-sm",
    spacing: "space-y-3"
  },
  md: {
    container: "text-base",
    cell: "px-4 py-3",
    headerCell: "px-4 py-4",
    planCell: "px-4 py-6",
    button: "px-6 py-3 text-base",
    title: "text-xl",
    subtitle: "text-base",
    description: "text-base",
    spacing: "space-y-4"
  },
  lg: {
    container: "text-lg",
    cell: "px-6 py-4",
    headerCell: "px-6 py-5",
    planCell: "px-6 py-8",
    button: "px-8 py-4 text-lg",
    title: "text-2xl",
    subtitle: "text-lg",
    description: "text-lg",
    spacing: "space-y-6"
  },
  xl: {
    container: "text-xl",
    cell: "px-8 py-5",
    headerCell: "px-8 py-6",
    planCell: "px-8 py-10",
    button: "px-10 py-5 text-xl",
    title: "text-3xl",
    subtitle: "text-xl",
    description: "text-xl",
    spacing: "space-y-8"
  }
};
var featureIcons = {
  included: `<svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
  </svg>`,
  notIncluded: `<svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>`,
  info: `<svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`,
  unlimited: `<svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
  </svg>`
};
var importanceColors = {
  low: "text-gray-500 dark:text-gray-400",
  medium: "text-blue-600 dark:text-blue-400",
  high: "text-orange-600 dark:text-orange-400",
  critical: "text-red-600 dark:text-red-400"
};
var planColors = {
  blue: {
    header: "bg-blue-500 text-white",
    badge: "bg-blue-100 text-blue-800",
    button: "bg-blue-600 hover:bg-blue-700 text-white",
    highlight: "border-blue-500"
  },
  green: {
    header: "bg-green-500 text-white",
    badge: "bg-green-100 text-green-800",
    button: "bg-green-600 hover:bg-green-700 text-white",
    highlight: "border-green-500"
  },
  purple: {
    header: "bg-purple-500 text-white",
    badge: "bg-purple-100 text-purple-800",
    button: "bg-purple-600 hover:bg-purple-700 text-white",
    highlight: "border-purple-500"
  },
  orange: {
    header: "bg-orange-500 text-white",
    badge: "bg-orange-100 text-orange-800",
    button: "bg-orange-600 hover:bg-orange-700 text-white",
    highlight: "border-orange-500"
  },
  red: {
    header: "bg-red-500 text-white",
    badge: "bg-red-100 text-red-800",
    button: "bg-red-600 hover:bg-red-700 text-white",
    highlight: "border-red-500"
  },
  gray: {
    header: "bg-gray-500 text-white",
    badge: "bg-gray-100 text-gray-800",
    button: "bg-gray-600 hover:bg-gray-700 text-white",
    highlight: "border-gray-500"
  }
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
var featureComparisonVariants = {
  layout: layoutVariants4,
  style: styleVariants4,
  size: sizeVariants
};

// interactive/feature-comparison/template.ts
function formatFeatureValue(value, feature) {
  if (typeof value === "boolean") {
    return {
      display: "",
      icon: value ? featureIcons.included : featureIcons.notIncluded,
      className: value ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
    };
  }
  if (typeof value === "string") {
    if (value.toLowerCase() === "unlimited" || value.toLowerCase() === "\u221E") {
      return {
        display: "Unlimited",
        icon: featureIcons.unlimited,
        className: "text-green-600 dark:text-green-400"
      };
    }
    return {
      display: value,
      icon: "",
      className: "text-gray-900 dark:text-white"
    };
  }
  if (typeof value === "number") {
    return {
      display: value.toLocaleString(),
      icon: "",
      className: "text-gray-900 dark:text-white"
    };
  }
  if (typeof value === "object" && value !== null) {
    return {
      display: value.display || value.value.toString(),
      icon: value.icon || "",
      className: value.color || "text-gray-900 dark:text-white"
    };
  }
  return {
    display: "N/A",
    icon: featureIcons.notIncluded,
    className: "text-gray-400 dark:text-gray-600"
  };
}
function generateTableLayout(props) {
  const style = props.style || "modern";
  const size = props.size || "md";
  const layoutConfig = layoutVariants4.table;
  const styleConfig = styleVariants4[style];
  const sizeConfig = sizeVariants[size];
  const features = props.features || [];
  const plans = props.plans || [];
  return `
    <div class="${layoutConfig.container}">
      <table class="${layoutConfig.table} ${styleConfig.table} ${sizeConfig.container}">
        <thead class="${layoutConfig.thead} ${styleConfig.header}">
          <tr class="${layoutConfig.headerRow}">
            <th class="${layoutConfig.headerCell} ${sizeConfig.headerCell}">
              <div class="flex items-center gap-2">
                <span class="font-semibold">Features</span>
                ${props.enableFiltering ? `
                  <button class="text-sm text-blue-600 hover:text-blue-700" data-toggle-filters>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
                    </svg>
                  </button>
                ` : ""}
              </div>
            </th>
            ${plans.map((plan) => `
              <th class="${layoutConfig.planCell} ${sizeConfig.planCell} ${plan.popular ? styleConfig.popularPlan : styleConfig.planHeader} ${plan.className || ""}" 
                data-plan="${plan.id}">
                <div class="space-y-2">
                  ${plan.badge ? `
                    <span class="inline-block px-2 py-1 text-xs font-semibold bg-yellow-100 text-yellow-800 rounded-full">
                      ${plan.badge}
                    </span>
                  ` : ""}
                  
                  <div class="flex items-center justify-center gap-2">
                    ${plan.icon ? `<div class="w-6 h-6">${plan.icon}</div>` : ""}
                    <h3 class="font-bold text-lg">${plan.name}</h3>
                  </div>
                  
                  ${plan.description ? `
                    <p class="text-sm opacity-90">${plan.description}</p>
                  ` : ""}
                  
                  ${props.showPrices && plan.price ? `
                    <div class="space-y-1">
                      <div class="flex items-baseline justify-center gap-1">
                        ${plan.price.originalAmount ? `
                          <span class="text-sm line-through opacity-60">
                            ${plan.price.currency || "$"}${plan.price.originalAmount}
                          </span>
                        ` : ""}
                        <span class="text-2xl font-bold">
                          ${plan.price.currency || "$"}${plan.price.amount}
                        </span>
                        ${plan.price.period ? `
                          <span class="text-sm opacity-80">/${plan.price.period}</span>
                        ` : ""}
                      </div>
                    </div>
                  ` : ""}
                  
                  ${props.showCTA && plan.cta ? `
                    <button class="${styleConfig.button} ${sizeConfig.button} mt-4"
                      ${plan.cta.onClick ? `onclick="${plan.cta.onClick}('${plan.id}')"` : ""}
                      ${plan.cta.url ? `onclick="window.open('${plan.cta.url}', '_blank')"` : ""}
                      ${plan.cta.disabled ? "disabled" : ""}>
                      ${plan.cta.text}
                    </button>
                  ` : ""}
                </div>
              </th>
            `).join("")}
          </tr>
        </thead>
        
        <tbody class="${layoutConfig.tbody}">
          ${features.map((feature, featureIndex) => `
            <tr class="${layoutConfig.row} ${props.style === "striped" ? featureIndex % 2 === 0 ? styleConfig.evenRow : styleConfig.oddRow : ""}"
              data-feature="${feature.id}"
              data-category="${feature.category || ""}"
              data-importance="${feature.importance || ""}">
              
              <td class="${layoutConfig.featureCell} ${sizeConfig.cell} ${styleConfig.feature}">
                <div class="flex items-center gap-3">
                  ${props.showIcons && feature.icon ? `
                    <div class="w-5 h-5 text-gray-600 dark:text-gray-400">
                      ${feature.icon}
                    </div>
                  ` : ""}
                  
                  <div class="flex-grow">
                    <div class="flex items-center gap-2">
                      <span class="font-medium">${feature.name}</span>
                      ${feature.importance ? `
                        <span class="w-2 h-2 rounded-full ${importanceColors[feature.importance]}"></span>
                      ` : ""}
                      ${props.showTooltips && feature.tooltip ? `
                        <button class="text-gray-400 hover:text-gray-600" data-tooltip="${feature.tooltip}">
                          ${featureIcons.info}
                        </button>
                      ` : ""}
                    </div>
                    ${props.showDescriptions && feature.description ? `
                      <p class="text-sm text-gray-500 dark:text-gray-500 mt-1">${feature.description}</p>
                    ` : ""}
                  </div>
                </div>
              </td>
              
              ${plans.map((plan) => {
    const featureValue = plan.features[feature.id];
    const formattedValue = formatFeatureValue(featureValue);
    return `
                  <td class="${layoutConfig.valueCell} ${sizeConfig.cell} ${styleConfig.value}"
                    data-plan="${plan.id}"
                    data-feature="${feature.id}">
                    <div class="flex items-center justify-center gap-2">
                      ${formattedValue.icon ? `
                        <div class="${formattedValue.className}">
                          ${formattedValue.icon}
                        </div>
                      ` : ""}
                      ${formattedValue.display ? `
                        <span class="${formattedValue.className}">
                          ${formattedValue.display}
                        </span>
                      ` : ""}
                    </div>
                  </td>
                `;
  }).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}
function generateCardsLayout(props) {
  const style = props.style || "modern";
  const size = props.size || "md";
  const layoutConfig = layoutVariants4.cards;
  styleVariants4[style];
  const sizeConfig = sizeVariants[size];
  const features = props.features || [];
  const plans = props.plans || [];
  return `
    <div class="${layoutConfig.container}">
      <div class="${layoutConfig.grid}">
        ${plans.map((plan) => {
    const planColorConfig = planColors[plan.color || "blue"];
    return `
            <div class="${layoutConfig.card} ${plan.popular ? "ring-2 ring-blue-500" : ""} ${plan.className || ""}"
              data-plan="${plan.id}">
              
              <div class="${layoutConfig.header}">
                ${plan.badge ? `
                  <span class="inline-block px-3 py-1 text-sm font-semibold ${planColorConfig.badge} rounded-full mb-4">
                    ${plan.badge}
                  </span>
                ` : ""}
                
                <div class="flex items-center justify-center gap-3 mb-4">
                  ${plan.icon ? `<div class="w-8 h-8">${plan.icon}</div>` : ""}
                  <h3 class="text-xl font-bold text-gray-900 dark:text-white">${plan.name}</h3>
                </div>
                
                ${plan.description ? `
                  <p class="text-gray-600 dark:text-gray-400 mb-4">${plan.description}</p>
                ` : ""}
                
                ${props.showPrices && plan.price ? `
                  <div class="text-center">
                    <div class="flex items-baseline justify-center gap-1">
                      ${plan.price.originalAmount ? `
                        <span class="text-lg line-through text-gray-400">
                          ${plan.price.currency || "$"}${plan.price.originalAmount}
                        </span>
                      ` : ""}
                      <span class="text-4xl font-bold text-gray-900 dark:text-white">
                        ${plan.price.currency || "$"}${plan.price.amount}
                      </span>
                      ${plan.price.period ? `
                        <span class="text-gray-600 dark:text-gray-400">/${plan.price.period}</span>
                      ` : ""}
                    </div>
                  </div>
                ` : ""}
              </div>
              
              <div class="${layoutConfig.features}">
                ${features.map((feature) => {
      const featureValue = plan.features[feature.id];
      const formattedValue = formatFeatureValue(featureValue);
      return `
                    <div class="${layoutConfig.feature}"
                      data-feature="${feature.id}">
                      <div class="flex items-center gap-3">
                        ${props.showIcons && feature.icon ? `
                          <div class="w-4 h-4 text-gray-600 dark:text-gray-400">
                            ${feature.icon}
                          </div>
                        ` : ""}
                        <span class="text-gray-700 dark:text-gray-300">${feature.name}</span>
                      </div>
                      
                      <div class="flex items-center gap-2">
                        ${formattedValue.icon ? `
                          <div class="${formattedValue.className}">
                            ${formattedValue.icon}
                          </div>
                        ` : ""}
                        ${formattedValue.display ? `
                          <span class="${formattedValue.className} text-sm font-medium">
                            ${formattedValue.display}
                          </span>
                        ` : ""}
                      </div>
                    </div>
                  `;
    }).join("")}
              </div>
              
              ${props.showCTA && plan.cta ? `
                <div class="${layoutConfig.cta}">
                  <button class="${planColorConfig.button} ${sizeConfig.button} w-full"
                    ${plan.cta.onClick ? `onclick="${plan.cta.onClick}('${plan.id}')"` : ""}
                    ${plan.cta.url ? `onclick="window.open('${plan.cta.url}', '_blank')"` : ""}
                    ${plan.cta.disabled ? "disabled" : ""}>
                    ${plan.cta.text}
                  </button>
                </div>
              ` : ""}
              
              ${props.showDetails && plan.details?.length ? `
                <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    ${plan.details.map((detail) => `
                      <li class="flex items-center gap-2">
                        ${featureIcons.included}
                        ${detail}
                      </li>
                    `).join("")}
                  </ul>
                </div>
              ` : ""}
            </div>
          `;
  }).join("")}
      </div>
    </div>
  `;
}
function generateFiltersAndSearch(props) {
  if (!props.enableFiltering && !props.enableSearch) return "";
  return `
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
      data-filters-container>
      
      <div class="flex flex-wrap items-center gap-4">
        ${props.enableSearch ? `
          <div class="relative">
            <input type="text" 
              class="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 w-64"
              placeholder="${props.searchPlaceholder || "Search features..."}"
              data-feature-search>
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" 
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>
        ` : ""}
        
        ${props.enableFiltering && props.filters ? `
          ${props.filters.map((filter) => `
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
      
      <div class="flex items-center gap-3">
        ${props.showOnlyDifferences ? `
          <label class="flex items-center gap-2 text-sm">
            <input type="checkbox" class="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
              data-show-differences>
            <span class="text-gray-700 dark:text-gray-300">Show only differences</span>
          </label>
        ` : ""}
        
        ${props.enableComparison ? `
          <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            data-compare-selected>
            Compare Selected
          </button>
        ` : ""}
      </div>
    </div>
  `;
}
function generateScript3(props) {
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-feature-comparison]');
        if (!container) return;
        
        // Feature search
        ${props.enableSearch ? `
          const searchInput = container.querySelector('[data-feature-search]');
          searchInput?.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const features = container.querySelectorAll('[data-feature]');
            
            features.forEach(feature => {
              const featureName = feature.querySelector('.font-medium')?.textContent.toLowerCase() || '';
              const featureDesc = feature.querySelector('.text-sm')?.textContent.toLowerCase() || '';
              
              if (featureName.includes(query) || featureDesc.includes(query)) {
                feature.style.display = '';
              } else {
                feature.style.display = 'none';
              }
            });
            
            ${props.onSearchChange ? `
              if (window.${props.onSearchChange}) {
                window.${props.onSearchChange}(query);
              }
            ` : ""}
          });
        ` : ""}
        
        // Feature filtering
        ${props.enableFiltering ? `
          const filterSelects = container.querySelectorAll('[data-filter]');
          filterSelects.forEach(select => {
            select.addEventListener('change', (e) => {
              const filterKey = select.dataset.filter;
              const filterValue = e.target.value;
              const features = container.querySelectorAll('[data-feature]');
              
              features.forEach(feature => {
                if (!filterValue || feature.dataset[filterKey] === filterValue) {
                  feature.style.display = '';
                } else {
                  feature.style.display = 'none';
                }
              });
              
              ${props.onFilterChange ? `
                if (window.${props.onFilterChange}) {
                  window.${props.onFilterChange}(filterKey, filterValue);
                }
              ` : ""}
            });
          });
        ` : ""}
        
        // Show only differences
        ${props.showOnlyDifferences ? `
          const showDifferencesCheckbox = container.querySelector('[data-show-differences]');
          showDifferencesCheckbox?.addEventListener('change', (e) => {
            const showOnlyDiff = e.target.checked;
            const features = container.querySelectorAll('[data-feature]');
            
            features.forEach(feature => {
              if (!showOnlyDiff) {
                feature.style.display = '';
                return;
              }
              
              // Check if all plans have the same value for this feature
              const values = Array.from(feature.querySelectorAll('[data-plan]')).map(cell => {
                return cell.textContent.trim();
              });
              
              const allSame = values.every(value => value === values[0]);
              feature.style.display = allSame ? 'none' : '';
            });
          });
        ` : ""}
        
        // Plan comparison
        ${props.enableComparison ? `
          let selectedPlans = [];
          const maxComparisons = ${props.maxComparisons || 3};
          
          function updateCompareButton() {
            const compareBtn = container.querySelector('[data-compare-selected]');
            if (compareBtn) {
              compareBtn.textContent = \`Compare Selected (\${selectedPlans.length})\`;
              compareBtn.disabled = selectedPlans.length < 2;
            }
          }
          
          container.querySelectorAll('[data-plan]').forEach(planElement => {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'absolute top-4 right-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500';
            checkbox.dataset.planSelect = planElement.dataset.plan;
            
            planElement.style.position = 'relative';
            planElement.appendChild(checkbox);
            
            checkbox.addEventListener('change', (e) => {
              const planId = e.target.dataset.planSelect;
              
              if (e.target.checked) {
                if (selectedPlans.length < maxComparisons) {
                  selectedPlans.push(planId);
                } else {
                  e.target.checked = false;
                  alert(\`You can only compare up to \${maxComparisons} plans\`);
                }
              } else {
                selectedPlans = selectedPlans.filter(id => id !== planId);
              }
              
              updateCompareButton();
            });
          });
          
          const compareBtn = container.querySelector('[data-compare-selected]');
          compareBtn?.addEventListener('click', () => {
            ${props.onCompareToggle ? `
              if (window.${props.onCompareToggle}) {
                window.${props.onCompareToggle}(selectedPlans);
              }
            ` : ""}
          });
          
          updateCompareButton();
        ` : ""}
        
        // Tooltips
        ${props.showTooltips ? `
          container.querySelectorAll('[data-tooltip]').forEach(trigger => {
            trigger.addEventListener('mouseenter', (e) => {
              const tooltip = document.createElement('div');
              tooltip.className = 'absolute z-50 bg-gray-900 text-white text-sm rounded-lg px-3 py-2 max-w-xs';
              tooltip.textContent = e.target.dataset.tooltip;
              
              document.body.appendChild(tooltip);
              
              const rect = e.target.getBoundingClientRect();
              tooltip.style.left = rect.left + 'px';
              tooltip.style.top = (rect.bottom + 5) + 'px';
              
              e.target._tooltip = tooltip;
            });
            
            trigger.addEventListener('mouseleave', (e) => {
              if (e.target._tooltip) {
                e.target._tooltip.remove();
                delete e.target._tooltip;
              }
            });
          });
        ` : ""}
        
        // CTA clicks
        container.querySelectorAll('button[onclick*="window.open"]').forEach(button => {
          button.addEventListener('click', (e) => {
            const planElement = e.target.closest('[data-plan]');
            const planId = planElement?.dataset.plan;
            
            ${props.onCTAClick ? `
              if (window.${props.onCTAClick} && planId) {
                window.${props.onCTAClick}(planId, e.target.textContent);
              }
            ` : ""}
          });
        });
        
        // Plan selection
        container.querySelectorAll('[data-plan]').forEach(planElement => {
          planElement.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') return;
            
            const planId = planElement.dataset.plan;
            
            ${props.onPlanSelect ? `
              if (window.${props.onPlanSelect}) {
                window.${props.onPlanSelect}(planId);
              }
            ` : ""}
          });
        });
        
        // Feature toggle
        container.querySelectorAll('[data-feature]').forEach(featureElement => {
          featureElement.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') return;
            
            const featureId = featureElement.dataset.feature;
            featureElement.classList.toggle('bg-blue-50');
            featureElement.classList.toggle('dark:bg-blue-900/30');
            
            ${props.onFeatureToggle ? `
              if (window.${props.onFeatureToggle}) {
                window.${props.onFeatureToggle}(featureId);
              }
            ` : ""}
          });
        });
        
        // Responsive handling
        ${props.responsiveStacking ? `
          function handleResponsive() {
            const table = container.querySelector('table');
            if (!table) return;
            
            if (window.innerWidth < 768) {
              // Convert to stacked cards on mobile
              // Implementation would depend on specific requirements
            }
          }
          
          window.addEventListener('resize', handleResponsive);
          handleResponsive();
        ` : ""}
      })();
    </script>
  `;
}
function featureComparisonTemplate(props) {
  const layout = props.layout || "table";
  const style = props.style || "modern";
  const size = props.size || "md";
  const padding = props.padding || "lg";
  const maxWidth = props.maxWidth || "xl";
  styleVariants4[style];
  const sizeConfig = sizeVariants[size];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  const backgroundStyles = props.background ? {
    "color": `background-color: ${props.background.value}`,
    "gradient": `background: ${props.background.value}`,
    "pattern": `background-image: url('${props.background.value}')`,
    "image": `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`
  }[props.background.type] : "";
  let layoutContent = "";
  switch (layout) {
    case "cards":
      layoutContent = generateCardsLayout(props);
      break;
    case "table":
    default:
      layoutContent = generateTableLayout(props);
      break;
  }
  return `
    <section id="${props.sectionId || "feature-comparison"}" 
      class="${paddingClass} ${props.containerClassName || ""}"
      style="${backgroundStyles}"
      data-feature-comparison>
      
      <div class="${maxWidthClass} mx-auto">
        ${props.loading ? `
          <div class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ` : props.error ? `
          <div class="text-center py-12">
            <div class="text-red-600 dark:text-red-400 mb-4">
              <svg class="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              ${props.error}
            </div>
          </div>
        ` : !props.features?.length || !props.plans?.length ? `
          <div class="text-center py-12 text-gray-500 dark:text-gray-400">
            ${props.emptyMessage || "No features or plans available for comparison"}
          </div>
        ` : `
          ${props.title || props.subtitle || props.description ? `
            <div class="text-center mb-12">
              ${props.subtitle ? `
                <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                  ${props.subtitle}
                </p>
              ` : ""}
              ${props.title ? `
                <h2 class="${sizeConfig.title} font-bold mb-4 text-gray-900 dark:text-white">
                  ${props.title}
                </h2>
              ` : ""}
              ${props.description ? `
                <p class="${sizeConfig.description} text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                  ${props.description}
                </p>
              ` : ""}
            </div>
          ` : ""}
          
          ${generateFiltersAndSearch(props)}
          
          <div class="relative ${props.enableAnimations ? "transition-all duration-300" : ""}">
            ${layoutContent}
          </div>
        `}
      </div>
    </section>
    
    ${generateScript3(props)}
    
    <style>
      ${props.enableAnimations ? `
        @keyframes feature-highlight {
          0% { background-color: transparent; }
          50% { background-color: rgba(59, 130, 246, 0.1); }
          100% { background-color: transparent; }
        }
        
        [data-feature]:hover {
          animation: feature-highlight 0.3s ease-in-out;
        }
        
        [data-plan]:hover {
          transform: translateY(-2px);
          transition: transform 0.2s ease-in-out;
        }
      ` : ""}
      
      ${props.stickyHeaders ? `
        thead th {
          position: sticky;
          top: 0;
          z-index: 10;
        }
      ` : ""}
      
      /* Tooltip styles */
      .tooltip {
        pointer-events: none;
        z-index: 9999;
      }
      
      /* Responsive table scrolling */
      @media (max-width: 768px) {
        .table-container {
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }
      }
      
      /* Plan color themes */
      ${Object.entries(planColors).map(([color, config]) => `
        [data-plan-color="${color}"] {
          ${config.highlight ? `border-color: ${config.highlight};` : ""}
        }
      `).join("")}
    </style>
  `;
}

// interactive/feature-comparison/index.ts
var featureComparisonComponent = {
  // Basic Information
  id: "nx-interactive-feature-comparison",
  label: "Feature Comparison",
  category: "interactive",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="18" x="3" y="3" rx="2"/>
    <path d="M9 8h6"/>
    <path d="M9 12h6"/>
    <path d="M9 16h6"/>
  </svg>`,
  description: "Interactive feature comparison tables and grids",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive feature comparison component for displaying product, service, or plan comparisons. Features multiple layouts including table, cards, accordion, tabs, sidebar, modal, split screen, and grid. Supports various data types, filtering, search, tooltips, highlighting differences, plan selection, and interactive features. Perfect for pricing pages, product comparisons, service tiers, subscription plans, and feature matrices.",
    keywords: [
      // Primary keywords
      "feature-comparison",
      "comparison-table",
      "product-comparison",
      "pricing-comparison",
      "plan-comparison",
      "service-comparison",
      "feature-matrix",
      "comparison-chart",
      // Specific comparison types
      "pricing-table",
      "subscription-plans",
      "service-tiers",
      "product-features",
      "plan-features",
      "feature-grid",
      "comparison-grid",
      "feature-list",
      // Interactive features
      "interactive-comparison",
      "filterable-comparison",
      "searchable-features",
      "comparison-filters",
      "feature-search",
      "plan-selector",
      "feature-highlighter",
      // Layout variations
      "table-comparison",
      "card-comparison",
      "side-by-side",
      "split-comparison",
      "accordion-comparison",
      "tabbed-comparison",
      "grid-comparison",
      "modal-comparison",
      // Feature types
      "boolean-features",
      "numeric-features",
      "text-features",
      "unlimited-features",
      "feature-icons",
      "feature-tooltips",
      "feature-descriptions",
      "feature-categories",
      // Plan features
      "plan-pricing",
      "plan-badges",
      "popular-plan",
      "recommended-plan",
      "plan-details",
      "cta-buttons",
      "plan-highlights",
      "plan-colors",
      // Data visualization
      "feature-matrix",
      "comparison-matrix",
      "feature-availability",
      "plan-benefits",
      "feature-support",
      "capability-matrix",
      "service-levels",
      "tier-comparison",
      // User interactions
      "plan-selection",
      "feature-filtering",
      "difference-highlighting",
      "tooltip-help",
      "compare-plans",
      "select-features",
      "filter-features",
      "search-features",
      // Business use cases
      "saas-pricing",
      "subscription-tiers",
      "software-plans",
      "hosting-plans",
      "service-packages",
      "membership-levels",
      "product-editions",
      "license-tiers",
      // Design patterns
      "responsive-comparison",
      "mobile-comparison",
      "sticky-headers",
      "scrollable-table",
      "highlight-differences",
      "visual-comparison",
      "clean-comparison",
      "modern-comparison"
    ],
    useCases: [
      "pricing-page",
      "product-comparison",
      "service-tiers",
      "subscription-plans",
      "feature-matrix",
      "plan-comparison",
      "software-editions",
      "membership-levels",
      "hosting-plans",
      "saas-pricing",
      "product-features",
      "service-comparison"
    ],
    styles: [
      "modern",
      "minimal",
      "bordered",
      "shadowed",
      "filled",
      "striped",
      "gradient",
      "glassmorphic"
    ],
    variants: [
      "table",
      "cards",
      "accordion",
      "tabs",
      "sidebar",
      "modal",
      "split",
      "grid"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [
      "nx-sections-pricing-tables",
      "nx-interactive-data-table"
    ],
    intents: [
      "Add feature comparison",
      "Create comparison table",
      "Add pricing comparison",
      "Create plan comparison",
      "Add product comparison",
      "Create feature matrix",
      "Add subscription tiers",
      "Create service comparison",
      "Add plan selector",
      "Create feature grid",
      "Add comparison chart",
      "Create tier comparison"
    ],
    industries: [
      "saas",
      "software",
      "hosting",
      "cloud-services",
      "subscription",
      "e-commerce",
      "finance",
      "healthcare",
      "education",
      "enterprise"
    ]
  },
  // Template & Rendering
  template: featureComparisonTemplate,
  // Default Props
  defaultProps: {
    features: [
      {
        id: "users",
        name: "Users",
        description: "Number of team members that can access the platform",
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
        </svg>`,
        category: "Access",
        importance: "high"
      },
      {
        id: "storage",
        name: "Storage",
        description: "Amount of file storage space included",
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-9 0a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2"/>
        </svg>`,
        category: "Resources",
        importance: "medium"
      },
      {
        id: "support",
        name: "Support",
        description: "Level of customer support provided",
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
        </svg>`,
        category: "Support",
        importance: "high"
      },
      {
        id: "api",
        name: "API Access",
        description: "Access to REST API for integrations",
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>`,
        category: "Features",
        importance: "medium"
      },
      {
        id: "analytics",
        name: "Analytics",
        description: "Advanced reporting and analytics dashboard",
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
        </svg>`,
        category: "Features",
        importance: "medium"
      },
      {
        id: "customization",
        name: "Customization",
        description: "Ability to customize branding and interface",
        icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"/>
        </svg>`,
        category: "Features",
        importance: "low"
      }
    ],
    plans: [
      {
        id: "starter",
        name: "Starter",
        description: "Perfect for individuals and small teams",
        price: {
          amount: 9,
          currency: "$",
          period: "month"
        },
        features: {
          users: "5",
          storage: "10 GB",
          support: "Email",
          api: false,
          analytics: false,
          customization: false
        },
        cta: {
          text: "Get Started",
          style: "secondary"
        },
        color: "gray"
      },
      {
        id: "professional",
        name: "Professional",
        description: "Ideal for growing businesses",
        price: {
          amount: 29,
          currency: "$",
          period: "month",
          originalAmount: 39
        },
        features: {
          users: "25",
          storage: "100 GB",
          support: "Priority Email",
          api: true,
          analytics: true,
          customization: false
        },
        popular: true,
        badge: "Most Popular",
        cta: {
          text: "Start Free Trial",
          style: "primary"
        },
        color: "blue"
      },
      {
        id: "enterprise",
        name: "Enterprise",
        description: "Advanced features for large organizations",
        price: {
          amount: 99,
          currency: "$",
          period: "month"
        },
        features: {
          users: "Unlimited",
          storage: "1 TB",
          support: "24/7 Phone & Email",
          api: true,
          analytics: true,
          customization: true
        },
        cta: {
          text: "Contact Sales",
          style: "primary"
        },
        color: "purple",
        details: [
          "Dedicated account manager",
          "Custom integrations",
          "SLA guarantee",
          "Advanced security features"
        ]
      }
    ],
    layout: "table",
    style: "modern",
    size: "md",
    title: "Choose Your Plan",
    description: "Select the perfect plan for your needs. Upgrade or downgrade at any time.",
    enableFiltering: true,
    enableSearch: true,
    showDescriptions: true,
    showTooltips: true,
    showIcons: true,
    showPrices: true,
    showBadges: true,
    showCTA: true,
    enableAnimations: true,
    stickyHeaders: true,
    padding: "lg",
    maxWidth: "xl"
  },
  // Variants Configuration
  variants: featureComparisonVariants,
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
  requiredProps: ["features", "plans"],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "SaaS Platform Comparison",
      subtitle: "Pricing Plans",
      description: "Compare our plans and find the perfect fit for your business needs. All plans include a 14-day free trial.",
      features: [
        {
          id: "monthly-requests",
          name: "Monthly Requests",
          description: "Number of API requests per month",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
          </svg>`,
          category: "Usage",
          importance: "high",
          tooltip: "Monthly API request limit. Unused requests don't roll over."
        },
        {
          id: "team-members",
          name: "Team Members",
          description: "Number of team members with access",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>`,
          category: "Access",
          importance: "high",
          tooltip: "Number of team members who can access the platform."
        },
        {
          id: "data-retention",
          name: "Data Retention",
          description: "How long your data is stored",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/>
          </svg>`,
          category: "Storage",
          importance: "medium",
          tooltip: "How long we keep your historical data and analytics."
        },
        {
          id: "support-channels",
          name: "Support Channels",
          description: "Available support options",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
          </svg>`,
          category: "Support",
          importance: "high",
          tooltip: "Different ways to get help and support from our team."
        },
        {
          id: "webhooks",
          name: "Webhooks",
          description: "Real-time event notifications",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM4.828 7l2.828 2.828L9.172 8.414 6.343 5.586A2 2 0 004.828 7zM14.828 14l2.828 2.828-1.414 1.414L13.414 15.414a2 2 0 011.414-1.414z"/>
          </svg>`,
          category: "Integration",
          importance: "medium",
          tooltip: "Receive real-time notifications when events occur in your account."
        },
        {
          id: "custom-domains",
          name: "Custom Domains",
          description: "Use your own domain for branding",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"/>
          </svg>`,
          category: "Branding",
          importance: "low",
          tooltip: "Use your own domain name for a fully branded experience."
        },
        {
          id: "sso",
          name: "Single Sign-On",
          description: "Enterprise authentication",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>`,
          category: "Security",
          importance: "medium",
          tooltip: "Integrate with your company's authentication system."
        },
        {
          id: "white-label",
          name: "White Label",
          description: "Remove all branding",
          icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"/>
          </svg>`,
          category: "Branding",
          importance: "low",
          tooltip: "Complete white-label solution with no visible branding."
        }
      ],
      plans: [
        {
          id: "hobby",
          name: "Hobby",
          description: "Perfect for personal projects",
          price: {
            amount: 0,
            currency: "$",
            period: "month"
          },
          features: {
            "monthly-requests": "1,000",
            "team-members": "1",
            "data-retention": "7 days",
            "support-channels": "Community",
            "webhooks": false,
            "custom-domains": false,
            "sso": false,
            "white-label": false
          },
          cta: {
            text: "Get Started Free",
            style: "secondary"
          },
          color: "gray",
          details: [
            "Community support",
            "Basic documentation",
            "99% uptime SLA"
          ]
        },
        {
          id: "pro",
          name: "Professional",
          description: "Great for growing businesses",
          price: {
            amount: 49,
            currency: "$",
            period: "month",
            originalAmount: 69
          },
          features: {
            "monthly-requests": "50,000",
            "team-members": "5",
            "data-retention": "90 days",
            "support-channels": "Email + Chat",
            "webhooks": true,
            "custom-domains": "3",
            "sso": false,
            "white-label": false
          },
          popular: true,
          badge: "Most Popular",
          cta: {
            text: "Start 14-Day Trial",
            style: "primary"
          },
          color: "blue",
          details: [
            "Priority email support",
            "Advanced analytics",
            "99.9% uptime SLA",
            "Custom integrations"
          ]
        },
        {
          id: "business",
          name: "Business",
          description: "Advanced features for teams",
          price: {
            amount: 149,
            currency: "$",
            period: "month"
          },
          features: {
            "monthly-requests": "500,000",
            "team-members": "25",
            "data-retention": "1 year",
            "support-channels": "Phone + Email + Chat",
            "webhooks": true,
            "custom-domains": "Unlimited",
            "sso": true,
            "white-label": false
          },
          cta: {
            text: "Start Free Trial",
            style: "primary"
          },
          color: "purple",
          details: [
            "Phone & email support",
            "Custom onboarding",
            "99.95% uptime SLA",
            "Advanced security",
            "Priority feature requests"
          ]
        },
        {
          id: "enterprise",
          name: "Enterprise",
          description: "Custom solutions for large organizations",
          price: {
            amount: "Custom",
            currency: "",
            period: ""
          },
          features: {
            "monthly-requests": "Unlimited",
            "team-members": "Unlimited",
            "data-retention": "Unlimited",
            "support-channels": "Dedicated Manager",
            "webhooks": true,
            "custom-domains": "Unlimited",
            "sso": true,
            "white-label": true
          },
          cta: {
            text: "Contact Sales",
            style: "primary"
          },
          color: "green",
          details: [
            "Dedicated account manager",
            "Custom SLA",
            "On-premise deployment",
            "Custom integrations",
            "Training & consulting",
            "24/7 priority support"
          ]
        }
      ],
      layout: "table",
      style: "shadowed",
      size: "lg",
      enableFiltering: true,
      enableSearch: true,
      enableComparison: true,
      maxComparisons: 3,
      showOnlyDifferences: true,
      highlightDifferences: true,
      showDescriptions: true,
      showTooltips: true,
      showIcons: true,
      showPrices: true,
      showBadges: true,
      showDetails: true,
      showCTA: true,
      stickyHeaders: true,
      enableAnimations: true,
      filters: [
        {
          type: "category",
          key: "category",
          label: "Category",
          options: [
            { value: "Usage", label: "Usage & Limits" },
            { value: "Access", label: "Access & Users" },
            { value: "Storage", label: "Storage & Data" },
            { value: "Support", label: "Support & Help" },
            { value: "Integration", label: "Integration" },
            { value: "Branding", label: "Branding" },
            { value: "Security", label: "Security" }
          ]
        },
        {
          type: "importance",
          key: "importance",
          label: "Importance",
          options: [
            { value: "high", label: "High Priority" },
            { value: "medium", label: "Medium Priority" },
            { value: "low", label: "Low Priority" }
          ]
        }
      ],
      padding: "xl",
      maxWidth: "2xl"
    },
    containerClasses: "",
    description: "Interactive feature comparison table with filtering, search, and plan selection"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["comparison", "features", "pricing", "plans", "table", "interactive", "filtering"]
};
var feature_comparison_default = featureComparisonComponent;

// interactive/infinite-marquee/variants.ts
var layoutVariants5 = {
  logos: {
    container: "w-full",
    track: "flex items-center",
    item: "flex-shrink-0",
    gradient: "pointer-events-none"
  },
  testimonials: {
    container: "w-full py-8",
    track: "flex items-center",
    item: "flex-shrink-0",
    gradient: "pointer-events-none"
  },
  text: {
    container: "w-full",
    track: "flex items-center whitespace-nowrap",
    item: "flex-shrink-0",
    gradient: "pointer-events-none"
  },
  mixed: {
    container: "w-full",
    track: "flex items-center",
    item: "flex-shrink-0",
    gradient: "pointer-events-none"
  },
  cards: {
    container: "w-full py-4",
    track: "flex items-stretch",
    item: "flex-shrink-0",
    gradient: "pointer-events-none"
  },
  minimal: {
    container: "w-full",
    track: "flex items-center",
    item: "flex-shrink-0 opacity-70 hover:opacity-100",
    gradient: "pointer-events-none"
  },
  gradient: {
    container: "w-full relative",
    track: "flex items-center",
    item: "flex-shrink-0",
    gradient: "bg-gradient-to-r from-transparent via-white to-transparent dark:via-gray-900"
  }
};
var styleVariants5 = {
  modern: {
    container: "",
    track: "",
    item: "transition-all duration-300",
    text: "text-gray-900 dark:text-white",
    accent: "text-blue-500"
  },
  classic: {
    container: "border-y border-gray-200 dark:border-gray-800",
    track: "",
    item: "",
    text: "text-gray-800 dark:text-gray-200",
    accent: "text-gray-600"
  },
  bold: {
    container: "bg-black text-white dark:bg-white dark:text-black",
    track: "",
    item: "font-bold uppercase tracking-wider",
    text: "text-white dark:text-black",
    accent: "text-yellow-400"
  },
  subtle: {
    container: "",
    track: "",
    item: "opacity-60 hover:opacity-100 transition-opacity",
    text: "text-gray-600 dark:text-gray-400",
    accent: "text-gray-500"
  },
  neon: {
    container: "bg-black",
    track: "",
    item: "text-glow neon-effect",
    text: "text-cyan-400",
    accent: "text-pink-400"
  },
  glassmorphic: {
    container: "backdrop-blur-lg bg-white/10 dark:bg-black/10",
    track: "",
    item: "backdrop-blur-sm",
    text: "text-gray-900 dark:text-white",
    accent: "text-blue-400"
  }
};
var speedVariants = {
  slow: 20,
  normal: 40,
  fast: 60,
  custom: 40
  // Default for custom
};
var gapVariants = {
  none: "gap-0",
  tight: "gap-4",
  normal: "gap-8",
  relaxed: "gap-12",
  loose: "gap-16"
};
var sizeVariants2 = {
  sm: "h-16 md:h-20",
  md: "h-20 md:h-24 lg:h-28",
  lg: "h-28 md:h-32 lg:h-36",
  xl: "h-36 md:h-40 lg:h-48",
  auto: "h-auto"
};
var marqueeVariants = {
  layout: layoutVariants5,
  style: styleVariants5,
  speed: speedVariants,
  gap: gapVariants
};

// interactive/infinite-marquee/template.ts
function generateLogoItem(item) {
  const wrapper = item.href ? "a" : "div";
  const attrs = item.href ? `href="${item.href}" target="_blank" rel="noopener"` : "";
  return `
    <${wrapper} ${attrs} class="flex items-center justify-center px-8 py-4 grayscale hover:grayscale-0 transition-all duration-300 ${item.className || ""}">
      <img src="${item.image}" alt="${item.alt || "Logo"}" 
        class="h-8 md:h-10 lg:h-12 w-auto object-contain" />
    </${wrapper}>
  `;
}
function generateTestimonialItem(item) {
  const stars = item.rating ? Array(5).fill(0).map(
    (_, i) => i < item.rating ? "\u2605" : "\u2606"
  ).join("") : "";
  return `
    <div class="flex-shrink-0 w-80 md:w-96 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg ${item.className || ""}">
      ${stars ? `
        <div class="text-yellow-400 text-lg mb-3">${stars}</div>
      ` : ""}
      
      <p class="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
        "${item.content}"
      </p>
      
      ${item.author ? `
        <div class="flex items-center gap-3">
          ${item.author.avatar ? `
            <img src="${item.author.avatar}" alt="${item.author.name}" 
              class="w-10 h-10 rounded-full object-cover" />
          ` : `
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 
              flex items-center justify-center text-white font-bold">
              ${item.author.name.charAt(0)}
            </div>
          `}
          <div>
            <p class="font-semibold text-gray-900 dark:text-white">
              ${item.author.name}
            </p>
            ${item.author.role || item.author.company ? `
              <p class="text-sm text-gray-500 dark:text-gray-400">
                ${item.author.role}${item.author.company ? ` at ${item.author.company}` : ""}
              </p>
            ` : ""}
          </div>
        </div>
      ` : ""}
    </div>
  `;
}
function generateTextItem(item) {
  return `
    <span class="flex-shrink-0 px-8 text-lg md:text-xl font-semibold 
      text-gray-800 dark:text-gray-200 ${item.className || ""}">
      ${item.content}
    </span>
  `;
}
function generateImageItem(item) {
  const wrapper = item.href ? "a" : "div";
  const attrs = item.href ? `href="${item.href}"` : "";
  return `
    <${wrapper} ${attrs} class="flex-shrink-0 ${item.className || ""}">
      <img src="${item.image}" alt="${item.alt || ""}" 
        class="h-32 md:h-40 lg:h-48 w-auto object-cover rounded-lg" />
    </${wrapper}>
  `;
}
function generateMarqueeItem(item, variant) {
  switch (item.type) {
    case "logo":
      return generateLogoItem(item);
    case "testimonial":
      return generateTestimonialItem(item);
    case "text":
      return generateTextItem(item);
    case "image":
      return generateImageItem(item);
    case "custom":
      return item.html || "";
    default:
      return generateTextItem(item);
  }
}
function generateAnimationStyles(props) {
  const speed = props.customSpeed || speedVariants[props.speed || "normal"];
  const direction = props.direction || "left";
  const duration = 100 / speed;
  const keyframes = {
    left: "translateX(-50%)",
    right: "translateX(0)",
    up: "translateY(-50%)",
    down: "translateY(0)"
  };
  return `
    <style>
      @keyframes marquee-${direction} {
        0% { transform: translateX(0); }
        100% { transform: ${keyframes[direction]}; }
      }
      
      .marquee-track-${direction} {
        animation: marquee-${direction} ${duration}s linear infinite;
      }
      
      ${props.pauseOnHover ? `
        .marquee-container:hover .marquee-track-${direction} {
          animation-play-state: paused;
        }
      ` : ""}
    </style>
  `;
}
function infiniteMarqueeTemplate(props) {
  const variant = props.variant || "logos";
  const style = props.style || "modern";
  const direction = props.direction || "left";
  const gap = props.gap || "normal";
  const size = props.size || "md";
  const background = props.background || "transparent";
  const padding = props.padding || "md";
  const maxWidth = props.maxWidth || "full";
  const layoutConfig = layoutVariants5[variant];
  const styleConfig = styleVariants5[style];
  const gapClass = gapVariants[gap];
  const sizeClass = sizeVariants2[size];
  const isHorizontal = direction === "left" || direction === "right";
  const flexDirection = isHorizontal ? "flex-row" : "flex-col";
  const backgroundClasses = {
    "transparent": "",
    "light": "bg-gray-50 dark:bg-gray-900",
    "dark": "bg-gray-900 dark:bg-black",
    "gradient": "bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800",
    "pattern": "bg-pattern"
  };
  const paddingClasses = {
    "none": "",
    "sm": "py-8",
    "md": "py-12",
    "lg": "py-16",
    "xl": "py-20"
  };
  const maxWidthClasses3 = {
    "md": "max-w-3xl",
    "lg": "max-w-5xl",
    "xl": "max-w-7xl",
    "2xl": "max-w-[1536px]",
    "full": "max-w-full"
  };
  const duplicatedItems = [...props.items, ...props.items];
  return `
    ${generateAnimationStyles(props)}
    
    <section id="${props.sectionId || "infinite-marquee"}" 
      class="${layoutConfig.container} ${styleConfig.container} 
        ${backgroundClasses[background]} ${paddingClasses[padding]} 
        ${props.containerClassName || ""}">
      
      ${props.title || props.description ? `
        <div class="${maxWidthClasses3[maxWidth]} mx-auto px-6 mb-8 text-center">
          ${props.title ? `
            <h2 class="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              ${props.title}
            </h2>
          ` : ""}
          ${props.description ? `
            <p class="text-lg text-gray-600 dark:text-gray-400">
              ${props.description}
            </p>
          ` : ""}
        </div>
      ` : ""}
      
      <div class="marquee-container relative overflow-hidden ${sizeClass}">
        ${props.gradient ? `
          <div class="absolute inset-y-0 left-0 w-32 bg-gradient-to-r 
            from-white dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>
          <div class="absolute inset-y-0 right-0 w-32 bg-gradient-to-l 
            from-white dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>
        ` : ""}
        
        <div class="flex ${flexDirection} ${gapClass} marquee-track-${direction} 
          ${props.trackClassName || ""}">
          ${duplicatedItems.map((item) => `
            <div class="flex-shrink-0 ${props.itemClassName || ""}">
              ${generateMarqueeItem(item)}
            </div>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

// interactive/infinite-marquee/index.ts
var infiniteMarqueeComponent = {
  // Basic Information
  id: "nx-interactive-infinite-marquee",
  label: "Infinite Marquee",
  category: "interactive",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2 12h20"/>
    <path d="m9 5 7 7-7 7"/>
    <path d="M2 5v14"/>
    <path d="M22 5v14"/>
  </svg>`,
  description: "Auto-scrolling content strip with logos, testimonials, or any content",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "An infinite scrolling marquee component perfect for displaying logos, testimonials, announcements, or any repeating content. Features smooth continuous scrolling, pause on hover, multiple directions (left, right, up, down), speed controls, gradient overlays, and various content types. Ideal for social proof sections, partner logos, customer testimonials, and news tickers.",
    keywords: [
      // Primary keywords
      "marquee",
      "scroll",
      "infinite",
      "loop",
      "carousel",
      "ticker",
      // Content type keywords
      "logos",
      "testimonials",
      "announcements",
      "partners",
      "clients",
      "sponsors",
      "brands",
      "reviews",
      "quotes",
      "news",
      // Feature keywords
      "auto-scroll",
      "continuous",
      "seamless",
      "animated",
      "moving",
      "sliding",
      "flowing",
      "streaming",
      "rotating",
      "cycling",
      // Style keywords
      "modern",
      "classic",
      "bold",
      "subtle",
      "neon",
      "glassmorphic",
      // Use case keywords
      "social-proof",
      "trust-badges",
      "credibility",
      "endorsements",
      "partnerships",
      "affiliations",
      "press",
      "media",
      "featured-in"
    ],
    useCases: [
      "homepage",
      "landing-page",
      "about-page",
      "testimonials-section",
      "partners-section",
      "clients-section",
      "press-section",
      "footer"
    ],
    styles: [
      "modern",
      "classic",
      "bold",
      "subtle",
      "neon",
      "glassmorphic"
    ],
    variants: [
      "logos",
      "testimonials",
      "text",
      "mixed",
      "cards",
      "minimal",
      "gradient"
    ],
    difficulty: "beginner",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [
      "nx-sections-testimonials"
    ],
    intents: [
      "Add scrolling logos",
      "Create testimonial ticker",
      "Add partner logos",
      "Create announcement banner",
      "Add infinite scroll",
      "Create news ticker",
      "Add client logos",
      "Create review carousel",
      "Add brand showcase",
      "Create scrolling text",
      "Add marquee effect",
      "Create continuous scroll"
    ],
    industries: [
      "technology",
      "saas",
      "corporate",
      "agency",
      "startup",
      "ecommerce",
      "media",
      "entertainment",
      "education",
      "nonprofit"
    ]
  },
  // Template & Rendering
  template: infiniteMarqueeTemplate,
  // Default Props
  defaultProps: {
    items: [
      {
        id: "logo-1",
        type: "logo",
        image: "https://via.placeholder.com/150x50/1e40af/ffffff?text=Company+1",
        alt: "Company 1",
        href: "#"
      },
      {
        id: "logo-2",
        type: "logo",
        image: "https://via.placeholder.com/150x50/7c3aed/ffffff?text=Company+2",
        alt: "Company 2",
        href: "#"
      },
      {
        id: "logo-3",
        type: "logo",
        image: "https://via.placeholder.com/150x50/dc2626/ffffff?text=Company+3",
        alt: "Company 3",
        href: "#"
      },
      {
        id: "logo-4",
        type: "logo",
        image: "https://via.placeholder.com/150x50/059669/ffffff?text=Company+4",
        alt: "Company 4",
        href: "#"
      },
      {
        id: "logo-5",
        type: "logo",
        image: "https://via.placeholder.com/150x50/ea580c/ffffff?text=Company+5",
        alt: "Company 5",
        href: "#"
      }
    ],
    variant: "logos",
    style: "modern",
    direction: "left",
    speed: "normal",
    pauseOnHover: true,
    gradient: true,
    gap: "normal",
    size: "md",
    autoplay: true,
    background: "transparent",
    padding: "md",
    responsive: {
      mobile: {
        visibleItems: 3,
        speed: "slow",
        size: "sm"
      },
      tablet: {
        visibleItems: 5,
        speed: "normal"
      }
    }
  },
  // Variants Configuration
  variants: marqueeVariants,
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
      title: "Trusted by Industry Leaders",
      description: "Join thousands of companies using our platform",
      items: [
        {
          id: "test-1",
          type: "testimonial",
          content: "This platform has transformed how we work. The results speak for themselves.",
          author: {
            name: "Sarah Chen",
            role: "CEO",
            company: "TechCorp",
            avatar: "https://i.pravatar.cc/150?img=1"
          },
          rating: 5
        },
        {
          id: "test-2",
          type: "testimonial",
          content: "Outstanding service and incredible results. Highly recommended!",
          author: {
            name: "Mike Johnson",
            role: "CTO",
            company: "StartupXYZ",
            avatar: "https://i.pravatar.cc/150?img=3"
          },
          rating: 5
        },
        {
          id: "test-3",
          type: "testimonial",
          content: "The best investment we've made for our business growth.",
          author: {
            name: "Emma Wilson",
            role: "Director",
            company: "Growth Inc",
            avatar: "https://i.pravatar.cc/150?img=5"
          },
          rating: 5
        },
        {
          id: "test-4",
          type: "testimonial",
          content: "Exceptional quality and amazing support. Game changer!",
          author: {
            name: "David Lee",
            role: "Founder",
            company: "Innovation Labs",
            avatar: "https://i.pravatar.cc/150?img=7"
          },
          rating: 5
        }
      ],
      variant: "testimonials",
      style: "modern",
      direction: "left",
      speed: "slow",
      pauseOnHover: true,
      gradient: true,
      gap: "normal",
      background: "light",
      padding: "lg"
    },
    containerClasses: "min-h-[400px] flex items-center",
    description: "Infinite scrolling content perfect for logos, testimonials, and announcements"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["marquee", "scroll", "infinite", "carousel", "logos", "testimonials", "interactive"]
};
var infinite_marquee_default = infiniteMarqueeComponent;

// interactive/scroll-progress/variants.ts
var positionVariants = {
  top: {
    container: "fixed top-0 left-0 right-0 z-50",
    bar: "h-full",
    text: "absolute right-4 top-1/2 -translate-y-1/2",
    milestone: "absolute top-full mt-2",
    section: "h-full",
    orientation: "horizontal"
  },
  bottom: {
    container: "fixed bottom-0 left-0 right-0 z-50",
    bar: "h-full",
    text: "absolute right-4 top-1/2 -translate-y-1/2",
    milestone: "absolute bottom-full mb-2",
    section: "h-full",
    orientation: "horizontal"
  },
  left: {
    container: "fixed left-0 top-0 bottom-0 z-50",
    bar: "w-full",
    text: "absolute left-1/2 -translate-x-1/2 bottom-4 -rotate-90 origin-center",
    milestone: "absolute left-full ml-2",
    section: "w-full",
    orientation: "vertical"
  },
  right: {
    container: "fixed right-0 top-0 bottom-0 z-50",
    bar: "w-full",
    text: "absolute right-1/2 translate-x-1/2 bottom-4 rotate-90 origin-center",
    milestone: "absolute right-full mr-2",
    section: "w-full",
    orientation: "vertical"
  },
  circular: {
    container: "fixed bottom-8 right-8 z-50",
    bar: "",
    text: "absolute inset-0 flex items-center justify-center",
    milestone: "",
    section: "",
    orientation: "circular"
  },
  custom: {
    container: "",
    bar: "",
    text: "",
    milestone: "",
    section: "",
    orientation: "custom"
  }
};
var styleVariants6 = {
  linear: {
    container: "bg-gray-200 dark:bg-gray-800",
    bar: "bg-blue-600 dark:bg-blue-400 transition-all duration-300",
    text: "text-xs font-medium text-gray-700 dark:text-gray-300",
    milestone: "bg-blue-600 dark:bg-blue-400 rounded-full",
    section: "transition-all duration-300",
    shadow: "",
    glow: ""
  },
  gradient: {
    container: "bg-gray-200 dark:bg-gray-800",
    bar: "bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 transition-all duration-300",
    text: "text-xs font-medium text-white drop-shadow-sm",
    milestone: "bg-white rounded-full shadow-lg",
    section: "transition-all duration-300",
    shadow: "",
    glow: ""
  },
  segmented: {
    container: "bg-gray-200 dark:bg-gray-800 flex gap-1",
    bar: "bg-blue-600 dark:bg-blue-400 transition-all duration-300",
    text: "text-xs font-medium text-gray-700 dark:text-gray-300",
    milestone: "bg-blue-600 dark:bg-blue-400",
    section: "bg-gray-300 dark:bg-gray-700 transition-all duration-300",
    shadow: "",
    glow: ""
  },
  dots: {
    container: "flex items-center justify-center gap-2",
    bar: "",
    text: "text-xs font-medium text-gray-700 dark:text-gray-300 ml-3",
    milestone: "w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-600 transition-all duration-300",
    section: "w-3 h-3 rounded-full bg-blue-600 dark:bg-blue-400 scale-125",
    shadow: "",
    glow: ""
  },
  waves: {
    container: "bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900",
    bar: "bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500",
    text: "text-xs font-bold text-white",
    milestone: "bg-white rounded-full shadow-xl",
    section: "transition-all duration-500",
    shadow: "",
    glow: "",
    wave: "absolute inset-0 opacity-50"
  },
  glow: {
    container: "bg-black",
    bar: "bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-300",
    text: "text-xs font-bold text-cyan-400",
    milestone: "bg-cyan-400 rounded-full",
    section: "transition-all duration-300",
    shadow: "shadow-[0_0_20px_rgba(6,182,212,0.8)]",
    glow: "filter drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]"
  },
  neon: {
    container: "bg-gray-900",
    bar: "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 transition-all duration-300",
    text: "text-xs font-bold text-pink-400 text-shadow-neon",
    milestone: "bg-pink-500 rounded-full",
    section: "transition-all duration-300",
    shadow: "shadow-[0_0_30px_rgba(236,72,153,0.8)]",
    glow: "filter drop-shadow-[0_0_15px_rgba(236,72,153,0.8)]"
  },
  minimal: {
    container: "bg-transparent",
    bar: "bg-gray-900 dark:bg-white transition-all duration-200",
    text: "hidden",
    milestone: "bg-gray-900 dark:bg-white rounded-full",
    section: "transition-all duration-200",
    shadow: "",
    glow: ""
  }
};
var animationConfigs = {
  smooth: "transition-all duration-300 ease-out",
  spring: "transition-all duration-500 cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  elastic: "transition-all duration-700 cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  none: ""
};
var sizeClasses = {
  thin: {
    horizontal: "h-1",
    vertical: "w-1",
    circular: "w-12 h-12",
    text: "text-xs"
  },
  medium: {
    horizontal: "h-2",
    vertical: "w-2",
    circular: "w-16 h-16",
    text: "text-sm"
  },
  thick: {
    horizontal: "h-3",
    vertical: "w-3",
    circular: "w-20 h-20",
    text: "text-sm"
  },
  "extra-thick": {
    horizontal: "h-4",
    vertical: "w-4",
    circular: "w-24 h-24",
    text: "text-base"
  }
};
var shadowClasses = {
  light: "shadow-sm",
  medium: "shadow-md",
  heavy: "shadow-xl"
};
var roundedClasses = {
  none: "",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full"
};
var defaultGradients = {
  rainbow: ["#FF0080", "#FF8C00", "#FFD700", "#00CED1", "#9370DB"]};
var readingTimeConfig = {
  averageWPM: 200,
  minReadTime: 1,
  formatShort: (minutes) => `${minutes} min`,
  formatLong: (minutes) => `${minutes} minute${minutes !== 1 ? "s" : ""} read`
};
var scrollProgressVariants = {
  position: positionVariants,
  style: styleVariants6,
  animation: animationConfigs
};

// interactive/scroll-progress/template.ts
function generateMilestones(milestones, position, style) {
  if (!milestones || milestones.length === 0) return "";
  const isHorizontal = position === "top" || position === "bottom";
  return milestones.map((milestone) => `
    <div class="absolute ${isHorizontal ? `left-[${milestone.position}%]` : `top-[${milestone.position}%]`} 
      transform ${isHorizontal ? "-translate-x-1/2" : "-translate-y-1/2"}"
      data-milestone="${milestone.position}"
      ${milestone.tooltip ? `title="${milestone.tooltip}"` : ""}>
      <div class="w-3 h-3 ${style.milestone} ${milestone.color || ""} cursor-pointer hover:scale-125 transition-transform">
        ${milestone.icon ? `<span class="text-xs">${milestone.icon}</span>` : ""}
      </div>
      ${milestone.label ? `
        <span class="absolute ${isHorizontal ? "top-full mt-1" : "left-full ml-1"} 
          text-xs whitespace-nowrap ${style.text}">
          ${milestone.label}
        </span>
      ` : ""}
    </div>
  `).join("");
}
function generateSections(sections, style) {
  if (!sections || sections.length === 0) return "";
  return `
    <div class="absolute inset-0 flex">
      ${sections.map((section) => `
        <div class="flex-1 ${style.section} ${section.color ? `bg-${section.color}` : ""}"
          data-section="${section.id}"
          title="${section.title}">
        </div>
      `).join("")}
    </div>
  `;
}
function generateCircularProgress(props) {
  const size = props.size || "medium";
  const sizeClass = sizeClasses[size].circular;
  const style = styleVariants6[props.style || "linear"];
  return `
    <div class="${sizeClass} relative">
      <svg class="transform -rotate-90 ${sizeClass}" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" 
          stroke-width="10" 
          stroke="currentColor"
          class="text-gray-200 dark:text-gray-700"
          fill="none"/>
        <circle cx="50" cy="50" r="45" 
          stroke-width="10" 
          stroke="currentColor"
          class="${style.bar.replace("bg-", "text-")}"
          fill="none"
          stroke-dasharray="283"
          stroke-dashoffset="283"
          stroke-linecap="round"
          data-progress-circle/>
      </svg>
      ${props.showPercentage ? `
        <div class="${style.text} absolute inset-0 flex items-center justify-center">
          <span data-progress-text>0%</span>
        </div>
      ` : ""}
    </div>
  `;
}
function generateChapters(props) {
  if (!props.showChapters || !props.chapters) return "";
  return `
    <div class="fixed top-1/2 right-4 -translate-y-1/2 z-50">
      <nav class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-2">
        ${props.chapters.map((chapter, index) => `
          <button class="block w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 
            rounded transition-colors"
            data-chapter="${chapter.id}"
            data-chapter-selector="${chapter.selector}"
            data-chapter-index="${index}">
            <span class="opacity-60 mr-2">${index + 1}.</span>
            ${chapter.title}
          </button>
        `).join("")}
      </nav>
    </div>
  `;
}
function generateScript4(props) {
  const position = props.position || "top";
  props.animation || "smooth";
  const target = props.target || "document";
  return `
    <script>
      (function() {
        const progressBar = document.querySelector('[data-progress-bar]');
        const progressText = document.querySelector('[data-progress-text]');
        const progressCircle = document.querySelector('[data-progress-circle]');
        const progressContainer = document.querySelector('[data-scroll-progress]');
        const milestones = document.querySelectorAll('[data-milestone]');
        const sections = document.querySelectorAll('[data-section]');
        const chapters = document.querySelectorAll('[data-chapter]');
        
        let lastScrollTop = 0;
        let isHidden = false;
        let completionTimer = null;
        const milestonesReached = new Set();
        
        // Get scroll target
        const getScrollTarget = () => {
          ${target === "document" ? `
            return {
              element: document.documentElement,
              scrollHeight: document.documentElement.scrollHeight - window.innerHeight,
              scrollTop: window.pageYOffset || document.documentElement.scrollTop
            };
          ` : target === "container" ? `
            const container = document.querySelector('${props.targetSelector || "main"}');
            return {
              element: container,
              scrollHeight: container.scrollHeight - container.clientHeight,
              scrollTop: container.scrollTop
            };
          ` : `
            return {
              element: document.documentElement,
              scrollHeight: document.documentElement.scrollHeight - window.innerHeight,
              scrollTop: window.pageYOffset || document.documentElement.scrollTop
            };
          `}
        };
        
        // Calculate progress
        function calculateProgress() {
          const { scrollHeight, scrollTop } = getScrollTarget();
          const progress = Math.min(Math.max((scrollTop / scrollHeight) * 100, 0), 100);
          return progress;
        }
        
        // Update progress display
        function updateProgress() {
          const progress = calculateProgress();
          const { scrollTop } = getScrollTarget();
          
          // Update progress bar
          if (progressBar) {
            ${position === "top" || position === "bottom" ? `
              progressBar.style.width = progress + '%';
            ` : position === "left" || position === "right" ? `
              progressBar.style.height = progress + '%';
            ` : ""}
          }
          
          // Update circular progress
          if (progressCircle) {
            const circumference = 283;
            const offset = circumference - (progress / 100) * circumference;
            progressCircle.style.strokeDashoffset = offset;
          }
          
          // Update percentage text
          if (progressText) {
            progressText.textContent = Math.round(progress) + '%';
            ${props.showReadingTime ? `
              const wordsRead = Math.round((progress / 100) * totalWords);
              const timeRemaining = Math.ceil((totalWords - wordsRead) / ${props.wordsPerMinute || readingTimeConfig.averageWPM});
              progressText.title = '${readingTimeConfig.formatLong(0)}'.replace('0', timeRemaining);
            ` : ""}
          }
          
          // Handle hide on scroll up
          ${props.hideOnScrollUp ? `
            if (scrollTop < lastScrollTop && !isHidden) {
              progressContainer.style.transform = '${position === "top" ? "translateY(-100%)" : position === "bottom" ? "translateY(100%)" : "translateX(100%)"}';
              isHidden = true;
            } else if (scrollTop > lastScrollTop && isHidden) {
              progressContainer.style.transform = 'translate(0)';
              isHidden = false;
            }
            lastScrollTop = scrollTop;
          ` : ""}
          
          // Check milestones
          milestones.forEach(milestone => {
            const milestonePos = parseFloat(milestone.dataset.milestone);
            if (progress >= milestonePos && !milestonesReached.has(milestonePos)) {
              milestonesReached.add(milestonePos);
              milestone.classList.add('scale-150', 'animate-pulse');
              ${props.pulseOnMilestone ? `
                setTimeout(() => milestone.classList.remove('animate-pulse'), 1000);
              ` : ""}
              ${props.onMilestone ? `
                if (window.${props.onMilestone}) {
                  window.${props.onMilestone}(milestonePos);
                }
              ` : ""}
            }
          });
          
          // Update sections
          if (sections.length > 0) {
            const activeSection = Math.floor((progress / 100) * sections.length);
            sections.forEach((section, index) => {
              if (index <= activeSection) {
                section.classList.add('opacity-100');
                section.classList.remove('opacity-30');
              } else {
                section.classList.add('opacity-30');
                section.classList.remove('opacity-100');
              }
            });
          }
          
          // Handle completion
          if (progress >= 100) {
            ${props.autoHide ? `
              if (!completionTimer) {
                completionTimer = setTimeout(() => {
                  progressContainer.style.opacity = '0';
                  setTimeout(() => progressContainer.style.display = 'none', 300);
                }, ${props.autoHideDelay || 2e3});
              }
            ` : ""}
            
            ${props.soundOnComplete ? `
              if (!progressContainer.dataset.completed) {
                progressContainer.dataset.completed = 'true';
                const audio = new Audio('${props.soundUrl || "/sounds/complete.mp3"}');
                audio.play().catch(() => {});
              }
            ` : ""}
            
            ${props.onComplete ? `
              if (!progressContainer.dataset.completed) {
                progressContainer.dataset.completed = 'true';
                if (window.${props.onComplete}) {
                  window.${props.onComplete}();
                }
              }
            ` : ""}
          } else {
            if (completionTimer) {
              clearTimeout(completionTimer);
              completionTimer = null;
            }
            progressContainer.dataset.completed = '';
          }
          
          // Callback
          ${props.onProgress ? `
            if (window.${props.onProgress}) {
              window.${props.onProgress}(progress);
            }
          ` : ""}
        }
        
        // Chapter navigation
        ${props.showChapters ? `
          chapters.forEach(chapter => {
            chapter.addEventListener('click', () => {
              const selector = chapter.dataset.chapterSelector;
              const element = document.querySelector(selector);
              if (element) {
                ${props.smoothScroll ? `
                  element.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                  });
                ` : `
                  element.scrollIntoView();
                `}
              }
            });
          });
          
          // Update active chapter
          function updateActiveChapter() {
            const scrollTop = window.pageYOffset;
            let activeIndex = 0;
            
            chapters.forEach((chapter, index) => {
              const selector = chapter.dataset.chapterSelector;
              const element = document.querySelector(selector);
              if (element && element.offsetTop <= scrollTop + 100) {
                activeIndex = index;
              }
            });
            
            chapters.forEach((chapter, index) => {
              if (index === activeIndex) {
                chapter.classList.add('bg-blue-100', 'dark:bg-blue-900');
              } else {
                chapter.classList.remove('bg-blue-100', 'dark:bg-blue-900');
              }
            });
          }
        ` : ""}
        
        // Calculate total words for reading time
        ${props.showReadingTime ? `
          const textContent = document.querySelector('${props.targetSelector || "main"}')?.textContent || '';
          const totalWords = textContent.trim().split(/\\s+/).length;
          const readingTime = Math.ceil(totalWords / ${props.wordsPerMinute || readingTimeConfig.averageWPM});
        ` : ""}
        
        // Listen to scroll events
        const scrollTarget = ${target === "container" ? `document.querySelector('${props.targetSelector || "main"}')` : "window"};
        scrollTarget.addEventListener('scroll', () => {
          requestAnimationFrame(() => {
            updateProgress();
            ${props.showChapters ? "updateActiveChapter();" : ""}
          });
        });
        
        // Initial update
        updateProgress();
        ${props.showChapters ? "updateActiveChapter();" : ""}
      })();
    </script>
  `;
}
function scrollProgressTemplate(props) {
  const position = props.position || "top";
  const style = props.style || "linear";
  const size = props.size || "medium";
  const animation = props.animation || "smooth";
  const positionConfig = positionVariants[position];
  const styleConfig = styleVariants6[style];
  const animationClass = animationConfigs[animation];
  const isHorizontal = position === "top" || position === "bottom";
  const isVertical = position === "left" || position === "right";
  const isCircular = position === "circular";
  const sizeClass = isHorizontal ? sizeClasses[size].horizontal : isVertical ? sizeClasses[size].vertical : sizeClasses[size].circular;
  const shadowClass = props.shadow ? shadowClasses[props.shadowIntensity || "medium"] : "";
  const roundedClass = roundedClasses[props.rounded || "none"];
  const gradientColors = props.gradientColors || defaultGradients.rainbow;
  const gradientStyle = props.gradient ? `background: linear-gradient(to ${isHorizontal ? "right" : "bottom"}, ${gradientColors.join(", ")})` : "";
  return `
    <div id="${props.componentId || "scroll-progress"}" 
      class="${positionConfig.container} ${styleConfig.container} ${sizeClass} 
        ${shadowClass} ${roundedClass} ${animationClass} ${props.containerClassName || ""}
        ${props.blurBackdrop ? "backdrop-blur-sm" : ""}
        ${props.sticky ? "sticky" : ""}"
      style="z-index: ${props.zIndex || 50}; ${props.offset ? `margin: ${props.offset}px` : ""}"
      data-scroll-progress>
      
      ${isCircular ? generateCircularProgress(props) : `
        
        ${props.showSections && props.sections ? generateSections(props.sections, styleConfig) : ""}
        
        <div class="${positionConfig.bar} ${styleConfig.bar} ${animationClass} ${styleConfig.glow || ""} 
          ${props.barClassName || ""}"
          style="width: ${isHorizontal ? "0%" : "100%"}; 
                 height: ${isVertical ? "0%" : "100%"};
                 ${gradientStyle}"
          data-progress-bar>
          
          ${props.showPercentage && props.percentagePosition === "inline" ? `
            <span class="${positionConfig.text} ${styleConfig.text} ${sizeClasses[size].text} 
              ${props.textClassName || ""}"
              data-progress-text>0%</span>
          ` : ""}
        </div>
        
        ${props.showMilestones && props.milestones ? generateMilestones(props.milestones, position, styleConfig) : ""}
      `}
    </div>
    
    ${props.showPercentage && props.percentagePosition === "floating" ? `
      <div class="fixed bottom-8 left-8 z-50 bg-white dark:bg-gray-800 rounded-full 
        px-3 py-1 shadow-lg ${styleConfig.text}"
        data-progress-text>0%</div>
    ` : ""}
    
    ${props.showPercentage && props.percentagePosition === "tooltip" ? `
      <div class="fixed top-16 right-8 z-50 bg-gray-900 text-white rounded-lg 
        px-3 py-2 shadow-lg opacity-0 transition-opacity"
        data-progress-tooltip>
        <span data-progress-text>0%</span>
        ${props.showReadingTime ? `
          <span class="block text-xs opacity-70" data-reading-time></span>
        ` : ""}
      </div>
    ` : ""}
    
    ${props.showChapters ? generateChapters(props) : ""}
    
    ${generateScript4(props)}
    
    <style>
      .text-shadow-neon {
        text-shadow: 0 0 10px currentColor, 0 0 20px currentColor;
      }
      
      ${style === "waves" ? `
        @keyframes wave {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
        }
        
        [data-progress-bar]::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          animation: wave 2s infinite;
        }
      ` : ""}
      
      ${style === "dots" ? `
        [data-scroll-progress] [data-milestone] {
          transition: all 0.3s ease;
        }
        
        [data-scroll-progress] [data-milestone].active {
          transform: scale(1.5);
          background-color: var(--tw-gradient-from);
        }
      ` : ""}
      
      ${props.responsive?.mobile ? `
        @media (max-width: 640px) {
          [data-scroll-progress] {
            ${props.responsive.mobile.size ? `height: ${sizeClasses[props.responsive.mobile.size].horizontal}` : ""};
          }
          ${props.responsive.mobile.hidePercentage ? "[data-progress-text] { display: none; }" : ""}
        }
      ` : ""}
    </style>
  `;
}

// interactive/scroll-progress/index.ts
var scrollProgressComponent = {
  // Basic Information
  id: "nx-interactive-scroll-progress",
  label: "Scroll Progress",
  category: "interactive",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2v20"/>
    <path d="M5 9l7-7 7 7"/>
    <path d="M5 15l7 7 7-7"/>
  </svg>`,
  description: "Visual indicators for page scroll position with multiple styles and positions",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A sophisticated scroll progress indicator that visually tracks reading/scrolling progress through a page or container. Features multiple positions (top, bottom, left, right, circular), various styles (linear, gradient, segmented, neon), milestone markers, chapter navigation, reading time estimation, and smooth animations. Perfect for long-form content, articles, documentation, and improving user navigation experience.",
    keywords: [
      // Primary keywords
      "scroll",
      "progress",
      "indicator",
      "reading",
      "tracking",
      "navigation",
      // Feature keywords
      "reading-progress",
      "scroll-indicator",
      "page-progress",
      "scroll-tracking",
      "progress-bar",
      "reading-time",
      "chapter-navigation",
      "milestones",
      "scroll-position",
      "viewport-tracking",
      "document-progress",
      // Position keywords
      "top-bar",
      "bottom-bar",
      "sidebar",
      "circular-progress",
      "floating",
      "sticky",
      "fixed-position",
      "vertical-progress",
      "horizontal-progress",
      // Style keywords
      "linear",
      "gradient",
      "segmented",
      "dots",
      "waves",
      "glow",
      "neon",
      "minimal",
      "progress-animation",
      "smooth-scroll",
      // Use case keywords
      "article-progress",
      "blog-reading",
      "documentation",
      "long-form",
      "content-tracking",
      "user-engagement",
      "reading-experience",
      "navigation-aid"
    ],
    useCases: [
      "reading-progress",
      "scroll-indicator",
      "page-progress",
      "navigation",
      "tracking",
      "article-reader",
      "documentation",
      "blog-posts",
      "long-form-content",
      "tutorials",
      "guides",
      "user-engagement"
    ],
    styles: [
      "linear",
      "gradient",
      "segmented",
      "dots",
      "waves",
      "glow",
      "neon",
      "minimal"
    ],
    variants: [
      "top",
      "bottom",
      "left",
      "right",
      "circular",
      "custom"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [],
    intents: [
      "Add scroll progress",
      "Create reading progress",
      "Add page indicator",
      "Create scroll tracker",
      "Add progress bar",
      "Create reading indicator",
      "Add scroll position",
      "Create navigation progress",
      "Add chapter navigation",
      "Create milestone markers",
      "Add reading time",
      "Create scroll percentage"
    ],
    industries: [
      "publishing",
      "education",
      "documentation",
      "blog",
      "news",
      "content",
      "media",
      "saas",
      "corporate",
      "portfolio"
    ]
  },
  // Template & Rendering
  template: scrollProgressTemplate,
  // Default Props
  defaultProps: {
    position: "top",
    style: "gradient",
    target: "document",
    animation: "smooth",
    size: "medium",
    showPercentage: true,
    percentagePosition: "inline",
    gradient: true,
    gradientColors: ["#3B82F6", "#8B5CF6", "#EC4899"],
    showMilestones: false,
    showSections: false,
    showReadingTime: false,
    wordsPerMinute: 200,
    hideOnScrollUp: false,
    autoHide: false,
    autoHideDelay: 2e3,
    zIndex: 50,
    shadow: true,
    shadowIntensity: "medium",
    blurBackdrop: false,
    sticky: false,
    rounded: "none",
    showChapters: false,
    smoothScroll: true,
    scrollDuration: 800,
    pulseOnMilestone: true,
    soundOnComplete: false
  },
  // Variants Configuration
  variants: scrollProgressVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: false,
    layout: true,
    media: false,
    animations: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss", "javascript"],
  responsive: true,
  requiredProps: [],
  // Preview Configuration
  preview: {
    demoProps: {
      position: "top",
      style: "gradient",
      target: "document",
      animation: "smooth",
      size: "thick",
      showPercentage: true,
      percentagePosition: "inline",
      colors: {
        start: "#8B5CF6",
        end: "#EC4899"
      },
      gradient: true,
      gradientColors: ["#3B82F6", "#8B5CF6", "#EC4899", "#F59E0B", "#10B981"],
      showMilestones: true,
      milestones: [
        {
          position: 25,
          label: "25%",
          icon: "\u25C6",
          color: "text-blue-600",
          tooltip: "Quarter way through"
        },
        {
          position: 50,
          label: "50%",
          icon: "\u25C9",
          color: "text-purple-600",
          tooltip: "Halfway point"
        },
        {
          position: 75,
          label: "75%",
          icon: "\u25C6",
          color: "text-pink-600",
          tooltip: "Almost there"
        },
        {
          position: 100,
          label: "100%",
          icon: "\u2713",
          color: "text-green-600",
          tooltip: "Complete!"
        }
      ],
      showSections: false,
      sections: [
        {
          id: "intro",
          title: "Introduction",
          selector: "#intro",
          color: "blue-500"
        },
        {
          id: "main",
          title: "Main Content",
          selector: "#main",
          color: "purple-500"
        },
        {
          id: "conclusion",
          title: "Conclusion",
          selector: "#conclusion",
          color: "pink-500"
        }
      ],
      showReadingTime: true,
      wordsPerMinute: 200,
      hideOnScrollUp: false,
      autoHide: true,
      autoHideDelay: 3e3,
      shadow: true,
      shadowIntensity: "heavy",
      blurBackdrop: true,
      rounded: "full",
      showChapters: false,
      chapters: [
        {
          id: "chapter-1",
          title: "Getting Started",
          selector: "#chapter-1"
        },
        {
          id: "chapter-2",
          title: "Core Concepts",
          selector: "#chapter-2"
        },
        {
          id: "chapter-3",
          title: "Advanced Usage",
          selector: "#chapter-3"
        },
        {
          id: "chapter-4",
          title: "Best Practices",
          selector: "#chapter-4"
        }
      ],
      smoothScroll: true,
      pulseOnMilestone: true,
      soundOnComplete: false,
      responsive: {
        mobile: {
          position: "top",
          size: "thin",
          hidePercentage: false
        },
        tablet: {
          position: "top",
          size: "medium"
        }
      }
    },
    containerClasses: "",
    description: "Dynamic scroll progress indicator with milestones, chapters, and reading time estimation"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["scroll", "progress", "indicator", "reading", "tracking", "navigation", "interactive"]
};
var scroll_progress_default = scrollProgressComponent;

// interactive/stats-dashboard/variants.ts
var layoutVariants6 = {
  grid: {
    container: "grid",
    item: "",
    header: "mb-2",
    value: "text-2xl font-bold",
    change: "text-sm mt-1",
    chart: "mt-4 h-12"
  },
  cards: {
    container: "grid",
    item: "bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm",
    header: "flex items-center justify-between mb-4",
    value: "text-3xl font-bold",
    change: "text-sm mt-2",
    chart: "mt-6 h-16"
  },
  rows: {
    container: "space-y-4",
    item: "bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center justify-between",
    header: "flex items-center gap-3",
    value: "text-xl font-bold",
    change: "text-sm ml-2",
    chart: "ml-4 w-24 h-12"
  },
  columns: {
    container: "flex flex-col space-y-6",
    item: "bg-white dark:bg-gray-800 rounded-lg p-6",
    header: "text-center mb-4",
    value: "text-4xl font-bold text-center",
    change: "text-center mt-2",
    chart: "mt-6 h-20"
  },
  masonry: {
    container: "columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6",
    item: "break-inside-avoid mb-6 bg-white dark:bg-gray-800 rounded-xl p-6",
    header: "mb-3",
    value: "text-2xl font-bold",
    change: "text-sm mt-2",
    chart: "mt-4 h-16"
  },
  featured: {
    container: "grid",
    item: "bg-white dark:bg-gray-800 rounded-xl p-6",
    featuredItem: "lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl p-8",
    header: "mb-4",
    value: "text-3xl lg:text-5xl font-bold",
    change: "text-sm mt-3",
    chart: "mt-6 h-24"
  },
  compact: {
    container: "grid",
    item: "bg-white dark:bg-gray-800 rounded-lg p-4",
    header: "flex items-center justify-between mb-2",
    value: "text-xl font-bold",
    change: "text-xs",
    chart: "mt-2 h-8"
  },
  detailed: {
    container: "grid",
    item: "bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg",
    header: "mb-6",
    value: "text-4xl font-black",
    change: "text-base mt-4",
    chart: "mt-8 h-32"
  }
};
var styleVariants7 = {
  modern: {
    container: "",
    card: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700",
    value: "text-gray-900 dark:text-white",
    label: "text-gray-600 dark:text-gray-400 font-medium",
    change: "font-semibold",
    changePositive: "text-green-600 dark:text-green-400",
    changeNegative: "text-red-600 dark:text-red-400",
    changeNeutral: "text-gray-500 dark:text-gray-500",
    icon: "text-blue-600 dark:text-blue-400",
    progress: "bg-gray-200 dark:bg-gray-700",
    progressBar: "bg-blue-600",
    chart: "text-blue-600"
  },
  minimal: {
    container: "",
    card: "bg-transparent",
    value: "text-gray-900 dark:text-white",
    label: "text-gray-500 dark:text-gray-500 text-sm uppercase tracking-wide",
    change: "font-medium text-sm",
    changePositive: "text-green-600",
    changeNegative: "text-red-600",
    changeNeutral: "text-gray-400",
    icon: "text-gray-600 dark:text-gray-400",
    progress: "bg-gray-100 dark:bg-gray-800",
    progressBar: "bg-gray-900 dark:bg-white",
    chart: "text-gray-600"
  },
  bordered: {
    container: "",
    card: "bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg",
    value: "text-gray-900 dark:text-white",
    label: "text-gray-700 dark:text-gray-300 font-semibold",
    change: "font-bold",
    changePositive: "text-green-700 dark:text-green-400",
    changeNegative: "text-red-700 dark:text-red-400",
    changeNeutral: "text-gray-600 dark:text-gray-400",
    icon: "text-blue-700 dark:text-blue-400",
    progress: "bg-gray-300 dark:bg-gray-600 border",
    progressBar: "bg-blue-700",
    chart: "text-blue-700"
  },
  shadowed: {
    container: "",
    card: "bg-white dark:bg-gray-900 rounded-2xl shadow-2xl",
    value: "text-gray-900 dark:text-white",
    label: "text-gray-600 dark:text-gray-400 font-medium",
    change: "font-bold",
    changePositive: "text-green-600 dark:text-green-400",
    changeNegative: "text-red-600 dark:text-red-400",
    changeNeutral: "text-gray-500 dark:text-gray-500",
    icon: "text-blue-600 dark:text-blue-400",
    progress: "bg-gray-200 dark:bg-gray-700 shadow-inner",
    progressBar: "bg-gradient-to-r from-blue-600 to-purple-600 shadow-sm",
    chart: "text-blue-600"
  },
  gradient: {
    container: "",
    card: "bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl",
    value: "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-black",
    label: "text-gray-600 dark:text-gray-400 font-medium",
    change: "font-bold",
    changePositive: "text-green-600 dark:text-green-400",
    changeNegative: "text-red-600 dark:text-red-400",
    changeNeutral: "text-gray-500 dark:text-gray-500",
    icon: "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full p-2",
    progress: "bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600",
    progressBar: "bg-gradient-to-r from-blue-500 to-purple-600",
    chart: "text-purple-600"
  },
  glassmorphic: {
    container: "p-4",
    card: "backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20",
    value: "text-gray-900 dark:text-white font-bold",
    label: "text-gray-700 dark:text-gray-300 font-medium",
    change: "font-semibold",
    changePositive: "text-green-700 dark:text-green-300",
    changeNegative: "text-red-700 dark:text-red-300",
    changeNeutral: "text-gray-600 dark:text-gray-400",
    icon: "text-gray-700 dark:text-gray-300",
    progress: "bg-white/20 dark:bg-gray-800/20 backdrop-blur",
    progressBar: "bg-blue-600/80 backdrop-blur",
    chart: "text-blue-600"
  },
  neon: {
    container: "bg-gray-900",
    card: "bg-gray-900 border border-cyan-500/30 rounded-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all",
    value: "text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text font-black",
    label: "text-gray-400 uppercase tracking-wider font-bold",
    change: "font-bold",
    changePositive: "text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]",
    changeNegative: "text-red-400 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]",
    changeNeutral: "text-gray-500",
    icon: "text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]",
    progress: "bg-gray-800 border border-cyan-500/20",
    progressBar: "bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]",
    chart: "text-cyan-400"
  },
  flat: {
    container: "",
    card: "bg-gray-100 dark:bg-gray-800 rounded-none",
    value: "text-gray-900 dark:text-white font-bold",
    label: "text-gray-600 dark:text-gray-400 font-medium uppercase",
    change: "font-medium",
    changePositive: "text-green-600",
    changeNegative: "text-red-600",
    changeNeutral: "text-gray-500",
    icon: "text-blue-600",
    progress: "bg-gray-300 dark:bg-gray-700 rounded-none",
    progressBar: "bg-blue-600 rounded-none",
    chart: "text-blue-600"
  }
};
var valueDisplayVariants = {
  simple: {
    wrapper: "",
    value: "",
    comparison: "hidden",
    progress: "hidden",
    chart: "hidden",
    gauge: "hidden"
  },
  comparison: {
    wrapper: "space-y-2",
    value: "",
    comparison: "flex items-center gap-2 text-sm",
    progress: "hidden",
    chart: "hidden",
    gauge: "hidden"
  },
  progress: {
    wrapper: "space-y-3",
    value: "",
    comparison: "text-sm",
    progress: "w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2",
    progressBar: "h-2 rounded-full transition-all duration-300",
    chart: "hidden",
    gauge: "hidden"
  },
  chart: {
    wrapper: "space-y-4",
    value: "",
    comparison: "text-sm",
    progress: "hidden",
    chart: "block",
    gauge: "hidden"
  },
  gauge: {
    wrapper: "text-center space-y-4",
    value: "relative",
    comparison: "text-sm",
    progress: "hidden",
    chart: "hidden",
    gauge: "mx-auto"
  },
  counter: {
    wrapper: "space-y-2",
    value: "tabular-nums",
    comparison: "flex items-center gap-2 text-sm",
    progress: "hidden",
    chart: "hidden",
    gauge: "hidden"
  }
};
var colorThemes = {
  blue: {
    bg: "bg-blue-600",
    text: "text-blue-600",
    light: "bg-blue-100 text-blue-700",
    gradient: "from-blue-500 to-blue-600"
  },
  green: {
    bg: "bg-green-600",
    text: "text-green-600",
    light: "bg-green-100 text-green-700",
    gradient: "from-green-500 to-green-600"
  },
  red: {
    bg: "bg-red-600",
    text: "text-red-600",
    light: "bg-red-100 text-red-700",
    gradient: "from-red-500 to-red-600"
  },
  yellow: {
    bg: "bg-yellow-600",
    text: "text-yellow-600",
    light: "bg-yellow-100 text-yellow-700",
    gradient: "from-yellow-500 to-yellow-600"
  },
  purple: {
    bg: "bg-purple-600",
    text: "text-purple-600",
    light: "bg-purple-100 text-purple-700",
    gradient: "from-purple-500 to-purple-600"
  },
  gray: {
    bg: "bg-gray-600",
    text: "text-gray-600",
    light: "bg-gray-100 text-gray-700",
    gradient: "from-gray-500 to-gray-600"
  },
  indigo: {
    bg: "bg-indigo-600",
    text: "text-indigo-600",
    light: "bg-indigo-100 text-indigo-700",
    gradient: "from-indigo-500 to-indigo-600"
  },
  pink: {
    bg: "bg-pink-600",
    text: "text-pink-600",
    light: "bg-pink-100 text-pink-700",
    gradient: "from-pink-500 to-pink-600"
  }
};
var trendIcons = {
  up: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17l9.2-9.2M17 17V7h-10"/>
  </svg>`,
  down: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 7l-9.2 9.2M7 7v10h10"/>
  </svg>`,
  neutral: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
  </svg>`
};
var spacingClasses = {
  none: "gap-0",
  tight: "gap-3",
  normal: "gap-6",
  relaxed: "gap-8",
  loose: "gap-12"
};
var paddingPresets2 = {
  none: "",
  sm: "py-8 px-4",
  md: "py-12 px-6",
  lg: "py-16 px-8",
  xl: "py-20 px-12"
};
var maxWidthClasses2 = {
  sm: "max-w-4xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  "2xl": "max-w-[1536px]",
  full: "max-w-full"
};
var cardShadowClasses = {
  none: "",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  xl: "shadow-xl"
};
var statsDashboardVariants = {
  layout: layoutVariants6,
  style: styleVariants7,
  valueDisplay: valueDisplayVariants
};

// interactive/stats-dashboard/template.ts
function formatValue(value, stat) {
  if (typeof value === "string") return value;
  const decimals = stat.decimals || 0;
  switch (stat.format) {
    case "currency":
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: stat.currency || "USD",
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }).format(value);
    case "percentage":
      return `${value.toFixed(decimals)}%`;
    case "duration":
      if (value < 60) return `${value}s`;
      if (value < 3600) return `${Math.floor(value / 60)}m ${value % 60}s`;
      return `${Math.floor(value / 3600)}h ${Math.floor(value % 3600 / 60)}m`;
    case "bytes":
      const units = ["B", "KB", "MB", "GB", "TB"];
      let size = value;
      let unitIndex = 0;
      while (size >= 1024 && unitIndex < units.length - 1) {
        size /= 1024;
        unitIndex++;
      }
      return `${size.toFixed(decimals)} ${units[unitIndex]}`;
    case "number":
    default:
      return value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
  }
}
function generateTrend(stat, style) {
  if (!stat.trend || !stat.change) return "";
  const trendClass = stat.trend === "up" ? style.changePositive : stat.trend === "down" ? style.changeNegative : style.changeNeutral;
  const changePrefix = stat.trend === "up" ? "+" : stat.trend === "down" ? "-" : "";
  const changeValue = Math.abs(stat.change);
  return `
    <div class="flex items-center gap-1 ${trendClass} ${style.change}">
      ${trendIcons[stat.trend]}
      <span>
        ${changePrefix}${changeValue.toFixed(1)}%
        ${stat.changePeriod ? ` ${stat.changePeriod}` : ""}
      </span>
    </div>
  `;
}
function generateProgress2(stat, style) {
  if (typeof stat.progress !== "number") return "";
  const progress = Math.min(100, Math.max(0, stat.progress));
  const colorTheme = colorThemes[stat.color || "blue"];
  return `
    <div class="mt-3">
      <div class="flex justify-between text-sm mb-1">
        <span class="${style.label}">Progress</span>
        <span class="${style.value}">${progress.toFixed(0)}%</span>
      </div>
      <div class="${style.progress} w-full h-2 rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r ${colorTheme.gradient} transition-all duration-700 ease-out"
          style="width: ${progress}%"></div>
      </div>
      ${stat.target ? `
        <div class="text-xs ${style.label} mt-1">
          Target: ${formatValue(stat.target, stat)}
        </div>
      ` : ""}
    </div>
  `;
}
function generateChart(stat, style) {
  if (!stat.chartData || stat.chartData.length === 0) return "";
  const chartType = stat.chartType || "line";
  const maxValue = Math.max(...stat.chartData);
  const minValue = Math.min(...stat.chartData);
  const range = maxValue - minValue || 1;
  const points = stat.chartData.map((value, index) => {
    const x = index / (stat.chartData.length - 1) * 100;
    const y = 100 - (value - minValue) / range * 100;
    return `${x},${y}`;
  }).join(" ");
  const colorTheme = colorThemes[stat.color || "blue"];
  return `
    <div class="mt-4 h-16 relative">
      <svg class="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        ${chartType === "area" ? `
          <defs>
            <linearGradient id="gradient-${stat.id}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:currentColor;stop-opacity:0.3"/>
              <stop offset="100%" style="stop-color:currentColor;stop-opacity:0"/>
            </linearGradient>
          </defs>
          <path d="M0,100 L${points} L100,100 Z" 
            fill="url(#gradient-${stat.id})" 
            class="${colorTheme.text}"/>
        ` : ""}
        
        ${chartType === "line" || chartType === "area" ? `
          <polyline points="${points}" 
            fill="none" 
            stroke="currentColor" 
            stroke-width="2" 
            class="${colorTheme.text}"/>
        ` : chartType === "bar" ? `
          ${stat.chartData.map((value, index) => {
    const barWidth = 80 / stat.chartData.length;
    const x = 10 + index * barWidth;
    const height = (value - minValue) / range * 80;
    const y = 90 - height;
    return `<rect x="${x}" y="${y}" width="${barWidth * 0.8}" height="${height}" 
              class="${colorTheme.text}" fill="currentColor" opacity="0.7"/>`;
  }).join("")}
        ` : ""}
      </svg>
    </div>
  `;
}
function generateGauge(stat, style) {
  if (typeof stat.progress !== "number") return "";
  const progress = Math.min(100, Math.max(0, stat.progress));
  const angle = progress / 100 * 180;
  const colorTheme = colorThemes[stat.color || "blue"];
  return `
    <div class="relative w-24 h-12 mx-auto">
      <svg class="w-full h-full" viewBox="0 0 100 50">
        <!-- Background arc -->
        <path d="M 10 40 A 30 30 0 0 1 90 40" 
          stroke="currentColor" 
          stroke-width="8" 
          fill="none" 
          class="text-gray-200 dark:text-gray-700"/>
        
        <!-- Progress arc -->
        <path d="M 10 40 A 30 30 0 0 1 90 40" 
          stroke="currentColor" 
          stroke-width="8" 
          fill="none" 
          stroke-dasharray="${angle * 1.57} 157"
          class="${colorTheme.text}"/>
        
        <!-- Center text -->
        <text x="50" y="35" text-anchor="middle" class="text-xs font-bold ${style.value}">
          ${progress.toFixed(0)}%
        </text>
      </svg>
    </div>
  `;
}
function generateStatCard(stat, props, index) {
  const layout = props.layout || "cards";
  const style = props.style || "modern";
  const valueDisplay = props.valueDisplay || "simple";
  const layoutConfig = layoutVariants6[layout];
  const styleConfig = styleVariants7[style];
  const displayConfig = valueDisplayVariants[valueDisplay];
  const colorTheme = colorThemes[stat.color || "blue"];
  const shadowClass = cardShadowClasses[props.cardShadow || "md"];
  const isFeatured = stat.featured && layout === "featured";
  const cardClass = isFeatured ? layoutConfig.featuredItem : layoutConfig.item;
  return `
    <div class="${cardClass} ${styleConfig.card} ${shadowClass} ${stat.className || ""} 
      ${props.enableAnimations ? "transition-all duration-300 hover:scale-105" : ""}"
      data-stat="${stat.id}"
      data-category="${stat.category || ""}"
      data-index="${index}"
      ${stat.onClick ? 'role="button" tabindex="0"' : ""}>
      
      <div class="${layoutConfig.header}">
        <div class="flex items-center gap-3">
          ${props.showIcons && stat.icon ? `
            <div class="${styleConfig.icon} ${isFeatured ? "text-white" : ""}">
              ${stat.icon}
            </div>
          ` : ""}
          
          <div class="flex-grow">
            <h3 class="${styleConfig.label} ${isFeatured ? "text-white/90" : ""} 
              ${props.textAlign === "center" ? "text-center" : props.textAlign === "right" ? "text-right" : ""}">
              ${stat.label}
            </h3>
            
            ${stat.description ? `
              <p class="text-xs ${isFeatured ? "text-white/70" : "text-gray-500 dark:text-gray-400"} mt-1">
                ${stat.description}
              </p>
            ` : ""}
          </div>
          
          ${stat.category ? `
            <span class="text-xs px-2 py-1 rounded-full ${colorTheme.light} ${isFeatured ? "text-white bg-white/20" : ""}">
              ${stat.category}
            </span>
          ` : ""}
        </div>
      </div>
      
      <div class="${displayConfig.wrapper}">
        <div class="${layoutConfig.value} ${styleConfig.value} ${isFeatured ? "text-white" : ""} 
          ${props.textAlign === "center" ? "text-center" : props.textAlign === "right" ? "text-right" : ""}"
          ${stat.animated ? `data-counter="${stat.value}" data-duration="${stat.animationDuration || 1e3}"` : ""}>
          ${stat.unitPosition === "before" && stat.unit ? `<span class="text-base font-normal">${stat.unit}</span> ` : ""}
          <span class="stat-value">${formatValue(stat.value, stat)}</span>
          ${stat.unitPosition !== "before" && stat.unit ? ` <span class="text-base font-normal">${stat.unit}</span>` : ""}
        </div>
        
        ${props.showChanges && (stat.trend || stat.change) ? `
          <div class="${layoutConfig.change} ${displayConfig.comparison} ${isFeatured ? "text-white/90" : ""}">
            ${generateTrend(stat, { ...styleConfig, changePositive: isFeatured ? "text-green-300" : styleConfig.changePositive, changeNegative: isFeatured ? "text-red-300" : styleConfig.changeNegative })}
          </div>
        ` : ""}
        
        ${props.showProgress && stat.progress !== void 0 ? `
          <div class="${displayConfig.progress}">
            ${valueDisplay === "gauge" ? generateGauge(stat, styleConfig) : generateProgress2(stat, { ...styleConfig, label: isFeatured ? "text-white/70" : styleConfig.label, value: isFeatured ? "text-white" : styleConfig.value })}
          </div>
        ` : ""}
        
        ${props.showCharts && stat.chartData ? `
          <div class="${layoutConfig.chart} ${displayConfig.chart} ${isFeatured ? "text-white/80" : styleConfig.chart}">
            ${generateChart(stat)}
          </div>
        ` : ""}
        
        ${stat.target && !props.showProgress ? `
          <div class="text-xs ${isFeatured ? "text-white/70" : styleConfig.label} mt-2">
            Target: ${formatValue(stat.target, stat)}
          </div>
        ` : ""}
      </div>
    </div>
  `;
}
function generateControls(props) {
  if (!props.filterable && !props.searchable && !props.showRefresh && !props.showPeriodSelector) {
    return "";
  }
  return `
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <div class="flex flex-wrap items-center gap-4">
        ${props.searchable ? `
          <div class="relative">
            <input type="text" 
              class="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 w-64"
              placeholder="${props.searchPlaceholder || "Search stats..."}"
              data-stats-search>
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" 
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>
        ` : ""}
        
        ${props.filterable && props.filters ? `
          ${props.filters.map((filter) => `
            <select class="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
              data-filter="${filter.key}">
              ${filter.options.map((option) => `
                <option value="${option.value}" ${option.value === filter.defaultValue ? "selected" : ""}>
                  ${option.label}
                </option>
              `).join("")}
            </select>
          `).join("")}
        ` : ""}
      </div>
      
      <div class="flex items-center gap-3">
        ${props.showPeriodSelector && props.periodOptions ? `
          <select class="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
            data-period-selector>
            ${props.periodOptions.map((period) => `
              <option value="${period}" ${period === props.defaultPeriod ? "selected" : ""}>
                ${period}
              </option>
            `).join("")}
          </select>
        ` : ""}
        
        ${props.showRefresh ? `
          <button class="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            data-refresh-stats title="Refresh">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
            </svg>
          </button>
        ` : ""}
        
        ${props.exportable ? `
          <div class="relative">
            <button class="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              data-export-toggle>
              Export
              <svg class="inline-block w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <div class="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 hidden" 
              data-export-menu>
              ${props.exportFormats?.map((format) => `
                <button class="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                  data-export-format="${format}">
                  Export as ${format.toUpperCase()}
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    </div>
  `;
}
function generateScript5(props) {
  return `
    <script>
      (function() {
        const dashboard = document.querySelector('[data-stats-dashboard]');
        const stats = dashboard.querySelectorAll('[data-stat]');
        
        ${props.enableAnimations ? `
          // Animate counters
          function animateCounter(element, target, duration = 1000) {
            const start = 0;
            const increment = target / (duration / 16);
            let current = start;
            
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              element.textContent = Math.floor(current).toLocaleString();
            }, 16);
          }
          
          // Initialize counter animations
          const counters = dashboard.querySelectorAll('[data-counter]');
          counters.forEach(counter => {
            const target = parseFloat(counter.dataset.counter);
            const duration = parseInt(counter.dataset.duration) || 1000;
            const valueElement = counter.querySelector('.stat-value');
            
            if (valueElement && !isNaN(target)) {
              animateCounter(valueElement, target, duration);
            }
          });
        ` : ""}
        
        ${props.searchable ? `
          // Search functionality
          const searchInput = dashboard.querySelector('[data-stats-search]');
          searchInput?.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            
            stats.forEach(stat => {
              const label = stat.querySelector('h3')?.textContent.toLowerCase() || '';
              const category = stat.dataset.category?.toLowerCase() || '';
              
              if (label.includes(query) || category.includes(query)) {
                stat.style.display = '';
              } else {
                stat.style.display = 'none';
              }
            });
            
            ${props.onFilterChange ? `
              if (window.${props.onFilterChange}) {
                window.${props.onFilterChange}('search', query);
              }
            ` : ""}
          });
        ` : ""}
        
        ${props.filterable ? `
          // Filter functionality
          const filterSelects = dashboard.querySelectorAll('[data-filter]');
          filterSelects.forEach(select => {
            select.addEventListener('change', (e) => {
              const filterKey = select.dataset.filter;
              const filterValue = e.target.value;
              
              stats.forEach(stat => {
                if (filterValue === 'all' || stat.dataset.category === filterValue) {
                  stat.style.display = '';
                } else {
                  stat.style.display = 'none';
                }
              });
              
              ${props.onFilterChange ? `
                if (window.${props.onFilterChange}) {
                  window.${props.onFilterChange}(filterKey, filterValue);
                }
              ` : ""}
            });
          });
        ` : ""}
        
        ${props.showPeriodSelector ? `
          // Period selector
          const periodSelector = dashboard.querySelector('[data-period-selector]');
          periodSelector?.addEventListener('change', (e) => {
            const period = e.target.value;
            
            ${props.onPeriodChange ? `
              if (window.${props.onPeriodChange}) {
                window.${props.onPeriodChange}(period);
              }
            ` : ""}
          });
        ` : ""}
        
        ${props.showRefresh ? `
          // Refresh button
          const refreshBtn = dashboard.querySelector('[data-refresh-stats]');
          refreshBtn?.addEventListener('click', () => {
            refreshBtn.classList.add('animate-spin');
            
            setTimeout(() => {
              refreshBtn.classList.remove('animate-spin');
            }, 1000);
            
            ${props.onRefresh ? `
              if (window.${props.onRefresh}) {
                window.${props.onRefresh}();
              }
            ` : ""}
          });
        ` : ""}
        
        // Stat card clicks
        stats.forEach(stat => {
          const onClick = stat.dataset.onclick;
          if (onClick) {
            stat.addEventListener('click', () => {
              const statId = stat.dataset.stat;
              
              ${props.onStatClick ? `
                if (window.${props.onStatClick}) {
                  window.${props.onStatClick}(statId);
                }
              ` : ""}
            });
            
            stat.addEventListener('keydown', (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                stat.click();
              }
            });
          }
        });
        
        ${props.exportable ? `
          // Export functionality
          const exportToggle = dashboard.querySelector('[data-export-toggle]');
          const exportMenu = dashboard.querySelector('[data-export-menu]');
          
          exportToggle?.addEventListener('click', () => {
            exportMenu?.classList.toggle('hidden');
          });
          
          dashboard.querySelectorAll('[data-export-format]').forEach(button => {
            button.addEventListener('click', () => {
              const format = button.dataset.exportFormat;
              exportMenu?.classList.add('hidden');
              
              ${props.onExport ? `
                if (window.${props.onExport}) {
                  window.${props.onExport}(format);
                }
              ` : ""}
            });
          });
        ` : ""}
        
        ${props.realtime && props.updateInterval ? `
          // Real-time updates
          setInterval(() => {
            ${props.onRefresh ? `
              if (window.${props.onRefresh}) {
                window.${props.onRefresh}();
              }
            ` : ""}
          }, ${props.updateInterval});
        ` : ""}
      })();
    </script>
  `;
}
function statsDashboardTemplate(props) {
  const layout = props.layout || "cards";
  const style = props.style || "modern";
  const padding = props.padding || "lg";
  const maxWidth = props.maxWidth || "xl";
  const spacing = props.spacing || "normal";
  const layoutConfig = layoutVariants6[layout];
  const styleConfig = styleVariants7[style];
  const paddingClass = paddingPresets2[padding];
  const maxWidthClass = maxWidthClasses2[maxWidth];
  const spacingClass = spacingClasses[spacing];
  const backgroundStyles = props.background ? {
    "color": `background-color: ${props.background.value}`,
    "gradient": `background: ${props.background.value}`,
    "pattern": `background-image: url('${props.background.value}')`,
    "image": `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`
  }[props.background.type] : "";
  const columns = props.columns || { mobile: 1, tablet: 2, desktop: 3 };
  const gridCols = layout === "rows" || layout === "columns" ? "" : layout === "masonry" ? "" : layout === "featured" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : `grid-cols-${columns.mobile} md:grid-cols-${columns.tablet} lg:grid-cols-${columns.desktop}`;
  return `
    <section id="${props.sectionId || "stats"}" 
      class="${paddingClass} ${styleConfig.container} ${props.containerClassName || ""}"
      style="${backgroundStyles}"
      data-stats-dashboard>
      
      <div class="${maxWidthClass} mx-auto">
        ${props.title || props.subtitle || props.description ? `
          <div class="text-center mb-12">
            ${props.subtitle ? `
              <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                ${props.subtitle}
              </p>
            ` : ""}
            ${props.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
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
        
        ${generateControls(props)}
        
        ${props.loading ? `
          <div class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ` : props.error ? `
          <div class="text-center py-12">
            <div class="text-red-600 dark:text-red-400 mb-4">
              <svg class="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              ${props.error}
            </div>
            ${props.showRefresh ? `
              <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                data-refresh-stats>
                Try Again
              </button>
            ` : ""}
          </div>
        ` : props.stats.length === 0 ? `
          <div class="text-center py-12 text-gray-500 dark:text-gray-400">
            ${props.emptyMessage || "No statistics available"}
          </div>
        ` : `
          <div class="${layoutConfig.container} ${gridCols} ${spacingClass} ${props.gridClassName || ""}">
            ${props.stats.map(
    (stat, index) => generateStatCard(stat, props, index)
  ).join("")}
          </div>
        `}
      </div>
    </section>
    
    ${generateScript5(props)}
    
    <style>
      @keyframes stat-fade-in {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      ${props.staggerAnimation ? `
        [data-stat] {
          animation: stat-fade-in 0.6s ease-out forwards;
        }
        
        ${props.stats.map((_, index) => `
          [data-stat][data-index="${index}"] {
            animation-delay: ${index * 100}ms;
          }
        `).join("")}
      ` : ""}
      
      ${props.enableAnimations ? `
        [data-stat] {
          transition: all 0.3s ease;
        }
        
        [data-stat]:hover {
          transform: translateY(-2px);
        }
      ` : ""}
    </style>
  `;
}

// interactive/stats-dashboard/index.ts
var statsDashboardComponent = {
  // Basic Information
  id: "nx-interactive-stats-dashboard",
  label: "Stats Dashboard",
  category: "interactive",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 3v18h18"/>
    <path d="M18 17V9"/>
    <path d="M13 17V5"/>
    <path d="M8 17v-3"/>
  </svg>`,
  description: "Interactive statistics and metrics dashboard",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive statistics dashboard component for displaying KPIs, metrics, and analytics data. Features multiple layouts including grid, cards, rows, and masonry. Includes interactive charts, progress bars, trend indicators, filtering, search, and real-time updates. Perfect for admin panels, analytics dashboards, and business intelligence displays.",
    keywords: [
      // Primary keywords
      "stats",
      "dashboard",
      "metrics",
      "analytics",
      "kpi",
      "statistics",
      "charts",
      "graphs",
      "data-visualization",
      "business-intelligence",
      // Feature keywords
      "stats-dashboard",
      "metrics-dashboard",
      "analytics-dashboard",
      "kpi-dashboard",
      "statistics-board",
      "data-dashboard",
      "business-dashboard",
      "admin-dashboard",
      "performance-metrics",
      "key-metrics",
      "dashboard-widgets",
      "stat-cards",
      // Chart keywords
      "sparkline",
      "mini-charts",
      "progress-bars",
      "gauges",
      "trend-indicators",
      "comparison-charts",
      "data-charts",
      "metric-charts",
      "stat-graphs",
      // Layout keywords
      "grid-dashboard",
      "card-dashboard",
      "masonry-dashboard",
      "compact-dashboard",
      "detailed-dashboard",
      "featured-metrics",
      "row-layout",
      "column-layout",
      // Data keywords
      "revenue-metrics",
      "sales-stats",
      "user-analytics",
      "growth-metrics",
      "performance-kpi",
      "conversion-rates",
      "engagement-stats",
      "traffic-analytics",
      // Interactive keywords
      "filterable-dashboard",
      "searchable-metrics",
      "real-time-dashboard",
      "interactive-stats",
      "drill-down-analytics",
      "exportable-data",
      // Use case keywords
      "admin-panel",
      "analytics-panel",
      "business-metrics",
      "saas-dashboard",
      "e-commerce-analytics",
      "marketing-dashboard",
      "financial-dashboard"
    ],
    useCases: [
      "dashboard",
      "analytics",
      "metrics",
      "kpi",
      "statistics",
      "admin-panel",
      "business-intelligence",
      "data-visualization",
      "performance-monitoring",
      "reporting-dashboard"
    ],
    styles: [
      "modern",
      "minimal",
      "bordered",
      "shadowed",
      "gradient",
      "glassmorphic",
      "neon",
      "flat"
    ],
    variants: [
      "grid",
      "cards",
      "rows",
      "columns",
      "masonry",
      "featured",
      "compact",
      "detailed"
    ],
    difficulty: "intermediate",
    performance: "optimized",
    accessibility: "AA",
    browserSupport: "modern",
    related: [
      "nx-interactive-data-table"
    ],
    intents: [
      "Add stats dashboard",
      "Create analytics dashboard",
      "Add metrics panel",
      "Create KPI dashboard",
      "Add statistics board",
      "Create admin dashboard",
      "Add performance metrics",
      "Create business dashboard",
      "Add data visualization",
      "Create reporting dashboard",
      "Add metric cards",
      "Create analytics panel"
    ],
    industries: [
      "saas",
      "analytics",
      "business",
      "finance",
      "e-commerce",
      "marketing",
      "healthcare",
      "education",
      "startup",
      "enterprise"
    ]
  },
  // Template & Rendering
  template: statsDashboardTemplate,
  // Default Props
  defaultProps: {
    stats: [
      {
        id: "revenue",
        label: "Total Revenue",
        value: 124500,
        previousValue: 98200,
        unit: "$",
        unitPosition: "before",
        format: "currency",
        currency: "USD",
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
        </svg>`,
        color: "green",
        trend: "up",
        change: 26.8,
        changePeriod: "vs last month",
        featured: true,
        animated: true
      },
      {
        id: "users",
        label: "Active Users",
        value: 8420,
        previousValue: 7850,
        format: "number",
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
        </svg>`,
        color: "blue",
        trend: "up",
        change: 7.3,
        changePeriod: "vs last week",
        animated: true
      },
      {
        id: "orders",
        label: "Total Orders",
        value: 1250,
        previousValue: 1180,
        format: "number",
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
        </svg>`,
        color: "purple",
        trend: "up",
        change: 5.9,
        changePeriod: "vs last month",
        animated: true
      },
      {
        id: "conversion",
        label: "Conversion Rate",
        value: 3.24,
        previousValue: 2.89,
        format: "percentage",
        decimals: 2,
        icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
        </svg>`,
        color: "indigo",
        trend: "up",
        change: 12.1,
        changePeriod: "vs last month",
        animated: true
      }
    ],
    layout: "cards",
    style: "modern",
    valueDisplay: "comparison",
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 4
    },
    spacing: "normal",
    showIcons: true,
    showTrends: true,
    showChanges: true,
    enableAnimations: true,
    padding: "lg",
    maxWidth: "xl",
    cardShadow: "md"
  },
  // Variants Configuration
  variants: statsDashboardVariants,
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
  requiredProps: ["stats"],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "Business Analytics",
      subtitle: "Dashboard Overview",
      description: "Real-time insights into your business performance and key metrics.",
      stats: [
        {
          id: "monthly-revenue",
          label: "Monthly Revenue",
          value: 284750,
          previousValue: 245680,
          format: "currency",
          currency: "USD",
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
          </svg>`,
          color: "green",
          trend: "up",
          change: 15.9,
          changePeriod: "vs last month",
          target: 3e5,
          progress: 94.9,
          featured: true,
          animated: true,
          chartData: [45e3, 52e3, 48e3, 61e3, 58e3, 67e3, 74e3, 82e3],
          chartType: "area",
          category: "Revenue"
        },
        {
          id: "new-customers",
          label: "New Customers",
          value: 1847,
          previousValue: 1623,
          format: "number",
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>`,
          color: "blue",
          trend: "up",
          change: 13.8,
          changePeriod: "vs last month",
          target: 2e3,
          progress: 92.4,
          animated: true,
          chartData: [280, 320, 295, 380, 415, 395, 450, 470],
          chartType: "line",
          category: "Customers"
        },
        {
          id: "conversion-rate",
          label: "Conversion Rate",
          value: 4.76,
          previousValue: 4.23,
          format: "percentage",
          decimals: 2,
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
          </svg>`,
          color: "purple",
          trend: "up",
          change: 12.5,
          changePeriod: "vs last month",
          target: 5,
          progress: 95.2,
          animated: true,
          chartData: [3.2, 3.8, 4.1, 3.9, 4.3, 4.6, 4.8, 4.76],
          chartType: "area",
          category: "Performance"
        },
        {
          id: "avg-order-value",
          label: "Avg. Order Value",
          value: 154.32,
          previousValue: 147.85,
          format: "currency",
          currency: "USD",
          decimals: 2,
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
          </svg>`,
          color: "yellow",
          trend: "up",
          change: 4.4,
          changePeriod: "vs last month",
          animated: true,
          chartData: [142, 138, 145, 151, 148, 156, 159, 154],
          chartType: "bar",
          category: "Revenue"
        },
        {
          id: "total-orders",
          label: "Total Orders",
          value: 8394,
          previousValue: 7823,
          format: "number",
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
          </svg>`,
          color: "indigo",
          trend: "up",
          change: 7.3,
          changePeriod: "vs last month",
          animated: true,
          chartData: [1200, 1380, 1250, 1450, 1520, 1380, 1650, 1700],
          chartType: "line",
          category: "Orders"
        },
        {
          id: "bounce-rate",
          label: "Bounce Rate",
          value: 24.6,
          previousValue: 28.3,
          format: "percentage",
          decimals: 1,
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>
          </svg>`,
          color: "red",
          trend: "down",
          change: -13.1,
          changePeriod: "vs last month",
          animated: true,
          chartData: [32, 30, 28, 26, 29, 25, 23, 24.6],
          chartType: "area",
          category: "Performance"
        },
        {
          id: "page-views",
          label: "Page Views",
          value: 156750,
          previousValue: 142380,
          format: "number",
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
          </svg>`,
          color: "gray",
          trend: "up",
          change: 10.1,
          changePeriod: "vs last month",
          animated: true,
          category: "Traffic"
        },
        {
          id: "support-tickets",
          label: "Support Tickets",
          value: 23,
          previousValue: 31,
          format: "number",
          icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
          </svg>`,
          color: "pink",
          trend: "down",
          change: -25.8,
          changePeriod: "vs last month",
          animated: true,
          category: "Support"
        }
      ],
      layout: "grid",
      style: "shadowed",
      valueDisplay: "progress",
      columns: {
        mobile: 1,
        tablet: 2,
        desktop: 4
      },
      spacing: "normal",
      showIcons: true,
      showTrends: true,
      showChanges: true,
      showProgress: true,
      showCharts: true,
      filterable: true,
      filters: [
        {
          type: "category",
          key: "category",
          label: "Category",
          options: [
            { value: "all", label: "All Categories" },
            { value: "Revenue", label: "Revenue" },
            { value: "Customers", label: "Customers" },
            { value: "Performance", label: "Performance" },
            { value: "Orders", label: "Orders" },
            { value: "Traffic", label: "Traffic" },
            { value: "Support", label: "Support" }
          ],
          defaultValue: "all"
        }
      ],
      searchable: true,
      searchPlaceholder: "Search metrics...",
      showRefresh: true,
      showPeriodSelector: true,
      periodOptions: ["Last 7 days", "Last 30 days", "Last 3 months", "Last year"],
      defaultPeriod: "Last 30 days",
      exportable: true,
      exportFormats: ["csv", "json", "pdf"],
      enableAnimations: true,
      staggerAnimation: true,
      padding: "xl",
      maxWidth: "2xl",
      cardShadow: "lg"
    },
    containerClasses: "",
    description: "Interactive analytics dashboard with KPIs, trends, and progress tracking"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-16",
  tags: ["stats", "dashboard", "analytics", "metrics", "kpi", "charts", "interactive"]
};
var stats_dashboard_default = statsDashboardComponent;

export { animated_counter_default as animatedCounter, command_palette_default as commandPalette, data_table_default as dataTable, feature_comparison_default as featureComparison, infinite_marquee_default as infiniteMarquee, scroll_progress_default as scrollProgress, stats_dashboard_default as statsDashboard };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map