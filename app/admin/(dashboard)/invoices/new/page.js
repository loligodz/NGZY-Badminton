import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/format";

export default async function NewInvoicePage() {
  const supabase = await createClient();

  const { data: attendance } = await supabase
    .from("attendance")
    .select("student_id, fee_at_time, students:student_id(name)")
    .is("invoice_id", null)
    .eq("invoiced", false);

  const byStudent = new Map();
  for (const a of attendance || []) {
    if (!a.students) continue;
    const entry = byStudent.get(a.student_id) || {
      name: a.students.name,
      count: 0,
      subtotal: 0,
    };
    entry.count += 1;
    entry.subtotal += Number(a.fee_at_time);
    byStudent.set(a.student_id, entry);
  }

  const students = Array.from(byStudent.entries())
    .map(([id, v]) => ({ id, ...v }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      <h1 className="text-2xl font-bold">New Invoice</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Pick a student with uninvoiced sessions.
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
                  No uninvoiced sessions.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
