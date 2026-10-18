import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Landing point for the password-reset email link. Signs the person in with
// the one-time code/token, then sends them to choose a new password.
export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");

  const supabase = await createClient();

  let error = null;
  if (code) {
    ({ error } = await supabase.auth.exchangeCodeForSession(code));
  } else if (tokenHash && type === "recovery") {
    ({ error } = await supabase.auth.verifyOtp({
      type: "recovery",
      token_hash: tokenHash,
    }));
  } else {
    error = new Error("Missing code");
  }

  if (error) {
    return NextResponse.redirect(`${origin}/admin/forgot-password?error=invalid_link`);
  }

  return NextResponse.redirect(`${origin}/admin/reset-password`);
}
