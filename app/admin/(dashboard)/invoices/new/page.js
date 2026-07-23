import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/format";

export default async function NewInvoicePage() {
  const supabase = await createClient();

  const { data: allStudents } = await supabase
    .from("students")
    .select("id, name")
    .order("name");

  const { data: attendance } = await supabase
    .from("attendance")
    .select("student_id, fee_at_time")
    .is("invoice_id", null)
    .eq("invoiced", false);

  const uninvoicedByStudent = new Map();
  for (const a of attendance || []) {
    const entry = uninvoicedByStudent.get(a.student_id) || { count: 0, subtotal: 0 };
    entry.count += 1;
    entry.subtotal += Number(a.fee_at_time);
    uninvoicedByStudent.set(a.student_id, entry);
  }

  const students = (allStudents || []).map((s) => ({
    id: s.id,
    name: s.name,
    count: uninvoicedByStudent.get(s.id)?.count ?? 0,
    subtotal: uninvoicedByStudent.get(s.id)?.subtotal ?? 0,
  }));

  return (
    <div>
      <h1 className="text-2xl font-bold">New Invoice</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Pick a student — you can bill their uninvoiced sessions, add custom
        line items, or both.
      </p>

      <div className="mt-6 overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              <th className="px-4 py-3 font-medium">Student</th>
              <th className="px-4 py-3 font-medium">Uninvoiced Sessions</th>
              <th className="px-4 py-3 font-medium">Subtotal</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-t border-neutral-200">
                <td className="px-4 py-3 font-medium">{s.name}</td>
                <td className="px-4 py-3">{s.count}</td>
                <td className="px-4 py-3">{formatCurrency(s.subtotal)}</td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/invoices/new/${s.id}`}
                    className="rounded-md bg-black px-3 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800"
                  >
                    Generate
                  </Link>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-neutral-400">
                  No students yet — add one first.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
