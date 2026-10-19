"use client";

import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import type { UserRole } from "@/lib/mock-data";

type TopbarProps = {
  role: UserRole;
  setRole: (role: UserRole) => void;
  onMenuClick: () => void;
  title: string;
};

const roles: UserRole[] = ["Owner", "Trainer", "Client"];

export default function Topbar({
  role,
  setRole,
  onMenuClick,
  title,
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#2a322b] bg-[#101310]/95 px-4 backdrop-blur md:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          aria-label="Open navigation"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-[#a9b2a9] hover:bg-[#202620] md:hidden"
        >
          <Menu size={21} />
        </button>
        <div className="min-w-0">
          <p className="truncate text-xs text-[#8f9a90]">FitDesk / Workspace</p>
          <h1 className="mt-0.5 truncate text-lg font-semibold tracking-tight md:text-xl">
            {title}
          </h1>
        </div>
      </div>

      <div className="ml-3 flex items-center gap-2 md:gap-4">
        <button
          aria-label="Search"
          onClick={() =>
            window.alert("Demo search: search functionality is coming soon.")
          }
          className="hidden rounded-xl border border-[#2a322b] p-2.5 text-[#a9b2a9] hover:bg-[#202620] sm:block"
        >
          <Search size={17} />
        </button>

        <button
          aria-label="Notifications"
          onClick={() => window.alert("You have 3 demo notifications.")}
          className="relative rounded-xl border border-[#2a322b] p-2.5 text-[#a9b2a9] hover:bg-[#202620]"
        >
          <Bell size={17} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#c6f36b]" />
        </button>

        <div className="relative">
          <label htmlFor="role-switcher" className="sr-only">
            Preview as role
          </label>
          <select
            id="role-switcher"
            value={role}
            onChange={(event) => setRole(event.target.value as UserRole)}
            className="max-w-[125px] appearance-none rounded-xl border border-[#35412c] bg-[#1b2418] py-2.5 pl-3 pr-8 text-xs font-semibold text-[#c6f36b] outline-none focus:border-[#c6f36b] sm:max-w-none sm:text-sm"
          >
            {roles.map((item) => (
              <option key={item} value={item}>
                {item} view
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#c6f36b]"
          />
        </div>
      </div>
    </header>
  );
}
