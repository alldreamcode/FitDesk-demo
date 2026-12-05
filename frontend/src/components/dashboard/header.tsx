"use client";

import { Search, Bell, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const section = pathname.split("/")[1] || "dashboard";
  const title = section.charAt(0).toUpperCase() + section.slice(1);
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/[0.07] bg-[#0b0b0b]/95 px-8 backdrop-blur">
      {/* Page heading */}
      <div>
        <p className="text-xs text-zinc-500">Studio management</p>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-5">
        <div className="relative hidden w-64 md:block">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="search"
            placeholder="Search anything..."
            className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#151515] pl-10 pr-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-white/25"
          />
        </div>

        <button
          aria-label="Notifications"
          className="relative rounded-lg p-2.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-white" />
        </button>

        <div className="hidden h-8 w-px bg-white/[0.08] sm:block" />

        <button className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 font-medium">
            PK
          </span>
          <span className="hidden sm:block">Admin</span>
          <ChevronDown size={15} className="text-zinc-500" />
        </button>
      </div>
    </header>
  );
}
