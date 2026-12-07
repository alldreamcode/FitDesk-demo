export const instant = false;
import { query } from "@/lib/db";
import { connection } from "next/server";
import ClientIdInput from "./ClientIdInput";
import MinSessionsInput from "./MinSessionsInput";
import { Suspense } from "react";

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; min?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const minSessions = params.min !== undefined && params.min !== "" ? Number(params.min) : 6;

  const clients = await query<{ id: number; full_name: string }>(`
    select id, full_name
    from clients
    order by full_name
  `);
  const clientId = Number(params.client) || null;
  const selectedClient = clients.find((c) => String(c.id) === String(clientId));

  const byMethod = await query(`
    select payment_method, sum(amount) as total_paid
    from payments
    where status = 'completed'
    group by payment_method
  `);

  const trainersWith6Sessions = await query(`
    select full_name, trainers.id, count(sessions.id) as session_count
    from sessions, trainers
    where sessions.trainer_id = trainers.id
    group by trainers.full_name, trainers.id
    having count(sessions.id) >= $1
    order by session_count desc
  ` , [minSessions]);

  const pastDue = await query(`
    select invoices.due_date, clients.full_name, invoices.total_amount, invoices.invoice_number
    from invoices
    join clients on invoices.client_id = clients.id
    where due_date < CURRENT_DATE
    order by invoices.due_date desc
   `);

   const numInvoices = await query(`
    select clients.id, clients.full_name, count(invoices.id) as invoice_count
    from clients
    left join invoices on clients.id = invoices.client_id
    group by clients.id, clients.full_name
    order by clients.id
   `);

   const aboveAvgInvoice = await query(`
    select invoice_number, total_amount
    from invoices
    where total_amount > (
    select avg(total_amount)
    from invoices)
    order by total_amount desc
   `);

   const membershipNoProgram = await query(`
    select full_name, client_id
    from memberships, clients
    where memberships.client_id = clients.id
    except
    select full_name, client_id
    from enrollments, clients
    where enrollments.client_id = clients.id
    order by full_name
   `);

   const upcomingSessions = await query(`
    select service_name, start_time, capacity
    from v_session_details
    where start_time > NOW()
    order by start_time
   `);
   
   // Client queries
   const client1Invoice = await query(`
    select invoices.invoice_number, invoices.due_date, invoices.total_amount
    from clients
    join invoices on invoices.client_id =  clients.id
    where clients.id = $1
    order by invoices.due_date desc
   `, [clientId]);

   const clientsInvoices = await query(`
    select invoices.invoice_number, invoices.due_date, invoices.total_amount
    from clients
    join invoices on invoices.client_id =  clients.id
    where clients.id = $1
    order by invoices.due_date desc
   `, [clientId]);
    
   const clientProfile = await query(`
    select id, full_name, email, join_date
    from clients
    where id = $1
   `, [clientId]);

   const clientBilling = await query(`
    select
      count(*) as invoice_count,
      coalesce(sum(total_amount), 0) as total_billed,
      count(*) filter (where due_date < current_date) as past_due_count,
      max(due_date) as latest_due_date
    from invoices
    where client_id = $1
   `, [clientId]);

   const clientPayments = await query(`
    select payments.payment_method, payments.amount, payments.status,
            invoices.invoice_number
    from payments
    join invoices on payments.invoice_id = invoices.id
    where invoices.client_id = $1
    order by invoices.due_date desc
   `, [clientId]);

   const clientMemberships = await query(`
    select *
    from memberships
    where client_id = $1
   `, [clientId]);


  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Reports</h1>
      <br />
        <ReportTable
        title="Payments by method"
        purpose="Total completed payments for each payment method."
        rows={byMethod}
        />
        <form className="my-6 flex items-center gap-4 text-sm">
            <Suspense fallback={null}>
              <MinSessionsInput initial={String(minSessions)} />
            </Suspense>
        </form>
        <ReportTable
        title={`Trainers with at least ${minSessions} sessions`}
        purpose="Shows which trainers carry the heaviest session load, to help with scheduling and workload balance."
        rows={trainersWith6Sessions}
        />
        <ReportTable
        title="Invoices past due date"
        purpose="Invoices whose due date has passed, with the client's name."
        rows={pastDue}
        />
        <ReportTable
        title="Every client with their number of invoices"
        purpose="Shows how much each client has been billed, including clients who have never been invoiced, so the gym can spot inactive clients."
        rows={numInvoices}
        />
        <ReportTable
        title="Invoices above the average invoice total"
        purpose="Flags larger-than-usual invoices, which are worth a second look or point to the gym's highest-value sales."
        rows={aboveAvgInvoice}
        />
        <ReportTable
        title="Clients with a membership who never enrolled in a program"
        purpose="Gives the gym a list of members to market programs to, since they are paying members who haven't joined one yet."
        rows={membershipNoProgram}
        />
        <ReportTable
        title="Upcoming sessions"
        purpose="shows the front desk what sessions are coming up, when, and how many people each can hold."
        rows={upcomingSessions}
        />
        
        <label>
            <h1 className="text-3xl font-semibold tracking-tight">Client Reports</h1>
              <div className="my-6">
                <ClientIdInput
                  initial={clientId ? String(clientId) : ""}
                  clients={clients}
                />
              </div>
              {selectedClient && (
                <>
                  <ReportTable
                    title={`${selectedClient.full_name}: profile`}
                    purpose="Contact details and when the client joined."
                    rows={clientProfile}
                  />
                  <ReportTable
                    title={`${selectedClient.full_name}: billing summary`}
                    purpose="How much this client has been billed and how many invoices are past due."
                    rows={clientBilling}
                  />
                  <ReportTable
                    title={`${selectedClient.full_name}: invoices`}
                    purpose="Lets staff pull up a single client's billing history when the client asks about their account."
                    rows={client1Invoice}
                  />
                  <ReportTable
                    title={`${selectedClient.full_name}: payments`}
                    purpose="Every payment made against this client's invoices, with method and status."
                    rows={clientPayments}
                  />
                  <ReportTable
                    title={`${selectedClient.full_name}: memberships`}
                    purpose="Memberships on file for this client."
                    rows={clientMemberships}
                  />
                </>
              )}
        </label>
    </div>
  );
}


type Row = Record<string, unknown>;

function show(value: unknown) {
  if (value instanceof Date) return value.toLocaleDateString();
  return String(value ?? "");
}

function ReportTable({ title, purpose, rows }: { title: string; purpose: string; rows: Row[] }) {
  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
  return (
    <section className="mb-8 overflow-hidden rounded-xl border border-white/10 bg-[#141414]">
      <details className="border-b border-white/10 px-6 py-5">
        <summary className="font-medium">{title}</summary>
        <p className="mt-1 text-sm text-gray-500">{purpose}</p>
      {rows.length === 0 ? (
        <p className="px-6 py-4 text-sm text-gray-400">No rows.</p>
      ) : (
        <table className="w-full text-left text-sm">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col} className="px-6 py-3 text-gray-400">{formatHeader(col)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t border-white/10">
                {columns.map((col) => (
                  <td key={col} className="px-6 py-3">{show(row[col])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      </details>
    </section>
  );
}

function formatHeader(key: string) {
  return key
    .replace(/_/g, " ")                  // payment_method -> payment method
    .replace(/\b\w/g, (c) => c.toUpperCase()); // payment method -> Payment Method
}