"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { CreditCard, X, Plus, Trash2 } from "lucide-react";

type Payment = {
  id: number;
  amount: number;
  payment_date: string;
  payment_method: string;
  status: string;
  transaction_reference: string | null;
};

export default function ManageInvoicePaymentsButton({
  invoiceId,
}: {
  invoiceId: number;
}) {
  const [open, setOpen] = useState(false);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [status, setStatus] = useState("completed");
  const [reference, setReference] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  async function loadPayments() {
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { data, error } = await supabase
      .from("payments")
      .select(
        "id, amount, payment_date, payment_method, status, transaction_reference",
      )
      .eq("invoice_id", invoiceId)
      .order("payment_date", { ascending: false });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setPayments(data ?? []);
  }

  async function openManager() {
    setOpen(true);
    await loadPayments();
  }

  async function addPayment(e: React.FormEvent) {
    e.preventDefault();

    if (!amount || Number(amount) <= 0) {
      setError("Enter a payment amount greater than zero.");
      return;
    }

    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase.from("payments").insert({
      invoice_id: invoiceId,
      amount: Number(amount),
      payment_date: new Date().toISOString(),
      payment_method: paymentMethod,
      status,
      transaction_reference: reference.trim() || null,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setAmount("");
    setReference("");

    await loadPayments();
    router.refresh();
  }

  async function updatePaymentStatus(paymentId: number, newStatus: string) {
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase
      .from("payments")
      .update({ status: newStatus })
      .eq("id", paymentId)
      .eq("invoice_id", invoiceId);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    await loadPayments();
    router.refresh();
  }

  async function removePayment(paymentId: number) {
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase
      .from("payments")
      .delete()
      .eq("id", paymentId)
      .eq("invoice_id", invoiceId);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    await loadPayments();
    router.refresh();
  }

  const completedTotal = payments
    .filter((payment) => payment.status === "completed")
    .reduce((sum, payment) => sum + Number(payment.amount), 0);

  return (
    <>
      <button
        onClick={openManager}
        title="Manage payments"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
      >
        <CreditCard size={16} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-white/10 bg-[#141414] p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Invoice Payments</h2>
                <p className="mt-1 text-xs text-gray-500">
                  Invoice #{invoiceId}
                </p>
              </div>

              <button onClick={() => setOpen(false)}>
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            <form onSubmit={addPayment} className="mb-6 space-y-3">
              <p className="text-sm font-medium text-gray-300">
                Record a payment
              </p>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Amount ($)
                </label>
                <input
                  required
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 45.00"
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Payment Method
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="card">Card</option>
                    <option value="cash">Cash</option>
                    <option value="bank_transfer">Bank Transfer</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Transaction Reference
                </label>
                <input
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder="Optional reference number"
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-2.5 text-sm font-medium text-black disabled:opacity-50"
              >
                <Plus size={16} />
                Record Payment
              </button>
            </form>

            <div className="border-t border-white/10 pt-5">
              <p className="mb-3 text-sm font-medium text-gray-300">
                Payment History ({payments.length})
              </p>

              {payments.length === 0 ? (
                <p className="py-6 text-center text-sm text-gray-500">
                  No payments recorded.
                </p>
              ) : (
                <div className="space-y-2">
                  {payments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0b0b0b] p-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-white">
                          ${Number(payment.amount).toFixed(2)}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {payment.payment_method.replace("_", " ")} ·{" "}
                          {new Date(payment.payment_date).toLocaleDateString()}
                        </p>
                        {payment.transaction_reference && (
                          <p className="mt-1 text-xs text-gray-500">
                            Ref: {payment.transaction_reference}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={payment.status}
                          onChange={(e) =>
                            updatePaymentStatus(payment.id, e.target.value)
                          }
                          disabled={loading}
                          className="rounded-lg border border-white/10 bg-[#1a1a1a] px-2 py-2 text-xs text-white outline-none disabled:opacity-40"
                        >
                          <option value="pending">Pending</option>
                          <option value="completed">Completed</option>
                          <option value="failed">Failed</option>
                          <option value="refunded">Refunded</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => removePayment(payment.id)}
                          disabled={loading}
                          title="Remove payment"
                          className="rounded-lg p-2 text-gray-500 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-40"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-sm text-gray-400">
                  Completed Payments
                </span>
                <span className="text-xl font-semibold text-white">
                  ${completedTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                {error}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
