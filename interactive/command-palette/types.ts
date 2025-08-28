/**
 * @fileoverview TypeScript interfaces for Command Palette component
 * Spotlight-style search and command interface
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Command item types
 */
export type CommandType = 
  | 'action'        // Executable action
  | 'navigation'    // Navigate to page
  | 'search'        // Search result
  | 'recent'        // Recent item
  | 'suggestion'    // AI suggestion
  | 'category'      // Category header
  | 'separator';    // Visual separator

/**
 * Command item configuration
 */
export interface CommandItem {
  /** Unique identifier */
  id: string;
  
  /** Command type */
  type: CommandType;
  
  /** Display label */
  label: string;
  
  /** Command description */
  description?: string;
  
  /** Icon (Lucide icon name or SVG) */
  icon?: string;
  
  /** Icon color */
  iconColor?: string;
  
  /** Keyboard shortcut */
  shortcut?: string;
  
  /** Command action (function name or URL) */
  action?: string;
  
  /** Navigation URL */
  href?: string;
  
  /** Command category */
  category?: string;
  
  /** Search keywords */
  keywords?: string[];
  
  /** Badge text */
  badge?: string;
  
  /** Badge variant */
  badgeVariant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Featured/pinned item */
  featured?: boolean;
  
  /** Custom data */
  data?: Record<string, any>;
  
  /** Nested commands */
  children?: CommandItem[];
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Command group
 */
export interface CommandGroup {
  /** Group ID */
  id: string;
  
  /** Group label */
  label: string;
  
  /** Group icon */
  icon?: string;
  
  /** Group items */
  items: CommandItem[];
  
  /** Collapsible group */
  collapsible?: boolean;
  
  /** Initially collapsed */
  collapsed?: boolean;
}

/**
 * Command palette variants
 */
export type CommandPaletteVariant = 
  | 'modal'         // Modal overlay
  | 'inline'        // Inline search
  | 'dropdown'      // Dropdown style
  | 'spotlight'     // macOS Spotlight style
  | 'alfred'        // Alfred app style
  | 'vscode'        // VS Code style
  | 'slack'         // Slack style
  | 'notion';       // Notion style

/**
 * Palette style variants
 */
export type PaletteStyle = 
  | 'modern'        // Clean modern design
  | 'minimal'       // Minimalistic
  | 'glassmorphic'  // Glass morphism
  | 'dark'          // Dark mode
  | 'terminal'      // Terminal/console style
  | 'elegant'       // Sophisticated
  | 'playful'       // Fun and colorful
  | 'neon';         // Cyberpunk neon

/**
 * Search behavior
 */
export type SearchBehavior = 
  | 'instant'       // Search as you type
  | 'debounced'     // Debounced search
  | 'on-submit';    // Search on enter

/**
 * Command Palette component props
 */
export interface CommandPaletteProps extends BaseComponentProps {
  /** Command items */
  commands: CommandItem[];
  
  /** Command groups */
  groups?: CommandGroup[];
  
  /** Layout variant */
  variant?: CommandPaletteVariant;
  
  /** Style variant */
  style?: PaletteStyle;
  
  /** Search behavior */
  searchBehavior?: SearchBehavior;
  
  /** Search debounce delay (ms) */
  debounceDelay?: number;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Show search icon */
  showSearchIcon?: boolean;
  
  /** Show shortcuts */
  showShortcuts?: boolean;
  
  /** Show recent searches */
  showRecent?: boolean;
  
  /** Recent items */
  recentItems?: CommandItem[];
  
  /** Show suggestions */
  showSuggestions?: boolean;
  
  /** AI-powered suggestions */
  suggestions?: CommandItem[];
  
  /** Enable fuzzy search */
  fuzzySearch?: boolean;
  
  /** Maximum results */
  maxResults?: number;
  
  /** Enable keyboard navigation */
  keyboardNav?: boolean;
  
  /** Trigger key (for modal) */
  triggerKey?: string; // e.g., 'cmd+k', 'ctrl+k'
  
  /** Show trigger hint */
  showTriggerHint?: boolean;
  
  /** Auto-focus search */
  autoFocus?: boolean;
  
  /** Close on select */
  closeOnSelect?: boolean;
  
  /** Close on escape */
  closeOnEscape?: boolean;
  
  /** Close on outside click */
  closeOnOutsideClick?: boolean;
  
  /** Show footer */
  showFooter?: boolean;
  
  /** Footer content */
  footer?: {
    left?: string;
    right?: string;
  };
  
  /** Empty state */
  emptyState?: {
    icon?: string;
    title?: string;
    description?: string;
  };
  
  /** Loading state */
  loading?: boolean;
  
  /** Error state */
  error?: string;
  
  /** Modal backdrop */
  backdrop?: 'transparent' | 'blur' | 'dark' | 'none';
  
  /** Animation */
  animated?: boolean;
  
  /** Animation type */
  animationType?: 'fade' | 'slide' | 'scale' | 'bounce';
  
  /** Position (for dropdown) */
  position?: 'top' | 'bottom' | 'center';
  
  /** Width */
  width?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /** Max height */
  maxHeight?: 'sm' | 'md' | 'lg' | 'full';
  
  /** Custom filters */
  filters?: {
    enabled: boolean;
    options: string[];
    active?: string;
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  inputClassName?: string;
  listClassName?: string;
  itemClassName?: string;
  
  /** Event callbacks */
  onSearch?: string; // Function name
  onSelect?: string; // Function name
  onOpen?: string; // Function name
  onClose?: string; // Function name
}

/**
 * Palette configuration
 */
export interface PaletteConfig {
  container: string;
  backdrop: string;
  modal: string;
  input: string;
  list: string;
  item: string;
  footer: string;
}

/**
 * Complete palette variants
 */
export interface PaletteVariants {
  layout: Record<CommandPaletteVariant, PaletteConfig>;
  style: Record<PaletteStyle, any>;
  backdrop: Record<string, string>;
  animation: Record<string, string>;
}