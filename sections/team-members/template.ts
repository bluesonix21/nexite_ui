/**
 * @fileoverview Team Members Grid template generator
 * Creates team member cards and profiles display
 */

import { TeamMembersProps, TeamMember } from './types';
import { 
  layoutVariants, 
  styleVariants,
  hoverEffectStyles,
  avatarStyleClasses,
  avatarSizeClasses,
  statusColors,
  socialIcons,
  spacingClasses,
  paddingPresets,
  maxWidthClasses,
  cardShadowClasses
} from './variants';

/**
 * Generates social links
 */
function generateSocialLinks(member: TeamMember, style: any): string {
  if (!member.social || member.social.length === 0) return '';
  
  return `
    <div class="${style.social}">
      ${member.social.map(link => `
        <a href="${link.url}" 
          class="${style.socialIcon}"
          aria-label="${link.label || link.platform}"
          target="_blank" rel="noopener noreferrer"
          data-social="${link.platform}">
          ${link.icon || socialIcons[link.platform] || socialIcons.website}
        </a>
      `).join('')}
    </div>
  `;
}

/**
 * Generates skills badges
 */
function generateSkills(skills: string[]): string {
  if (!skills || skills.length === 0) return '';
  
  return `
    <div class="flex flex-wrap gap-2 mt-3">
      ${skills.map(skill => `
        <span class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full">
          ${skill}
        </span>
      `).join('')}
    </div>
  `;
}

/**
 * Generates achievements
 */
function generateAchievements(member: TeamMember): string {
  if (!member.achievements || member.achievements.length === 0) return '';
  
  return `
    <div class="flex gap-2 mt-3">
      ${member.achievements.map(achievement => `
        <span class="text-2xl" title="${achievement.label}">
          ${achievement.icon}
        </span>
      `).join('')}
    </div>
  `;
}

/**
 * Generates contact info
 */
function generateContactInfo(member: TeamMember, props: TeamMembersProps): string {
  const items = [];
  
  if (props.showEmail && member.email) {
    items.push(`
      <a href="mailto:${member.email}" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
        ${member.email}
      </a>
    `);
  }
  
  if (props.showPhone && member.phone) {
    items.push(`
      <a href="tel:${member.phone}" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
        ${member.phone}
      </a>
    `);
  }
  
  if (props.showLocation && member.location) {
    items.push(`
      <span class="text-sm text-gray-600 dark:text-gray-400">
        📍 ${member.location}
      </span>
    `);
  }
  
  return items.length > 0 ? `
    <div class="flex flex-col gap-1 mt-3">
      ${items.join('')}
    </div>
  ` : '';
}

/**
 * Generates member card
 */
function generateMemberCard(member: TeamMember, props: TeamMembersProps, index: number): string {
  const layout = props.layout || 'cards';
  const style = props.style || 'modern';
  const hoverEffect = props.hoverEffect || 'none';
  const avatarStyle = props.avatarStyle || 'circle';
  const avatarSize = props.avatarSize || 'lg';
  const textAlign = props.textAlign || (layout === 'minimal' || layout === 'circular' ? 'center' : 'left');
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const hoverConfig = hoverEffectStyles[hoverEffect];
  const avatarClass = avatarStyleClasses[avatarStyle];
  const avatarSizeClass = avatarSizeClasses[avatarSize];
  const shadowClass = cardShadowClasses[props.cardShadow || 'md'];
  
  const statusClass = member.status ? statusColors[member.status] : '';
  
  const cardBackground = props.cardBackground ? {
    'color': `background-color: ${props.cardBackground.value}`,
    'gradient': `background: ${props.cardBackground.value}`,
    'image': `background-image: url('${props.cardBackground.value}'); background-size: cover;`
  }[props.cardBackground.type] : '';
  
  return `
    <div class="${layoutConfig.item} ${styleConfig.card} ${shadowClass} ${hoverConfig.card} ${member.className || ''} group"
      data-member="${member.id}"
      data-department="${member.department || ''}"
      data-index="${index}"
      style="${cardBackground}">
      
      ${layout === 'detailed' ? `
        <div class="${layoutConfig.imageWrapper}">
          ${member.avatar ? `
            <img src="${member.avatar}" alt="${member.name}" 
              class="${styleConfig.image} ${hoverConfig.image}"
              ${props.lazyLoad ? 'loading="lazy"' : ''}>
          ` : `
            <div class="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
              <span class="text-4xl font-bold text-white">
                ${member.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </span>
            </div>
          `}
          ${member.badge ? `
            <div class="absolute top-4 left-4">
              <span class="${styleConfig.badge}" ${member.badge.color ? `style="background-color: ${member.badge.color}"` : ''}>
                ${member.badge.text}
              </span>
            </div>
          ` : ''}
          ${props.showStatus && member.status ? `
            <span class="${styleConfig.status} ${statusClass}"></span>
          ` : ''}
        </div>
      ` : ''}
      
      <div class="${layout === 'list' ? 'flex items-center gap-6' : ''}">
        ${layout !== 'detailed' ? `
          <div class="${layoutConfig.imageWrapper} ${layout === 'circular' ? avatarSizeClass : ''} relative">
            ${member.avatar ? `
              <img src="${member.name}" alt="${member.name}" 
                class="${layout === 'circular' || layout === 'minimal' ? `${avatarSizeClass} ${avatarClass}` : 'w-full'} ${styleConfig.image} ${hoverConfig.image} object-cover"
                ${props.lazyLoad ? 'loading="lazy"' : ''}>
            ` : `
              <div class="${layout === 'circular' || layout === 'minimal' ? `${avatarSizeClass} ${avatarClass}` : 'w-full h-48'} bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                <span class="text-2xl font-bold text-white">
                  ${member.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </span>
              </div>
            `}
            ${props.showStatus && member.status ? `
              <span class="${styleConfig.status} ${statusClass}"></span>
            ` : ''}
          </div>
        ` : ''}
        
        <div class="${layoutConfig.contentWrapper} ${textAlign === 'center' ? 'text-center' : textAlign === 'right' ? 'text-right' : ''}">
          <h3 class="${layoutConfig.nameSize} ${styleConfig.name}">
            ${member.name}
          </h3>
          
          ${props.showRole !== false && member.role ? `
            <p class="${layoutConfig.roleSize} ${styleConfig.role} mt-1">
              ${member.role}
            </p>
          ` : ''}
          
          ${props.showDepartment && member.department ? `
            <p class="text-xs text-gray-500 dark:text-gray-500 mt-1">
              ${member.department}
            </p>
          ` : ''}
          
          ${member.badge && layout !== 'detailed' ? `
            <div class="mt-2">
              <span class="${styleConfig.badge}" ${member.badge.color ? `style="background-color: ${member.badge.color}"` : ''}>
                ${member.badge.text}
              </span>
            </div>
          ` : ''}
          
          ${props.showBio !== false && member.bio ? `
            <p class="${layoutConfig.bioSize} ${styleConfig.bio}">
              ${member.bio}
            </p>
          ` : ''}
          
          ${generateContactInfo(member, props)}
          
          ${props.showSkills && member.skills ? generateSkills(member.skills) : ''}
          
          ${props.showAchievements && member.achievements ? generateAchievements(member) : ''}
          
          ${props.showSocial !== false ? generateSocialLinks(member, styleConfig) : ''}
        </div>
      </div>
      
      ${hoverEffect === 'flip' ? `
        <div class="${hoverConfig.overlay} bg-blue-600 text-white p-6 flex flex-col justify-center">
          <h3 class="text-xl font-bold mb-2">${member.name}</h3>
          <p class="mb-4">${member.bio || member.role}</p>
          ${generateSocialLinks(member, { social: 'flex gap-3', socialIcon: 'text-white/80 hover:text-white' })}
        </div>
      ` : hoverEffect === 'slide' ? `
        <div class="${hoverConfig.overlay} bg-gradient-to-t from-black/80 to-transparent text-white p-4">
          <p class="text-sm">${member.bio || 'Team member'}</p>
          ${generateSocialLinks(member, { social: 'flex gap-3 mt-3', socialIcon: 'text-white/80 hover:text-white' })}
        </div>
      ` : hoverEffect === 'fade' ? `
        <div class="${hoverConfig.overlay} flex items-center justify-center">
          ${generateSocialLinks(member, { social: 'flex gap-4', socialIcon: 'text-white hover:text-blue-400 text-xl' })}
        </div>
      ` : ''}
    </div>
  `;
}

/**
 * Generates filter buttons
 */
function generateFilters(props: TeamMembersProps): string {
  if (!props.filterable || !props.filterCategories) return '';
  
  return `
    <div class="flex flex-wrap gap-2 mb-8 justify-center">
      <button class="px-4 py-2 bg-blue-600 text-white rounded-lg transition-colors"
        data-filter="all">
        All
      </button>
      ${props.filterCategories.map(category => `
        <button class="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          data-filter="${category}">
          ${category}
        </button>
      `).join('')}
    </div>
  `;
}

/**
 * Generates search bar
 */
function generateSearch(props: TeamMembersProps): string {
  if (!props.searchable) return '';
  
  return `
    <div class="max-w-md mx-auto mb-8">
      <div class="relative">
        <input type="text" 
          class="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
          placeholder="${props.searchPlaceholder || 'Search team members...'}"
          data-team-search>
        <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" 
          fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
      </div>
    </div>
  `;
}

/**
 * Generates JavaScript for interactions
 */
function generateScript(props: TeamMembersProps): string {
  return `
    <script>
      (function() {
        const container = document.querySelector('[data-team-container]');
        const members = container.querySelectorAll('[data-member]');
        
        ${props.filterable ? `
          // Filtering
          const filterButtons = container.querySelectorAll('[data-filter]');
          
          filterButtons.forEach(button => {
            button.addEventListener('click', () => {
              const filter = button.dataset.filter;
              
              // Update button states
              filterButtons.forEach(btn => {
                btn.classList.remove('bg-blue-600', 'text-white');
                btn.classList.add('bg-gray-200', 'dark:bg-gray-700');
              });
              button.classList.remove('bg-gray-200', 'dark:bg-gray-700');
              button.classList.add('bg-blue-600', 'text-white');
              
              // Filter members
              members.forEach(member => {
                if (filter === 'all' || member.dataset.department === filter) {
                  member.style.display = '';
                } else {
                  member.style.display = 'none';
                }
              });
              
              ${props.onFilterChange ? `
                if (window.${props.onFilterChange}) {
                  window.${props.onFilterChange}(filter);
                }
              ` : ''}
            });
          });
        ` : ''}
        
        ${props.searchable ? `
          // Search
          const searchInput = container.querySelector('[data-team-search]');
          
          searchInput?.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            
            members.forEach(member => {
              const name = member.querySelector('h3')?.textContent.toLowerCase() || '';
              const role = member.querySelector('p')?.textContent.toLowerCase() || '';
              
              if (name.includes(query) || role.includes(query)) {
                member.style.display = '';
              } else {
                member.style.display = 'none';
              }
            });
            
            ${props.onSearch ? `
              if (window.${props.onSearch}) {
                window.${props.onSearch}(query);
              }
            ` : ''}
          });
        ` : ''}
        
        // Member click
        members.forEach(member => {
          member.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') return;
            
            const memberId = member.dataset.member;
            
            ${props.enableModal ? `
              // Open modal with member details
              // Modal implementation here
            ` : ''}
            
            ${props.onMemberClick ? `
              if (window.${props.onMemberClick}) {
                window.${props.onMemberClick}(memberId);
              }
            ` : ''}
          });
        });
        
        // Social link clicks
        container.querySelectorAll('[data-social]').forEach(link => {
          link.addEventListener('click', (e) => {
            const platform = link.dataset.social;
            
            ${props.onSocialClick ? `
              if (window.${props.onSocialClick}) {
                e.preventDefault();
                window.${props.onSocialClick}(platform, link.href);
              }
            ` : ''}
          });
        });
        
        ${props.staggerAnimation ? `
          // Stagger animation on load
          members.forEach((member, index) => {
            member.style.opacity = '0';
            member.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
              member.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
              member.style.opacity = '1';
              member.style.transform = 'translateY(0)';
            }, index * 100);
          });
        ` : ''}
      })();
    </script>
  `;
}

/**
 * Main template generator
 */
export function teamMembersTemplate(props: TeamMembersProps): string {
  const layout = props.layout || 'cards';
  const style = props.style || 'modern';
  const padding = props.padding || 'lg';
  const maxWidth = props.maxWidth || 'xl';
  const spacing = props.spacing || 'normal';
  
  const layoutConfig = layoutVariants[layout];
  const styleConfig = styleVariants[style];
  const paddingClass = paddingPresets[padding];
  const maxWidthClass = maxWidthClasses[maxWidth];
  const spacingClass = spacingClasses[spacing];
  
  const backgroundStyles = props.background ? {
    'color': `background-color: ${props.background.value}`,
    'gradient': `background: ${props.background.value}`,
    'pattern': `background-image: url('${props.background.value}')`,
    'image': `background-image: url('${props.background.value}'); background-size: cover; background-position: center;`
  }[props.background.type] : '';
  
  // Grid columns
  const columns = props.columns || { mobile: 1, tablet: 2, desktop: 3 };
  const gridCols = layout === 'list' ? '' : `grid-cols-${columns.mobile} md:grid-cols-${columns.tablet} lg:grid-cols-${columns.desktop}`;
  
  return `
    <section id="${props.sectionId || 'team'}" 
      class="${paddingClass} ${styleConfig.container} ${props.containerClassName || ''}"
      style="${backgroundStyles}"
      data-team-container>
      
      <div class="${maxWidthClass} mx-auto">
        ${props.title || props.subtitle || props.description ? `
          <div class="text-center mb-12">
            ${props.subtitle ? `
              <p class="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                ${props.subtitle}
              </p>
            ` : ''}
            ${props.title ? `
              <h2 class="text-3xl lg:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                ${props.title}
              </h2>
            ` : ''}
            ${props.description ? `
              <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                ${props.description}
              </p>
            ` : ''}
          </div>
        ` : ''}
        
        ${generateSearch(props)}
        ${generateFilters(props)}
        
        <div class="${layoutConfig.container} ${gridCols} ${spacingClass} ${props.gridClassName || ''}">
          ${props.members.map((member, index) => 
            generateMemberCard(member, props, index)
          ).join('')}
        </div>
        
        ${props.cta ? `
          <div class="text-center mt-12">
            <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">
              ${props.cta.text}
            </p>
            <a href="${props.cta.buttonUrl}" 
              class="inline-block px-8 py-3 font-semibold rounded-lg transition-colors
                ${props.cta.buttonVariant === 'secondary' ? 
                  'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200' :
                  props.cta.buttonVariant === 'outline' ? 
                  'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20' :
                  'bg-blue-600 text-white hover:bg-blue-700'}">
              ${props.cta.buttonText}
            </a>
          </div>
        ` : ''}
      </div>
    </section>
    
    ${generateScript(props)}
    
    <style>
      ${props.avatarStyle === 'hexagon' ? `
        .hexagon-clip {
          clip-path: polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%);
        }
      ` : props.avatarStyle === 'blob' ? `
        .blob-clip {
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
        }
      ` : ''}
      
      ${props.hoverEffect === 'flip' ? `
        [data-member] {
          transform-style: preserve-3d;
          perspective: 1000px;
        }
        
        [data-member]:hover {
          transform: rotateY(180deg);
        }
        
        .backface-hidden {
          backface-visibility: hidden;
        }
        
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      ` : ''}
    </style>
  `;
}