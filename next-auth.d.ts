
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    role: "free" | "premium" | "admin";
  }

  interface Session {
    user: {
      id: string;
      role: "free" | "premium" | "admin";
    } & DefaultSession["user"];
  }
}
