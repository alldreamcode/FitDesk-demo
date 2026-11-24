"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Pencil, X } from "lucide-react";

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
};

type Program = {
  id: number;
  name: string;
};

export default function EditEnrollmentButton({
  enrollment,
  clients,
  programs,
}: {
  enrollment: Enrollment;
  clients: Client[];
  programs: Program[];
}) {
  const [open, setOpen] = useState(false);
  const [clientId, setClientId] = useState(String(enrollment.client_id));
  const [programId, setProgramId] = useState(String(enrollment.program_id));
  const [enrollmentDate, setEnrollmentDate] = useState(
    enrollment.enrollment_date,
  );
  const [startDate, setStartDate] = useState(enrollment.start_date);
  const [endDate, setEndDate] = useState(enrollment.end_date ?? "");
  const [status, setStatus] = useState(enrollment.status);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase
      .from("enrollments")
      .update({
        client_id: Number(clientId),
        program_id: Number(programId),
        enrollment_date: enrollmentDate,
        start_date: startDate,
        end_date: endDate || null,
        status,
      })
      .eq("id", enrollment.id);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setOpen(false);
    router.refresh();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
        title="Edit enrollment"
      >
        <Pencil size={16} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl border border-white/10 bg-[#171717] p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Edit Enrollment</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Update the enrollment details.
                </p>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Client
                </label>
                <select
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                >
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.full_name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Program
                </label>
                <select
                  value={programId}
                  onChange={(e) => setProgramId(e.target.value)}
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                >
                  {programs.map((program) => (
                    <option key={program.id} value={program.id}>
                      {program.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Enrollment Date
                </label>
                <input
                  type="date"
                  value={enrollmentDate}
                  onChange={(e) => setEnrollmentDate(e.target.value)}
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                    className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as Enrollment["status"])
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                >
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              {error && (
                <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-gray-200 disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
