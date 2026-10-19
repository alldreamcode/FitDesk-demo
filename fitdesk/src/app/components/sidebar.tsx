"use client";

import {
  Activity,
  BarChart3,
  CalendarDays,
  CreditCard,
  Dumbbell,
  LayoutDashboard,
  Settings,
  Users,
  UserRound,
  X,
} from "lucide-react";

export type Section =
  | "Dashboard"
  | "Clients"
  | "Schedule"
  | "Trainers"
  | "Billing"
  | "Analytics";

type SidebarProps = {
  activeSection: Section;
  onNavigate: (section: Section) => void;
  mobileOpen: boolean;
  onClose: () => void;
};

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Clients", icon: Users },
  { label: "Schedule", icon: CalendarDays },
  { label: "Trainers", icon: Dumbbell },
  { label: "Billing", icon: CreditCard },
  { label: "Analytics", icon: BarChart3 },
] as const;

export default function Sidebar({
  activeSection,
  onNavigate,
  mobileOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close navigation overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col border-r border-[#2a322b] bg-[#141814] px-4 py-5 transition-transform duration-200 md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c6f36b] text-[#11150e]">
              <Activity size={23} strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-xl font-bold tracking-tight">fitdesk</p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#8f9a90]">
                Studio management
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-[#8f9a90] hover:bg-[#222922] md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#727d73]">
          Workspace
        </p>

        <nav className="space-y-1">
          {navItems.map(({ label, icon: Icon }) => {
            const active = activeSection === label;

            return (
              <button
                key={label}
                onClick={() => {
                  onNavigate(label);
                  onClose();
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                  active
                    ? "bg-[#c6f36b] font-semibold text-[#151a10]"
                    : "text-[#a9b2a9] hover:bg-[#202620] hover:text-white"
                }`}
              >
                <Icon size={18} />
                <span>{label}</span>
                {label === "Clients" && (
                  <span
                    className={`ml-auto rounded-md px-2 py-0.5 text-xs ${
                      active
                        ? "bg-black/10 text-[#151a10]"
                        : "bg-[#2a322b] text-[#c7d0c6]"
                    }`}
                  >
                    148
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto">
          <div className="mb-5 rounded-2xl border border-[#35412c] bg-[#1b2418] p-4">
            <div className="mb-2 flex items-center gap-2 text-[#c6f36b]">
              <Activity size={16} />
              <span className="text-xs font-semibold">Studio health</span>
            </div>
            <p className="text-sm font-medium">Looking good!</p>
            <p className="mt-1 text-xs leading-5 text-[#9da99b]">
              Revenue is tracking ahead of your monthly target.
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#303a2b]">
              <div className="h-full w-[78%] rounded-full bg-[#c6f36b]" />
            </div>
            <p className="mt-2 text-[11px] text-[#aab5a5]">
              78% of monthly goal
            </p>
          </div>

          <button
            onClick={() => onNavigate("Analytics")}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#a9b2a9] hover:bg-[#202620]"
          >
            <Settings size={18} />
            Studio settings
          </button>

          <div className="mt-4 flex items-center gap-3 border-t border-[#2a322b] px-2 pt-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#303a2c] text-sm font-semibold text-[#c6f36b]">
              JD
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">Jordan Davis</p>
              <p className="text-xs text-[#8f9a90]">Studio owner</p>
            </div>
            <UserRound size={16} className="text-[#8f9a90]" />
          </div>
        </div>
      </aside>
    </>
  );
}
