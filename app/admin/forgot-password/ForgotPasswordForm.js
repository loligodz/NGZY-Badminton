"use client";

import { useActionState } from "react";
import Link from "next/link";
import { requestPasswordReset } from "./actions";

export default function ForgotPasswordForm({ linkError }) {
  const [state, formAction, pending] = useActionState(requestPasswordReset, {
    error: linkError
      ? "That reset link is invalid or has expired. Request a new one below."
      : null,
    sent: false,
  });

  if (state.sent) {
    return (
      <div className="mt-6 flex flex-col gap-4 text-center">
        <p className="text-sm text-neutral-600">
          If an account exists for that email, a password reset link is on its
          way. Check your inbox (and spam folder), then open the link in this
          same browser.
        </p>
        <Link href="/admin/login" className="text-sm text-neutral-500 hover:text-black">
          Back to login
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="mt-6 flex flex-col gap-4">
      <p className="text-sm text-neutral-600">
        Enter the email you use to sign in and we&apos;ll send you a link to
        reset your password.
      </p>
      <div>
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
        />
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-50"
      >
        {pending ? "Sending..." : "Send Reset Link"}
      </button>

      <Link
        href="/admin/login"
        className="text-center text-sm text-neutral-500 hover:text-black"
      >
        Back to login
      </Link>
    </form>
  );
}
