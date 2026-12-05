export const instant = false;
import { query } from "@/lib/db";
import { connection } from "next/server";

export default async function ReportsPage() {
    await connection();
  const byMethod = await query(`
    select payment_method, sum(amount) as total_paid
    from payments
    where status = 'completed'
    group by payment_method
  `);

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Reports</h1>
      <ReportTable
        title="Payments by method"
        purpose="Total completed payments for each payment method."
        rows={byMethod.rows}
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