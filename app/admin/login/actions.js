"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(prevState, formData) {
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString();

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    if (error.code === "email_not_confirmed") {
      return { error: "This account's email hasn't been confirmed yet." };
    }
    if (error.code !== "invalid_credentials") {
      console.error("Sign-in failed:", error);
      return {
        error:
          "The login service isn't responding right now (it may be waking up). Wait a minute and try again.",
      };
    }
    return { error: "Invalid email or password." };
  }

  redirect("/admin");
}
