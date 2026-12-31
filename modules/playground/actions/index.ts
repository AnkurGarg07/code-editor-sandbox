"use server";

import { db } from "@/db";
import { TemplateFolder } from "../lib/path-to-json";
import { getCurrentUser } from "@/modules/auth/actions/user";
import { playground } from "@/db/schema";
import { eq,and } from "drizzle-orm";
import { templateFile } from "@/db/schema";



export const getPlaygroundById = async (id: string) => {
  try {
    const playgroundData = await db.query.playground.findFirst({
      where: eq(playground.id, id),
      columns: {
        id: true,
        name: true,
      },
      with: {
        templateFile: {
          columns: {
            content: true,
          },
        },
      },
    });

    return playgroundData ?? null;
  } catch (error) {
    console.error("getPlaygroundById error:", error);
    throw error;
  }
};

export const SaveUpdatedCode = async (
  playgroundId: string,
  data: TemplateFolder,
) => {
  const user = await getCurrentUser();
  if (!user) return null;

  try {
    // Verify playground ownership
    const [existingPlayground] = await db
      .select({ id: playground.id })
      .from(playground)
      .where(
        and(
          eq(playground.id, playgroundId),
          eq(playground.userId, user.id),
        ),
      )
      .limit(1);

    if (!existingPlayground) {
      throw new Error("Playground not found or unauthorized");
    }

    // Insert or update template file
    const [updatedTemplateFile] = await db
      .insert(templateFile)
      .values({
        playgroundId,
        content: data,
      })
      .onConflictDoUpdate({
        target: templateFile.playgroundId,
        set: {
          content: data,
          updatedAt: new Date(),
        },
      })
      .returning();

    return updatedTemplateFile;
  } catch (error) {
    console.error("SaveUpdatedCode error:", error);
    return null;
  }
};