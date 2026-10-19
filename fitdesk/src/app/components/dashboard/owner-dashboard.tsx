"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  DollarSign,
  Download,
  MoreHorizontal,
  Plus,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  alerts,
  clients,
  formatCurrency,
  revenueByMonth,
  trainers,
  upcomingSessions,
  weeklySessions,
} from "@/lib/mock-data";
import type { UserRole } from "@/lib/mock-data";
import MetricCard from "./metric-card";

type Props = {
  role: UserRole;
};

type Range = "6 months" | "3 months" | "30 days";

const rangeOptions: Range[] = ["6 months", "3 months", "30 days"];

const chartTooltipStyle = {
  backgroundColor: "#202620",
  border: "1px solid #35412c",
  borderRadius: "12px",
  color: "#f1f4ef",
  fontSize: "12px",
};

export default function OwnerDashboard({ role }: Props) {
  const [range, setRange] = useState<Range>("6 months");
  const [showAllSessions, setShowAllSessions] = useState(false);
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);
  const [clientFilter, setClientFilter] = useState<
    "All" | "At risk" | "Expired"
  >("All");

  const chartData = useMemo(() => {
    if (range === "30 days") {
      return revenueByMonth.slice(-1).map((item) => ({
        ...item,
        month: "This month",
      }));
    }

    if (range === "3 months") return revenueByMonth.slice(-3);

    return revenueByMonth;
  }, [range]);

  const visibleAlerts = alerts.filter(
    (alert) => !dismissedAlerts.includes(alert.title),
  );

  const visibleClients = clients.filter((client) =>
    clientFilter === "All" ? true : client.status === clientFilter,
  );

  const sessionsToShow = showAllSessions
    ? upcomingSessions
    : upcomingSessions.slice(0, 3);

  const handleExport = () => {
    const rows = [
      ["Trainer", "Specialty", "Sessions", "Revenue", "Target"],
      ...trainers.map((trainer) => [
        trainer.name,
        trainer.specialty,
        String(trainer.sessions),
        String(trainer.revenue),
        String(trainer.target),
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${value.replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");

    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "fitdesk-trainer-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (role === "Trainer") {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm text-[#8f9a90]">Your workspace</p>
          <h2 className="mt-1 text-2xl font-semibold">Trainer overview</h2>
          <p className="mt-2 text-sm text-[#9ca79d]">
            Preview your daily schedule and performance as a trainer.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <MetricCard
            label="Sessions this month"
            value="86"
            change="+12%"
            positive
            icon={CalendarDays}
            description="vs. last month"
          />
          <MetricCard
            label="Assigned clients"
            value="24"
            change="+3"
            positive
            icon={Users}
            description="this month"
          />
          <MetricCard
            label="Session completion"
            value="94%"
            change="+2.4%"
            positive
            icon={CheckCircle2}
            description="vs. last month"
          />
        </div>

        <Panel title="Today's schedule" subtitle="Your next training sessions">
          <div className="space-y-3">
            {upcomingSessions.map((session) => (
              <div
                key={`${session.time}-${session.client}`}
                className="flex flex-wrap items-center gap-3 rounded-xl border border-[#2a322b] bg-[#151a15] p-4"
              >
                <div className="rounded-lg bg-[#232c20] p-2 text-[#c6f36b]">
                  <Clock3 size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{session.client}</p>
                  <p className="mt-1 text-xs text-[#8f9a90]">
                    {session.service}
                  </p>
                </div>
                <span className="text-xs text-[#c6f36b]">{session.time}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    );
  }

  if (role === "Client") {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm text-[#8f9a90]">Your fitness journey</p>
          <h2 className="mt-1 text-2xl font-semibold">Welcome back, Ava</h2>
          <p className="mt-2 text-sm text-[#9ca79d]">
            Here's a look at your training and membership.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <MetricCard
            label="Sessions this month"
            value="8"
            change="+2"
            positive
            icon={Activity}
            description="vs. last month"
          />
          <MetricCard
            label="Sessions remaining"
            value="4"
            change="Active"
            positive
            icon={CalendarDays}
            description="in your package"
          />
          <MetricCard
            label="Membership"
            value="Premium"
            change="Active"
            positive
            icon={CheckCircle2}
            description="Renews Nov 12"
          />
        </div>

        <Panel title="Upcoming sessions" subtitle="Your next appointments">
          {upcomingSessions.slice(0, 2).map((session) => (
            <div
              key={session.time}
              className="mb-3 flex items-center gap-3 rounded-xl border border-[#2a322b] p-4"
            >
              <div className="rounded-lg bg-[#232c20] p-3 text-[#c6f36b]">
                <CalendarDays size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{session.service}</p>
                <p className="mt-1 text-xs text-[#8f9a90]">
                  {session.trainer} · {session.time}
                </p>
              </div>
              <span className="rounded-lg bg-[#24331c] px-2 py-1 text-xs text-[#c6f36b]">
                Booked
              </span>
            </div>
          ))}
          <button
            onClick={() =>
              window.alert("Demo: booking flow will be added next.")
            }
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-[#c6f36b] px-4 py-2.5 text-sm font-semibold text-[#151a10] hover:bg-[#d5fa88]"
          >
            <Plus size={16} /> Book a session
          </button>
        </Panel>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-[#8f9a90]">Sunday, October 18, 2026</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
            Good evening, Jordan <span className="text-[#c6f36b]">✳</span>
          </h2>
          <p className="mt-2 text-sm text-[#9ca79d]">
            Here's what's happening at your studio today.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2a322b] px-3.5 py-2.5 text-sm font-medium text-[#d3d9d2] hover:bg-[#202620]"
          >
            <Download size={16} /> Export report
          </button>
          <button
            onClick={() =>
              window.alert("Demo: new session form will be added next.")
            }
            className="inline-flex items-center gap-2 rounded-xl bg-[#c6f36b] px-3.5 py-2.5 text-sm font-semibold text-[#151a10] hover:bg-[#d5fa88]"
          >
            <Plus size={16} /> New session
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Monthly revenue"
          value="$24,850"
          change="+14.8%"
          positive
          icon={DollarSign}
          description="vs. last month"
        />
        <MetricCard
          label="Active members"
          value="148"
          change="+8.2%"
          positive
          icon={Users}
          description="vs. last month"
        />
        <MetricCard
          label="Sessions completed"
          value="186"
          change="+6.4%"
          positive
          icon={Activity}
          description="this month"
        />
        <MetricCard
          label="Outstanding invoices"
          value="$2,460"
          change="-8.1%"
          positive
          icon={Wallet}
          description="vs. last month"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,1fr)]">
        <Panel
          title="Revenue overview"
          subtitle="Revenue performance across your studio"
          action={
            <select
              value={range}
              onChange={(event) => setRange(event.target.value as Range)}
              aria-label="Revenue chart date range"
              className="rounded-lg border border-[#35412c] bg-[#202620] px-2.5 py-2 text-xs text-[#d6ddd5] outline-none focus:border-[#c6f36b]"
            >
              {rangeOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          }
        >
          <div className="mb-4 flex flex-wrap items-end gap-3">
            <p className="text-3xl font-semibold">{formatCurrency(24850)}</p>
            <span className="mb-1 inline-flex items-center gap-1 text-xs text-[#c6f36b]">
              <ArrowUpRight size={14} /> 14.8%
            </span>
          </div>
          <div className="h-[245px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c6f36b" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#c6f36b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="#2a322b"
                  strokeDasharray="4 4"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8f9a90", fontSize: 11 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8f9a90", fontSize: 11 }}
                  tickFormatter={(value: number) => `$${value / 1000}k`}
                />
                <Tooltip
                  contentStyle={chartTooltipStyle}
                  formatter={(value) => [
                    formatCurrency(Number(value)),
                    "Revenue",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#c6f36b"
                  strokeWidth={2.5}
                  fill="url(#revenueFill)"
                  activeDot={{
                    r: 5,
                    fill: "#c6f36b",
                    stroke: "#101310",
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex flex-wrap gap-5 border-t border-[#2a322b] pt-4 text-xs text-[#8f9a90]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#c6f36b]" />
              Revenue
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#8b9cf6]" />
              Monthly target: $28,000
            </span>
          </div>
        </Panel>

        <Panel
          title="Studio activity"
          subtitle="Sessions throughout the week"
          action={<span className="text-xs text-[#8f9a90]">This week</span>}
        >
          <div className="mb-5 flex items-center gap-3 rounded-xl bg-[#202620] p-3.5">
            <div className="rounded-lg bg-[#2d3926] p-2 text-[#c6f36b]">
              <CalendarDays size={18} />
            </div>
            <div>
              <p className="text-xl font-semibold">175</p>
              <p className="text-xs text-[#8f9a90]">Completed sessions</p>
            </div>
            <span className="ml-auto text-xs text-[#c6f36b]">+9.3%</span>
          </div>

          <div className="space-y-4">
            {weeklySessions.map((day) => {
              const total = day.completed + day.cancelled;
              const percentage = (day.completed / 35) * 100;

              return (
                <div key={day.day}>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-[#aab4aa]">{day.day}</span>
                    <span className="text-[#dce2da]">
                      {total} <span className="text-[#778277]">sessions</span>
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#2a322b]">
                    <div
                      className="h-full rounded-full bg-[#c6f36b]"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-5 border-t border-[#2a322b] pt-4 text-xs text-[#8f9a90]">
            Thursday is your busiest day this week.
          </p>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(300px,1fr)]">
        <Panel
          title="Trainer performance"
          subtitle="Revenue compared with monthly targets"
          action={
            <button
              onClick={handleExport}
              className="rounded-lg p-2 text-[#8f9a90] hover:bg-[#252c25]"
              aria-label="Export trainer report"
            >
              <Download size={16} />
            </button>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] text-left">
              <thead>
                <tr className="border-b border-[#2a322b] text-[11px] uppercase tracking-wider text-[#7f8a80]">
                  <th className="pb-3 font-medium">Trainer</th>
                  <th className="pb-3 font-medium">Sessions</th>
                  <th className="pb-3 font-medium">Revenue</th>
                  <th className="pb-3 font-medium">Target progress</th>
                </tr>
              </thead>
              <tbody>
                {trainers.map((trainer) => {
                  const percentage = Math.min(
                    100,
                    Math.round((trainer.revenue / trainer.target) * 100),
                  );

                  return (
                    <tr
                      key={trainer.id}
                      className="border-b border-[#252c25] last:border-0"
                    >
                      <td className="py-4 pr-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-[#141814]"
                            style={{ backgroundColor: trainer.color }}
                          >
                            {trainer.name
                              .split(" ")
                              .map((part) => part[0])
                              .join("")}
                          </div>
                          <div>
                            <p className="whitespace-nowrap text-sm font-medium">
                              {trainer.name}
                            </p>
                            <p className="mt-0.5 text-xs text-[#8f9a90]">
                              {trainer.specialty}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-[#cbd2ca]">
                        {trainer.sessions}
                      </td>
                      <td className="py-4 text-sm font-medium">
                        {formatCurrency(trainer.revenue)}
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#2a322b]">
                            <div
                              className="h-full rounded-full bg-[#c6f36b]"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-xs text-[#aab4aa]">
                            {percentage}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel
          title="Needs your attention"
          subtitle="Automated studio insights"
          action={
            <span className="rounded-lg bg-[#382c1b] px-2 py-1 text-xs text-[#f6c67c]">
              {visibleAlerts.length} alerts
            </span>
          }
        >
          {visibleAlerts.length === 0 ? (
            <div className="rounded-xl border border-[#2a322b] p-6 text-center">
              <CheckCircle2 className="mx-auto mb-2 text-[#c6f36b]" size={25} />
              <p className="text-sm font-medium">You're all caught up</p>
              <p className="mt-1 text-xs text-[#8f9a90]">
                All demo alerts have been dismissed.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleAlerts.map((alert) => (
                <div
                  key={alert.title}
                  className="flex gap-3 rounded-xl border border-[#2a322b] bg-[#151a15] p-3.5"
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      alert.type === "warning"
                        ? "bg-[#382c1b] text-[#f6c67c]"
                        : "bg-[#202c38] text-[#9bc5fa]"
                    }`}
                  >
                    {alert.type === "warning" ? (
                      <Clock3 size={16} />
                    ) : (
                      <CalendarDays size={16} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{alert.title}</p>
                    <p className="mt-1 text-xs leading-5 text-[#8f9a90]">
                      {alert.description}
                    </p>
                    <button
                      onClick={() =>
                        window.alert(
                          `Demo insight: ${alert.title}. A detailed analytics screen will be added next.`,
                        )
                      }
                      className="mt-2 text-xs font-semibold text-[#c6f36b] hover:underline"
                    >
                      View details →
                    </button>
                  </div>
                  <button
                    aria-label={`Dismiss ${alert.title}`}
                    onClick={() =>
                      setDismissedAlerts((current) => [...current, alert.title])
                    }
                    className="h-fit rounded-md p-1 text-[#758075] hover:bg-[#2a322b] hover:text-white"
                  >
                    <XCircle size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>

      <Panel
        title="Client overview"
        subtitle="A quick look at member engagement"
        action={
          <select
            value={clientFilter}
            onChange={(event) =>
              setClientFilter(event.target.value as typeof clientFilter)
            }
            aria-label="Filter clients"
            className="rounded-lg border border-[#35412c] bg-[#202620] px-2.5 py-2 text-xs outline-none focus:border-[#c6f36b]"
          >
            <option>All</option>
            <option>At risk</option>
            <option>Expired</option>
          </select>
        }
      >
        <div className="mb-4 flex flex-wrap gap-3">
          <div className="rounded-xl bg-[#202620] px-4 py-3">
            <p className="text-xs text-[#8f9a90]">Active members</p>
            <p className="mt-1 text-xl font-semibold">148</p>
          </div>
          <div className="rounded-xl bg-[#202620] px-4 py-3">
            <p className="text-xs text-[#8f9a90]">At-risk members</p>
            <p className="mt-1 text-xl font-semibold text-[#f6c67c]">12</p>
          </div>
          <div className="rounded-xl bg-[#202620] px-4 py-3">
            <p className="text-xs text-[#8f9a90]">Expired memberships</p>
            <p className="mt-1 text-xl font-semibold text-[#f4a49b]">6</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] text-left">
            <thead>
              <tr className="border-b border-[#2a322b] text-[11px] uppercase tracking-wider text-[#7f8a80]">
                <th className="pb-3 font-medium">Client</th>
                <th className="pb-3 font-medium">Membership</th>
                <th className="pb-3 font-medium">Last visit</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {visibleClients.map((client) => (
                <tr
                  key={client.id}
                  className="border-b border-[#252c25] last:border-0"
                >
                  <td className="py-3.5 pr-3">
                    <p className="text-sm font-medium">{client.name}</p>
                    <p className="mt-1 text-xs text-[#8f9a90]">
                      {client.email}
                    </p>
                  </td>
                  <td className="py-3.5 text-sm text-[#cbd2ca]">
                    {client.membership}
                  </td>
                  <td className="py-3.5 text-sm text-[#aab4aa]">
                    {client.lastVisit}
                  </td>
                  <td className="py-3.5">
                    <StatusBadge status={client.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {visibleClients.length === 0 && (
          <p className="py-8 text-center text-sm text-[#8f9a90]">
            No clients match this filter.
          </p>
        )}
      </Panel>

      <Panel
        title="Upcoming sessions"
        subtitle="Scheduled training appointments"
        action={
          <button
            onClick={() => setShowAllSessions((current) => !current)}
            className="text-xs font-semibold text-[#c6f36b] hover:underline"
          >
            {showAllSessions ? "Show less" : "View all"}
          </button>
        }
      >
        <div className="space-y-3">
          {sessionsToShow.map((session) => (
            <div
              key={`${session.time}-${session.client}`}
              className="flex flex-wrap items-center gap-3 rounded-xl border border-[#2a322b] bg-[#151a15] p-3.5"
            >
              <div className="min-w-[82px] text-sm font-semibold text-[#c6f36b]">
                {session.time}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{session.client}</p>
                <p className="mt-1 text-xs text-[#8f9a90]">
                  {session.service} · {session.trainer}
                </p>
              </div>
              <span
                className={`rounded-lg px-2.5 py-1 text-xs ${
                  session.status === "Confirmed"
                    ? "bg-[#24331c] text-[#c6f36b]"
                    : "bg-[#382c1b] text-[#f6c67c]"
                }`}
              >
                {session.status}
              </span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function Panel({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-2xl border border-[#2a322b] bg-[#181d19] p-4 md:p-5">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="mt-1 text-xs leading-5 text-[#8f9a90]">{subtitle}</p>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function StatusBadge({ status }: { status: string }) {
  const classes: Record<string, string> = {
    Active: "bg-[#24331c] text-[#c6f36b]",
    "At risk": "bg-[#382c1b] text-[#f6c67c]",
    Expired: "bg-[#382422] text-[#f4a49b]",
  };

  return (
    <span
      className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-xs ${classes[status] ?? "bg-[#2a322b] text-white"}`}
    >
      {status}
    </span>
  );
}
