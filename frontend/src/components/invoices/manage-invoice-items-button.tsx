"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ListPlus, X, Plus, Trash2 } from "lucide-react";

type InvoiceItem = {
  line_number: number;
  description: string;
  quantity: number;
  unit_price: number;
};

export default function ManageInvoiceItemsButton({
  invoiceId,
}: {
  invoiceId: number;
}) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<InvoiceItem[]>([]);
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unitPrice, setUnitPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  async function loadItems() {
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { data, error } = await supabase
      .from("invoice_line_items")
      .select("line_number, description, quantity, unit_price")
      .eq("invoice_id", invoiceId)
      .order("line_number", { ascending: true });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setItems(data ?? []);
  }

  async function openManager() {
    setOpen(true);
    await loadItems();
  }

  async function addItem(e: React.FormEvent) {
    e.preventDefault();

    if (!description.trim() || !quantity || !unitPrice) return;

    setLoading(true);
    setError("");

    const supabase = createClient();

    const { data: existingItems, error: fetchError } = await supabase
      .from("invoice_line_items")
      .select("line_number")
      .eq("invoice_id", invoiceId)
      .order("line_number", { ascending: false })
      .limit(1);

    if (fetchError) {
      setLoading(false);
      setError(fetchError.message);
      return;
    }

    const nextLineNumber = (existingItems?.[0]?.line_number ?? 0) + 1;

    const { error } = await supabase.from("invoice_line_items").insert({
      invoice_id: invoiceId,
      line_number: nextLineNumber,
      description: description.trim(),
      quantity: Number(quantity),
      unit_price: Number(unitPrice),
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setDescription("");
    setQuantity("1");
    setUnitPrice("");

    await loadItems();
    router.refresh();
  }

  async function removeItem(lineNumber: number) {
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase
      .from("invoice_line_items")
      .delete()
      .eq("invoice_id", invoiceId)
      .eq("line_number", lineNumber);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    await loadItems();
    router.refresh();
  }

  const total = items.reduce(
    (sum, item) => sum + Number(item.quantity) * Number(item.unit_price),
    0,
  );

  return (
    <>
      <button
        onClick={openManager}
        title="Manage invoice items"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
      >
        <ListPlus size={16} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-white/10 bg-[#141414] p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Invoice Line Items</h2>
                <p className="mt-1 text-xs text-gray-500">
                  Invoice #{invoiceId}
                </p>
              </div>

              <button onClick={() => setOpen(false)}>
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            <form onSubmit={addItem} className="mb-6 space-y-3">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Description
                </label>
                <input
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Personal training session"
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Quantity
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    step="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Unit Price ($)
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(e.target.value)}
                    placeholder="0.00"
                    className="w-full rounded-lg border border-white/10 bg-[#0b0b0b] px-3 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-2.5 text-sm font-medium text-black disabled:opacity-50"
              >
                <Plus size={16} />
                Add Line Item
              </button>
            </form>

            <div className="border-t border-white/10 pt-5">
              <p className="mb-3 text-sm font-medium text-gray-300">
                Current Items ({items.length})
              </p>

              {items.length === 0 ? (
                <p className="py-6 text-center text-sm text-gray-500">
                  No line items yet.
                </p>
              ) : (
                <div className="space-y-2">
                  {items.map((item) => (
                    <div
                      key={item.line_number}
                      className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0b0b0b] p-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-white">
                          {item.description}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {item.quantity} × $
                          {Number(item.unit_price).toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-200">
                          $
                          {(
                            Number(item.quantity) * Number(item.unit_price)
                          ).toFixed(2)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeItem(item.line_number)}
                          disabled={loading}
                          title="Remove item"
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
                <span className="text-sm text-gray-400">Invoice Total</span>
                <span className="text-xl font-semibold text-white">
                  ${total.toFixed(2)}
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
