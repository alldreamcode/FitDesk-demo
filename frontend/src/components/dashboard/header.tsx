"use client";
import { useState } from "react";
import { ChevronDown, User } from "lucide-react";
import LogoutButton from "./logout-button";

import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const section = pathname.split("/")[1] || "dashboard";
  const title = section.charAt(0).toUpperCase() + section.slice(1);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/[0.07] bg-[#0b0b0b]/95 px-8 backdrop-blur">
      {/* Page heading */}
      <div>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>

      {/* Actions */}
            {/* Profile menu */}
      <div className="relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-3 rounded-lg p-2 text-left hover:bg-white/[0.05]"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-700 text-sm font-semibold text-white">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-700 text-sm font-semibold text-white">
              <User size={18} />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-white">Studio Admin</p>
          </div>
          <ChevronDown
            size={16}
            className={`text-zinc-500 transition ${menuOpen ? "rotate-180" : ""}`}
          />
        </button>
        {menuOpen && (
          <div className="absolute left-0 right-0 top-full mt-2 rounded-lg border border-white/10 bg-[#181818] p-1">
            <LogoutButton />
          </div>
        )}
      </div>
    </header>
  );
}
