"use server";
import type { Template } from "../types";
import { db } from "@/db";
import { playground, starMark, users } from "@/db/schema";
import { getCurrentUser } from "@/modules/auth/actions/user";
import { eq, desc, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";

//get all playgrounds for current user
export const getAllPlaygroundsForCurrentUser = async () => {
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
        favoritePlaygroundId: starMark.playgroundId,
      })
      .from(playground)
      .innerJoin(users, eq(playground.userId, users.id))
      .leftJoin(
        starMark,
        and(
          eq(starMark.playgroundId, playground.id),
          eq(starMark.userId, currentUser.id),
        ),
      )
      .where(eq(playground.userId, currentUser.id))
      .orderBy(desc(playground.createdAt));
    return playgrounds.map(({ favoritePlaygroundId, ...project }) => ({
      ...project,
      isFavorite: favoritePlaygroundId !== null,
    }));
  } catch (error) {
    console.error("Error fetching user playgrounds:", error);
    return [];
  }
};

export const getFavoritePlaygroundsForCurrentUser = async () => {
  const currentUser = await getCurrentUser();
  if (!currentUser?.id) {
    return [];
  }

  return db
    .select({
      id: playground.id,
      name: playground.name,
      template: playground.template,
    })
    .from(starMark)
    .innerJoin(
      playground,
      and(
        eq(playground.id, starMark.playgroundId),
        eq(playground.userId, currentUser.id),
      ),
    )
    .where(eq(starMark.userId, currentUser.id))
    .orderBy(desc(starMark.createdAt));
};

export const setPlaygroundFavoriteForCurrentUser = async (
  playgroundId: string,
  isFavorite: boolean,
) => {
  const currentUser = await getCurrentUser();
  if (!currentUser?.id) {
    throw new Error("Unauthorized");
  }
  if (!playgroundId.trim() || typeof isFavorite !== "boolean") {
    throw new Error("Invalid favorite request");
  }

  const [ownedPlayground] = await db
    .select({ id: playground.id })
    .from(playground)
    .where(
      and(
        eq(playground.id, playgroundId),
        eq(playground.userId, currentUser.id),
      ),
    )
    .limit(1);

  if (!ownedPlayground) {
    throw new Error("Playground not found");
  }

  if (isFavorite) {
    await db
      .insert(starMark)
      .values({ userId: currentUser.id, playgroundId })
      .onConflictDoNothing();
  } else {
    await db
      .delete(starMark)
      .where(
        and(
          eq(starMark.userId, currentUser.id),
          eq(starMark.playgroundId, playgroundId),
        ),
      );
  }

  revalidatePath("/dashboard");
  return isFavorite;
};

//create playground for current user
export const createPlaygroundForCurrentUser = async (data: {
  name: string;
  description: string;
  template: Template;
}) => {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser?.id) {
      throw new Error("Unauthorized");
    }

    const { name, description, template } = data;

    if (!name.trim()) {
      throw new Error("Project name is required");
    }

    const [newPlayground] = await db
      .insert(playground)
      .values({
        name: name.trim(),
        description: description.trim(),
        template,
        userId: currentUser.id,
      })
      .returning();

    if (!newPlayground) {
      throw new Error("Failed to create playground");
    }

    revalidatePath("/dashboard");
    return newPlayground;
  } catch (error) {
    console.error("Error creating playground:", error);
    throw new Error("Failed to create playground");
  }
};

//delete playground for current user by playgroundId
export const deletePlaygroundForCurrentUser = async (playgroundId: string) => {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser?.id) {
      throw new Error("Unauthorized");
    }

    await db
      .delete(playground)
      .where(
        and(
          eq(playground.id, playgroundId),
          eq(playground.userId, currentUser.id),
        ),
      )
      .execute();
    revalidatePath("/dashboard");
  } catch (error) {
    console.error("Error deleting playground:", error);
    throw new Error("Failed to delete playground");
  }
};

//update playground for current user by playgroundId
export const updatePlaygroundForCurrentUser = async (
  playgroundId: string,
  data: {
    name?: string;
    description?: string;
  },
) => {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser?.id) {
      throw new Error("Unauthorized");
    }
    const { name, description } = data;

    await db
      .update(playground)
      .set({
        name,
        description,
      })
      .where(
        and(
          eq(playground.id, playgroundId),
          eq(playground.userId, currentUser.id),
        ),
      )
      .execute();

    revalidatePath("/dashboard");
  } catch (error) {
    console.error("Error updating playground:", error);
    throw new Error("Failed to update playground");
  }
};

//duplicate playground for current user by playgroundId
export const duplicatePlaygroundForCurrentUser = async (
  playgroundId: string,
) => {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser?.id) {
      throw new Error("Unauthorized");
    }
    const [originalPlayground] = await db
      .select()
      .from(playground)
      .where(
        and(
          eq(playground.id, playgroundId),
          eq(playground.userId, currentUser.id),
        ),
      )
      .limit(1);

    if (!originalPlayground) {
      throw new Error("Playground not found");
    }

    const [duplicatedPlayground] = await db
      .insert(playground)
      .values({
        name: `${originalPlayground.name} (Copy)`,
        description: originalPlayground.description,
        template: originalPlayground.template,
        userId: currentUser.id,
      })
      .returning();
    revalidatePath("/dashboard");
    
  } catch (error) {
    console.error("Error duplicating playground:", error);
    throw new Error("Failed to duplicate playground");
  }
};
