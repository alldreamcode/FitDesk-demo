export const instant = false;
import { createClient } from "@/lib/supabase/server";
import AddMembershipButton from "@/components/memberships/add-membership-button";
import EditMembershipButton from "@/components/memberships/edit-membership-button";
export default async function MembershipsPage() {
  const supabase = await createClient();

  const [membershipsResult, clientsResult] = await Promise.all([
    supabase
      .from("memberships")
      .select("id, client_id, tier, start_date, end_date, auto_renew, status")
      .order("start_date", { ascending: false }),

    supabase.from("clients").select("id, full_name, email"),
  ]);

  if (membershipsResult.error) {
    throw new Error("Could not load memberships.");
  }

  if (clientsResult.error) {
    throw new Error("Could not load clients.");
  }

  const memberships = membershipsResult.data ?? [];
  const clients = clientsResult.data ?? [];

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Memberships</h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage client memberships and renewals.
          </p>
        </div>

        <AddMembershipButton clients={clients} />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Total Memberships</p>
          <p className="mt-2 text-2xl font-semibold">{memberships.length}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Active</p>
          <p className="mt-2 text-2xl font-semibold">
            {memberships.filter((item) => item.status === "active").length}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Auto Renew</p>
          <p className="mt-2 text-2xl font-semibold">
            {memberships.filter((item) => item.auto_renew).length}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#141414]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-white/[0.02] text-gray-400">
            <tr>
              <th className="px-5 py-4 font-medium">Client</th>
              <th className="px-5 py-4 font-medium">Tier</th>
              <th className="px-5 py-4 font-medium">Start Date</th>
              <th className="px-5 py-4 font-medium">End Date</th>
              <th className="px-5 py-4 font-medium">Auto Renew</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Membership ID</th>
              <th className="px-5 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5">
            {memberships.map((membership) => {
              const client = clients.find(
                (item) => item.id === membership.client_id,
              );

              return (
                <tr
                  key={membership.id}
                  className="transition hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-4">
                    <p className="font-medium text-white">
                      {client?.full_name ?? `Client #${membership.client_id}`}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {client?.email ?? ""}
                    </p>
                  </td>

                  <td className="px-5 py-4 capitalize text-gray-300">
                    {membership.tier.replace("_", " ")}
                  </td>

                  <td className="px-5 py-4 text-gray-300">
                    {membership.start_date}
                  </td>

                  <td className="px-5 py-4 text-gray-300">
                    {membership.end_date}
                  </td>

                  <td className="px-5 py-4 text-gray-300">
                    {membership.auto_renew ? "Yes" : "No"}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs capitalize text-gray-300">
                      {membership.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-gray-500">#{membership.id}</td>
                  <td className="px-5 py-4 text-right">
                    <EditMembershipButton membership={membership} />
                  </td>
                </tr>
              );
            })}

            {memberships.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  No memberships found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
