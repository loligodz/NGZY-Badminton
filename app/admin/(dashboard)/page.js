import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatDate, formatTime } from "@/lib/format";
import { getWeekRange, getMonthRange } from "@/lib/dates";

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const { start: weekStart, end: weekEnd } = getWeekRange();
  const { start: monthStart, end: monthEnd } = getMonthRange();

  const { data: weekSessions } = await supabase
    .from("training_sessions")
    .select("id, date, time, location, attendance(count)")
    .gte("date", weekStart)
    .lte("date", weekEnd)
    .order("date")
    .order("time");

  const { data: allAttendance } = await supabase
    .from("attendance")
    .select("student_id, students:student_id(name), training_sessions:session_id(date)");

  const counts = new Map();
  for (const a of allAttendance || []) {
    if (!a.training_sessions || !a.students) continue;
    const date = a.training_sessions.date;
    if (date < monthStart || date > monthEnd) continue;

    const key = a.student_id;
    const entry = counts.get(key) || { name: a.students.name, week: 0, month: 0 };
    entry.month += 1;
    if (date >= weekStart && date <= weekEnd) {
      entry.week += 1;
    }
    counts.set(key, entry);
  }

  const frequency = Array.from(counts.values()).sort(
    (a, b) => b.month - a.month || a.name.localeCompare(b.name)
  );

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex gap-3">
          <Link
            href="/admin/sessions/new"
            className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
          >
            + New Session
          </Link>
          <Link
            href="/admin/students/new"
            className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-semibold hover:bg-neutral-100"
          >
            + New Student
          </Link>
        </div>
      </div>

      <h2 className="mt-8 text-lg font-bold">This Week&apos;s Sessions</h2>
      <div className="mt-3 overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Time</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Attendees</th>
            </tr>
          </thead>
          <tbody>
            {weekSessions?.map((s) => (
              <tr key={s.id} className="border-t border-neutral-200 hover:bg-neutral-50">
                <td className="px-4 py-3">
                  <Link href={`/admin/sessions/${s.id}`} className="font-medium hover:text-gold">
                    {formatDate(s.date)}
                  </Link>
                </td>
                <td className="px-4 py-3">{formatTime(s.time)}</td>
                <td className="px-4 py-3 text-neutral-500">{s.location || "—"}</td>
                <td className="px-4 py-3">{s.attendance?.[0]?.count ?? 0}</td>
              </tr>
            ))}
            {weekSessions?.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-neutral-400">
                  No sessions scheduled this week.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <h2 className="mt-8 text-lg font-bold">Attendance Frequency</h2>
      <div className="mt-3 overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              <th className="px-4 py-3 font-medium">Student</th>
              <th className="px-4 py-3 font-medium">This Week</th>
              <th className="px-4 py-3 font-medium">This Month</th>
            </tr>
          </thead>
          <tbody>
            {frequency.map((f) => (
              <tr key={f.name} className="border-t border-neutral-200">
                <td className="px-4 py-3">{f.name}</td>
                <td className="px-4 py-3">{f.week}</td>
                <td className="px-4 py-3">{f.month}</td>
              </tr>
            ))}
            {frequency.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-neutral-400">
                  No attendance recorded this month.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
