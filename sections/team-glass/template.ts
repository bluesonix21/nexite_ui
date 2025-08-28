/**
 * @fileoverview Glassmorphism Team Cards component HTML template generator
 */

import { TeamGlassProps, TeamMember } from './types';
import { 
  glassPresets,
  glassIntensityStyles,
  borderStyles,
  shadowStyles,
  hoverEffects,
  layoutConfigs,
  themeVariants,
  socialIcons,
  statusStyles,
  backgroundPatterns,
  animations 
} from './variants';

/**
 * Generate social media links HTML
 */
function generateSocialLinks(social: TeamMember['social']): string {
  if (!social || social.length === 0) return '';
  
  return `
    <div class="flex gap-3 mt-4">
      ${social.map(link => {
        const icon = socialIcons[link.platform] || socialIcons.website;
        const hoverColor = link.hoverColor || 'hover:text-primary';
        
        return `
          <a href="${link.url}" 
             target="_blank" 
             rel="noopener noreferrer"
             class="text-muted-foreground ${hoverColor} transition-colors"
             title="${link.platform}">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              ${icon}
            </svg>
          </a>
        `;
      }).join('')}
    </div>
  `;
}

/**
 * Generate skills badges HTML
 */
function generateSkills(skills: TeamMember['skills']): string {
  if (!skills || skills.length === 0) return '';
  
  return `
    <div class="flex flex-wrap gap-2 mt-4">
      ${skills.map(skill => {
        if (skill.badge) {
          return `
            <span class="px-2 py-1 text-xs rounded-full bg-white/20 backdrop-blur-sm text-white"
                  ${skill.color ? `style="background-color: ${skill.color}20; color: ${skill.color}"` : ''}>
              ${skill.name}
            </span>
          `;
        } else if (skill.level !== undefined) {
          return `
            <div class="w-full">
              <div class="flex justify-between text-xs mb-1">
                <span>${skill.name}</span>
                <span>${skill.level}%</span>
              </div>
              <div class="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                <div class="h-full bg-primary transition-all duration-500"
                     style="width: ${skill.level}%; ${skill.color ? `background-color: ${skill.color}` : ''}">
                </div>
              </div>
            </div>
          `;
        }
        return '';
      }).join('')}
    </div>
  `;
}

/**
 * Generate status indicator HTML
 */
function generateStatusIndicator(status: TeamMember['status']): string {
  if (!status) return '';
  
  const statusClass = statusStyles[status] || statusStyles.offline;
  
  return `
    <div class="absolute top-4 right-4 w-3 h-3 rounded-full ${statusClass}"></div>
  `;
}

/**
 * Generate team member card HTML
 */
function generateTeamCard(
  member: TeamMember,
  index: number,
  cardStyle: any,
  showOptions: any,
  animation: any,
  layout: string
): string {
  const {
    name,
    role,
    department,
    image,
    hoverImage,
    bio,
    email,
    phone,
    location,
    social,
    skills,
    status,
    featured,
    accentColor,
    gradient,
    className = '',
    available,
    experience,
    achievements,
    quote,
    animationDelay = index * 100
  } = member;
  
  // Glass intensity
  const glassClass = glassIntensityStyles[cardStyle.glassIntensity || 'medium'];
  
  // Border style
  const borderClass = borderStyles[cardStyle.borderStyle || 'gradient'];
  
  // Shadow style
  const shadowClass = shadowStyles[cardStyle.shadowStyle || 'soft'];
  
  // Hover effect
  const hoverClass = hoverEffects[cardStyle.hoverEffect || 'tilt'];
  
  // Radius classes
  const radiusClasses = {
    none: '',
    sm: 'rounded',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    full: 'rounded-3xl'
  };
  const radiusClass = radiusClasses[cardStyle.radius || 'xl'];
  
  // Animation class
  const animationClass = animation?.enabled ? `animate-${animation.type || 'fade'}-in` : '';
  
  // Build card classes
  const cardClasses = [
    glassClass,
    borderClass,
    shadowClass,
    hoverClass,
    radiusClass,
    animationClass,
    'relative overflow-hidden p-6',
    featured ? 'ring-2 ring-primary scale-105' : '',
    className
  ].filter(Boolean).join(' ');
  
  // Gradient background
  const gradientStyle = gradient ? 
    `background: linear-gradient(135deg, ${gradient[0]}30, ${gradient[1]}30);` : '';
  
  // Card flip structure for flip effect
  const isFlipCard = cardStyle.hoverEffect === 'flip';
  
  const cardContent = `
    <!-- Front Side -->
    <div class="${isFlipCard ? 'card-front' : ''}">
      <!-- Status Indicator -->
      ${showOptions.showStatus ? generateStatusIndicator(status) : ''}
      
      <!-- Available Badge -->
      ${available ? `
        <div class="absolute top-4 left-4 px-2 py-1 bg-green-500/20 backdrop-blur-sm rounded-full">
          <span class="text-xs text-green-400">Available</span>
        </div>
      ` : ''}
      
      <!-- Profile Image -->
      <div class="relative w-32 h-32 mx-auto mb-4">
        <img src="${image}" 
             alt="${name}" 
             class="w-full h-full rounded-full object-cover border-4 border-white/20"
             ${hoverImage ? `onmouseover="this.src='${hoverImage}'" onmouseout="this.src='${image}'"` : ''}
             loading="lazy" />
        ${featured ? `
          <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
        ` : ''}
      </div>
      
      <!-- Name & Role -->
      <div class="text-center">
        ${showOptions.showNames ? `
          <h3 class="text-xl font-bold mb-1" ${accentColor ? `style="color: ${accentColor}"` : ''}>
            ${name}
          </h3>
        ` : ''}
        
        ${showOptions.showRoles ? `
          <p class="text-sm font-medium text-muted-foreground mb-1">
            ${role}
          </p>
        ` : ''}
        
        ${showOptions.showDepartments && department ? `
          <p class="text-xs text-muted-foreground/70">
            ${department}
          </p>
        ` : ''}
        
        ${experience ? `
          <p class="text-xs text-muted-foreground/70 mt-1">
            ${experience} experience
          </p>
        ` : ''}
      </div>
      
      <!-- Bio -->
      ${showOptions.showBios && bio ? `
        <p class="text-sm text-muted-foreground mt-4 text-center line-clamp-3">
          ${bio}
        </p>
      ` : ''}
      
      <!-- Quote -->
      ${quote ? `
        <blockquote class="text-sm italic text-muted-foreground mt-4 text-center">
          "${quote}"
        </blockquote>
      ` : ''}
      
      <!-- Skills -->
      ${showOptions.showSkills ? generateSkills(skills) : ''}
      
      <!-- Social Links -->
      ${showOptions.showSocial ? `
        <div class="mt-4 pt-4 border-t border-white/10">
          ${generateSocialLinks(social)}
        </div>
      ` : ''}
      
      <!-- Contact Info -->
      ${showOptions.showContact && (email || phone || location) ? `
        <div class="mt-4 pt-4 border-t border-white/10 space-y-2">
          ${email ? `
            <a href="mailto:${email}" class="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              ${email}
            </a>
          ` : ''}
          ${phone ? `
            <a href="tel:${phone}" class="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              ${phone}
            </a>
          ` : ''}
          ${location ? `
            <div class="flex items-center gap-2 text-xs text-muted-foreground">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              ${location}
            </div>
          ` : ''}
        </div>
      ` : ''}
    </div>
    
    <!-- Back Side (for flip effect) -->
    ${isFlipCard ? `
      <div class="card-back ${glassClass} ${borderClass} ${radiusClass} p-6">
        <h3 class="text-xl font-bold mb-4">${name}</h3>
        ${achievements && achievements.length > 0 ? `
          <div class="space-y-2">
            <h4 class="text-sm font-semibold">Achievements</h4>
            <ul class="list-disc list-inside text-sm text-muted-foreground space-y-1">
              ${achievements.map(achievement => `<li>${achievement}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${bio ? `
          <div class="mt-4">
            <h4 class="text-sm font-semibold mb-2">About</h4>
            <p class="text-sm text-muted-foreground">${bio}</p>
          </div>
        ` : ''}
      </div>
    ` : ''}
  `;
  
  return `
    <div class="${isFlipCard ? 'card-flip' : ''} ${cardClasses}"
         style="${gradientStyle} animation-delay: ${animationDelay}ms"
         data-member-id="${member.id}"
         data-department="${department || ''}"
         ${featured ? 'data-featured="true"' : ''}>
      ${cardContent}
    </div>
  `;
}

/**
 * Generate layout-specific positioning
 */
function getLayoutPosition(layout: string, index: number): string {
  switch (layout) {
    case 'stacked':
      const stackPattern = layoutConfigs.stacked.pattern;
      return stackPattern[index % stackPattern.length];
      
    case 'floating':
      const floatPositions = layoutConfigs.floating.positions;
      return floatPositions[index % floatPositions.length];
      
    case 'circular':
      const angle = (index * 360) / 8; // Assuming max 8 members in circle
      const radius = layoutConfigs.circular.radius;
      const x = Math.cos(angle * Math.PI / 180) * radius;
      const y = Math.sin(angle * Math.PI / 180) * radius;
      return `left: 50%; top: 50%; transform: translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
      
    default:
      return '';
  }
}

/**
 * Generate filter controls HTML
 */
function generateFilters(enableFilter: boolean, departments: string[], enableSearch: boolean): string {
  if (!enableFilter && !enableSearch) return '';
  
  return `
    <div class="mb-8 flex flex-wrap items-center gap-4">
      ${enableSearch ? `
        <div class="relative flex-1 max-w-xs">
          <input type="text" 
                 placeholder="Search team members..." 
                 class="w-full px-4 py-2 pl-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-white placeholder-white/50"
                 data-search-input />
          <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>
      ` : ''}
      
      ${enableFilter && departments && departments.length > 0 ? `
        <div class="flex gap-2">
          <button class="px-4 py-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white/30 transition-colors" 
                  data-filter="all">
            All Teams
          </button>
          ${departments.map(dept => `
            <button class="px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg text-white hover:bg-white/20 transition-colors" 
                    data-filter="${dept}">
              ${dept}
            </button>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generate background effect
 */
function generateBackground(background: any): string {
  if (!background || background.type === 'none') return '';
  
  const { type, value, colors, opacity = 1, animated, blur } = background;
  
  let bgStyle = '';
  let bgClass = blur ? 'backdrop-blur-md' : '';
  
  switch (type) {
    case 'gradient':
      bgStyle = backgroundPatterns.gradient;
      if (colors) {
        bgStyle = bgStyle.replace('#667eea', colors[0]).replace('#764ba2', colors[1]);
      }
      break;
      
    case 'mesh':
      bgStyle = backgroundPatterns.mesh;
      break;
      
    case 'aurora':
      bgStyle = backgroundPatterns.aurora;
      bgClass += ' animate-gradient';
      break;
      
    case 'particles':
      bgStyle = backgroundPatterns.particles;
      break;
      
    case 'video':
      return `
        <video autoplay muted loop playsinline class="absolute inset-0 w-full h-full object-cover -z-10">
          <source src="${value}" type="video/mp4">
        </video>
      `;
      
    case 'image':
      return `
        <div class="absolute inset-0 -z-10">
          <img src="${value}" alt="" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-black/50"></div>
        </div>
      `;
  }
  
  return `
    <div class="absolute inset-0 -z-10 ${bgClass}" 
         style="${bgStyle} opacity: ${opacity}">
    </div>
  `;
}

/**
 * Generate HTML template for Glassmorphism Team Cards component
 */
export const teamGlassTemplate = (props: TeamGlassProps): string => {
  const {
    title,
    subtitle,
    tagline,
    members,
    layout = { type: 'grid' },
    cardStyle = glassPresets.medium.config,
    animation = { enabled: true, type: 'fade', stagger: 100 },
    background = { type: 'gradient' },
    theme = 'dark',
    showNames = true,
    showRoles = true,
    showDepartments = false,
    showBios = true,
    showSocial = true,
    showSkills = true,
    showContact = false,
    showStatus = false,
    enableQuickView = false,
    enableFilter = false,
    filterDepartments = [],
    enableSearch = false,
    maxVisible,
    showLoadMore = true,
    containerClassName = '',
    cardClassName = '',
    sectionId = 'team',
    interactive = true,
    cursorStyle = 'pointer',
    className = ''
  } = props;
  
  // Get theme styles
  const themeStyle = themeVariants[theme] || themeVariants.dark;
  const layoutConfig = layoutConfigs[layout.type] || layoutConfigs.grid;
  
  // Display members
  const displayMembers = maxVisible ? members.slice(0, maxVisible) : members;
  
  // Build container classes
  // Note: `containerClasses` is used to assemble a list of CSS classes for the component's outermost wrapper,
  // whereas `containerClassName` is a prop for providing a custom CSS class to the container.
  // This is not an issue, but it is important to clarify in the documentation.
  const containerClasses = [
    themeStyle.container,
    'relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24 min-h-screen',
    containerClassName,
    className
  ].filter(Boolean).join(' ');
  
  // Build grid classes
  let gridClasses = layoutConfig.container;
  if (layout.type === 'grid') {
    gridClasses += ` ${layoutConfig.columns.mobile} ${layoutConfig.columns.tablet} ${layoutConfig.columns.desktop}`;
  }
  
  // Show options
  const showOptions = {
    showNames,
    showRoles,
    showDepartments,
    showBios,
    showSocial,
    showSkills,
    showContact,
    showStatus
  };
  
  return `
    <!-- Glassmorphism Team Cards Section -->
    <section id="${sectionId}"
             class="${containerClasses}"
             data-nexite-component="team-glass"
             data-nexite-layout="${layout.type}"
             data-nexite-version="1.0.0"
             style="cursor: ${cursorStyle}"
             role="region"
             aria-label="Team Members">
      
      <!-- Background Effect -->
      ${generateBackground(background)}
      
      <!-- Header -->
      ${title || subtitle || tagline ? `
        <div class="text-center mb-12 lg:mb-16 relative z-10">
          ${tagline ? `
            <p class="text-sm font-medium ${themeStyle.accent} uppercase tracking-wide mb-2">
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
      
      <!-- Filters -->
      ${generateFilters(enableFilter, filterDepartments, enableSearch)}
      
      <!-- Team Grid/Container -->
      <div class="${gridClasses} relative z-10" data-team-container>
        ${displayMembers.map((member, index) => {
          const positionStyle = getLayoutPosition(layout.type, index);
          const cardHtml = generateTeamCard(member, index, cardStyle, showOptions, animation, layout.type);
          
          if (layout.type === 'carousel') {
            return `<div class="${layoutConfig.item}">${cardHtml}</div>`;
          } else if (positionStyle) {
            return `<div class="${layoutConfig.item}" style="${positionStyle}">${cardHtml}</div>`;
          } else {
            return cardHtml;
          }
        }).join('')}
      </div>
      
      <!-- Load More -->
      ${showLoadMore && maxVisible && members.length > maxVisible ? `
        <div class="text-center mt-12 relative z-10">
          <button class="px-6 py-3 bg-white/20 backdrop-blur-md text-white rounded-lg hover:bg-white/30 transition-colors"
                  data-load-more>
            View All Team Members
          </button>
        </div>
      ` : ''}
      
      <!-- Quick View Modal -->
      ${enableQuickView ? `
        <div class="fixed inset-0 z-50 hidden" data-quick-view>
          <div class="absolute inset-0 bg-black/80 backdrop-blur-md" data-quick-view-backdrop></div>
          <div class="absolute inset-0 flex items-center justify-center p-4">
            <div class="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" data-quick-view-content>
              <!-- Dynamic content will be inserted here -->
            </div>
          </div>
        </div>
      ` : ''}
    </section>
    
    <!-- Styles and Animations -->
    <style>
      ${animations}
      
      /* Gradient animation for aurora background */
      @keyframes gradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      
      .animate-gradient {
        animation: gradient 15s ease infinite;
      }
      
      /* Honeycomb grid */
      .honeycomb-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        grid-auto-rows: calc(200px * 0.866);
        grid-gap: 30px;
        padding-bottom: calc(200px * 0.288);
      }
      
      .honeycomb-grid > *:nth-child(even) {
        transform: translateY(calc(200px * 0.433));
      }
      
      /* Circular layout positioning */
      ${layout.type === 'circular' && animation?.autoRotate ? `
        @keyframes rotate-circle {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        [data-team-container] {
          animation: rotate-circle ${animation.rotationSpeed || 30}s linear infinite;
        }
        
        [data-member-id] {
          animation: rotate-circle ${animation.rotationSpeed || 30}s linear infinite reverse;
        }
      ` : ''}
      
      /* Parallax effect */
      ${animation?.parallax ? `
        [data-member-id] {
          transform: translateY(var(--parallax-offset, 0));
          transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
        }
      ` : ''}
      
      /* 3D transforms */
      ${animation?.enable3D ? `
        [data-team-container] {
          perspective: 1000px;
          transform-style: preserve-3d;
        }
        
        [data-member-id] {
          transform-style: preserve-3d;
          transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
        }
        
        [data-member-id]:hover {
          transform: translateZ(50px);
        }
      ` : ''}
      
      /* Responsive adjustments */
      @media (max-width: 640px) {
        .honeycomb-grid {
          grid-template-columns: repeat(2, 1fr);
        }
        
        [data-nexite-layout="floating"] [data-member-id] {
          position: relative !important;
          top: auto !important;
          left: auto !important;
          transform: none !important;
        }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        [data-member-id] {
          backdrop-filter: none;
          background: hsl(var(--card)) !important;
          border: 2px solid hsl(var(--border)) !important;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        [data-member-id],
        .animate-float,
        .animate-morph,
        .animate-glow-pulse,
        .animate-fade-in,
        .animate-slide-in,
        .animate-scale-in,
        .animate-rotate-in {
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
        const memberCards = document.querySelectorAll('[data-member-id]');
        
        filterBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            
            filterBtns.forEach(b => {
              b.classList.remove('bg-white/20');
              b.classList.add('bg-white/10');
            });
            btn.classList.remove('bg-white/10');
            btn.classList.add('bg-white/20');
            
            memberCards.forEach(card => {
              if (filter === 'all' || card.dataset.department === filter) {
                card.style.display = '';
              } else {
                card.style.display = 'none';
              }
            });
          });
        });
        
        // Search functionality
        const searchInput = document.querySelector('[data-search-input]');
        searchInput?.addEventListener('input', (e) => {
          const query = e.target.value.toLowerCase();
          memberCards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(query) ? '' : 'none';
          });
        });
        
        // Quick view modal
        ${enableQuickView ? `
          const quickView = document.querySelector('[data-quick-view]');
          const quickViewBackdrop = document.querySelector('[data-quick-view-backdrop]');
          const quickViewContent = document.querySelector('[data-quick-view-content]');
          
          memberCards.forEach(card => {
            card.addEventListener('click', () => {
              // Implementation would show member details in modal
              quickView?.classList.remove('hidden');
            });
          });
          
          quickViewBackdrop?.addEventListener('click', () => {
            quickView?.classList.add('hidden');
          });
        ` : ''}
        
        // Parallax effect
        ${animation?.parallax ? `
          window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            memberCards.forEach((card, index) => {
              const speed = 0.5 + (index * 0.1);
              card.style.setProperty('--parallax-offset', \`\${scrollY * speed * 0.1}px\`);
            });
          });
        ` : ''}
        
        // Load more functionality
        const loadMoreBtn = document.querySelector('[data-load-more]');
        loadMoreBtn?.addEventListener('click', () => {
          // Implementation would load more team members
          console.log('Load more team members');
        });
      })();
    </script>
  `.trim();
};