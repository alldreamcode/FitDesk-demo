export const instant = false;
import { createClient } from "@/lib/supabase/server";
import AddEnrollmentButton from "@/components/enrollments/add-enrollment-button";
import EditEnrollmentButton from "@/components/enrollments/edit-enrollment-button";
import EnrollmentDirectory from "@/components/enrollments/enrollment-directory";
export default async function EnrollmentsPage() {
  const supabase = await createClient();

  const [enrollmentsResult, clientsResult, programsResult] = await Promise.all([
    supabase
      .from("enrollments")
      .select(
        "id, client_id, program_id, enrollment_date, start_date, end_date, status",
      )
      .order("enrollment_date", { ascending: false }),

    supabase.from("clients").select("id, full_name, email"),

    supabase.from("programs").select("id, name, length_weeks, price"),
  ]);

  if (enrollmentsResult.error) {
    throw new Error("Could not load enrollments.");
  }

  if (clientsResult.error) {
    throw new Error("Could not load clients.");
  }

  if (programsResult.error) {
    throw new Error("Could not load programs.");
  }

  const enrollments = enrollmentsResult.data ?? [];
  const clients = clientsResult.data ?? [];
  const programs = programsResult.data ?? [];

  const activeCount = enrollments.filter(
    (item) => item.status === "active",
  ).length;

  const completedCount = enrollments.filter(
    (item) => item.status === "completed",
  ).length;

  const cancelledCount = enrollments.filter(
    (item) => item.status === "cancelled",
  ).length;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Enrollments</h1>
          <p className="mt-2 text-sm text-gray-400">
            Track client participation in training programs.
          </p>
        </div>

        <AddEnrollmentButton clients={clients} programs={programs} />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Active Enrollments</p>
          <p className="mt-2 text-2xl font-semibold">{activeCount}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Completed</p>
          <p className="mt-2 text-2xl font-semibold">{completedCount}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Cancelled</p>
          <p className="mt-2 text-2xl font-semibold">{cancelledCount}</p>
        </div>
      </div>

      <EnrollmentDirectory
        enrollments={enrollments}
        clients={clients}
        programs={programs}
      />
    </div>
  );
}
