"use client";
import Link from "next/link";
import Image from "next/image";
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

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/[0.07] bg-[#111111]">
      {/* Brand */}
      <div className="flex h-20 items-center gap-3 border-b border-white/[0.07] px-6">
        <Image
          src="/logo.png"
          alt="FitDesk logo"
          width={40}
          height={40}
          className="h-10 w-10 object-contain"
        />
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
    </aside>
  );
}
