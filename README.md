# FitDesk

**Personal Training Studio Management System**

FitDesk is a database-driven web application designed to help small personal-training studios manage their daily operations in one place. It replaces disconnected spreadsheets, paper records, and text-message coordination with a centralized system for managing clients, trainers, services, sessions, memberships, program enrollments, invoices, and payments.

## Project Overview

FitDesk provides a centralized interface for studio administrators to manage business operations and access information stored in a relational database.

**Technology Stack**

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend and Database:** Supabase, PostgreSQL
- **Authentication:** Supabase Auth
- **Database Access:** Supabase JavaScript client and Row Level Security (RLS)
- **Icons:** Lucide React
- **Deployment:** Vercel (planned)

## Main Features

| Module      | Functionality                                                                                                  |
| ----------- | -------------------------------------------------------------------------------------------------------------- |
| Dashboard   | Displays studio statistics, revenue collected, outstanding invoices, active memberships, and upcoming sessions |
| Clients     | Register, search, edit, and delete client records                                                              |
| Trainers    | Register, search, and edit trainer records                                                                     |
| Services    | Create, edit, search, filter, and deactivate studio services                                                   |
| Sessions    | Schedule and edit sessions, manage client bookings, and track attendance                                       |
| Programs    | Create, edit, and deactivate training programs                                                                 |
| Enrollments | Enroll clients in programs, update enrollment details, and track status                                        |
| Memberships | Create and manage memberships, dates, renewal settings, and status                                             |
| Invoices    | Create and edit invoices, manage line items, and record payments                                               |

## Database Design

FitDesk uses a PostgreSQL relational database hosted on Supabase.

The database contains the following primary tables:

- `profiles` — application user profiles and roles
- `clients` — client information
- `client_phone_numbers` — client contact numbers
- `trainers` — trainer information
- `specialities` — available trainer specialities
- `trainer_specialities` — trainer-to-speciality relationships
- `services` — services offered by the studio
- `programs` — training programs
- `enrollments` — client program enrollments
- `memberships` — client memberships
- `sessions` — scheduled training sessions
- `session_clients` — clients booked into sessions
- `trainer_availability` — trainer availability schedules
- `invoices` — client invoices
- `invoice_line_items` — individual invoice charges
- `payments` — payment records

The schema uses primary keys, foreign keys, unique constraints, check constraints, and database triggers to maintain data integrity.

### Important Database Features

- A many-to-many relationship between clients and sessions through `session_clients`.
- A many-to-many relationship between trainers and specialities through `trainer_specialities`.
- Client enrollment records connecting clients to programs.
- Invoice line items connected to invoices.
- Payment records connected to invoices.
- Database triggers that recalculate invoice totals when line items change.
- Database triggers that update invoice payment status based on completed payments.
- Constraints that prevent overlapping scheduled sessions for a trainer.
- Booking capacity validation based on the service's capacity.
- Trainer availability overlap prevention.
- A `v_session_details` view that combines session and service information.

## Course Database Requirements

The project is designed to demonstrate the database concepts covered in COSC 3337.

| Requirement                                | Implementation / Evidence                                                                        |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Relational database with multiple entities | 16 interconnected application tables                                                             |
| Primary and foreign keys                   | Implemented throughout the schema                                                                |
| One-to-many relationships                  | Examples include clients and invoices, invoices and line items                                   |
| Many-to-many relationships                 | `session_clients` and `trainer_specialities`                                                     |
| Constraints                                | Foreign keys, uniqueness, checks, and date validation                                            |
| Database triggers                          | Invoice total recalculation, payment status updates, booking validation, and capacity validation |
| Database view                              | `public.v_session_details`, used by the application                                              |
| Reproducible sample data                   | `supabase/seed.sql`                                                                              |
| Nontrivial SQL queries                     | Query evidence and requirement mapping should be included in the SQL deliverables                |

### Required SQL Query Demonstrations

The SQL submission should document at least eight nontrivial queries collectively demonstrating:

1. Outer joins
2. `GROUP BY` with `HAVING`
3. A subquery in `WHERE`
4. A subquery in `FROM`
5. A subquery in `SELECT`
6. `UNION`
7. `INTERSECT`
8. `EXCEPT`

The final SQL appendix should identify the corresponding query for each requirement.

## Running the Project

### Prerequisites

- Node.js and npm
- A Supabase project
- Git

### 1. Clone the repository

```bash
git clone <repository-url>
cd FitDesk-demo
```

### 2. Configure the frontend

```bash
cd web
npm install
```

Create a `.env.local` file inside the `web` directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Use the values from your Supabase project's API settings. Never commit private keys or `.env.local` to GitHub.

### 3. Start the development server

```bash
npm run dev
```

Open:

`http://localhost:3000`

### 4. Database setup

The database schema and seed script are located in the repository's `supabase` directory.

Set up the schema in a clean Supabase project before running the seed script. The seed script is intended for reproducible setup; do not run it against an already populated database without first checking for duplicate data.

## Security

FitDesk uses Supabase Auth for authentication and PostgreSQL Row Level Security policies to control access to database records.

The application supports three intended roles:

- **Administrator:** Manages studio operations.
- **Trainer:** Accesses permitted trainer and session information.
- **Client:** Accesses permitted personal information and bookings.

Database policies enforce access restrictions independently of the frontend.

## Project Deliverables

The project submission should include:

- Source code and GitHub repository
- Database schema and ER diagram
- Reproducible seed data
- SQL query demonstrations
- Database view and trigger implementations
- Screenshots of the application
- Project report and presentation

## Team Contributions

Add each team member's name and specific contributions here before submission.

## Authors

- Prince Kuvenga
- Dream Aristhene
- Emiliano Luna
- Daniel Amazon

**Course:** COSC 3337 — Fall 2026

---

_FitDesk — Bringing personal training studio operations together in one place._

End of Document
