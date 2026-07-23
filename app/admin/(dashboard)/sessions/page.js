import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SearchInput from "@/components/admin/SearchInput";
import { formatDate, formatTime } from "@/lib/format";

export default async function SessionsPage({ searchParams }) {
  const { q } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("training_sessions")
    .select("id, date, time, location, attendance(count)")
    .order("date", { ascending: false })
    .order("time", { ascending: false });

  if (q) query = query.ilike("location", `%${q}%`);

  const { data: sessions, error } = await query;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Sessions</h1>
        <Link
          href="/admin/sessions/new"
          className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
        >
          + New Session
        </Link>
      </div>

      <div className="mt-6">
        <SearchInput placeholder="Search sessions by location..." defaultValue={q} />
      </div>

      {error && <p className="text-sm text-red-600">{error.message}</p>}

      <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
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
            {sessions?.map((s) => (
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
            {sessions?.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-neutral-400">
                  No sessions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
