"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, UserPlus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AddClientButton() {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [joinDate, setJoinDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase.from("clients").insert({
      full_name: name,
      email: email,
      join_date: joinDate,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setName("");
    setEmail("");
    setOpen(false);
    setLoading(false);

    router.refresh();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-gray-200"
      >
        <UserPlus size={16} />
        Add Client
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#141414] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Add a client</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the client's information.
                </p>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white"
              >
                <X size={18} />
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
                  placeholder="John Smith"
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
                  placeholder="john@example.com"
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
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-4 py-3 text-sm text-white outline-none focus:border-white/40"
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
                className="w-full rounded-lg bg-white py-3 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:opacity-50"
              >
                {loading ? "Adding client..." : "Create client"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
