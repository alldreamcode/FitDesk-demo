export const instant = false;
import { createClient } from "@/lib/supabase/server";
import AddInvoiceButton from "@/components/invoices/add-invoice-button";
import ManageInvoiceItemsButton from "@/components/invoices/manage-invoice-items-button";
import EditInvoiceButton from "@/components/invoices/edit-invoice-button";
import ManageInvoicePaymentsButton from "@/components/invoices/manage-invoice-payments-button";
export default async function InvoicesPage() {
  const supabase = await createClient();

  const [invoicesResult, clientsResult] = await Promise.all([
    supabase
      .from("invoices")
      .select(
        "id, invoice_number, client_id, invoice_date, due_date, status, total_amount, notes",
      )
      .order("invoice_date", { ascending: false }),

    supabase.from("clients").select("id, full_name, email"),
  ]);

  if (invoicesResult.error) {
    throw new Error("Could not load invoices.");
  }

  if (clientsResult.error) {
    throw new Error("Could not load clients.");
  }

  const invoices = invoicesResult.data ?? [];
  const clients = clientsResult.data ?? [];

  const totalInvoiced = invoices.reduce(
    (sum, invoice) => sum + Number(invoice.total_amount),
    0,
  );

  const outstanding = invoices
    .filter((invoice) => ["unpaid", "overdue"].includes(invoice.status))
    .reduce((sum, invoice) => sum + Number(invoice.total_amount), 0);

  const paid = invoices
    .filter((invoice) => invoice.status === "paid")
    .reduce((sum, invoice) => sum + Number(invoice.total_amount), 0);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Invoices</h1>
          <p className="mt-2 text-sm text-gray-400">
            Track billing, payments, and outstanding balances.
          </p>
        </div>

        <AddInvoiceButton clients={clients} />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Total Invoiced</p>
          <p className="mt-2 text-2xl font-semibold">
            ${totalInvoiced.toFixed(2)}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Outstanding</p>
          <p className="mt-2 text-2xl font-semibold">
            ${outstanding.toFixed(2)}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
          <p className="text-sm text-gray-400">Paid</p>
          <p className="mt-2 text-2xl font-semibold">${paid.toFixed(2)}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#141414]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-white/[0.02] text-gray-400">
            <tr>
              <th className="px-5 py-4 font-medium">Invoice</th>
              <th className="px-5 py-4 font-medium">Client</th>
              <th className="px-5 py-4 font-medium">Invoice Date</th>
              <th className="px-5 py-4 font-medium">Due Date</th>
              <th className="px-5 py-4 font-medium">Amount</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5">
            {invoices.map((invoice) => {
              const client = clients.find(
                (item) => item.id === invoice.client_id,
              );

              return (
                <tr
                  key={invoice.id}
                  className="transition hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-4 font-medium text-white">
                    {invoice.invoice_number}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-gray-200">
                      {client?.full_name ?? `Client #${invoice.client_id}`}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {client?.email ?? ""}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-300">
                    {invoice.invoice_date}
                  </td>

                  <td className="px-5 py-4 text-gray-300">
                    {invoice.due_date ?? "—"}
                  </td>

                  <td className="px-5 py-4 text-gray-300">
                    ${Number(invoice.total_amount).toFixed(2)}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs capitalize text-gray-300">
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <ManageInvoiceItemsButton invoiceId={invoice.id} />

                      <ManageInvoicePaymentsButton invoiceId={invoice.id} />

                      <EditInvoiceButton invoice={invoice} clients={clients} />
                    </div>
                  </td>
                </tr>
              );
            })}

            {invoices.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  No invoices found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
