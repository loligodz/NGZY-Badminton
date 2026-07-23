import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SearchInput from "@/components/admin/SearchInput";
import StudentsTable from "@/components/admin/StudentsTable";

export default async function StudentsPage({ searchParams }) {
  const { q } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("students")
    .select("id, name, fee_per_session, notes")
    .order("name");
  if (q) query = query.ilike("name", `%${q}%`);

  const { data: students, error } = await query;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Students</h1>
        <Link
          href="/admin/students/new"
          className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
        >
          + New Student
        </Link>
      </div>

      <div className="mt-6">
        <SearchInput placeholder="Search students by name..." defaultValue={q} />
      </div>

      {error && <p className="text-sm text-red-600">{error.message}</p>}

      <div className="mt-4">
        <StudentsTable students={students || []} />
      </div>
    </div>
  );
}
