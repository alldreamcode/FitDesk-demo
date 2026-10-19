"use client";

import { useState } from "react";
import { ArrowUpRight, Search, Users } from "lucide-react";

import Sidebar, { type Section } from "../components/sidebar";
import Topbar from "../components/topbar";
import OwnerDashboard from "./dashboard/owner-dashboard";
import type { UserRole } from "@/lib/mock-data";
import { clients, trainers, formatCurrency } from "@/lib/mock-data";

export default function AppShell() {
  const [activeSection, setActiveSection] = useState<Section>("Dashboard");
  const [role, setRole] = useState<UserRole>("Owner");
  const [mobileOpen, setMobileOpen] = useState(false);

  const title =
    activeSection === "Dashboard"
      ? role === "Owner"
        ? "Owner dashboard"
        : `${role} dashboard`
      : activeSection;

  return (
    <div className="min-h-screen bg-[#101310]">
      <Sidebar
        activeSection={activeSection}
        onNavigate={setActiveSection}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="min-h-screen md:pl-[248px]">
        <Topbar
          role={role}
          setRole={setRole}
          onMenuClick={() => setMobileOpen(true)}
          title={title}
        />

        <main className="mx-auto max-w-[1600px] p-4 md:p-8">
          {activeSection === "Dashboard" ? (
            <OwnerDashboard role={role} />
          ) : (
            <SectionPage
              section={activeSection}
              onBack={() => setActiveSection("Dashboard")}
            />
          )}

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#252c25] py-5 text-xs text-[#727d73]">
            <span>© 2026 FitDesk Studio Management</span>
            <span>Demo environment · Mock data only</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

function SectionPage({
  section,
  onBack,
}: {
  section: Section;
  onBack: () => void;
}) {
  const [search, setSearch] = useState("");

  if (section === "Clients") {
    const filtered = clients.filter((client) =>
      `${client.name} ${client.email} ${client.membership}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );

    return (
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm text-[#8f9a90]">Member management</p>
            <h2 className="mt-1 text-3xl font-semibold">Clients</h2>
            <p className="mt-2 text-sm text-[#9ca79d]">
              Browse demo members and their membership status.
            </p>
          </div>
          <div className="rounded-xl border border-[#2a322b] bg-[#181d19] px-4 py-3">
            <p className="text-xs text-[#8f9a90]">Total active members</p>
            <p className="mt-1 text-2xl font-semibold">148</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#2a322b] bg-[#181d19] px-4 py-3">
          <Search size={18} className="text-[#8f9a90]" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search clients by name, email, or membership..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-[#697469]"
          />
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#2a322b] bg-[#181d19] p-4 md:p-5">
          <table className="w-full min-w-[560px] text-left">
            <thead>
              <tr className="border-b border-[#2a322b] text-xs uppercase tracking-wider text-[#8f9a90]">
                <th className="pb-4 font-medium">Client</th>
                <th className="pb-4 font-medium">Membership</th>
                <th className="pb-4 font-medium">Last visit</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((client) => (
                <tr
                  key={client.id}
                  className="border-b border-[#252c25] last:border-0"
                >
                  <td className="py-4">
                    <p className="text-sm font-medium">{client.name}</p>
                    <p className="mt-1 text-xs text-[#8f9a90]">
                      {client.email}
                    </p>
                  </td>
                  <td className="py-4 text-sm">{client.membership}</td>
                  <td className="py-4 text-sm text-[#aab4aa]">
                    {client.lastVisit}
                  </td>
                  <td className="py-4">
                    <StatusPill status={client.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="py-8 text-center text-sm text-[#8f9a90]">
              No matching clients found.
            </p>
          )}
        </div>
      </div>
    );
  }

  if (section === "Trainers") {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm text-[#8f9a90]">Team management</p>
          <h2 className="mt-1 text-3xl font-semibold">Trainers</h2>
          <p className="mt-2 text-sm text-[#9ca79d]">
            Review trainer specialties, sessions, and monthly revenue.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {trainers.map((trainer) => (
            <article
              key={trainer.id}
              className="rounded-2xl border border-[#2a322b] bg-[#181d19] p-5"
            >
              <div
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-[#101310]"
                style={{ backgroundColor: trainer.color }}
              >
                {trainer.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <h3 className="font-semibold">{trainer.name}</h3>
              <p className="mt-1 text-xs text-[#8f9a90]">{trainer.specialty}</p>
              <div className="mt-5 border-t border-[#2a322b] pt-4">
                <p className="text-xs text-[#8f9a90]">Monthly revenue</p>
                <p className="mt-1 text-xl font-semibold">
                  {formatCurrency(trainer.revenue)}
                </p>
                <p className="mt-2 text-xs text-[#aab4aa]">
                  {trainer.sessions} sessions · Target{" "}
                  {formatCurrency(trainer.target)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  const descriptions: Record<
    Exclude<Section, "Dashboard" | "Clients" | "Trainers">,
    string
  > = {
    Schedule:
      "Review appointments, trainer availability, group classes, cancellations, and no-shows.",
    Billing:
      "Track invoices, payments, membership renewals, outstanding balances, and purchased services.",
    Analytics:
      "Explore client retention, trainer revenue, busy time slots, membership expiry, and studio performance.",
  };

  return (
    <div className="flex min-h-[420px] items-center justify-center">
      <div className="w-full max-w-lg rounded-2xl border border-[#2a322b] bg-[#181d19] p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#24331c] text-[#c6f36b]">
          {section === "Schedule" ? (
            <Users size={25} />
          ) : (
            <ArrowUpRight size={25} />
          )}
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c6f36b]">
          FitDesk workspace
        </p>
        <h2 className="mt-2 text-2xl font-semibold">{section}</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#9ca79d]">
          {descriptions[section as keyof typeof descriptions]}
        </p>
        <p className="mt-4 text-xs text-[#727d73]">
          This screen is scaffolded for the next implementation step.
        </p>
        <button
          onClick={onBack}
          className="mt-6 rounded-xl bg-[#c6f36b] px-4 py-2.5 text-sm font-semibold text-[#151a10] hover:bg-[#d5fa88]"
        >
          Back to dashboard
        </button>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const style: Record<string, string> = {
    Active: "bg-[#24331c] text-[#c6f36b]",
    "At risk": "bg-[#382c1b] text-[#f6c67c]",
    Expired: "bg-[#382422] text-[#f4a49b]",
  };

  return (
    <span className={`rounded-lg px-2.5 py-1 text-xs ${style[status] ?? ""}`}>
      {status}
    </span>
  );
}
