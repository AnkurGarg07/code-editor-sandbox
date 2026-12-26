import type { Session } from "next-auth";
import { auth } from "@/auth";

export async function isLoggedIn(
  session?: Session | null
): Promise<boolean> {
  const currentSession = session === undefined ? await auth() : session;

  return Boolean(currentSession?.user?.id);
}
