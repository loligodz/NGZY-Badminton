import { formatCurrency, formatDate, formatTime } from "@/lib/format";
import StatusBadge from "./StatusBadge";

export default function InvoiceDocument({ invoice, rows, lineItems = [] }) {
  const discountAmount = invoice.subtotal - invoice.total;
  const dateGenerated = new Date(invoice.date_generated).toLocaleDateString("en-SG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mt-6 overflow-hidden rounded-lg border border-neutral-200 bg-white print:border-0">
      <div className="h-1.5 bg-gold print:h-1" />

      <div className="p-8">
        <div className="flex items-start justify-between">
          <h2 className="text-3xl font-black tracking-tight">Invoice</h2>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-sm font-black text-white">
            NG<span className="text-gold">ZY</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-2 text-sm text-neutral-600">
          <span className="font-medium text-neutral-500">Invoice number</span>
          <span className="font-semibold">{invoice.invoice_number}</span>
          <StatusBadge status={invoice.status} />
        </div>
        <div className="mt-1 text-sm text-neutral-600">
          <span className="font-medium text-neutral-500">Date</span>{" "}
          <span>{dateGenerated}</span>
        </div>

        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:justify-between">
          <div>
            <p className="text-xs font-medium text-neutral-500">From</p>
            <p className="mt-1 font-semibold">NGZY Badminton</p>
          </div>
          <div>
            <p className="text-xs font-medium text-neutral-500">Bill to</p>
            <p className="mt-1 font-semibold">{invoice.students?.name}</p>
          </div>
        </div>

        <p className="mt-8 text-3xl font-black tracking-tight">
          {formatCurrency(invoice.total)}
          <span className="ml-2 text-base font-medium text-neutral-500">
            total
          </span>
        </p>

        <table className="mt-8 w-full text-left text-sm">
          <thead className="border-b border-neutral-200 text-neutral-500">
            <tr>
              <th className="py-2 font-medium">Description</th>
              <th className="py-2 text-right font-medium">Qty</th>
              <th className="py-2 text-right font-medium">Unit Price</th>
              <th className="py-2 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-neutral-100">
                <td className="py-3">
                  <p className="font-medium">Training Session</p>
                  <p className="text-neutral-500">
                    {formatDate(r.date)} · {formatTime(r.time)}
                    {r.location ? ` · ${r.location}` : ""}
                  </p>
                </td>
                <td className="py-3 text-right align-top">1</td>
                <td className="py-3 text-right align-top">
                  {formatCurrency(r.fee_at_time)}
                </td>
                <td className="py-3 text-right align-top">
                  {formatCurrency(r.fee_at_time)}
                </td>
              </tr>
            ))}
            {lineItems.map((li) => (
              <tr key={li.id} className="border-b border-neutral-100">
                <td className="py-3">
                  <p className="font-medium">{li.description}</p>
                </td>
                <td className="py-3 text-right align-top">1</td>
                <td className="py-3 text-right align-top">
                  {formatCurrency(li.amount)}
                </td>
                <td className="py-3 text-right align-top">
                  {formatCurrency(li.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-4 flex justify-end">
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
              <span>-{formatCurrency(discountAmount)}</span>
            </div>
            <div className="flex justify-between border-t border-neutral-200 py-2 text-base font-bold">
              <span>Total</span>
              <span>{formatCurrency(invoice.total)}</span>
            </div>
          </div>
        </div>

        {invoice.notes && (
          <div className="mt-8 border-t border-neutral-200 pt-4">
            <p className="text-xs font-medium text-neutral-500">Notes</p>
            <p className="mt-1 text-sm text-neutral-600">{invoice.notes}</p>
          </div>
        )}

        <div className="mt-10 border-t border-neutral-200 pt-4 text-xs text-neutral-400">
          {invoice.invoice_number} · {formatCurrency(invoice.total)} ·{" "}
          {dateGenerated}
        </div>
      </div>
    </div>
  );
}
