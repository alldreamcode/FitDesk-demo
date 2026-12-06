export const instant = false;
import { createClient } from "@/lib/supabase/server";
import ClientDirectory from "@/components/clients/client-directory";
import AddClientButton from "@/components/clients/add-client-button";

export default async function ClientsPage() {
  const supabase = await createClient();

  const { data: clients, error } = await supabase
    .from("clients")
    .select("id, full_name, email, join_date")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Could not load clients.");
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Clients</h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage your studio's registered clients.
          </p>
        </div>

        <AddClientButton />
      </div>

      <div className="mb-6 rounded-xl border border-white/10 bg-[#141414] p-5">
        <p className="text-sm text-gray-400">Total Clients</p>
        <p className="mt-2 text-2xl font-semibold">{clients.length}</p>
      </div>

      <ClientDirectory clients={clients} />
    </div>
  );
}
