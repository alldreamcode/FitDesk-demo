"use client";

import { Search } from "lucide-react";

type ClientSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function ClientSearch({ value, onChange }: ClientSearchProps) {
  return (
    <div className="relative w-full sm:max-w-sm">
      <Search
        size={17}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
      />

      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search clients..."
        className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-white/30"
      />
    </div>
  );
}
