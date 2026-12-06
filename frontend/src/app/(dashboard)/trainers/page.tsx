export const instant = false;
import { createClient } from "@/lib/supabase/server";
import AddTrainerButton from "@/components/trainers/add-trainer-button";
import TrainerDirectory from "@/components/trainers/trainer-directory";
export default async function TrainersPage() {
  const supabase = await createClient();

  const { data: trainers, error } = await supabase
    .from("trainers")
    .select("id, full_name, email, hire_date, hourly_rate")
    .order("full_name");

  if (error) {
    throw new Error("Could not load trainers.");
  }

  return (
    <div>
      <div className="mb-8">
              <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Trainers</h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage your studio's training staff.
          </p>
        </div>
        <AddTrainerButton />
      </div>

      <div className="mb-6 rounded-xl border border-white/10 bg-[#141414] p-5">
        <p className="text-sm text-gray-400">Total Trainers</p>
        <p className="mt-2 text-2xl font-semibold">{trainers.length}</p>
      </div>

        <div className="overflow-x-auto">
          <TrainerDirectory trainers={trainers ?? []} />
        </div>
      </div>
    </div>
  );
}
