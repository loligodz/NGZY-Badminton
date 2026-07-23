import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency, formatDate, formatTime } from "@/lib/format";
import { getWeekRange, getMonthRange } from "@/lib/dates";
import ConfirmAction from "@/components/admin/ConfirmAction";
import { deleteStudent } from "../actions";

export default async function StudentDetailPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: student } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .single();

  if (!student) notFound();

  const { data: attendanceRaw } = await supabase
    .from("attendance")
    .select(
      "id, fee_at_time, invoiced, training_sessions:session_id(id, date, time, location)"
    )
    .eq("student_id", id);

  const attendance = (attendanceRaw || [])
    .filter((a) => a.training_sessions)
    .sort((a, b) => {
      const da = `${a.training_sessions.date} ${a.training_sessions.time}`;
      const db = `${b.training_sessions.date} ${b.training_sessions.time}`;
      return db.localeCompare(da);
    });

  const { data: invoices } = await supabase
    .from("invoices")
    .select("id, invoice_number, date_generated, total, status")
    .eq("student_id", id)
    .order("date_generated", { ascending: false });

  const { start: weekStart, end: weekEnd } = getWeekRange();
  const { start: monthStart, end: monthEnd } = getMonthRange();

  const weekCount = attendance.filter(
    (a) => a.training_sessions.date >= weekStart && a.training_sessions.date <= weekEnd
  ).length;
  const monthCount = attendance.filter(
    (a) => a.training_sessions.date >= monthStart && a.training_sessions.date <= monthEnd
  ).length;

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{student.name}</h1>
          <p className="mt-1 text-sm text-neutral-500">
            {formatCurrency(student.fee_per_session)} / session
          </p>
        </div>
        <div className="flex items-start gap-2">
          <Link
            href={`/admin/students/${id}/edit`}
            className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-semibold hover:bg-neutral-100"
          >
            Edit
          </Link>
          <ConfirmAction
            action={deleteStudent.bind(null, id)}
            label="Delete Student"
            confirmLabel="Yes, delete permanently"
            message={`This will permanently delete ${student.name} and their attendance history. This cannot be undone.`}
            variant="danger"
            redirectTo="/admin/students"
          />
        </div>
      </div>

      {student.notes && (
        <p className="mt-3 max-w-lg text-sm text-neutral-600">{student.notes}</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:max-w-md">
        <div className="rounded-lg border border-neutral-200 bg-white p-4">
          <p className="text-xs font-medium text-neutral-500">This Week</p>
          <p className="mt-1 text-2xl font-bold">{weekCount}</p>
          <p className="text-xs text-neutral-400">sessions attended</p>
        </div>
        <div className="rounded-lg border border-neutral-200 bg-white p-4">
          <p className="text-xs font-medium text-neutral-500">This Month</p>
          <p className="mt-1 text-2xl font-bold">{monthCount}</p>
          <p className="text-xs text-neutral-400">sessions attended</p>
        </div>
      </div>

      <h2 className="mt-10 text-lg font-bold">Attendance History</h2>
      <div className="mt-3 overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Time</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Fee at Time</th>
              <th className="px-4 py-3 font-medium">Invoiced</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((a) => (
              <tr key={a.id} className="border-t border-neutral-200">
                <td className="px-4 py-3">{formatDate(a.training_sessions.date)}</td>
                <td className="px-4 py-3">{formatTime(a.training_sessions.time)}</td>
                <td className="px-4 py-3 text-neutral-500">
                  {a.training_sessions.location || "—"}
                </td>
                <td className="px-4 py-3">{formatCurrency(a.fee_at_time)}</td>
                <td className="px-4 py-3">
                  {a.invoiced ? (
                    <span className="text-green-600">Yes</span>
                  ) : (
                    <span className="text-neutral-400">No</span>
                  )}
                </td>
              </tr>
            ))}
            {attendance.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-neutral-400">
                  No sessions logged yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-lg font-bold">Invoice History</h2>
      <div className="mt-3 overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              <th className="px-4 py-3 font-medium">Invoice #</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {invoices?.map((inv) => (
              <tr key={inv.id} className="border-t border-neutral-200 hover:bg-neutral-50">
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/invoices/${inv.id}`}
                    className="font-medium hover:text-gold"
                  >
                    {inv.invoice_number}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  {new Date(inv.date_generated).toLocaleDateString("en-SG")}
                </td>
                <td className="px-4 py-3">{formatCurrency(inv.total)}</td>
                <td className="px-4 py-3 capitalize">{inv.status}</td>
              </tr>
            ))}
            {(!invoices || invoices.length === 0) && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-neutral-400">
                  No invoices yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
