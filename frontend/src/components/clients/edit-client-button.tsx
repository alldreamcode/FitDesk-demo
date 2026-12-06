"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Client = {
  id: number;
  full_name: string;
  email: string;
  join_date: string;
};

export default function EditClientButton({ client }: { client: Client }) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState(client.full_name);
  const [email, setEmail] = useState(client.email);
  const [joinDate, setJoinDate] = useState(client.join_date);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase
      .from("clients")
      .update({
        full_name: name,
        email,
        join_date: joinDate,
      })
      .eq("id", client.id);

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    setOpen(false);
    router.refresh();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
        title="Edit client"
      >
        <Pencil size={16} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#141414] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Edit client</h2>
              <button onClick={() => setOpen(false)}>
                <X size={18} className="text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Full name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-4 py-3 text-sm outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Email address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-4 py-3 text-sm outline-none focus:border-white/40"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Join date
                </label>
                <input
                  required
                  type="date"
                  value={joinDate}
                  onChange={(e) => setJoinDate(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-4 py-3 text-sm outline-none focus:border-white/40"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-white py-3 text-sm font-semibold text-black hover:bg-gray-200 disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save changes"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
