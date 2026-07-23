"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { matchNames, confirmAttendance } from "@/app/admin/(dashboard)/sessions/actions";

export default function AttendanceMatcher({ sessionId }) {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [excludedMatched, setExcludedMatched] = useState(new Set());
  const [excludedUnmatched, setExcludedUnmatched] = useState(new Set());
  const [newStudentFees, setNewStudentFees] = useState({});
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleCheckNames() {
    const names = text
      .split(/\r?\n|,/)
      .map((n) => n.trim())
      .filter(Boolean);

    if (names.length === 0) return;

    setError(null);
    setDone(false);
    startTransition(async () => {
      const res = await matchNames(names);
      setResult(res);
      setExcludedMatched(new Set());
      setExcludedUnmatched(new Set());
      setNewStudentFees({});
    });
  }

  function toggleSet(setter, key) {
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function handleConfirm() {
    setError(null);

    const matchedStudentIds = result.matched
      .filter((m) => !excludedMatched.has(m.studentId))
      .map((m) => m.studentId);

    const newStudents = result.unmatched
      .filter((n) => !excludedUnmatched.has(n))
      .map((name) => ({ name, fee: Number(newStudentFees[name]) }));

    const invalidFee = newStudents.some(
      (s) => !Number.isFinite(s.fee) || s.fee <= 0
    );
    if (invalidFee) {
      setError("Enter a valid positive fee for every new student before confirming.");
      return;
    }

    if (matchedStudentIds.length === 0 && newStudents.length === 0) {
      setError("Select at least one student.");
      return;
    }

    startTransition(async () => {
      const res = await confirmAttendance(sessionId, {
        matchedStudentIds,
        newStudents,
      });
      if (res?.error) {
        setError(res.error);
        return;
      }
      setDone(true);
      setResult(null);
      setText("");
      router.refresh();
    });
  }

  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-5">
      <h3 className="font-semibold">Log Attendance</h3>
      <p className="mt-1 text-sm text-neutral-500">
        Paste student names, one per line (or comma-separated).
      </p>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        placeholder={"Jane Tan\nJohn Lim"}
        className="mt-3 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
      />

      <button
        type="button"
        onClick={handleCheckNames}
        disabled={pending || !text.trim()}
        className="mt-3 rounded-md border border-neutral-300 px-4 py-2 text-sm font-semibold hover:bg-neutral-100 disabled:opacity-50"
      >
        {pending && !result ? "Checking..." : "Check Names"}
      </button>

      {done && <p className="mt-3 text-sm text-green-600">Attendance recorded.</p>}

      {result && (
        <div className="mt-5 flex flex-col gap-5">
          {result.matched.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-neutral-500">
                MATCHED ({result.matched.length})
              </p>
              <ul className="mt-2 flex flex-col gap-1">
                {result.matched.map((m) => (
                  <li key={m.studentId} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={!excludedMatched.has(m.studentId)}
                      onChange={() => toggleSet(setExcludedMatched, m.studentId)}
                    />
                    <span className="text-green-600">✓</span>
                    <span>{m.studentName}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.unmatched.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-neutral-500">
                NOT FOUND — CREATE STUDENT? ({result.unmatched.length})
              </p>
              <ul className="mt-2 flex flex-col gap-2">
                {result.unmatched.map((name) => (
                  <li key={name} className="flex flex-wrap items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={!excludedUnmatched.has(name)}
                      onChange={() => toggleSet(setExcludedUnmatched, name)}
                    />
                    <span className="text-red-600">✕</span>
                    <span>{name}</span>
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="Fee/session"
                      disabled={excludedUnmatched.has(name)}
                      value={newStudentFees[name] || ""}
                      onChange={(e) =>
                        setNewStudentFees((prev) => ({
                          ...prev,
                          [name]: e.target.value,
                        }))
                      }
                      className="w-28 rounded-md border border-neutral-300 px-2 py-1 text-sm disabled:opacity-50"
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="button"
            onClick={handleConfirm}
            disabled={pending}
            className="self-start rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            {pending ? "Saving..." : "Confirm Attendance"}
          </button>
        </div>
      )}
    </div>
  );
}
