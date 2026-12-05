"use client";
import { useState } from "react";
import LogoutButton from "./logout-button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  LayoutDashboard,
  Users,
  Dumbbell,
  CalendarDays,
  BicepsFlexed,
  CreditCard,
  GraduationCap,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react";

const navigation = [
  {
    label: "OVERVIEW",
    items: [{ name: "Dashboard", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    label: "MANAGEMENT",
    items: [
      { name: "Clients", href: "/clients", icon: Users },
      { name: "Trainers", href: "/trainers", icon: Dumbbell },
      { name: "Services", href: "/services", icon: BicepsFlexed },
      { name: "Sessions", href: "/sessions", icon: CalendarDays },
      { name: "Programs", href: "/programs", icon: Activity },
      { name: "Memberships", href: "/memberships", icon: CreditCard },
      {
        name: "Enrollments",
        href: "/enrollments",
        icon: GraduationCap,
      },
    ],
  },
  {
    label: "FINANCE",
    items: [
      { name: "Invoices", href: "/invoices", icon: FileText },
      { name: "Reports", href: "/reports", icon: BarChart3 }
    ],
    
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/[0.07] bg-[#111111]">
      {/* Brand */}
      <div className="flex h-20 items-center gap-3 border-b border-white/[0.07] px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-black">
          <Activity size={21} strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white">
            FitDesk
          </h1>
          <p className="text-[10px] tracking-[0.18em] text-zinc-500">
            STUDIO MANAGEMENT
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-7">
        {navigation.map((group) => (
          <div key={group.label}>
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.16em] text-zinc-500">
              {group.label}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" &&
                    pathname.startsWith(item.href + "/"));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                      active
                        ? "bg-white/[0.09] font-medium text-white"
                        : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User profile */}
      <div className="border-t border-white/[0.07] p-4">
        {menuOpen && (
          <div className="mb-2 rounded-lg border border-white/10 bg-[#181818] p-1">
            <LogoutButton />
          </div>
        )}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-white/[0.05]"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-700 text-sm font-semibold text-white">
            PK
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">
              Studio Admin
            </p>
            <p className="text-xs text-zinc-500">Administrator</p>
          </div>
          <ChevronDown
            size={16}
            className={`text-zinc-500 transition ${menuOpen ? "rotate-180" : ""}`}
          />
        </button>
      </div>
    </aside>
  );
}
