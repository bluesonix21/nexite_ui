/**
 * @component Data Table
 * @description Sortable and filterable data table with advanced features
 * @category interactive
 * @usage tables, data, grid, list, sorting, filtering, pagination
 * @style modern, minimal, rounded, shadowed, gradient, glassmorphic, neon, brutalist
 * @responsive mobile-first design, adaptive layouts
 * @dependencies tailwindcss, JavaScript for interactions
 * @keywords data table, sortable, filterable, pagination, grid, list
 * @difficulty advanced
 * @performance optimized
 * @accessibility WCAG AA compliant
 * @browser modern
 * @version 1.0.0
 * @author Nexite Team
 * @lastUpdated 2024-01-16
 */

import { NexiteComponent } from '@nexite/types';
import { dataTableTemplate } from './template';
import { DataTableProps } from './types';
import { dataTableVariants } from './variants';

export const dataTableComponent: NexiteComponent<DataTableProps> = {
  // Basic Information
  id: 'nx-interactive-data-table',
  label: 'Data Table',
  category: 'interactive',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <line x1="3" y1="9" x2="21" y2="9"/>
    <line x1="3" y1="15" x2="21" y2="15"/>
    <line x1="9" y1="3" x2="9" y2="21"/>
    <line x1="15" y1="3" x2="15" y2="21"/>
  </svg>`,
  description: 'Sortable and filterable data table with advanced features',
  version: '1.0.0',

  // AI Metadata
  ai: {
    description: 'A comprehensive data table component with sorting, filtering, pagination, row selection, and export capabilities. Supports multiple layouts, responsive design, and advanced features like virtualization, column resizing, and bulk actions. Perfect for displaying and managing large datasets.',
    keywords: [
      // Primary keywords
      'data table', 'table', 'grid', 'list', 'data grid',
      'sortable', 'filterable', 'pagination', 'searchable',
      
      // Feature keywords
      'sortable-table', 'filterable-table', 'paginated-table', 'searchable-table',
      'row-selection', 'bulk-actions', 'export-data', 'column-sorting',
      'column-filtering', 'responsive-table', 'data-management', 'table-view',
      
      // Layout keywords
      'striped-table', 'bordered-table', 'compact-table', 'comfortable-table',
      'card-view', 'list-view', 'mobile-responsive', 'adaptive-layout',
      
      // Use case keywords
      'admin-panel', 'dashboard-table', 'user-management', 'product-list',
      'order-table', 'inventory-grid', 'analytics-table', 'report-table',
      'crm-table', 'employee-list', 'transaction-history', 'log-viewer',
      
      // Technical keywords
      'virtualized-table', 'infinite-scroll', 'lazy-loading', 'column-resize',
      'column-reorder', 'sticky-header', 'fixed-columns', 'row-expansion'
    ],
    
    useCases: [
      'data-table', 'admin-table', 'dashboard-grid', 'user-list',
      'product-table', 'order-management', 'inventory-tracking',
      'analytics-display', 'report-viewer', 'log-table', 'crm-grid'
    ],
    
    styles: [
      'modern', 'minimal', 'rounded', 'shadowed', 'gradient',
      'glassmorphic', 'neon', 'brutalist'
    ],
    
    variants: [
      'default', 'compact', 'comfortable', 'striped', 'bordered',
      'borderless', 'cards', 'list'
    ],
    
    difficulty: 'advanced',
    performance: 'optimized',
    accessibility: 'AA',
    browserSupport: 'modern',
    
    related: [],
    
    intents: [
      'Add data table',
      'Create sortable table',
      'Add filterable grid',
      'Create paginated table',
      'Add searchable list',
      'Create admin table',
      'Add user management',
      'Create product grid',
      'Add order table',
      'Create report viewer',
      'Add analytics table',
      'Create dashboard grid'
    ],
    
    industries: [
      'saas', 'e-commerce', 'analytics', 'admin', 'crm',
      'erp', 'dashboard', 'reporting', 'finance', 'healthcare'
    ]
  },

  // Template & Rendering
  template: dataTableTemplate,
  
  // Default Props
  defaultProps: {
    columns: [
      { key: 'id', label: 'ID', type: 'number', sortable: true, width: '80px' },
      { key: 'name', label: 'Name', type: 'text', sortable: true, filterable: true },
      { key: 'email', label: 'Email', type: 'text', sortable: true, filterable: true },
      { key: 'role', label: 'Role', type: 'text', sortable: true, filterable: true },
      { key: 'status', label: 'Status', type: 'status', sortable: true, filterable: true },
      { key: 'created', label: 'Created', type: 'date', sortable: true },
      { key: '_actions', label: 'Actions', type: 'actions', align: 'center' }
    ],
    data: [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Admin',
        status: 'active',
        created: '2024-01-01',
        _actions: { view: true, edit: true, delete: true }
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'Editor',
        status: 'active',
        created: '2024-01-02',
        _actions: { view: true, edit: true, delete: false }
      },
      {
        id: 3,
        name: 'Bob Johnson',
        email: 'bob@example.com',
        role: 'Viewer',
        status: 'pending',
        created: '2024-01-03',
        _actions: { view: true, edit: false, delete: false }
      }
    ],
    layout: 'default',
    style: 'modern',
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
    selectionType: 'multiple',
    showToolbar: true,
    hoverEffect: true,
    stickyHeader: true,
    exportable: true,
    exportFormats: ['csv', 'json', 'excel'],
    emptyMessage: 'No data available'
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
  dependencies: ['tailwindcss', 'javascript'],
  responsive: true,
  requiredProps: ['columns', 'data'],

  // Preview Configuration
  preview: {
    demoProps: {
      title: 'User Management',
      description: 'Manage system users and permissions',
      columns: [
        { key: 'avatar', label: '', type: 'image', width: '50px' },
        { key: 'name', label: 'Full Name', type: 'text', sortable: true, filterable: true },
        { key: 'email', label: 'Email Address', type: 'text', sortable: true, filterable: true },
        { key: 'department', label: 'Department', type: 'text', sortable: true, filterable: true },
        { key: 'role', label: 'Role', type: 'text', sortable: true, filterable: true },
        { key: 'status', label: 'Status', type: 'status', sortable: true, filterable: true, align: 'center' },
        { key: 'lastActive', label: 'Last Active', type: 'date', sortable: true },
        { key: 'actions', label: '', type: 'actions', align: 'right', width: '120px' }
      ],
      data: [
        {
          id: 1,
          avatar: 'https://i.pravatar.cc/150?img=1',
          name: 'Sarah Johnson',
          email: 'sarah.johnson@company.com',
          department: 'Engineering',
          role: 'Senior Developer',
          status: 'active',
          lastActive: '2024-01-16',
          actions: { view: true, edit: true, delete: true },
          _state: { highlight: true }
        },
        {
          id: 2,
          avatar: 'https://i.pravatar.cc/150?img=2',
          name: 'Michael Chen',
          email: 'michael.chen@company.com',
          department: 'Design',
          role: 'UI/UX Designer',
          status: 'active',
          lastActive: '2024-01-16',
          actions: { view: true, edit: true, delete: false }
        },
        {
          id: 3,
          avatar: 'https://i.pravatar.cc/150?img=3',
          name: 'Emily Davis',
          email: 'emily.davis@company.com',
          department: 'Marketing',
          role: 'Marketing Manager',
          status: 'active',
          lastActive: '2024-01-15',
          actions: { view: true, edit: true, delete: false }
        },
        {
          id: 4,
          avatar: 'https://i.pravatar.cc/150?img=4',
          name: 'James Wilson',
          email: 'james.wilson@company.com',
          department: 'Sales',
          role: 'Sales Representative',
          status: 'pending',
          lastActive: '2024-01-14',
          actions: { view: true, edit: true, delete: true }
        },
        {
          id: 5,
          avatar: 'https://i.pravatar.cc/150?img=5',
          name: 'Lisa Anderson',
          email: 'lisa.anderson@company.com',
          department: 'HR',
          role: 'HR Specialist',
          status: 'active',
          lastActive: '2024-01-16',
          actions: { view: true, edit: false, delete: false }
        },
        {
          id: 6,
          avatar: 'https://i.pravatar.cc/150?img=6',
          name: 'Robert Martinez',
          email: 'robert.martinez@company.com',
          department: 'Finance',
          role: 'Financial Analyst',
          status: 'inactive',
          lastActive: '2024-01-10',
          actions: { view: true, edit: true, delete: true },
          _state: { disabled: true }
        },
        {
          id: 7,
          avatar: 'https://i.pravatar.cc/150?img=7',
          name: 'Amanda Thompson',
          email: 'amanda.thompson@company.com',
          department: 'Operations',
          role: 'Operations Manager',
          status: 'active',
          lastActive: '2024-01-16',
          actions: { view: true, edit: true, delete: false }
        },
        {
          id: 8,
          avatar: 'https://i.pravatar.cc/150?img=8',
          name: 'David Brown',
          email: 'david.brown@company.com',
          department: 'Engineering',
          role: 'DevOps Engineer',
          status: 'active',
          lastActive: '2024-01-15',
          actions: { view: true, edit: true, delete: false }
        }
      ],
      layout: 'striped',
      style: 'modern',
      sortable: true,
      defaultSort: { key: 'name', order: 'asc' },
      filterable: true,
      searchable: true,
      searchPlaceholder: 'Search users...',
      pagination: {
        currentPage: 1,
        pageSize: 10,
        totalItems: 8,
        pageSizeOptions: [5, 10, 25, 50],
        showPageSize: true,
        showPageInfo: true
      },
      selectable: true,
      selectionType: 'multiple',
      showToolbar: true,
      toolbarActions: [
        { label: 'Add User', icon: '+', action: 'addUser', variant: 'primary' },
        { label: 'Import', action: 'importUsers', variant: 'secondary' }
      ],
      bulkActions: [
        { label: 'Export Selected', action: 'exportSelected' },
        { label: 'Delete Selected', action: 'deleteSelected', variant: 'danger' }
      ],
      hoverEffect: true,
      clickableRows: true,
      showRowNumbers: false,
      stickyHeader: true,
      exportable: true,
      exportFormats: ['csv', 'json', 'excel', 'pdf'],
      densityControl: true,
      columnVisibilityControl: true,
      responsive: {
        breakpoint: 768,
        mobileLayout: 'cards'
      }
    },
    containerClasses: '',
    description: 'Advanced data table with sorting, filtering, pagination, and selection'
  },

  // Metadata
  author: 'Nexite Team',
  lastUpdated: '2024-01-16',
  tags: ['table', 'data', 'grid', 'list', 'sorting', 'filtering', 'pagination', 'interactive']
};

export default dataTableComponent;

// Export types for external use
export type { 
  DataTableProps, 
  TableColumn,
  TableRow,
  TableFilter,
  PaginationConfig,
  TableLayout,
  TableStyle
} from './types';
export { dataTableVariants } from './variants';
export { dataTableTemplate } from './template';