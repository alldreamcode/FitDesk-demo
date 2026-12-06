"use client";

import { useMemo, useState } from "react";
import EditEnrollmentButton from "./edit-enrollment-button";
import { Search } from "lucide-react";

type Enrollment = {
  id: number;
  client_id: number;
  program_id: number;
  enrollment_date: string;
  start_date: string;
  end_date: string | null;
  status: "active" | "completed" | "cancelled";
};

type Client = {
  id: number;
  full_name: string;
  email: string;
};

type Program = {
  id: number;
  name: string;
  length_weeks: number;
  price: number;
};

export default function EnrollmentDirectory({
  enrollments,
  clients,
  programs,
}: {
  enrollments: Enrollment[];
  clients: Client[];
  programs: Program[];
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredEnrollments = useMemo(() => {
    const query = search.toLowerCase().trim();

    return enrollments.filter((enrollment) => {
      const client = clients.find((item) => item.id === enrollment.client_id);

      const program = programs.find(
        (item) => item.id === enrollment.program_id,
      );

      const matchesSearch =
        !query ||
        client?.full_name.toLowerCase().includes(query) ||
        client?.email.toLowerCase().includes(query) ||
        program?.name.toLowerCase().includes(query) ||
        String(enrollment.id).includes(query);

      const matchesStatus =
        statusFilter === "all" || enrollment.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [enrollments, clients, programs, search, statusFilter]);

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            placeholder="Search clients, programs, or enrollment ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#141414] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-white/30"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-white/10 bg-[#141414] px-4 py-3 text-sm text-white outline-none focus:border-white/30"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#141414]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-white/[0.02] text-gray-400">
            <tr>
              <th className="px-5 py-4 font-medium">Client</th>
              <th className="px-5 py-4 font-medium">Program</th>
              <th className="px-5 py-4 font-medium">Enrolled</th>
              <th className="px-5 py-4 font-medium">Start Date</th>
              <th className="px-5 py-4 font-medium">End Date</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Enrollment ID</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5">
            {filteredEnrollments.map((enrollment) => {
              const client = clients.find(
                (item) => item.id === enrollment.client_id,
              );

              const program = programs.find(
                (item) => item.id === enrollment.program_id,
              );

              return (
                <tr
                  key={enrollment.id}
                  className="transition hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-200">
                      {client?.full_name ?? `Client #${enrollment.client_id}`}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {client?.email ?? ""}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-300">
                    {program?.name ?? `Program #${enrollment.program_id}`}
                  </td>

                  <td className="px-5 py-4 text-gray-300">
                    {enrollment.enrollment_date}
                  </td>

                  <td className="px-5 py-4 text-gray-300">
                    {enrollment.start_date}
                  </td>

                  <td className="px-5 py-4 text-gray-300">
                    {enrollment.end_date ?? "—"}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs capitalize text-gray-300">
                      {enrollment.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-gray-500">#{enrollment.id}</td>

                  <td className="px-4 py-3 text-right">
                    <EditEnrollmentButton
                      enrollment={enrollment}
                      clients={clients}
                      programs={programs}
                    />
                  </td>
                </tr>
              );
            })}

            {filteredEnrollments.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  No matching enrollments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs text-gray-500">
        Showing {filteredEnrollments.length} of {enrollments.length} enrollments
      </p>
    </div>
  );
}
