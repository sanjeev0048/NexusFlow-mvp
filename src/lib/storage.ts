import {
  Lead, Customer, Product, Order, Invoice, Expense, Employee, AttendanceRecord, AutomationFlow, OnboardingStepId
} from '../types';

export const STORAGE_KEYS = {
  USER: 'nexusflow_user_v3',
  THEME: 'nexusflow_theme',
  GEMINI_KEY: 'nexusflow_gemini_key',
  LEADS: 'nexusflow_leads_v3',
  CUSTOMERS: 'nexusflow_customers_v3',
  PRODUCTS: 'nexusflow_products_v3',
  ORDERS: 'nexusflow_orders_v3',
  INVOICES: 'nexusflow_invoices_v3',
  EXPENSES: 'nexusflow_expenses_v3',
  EMPLOYEES: 'nexusflow_employees_v3',
  ATTENDANCE: 'nexusflow_attendance_v3',
  FLOWS: 'nexusflow_flows_v3',
  ONBOARDING: 'nexusflow_onboarding_v3'
};

export const initialLeads: Lead[] = [
  {
    id: 'LED-3001',
    name: 'Ananya Iyer',
    company: 'Apex Cloud Solutions',
    email: 'ananya.iyer@example.com',
    phone: '+91 98201 44521',
    value: 450000,
    status: 'Qualified',
    score: 88,
    source: 'Website',
    campaign: 'Q2 Cloud Modernization',
    isFavorite: true,
    assignedTo: 'Karthik Raj',
    notes: 'Interested in enterprise cloud deployment for 250 engineer seats across Bangalore and Hyderabad.',
    createdAt: '2026-05-01'
  },
  {
    id: 'LED-3002',
    name: 'Vikram Mehta',
    company: 'Sterling Infotech Labs',
    email: 'vikram.mehta@example.com',
    phone: '+91 98450 11289',
    value: 1200000,
    status: 'Proposal',
    score: 94,
    source: 'Email',
    campaign: 'Outbound Enterprise Growth',
    isFavorite: true,
    assignedTo: 'Rahul Verma',
    notes: 'Requested custom SLA agreement, SOC-2 compliance verification, and dedicated support engineering.',
    createdAt: '2026-05-04'
  },
  {
    id: 'LED-3003',
    name: 'Sneha Nair',
    company: 'Kavya Digital Media',
    email: 'sneha.nair@example.com',
    phone: '+91 97112 88340',
    value: 350000,
    status: 'Contacted',
    score: 62,
    source: 'WhatsApp',
    campaign: 'ERP Migration Webinar',
    isFavorite: false,
    assignedTo: 'Karthik Raj',
    notes: 'Evaluating cloud migration options from legacy on-premise ERP and payroll system.',
    createdAt: '2026-05-08'
  },
  {
    id: 'LED-3004',
    name: 'Rahul Verma',
    company: 'OmniVance Global Logistics',
    email: 'rahul.verma@example.com',
    phone: '+91 99002 55610',
    value: 850000,
    status: 'Closed Won',
    score: 98,
    source: 'Manual',
    campaign: 'Executive Partner Referral',
    isFavorite: false,
    assignedTo: 'Rahul Verma',
    notes: 'Contract executed. Onboarding kickoff scheduled with VP Operations for Monday.',
    createdAt: '2026-05-10'
  },
  {
    id: 'LED-3005',
    name: 'Divya Krishnan',
    company: 'Zenith Health Systems',
    email: 'divya.krishnan@example.com',
    phone: '+91 98334 77219',
    value: 280000,
    status: 'New',
    score: 45,
    source: 'Instagram',
    campaign: 'Spring Product Innovation',
    isFavorite: false,
    assignedTo: 'Karthik Raj',
    notes: 'Downloaded product architecture whitepaper from digital marketing landing page.',
    createdAt: '2026-05-14'
  }
];

export const initialCustomers: Customer[] = [
  {
    id: 'CUS-2001',
    name: 'Ananya Iyer',
    company: 'Apex Cloud Solutions',
    email: 'ananya.iyer@example.com',
    phone: '+91 98201 44521',
    totalSpend: 650000,
    ordersCount: 3,
    status: 'Active',
    joinedDate: '2025-11-12'
  },
  {
    id: 'CUS-2002',
    name: 'Rahul Verma',
    company: 'OmniVance Global Logistics',
    email: 'rahul.verma@example.com',
    phone: '+91 99002 55610',
    totalSpend: 980000,
    ordersCount: 2,
    status: 'Active',
    joinedDate: '2026-01-15'
  },
  {
    id: 'CUS-2003',
    name: 'Vikram Mehta',
    company: 'Sterling Infotech Labs',
    email: 'vikram.mehta@example.com',
    phone: '+91 98450 11289',
    totalSpend: 1450000,
    ordersCount: 5,
    status: 'Active',
    joinedDate: '2025-08-20'
  },
  {
    id: 'CUS-2004',
    name: 'Sneha Nair',
    company: 'Kavya Digital Media',
    email: 'sneha.nair@example.com',
    phone: '+91 97112 88340',
    totalSpend: 340000,
    ordersCount: 1,
    status: 'Active',
    joinedDate: '2025-06-10'
  }
];

export const initialProducts: Product[] = [
  { id: 'PRD-001', name: 'Enterprise Cloud Platform License', sku: 'ECL-8921', category: 'Software', price: 12000, cost: 3000, stock: 450, lowStockThreshold: 50, status: 'In Stock', createdAt: '2026-01-10' },
  { id: 'PRD-002', name: 'Edge Router Pro X Gateway', sku: 'ERP-3301', category: 'Hardware', price: 4500, cost: 2200, stock: 12, lowStockThreshold: 20, status: 'Low Stock', createdAt: '2026-01-15' },
  { id: 'PRD-003', name: 'Database Optimization Suite', sku: 'DOS-9912', category: 'Software', price: 8900, cost: 1500, stock: 0, lowStockThreshold: 10, status: 'Out of Stock', createdAt: '2026-02-01' },
  { id: 'PRD-004', name: 'Security & Compliance Audit Module', sku: 'SAM-1049', category: 'Services', price: 25000, cost: 8000, stock: 99, lowStockThreshold: 15, status: 'In Stock', createdAt: '2026-02-12' },
  { id: 'PRD-005', name: 'FlowAI Predictive Analytics Add-on', sku: 'AAP-4421', category: 'Software', price: 3500, cost: 400, stock: 850, lowStockThreshold: 100, status: 'In Stock', createdAt: '2026-03-05' }
];

export const initialOrders: Order[] = [
  {
    id: 'ORD-2026-001',
    orderNumber: 'PO-2026-001',
    customer: 'Apex Cloud Solutions',
    customerEmail: 'ananya.iyer@example.com',
    date: '2026-05-10',
    total: 45000,
    status: 'Completed',
    items: [
      { id: 'ITM-1', productId: 'PRD-001', productName: 'Enterprise Cloud Platform License', quantity: 30, unitPrice: 1200, subtotal: 36000 },
      { id: 'ITM-2', productId: 'PRD-002', productName: 'Edge Router Pro X Gateway', quantity: 20, unitPrice: 450, subtotal: 9000 }
    ]
  },
  {
    id: 'ORD-2026-002',
    orderNumber: 'PO-2026-002',
    customer: 'OmniVance Global Logistics',
    customerEmail: 'rahul.verma@example.com',
    date: '2026-05-12',
    total: 12500,
    status: 'Processing',
    items: [
      { id: 'ITM-3', productId: 'PRD-004', productName: 'Security & Compliance Audit Module', quantity: 5, unitPrice: 2500, subtotal: 12500 }
    ]
  },
  {
    id: 'ORD-2026-003',
    orderNumber: 'PO-2026-003',
    customer: 'Kavya Digital Media',
    customerEmail: 'sneha.nair@example.com',
    date: '2026-05-14',
    total: 3500,
    status: 'Pending',
    items: [
      { id: 'ITM-4', productId: 'PRD-005', productName: 'FlowAI Predictive Analytics Add-on', quantity: 10, unitPrice: 350, subtotal: 3500 }
    ]
  },
  {
    id: 'ORD-2026-004',
    orderNumber: 'PO-2026-004',
    customer: 'Sterling Infotech Labs',
    customerEmail: 'vikram.mehta@example.com',
    date: '2026-05-15',
    total: 89000,
    status: 'Completed',
    items: [
      { id: 'ITM-5', productId: 'PRD-001', productName: 'Enterprise Cloud Platform License', quantity: 60, unitPrice: 1200, subtotal: 72000 },
      { id: 'ITM-6', productId: 'PRD-004', productName: 'Security & Compliance Audit Module', quantity: 6, unitPrice: 2500, subtotal: 15000 },
      { id: 'ITM-7', productId: 'PRD-002', productName: 'Edge Router Pro X Gateway', quantity: 4, unitPrice: 500, subtotal: 2000 }
    ]
  }
];

export const initialInvoices: Invoice[] = [
  {
    id: 'INV-2026-001',
    invoiceNumber: 'INV-2026-001',
    client: 'Apex Cloud Solutions',
    clientEmail: 'ananya.iyer@example.com',
    subtotal: 13636.36,
    taxRate: 10,
    taxAmount: 1363.64,
    totalAmount: 15000,
    issueDate: '2026-05-01',
    dueDate: '2026-06-01',
    status: 'Paid',
    items: [
      { id: 'II-1', description: 'Enterprise License Cloud Deployment', quantity: 1, unitPrice: 13636.36, total: 13636.36 }
    ],
    notes: 'Thank you for your business. Payment received via Wire Transfer.'
  },
  {
    id: 'INV-2026-002',
    invoiceNumber: 'INV-2026-002',
    client: 'Sterling Infotech Labs',
    clientEmail: 'vikram.mehta@example.com',
    subtotal: 40909.09,
    taxRate: 10,
    taxAmount: 4090.91,
    totalAmount: 45000,
    issueDate: '2026-05-10',
    dueDate: '2026-05-25',
    status: 'Pending',
    items: [
      { id: 'II-2', description: 'Phase 1 ERP Modernization & Microservices Integration', quantity: 1, unitPrice: 40909.09, total: 40909.09 }
    ],
    notes: 'Net 15 payment terms. Remit payment to HDFC Bank Commercial Account.'
  },
  {
    id: 'INV-2026-003',
    invoiceNumber: 'INV-2026-003',
    client: 'Kavya Digital Media',
    clientEmail: 'sneha.nair@example.com',
    subtotal: 10909.09,
    taxRate: 10,
    taxAmount: 1090.91,
    totalAmount: 12000,
    issueDate: '2026-04-15',
    dueDate: '2026-05-01',
    status: 'Overdue',
    items: [
      { id: 'II-3', description: 'Q1 Security Audit Retainer & Flow Optimization', quantity: 1, unitPrice: 10909.09, total: 10909.09 }
    ],
    notes: 'Follow-up payment reminder notification issued.'
  },
  {
    id: 'INV-2026-004',
    invoiceNumber: 'INV-2026-004',
    client: 'OmniVance Global Logistics',
    clientEmail: 'rahul.verma@example.com',
    subtotal: 25454.55,
    taxRate: 10,
    taxAmount: 2545.45,
    totalAmount: 28000,
    issueDate: '2026-05-12',
    dueDate: '2026-06-10',
    status: 'Pending',
    items: [
      { id: 'II-4', description: 'Supply Chain Tracker Software & Edge Routers', quantity: 1, unitPrice: 25454.55, total: 25454.55 }
    ]
  }
];

export const initialExpenses: Expense[] = [
  { id: 'EXP-101', vendor: 'Amazon Web Services India', category: 'Infrastructure', amount: 14200, date: '2026-05-14', description: 'Production cloud cluster & PostgreSQL RDS hosting' },
  { id: 'EXP-102', vendor: 'Smartworks Business Spaces', category: 'Office & Rent', amount: 8500, date: '2026-05-01', description: 'Bangalore Tech Park HQ office space - May 2026' },
  { id: 'EXP-103', vendor: 'Google Ads & LinkedIn B2B', category: 'Marketing', amount: 6200, date: '2026-05-08', description: 'Enterprise B2B growth and outbound lead generation' },
  { id: 'EXP-104', vendor: 'Slack & GitHub Enterprise', category: 'Software & Tools', amount: 2400, date: '2026-05-03', description: 'Developer productivity tools and CI/CD seats' },
  { id: 'EXP-105', vendor: 'Air India & Taj Business Hotels', category: 'Travel', amount: 3100, date: '2026-05-11', description: 'Client on-site enterprise architecture review in Mumbai' }
];

export const initialEmployees: Employee[] = [
  {
    id: 'EMP-1001',
    name: 'Sanjeev',
    role: 'VP of Engineering',
    department: 'Engineering',
    email: 'nexusflow@gmail.com',
    phone: '+91 98450 22001',
    status: 'Active',
    salary: 2850000,
    joinedDate: '2023-03-01',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'EMP-1002',
    name: 'Priya Raman',
    role: 'Head of People & Operations',
    department: 'HR',
    email: 'priya.raman@example.com',
    phone: '+91 98450 22002',
    status: 'Active',
    salary: 2100000,
    joinedDate: '2023-06-15',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'EMP-1003',
    name: 'Karthik Raj',
    role: 'Senior Account Executive',
    department: 'Sales',
    email: 'karthik.raj@example.com',
    phone: '+91 98450 22003',
    status: 'Active',
    salary: 1950000,
    joinedDate: '2024-01-10',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'EMP-1004',
    name: 'Divya Krishnan',
    role: 'Lead UI/UX Architect',
    department: 'Product',
    email: 'divya.krishnan@example.com',
    phone: '+91 98450 22004',
    status: 'Active',
    salary: 1850000,
    joinedDate: '2023-09-01',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'EMP-1005',
    name: 'Vikram Mehta',
    role: 'Senior DevOps Architect',
    department: 'Engineering',
    email: 'vikram.mehta@example.com',
    phone: '+91 98450 22005',
    status: 'On Leave',
    salary: 2400000,
    joinedDate: '2024-04-01',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
  }
];

export const initialAttendance: AttendanceRecord[] = [
  { id: 'ATT-1001', employeeId: 'EMP-1001', employeeName: 'Arjun Sharma', date: '2026-05-18', checkIn: '08:55 AM', checkOut: '05:30 PM', hoursWorked: 8.58, status: 'Present' },
  { id: 'ATT-1002', employeeId: 'EMP-1002', employeeName: 'Priya Raman', date: '2026-05-18', checkIn: '09:02 AM', checkOut: '05:15 PM', hoursWorked: 8.21, status: 'Present' },
  { id: 'ATT-1003', employeeId: 'EMP-1003', employeeName: 'Karthik Raj', date: '2026-05-18', checkIn: '09:10 AM', checkOut: '05:45 PM', hoursWorked: 8.58, status: 'Present' },
  { id: 'ATT-1004', employeeId: 'EMP-1004', employeeName: 'Divya Krishnan', date: '2026-05-18', checkIn: '09:35 AM', checkOut: '06:00 PM', hoursWorked: 8.41, status: 'Late' },
  { id: 'ATT-1005', employeeId: 'EMP-1005', employeeName: 'Vikram Mehta', date: '2026-05-18', checkIn: null, checkOut: null, hoursWorked: 0, status: 'On Leave' }
];

export const initialOnboardingSteps: Record<OnboardingStepId, boolean> = {
  workspace: true,
  team: false,
  tools: false,
  modules: false,
};

export const initialFlows: AutomationFlow[] = [
  {
    id: 'FLW-101',
    name: 'High-Value Lead AI Qualification',
    description: 'Scores incoming CRM leads with FlowAI, routes hot leads to Account Executives, and sends instant WhatsApp welcome.',
    createdBy: 'Arjun Sharma',
    lastUpdated: '2026-05-18 14:20',
    active: true,
    published: true,
    aiEnabled: true,
    isDemo: true,
    runsCount: 342,
    nodes: [
      { id: 'n1', category: 'trigger', type: 'New Lead', label: 'New Lead Captured', description: 'Fires when a lead enters CRM', x: 80, y: 160, config: { source: 'All Channels' } },
      { id: 'n2', category: 'action', type: 'Trigger FlowAI', label: 'FlowAI Lead Scoring', description: 'Enrich & score intent 0-100', x: 370, y: 160, config: { model: 'FlowAI-Enterprise' } },
      { id: 'n3', category: 'condition', type: 'Lead Score', label: 'Score >= 80?', description: 'Branch hot vs warm leads', x: 660, y: 160, config: { operator: '>=', threshold: '80' } },
      { id: 'n4', category: 'action', type: 'Assign Employee', label: 'Assign Senior AE', description: 'Route to Karthik Raj', x: 960, y: 70, config: { assignee: 'Karthik Raj' } },
      { id: 'n5', category: 'action', type: 'Send Email', label: 'Send Nurture Sequence', description: 'Automated product overview', x: 960, y: 250, config: { template: 'Enterprise Nurture' } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n3' },
      { id: 'e3', source: 'n3', target: 'n4', label: 'Hot (Yes)' },
      { id: 'e4', source: 'n3', target: 'n5', label: 'Nurture (No)' },
    ],
  },
  {
    id: 'FLW-102',
    name: 'Order Fulfillment & Invoice Dispatch',
    description: 'Automatically generates finance invoice and notifies warehouse operations when a new order is placed.',
    createdBy: 'Priya Raman',
    lastUpdated: '2026-05-16 09:45',
    active: true,
    published: true,
    aiEnabled: false,
    isDemo: true,
    runsCount: 189,
    nodes: [
      { id: 'n1', category: 'trigger', type: 'New Order', label: 'New Order Confirmed', description: 'Triggers on checkout completion', x: 100, y: 140, config: { minAmount: '0' } },
      { id: 'n2', category: 'action', type: 'Create Task', label: 'Create Fulfillment Task', description: 'Assign to Operations queue', x: 400, y: 140, config: { queue: 'Warehouse Ops' } },
      { id: 'n3', category: 'action', type: 'Send Email', label: 'Dispatch PDF Invoice', description: 'Send receipt to client email', x: 700, y: 140, config: { template: 'Order Invoice' } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n3' },
    ],
  },
  {
    id: 'FLW-103',
    name: 'WhatsApp VIP Concierge Routing',
    description: 'Detects VIP customer messages, triggers AI sentiment check, and requests human approval for SLA escalation.',
    createdBy: 'Karthik Raj',
    lastUpdated: '2026-05-12 17:10',
    active: false,
    published: false,
    aiEnabled: true,
    isDemo: true,
    runsCount: 64,
    nodes: [
      { id: 'n1', category: 'trigger', type: 'Incoming Message', label: 'Incoming WhatsApp', description: 'Monitors VIP support line', x: 100, y: 160, config: { channel: 'WhatsApp' } },
      { id: 'n2', category: 'condition', type: 'Customer Status', label: 'Is Active Enterprise?', description: 'Check account tier', x: 400, y: 160, config: { status: 'Active' } },
      { id: 'n3', category: 'other', type: 'Human Approval', label: 'Approve SLA Escalation', description: 'Wait for manager sign-off', x: 700, y: 160, config: { approver: 'VP Ops' } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n3', label: 'VIP' },
    ],
  }
];

export function getStoredData<T>(key: string, defaultValue: T): T {
  try {
    const item = window.localStorage.getItem(key);
    if (!item) return defaultValue;
    return JSON.parse(item);
  } catch {
    return defaultValue;
  }
}

export function setStoredData<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Failed to store key ${key}`, error);
  }
}
