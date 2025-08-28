/**
 * @fileoverview Data Table example configurations
 * Ready-to-use data table examples for different use cases
 */

import { DataTableProps } from './types';

/**
 * E-commerce orders table
 */
export const ordersTableExample: DataTableProps = {
  title: 'Recent Orders',
  columns: [
    { key: 'orderId', label: 'Order ID', type: 'text', sortable: true, width: '120px' },
    { key: 'customer', label: 'Customer', type: 'text', sortable: true, filterable: true },
    { key: 'product', label: 'Product', type: 'text', filterable: true },
    { key: 'amount', label: 'Amount', type: 'number', sortable: true, align: 'right' },
    { key: 'status', label: 'Status', type: 'status', sortable: true, filterable: true, align: 'center' },
    { key: 'date', label: 'Order Date', type: 'date', sortable: true },
    { key: 'shipping', label: 'Shipping', type: 'text' },
    { key: 'actions', label: 'Actions', type: 'actions', align: 'center', width: '100px' }
  ],
  data: [
    {
      id: 1,
      orderId: '#ORD-001234',
      customer: 'Alice Johnson',
      product: 'Laptop Pro 15"',
      amount: 1299.99,
      status: 'success',
      date: '2024-01-15',
      shipping: 'Express',
      actions: { view: true, edit: true }
    },
    {
      id: 2,
      orderId: '#ORD-001235',
      customer: 'Bob Smith',
      product: 'Wireless Mouse',
      amount: 29.99,
      status: 'pending',
      date: '2024-01-16',
      shipping: 'Standard',
      actions: { view: true, edit: true }
    },
    {
      id: 3,
      orderId: '#ORD-001236',
      customer: 'Carol White',
      product: 'USB-C Hub',
      amount: 49.99,
      status: 'success',
      date: '2024-01-16',
      shipping: 'Standard',
      actions: { view: true, edit: true }
    },
    {
      id: 4,
      orderId: '#ORD-001237',
      customer: 'David Lee',
      product: 'Mechanical Keyboard',
      amount: 159.99,
      status: 'warning',
      date: '2024-01-14',
      shipping: 'Express',
      actions: { view: true, edit: true },
      _state: { highlight: true }
    },
    {
      id: 5,
      orderId: '#ORD-001238',
      customer: 'Eve Brown',
      product: 'Monitor 27"',
      amount: 399.99,
      status: 'error',
      date: '2024-01-13',
      shipping: 'Standard',
      actions: { view: true, edit: true, delete: true }
    }
  ],
  layout: 'bordered',
  style: 'modern',
  sortable: true,
  searchable: true,
  searchPlaceholder: 'Search orders...',
  pagination: {
    currentPage: 1,
    pageSize: 10,
    totalItems: 5
  },
  selectable: true,
  bulkActions: [
    { label: 'Export', action: 'export' },
    { label: 'Mark as Shipped', action: 'markShipped' }
  ],
  exportable: true,
  exportFormats: ['csv', 'excel']
};

/**
 * Product inventory table
 */
export const inventoryTableExample: DataTableProps = {
  title: 'Inventory Management',
  columns: [
    { key: 'sku', label: 'SKU', type: 'text', sortable: true, width: '100px' },
    { key: 'image', label: '', type: 'image', width: '60px' },
    { key: 'name', label: 'Product Name', type: 'text', sortable: true, filterable: true },
    { key: 'category', label: 'Category', type: 'text', sortable: true, filterable: true },
    { key: 'stock', label: 'Stock', type: 'number', sortable: true, align: 'center' },
    { key: 'price', label: 'Price', type: 'number', sortable: true, align: 'right' },
    { key: 'status', label: 'Status', type: 'status', sortable: true, align: 'center' },
    { key: 'actions', label: '', type: 'actions', align: 'right' }
  ],
  data: [
    {
      id: 1,
      sku: 'LAP-001',
      image: 'https://via.placeholder.com/50',
      name: 'MacBook Pro 16"',
      category: 'Laptops',
      stock: 25,
      price: 2499.00,
      status: 'active',
      actions: { view: true, edit: true }
    },
    {
      id: 2,
      sku: 'PHO-002',
      image: 'https://via.placeholder.com/50',
      name: 'iPhone 15 Pro',
      category: 'Phones',
      stock: 3,
      price: 1199.00,
      status: 'warning',
      actions: { view: true, edit: true }
    },
    {
      id: 3,
      sku: 'TAB-003',
      image: 'https://via.placeholder.com/50',
      name: 'iPad Air',
      category: 'Tablets',
      stock: 0,
      price: 599.00,
      status: 'error',
      actions: { view: true, edit: true }
    },
    {
      id: 4,
      sku: 'ACC-004',
      image: 'https://via.placeholder.com/50',
      name: 'AirPods Pro',
      category: 'Accessories',
      stock: 50,
      price: 249.00,
      status: 'active',
      actions: { view: true, edit: true }
    }
  ],
  layout: 'comfortable',
  style: 'shadowed',
  sortable: true,
  defaultSort: { key: 'stock', order: 'asc' },
  filters: [
    {
      type: 'select',
      key: 'category',
      label: 'Category',
      options: [
        { value: 'all', label: 'All Categories' },
        { value: 'laptops', label: 'Laptops' },
        { value: 'phones', label: 'Phones' },
        { value: 'tablets', label: 'Tablets' },
        { value: 'accessories', label: 'Accessories' }
      ]
    },
    {
      type: 'select',
      key: 'status',
      label: 'Status',
      options: [
        { value: 'all', label: 'All' },
        { value: 'active', label: 'In Stock' },
        { value: 'warning', label: 'Low Stock' },
        { value: 'error', label: 'Out of Stock' }
      ]
    }
  ],
  hoverEffect: true,
  showToolbar: true,
  toolbarActions: [
    { label: 'Add Product', icon: '+', action: 'addProduct', variant: 'primary' },
    { label: 'Import CSV', action: 'importCSV' }
  ]
};

/**
 * Analytics data table
 */
export const analyticsTableExample: DataTableProps = {
  title: 'Website Analytics',
  columns: [
    { key: 'page', label: 'Page', type: 'text', sortable: true, filterable: true },
    { key: 'views', label: 'Page Views', type: 'number', sortable: true, align: 'right' },
    { key: 'users', label: 'Unique Users', type: 'number', sortable: true, align: 'right' },
    { key: 'bounceRate', label: 'Bounce Rate', type: 'text', sortable: true, align: 'center' },
    { key: 'avgTime', label: 'Avg. Time', type: 'text', sortable: true, align: 'center' },
    { key: 'conversion', label: 'Conversion', type: 'text', sortable: true, align: 'center' }
  ],
  data: [
    {
      id: 1,
      page: '/home',
      views: 45823,
      users: 12453,
      bounceRate: '32.5%',
      avgTime: '2:45',
      conversion: '4.2%'
    },
    {
      id: 2,
      page: '/products',
      views: 34521,
      users: 8934,
      bounceRate: '28.3%',
      avgTime: '3:12',
      conversion: '6.8%'
    },
    {
      id: 3,
      page: '/pricing',
      views: 23456,
      users: 6234,
      bounceRate: '45.2%',
      avgTime: '1:30',
      conversion: '3.5%'
    },
    {
      id: 4,
      page: '/blog',
      views: 18234,
      users: 5123,
      bounceRate: '52.1%',
      avgTime: '4:22',
      conversion: '1.2%'
    },
    {
      id: 5,
      page: '/contact',
      views: 8234,
      users: 2341,
      bounceRate: '22.5%',
      avgTime: '0:45',
      conversion: '12.3%'
    }
  ],
  layout: 'striped',
  style: 'minimal',
  sortable: true,
  defaultSort: { key: 'views', order: 'desc' },
  searchable: true,
  exportable: true,
  exportFormats: ['csv', 'excel', 'pdf']
};

/**
 * Simple user list
 */
export const simpleUsersExample: DataTableProps = {
  columns: [
    { key: 'name', label: 'Name', type: 'text', sortable: true },
    { key: 'email', label: 'Email', type: 'text' },
    { key: 'joined', label: 'Joined', type: 'date', sortable: true }
  ],
  data: [
    { id: 1, name: 'Alice Cooper', email: 'alice@example.com', joined: '2024-01-01' },
    { id: 2, name: 'Bob Dylan', email: 'bob@example.com', joined: '2024-01-05' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', joined: '2024-01-10' }
  ],
  layout: 'default',
  style: 'minimal'
};

/**
 * Transaction history table
 */
export const transactionsExample: DataTableProps = {
  title: 'Transaction History',
  columns: [
    { key: 'id', label: 'Trans. ID', type: 'text', width: '120px' },
    { key: 'date', label: 'Date', type: 'date', sortable: true },
    { key: 'description', label: 'Description', type: 'text' },
    { key: 'category', label: 'Category', type: 'text', filterable: true },
    { key: 'amount', label: 'Amount', type: 'number', sortable: true, align: 'right' },
    { key: 'balance', label: 'Balance', type: 'number', align: 'right' },
    { key: 'status', label: 'Status', type: 'status', align: 'center' }
  ],
  data: [
    {
      id: 'TXN-001',
      date: '2024-01-16',
      description: 'Monthly Subscription',
      category: 'Software',
      amount: -49.99,
      balance: 5234.50,
      status: 'success'
    },
    {
      id: 'TXN-002',
      date: '2024-01-15',
      description: 'Client Payment',
      category: 'Income',
      amount: 1500.00,
      balance: 5284.49,
      status: 'success'
    },
    {
      id: 'TXN-003',
      date: '2024-01-14',
      description: 'Office Supplies',
      category: 'Expenses',
      amount: -234.50,
      balance: 3784.49,
      status: 'success'
    },
    {
      id: 'TXN-004',
      date: '2024-01-13',
      description: 'Refund Processing',
      category: 'Refund',
      amount: 99.99,
      balance: 4018.99,
      status: 'pending'
    }
  ],
  layout: 'bordered',
  style: 'gradient',
  sortable: true,
  pagination: {
    currentPage: 1,
    pageSize: 20,
    totalItems: 4
  },
  hoverEffect: true
};

/**
 * Task management table
 */
export const tasksTableExample: DataTableProps = {
  title: 'Project Tasks',
  columns: [
    { key: 'priority', label: '', type: 'text', width: '40px', align: 'center' },
    { key: 'task', label: 'Task', type: 'text', sortable: true, filterable: true },
    { key: 'assignee', label: 'Assignee', type: 'text', filterable: true },
    { key: 'dueDate', label: 'Due Date', type: 'date', sortable: true },
    { key: 'progress', label: 'Progress', type: 'text', align: 'center' },
    { key: 'status', label: 'Status', type: 'status', sortable: true, filterable: true },
    { key: 'actions', label: '', type: 'actions', align: 'right' }
  ],
  data: [
    {
      id: 1,
      priority: '🔴',
      task: 'Fix critical bug in checkout',
      assignee: 'John Doe',
      dueDate: '2024-01-17',
      progress: '75%',
      status: 'warning',
      actions: { edit: true, delete: true }
    },
    {
      id: 2,
      priority: '🟡',
      task: 'Update documentation',
      assignee: 'Jane Smith',
      dueDate: '2024-01-20',
      progress: '30%',
      status: 'active',
      actions: { edit: true, delete: true }
    },
    {
      id: 3,
      priority: '🟢',
      task: 'Add unit tests',
      assignee: 'Bob Johnson',
      dueDate: '2024-01-25',
      progress: '0%',
      status: 'pending',
      actions: { edit: true, delete: true }
    },
    {
      id: 4,
      priority: '🔴',
      task: 'Deploy to production',
      assignee: 'Alice Brown',
      dueDate: '2024-01-18',
      progress: '100%',
      status: 'success',
      actions: { view: true }
    }
  ],
  layout: 'comfortable',
  style: 'glassmorphic',
  sortable: true,
  selectable: true,
  selectionType: 'multiple',
  bulkActions: [
    { label: 'Mark Complete', action: 'markComplete' },
    { label: 'Assign to Me', action: 'assignToMe' },
    { label: 'Delete', action: 'delete', variant: 'danger' }
  ],
  clickableRows: true
};

/**
 * All examples export
 */
export const dataTableExamples = {
  orders: ordersTableExample,
  inventory: inventoryTableExample,
  analytics: analyticsTableExample,
  simpleUsers: simpleUsersExample,
  transactions: transactionsExample,
  tasks: tasksTableExample
};