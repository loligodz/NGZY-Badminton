import { updateSession } from "@/lib/supabase/session";

export async function proxy(request) {
  return await updateSession(request);
}

export const config = {
  matcher: ["/admin/:path*"],
};
