import { formatCurrency, formatDate, formatTime } from "@/lib/format";

export default function InvoicePreview({
  studentName,
  invoiceNumber = "DRAFT",
  rows,
  customItems,
  subtotal,
  discountAmount,
  total,
  notes,
}) {
  return (
    <div className="sticky top-6 overflow-hidden rounded-lg border border-neutral-200 bg-white">
      <div className="h-1.5 bg-gold" />
      <div className="p-6">
        <div className="flex items-start justify-between">
          <h2 className="text-2xl font-black tracking-tight">Invoice</h2>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-xs font-black text-white">
            NG<span className="text-gold">ZY</span>
          </div>
        </div>

        <div className="mt-3 text-sm text-neutral-600">
          <span className="font-medium text-neutral-500">Invoice number</span>{" "}
          <span className="font-semibold">{invoiceNumber}</span>
        </div>

        <div className="mt-4 flex justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-neutral-500">From</p>
            <p className="mt-1 text-sm font-semibold">NGZY Badminton</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-neutral-500">Bill to</p>
            <p className="mt-1 text-sm font-semibold">{studentName || "—"}</p>
          </div>
        </div>

        <p className="mt-6 text-2xl font-black tracking-tight">
          {formatCurrency(total)}
          <span className="ml-2 text-sm font-medium text-neutral-500">total</span>
        </p>

        <table className="mt-6 w-full text-left text-xs">
          <thead className="border-b border-neutral-200 text-neutral-500">
            <tr>
              <th className="py-1.5 font-medium">Description</th>
              <th className="py-1.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-neutral-100">
                <td className="py-2">
                  <p className="font-medium">Training Session</p>
                  <p className="text-neutral-500">
                    {formatDate(r.date)} · {formatTime(r.time)}
                  </p>
                </td>
                <td className="py-2 text-right align-top">
                  {formatCurrency(r.fee_at_time)}
                </td>
              </tr>
            ))}
            {customItems.map((li) => (
              <tr key={li.key} className="border-b border-neutral-100">
                <td className="py-2 font-medium">{li.description || "—"}</td>
                <td className="py-2 text-right align-top">
                  {formatCurrency(Number(li.amount) || 0)}
                </td>
              </tr>
            ))}
            {rows.length === 0 && customItems.length === 0 && (
              <tr>
                <td colSpan={2} className="py-4 text-center text-neutral-400">
                  Nothing added yet
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="mt-4 text-sm">
          <div className="flex justify-between py-1">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Discount</span>
            <span>-{formatCurrency(discountAmount)}</span>
          </div>
          <div className="flex justify-between border-t border-neutral-200 py-2 font-bold">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>

        {notes && (
          <div className="mt-4 border-t border-neutral-200 pt-3">
            <p className="text-xs font-medium text-neutral-500">Notes</p>
            <p className="mt-1 text-xs text-neutral-600">{notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
