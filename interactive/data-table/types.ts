/**
 * @fileoverview TypeScript interfaces for Data Table component
 * Sortable and filterable data table with advanced features
 */

import { BaseComponentProps } from '@nexite/types';

/**
 * Table column configuration
 */
export interface TableColumn {
  /** Column key (must match data property) */
  key: string;
  
  /** Column header label */
  label: string;
  
  /** Column width */
  width?: string;
  
  /** Is sortable */
  sortable?: boolean;
  
  /** Is filterable */
  filterable?: boolean;
  
  /** Data type */
  type?: 'text' | 'number' | 'date' | 'boolean' | 'status' | 'image' | 'actions';
  
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
  
  /** Custom formatter function name */
  formatter?: string;
  
  /** Show/hide column */
  visible?: boolean;
  
  /** Fixed column */
  fixed?: 'left' | 'right';
  
  /** Column tooltip */
  tooltip?: string;
  
  /** Custom CSS class */
  className?: string;
}

/**
 * Table row data
 */
export interface TableRow {
  /** Unique row ID */
  id: string | number;
  
  /** Row data (key-value pairs) */
  [key: string]: any;
  
  /** Row state */
  _state?: {
    selected?: boolean;
    expanded?: boolean;
    disabled?: boolean;
    highlight?: boolean;
  };
  
  /** Row actions */
  _actions?: {
    edit?: boolean;
    delete?: boolean;
    view?: boolean;
    custom?: {
      label: string;
      icon?: string;
      action: string; // Function name
    }[];
  };
}

/**
 * Filter configuration
 */
export interface TableFilter {
  /** Filter type */
  type: 'text' | 'select' | 'date' | 'range' | 'boolean';
  
  /** Filter key */
  key: string;
  
  /** Filter label */
  label: string;
  
  /** Filter placeholder */
  placeholder?: string;
  
  /** Options for select filter */
  options?: {
    value: string;
    label: string;
  }[];
  
  /** Default value */
  defaultValue?: any;
}

/**
 * Pagination configuration
 */
export interface PaginationConfig {
  /** Current page */
  currentPage: number;
  
  /** Items per page */
  pageSize: number;
  
  /** Total items */
  totalItems: number;
  
  /** Page size options */
  pageSizeOptions?: number[];
  
  /** Show page size selector */
  showPageSize?: boolean;
  
  /** Show page info */
  showPageInfo?: boolean;
  
  /** Show quick jumper */
  showQuickJumper?: boolean;
}

/**
 * Table layout variants
 */
export type TableLayout = 
  | 'default'       // Standard table
  | 'compact'       // Compact spacing
  | 'comfortable'   // Extra spacing
  | 'striped'       // Zebra striping
  | 'bordered'      // With borders
  | 'borderless'    // No borders
  | 'cards'         // Card view on mobile
  | 'list';         // List view

/**
 * Table style variants
 */
export type TableStyle = 
  | 'modern'        // Clean modern design
  | 'minimal'       // Minimalistic
  | 'rounded'       // Rounded corners
  | 'shadowed'      // With shadows
  | 'gradient'      // Gradient headers
  | 'glassmorphic'  // Glass morphism
  | 'neon'          // Neon style
  | 'brutalist';    // Brutalist design

/**
 * Data Table component props
 */
export interface DataTableProps extends BaseComponentProps {
  /** Table columns configuration */
  columns: TableColumn[];
  
  /** Table data rows */
  data: TableRow[];
  
  /** Layout variant */
  layout?: TableLayout;
  
  /** Visual style */
  style?: TableStyle;
  
  /** Table title */
  title?: string;
  
  /** Table description */
  description?: string;
  
  /** Enable sorting */
  sortable?: boolean;
  
  /** Default sort */
  defaultSort?: {
    key: string;
    order: 'asc' | 'desc';
  };
  
  /** Enable filtering */
  filterable?: boolean;
  
  /** Filter configuration */
  filters?: TableFilter[];
  
  /** Enable search */
  searchable?: boolean;
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Enable pagination */
  pagination?: boolean | PaginationConfig;
  
  /** Enable row selection */
  selectable?: boolean;
  
  /** Selection type */
  selectionType?: 'single' | 'multiple';
  
  /** Enable row expansion */
  expandable?: boolean;
  
  /** Expanded row content template */
  expandedRowTemplate?: string;
  
  /** Enable column resizing */
  resizable?: boolean;
  
  /** Enable column reordering */
  reorderable?: boolean;
  
  /** Enable export */
  exportable?: boolean;
  
  /** Export formats */
  exportFormats?: ('csv' | 'json' | 'excel' | 'pdf')[];
  
  /** Show toolbar */
  showToolbar?: boolean;
  
  /** Toolbar actions */
  toolbarActions?: {
    label: string;
    icon?: string;
    action: string; // Function name
    variant?: 'primary' | 'secondary' | 'danger';
  }[];
  
  /** Loading state */
  loading?: boolean;
  
  /** Empty state message */
  emptyMessage?: string;
  
  /** Enable virtualization for large datasets */
  virtualized?: boolean;
  
  /** Row height (for virtualization) */
  rowHeight?: number;
  
  /** Sticky header */
  stickyHeader?: boolean;
  
  /** Sticky columns */
  stickyColumns?: number;
  
  /** Enable row hover */
  hoverEffect?: boolean;
  
  /** Enable row click */
  clickableRows?: boolean;
  
  /** Show row numbers */
  showRowNumbers?: boolean;
  
  /** Enable bulk actions */
  bulkActions?: {
    label: string;
    icon?: string;
    action: string; // Function name
    variant?: 'primary' | 'secondary' | 'danger';
  }[];
  
  /** Density control */
  densityControl?: boolean;
  
  /** Column visibility control */
  columnVisibilityControl?: boolean;
  
  /** Responsive behavior */
  responsive?: {
    breakpoint?: number;
    hideColumns?: string[];
    mobileLayout?: 'cards' | 'list' | 'scroll';
  };
  
  /** Custom CSS classes */
  containerClassName?: string;
  tableClassName?: string;
  headerClassName?: string;
  rowClassName?: string;
  cellClassName?: string;
  
  /** Table ID */
  tableId?: string;
  
  /** Event callbacks */
  onSort?: string; // Function name
  onFilter?: string; // Function name
  onSearch?: string; // Function name
  onPageChange?: string; // Function name
  onRowClick?: string; // Function name
  onRowSelect?: string; // Function name
  onExport?: string; // Function name
}

/**
 * Complete data table variants
 */
export interface DataTableVariants {
  layout: Record<TableLayout, any>;
  style: Record<TableStyle, any>;
}