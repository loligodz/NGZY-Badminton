import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SearchInput from "@/components/admin/SearchInput";
import StatusBadge from "@/components/admin/StatusBadge";
import { formatCurrency } from "@/lib/format";

export default async function InvoicesPage({ searchParams }) {
  const { q } = await searchParams;
  const supabase = await createClient();

  const { data: invoicesRaw, error } = await supabase
    .from("invoices")
    .select("id, invoice_number, date_generated, total, status, students:student_id(name)")
    .order("date_generated", { ascending: false });

  const invoices = (invoicesRaw || []).filter((inv) => {
    if (!q) return true;
    const needle = q.toLowerCase();
    return (
      inv.invoice_number.toLowerCase().includes(needle) ||
      inv.students?.name?.toLowerCase().includes(needle)
    );
  });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Invoices</h1>
        <Link
          href="/admin/invoices/new"
          className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
        >
          + New Invoice
        </Link>
      </div>

      <div className="mt-6">
        <SearchInput placeholder="Search by invoice # or student..." defaultValue={q} />
      </div>

      {error && <p className="text-sm text-red-600">{error.message}</p>}

      <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              <th className="px-4 py-3 font-medium">Invoice #</th>
              <th className="px-4 py-3 font-medium">Student</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-t border-neutral-200 hover:bg-neutral-50">
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/invoices/${inv.id}`}
                    className="font-medium hover:text-gold"
                  >
                    {inv.invoice_number}
                  </Link>
                </td>
                <td className="px-4 py-3">{inv.students?.name || "—"}</td>
                <td className="px-4 py-3">
                  {new Date(inv.date_generated).toLocaleDateString("en-SG")}
                </td>
                <td className="px-4 py-3">{formatCurrency(inv.total)}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={inv.status} />
                </td>
              </tr>
            ))}
            {invoices.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-neutral-400">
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
