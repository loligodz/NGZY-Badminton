"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export default function ConfirmAction({
  action,
  label,
  confirmLabel,
  message,
  variant = "default",
  redirectTo,
}) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState(null);
  const router = useRouter();

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className={
          variant === "danger"
            ? "rounded-md border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
            : "rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
        }
      >
        {label}
      </button>
    );
  }

  return (
    <div className="rounded-md border border-neutral-300 p-4">
      <p className="text-sm">{message}</p>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              const res = await action();
              if (res?.error) {
                setError(res.error);
                return;
              }
              setConfirming(false);
              if (redirectTo) {
                router.push(redirectTo);
              } else {
                router.refresh();
              }
            })
          }
          className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-50"
        >
          {pending ? "Working..." : confirmLabel}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-semibold hover:bg-neutral-100"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
