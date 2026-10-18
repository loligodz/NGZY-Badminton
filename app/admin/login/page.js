"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login } from "./actions";
import Logo from "@/components/Logo";

const initialState = { error: null };

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-sm rounded-lg border border-neutral-200 bg-white p-8">
        <div className="flex justify-center">
          <Logo href="/" className="items-center" />
        </div>
        <h1 className="mt-6 text-center text-xl font-bold">Staff Login</h1>

        <form action={formAction} className="mt-6 flex flex-col gap-4">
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
          <div>
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
          </div>

          {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

          <button
            type="submit"
            disabled={pending}
            className="mt-2 rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            {pending ? "Signing in..." : "Sign In"}
          </button>

          <Link
            href="/admin/forgot-password"
            className="text-center text-sm text-neutral-500 hover:text-black"
          >
            Forgot your password?
          </Link>
        </form>
      </div>
    </div>
  );
}
