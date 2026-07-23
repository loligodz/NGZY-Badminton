import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SearchInput from "@/components/admin/SearchInput";
import SessionsTable from "@/components/admin/SessionsTable";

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

      <div className="mt-4">
        <SessionsTable sessions={sessions || []} />
      </div>
    </div>
  );
}
