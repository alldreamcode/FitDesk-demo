"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Plus, X } from "lucide-react";

type Client = {
  id: number;
  full_name: string;
  email: string;
};

export default function AddMembershipButton({
  clients,
}: {
  clients: Client[];
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    client_id: "",
    tier: "tier_1",
    start_date: new Date().toISOString().split("T")[0],
    end_date: "",
    auto_renew: false,
    status: "active",
  });

  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.from("memberships").insert({
      client_id: Number(form.client_id),
      tier: form.tier,
      start_date: form.start_date,
      end_date: form.end_date || null,
      auto_renew: form.auto_renew,
      status: form.status,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setOpen(false);
    setForm({
      client_id: "",
      tier: "tier_1",
      start_date: new Date().toISOString().split("T")[0],
      end_date: "",
      auto_renew: false,
      status: "active",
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
        Add Membership
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-white/10 bg-[#141414] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Add Membership</h2>
              <button onClick={() => setOpen(false)}>
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Client
                </label>
                <select
                  required
                  value={form.client_id}
                  onChange={(e) =>
                    setForm({ ...form, client_id: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                >
                  <option value="">Select client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.full_name} — {client.email}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Membership Tier
                </label>
                <select
                  value={form.tier}
                  onChange={(e) => setForm({ ...form, tier: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                >
                  <option value="tier_1">Tier 1</option>
                  <option value="tier_2">Tier 2</option>
                  <option value="tier_3">Tier 3</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Start Date
                  </label>
                  <input
                    required
                    type="date"
                    value={form.start_date}
                    onChange={(e) =>
                      setForm({ ...form, start_date: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    End Date
                  </label>
                  <input
                    type="date"
                    min={form.start_date}
                    value={form.end_date}
                    onChange={(e) =>
                      setForm({ ...form, end_date: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>

              <label className="flex items-center gap-3 text-sm text-gray-300">
                <input
                  type="checkbox"
                  checked={form.auto_renew}
                  onChange={(e) =>
                    setForm({ ...form, auto_renew: e.target.checked })
                  }
                  className="h-4 w-4 accent-white"
                />
                Automatically renew membership
              </label>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                >
                  <option value="active">Active</option>
                  <option value="expired">Expired</option>
                  <option value="cancelled">Cancelled</option>
                </select>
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
                  disabled={loading || clients.length === 0}
                  className="rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Create Membership"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
