"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import EditTrainerButton from "./edit-trainer-button";

type Trainer = {
  id: number;
  full_name: string;
  email: string;
  hire_date: string | null;
  hourly_rate: number;
};

export default function TrainerDirectory({
  trainers,
}: {
  trainers: Trainer[];
}) {
  const [search, setSearch] = useState("");

  const filteredTrainers = trainers.filter((trainer) => {
    const term = search.toLowerCase();

    return (
      trainer.full_name.toLowerCase().includes(term) ||
      trainer.email.toLowerCase().includes(term)
    );
  });

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141414]">
      <div className="border-b border-white/10 p-4">
        <div className="relative max-w-sm">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search trainers..."
            className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-white/30"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-5 py-4 font-medium">Actions</th>
              <th className="px-5 py-4 font-medium">Trainer</th>
              <th className="px-5 py-4 font-medium">Email</th>
              <th className="px-5 py-4 font-medium">Hire Date</th>
              <th className="px-5 py-4 font-medium">Hourly Rate</th>
              <th className="px-5 py-4 font-medium">Trainer ID</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5">
            {filteredTrainers.map((trainer) => (
              <tr key={trainer.id} className="transition hover:bg-white/[0.02]">
                <td className="px-5 py-4">
                  <EditTrainerButton trainer={trainer} />
                </td>
                <td className="px-5 py-4 font-medium text-white">
                  {trainer.full_name}
                </td>
                <td className="px-5 py-4 text-gray-400">{trainer.email}</td>
                <td className="px-5 py-4 text-gray-400">
                  {trainer.hire_date
                    ? new Date(
                        `${trainer.hire_date}T00:00:00`,
                      ).toLocaleDateString()
                    : "—"}
                </td>
                <td className="px-5 py-4 text-gray-300">
                  ${Number(trainer.hourly_rate).toFixed(2)}/hr
                </td>
                <td className="px-5 py-4 text-gray-500">#{trainer.id}</td>
              </tr>
            ))}

            {filteredTrainers.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  No trainers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-white/10 px-5 py-3 text-xs text-gray-500">
        Showing {filteredTrainers.length} of {trainers.length} trainers
      </div>
    </div>
  );
}
