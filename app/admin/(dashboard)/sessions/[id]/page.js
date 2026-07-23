import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AttendanceMatcher from "@/components/admin/AttendanceMatcher";
import ConfirmAction from "@/components/admin/ConfirmAction";
import { formatCurrency, formatDate, formatTime } from "@/lib/format";
import { deleteSession } from "../actions";

export default async function SessionDetailPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: session } = await supabase
    .from("training_sessions")
    .select("*")
    .eq("id", id)
    .single();

  if (!session) notFound();

  const { data: attendance } = await supabase
    .from("attendance")
    .select("id, fee_at_time, invoiced, students:student_id(id, name)")
    .eq("session_id", id);

  const attendees = (attendance || [])
    .filter((a) => a.students)
    .sort((a, b) => a.students.name.localeCompare(b.students.name));

  return (
    <div>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">{formatDate(session.date)}</h1>
          <p className="mt-1 text-sm text-neutral-500">
            {formatTime(session.time)}
            {session.location ? ` · ${session.location}` : ""}
          </p>
        </div>
        <ConfirmAction
          action={deleteSession.bind(null, id)}
          label="Delete Session"
          confirmLabel="Yes, delete permanently"
          message="This will permanently delete this session and its attendance records. This cannot be undone."
          variant="danger"
          redirectTo="/admin/sessions"
        />
      </div>
      {session.notes && (
        <p className="mt-3 max-w-lg text-sm text-neutral-600">{session.notes}</p>
      )}

      <h2 className="mt-8 text-lg font-bold">Attendees ({attendees.length})</h2>
      <div className="mt-3 overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Fee at Time</th>
              <th className="px-4 py-3 font-medium">Invoiced</th>
            </tr>
          </thead>
          <tbody>
            {attendees.map((a) => (
              <tr key={a.id} className="border-t border-neutral-200">
                <td className="px-4 py-3">{a.students.name}</td>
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
            {attendees.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-neutral-400">
                  No attendance logged yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-8">
        <AttendanceMatcher sessionId={id} />
      </div>
    </div>
  );
}
