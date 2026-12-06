export const instant = false;
import { connection } from "next/server";
import Link from "next/link";
import { getDashboardStats } from "@/lib/dashboard";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default async function DashboardPage() {
  await connection();
  const stats = await getDashboardStats();

  const statCards = [
    {
      label: "Total Clients",
      value: stats.clients,
      description: "Registered clients",
    },
    {
      label: "Active Trainers",
      value: stats.trainers,
      description: "Registered trainers",
    },
    {
      label: "Today's Sessions",
      value: stats.sessionsToday,
      description: "Scheduled for today",
    },
    {
      label: "Active Memberships",
      value: stats.activeMemberships,
      description: "Currently active",
    },
    {
      label: "Revenue Collected",
      value: currency.format(stats.revenueCollected),
      description: "From completed payments",
    },
    {
      label: "Outstanding",
      value: currency.format(stats.outstandingAmount),
      description: `${stats.outstandingInvoices} unpaid invoices`,
    },
  ];

  const quickActions = [
    { label: "Add a client", href: "/clients" },
    { label: "Schedule a session", href: "/sessions" },
    { label: "Create an invoice", href: "/invoices" },
    { label: "Manage memberships", href: "/memberships" },
  ];

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm text-gray-400">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Welcome back, Admin
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Here's what's happening at your studio today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-white/10 bg-[#141414] p-5"
          >
            <p className="text-sm text-gray-400">{stat.label}</p>
            <p className="mt-3 text-2xl font-semibold">{stat.value}</p>
            <p className="mt-2 text-xs text-gray-500">{stat.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#141414] p-6 xl:col-span-2">
          <div className="mb-5">
            <h2 className="text-lg font-medium">Upcoming Sessions</h2>
            <p className="mt-1 text-sm text-gray-500">
              Your next scheduled studio sessions.
            </p>
          </div>

          {stats.upcomingSessions.length === 0 ? (
            <div className="rounded-lg border border-dashed border-white/10 p-8 text-center">
              <p className="text-sm text-gray-500">
                No upcoming sessions scheduled.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {stats.upcomingSessions.map((session) => (
                <div
                  key={session.session_id}
                  className="grid grid-cols-1 gap-3 rounded-lg border border-white/10 p-4 sm:grid-cols-3 sm:items-center"
                >
                  <div>
                    <p className="font-medium">{session.service_name}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {new Date(session.start_time).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        },
                      )}
                    </p>
                  </div>

                  <div className="text-sm text-gray-400 sm:text-center">
                    {new Date(session.start_time).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </div>

                  <span className="w-fit rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300 sm:justify-self-end">
                    {session.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          <Link
            href="/sessions"
            className="mt-5 inline-block text-sm text-gray-300 transition hover:text-white"
          >
            View all sessions →
          </Link>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#141414] p-6">
          <h2 className="text-lg font-medium">Quick Actions</h2>
          <p className="mt-1 text-sm text-gray-500">Common studio tasks.</p>

          <div className="mt-5 space-y-3">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="block rounded-lg border border-white/10 px-4 py-3 text-sm text-gray-300 transition hover:border-white/30 hover:bg-white/5"
              >
                {action.label}
                <span className="float-right text-gray-500">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
