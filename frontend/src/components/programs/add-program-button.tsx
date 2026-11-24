"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Plus, X } from "lucide-react";

export default function AddProgramButton() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    length_weeks: "4",
    price: "",
  });

  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.from("programs").insert({
      name: form.name,
      description: form.description || null,
      length_weeks: Number(form.length_weeks),
      price: Number(form.price),
      is_active: true,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setOpen(false);
    setForm({
      name: "",
      description: "",
      length_weeks: "4",
      price: "",
    });

    router.refresh();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black transition hover:bg-gray-200"
      >
        <Plus size={16} />
        Add Program
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl border border-white/10 bg-[#141414] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Add Program</h2>
              <button onClick={() => setOpen(false)}>
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Program Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none focus:border-white/30"
                  placeholder="e.g. Strength Fundamentals"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={3}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none focus:border-white/30"
                  placeholder="Describe the training program..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Duration (weeks)
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.length_weeks}
                    onChange={(e) =>
                      setForm({ ...form, length_weeks: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Price ($)
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                    placeholder="199.99"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Create Program"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
