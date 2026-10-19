# FitDesk — Studio Management Demo

FitDesk is a studio management application concept designed for small personal training businesses. It aims to help studio owners manage clients, trainers, training sessions, memberships, billing, and business analytics in one place.

**Project status:** Frontend demo for a project pitch. This version uses mock data and is intended to demonstrate the proposed interface and workflows.

## Features

- **Owner dashboard:** Overview of revenue, active members, completed sessions, outstanding invoices, and studio activity.
- **Client management:** Browse and search demo clients, view membership details, and review client statuses.
- **Trainer management:** View trainer specialties, session counts, revenue, and monthly targets.
- **Schedule preview:** Navigation for upcoming scheduling and appointment management features.
- **Billing preview:** Planned invoice, payment, and membership management interface.
- **Analytics preview:** Planned studio performance and business insights.
- **Role switcher:** Preview the interface as an owner, trainer, or client.
- **Interactive demo controls:** Filter data, dismiss alerts, expand session lists, and export trainer report data to CSV.

## Technology Stack

- [Next.js](https://nextjs.org/) — React framework
- [React](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript
- [Tailwind CSS](https://tailwindcss.com/) — Styling
- [Lucide React](https://lucide.dev/) — Icons
- [Recharts](https://recharts.org/) — Charts and data visualization

## Prerequisites

Before running the application, install:

- [Node.js](https://nodejs.org/) — Use a current LTS version.
- npm — Included with Node.js.
- Git, if you want to clone the repository.

## Run Locally

### 1. Get the project

If you have already downloaded or cloned the repository, open a terminal in the project directory.

Otherwise, clone the repository:

```bash
git clone https://github.com/alldreamcode/FitDesk-demo.git
cd FitDesk-demo/fitdesk
```

If you are working from a separately created Next.js project, navigate to that project's root directory instead.

### 2. Install dependencies

```bash
npm install
```

Install the dashboard libraries if they are not already listed in `package.json`:

```bash
npm install lucide-react recharts
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Open FitDesk

Visit the following address in your browser:

**http://localhost:3000**

Keep the terminal running while you use the application. To stop the development server, press `Ctrl + C` in the terminal.

## Demo Data and Limitations

This version is designed for demonstrating the FitDesk concept during a project pitch.

- **Mock data only:** Client names, trainer records, revenue figures, memberships, and session information are sample data defined in the frontend.
- **No backend:** The application does not currently connect to a production database or server-side API.
- **No real authentication:** The role switcher changes the displayed demo experience; it does not authenticate users or enforce permissions.
- **Limited workflows:** Some screens and controls are previews or placeholders for functionality planned for future development.
- **No real payments:** Billing figures do not represent actual transactions, and the application does not process payments.
- **Temporary interactions:** Changes made through demo controls generally exist only in the current browser session and are not saved to a database.
- **CSV export:** The trainer report can be exported using the available mock trainer data.

Do not enter real customer information, payment details, passwords, or other sensitive information into this demo.

## Proposed Future Development

The proposed full application may include:

- Identifying clients who have been inactive for 30 days or more.
- Comparing trainer revenue against individual targets.
- Checking trainer specialties and date availability.
- Finding clients who trained with one trainer but not another.
- Identifying memberships expiring within 14 days.
- Viewing a client's session history, programs, invoices, payments, and outstanding balance.
- Analyzing the busiest and least busy weekly time slots.
- Calculating session cancellation and no-show percentages.
- Identifying purchased services or programs that have not been scheduled or started.
- Monitoring group-class attendance against class capacity.

These are proposed workflows; they should not be assumed to be implemented in the current demo.

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── app-shell.tsx
│   ├── sidebar.tsx
│   ├── topbar.tsx
│   └── dashboard/
│       ├── owner-dashboard.tsx
│       └── metric-card.tsx
└── lib/
    └── mock-data.ts
```

## Troubleshooting

**The `npm` command is not recognized**

Install Node.js from [nodejs.org](https://nodejs.org/), restart your terminal, and verify the installation:

```bash
node -v
npm -v
```

**The application cannot find a dependency**

Run:

```bash
npm install
npm install lucide-react recharts
```

**Port 3000 is already in use**

Stop the other development server or run:

```bash
npm run dev -- -p 3001
```

Then visit `http://localhost:3001`.

**Changes are not appearing**

Save your files and refresh the browser. If necessary, stop the server with `Ctrl + C` and restart it using `npm run dev`.

## Disclaimer

FitDesk is a demonstration project created to present a proposed studio management solution. It is not a finished production system. All sample business records and financial figures are illustrative and should not be interpreted as real operational data.
