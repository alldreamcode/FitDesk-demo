"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Pencil, X } from "lucide-react";

type Trainer = {
  id: number;
  full_name: string;
};

type Service = {
  id: number;
  name: string;
};

type Session = {
  id: number;
  trainer_id: number;
  service_id: number;
  start_time: string;
  end_time: string;
  status: string;
  notes: string | null;
};

function toLocalDateTime(value: string) {
  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 16);
}

export default function EditSessionButton({
  session,
  trainers,
  services,
}: {
  session: Session;
  trainers: Trainer[];
  services: Service[];
}) {
  const [open, setOpen] = useState(false);
  const [trainerId, setTrainerId] = useState(String(session.trainer_id));
  const [serviceId, setServiceId] = useState(String(session.service_id));
  const [startTime, setStartTime] = useState(
    toLocalDateTime(session.start_time),
  );
  const [endTime, setEndTime] = useState(toLocalDateTime(session.end_time));
  const [status, setStatus] = useState(session.status);
  const [notes, setNotes] = useState(session.notes ?? "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (new Date(endTime) <= new Date(startTime)) {
      setError("End time must be after start time.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase
      .from("sessions")
      .update({
        trainer_id: Number(trainerId),
        service_id: Number(serviceId),
        start_time: new Date(startTime).toISOString(),
        end_time: new Date(endTime).toISOString(),
        status,
        notes: notes || null,
      })
      .eq("id", session.id);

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
        title="Edit session"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
      >
        <Pencil size={16} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl border border-white/10 bg-[#141414] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Edit Session</h2>
              <button onClick={() => setOpen(false)}>
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Trainer
                </label>
                <select
                  required
                  value={trainerId}
                  onChange={(e) => setTrainerId(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                >
                  {trainers.map((trainer) => (
                    <option key={trainer.id} value={trainer.id}>
                      {trainer.full_name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Service
                </label>
                <select
                  required
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                >
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Start Time
                </label>
                <input
                  required
                  type="datetime-local"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  End Time
                </label>
                <input
                  required
                  type="datetime-local"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                >
                  <option value="scheduled">Scheduled</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="no_show">No show</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                />
              </div>

              {error && (
                <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-white py-2.5 text-sm font-medium text-black hover:bg-gray-200 disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
