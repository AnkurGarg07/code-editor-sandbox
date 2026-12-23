"use server";

import { signIn, signOut } from "@/auth";

export async function loginWithGoogle() {
  await signIn("google");
}

export async function loginWithGitHub() {
  await signIn("github");
}

export async function logout() {
  await signOut({ redirectTo: "/auth/login" });
}