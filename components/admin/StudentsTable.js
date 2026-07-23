"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatCurrency } from "@/lib/format";
import { deleteStudents } from "@/app/admin/(dashboard)/students/actions";
import BulkDeleteBar from "./BulkDeleteBar";

export default function StudentsTable({ students }) {
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState(new Set());
  const router = useRouter();

  function toggle(id) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setSelected((prev) =>
      prev.size === students.length ? new Set() : new Set(students.map((s) => s.id))
    );
  }

  async function handleDelete() {
    const res = await deleteStudents(Array.from(selected));
    router.refresh();
    if (res?.error) return res;
    setSelected(new Set());
    setSelectMode(false);
    return res;
  }

  return (
    <div>
      <BulkDeleteBar
        selectMode={selectMode}
        onToggleSelectMode={() => {
          setSelectMode((v) => !v);
          setSelected(new Set());
        }}
        selectedCount={selected.size}
        onDelete={handleDelete}
        itemLabel="student(s)"
      />

      <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              {selectMode && (
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={students.length > 0 && selected.size === students.length}
                    onChange={toggleAll}
                  />
                </th>
              )}
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Fee / Session</th>
              <th className="px-4 py-3 font-medium">Notes</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-t border-neutral-200 hover:bg-neutral-50">
                {selectMode && (
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.has(s.id)}
                      onChange={() => toggle(s.id)}
                    />
                  </td>
                )}
                <td className="px-4 py-3">
                  {selectMode ? (
                    <span className="font-medium">{s.name}</span>
                  ) : (
                    <Link
                      href={`/admin/students/${s.id}`}
                      className="font-medium hover:text-gold"
                    >
                      {s.name}
                    </Link>
                  )}
                </td>
                <td className="px-4 py-3">{formatCurrency(s.fee_per_session)}</td>
                <td className="px-4 py-3 text-neutral-500">{s.notes || "—"}</td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr>
                <td
                  colSpan={selectMode ? 4 : 3}
                  className="px-4 py-6 text-center text-neutral-400"
                >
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
