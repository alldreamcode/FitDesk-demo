# FitDesk Frontend — Developer Guide

This folder contains the FitDesk web application, built with Next.js, TypeScript, Tailwind CSS, and Supabase.

The frontend provides an administrative interface for managing a personal-training studio. It reads and writes data directly to the Supabase PostgreSQL database.

## 1. Technology

| Technology         | Purpose                                |
| ------------------ | -------------------------------------- |
| Next.js App Router | Application routing and page rendering |
| React              | UI components and interactive forms    |
| TypeScript         | Type safety                            |
| Tailwind CSS       | Styling                                |
| Supabase           | Database and authentication            |
| `@supabase/ssr`    | Supabase browser and server clients    |
| `lucide-react`     | Icons                                  |

## 2. Setup

### Requirements

- Node.js
- npm
- Access to the FitDesk Supabase project

### Install dependencies

From this directory:

```bash
npm install
```

### Environment variables

Create `.env.local` in the same directory as `package.json`.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Get these values from the Supabase project's API settings.

Do not commit `.env.local` or expose a Supabase secret/service-role key in frontend code.

### Run locally

```bash
npm run dev
```

Open `http://localhost:3000`.

Other useful commands:

```bash
npm run build
npm run lint
```

## 3. How the Frontend Works

The application uses the Next.js App Router.

Most management pages are server components. They retrieve data from Supabase and pass it to client components when interactive functionality is needed.

Client components handle actions such as:

- Opening and closing modals
- Form input and validation
- Searching and filtering
- Inserting records
- Updating records
- Deleting records
- Refreshing page data after changes

### Supabase clients

Two Supabase clients are configured.

**Browser client**

Location:

`src/lib/supabase/client.ts`

Used by client components for browser-side operations such as form submissions and record updates.

Import:

```tsx
import { createClient } from "@/lib/supabase/client";
```

**Server client**

Location:

`src/lib/supabase/server.ts`

Used by server components to access Supabase while rendering pages. It uses Next.js cookies to maintain the authentication session.

Import:

```tsx
import { createClient } from "@/lib/supabase/server";
```

Because the server client is asynchronous, use:

```tsx
const supabase = await createClient();
```

### Authentication and protected routes

- `/login` contains the login form.
- `/dashboard` is the main application landing page.
- The dashboard layout checks the authenticated user.
- Unauthenticated users are redirected to `/login`.
- The logout button signs out through Supabase Auth.

The application uses Supabase Auth profiles and database RLS policies to enforce access.

## 4. Application Pages and Supabase Tables

The following table explains which database tables each frontend module interacts with.

| Page        | Supabase tables / views                                                                       | Available actions                                                            |
| ----------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Dashboard   | `clients`, `trainers`, `sessions`, `memberships`, `invoices`, `payments`, `v_session_details` | View studio statistics, revenue, outstanding balances, and upcoming sessions |
| Clients     | `clients`                                                                                     | Add, edit, delete, search                                                    |
| Trainers    | `trainers`                                                                                    | Add, edit, search                                                            |
| Services    | `services`                                                                                    | Add, edit, search, filter, activate/deactivate                               |
| Sessions    | `sessions`, `session_clients`, `trainers`, `services`, `clients`, `v_session_details`         | Schedule, edit, book clients, remove bookings, update attendance             |
| Programs    | `programs`                                                                                    | Add, edit, activate/deactivate                                               |
| Enrollments | `enrollments`, `clients`, `programs`                                                          | Add, edit, search, filter by status                                          |
| Memberships | `memberships`, `clients`                                                                      | Add, edit, manage renewal and status                                         |
| Invoices    | `invoices`, `invoice_line_items`, `payments`, `clients`                                       | Create, edit, add/remove invoice items, record/manage payments               |

### Important database behavior

Some operations are controlled by database constraints and triggers:

- A client cannot be deleted if related records prevent deletion through foreign-key restrictions.
- A trainer cannot be scheduled for overlapping sessions.
- Session bookings are checked against service capacity.
- Only valid future scheduled sessions can accept bookings according to the booking validation rule.
- Invoice totals are recalculated when line items change.
- Invoice payment status is recalculated based on completed payments.

If an operation violates a database rule, Supabase returns an error. The frontend should display a useful error rather than silently ignoring it.

## 5. Important Frontend Structure

The main application code is organized as follows:

```text
web/
├── src/
│   ├── app/
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/
│   │   │   ├── clients/
│   │   │   ├── trainers/
│   │   │   ├── services/
│   │   │   ├── sessions/
│   │   │   ├── programs/
│   │   │   ├── enrollments/
│   │   │   ├── memberships/
│   │   │   └── invoices/
│   │   ├── login/
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── dashboard/
│   │   ├── clients/
│   │   ├── trainers/
│   │   ├── services/
│   │   ├── sessions/
│   │   ├── programs/
│   │   ├── enrollments/
│   │   ├── memberships/
│   │   └── invoices/
│   │
│   └── lib/
│       ├── supabase/
│       │   ├── client.ts
│       │   └── server.ts
│       └── dashboard.ts
│
├── public/
├── package.json
└── .env.local
```

The `(dashboard)` directory is a Next.js route group. It allows management pages to share a layout without adding `dashboard` to every URL.

For example, the clients page is available at `/clients`, not `/dashboard/clients`.

## 6. Adding a New Feature

When adding a new management module, follow the existing structure:

1. Create a route folder under `src/app/(dashboard)/`.
2. Create a `page.tsx` server component.
3. Fetch the required Supabase data.
4. Create interactive components under `src/components/`.
5. Use the browser Supabase client for client-side operations.
6. Refresh the page after successful changes.
7. Add the page to the sidebar navigation.
8. Check the relevant database constraints and RLS policies.

### Example: Fetching records

```tsx
import { createClient } from "@/lib/supabase/server";

export default async function ExamplePage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("clients")
    .select("id, full_name, email")
    .order("full_name");

  if (error) {
    throw new Error("Could not load clients.");
  }

  return <div>{/* Render data here */}</div>;
}
```

### Example: Inserting a record

```tsx
const supabase = createClient();

const { error } = await supabase.from("clients").insert({
  full_name: "Example Client",
  email: "example@email.com",
});

if (error) {
  setError(error.message);
  return;
}

router.refresh();
```

This example is for a client component using the browser Supabase client.

## 7. Working with Supabase

When querying related data, the project sometimes retrieves tables separately and combines the results in the frontend. This avoids unnecessary complexity with relationship inference.

For example, the Sessions page retrieves sessions, trainers, services, and clients separately.

The Sessions and Dashboard pages also use the database view:

`public.v_session_details`

This view combines session information with service details.

Always check the database schema before changing a query. Column names, data types, constraints, and RLS policies must match the existing database.

## 8. Authentication and Access Control

The intended application roles are:

- `admin`
- `trainer`
- `client`

New authenticated profiles receive the default client role through the database profile trigger. Administrators and other roles must be assigned appropriately.

RLS policies are configured in Supabase. Adding a button or hiding a page in the frontend does not replace database authorization.

If a query returns no records or a permission error, check:

1. Is the user signed in?
2. Does the user have the expected role?
3. Does the relevant RLS policy permit the operation?
4. Does the record satisfy the database constraints?

## 9. Design Conventions

- Use the existing dark black/gray visual theme.
- Use Tailwind CSS for styling.
- Use Lucide React for icons.
- Keep management pages consistent.
- Reuse existing modal, search, and directory patterns where practical.
- Display useful error messages for failed database operations.
- Avoid exposing private credentials in browser code.

## 10. Before Submitting Changes

Run:

```bash
npm run lint
npm run build
```

Check the application locally and test any changed functionality.

Do not commit:

- `.env.local`
- `node_modules/`
- `.next/`
- Build output
- Private Supabase credentials

Commit the source code and lockfile so teammates can install the same dependencies.

---

**FitDesk Frontend**

Next.js + TypeScript + Supabase
