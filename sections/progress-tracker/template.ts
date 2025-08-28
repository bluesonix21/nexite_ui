/**
 * @fileoverview Animated Progress Tracker component HTML template generator
 */

import { ProgressTrackerProps, ProgressStep } from './types';
import { 
  stepVariantStyles,
  shapeStyles,
  sizeStyles,
  connectorStyles,
  activeIndicatorStyles,
  statusColors,
  progressBarStyles,
  backgroundPatterns,
  themeVariants,
  stepIcons
} from './variants';

/**
 * Get step status
 */
function getStepStatus(step: ProgressStep, index: number, currentIndex: number): string {
  if (step.status) return step.status;
  if (index < currentIndex) return 'completed';
  if (index === currentIndex) return 'current';
  return 'upcoming';
}

/**
 * Generate step icon
 */
function generateStepIcon(step: ProgressStep, status: string, stepStyle: any): string {
  if (status === 'completed' && stepStyle.completeIndicator === 'check') {
    return stepIcons.check;
  }
  if (status === 'error') {
    return stepIcons.x;
  }
  if (status === 'warning') {
    return stepIcons.warning;
  }
  if (step.icon) {
    return step.icon;
  }
  if (stepStyle.showNumbers && step.number !== undefined) {
    return `<span class="font-bold">${step.number}</span>`;
  }
  if (stepStyle.showNumbers) {
    return `<span class="font-bold">${step.number || ''}</span>`;
  }
  return '';
}

/**
 * Generate horizontal layout
 */
function generateHorizontalLayout(
  steps: ProgressStep[],
  currentIndex: number,
  stepStyle: any,
  layout: any,
  theme: any,
  animation: any
): string {
  return `
    <div class="flex items-center justify-between w-full">
      ${steps.map((step, index) => {
        const status = getStepStatus(step, index, currentIndex);
        const statusColor = statusColors[status];
        const isLast = index === steps.length - 1;
        
        const stepClasses = [
          stepVariantStyles[stepStyle.variant],
          shapeStyles[stepStyle.shape || 'circle'],
          sizeStyles[stepStyle.size || 'md'],
          'flex items-center justify-center transition-all duration-300',
          status === 'completed' ? theme.completedStep : '',
          status === 'current' ? `${theme.activeStep} ${activeIndicatorStyles[stepStyle.activeIndicator || 'pulse']}` : '',
          status === 'upcoming' ? theme.upcomingStep : '',
          step.clickable ? 'cursor-pointer hover:scale-110' : '',
          animation?.enabled ? `animate-${animation.type}-in` : ''
        ].filter(Boolean).join(' ');
        
        return `
          <div class="flex items-center ${isLast ? '' : 'flex-1'}"
               style="animation-delay: ${(step.animationDelay || index * 100)}ms">
            <!-- Step -->
            <div class="relative">
              <div class="${stepClasses}"
                   data-step-id="${step.id}"
                   data-step-index="${index}"
                   data-step-status="${status}"
                   ${step.clickable ? 'role="button" tabindex="0"' : ''}
                   ${step.tooltip ? `title="${step.tooltip}"` : ''}>
                ${generateStepIcon(step, status, stepStyle)}
              </div>
              
              <!-- Step label -->
              <div class="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
                <p class="text-sm font-medium ${theme.text}">${step.title}</p>
                ${step.description ? `
                  <p class="text-xs ${theme.muted} mt-1">${step.description}</p>
                ` : ''}
              </div>
              
              <!-- Badge -->
              ${step.badge ? `
                <div class="absolute -top-2 -right-2">
                  <span class="px-2 py-1 text-xs font-semibold rounded-full ${step.badgeColor || 'bg-primary text-primary-foreground'}">
                    ${step.badge}
                  </span>
                </div>
              ` : ''}
            </div>
            
            <!-- Connector -->
            ${!isLast && layout.showConnectors ? `
              <div class="flex-1 h-1 mx-3 ${connectorStyles[layout.connectorStyle || 'solid']} ${
                index < currentIndex ? theme.completedStep : theme.connector
              } ${animation?.connectorAnimation ? 'animate-pulse' : ''}"></div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

/**
 * Generate vertical layout
 */
function generateVerticalLayout(
  steps: ProgressStep[],
  currentIndex: number,
  stepStyle: any,
  layout: any,
  theme: any,
  animation: any
): string {
  return `
    <div class="relative">
      ${layout.showConnectors ? `
        <div class="absolute left-6 top-8 bottom-8 w-0.5 ${theme.connector}"></div>
      ` : ''}
      
      <div class="space-y-8">
        ${steps.map((step, index) => {
          const status = getStepStatus(step, index, currentIndex);
          
          const stepClasses = [
            stepVariantStyles[stepStyle.variant],
            shapeStyles[stepStyle.shape || 'circle'],
            sizeStyles[stepStyle.size || 'md'],
            'flex items-center justify-center transition-all duration-300',
            status === 'completed' ? theme.completedStep : '',
            status === 'current' ? `${theme.activeStep} ${activeIndicatorStyles[stepStyle.activeIndicator || 'pulse']}` : '',
            status === 'upcoming' ? theme.upcomingStep : '',
            animation?.enabled ? `animate-${animation.type}-in` : ''
          ].filter(Boolean).join(' ');
          
          return `
            <div class="flex items-start gap-4"
                 style="animation-delay: ${(step.animationDelay || index * 100)}ms">
              <!-- Step indicator -->
              <div class="relative z-10 flex-shrink-0">
                <div class="${stepClasses}"
                     data-step-id="${step.id}"
                     data-step-index="${index}"
                     data-step-status="${status}">
                  ${generateStepIcon(step, status, stepStyle)}
                </div>
              </div>
              
              <!-- Content -->
              <div class="flex-1 pt-1">
                <h3 class="text-lg font-semibold ${theme.text}">${step.title}</h3>
                ${step.description ? `
                  <p class="text-sm ${theme.muted} mt-1">${step.description}</p>
                ` : ''}
                
                ${step.subSteps && step.subSteps.length > 0 ? `
                  <ul class="mt-3 space-y-2">
                    ${step.subSteps.map(subStep => `
                      <li class="flex items-center gap-2 text-sm ${theme.muted}">
                        <span class="w-4 h-4 ${subStep.completed ? 'text-green-500' : ''}">
                          ${subStep.completed ? stepIcons.check : '○'}
                        </span>
                        ${subStep.title}
                      </li>
                    `).join('')}
                  </ul>
                ` : ''}
                
                ${step.content ? `
                  <div class="mt-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                    ${step.content}
                  </div>
                ` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

/**
 * Generate timeline layout
 */
function generateTimelineLayout(
  steps: ProgressStep[],
  currentIndex: number,
  stepStyle: any,
  layout: any,
  theme: any,
  animation: any
): string {
  const orientation = layout.orientation || 'alternate';
  
  return `
    <div class="relative">
      <!-- Center line -->
      ${layout.showConnectors ? `
        <div class="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 ${theme.connector}"></div>
      ` : ''}
      
      <div class="space-y-12">
        ${steps.map((step, index) => {
          const status = getStepStatus(step, index, currentIndex);
          const isLeft = orientation === 'left' || (orientation === 'alternate' && index % 2 === 0);
          const isRight = orientation === 'right' || (orientation === 'alternate' && index % 2 === 1);
          
          return `
            <div class="relative flex items-center ${isRight ? 'justify-end' : ''}"
                 style="animation-delay: ${(step.animationDelay || index * 100)}ms">
              <!-- Content -->
              <div class="w-5/12 ${isRight ? 'text-right pr-8' : 'pl-8'}">
                <div class="p-4 rounded-lg ${theme.step} ${animation?.enabled ? `animate-${animation.type}-in` : ''}">
                  <h3 class="text-lg font-semibold ${theme.text}">${step.title}</h3>
                  ${step.description ? `
                    <p class="text-sm ${theme.muted} mt-1">${step.description}</p>
                  ` : ''}
                  ${step.completedAt ? `
                    <p class="text-xs ${theme.muted} mt-2">${step.completedAt}</p>
                  ` : ''}
                </div>
              </div>
              
              <!-- Center dot -->
              <div class="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full ${
                status === 'completed' ? theme.completedStep :
                status === 'current' ? theme.activeStep :
                theme.upcomingStep
              } ${status === 'current' ? activeIndicatorStyles[stepStyle.activeIndicator || 'pulse'] : ''}"></div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

/**
 * Generate circular layout
 */
function generateCircularLayout(
  steps: ProgressStep[],
  currentIndex: number,
  stepStyle: any,
  theme: any,
  animation: any
): string {
  const radius = 150;
  const centerX = 200;
  const centerY = 200;
  const angleStep = (2 * Math.PI) / steps.length;
  
  return `
    <div class="relative mx-auto" style="width: 400px; height: 400px;">
      <!-- Circular path -->
      <svg class="absolute inset-0 w-full h-full">
        <circle cx="${centerX}" cy="${centerY}" r="${radius}" 
                fill="none" stroke="currentColor" stroke-width="2" 
                class="${theme.connector}" opacity="0.3"/>
      </svg>
      
      <!-- Steps -->
      ${steps.map((step, index) => {
        const angle = angleStep * index - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        const status = getStepStatus(step, index, currentIndex);
        
        const stepClasses = [
          stepVariantStyles[stepStyle.variant],
          shapeStyles[stepStyle.shape || 'circle'],
          sizeStyles[stepStyle.size || 'lg'],
          'flex items-center justify-center transition-all duration-300',
          status === 'completed' ? theme.completedStep : '',
          status === 'current' ? `${theme.activeStep} ${activeIndicatorStyles[stepStyle.activeIndicator || 'pulse']}` : '',
          status === 'upcoming' ? theme.upcomingStep : '',
          animation?.enabled ? `animate-${animation.type}-in` : ''
        ].filter(Boolean).join(' ');
        
        return `
          <div class="absolute ${stepClasses}"
               style="left: ${x}px; top: ${y}px; transform: translate(-50%, -50%); animation-delay: ${(step.animationDelay || index * 100)}ms"
               data-step-id="${step.id}"
               data-step-index="${index}"
               data-step-status="${status}">
            ${generateStepIcon(step, status, stepStyle)}
            
            <!-- Label -->
            <div class="absolute top-full mt-2 text-center whitespace-nowrap">
              <p class="text-xs font-medium ${theme.text}">${step.title}</p>
            </div>
          </div>
        `;
      }).join('')}
      
      <!-- Center content -->
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="text-center">
          <p class="text-3xl font-bold ${theme.text}">${Math.round((currentIndex / steps.length) * 100)}%</p>
          <p class="text-sm ${theme.muted}">Complete</p>
        </div>
      </div>
    </div>
  `;
}

/**
 * Generate roadmap layout
 */
function generateRoadmapLayout(
  steps: ProgressStep[],
  currentIndex: number,
  stepStyle: any,
  layout: any,
  theme: any,
  animation: any
): string {
  return `
    <div class="relative overflow-x-auto">
      <div class="flex gap-0 min-w-max">
        ${steps.map((step, index) => {
          const status = getStepStatus(step, index, currentIndex);
          const isCompleted = index <= currentIndex;
          
          return `
            <div class="relative flex-1 min-w-[200px]"
                 style="animation-delay: ${(step.animationDelay || index * 100)}ms">
              <!-- Connector -->
              ${index > 0 ? `
                <div class="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 ${
                  isCompleted ? theme.completedStep : theme.connector
                } -z-10"></div>
              ` : ''}
              
              <!-- Step card -->
              <div class="p-4 rounded-lg ${theme.step} border-2 ${
                status === 'current' ? 'border-primary' : 'border-transparent'
              } ${animation?.enabled ? `animate-${animation.type}-in` : ''}">
                <div class="flex items-center gap-3 mb-2">
                  <div class="${shapeStyles[stepStyle.shape || 'circle']} ${sizeStyles.sm} flex items-center justify-center ${
                    status === 'completed' ? theme.completedStep :
                    status === 'current' ? theme.activeStep :
                    theme.upcomingStep
                  }">
                    ${generateStepIcon(step, status, stepStyle)}
                  </div>
                  <h3 class="font-semibold ${theme.text}">${step.title}</h3>
                </div>
                ${step.description ? `
                  <p class="text-sm ${theme.muted}">${step.description}</p>
                ` : ''}
                ${step.duration ? `
                  <p class="text-xs ${theme.muted} mt-2">Duration: ${step.duration}</p>
                ` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

/**
 * Generate progress bar
 */
function generateProgressBar(
  progress: number,
  progressBar: any,
  theme: any
): string {
  if (!progressBar?.show) return '';
  
  const barStyle = progressBarStyles[progressBar.style || 'solid'];
  const radiusClasses = {
    none: '',
    sm: 'rounded',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full'
  };
  const radiusClass = radiusClasses[progressBar.radius || 'full'];
  
  return `
    <div class="w-full ${progressBar.position === 'top' ? 'mb-8' : 'mt-8'}">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm ${theme.muted}">Progress</span>
        ${progressBar.showPercentage ? `
          <span class="text-sm font-medium ${theme.text}">${progress}%</span>
        ` : ''}
      </div>
      <div class="w-full bg-gray-200 dark:bg-gray-700 ${radiusClass} overflow-hidden"
           style="height: ${progressBar.height || '8px'}">
        <div class="${barStyle} ${radiusClass} transition-all duration-500 ease-out"
             style="width: ${progress}%; height: 100%"></div>
      </div>
    </div>
  `;
}

/**
 * Generate navigation buttons
 */
function generateNavigation(
  currentIndex: number,
  totalSteps: number,
  navigation: any,
  theme: any
): string {
  if (!navigation?.enabled || !navigation?.showButtons) return '';
  
  const canGoPrevious = currentIndex > 0 && navigation.allowBackward;
  const canGoNext = currentIndex < totalSteps - 1;
  const isComplete = currentIndex === totalSteps - 1;
  
  return `
    <div class="flex items-center justify-between mt-8">
      <button class="px-4 py-2 rounded-lg font-medium transition-colors ${
        canGoPrevious 
          ? `${theme.text} hover:bg-gray-100 dark:hover:bg-gray-800` 
          : 'text-gray-400 cursor-not-allowed'
      }" ${!canGoPrevious ? 'disabled' : ''}
              data-nav-action="previous">
        ← Previous
      </button>
      
      ${navigation.allowSkip && canGoNext ? `
        <button class="px-4 py-2 text-sm ${theme.muted} hover:${theme.text} transition-colors"
                data-nav-action="skip">
          Skip
        </button>
      ` : ''}
      
      <button class="px-6 py-2 rounded-lg font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors ${
        !canGoNext && !isComplete ? 'opacity-50 cursor-not-allowed' : ''
      }" ${!canGoNext && !isComplete ? 'disabled' : ''}
              data-nav-action="${isComplete ? 'complete' : 'next'}">
        ${isComplete ? 'Complete' : 'Next →'}
      </button>
    </div>
  `;
}

/**
 * Generate HTML template for Animated Progress Tracker component
 */
export const progressTrackerTemplate = (props: ProgressTrackerProps): string => {
  const {
    title,
    subtitle,
    tagline,
    steps,
    currentStep = 0,
    layout = { type: 'horizontal' },
    stepStyle = { variant: 'solid' },
    animation = { enabled: true, type: 'fade', stagger: 100 },
    navigation = { enabled: false },
    progressBar = { show: false },
    theme = 'light',
    showSummary = false,
    summary,
    backgroundPattern = 'none',
    containerClassName = '',
    sectionId = 'progress',
    className = ''
  } = props;
  
  // Get current step index
  const currentIndex = typeof currentStep === 'string' 
    ? steps.findIndex(s => s.id === currentStep)
    : currentStep;
    
  // Calculate progress
  const progress = Math.round(((currentIndex + 1) / steps.length) * 100);
  
  // Get theme styles
  const themeStyle = themeVariants[theme] || themeVariants.light;
  
  // Build container classes
  const containerClasses = [
    themeStyle.container,
    'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24',
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Generate layout
  let layoutContent = '';
  switch (layout.type) {
    case 'vertical':
      layoutContent = generateVerticalLayout(steps, currentIndex, stepStyle, layout, themeStyle, animation);
      break;
    case 'timeline':
      layoutContent = generateTimelineLayout(steps, currentIndex, stepStyle, layout, themeStyle, animation);
      break;
    case 'circular':
      layoutContent = generateCircularLayout(steps, currentIndex, stepStyle, themeStyle, animation);
      break;
    case 'roadmap':
      layoutContent = generateRoadmapLayout(steps, currentIndex, stepStyle, layout, themeStyle, animation);
      break;
    default:
      layoutContent = generateHorizontalLayout(steps, currentIndex, stepStyle, layout, themeStyle, animation);
  }
  
  return `
    <!-- Animated Progress Tracker Section -->
    <section id="${sectionId}"
             class="${containerClasses}"
             data-nexite-component="progress-tracker"
             data-nexite-layout="${layout.type}"
             data-nexite-version="1.0.0"
             role="region"
             aria-label="Progress Tracker">
      
      <!-- Background Pattern -->
      ${backgroundPattern !== 'none' ? `
        <div class="absolute inset-0 -z-10" style="${backgroundPatterns[backgroundPattern] || ''}"></div>
      ` : ''}
      
      <!-- Header -->
      ${title || subtitle || tagline ? `
        <div class="text-center mb-12 lg:mb-16">
          ${tagline ? `
            <p class="text-sm font-medium ${themeStyle.accent || themeStyle.text} uppercase tracking-wide mb-2">
              ${tagline}
            </p>
          ` : ''}
          
          ${title ? `
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold ${themeStyle.text} mb-4">
              ${title}
            </h2>
          ` : ''}
          
          ${subtitle ? `
            <p class="text-lg sm:text-xl ${themeStyle.muted} max-w-3xl mx-auto">
              ${subtitle}
            </p>
          ` : ''}
        </div>
      ` : ''}
      
      <!-- Summary -->
      ${showSummary && summary ? `
        <div class="mb-8 p-6 rounded-lg ${themeStyle.step}">
          <div class="flex items-center justify-between">
            <div>
              ${summary.title ? `
                <h3 class="text-lg font-semibold ${themeStyle.text}">${summary.title}</h3>
              ` : ''}
              ${summary.description ? `
                <p class="text-sm ${themeStyle.muted} mt-1">${summary.description}</p>
              ` : ''}
            </div>
            <div class="text-right">
              ${summary.showProgress ? `
                <p class="text-2xl font-bold ${themeStyle.text}">${progress}%</p>
              ` : ''}
              ${summary.showCompletedSteps ? `
                <p class="text-sm ${themeStyle.muted}">${currentIndex + 1} of ${steps.length} steps</p>
              ` : ''}
            </div>
          </div>
        </div>
      ` : ''}
      
      <!-- Progress Bar (top) -->
      ${progressBar?.position === 'top' ? generateProgressBar(progress, progressBar, themeStyle) : ''}
      
      <!-- Progress Tracker Layout -->
      <div class="relative">
        ${layoutContent}
      </div>
      
      <!-- Progress Bar (bottom) -->
      ${progressBar?.position !== 'top' ? generateProgressBar(progress, progressBar, themeStyle) : ''}
      
      <!-- Navigation -->
      ${generateNavigation(currentIndex, steps.length, navigation, themeStyle)}
    </section>
    
    <!-- Styles and Animations -->
    <style>
      @keyframes fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes slide-in {
        from { opacity: 0; transform: translateX(-20px); }
        to { opacity: 1; transform: translateX(0); }
      }
      
      @keyframes scale-in {
        from { opacity: 0; transform: scale(0.8); }
        to { opacity: 1; transform: scale(1); }
      }
      
      @keyframes bounce-in {
        0% { opacity: 0; transform: scale(0.3); }
        50% { transform: scale(1.05); }
        70% { transform: scale(0.9); }
        100% { opacity: 1; transform: scale(1); }
      }
      
      @keyframes pulse-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes wave-in {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      .animate-fade-in { animation: fade-in 0.5s ease-out forwards; opacity: 0; }
      .animate-slide-in { animation: slide-in 0.5s ease-out forwards; opacity: 0; }
      .animate-scale-in { animation: scale-in 0.5s ease-out forwards; opacity: 0; }
      .animate-bounce-in { animation: bounce-in 0.8s ease-out forwards; opacity: 0; }
      .animate-pulse-in { animation: pulse-in 0.5s ease-out forwards; opacity: 0; }
      .animate-wave-in { animation: wave-in 0.6s ease-out forwards; opacity: 0; }
      
      /* Hexagon shape */
      .clip-path-\\[polygon\\(30\\%_0\\%\\,70\\%_0\\%\\,100\\%_30\\%\\,100\\%_70\\%\\,70\\%_100\\%\\,30\\%_100\\%\\,0\\%_70\\%\\,0\\%_30\\%\\)\\] {
        clip-path: polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%);
      }
      
      /* Responsive adjustments */
      @media (max-width: 640px) {
        [data-nexite-layout="horizontal"] .flex {
          flex-direction: column;
        }
        
        [data-nexite-layout="timeline"] .w-5\\/12 {
          width: 100%;
        }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        [data-step-status] {
          border: 2px solid currentColor;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        .animate-fade-in,
        .animate-slide-in,
        .animate-scale-in,
        .animate-bounce-in,
        .animate-pulse-in,
        .animate-wave-in,
        .animate-pulse {
          animation: none !important;
        }
      }
    </style>
    
    <!-- Interactive Scripts -->
    <script>
      (function() {
        // Step click handlers
        const clickableSteps = document.querySelectorAll('[data-step-id][role="button"]');
        clickableSteps.forEach(step => {
          step.addEventListener('click', (e) => {
            const stepId = e.currentTarget.dataset.stepId;
            const stepIndex = e.currentTarget.dataset.stepIndex;
            console.log('Step clicked:', stepId, stepIndex);
          });
          
          step.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              step.click();
            }
          });
        });
        
        // Navigation handlers
        const navButtons = document.querySelectorAll('[data-nav-action]');
        navButtons.forEach(btn => {
          btn.addEventListener('click', (e) => {
            const action = e.currentTarget.dataset.navAction;
            console.log('Navigation action:', action);
            
            // Handle navigation
            switch(action) {
              case 'next':
                // Go to next step
                break;
              case 'previous':
                // Go to previous step
                break;
              case 'skip':
                // Skip current step
                break;
              case 'complete':
                // Complete process
                break;
            }
          });
        });
        
        // Keyboard navigation
        ${navigation?.keyboardNavigation ? `
          document.addEventListener('keydown', (e) => {
            switch(e.key) {
              case 'ArrowRight':
                document.querySelector('[data-nav-action="next"]')?.click();
                break;
              case 'ArrowLeft':
                document.querySelector('[data-nav-action="previous"]')?.click();
                break;
            }
          });
        ` : ''}
        
        // Auto-advance
        ${animation?.autoAdvance ? `
          let autoAdvanceTimer;
          
          function startAutoAdvance() {
            autoAdvanceTimer = setInterval(() => {
              const nextBtn = document.querySelector('[data-nav-action="next"]:not([disabled])');
              if (nextBtn) {
                nextBtn.click();
              } else {
                clearInterval(autoAdvanceTimer);
              }
            }, ${animation.autoAdvanceInterval || 5000});
          }
          
          // Start auto-advance
          startAutoAdvance();
          
          // Pause on hover
          const tracker = document.querySelector('[data-nexite-component="progress-tracker"]');
          tracker?.addEventListener('mouseenter', () => clearInterval(autoAdvanceTimer));
          tracker?.addEventListener('mouseleave', () => startAutoAdvance());
        ` : ''}
      })();
    </script>
  `.trim();
};