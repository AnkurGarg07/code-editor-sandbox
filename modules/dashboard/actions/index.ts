"use server";

import { db } from "@/db";
import { playground, users } from "@/db/schema";
import { getCurrentUser } from "@/modules/auth/actions/user";
import { eq, desc } from "drizzle-orm";
import { use } from "react";

export async function getAllPlaygroundsForCurrentUser() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return [];
    }

    const playgrounds = await db
    .select({
      id: playground.id,
      name: playground.name,
      description: playground.description,
      template: playground.template,
      createdAt: playground.createdAt,
      updatedAt: playground.updatedAt,
      userId: playground.userId,
      user: {
        id: users.id,
        name: users.name,
        email: users.email,
        image: users.image,
        role: users.role,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
      },
    })
    .from(playground)
    .innerJoin(users, eq(playground.userId, users.id))
    .where(eq(playground.userId, currentUser.id))
    .orderBy(desc(playground.createdAt));
    return playgrounds;
  } catch (error) {
    console.error("Error fetching user playgrounds:", error);
    return [];
  }
}