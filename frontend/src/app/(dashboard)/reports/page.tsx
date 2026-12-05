export const instant = false;
import { query } from "@/lib/db";
import { connection } from "next/server";

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; min?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const clientId = Number(params.client) || 1;
  const minSessions = Number(params.min) || 6;

  const byMethod = await query(`
    select payment_method, sum(amount) as total_paid
    from payments
    where status = 'completed'
    group by payment_method
  `);

  const trainersWith6Sessions = await query(`
    select trainer_id, count(id) as session_count
    from sessions
    group by trainer_id
    having count(id) >= $1
  ` , [minSessions]);

  const pastDue = await query(`
    select invoices.due_date, clients.full_name, invoices.total_amount, invoices.invoice_number
    from invoices
    join clients on invoices.client_id = clients.id
    where due_date < CURRENT_DATE
    order by invoices.due_date
   `);

   const numInvoices = await query(`
    select clients.id, clients.full_name, count(invoices.id) as invoice_count
    from clients
    left join invoices on clients.id = invoices.client_id
    group by clients.id, clients.full_name
   `);

   const aboveAvgInvoice = await query(`
    select invoice_number, total_amount
    from invoices
    where total_amount > (
    select avg(total_amount)
    from invoices)
   `);

   const membershipNoProgram = await query(`
    select client_id
    from memberships
    except
    select client_id
    from enrollments
   `);

   const upcomingSessions = await query(`
    select service_name, start_time, capacity
    from v_session_details
    where start_time > NOW()
    order by start_time
   `);

   const client1Invoice = await query(`
    select clients.full_name, invoices.invoice_number, invoices.due_date, invoices.total_amount
    from clients
    join invoices on invoices.client_id =  clients.id
    where clients.id = $1
    order by invoices.due_date desc
   `, [clientId]);

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Reports</h1>
        <form className="my-6 flex items-center gap-4 text-sm">
            <label>
                Client id{" "}
                <input name="client" type="number" defaultValue={clientId}
                className="w-24 rounded border border-white/10 bg-transparent px-2 py-1" />
            </label>
            <label>
                Minimum sessions{" "}
                <input name="min" type="number" defaultValue={minSessions}
                className="w-24 rounded border border-white/10 bg-transparent px-2 py-1" />
            </label>
            <button className="rounded border border-white/10 px-3 py-1">Run</button>
        </form>
        <ReportTable
        title="Payments by method"
        purpose="Total completed payments for each payment method."
        rows={byMethod.rows}
        />
        <ReportTable
        title={`Trainers with at least ${minSessions} sessions`}
        purpose="Shows which trainers carry the heaviest session load, to help with scheduling and workload balance."
        rows={trainersWith6Sessions.rows}
        />
        <ReportTable
        title="Invoices past due date"
        purpose="Invoices whose due date has passed, with the client's name."
        rows={pastDue.rows}
        />
        <ReportTable
        title="Every client with their number of invoices"
        purpose="Shows how much each client has been billed, including clients who have never been invoiced, so the gym can spot inactive clients."
        rows={numInvoices.rows}
        />
        <ReportTable
        title="Invoices above the average invoice total"
        purpose="Flags larger-than-usual invoices, which are worth a second look or point to the gym's highest-value sales."
        rows={aboveAvgInvoice.rows}
        />
        <ReportTable
        title="Clients with a membership who never enrolled in a program"
        purpose="Gives the gym a list of members to market programs to, since they are paying members who haven't joined one yet."
        rows={membershipNoProgram.rows}
        />
        <ReportTable
        title="Upcoming sessions"
        purpose="shows the front desk what sessions are coming up, when, and how many people each can hold."
        rows={upcomingSessions.rows}
        />
        <ReportTable
        title={`Invoices for client ${clientId}`}
        purpose="Lets staff pull up a single client's billing history when the client asks about their account."
        rows={client1Invoice.rows}
        />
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
      <div className="border-b border-white/10 px-6 py-5">
        <h2 className="font-medium">{title}</h2>
        <p className="mt-1 text-sm text-gray-500">{purpose}</p>
      </div>
      {rows.length === 0 ? (
        <p className="px-6 py-4 text-sm text-gray-400">No rows.</p>
      ) : (
        <table className="w-full text-left text-sm">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col} className="px-6 py-3 text-gray-400">{col}</th>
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
    </section>
  );
}