"use client";

import { useMemo, useState, useActionState } from "react";
import { formatCurrency, formatDate, formatTime } from "@/lib/format";

const initialState = { error: null };

export default function InvoiceForm({
  action,
  rows,
  discountType = "none",
  discountValue = 0,
  notes = "",
  submitLabel,
}) {
  const [checked, setChecked] = useState(
    () => new Set(rows.filter((r) => r.selected !== false).map((r) => r.id))
  );
  const [discType, setDiscType] = useState(discountType);
  const [discValue, setDiscValue] = useState(discountValue);
  const [state, formAction, pending] = useActionState(action, initialState);

  const subtotal = useMemo(
    () =>
      rows
        .filter((r) => checked.has(r.id))
        .reduce((sum, r) => sum + Number(r.fee_at_time), 0),
    [rows, checked]
  );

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

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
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
          defaultValue={notes}
          className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
        />
      </div>

      <div className="max-w-md rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Discount</span>
          <span>-{formatCurrency(discountAmount)}</span>
        </div>
        <div className="mt-2 flex justify-between border-t border-neutral-200 pt-2 font-bold">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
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
  );
}
