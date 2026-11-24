export const instant = false;
import { createClient } from "@/lib/supabase/server";
import AddServiceButton from "@/components/services/add-service-button";
import EditServiceButton from "@/components/services/edit-service-button";
import ServiceDirectory from "@/components/services/service-directory";
export default async function ServicesPage() {
  const supabase = await createClient();

  const { data: services, error } = await supabase
    .from("services")
    .select(
      "id, name, type, duration_minutes, price, capacity, description, is_active",
    )
    .order("name", { ascending: true });

  if (error) {
    throw new Error("Could not load services.");
  }

  const allServices = services ?? [];
  const activeCount = allServices.filter((service) => service.is_active).length;
  const inactiveCount = allServices.length - activeCount;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Services</h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage the training services offered by your studio.
          </p>
        </div>

        <AddServiceButton />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Total Services</p>
          <p className="mt-2 text-2xl font-semibold">{allServices.length}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Active Services</p>
          <p className="mt-2 text-2xl font-semibold">{activeCount}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Inactive Services</p>
          <p className="mt-2 text-2xl font-semibold">{inactiveCount}</p>
        </div>
      </div>

      <ServiceDirectory services={allServices} />
    </div>
  );
}
