"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function DeleteClientButton({
  clientId,
  clientName,
}: {
  clientId: number;
  clientName: string;
}) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase
      .from("clients")
      .delete()
      .eq("id", clientId);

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
        title="Delete client"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
      >
        <Trash2 size={16} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#141414] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Delete client?</h2>

              <button onClick={() => setOpen(false)}>
                <X size={18} className="text-gray-400" />
              </button>
            </div>

            <p className="text-sm leading-6 text-gray-400">
              Are you sure you want to delete{" "}
              <span className="font-medium text-white">{clientName}</span>? This
              action cannot be undone.
            </p>

            {error && (
              <p className="mt-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                {error.includes("foreign key")
                  ? "This client has related records and cannot be deleted. Consider keeping the client record instead."
                  : error}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={loading}
                className="rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-50"
              >
                {loading ? "Deleting..." : "Delete client"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
