# NexusFlow – Backend Audit & Commercial SaaS Architecture Plan

## Phase 1: Current Repository Audit

### 1. Fully Implemented (Frontend + Local Persistence)
- **React + Vite + TypeScript SPA** (`src/App.tsx`, `src/context/DataContext.tsx`).
- **Authentication Context** (`src/context/AuthContext.tsx`): Supports Supabase email/password auth (`signInWithPassword`, `signUp`, `signOut`) when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are configured, with automatic local demo fallback.
- **Core Business Modules (Client-side `localStorage` persistence via `src/lib/storage.ts`)**:
  - CRM Leads, Customers, Sales Pipeline (`LeadsPage.tsx`, `CustomersPage.tsx`, `SalesPipelinePage.tsx`)
  - Inventory & Orders (`ProductsPage.tsx`, `OrdersPage.tsx`)
  - Finance (`InvoicesPage.tsx`, `ExpensesPage.tsx`)
  - HR & Attendance (`EmployeesPage.tsx`, `AttendancePage.tsx`)
  - Visual Workflow Builder & Automations (`AutomationsPage.tsx`, `WorkflowBuilderPage.tsx`)

### 2. Partially Implemented
- **Supabase Integration** (`src/lib/supabase.ts`): Currently initializes `@supabase/supabase-js` for Auth only. Business entities (`leads`, `orders`, `invoices`, `flows`) are not yet persisted to PostgreSQL tables.
- **FlowAI Copilot** (`src/pages/FlowAIPage.tsx`, `src/components/ai/FlowAIChat.tsx`): Uses client-side rule engine or browser-stored `VITE_GEMINI_API_KEY`.

### 3. Frontend-Only / Missing Backend Functionality
- **Multi-Tenant Database & RLS**: No PostgreSQL schema yet for `organizations`, `workspaces`, `organization_memberships`, `role_permissions`, or tenant-isolated business tables.
- **Industry-Specific Modules**: Missing dedicated backend models for IT (Projects, Sprints, Tasks, Time Entries), Digital Agencies (Campaigns, Client Onboarding, Retainers), and Education (Students, Admissions, Faculty, Courses, Fees, Timetables).
- **Subscription & Payment System**: No Stripe or Razorpay server-side checkout, webhook signature verification, or idempotency handling.
- **Server-Side AI Proxy & Credit Metering**: No backend proxy for Gemini/OpenAI or atomic monthly credit deduction.
- **Integration Marketplace**: No OAuth state validation, encrypted token storage, or provider sync workers.
- **Automation Execution Engine**: Workflow Builder saves graph definitions locally and runs dry-run validation previews; live background execution queue (`automation_jobs`) is not yet deployed.
- **Super Admin Panel**: Not yet implemented.

### 4. Security Gaps Identified
- **Client-side AI Key Exposure**: `VITE_GEMINI_API_KEY` in `.env.example` and `localStorage` exposes API keys to the browser. Must move to server-side Edge Functions / API routes.
- **Frontend Tenant Context**: `organizationId` is currently stored in client `User` state without server-side membership verification. Must enforce Supabase Row-Level Security (RLS) backed by `organization_memberships`.

---

## Phased Implementation Roadmap

1. **Phase 2 – Multi-Tenant Core & RLS** (`supabase/migrations/001_multi_tenant_saas.sql`):
   - `organizations`, `workspaces`, `organization_memberships`, `audit_logs`, and tenant-scoped `leads`, `customers`, `projects`, `sprints`, `tasks`, `campaigns`, `students`, `courses`, `invoices`, `automations`.
   - RLS policies verifying `auth.uid()` membership in `organization_memberships` for every query.
2. **Phase 3 – Industry Workspaces**:
   - Configurable `industry_type` (`it_company` | `digital_agency` | `education`) per organization enabling industry-specific modules without mixing unrelated data.
3. **Phase 4 – Billing (Stripe & Razorpay)**:
   - Server-side Edge Functions for checkout sessions, webhook signature verification (`stripe-signature`, `x-razorpay-signature`), and idempotent `webhook_events` deduplication.
4. **Phase 5 & 6 – Centralized AI Proxy & Atomic Credit Metering**:
   - Unified `ai-gateway` Edge Function supporting Google Gemini and OpenAI adapters, atomic PostgreSQL `deduct_ai_credits(org_id, amount)` RPC, and monthly reset cron.
5. **Phase 7 & 8 – Integrations Marketplace & Event-Driven Automation Engine**:
   - Encrypted OAuth credentials table (`pgsodium` / Vault), state validation, and `automation_jobs` worker queue.
6. **Phase 9–12 – Notifications, Super Admin Console & Automated Test Suite**.
