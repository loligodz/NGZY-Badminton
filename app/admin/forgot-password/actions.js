"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export async function requestPasswordReset(prevState, formData) {
  const email = formData.get("email")?.toString().trim();
  if (!email) return { error: "Enter your email address.", sent: false };

  const h = await headers();
  const host = h.get("host");
  const origin =
    h.get("origin") ??
    `${host?.startsWith("localhost") ? "http" : "https"}://${host}`;

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback`,
  });

  if (error) {
    if (error.code === "over_email_send_rate_limit" || error.status === 429) {
      return {
        error: "Too many reset emails requested. Please wait a few minutes and try again.",
        sent: false,
      };
    }
    // status 0 = couldn't reach Supabase; 5xx = it's down or waking from a pause.
    if (error.name === "AuthRetryableFetchError" || !error.status || error.status >= 500) {
      console.error("Password reset: auth service unavailable:", error);
      return {
        error:
          "The login service isn't responding right now (it may be waking up). Wait a minute and try again.",
        sent: false,
      };
    }
    console.error("Password reset request failed:", error);
    return { error: "Couldn't send the reset email. Please try again.", sent: false };
  }

  // Same response whether or not the address has an account, so the form
  // can't be used to discover which emails are registered.
  return { error: null, sent: true };
}
