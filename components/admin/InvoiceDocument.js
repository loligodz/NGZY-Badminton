import { formatCurrency, formatDate, formatTime } from "@/lib/format";
import StatusBadge from "./StatusBadge";

export default function InvoiceDocument({ invoice, rows }) {
  return (
    <div className="mt-6 rounded-lg border border-neutral-200 bg-white p-8 print:border-0 print:p-0">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-2xl font-black">
            NG<span className="text-gold">ZY</span> BADMINTON
          </p>
          <p className="text-xs tracking-[0.3em] text-neutral-500">ATTITUDE</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold">{invoice.invoice_number}</p>
          <StatusBadge status={invoice.status} />
          <p className="mt-1 text-sm text-neutral-500">
            {new Date(invoice.date_generated).toLocaleDateString("en-SG")}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs font-medium text-neutral-500">Billed To</p>
        <p className="font-semibold">{invoice.students?.name}</p>
      </div>

      <table className="mt-6 w-full text-left text-sm">
        <thead className="border-b border-neutral-200 text-neutral-500">
          <tr>
            <th className="py-2 font-medium">Date</th>
            <th className="py-2 font-medium">Time</th>
            <th className="py-2 font-medium">Location</th>
            <th className="py-2 text-right font-medium">Fee</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-neutral-100">
              <td className="py-2">{formatDate(r.date)}</td>
              <td className="py-2">{formatTime(r.time)}</td>
              <td className="py-2 text-neutral-500">{r.location || "—"}</td>
              <td className="py-2 text-right">{formatCurrency(r.fee_at_time)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-6 flex justify-end">
        <div className="w-full max-w-xs text-sm">
          <div className="flex justify-between py-1">
            <span>Subtotal</span>
            <span>{formatCurrency(invoice.subtotal)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>
              Discount
              {invoice.discount_type !== "none" &&
                ` (${
                  invoice.discount_type === "percent"
                    ? `${invoice.discount_value}%`
                    : formatCurrency(invoice.discount_value)
                })`}
            </span>
            <span>-{formatCurrency(invoice.subtotal - invoice.total)}</span>
          </div>
          <div className="flex justify-between border-t border-neutral-200 py-2 text-base font-bold">
            <span>Total</span>
            <span>{formatCurrency(invoice.total)}</span>
          </div>
        </div>
      </div>

      {invoice.notes && (
        <div className="mt-6">
          <p className="text-xs font-medium text-neutral-500">Notes</p>
          <p className="text-sm text-neutral-600">{invoice.notes}</p>
        </div>
      )}
    </div>
  );
}
