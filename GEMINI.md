# Project Overview

**App Name**: INI Content Sandbox (Placeholder)  
**Description**: A full-stack SaaS client dashboard designed for a content writing business. The application provides clients with a beautiful, premium, dark-themed dashboard to view their content orders, request revisions, make new orders, and monitor productivity metrics.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: TailwindCSS v4 with pure CSS variables for theming (`globals.css`)
- **Icons**: `lucide-react`
- **Charts / UI**: Replicated using native CSS/SVG mockups
- **Database/Auth (Planned)**: Supabase
- **Hosting (Planned)**: Netlify

---

## What We've Built So Far (Phases 1 & 2)

We successfully bootstrapped the Next.js application and completely built the client-side UI routes based on a provided screenshot. The current state is purely front-end components using mock data.

### Pages & Routes Implemented
1. `/dashboard` - **Overview Page**. Features a complex layout with:
   - Stats cards for Customer and Product metrics (with mock sparklines/charts).
   - A large interactive "Projects Timeline" widget.
   - We modified the timeline legend ("Customer", "Product", "Web") to act as interactive view toggles. We also added a **"New Option"** tab that dynamically swaps the timeline out for a detailed Table View.
2. `/dashboard/orders` - **Orders List**. A tracking table with status badges and search/filtering UI.
3. `/dashboard/orders/new` - **Create Order Form**. A comprehensive multi-step style form for clients to submit new content requests (type, word count, details, tone, attachments).
4. `/dashboard/settings` - **Settings Page**. Navigation layout for Profile, Notifications, Security, and Billing, alongside a functional-looking profile edit form.
5. `/dashboard/notifications` - **Notifications Center**. Dynamic list of urgent/success notifications with read states and color-coded indicators.
6. **Shared Layout** (`/dashboard/layout.tsx`): 
   - A fixed, icon-based Sidebar navigation area.
   - A topbar with user profile, Search, and quick action pills.

---

## Instructions for Future AI Models

If you are picking up this project, you are currently entering **Phase 3 & Phase 4**.

### Next Immediate Steps:

**1. Interactivity & State (Phase 3)**
- The UI is mostly static. You need to create a global or robust local state for the Mock Data layer so that the forms actually work before hooking up a database.
- For example, filling out `/dashboard/orders/new` should temporarily push a new order object to the Orders List. 

**2. Supabase Database & Authentication (Phase 4)**
- Set up a Supabase project.
- Implement `@supabase/ssr` to protect the `/dashboard` routes.
- Create the schema (Profiles, Orders, order_revisions, Notifications) and setup Row Level Security (RLS).
- Replace the Next.js mock data arrays with actual server-side data fetching and client-side mutations using Server Actions or Supabase queries.

**3. Landing page (Phase 5)**
- Build out the `/` root route as a marketing landing page that funnels users into `/sign-up`.

### Design Guidelines
- The user enforces a **strict premium aesthetic**. Maintain the dark-themed sleek UI.
- Brand Colors: Background (`#0a0a0a`), Cards (`#151515`), Neon Green (`#b3f02d`), Orange (`#f68b1e`), Red (`#ff4d4f`).
- When implementing buttons, forms, or tables, always reuse the Tailwind aesthetics established in Phase 2 components. Use absolute paths to refer to the existing code files for inspiration.
