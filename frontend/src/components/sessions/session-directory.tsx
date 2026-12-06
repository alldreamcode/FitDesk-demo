"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import EditSessionButton from "./edit-session-button";
import ManageSessionClientsButton from "./manage-session-clients-button";
type Session = {
  id: number;
  trainer_id: number;
  service_id: number;
  start_time: string;
  end_time: string;
  status: string;
  notes: string | null;
};

type Trainer = {
  id: number;
  full_name: string;
};
type Client = {
  id: number;
  full_name: string;
  email: string;
};

type Service = {
  id: number;
  name: string;
};

export default function SessionDirectory({
  sessions,
  trainers,
  services,
  clients,
}: {
  sessions: Session[];
  trainers: Trainer[];
  services: Service[];
  clients: Client[];
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const filteredSessions = sessions.filter((session) => {
    const trainer = trainers.find((item) => item.id === session.trainer_id);
    const service = services.find((item) => item.id === session.service_id);
    const term = search.toLowerCase();

    const matchesSearch =
      (trainer?.full_name ?? "").toLowerCase().includes(term) ||
      (service?.name ?? "").toLowerCase().includes(term);

    const matchesStatus = status === "all" || session.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141414]">
      <div className="flex flex-col gap-3 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search trainer or service..."
            className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-white/30"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-white/30"
        >
          <option value="all">All statuses</option>
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
          <option value="no_show">No show</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-5 py-4 font-medium">Service</th>
              <th className="px-5 py-4 font-medium">Trainer</th>
              <th className="px-5 py-4 font-medium">Date</th>
              <th className="px-5 py-4 font-medium">Time</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Session ID</th>
              <th className="px-5 py-4 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5">
            {filteredSessions.map((session) => {
              const start = new Date(session.start_time);
              const end = new Date(session.end_time);
              const trainer = trainers.find(
                (item) => item.id === session.trainer_id,
              );
              const service = services.find(
                (item) => item.id === session.service_id,
              );

              return (
                <tr
                  key={session.id}
                  className="transition hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-4 font-medium text-white">
                    {service?.name ?? "Unknown service"}
                  </td>
                  <td className="px-5 py-4 text-gray-400">
                    {trainer?.full_name ?? "Unknown trainer"}
                  </td>
                  <td className="px-5 py-4 text-gray-400">
                    {start.toLocaleDateString()}
                  </td>
                  <td className="px-5 py-4 text-gray-400">
                    {start.toLocaleTimeString([], {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                    {" – "}
                    {end.toLocaleTimeString([], {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs capitalize text-gray-300">
                      {session.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gray-500">#{session.id}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <EditSessionButton
                        session={session}
                        trainers={trainers}
                        services={services}
                      />

                      <ManageSessionClientsButton
                        sessionId={session.id}
                        clients={clients}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}

            {filteredSessions.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  No matching sessions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-white/10 px-5 py-3 text-xs text-gray-500">
        Showing {filteredSessions.length} of {sessions.length} sessions
      </div>
    </div>
  );
}
