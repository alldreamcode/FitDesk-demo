export const instant = false;
import { createClient } from "@/lib/supabase/server";
import AddProgramButton from "@/components/programs/add-program-button";
import EditProgramButton from "@/components/programs/edit-program-button";
export default async function ProgramsPage() {
  const supabase = await createClient();

  const { data: programs, error } = await supabase
    .from("programs")
    .select("id, name, description, length_weeks, price, is_active, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Could not load programs.");
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Programs</h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage your studio's training programs.
          </p>
        </div>

        <AddProgramButton />
      </div>

      <div className="mb-6 rounded-xl border border-white/10 bg-[#141414] p-5">
        <p className="text-sm text-gray-400">Total Programs</p>
        <p className="mt-2 text-2xl font-semibold">{programs.length}</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141414]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-white/[0.02] text-gray-400">
            <tr>
              <th className="px-5 py-4 font-medium">Program</th>
              <th className="px-5 py-4 font-medium">Duration</th>
              <th className="px-5 py-4 font-medium">Price</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Program ID</th>
              <th className="px-5 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5">
            {programs.map((program) => (
              <tr key={program.id} className="hover:bg-white/[0.02]">
                <td className="px-5 py-4">
                  <p className="font-medium text-white">{program.name}</p>
                  <p className="mt-1 max-w-xs truncate text-xs text-gray-500">
                    {program.description || "No description"}
                  </p>
                </td>

                <td className="px-5 py-4 text-gray-300">
                  {program.length_weeks} weeks
                </td>

                <td className="px-5 py-4 text-gray-300">
                  ${Number(program.price).toFixed(2)}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs ${
                      program.is_active
                        ? "bg-green-500/10 text-green-400"
                        : "bg-gray-500/10 text-gray-400"
                    }`}
                  >
                    {program.is_active ? "Active" : "Inactive"}
                  </span>
                </td>

                <td className="px-5 py-4 text-gray-500">#{program.id}</td>
                <td className="px-5 py-4 text-right">
                  <EditProgramButton program={program} />
                </td>
              </tr>
            ))}

            {programs.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  No programs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
