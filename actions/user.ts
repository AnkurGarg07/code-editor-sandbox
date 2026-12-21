
"use server";

import { db } from "@/db";
import { users } from "@/db/schema";
import { auth } from "@/auth";
import { accounts } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

// Get currently logged-in user
export async function getCurrentUser() {
  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  const [user] = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      image: users.image,
      role: users.role,
    })
    .from(users)
    .where(eq(users.id, session.user.id))
    .limit(1);

  return user ?? null;
}

// Get user by ID
export async function getUserById(userId: string) {
  const session = await auth();

  if (!session?.user) {
    return null;
  }

  // Only admins or the user themselves can access this data
  if (
    session.user.id !== userId &&
    session.user.role !== "admin"
  ) {
    return null;
  }

  const [user] = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      image: users.image,
      role: users.role,
    })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return user ?? null;
}

// Get all users (admin only)
export async function getAllUsers() {
  const session = await auth();

  if (!session?.user || session.user.role !== "admin") {
    return [];
  }

  const allUsers = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      image: users.image,
      role: users.role,
    })
    .from(users)
    .orderBy(desc(users.createdAt));

  return allUsers;
}

export async function getAccountByUserId(userId: string) {
  const session = await auth();

  if (!session?.user) {
    return null;
  }

  // Only the account owner or admin can access
  if (
    session.user.id !== userId &&
    session.user.role !== "admin"
  ) {
    return null;
  }

  const userAccounts = await db
    .select({
      id: accounts.providerAccountId,
      userId: accounts.userId,
      type: accounts.type,
      provider: accounts.provider,
      providerAccountId: accounts.providerAccountId,
    })
    .from(accounts)
    .where(eq(accounts.userId, userId));

  return userAccounts;
}