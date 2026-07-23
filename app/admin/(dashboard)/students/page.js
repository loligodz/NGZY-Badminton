import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SearchInput from "@/components/admin/SearchInput";
import { formatCurrency } from "@/lib/format";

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

      <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Fee / Session</th>
              <th className="px-4 py-3 font-medium">Notes</th>
            </tr>
          </thead>
          <tbody>
            {students?.map((s) => (
              <tr key={s.id} className="border-t border-neutral-200 hover:bg-neutral-50">
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/students/${s.id}`}
                    className="font-medium hover:text-gold"
                  >
                    {s.name}
                  </Link>
                </td>
                <td className="px-4 py-3">{formatCurrency(s.fee_per_session)}</td>
                <td className="px-4 py-3 text-neutral-500">{s.notes || "—"}</td>
              </tr>
            ))}
            {students?.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-neutral-400">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
