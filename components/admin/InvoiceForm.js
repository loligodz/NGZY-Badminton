"use client";

import { useMemo, useState, useActionState } from "react";
import { formatCurrency, formatDate, formatTime } from "@/lib/format";
import InvoicePreview from "./InvoicePreview";

const initialState = { error: null };

let keyCounter = 0;
function nextKey() {
  keyCounter += 1;
  return `new-${keyCounter}`;
}

export default function InvoiceForm({
  action,
  rows,
  lineItems = [],
  discountType = "none",
  discountValue = 0,
  notes = "",
  submitLabel,
  studentName,
  invoiceNumber,
}) {
  const [checked, setChecked] = useState(
    () => new Set(rows.filter((r) => r.selected !== false).map((r) => r.id))
  );
  const [customItems, setCustomItems] = useState(() =>
    lineItems.map((li) => ({
      key: li.id || nextKey(),
      description: li.description,
      amount: li.amount,
    }))
  );
  const [discType, setDiscType] = useState(discountType);
  const [discValue, setDiscValue] = useState(discountValue);
  const [notesValue, setNotesValue] = useState(notes);
  const [state, formAction, pending] = useActionState(action, initialState);

  const selectedRows = useMemo(
    () => rows.filter((r) => checked.has(r.id)),
    [rows, checked]
  );

  const sessionsSubtotal = useMemo(
    () => selectedRows.reduce((sum, r) => sum + Number(r.fee_at_time), 0),
    [selectedRows]
  );

  const customItemsSubtotal = useMemo(
    () => customItems.reduce((sum, li) => sum + (Number(li.amount) || 0), 0),
    [customItems]
  );

  const subtotal = sessionsSubtotal + customItemsSubtotal;

  const discountAmount =
    discType === "percent"
      ? subtotal * (Number(discValue || 0) / 100)
      : discType === "fixed"
      ? Number(discValue || 0)
      : 0;

  const total = Math.max(subtotal - discountAmount, 0);

  function toggle(id) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function addCustomItem() {
    setCustomItems((prev) => [...prev, { key: nextKey(), description: "", amount: "" }]);
  }

  function updateCustomItem(key, field, value) {
    setCustomItems((prev) =>
      prev.map((li) => (li.key === key ? { ...li, [field]: value } : li))
    );
  }

  function removeCustomItem(key) {
    setCustomItems((prev) => prev.filter((li) => li.key !== key));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <form action={formAction} className="flex flex-col gap-6">
        <div>
          <p className="text-sm font-medium">Sessions</p>
          <div className="mt-2 overflow-hidden rounded-lg border border-neutral-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-50 text-neutral-500">
                <tr>
                  <th className="px-4 py-3 font-medium"></th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 font-medium">Location</th>
                  <th className="px-4 py-3 font-medium">Fee</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-t border-neutral-200">
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        name="attendance_ids"
                        value={r.id}
                        checked={checked.has(r.id)}
                        onChange={() => toggle(r.id)}
                      />
                    </td>
                    <td className="px-4 py-3">{formatDate(r.date)}</td>
                    <td className="px-4 py-3">{formatTime(r.time)}</td>
                    <td className="px-4 py-3 text-neutral-500">{r.location || "—"}</td>
                    <td className="px-4 py-3">{formatCurrency(r.fee_at_time)}</td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-neutral-400">
                      No sessions available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Custom Line Items</p>
            <button
              type="button"
              onClick={addCustomItem}
              className="rounded-md border border-neutral-300 px-3 py-1.5 text-xs font-semibold hover:bg-neutral-100"
            >
              + Add Line Item
            </button>
          </div>

          {customItems.length > 0 && (
            <div className="mt-2 flex flex-col gap-2">
              {customItems.map((li) => (
                <div key={li.key} className="flex items-center gap-2">
                  <input
                    type="text"
                    name="line_item_description"
                    placeholder="Description"
                    required
                    value={li.description}
                    onChange={(e) => updateCustomItem(li.key, "description", e.target.value)}
                    className="flex-1 rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
                  />
                  <input
                    type="number"
                    name="line_item_amount"
                    placeholder="Amount"
                    min="0.01"
                    step="0.01"
                    required
                    value={li.amount}
                    onChange={(e) => updateCustomItem(li.key, "amount", e.target.value)}
                    className="w-32 rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeCustomItem(li.key)}
                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm hover:bg-neutral-100"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid max-w-md gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium">Discount Type</label>
            <select
              name="discount_type"
              value={discType}
              onChange={(e) => setDiscType(e.target.value)}
              className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
            >
              <option value="none">None</option>
              <option value="percent">Percent</option>
              <option value="fixed">Fixed Amount</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Discount Value</label>
            <input
              type="number"
              name="discount_value"
              min="0"
              step="0.01"
              disabled={discType === "none"}
              value={discValue}
              onChange={(e) => setDiscValue(e.target.value)}
              className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none disabled:opacity-50"
            />
          </div>
        </div>

        <div className="max-w-md">
          <label className="text-sm font-medium">Notes</label>
          <textarea
            name="notes"
            rows={3}
            value={notesValue}
            onChange={(e) => setNotesValue(e.target.value)}
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>

        {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

        <button
          type="submit"
          disabled={pending}
          className="self-start rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-50"
        >
          {pending ? "Saving..." : submitLabel}
        </button>
      </form>

      <div>
        <InvoicePreview
          studentName={studentName}
          invoiceNumber={invoiceNumber}
          rows={selectedRows}
          customItems={customItems}
          subtotal={subtotal}
          discountAmount={discountAmount}
          total={total}
          notes={notesValue}
        />
      </div>
    </div>
  );
}
