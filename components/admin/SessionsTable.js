"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatDate, formatTime } from "@/lib/format";
import { deleteSessions } from "@/app/admin/(dashboard)/sessions/actions";
import BulkDeleteBar from "./BulkDeleteBar";

export default function SessionsTable({ sessions }) {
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
      prev.size === sessions.length ? new Set() : new Set(sessions.map((s) => s.id))
    );
  }

  async function handleDelete() {
    const res = await deleteSessions(Array.from(selected));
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
        itemLabel="session(s)"
      />

      <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              {selectMode && (
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={sessions.length > 0 && selected.size === sessions.length}
                    onChange={toggleAll}
                  />
                </th>
              )}
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Time</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Attendees</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s) => (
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
                    <span className="font-medium">{formatDate(s.date)}</span>
                  ) : (
                    <Link
                      href={`/admin/sessions/${s.id}`}
                      className="font-medium hover:text-gold"
                    >
                      {formatDate(s.date)}
                    </Link>
                  )}
                </td>
                <td className="px-4 py-3">{formatTime(s.time)}</td>
                <td className="px-4 py-3 text-neutral-500">{s.location || "—"}</td>
                <td className="px-4 py-3">{s.attendance?.[0]?.count ?? 0}</td>
              </tr>
            ))}
            {sessions.length === 0 && (
              <tr>
                <td
                  colSpan={selectMode ? 5 : 4}
                  className="px-4 py-6 text-center text-neutral-400"
                >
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
