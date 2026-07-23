"use client";

import { useState, useTransition } from "react";

export default function BulkDeleteBar({
  selectMode,
  onToggleSelectMode,
  selectedCount,
  onDelete,
  itemLabel,
}) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState(null);

  function handleDelete() {
    setError(null);
    startTransition(async () => {
      const res = await onDelete();
      if (res?.error) {
        setError(res.error);
        return;
      }
      setConfirming(false);
    });
  }

  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        {selectMode &&
          selectedCount > 0 &&
          (!confirming ? (
            <>
              <span>{selectedCount} selected</span>
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className="rounded-md border border-red-300 px-3 py-1.5 font-semibold text-red-600 hover:bg-red-50"
              >
                Delete Selected
              </button>
            </>
          ) : (
            <>
              <span className="text-red-600">
                Delete {selectedCount} {itemLabel}? This cannot be undone.
              </span>
              <button
                type="button"
                disabled={pending}
                onClick={handleDelete}
                className="rounded-md bg-black px-3 py-1.5 font-semibold text-white hover:bg-neutral-800 disabled:opacity-50"
              >
                {pending ? "Deleting..." : "Confirm"}
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="rounded-md border border-neutral-300 px-3 py-1.5 font-semibold hover:bg-neutral-100"
              >
                Cancel
              </button>
            </>
          ))}
        {error && <span className="text-red-600">{error}</span>}
      </div>
      <button
        type="button"
        onClick={onToggleSelectMode}
        className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-semibold hover:bg-neutral-100"
      >
        {selectMode ? "Cancel" : "Select"}
      </button>
    </div>
  );
}
