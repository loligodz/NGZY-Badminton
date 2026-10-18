"use client";

import { useActionState } from "react";
import { updatePassword } from "./actions";
import Logo from "@/components/Logo";

const initialState = { error: null };

export default function ResetPasswordPage() {
  const [state, formAction, pending] = useActionState(updatePassword, initialState);

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-sm rounded-lg border border-neutral-200 bg-white p-8">
        <div className="flex justify-center">
          <Logo href="/" className="items-center" />
        </div>
        <h1 className="mt-6 text-center text-xl font-bold">Choose a New Password</h1>

        <form action={formAction} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="password" className="text-sm font-medium">
              New password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              minLength={8}
              required
              autoComplete="new-password"
              className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
            <p className="mt-1 text-xs text-neutral-400">At least 8 characters.</p>
          </div>
          <div>
            <label htmlFor="confirm" className="text-sm font-medium">
              Confirm new password
            </label>
            <input
              id="confirm"
              name="confirm"
              type="password"
              minLength={8}
              required
              autoComplete="new-password"
              className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
          </div>

          {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

          <button
            type="submit"
            disabled={pending}
            className="mt-2 rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            {pending ? "Saving..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
