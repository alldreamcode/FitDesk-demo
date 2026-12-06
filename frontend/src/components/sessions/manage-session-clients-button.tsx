"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Users, X, Plus, Trash2 } from "lucide-react";

type Client = {
  id: number;
  full_name: string;
  email: string;
};

type Booking = {
  client_id: number;
  attendance_status: string;
};

export default function ManageSessionClientsButton({
  sessionId,
  clients,
}: {
  sessionId: number;
  clients: Client[];
}) {
  const [open, setOpen] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedClient, setSelectedClient] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  async function loadBookings() {
    setError("");
    setLoading(true);

    const supabase = createClient();

    const { data, error } = await supabase
      .from("session_clients")
      .select("client_id, attendance_status")
      .eq("session_id", sessionId);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setBookings(data ?? []);
  }

  async function openManager() {
    setOpen(true);
    await loadBookings();
  }

  async function addClient() {
    if (!selectedClient) return;

    setError("");
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.from("session_clients").insert({
      session_id: sessionId,
      client_id: Number(selectedClient),
      booking_date: new Date().toISOString(),
      attendance_status: "booked",
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSelectedClient("");
    await loadBookings();
    router.refresh();
  }

  async function removeClient(clientId: number) {
    setError("");
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase
      .from("session_clients")
      .delete()
      .eq("session_id", sessionId)
      .eq("client_id", clientId);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    await loadBookings();
    router.refresh();
  }

  async function updateAttendance(clientId: number, attendanceStatus: string) {
    setError("");
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase
      .from("session_clients")
      .update({ attendance_status: attendanceStatus })
      .eq("session_id", sessionId)
      .eq("client_id", clientId);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    await loadBookings();
    router.refresh();
  }

  const availableClients = clients.filter(
    (client) => !bookings.some((booking) => booking.client_id === client.id),
  );

  return (
    <>
      <button
        onClick={openManager}
        title="Manage clients"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
      >
        <Users size={16} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-white/10 bg-[#141414] p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Session Clients</h2>
                <p className="mt-1 text-xs text-gray-500">
                  Session #{sessionId}
                </p>
              </div>

              <button onClick={() => setOpen(false)}>
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            <div className="mb-6">
              <p className="mb-3 text-sm font-medium text-gray-300">
                Add a client
              </p>

              <div className="flex gap-2">
                <select
                  value={selectedClient}
                  onChange={(e) => setSelectedClient(e.target.value)}
                  className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                >
                  <option value="">Select client</option>
                  {availableClients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.full_name}
                    </option>
                  ))}
                </select>

                <button
                  onClick={addClient}
                  disabled={!selectedClient || loading}
                  className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-black disabled:opacity-40"
                >
                  <Plus size={16} />
                  Add
                </button>
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-medium text-gray-300">
                Booked clients ({bookings.length})
              </p>

              {loading && bookings.length === 0 ? (
                <p className="py-6 text-center text-sm text-gray-500">
                  Loading bookings...
                </p>
              ) : bookings.length === 0 ? (
                <p className="py-6 text-center text-sm text-gray-500">
                  No clients booked yet.
                </p>
              ) : (
                <div className="space-y-2">
                  {bookings.map((booking) => {
                    const client = clients.find(
                      (item) => item.id === booking.client_id,
                    );

                    return (
                      <div
                        key={booking.client_id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0b0b0b] p-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white">
                            {client?.full_name ??
                              `Client #${booking.client_id}`}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {client?.email ?? ""}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <select
                            value={booking.attendance_status}
                            onChange={(e) =>
                              updateAttendance(
                                booking.client_id,
                                e.target.value,
                              )
                            }
                            disabled={loading}
                            className="rounded-lg border border-white/10 bg-[#1a1a1a] px-2 py-2 text-xs text-white outline-none disabled:opacity-40"
                          >
                            <option value="booked">Booked</option>
                            <option value="attended">Attended</option>
                            <option value="no_show">No Show</option>
                            <option value="cancelled">Cancelled</option>
                          </select>

                          <button
                            onClick={() => removeClient(booking.client_id)}
                            disabled={loading}
                            title="Remove booking"
                            className="rounded-lg p-2 text-gray-500 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-40"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {error && (
              <p className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                {error}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
