export const instant = false;
import { createClient } from "@/lib/supabase/server";
import SessionDirectory from "@/components/sessions/session-directory";
import AddSessionButton from "@/components/sessions/add-session-button";
export default async function SessionsPage() {
  const supabase = await createClient();

  const [sessionsResult, trainersResult, servicesResult, clientsResult] =
    await Promise.all([
      supabase
        .from("v_session_details")
        .select(
          "session_id, trainer_id, service_id, service_name, service_type, duration_minutes, service_price, capacity, start_time, end_time, status, notes",
        )
        .order("start_time", { ascending: false }),
      supabase.from("trainers").select("id, full_name"),
      supabase.from("services").select("id, name"),
      supabase.from("clients").select("id, full_name, email"),
    ]);

  if (sessionsResult.error) throw sessionsResult.error;
  if (trainersResult.error) throw trainersResult.error;
  if (servicesResult.error) throw servicesResult.error;
  if (clientsResult.error) throw clientsResult.error;

  const clients = clientsResult.data ?? [];

  const sessions = (sessionsResult.data ?? []).map((session) => ({
    ...session,
    id: session.session_id,
  }));
  const trainers = trainersResult.data ?? [];
  const services = servicesResult.data ?? [];

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Sessions</h1>
          <p className="mt-2 text-sm text-gray-400">
            View and manage your studio's training sessions.
          </p>
        </div>

        <AddSessionButton trainers={trainers} services={services} />
      </div>

      <div className="mb-6 rounded-xl border border-white/10 bg-[#141414] p-5">
        <p className="text-sm text-gray-400">Total Sessions</p>
        <p className="mt-2 text-2xl font-semibold">{sessions.length}</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141414]">
        <div className="overflow-x-auto">
          <SessionDirectory
            sessions={sessions}
            trainers={trainers}
            services={services}
            clients={clients}
          />
        </div>
      </div>
    </div>
  );
}
