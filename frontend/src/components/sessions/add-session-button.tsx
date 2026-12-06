"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Plus, X } from "lucide-react";

type Trainer = {
  id: number;
  full_name: string;
};

type Service = {
  id: number;
  name: string;
};

export default function AddSessionButton({
  trainers,
  services,
}: {
  trainers: Trainer[];
  services: Service[];
}) {
  const [open, setOpen] = useState(false);
  const [trainerId, setTrainerId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!trainerId || !serviceId) {
      setError("Please select a trainer and service.");
      return;
    }

    if (new Date(endTime) <= new Date(startTime)) {
      setError("End time must be after start time.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.from("sessions").insert({
      trainer_id: Number(trainerId),
      service_id: Number(serviceId),
      start_time: new Date(startTime).toISOString(),
      end_time: new Date(endTime).toISOString(),
      notes: notes || null,
      status: "scheduled",
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setOpen(false);
    setTrainerId("");
    setServiceId("");
    setStartTime("");
    setEndTime("");
    setNotes("");
    router.refresh();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black transition hover:bg-gray-200"
      >
        <Plus size={16} />
        Schedule Session
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl border border-white/10 bg-[#141414] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Schedule Session</h2>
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
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none focus:border-white/40"
                >
                  <option value="">Select trainer</option>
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
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none focus:border-white/40"
                >
                  <option value="">Select service</option>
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
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none focus:border-white/40"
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
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none focus:border-white/40"
                  placeholder="Session details..."
                />
              </div>

              {error && (
                <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={
                  loading || trainers.length === 0 || services.length === 0
                }
                className="w-full rounded-lg bg-white py-2.5 text-sm font-medium text-black hover:bg-gray-200 disabled:opacity-50"
              >
                {loading ? "Scheduling..." : "Schedule Session"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
