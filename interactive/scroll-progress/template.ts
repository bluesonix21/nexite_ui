/**
 * @fileoverview Scroll Progress template generator
 * Creates visual indicators for page scroll position
 */

import { ScrollProgressProps, ProgressMilestone, ScrollSection } from './types';
import { 
  positionVariants, 
  styleVariants, 
  animationConfigs,
  sizeClasses,
  shadowClasses,
  roundedClasses,
  defaultGradients,
  milestoneIcons,
  readingTimeConfig
} from './variants';

/**
 * Generates milestone markers
 */
function generateMilestones(milestones: ProgressMilestone[], position: string, style: any): string {
  if (!milestones || milestones.length === 0) return '';
  
  const isHorizontal = position === 'top' || position === 'bottom';
  
  return milestones.map(milestone => `
    <div class="absolute ${isHorizontal ? `left-[${milestone.position}%]` : `top-[${milestone.position}%]`} 
      transform ${isHorizontal ? '-translate-x-1/2' : '-translate-y-1/2'}"
      data-milestone="${milestone.position}"
      ${milestone.tooltip ? `title="${milestone.tooltip}"` : ''}>
      <div class="w-3 h-3 ${style.milestone} ${milestone.color || ''} cursor-pointer hover:scale-125 transition-transform">
        ${milestone.icon ? `<span class="text-xs">${milestone.icon}</span>` : ''}
      </div>
      ${milestone.label ? `
        <span class="absolute ${isHorizontal ? 'top-full mt-1' : 'left-full ml-1'} 
          text-xs whitespace-nowrap ${style.text}">
          ${milestone.label}
        </span>
      ` : ''}
    </div>
  `).join('');
}

/**
 * Generates section markers
 */
function generateSections(sections: ScrollSection[], style: any): string {
  if (!sections || sections.length === 0) return '';
  
  return `
    <div class="absolute inset-0 flex">
      ${sections.map(section => `
        <div class="flex-1 ${style.section} ${section.color ? `bg-${section.color}` : ''}"
          data-section="${section.id}"
          title="${section.title}">
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Generates circular progress SVG
 */
function generateCircularProgress(props: ScrollProgressProps): string {
  const size = props.size || 'medium';
  const sizeClass = sizeClasses[size].circular;
  const style = styleVariants[props.style || 'linear'];
  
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
          class="${style.bar.replace('bg-', 'text-')}"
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
      ` : ''}
    </div>
  `;
}

/**
 * Generates chapter navigation
 */
function generateChapters(props: ScrollProgressProps): string {
  if (!props.showChapters || !props.chapters) return '';
  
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
        `).join('')}
      </nav>
    </div>
  `;
}

/**
 * Generates JavaScript for scroll tracking
 */
function generateScript(props: ScrollProgressProps): string {
  const position = props.position || 'top';
  const animation = props.animation || 'smooth';
  const target = props.target || 'document';
  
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
          ${target === 'document' ? `
            return {
              element: document.documentElement,
              scrollHeight: document.documentElement.scrollHeight - window.innerHeight,
              scrollTop: window.pageYOffset || document.documentElement.scrollTop
            };
          ` : target === 'container' ? `
            const container = document.querySelector('${props.targetSelector || 'main'}');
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
            ${position === 'top' || position === 'bottom' ? `
              progressBar.style.width = progress + '%';
            ` : position === 'left' || position === 'right' ? `
              progressBar.style.height = progress + '%';
            ` : ''}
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
            ` : ''}
          }
          
          // Handle hide on scroll up
          ${props.hideOnScrollUp ? `
            if (scrollTop < lastScrollTop && !isHidden) {
              progressContainer.style.transform = '${position === 'top' ? 'translateY(-100%)' : position === 'bottom' ? 'translateY(100%)' : 'translateX(100%)'}';
              isHidden = true;
            } else if (scrollTop > lastScrollTop && isHidden) {
              progressContainer.style.transform = 'translate(0)';
              isHidden = false;
            }
            lastScrollTop = scrollTop;
          ` : ''}
          
          // Check milestones
          milestones.forEach(milestone => {
            const milestonePos = parseFloat(milestone.dataset.milestone);
            if (progress >= milestonePos && !milestonesReached.has(milestonePos)) {
              milestonesReached.add(milestonePos);
              milestone.classList.add('scale-150', 'animate-pulse');
              ${props.pulseOnMilestone ? `
                setTimeout(() => milestone.classList.remove('animate-pulse'), 1000);
              ` : ''}
              ${props.onMilestone ? `
                if (window.${props.onMilestone}) {
                  window.${props.onMilestone}(milestonePos);
                }
              ` : ''}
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
                }, ${props.autoHideDelay || 2000});
              }
            ` : ''}
            
            ${props.soundOnComplete ? `
              if (!progressContainer.dataset.completed) {
                progressContainer.dataset.completed = 'true';
                const audio = new Audio('${props.soundUrl || '/sounds/complete.mp3'}');
                audio.play().catch(() => {});
              }
            ` : ''}
            
            ${props.onComplete ? `
              if (!progressContainer.dataset.completed) {
                progressContainer.dataset.completed = 'true';
                if (window.${props.onComplete}) {
                  window.${props.onComplete}();
                }
              }
            ` : ''}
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
          ` : ''}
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
        ` : ''}
        
        // Calculate total words for reading time
        ${props.showReadingTime ? `
          const textContent = document.querySelector('${props.targetSelector || 'main'}')?.textContent || '';
          const totalWords = textContent.trim().split(/\\s+/).length;
          const readingTime = Math.ceil(totalWords / ${props.wordsPerMinute || readingTimeConfig.averageWPM});
        ` : ''}
        
        // Listen to scroll events
        const scrollTarget = ${target === 'container' ? `document.querySelector('${props.targetSelector || 'main'}')` : 'window'};
        scrollTarget.addEventListener('scroll', () => {
          requestAnimationFrame(() => {
            updateProgress();
            ${props.showChapters ? 'updateActiveChapter();' : ''}
          });
        });
        
        // Initial update
        updateProgress();
        ${props.showChapters ? 'updateActiveChapter();' : ''}
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function scrollProgressTemplate(props: ScrollProgressProps): string {
  const position = props.position || 'top';
  const style = props.style || 'linear';
  const size = props.size || 'medium';
  const animation = props.animation || 'smooth';
  
  const positionConfig = positionVariants[position];
  const styleConfig = styleVariants[style];
  const animationClass = animationConfigs[animation];
  const isHorizontal = position === 'top' || position === 'bottom';
  const isVertical = position === 'left' || position === 'right';
  const isCircular = position === 'circular';
  
  const sizeClass = isHorizontal ? sizeClasses[size].horizontal : 
                    isVertical ? sizeClasses[size].vertical : 
                    sizeClasses[size].circular;
  
  const shadowClass = props.shadow ? shadowClasses[props.shadowIntensity || 'medium'] : '';
  const roundedClass = roundedClasses[props.rounded || 'none'];
  
  // Generate gradient background
  const gradientColors = props.gradientColors || defaultGradients.rainbow;
  const gradientStyle = props.gradient ? 
    `background: linear-gradient(to ${isHorizontal ? 'right' : 'bottom'}, ${gradientColors.join(', ')})` : '';
  
  return `
    <div id="${props.componentId || 'scroll-progress'}" 
      class="${positionConfig.container} ${styleConfig.container} ${sizeClass} 
        ${shadowClass} ${roundedClass} ${animationClass} ${props.containerClassName || ''}
        ${props.blurBackdrop ? 'backdrop-blur-sm' : ''}
        ${props.sticky ? 'sticky' : ''}"
      style="z-index: ${props.zIndex || 50}; ${props.offset ? `margin: ${props.offset}px` : ''}"
      data-scroll-progress>
      
      ${isCircular ? 
        generateCircularProgress(props) : `
        
        ${props.showSections && props.sections ? generateSections(props.sections, styleConfig) : ''}
        
        <div class="${positionConfig.bar} ${styleConfig.bar} ${animationClass} ${styleConfig.glow || ''} 
          ${props.barClassName || ''}"
          style="width: ${isHorizontal ? '0%' : '100%'}; 
                 height: ${isVertical ? '0%' : '100%'};
                 ${gradientStyle}"
          data-progress-bar>
          
          ${props.showPercentage && props.percentagePosition === 'inline' ? `
            <span class="${positionConfig.text} ${styleConfig.text} ${sizeClasses[size].text} 
              ${props.textClassName || ''}"
              data-progress-text>0%</span>
          ` : ''}
        </div>
        
        ${props.showMilestones && props.milestones ? 
          generateMilestones(props.milestones, position, styleConfig) : ''}
      `}
    </div>
    
    ${props.showPercentage && props.percentagePosition === 'floating' ? `
      <div class="fixed bottom-8 left-8 z-50 bg-white dark:bg-gray-800 rounded-full 
        px-3 py-1 shadow-lg ${styleConfig.text}"
        data-progress-text>0%</div>
    ` : ''}
    
    ${props.showPercentage && props.percentagePosition === 'tooltip' ? `
      <div class="fixed top-16 right-8 z-50 bg-gray-900 text-white rounded-lg 
        px-3 py-2 shadow-lg opacity-0 transition-opacity"
        data-progress-tooltip>
        <span data-progress-text>0%</span>
        ${props.showReadingTime ? `
          <span class="block text-xs opacity-70" data-reading-time></span>
        ` : ''}
      </div>
    ` : ''}
    
    ${props.showChapters ? generateChapters(props) : ''}
    
    ${generateScript(props)}
    
    <style>
      .text-shadow-neon {
        text-shadow: 0 0 10px currentColor, 0 0 20px currentColor;
      }
      
      ${style === 'waves' ? `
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
      ` : ''}
      
      ${style === 'dots' ? `
        [data-scroll-progress] [data-milestone] {
          transition: all 0.3s ease;
        }
        
        [data-scroll-progress] [data-milestone].active {
          transform: scale(1.5);
          background-color: var(--tw-gradient-from);
        }
      ` : ''}
      
      ${props.responsive?.mobile ? `
        @media (max-width: 640px) {
          [data-scroll-progress] {
            ${props.responsive.mobile.size ? `height: ${sizeClasses[props.responsive.mobile.size].horizontal}` : ''};
          }
          ${props.responsive.mobile.hidePercentage ? '[data-progress-text] { display: none; }' : ''}
        }
      ` : ''}
    </style>
  `;
}