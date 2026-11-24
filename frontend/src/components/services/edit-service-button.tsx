"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Pencil, X } from "lucide-react";

type Service = {
  id: number;
  name: string;
  type: "one_on_one" | "group_class" | "assessment";
  duration_minutes: number;
  price: number;
  capacity: number;
  description: string | null;
  is_active: boolean;
};

export default function EditServiceButton({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(service.name);
  const [type, setType] = useState(service.type);
  const [duration, setDuration] = useState(String(service.duration_minutes));
  const [price, setPrice] = useState(String(service.price));
  const [capacity, setCapacity] = useState(String(service.capacity));
  const [description, setDescription] = useState(service.description ?? "");
  const [isActive, setIsActive] = useState(service.is_active);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase
      .from("services")
      .update({
        name,
        type,
        duration_minutes: Number(duration),
        price: Number(price),
        capacity: Number(capacity),
        description: description || null,
        is_active: isActive,
      })
      .eq("id", service.id);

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
        title="Edit service"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
      >
        <Pencil size={16} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl border border-white/10 bg-[#171717] p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Edit Service</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Update the service details.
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
                  Service Name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Service Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as Service["type"])}
                  className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                >
                  <option value="one_on_one">One-on-One</option>
                  <option value="group_class">Group Class</option>
                  <option value="assessment">Assessment</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Duration (minutes)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    required
                    className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Capacity
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    required
                    className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Price ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border border-white/10 bg-[#222] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30"
                />
              </div>

              <label className="flex items-center gap-3 text-sm text-gray-300">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 accent-white"
                />
                Service is active
              </label>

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
