import { createClient } from "@/lib/supabase/server";

export async function getDashboardStats() {
  const supabase = await createClient();

  const now = new Date();
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [
    clientsResult,
    trainersResult,
    sessionsResult,
    membershipsResult,
    invoicesResult,
    paymentsResult,
    upcomingResult,
  ] = await Promise.all([
    supabase.from("clients").select("*", { count: "exact", head: true }),

    supabase.from("trainers").select("*", { count: "exact", head: true }),

    supabase
      .from("sessions")
      .select("*", { count: "exact", head: true })
      .gte("start_time", today.toISOString())
      .lt("start_time", tomorrow.toISOString()),

    supabase
      .from("memberships")
      .select("*", { count: "exact", head: true })
      .eq("status", "active"),

    supabase
      .from("invoices")
      .select("total_amount")
      .in("status", ["unpaid", "overdue"]),

    supabase.from("payments").select("amount").eq("status", "completed"),

    supabase
      .from("v_session_details")
      .select(
        "session_id, service_name, start_time, end_time, status, trainer_id",
      )
      .eq("status", "scheduled")
      .gte("start_time", now.toISOString())
      .order("start_time", { ascending: true })
      .limit(5),
  ]);

  if (clientsResult.error) throw clientsResult.error;
  if (trainersResult.error) throw trainersResult.error;
  if (sessionsResult.error) throw sessionsResult.error;
  if (membershipsResult.error) throw membershipsResult.error;
  if (invoicesResult.error) throw invoicesResult.error;
  if (paymentsResult.error) throw paymentsResult.error;
  if (upcomingResult.error) throw upcomingResult.error;

  const outstandingAmount = (invoicesResult.data ?? []).reduce(
    (total, invoice) => total + Number(invoice.total_amount),
    0,
  );

  const revenueCollected = (paymentsResult.data ?? []).reduce(
    (total, payment) => total + Number(payment.amount),
    0,
  );

  return {
    clients: clientsResult.count ?? 0,
    trainers: trainersResult.count ?? 0,
    sessionsToday: sessionsResult.count ?? 0,
    activeMemberships: membershipsResult.count ?? 0,
    outstandingInvoices: invoicesResult.data?.length ?? 0,
    outstandingAmount,
    revenueCollected,
    upcomingSessions: upcomingResult.data ?? [],
  };
}
