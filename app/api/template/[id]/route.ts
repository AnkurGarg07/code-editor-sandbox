import { scanTemplateDirectory } from "@/modules/playground/lib/path-to-json";
import { db } from "@/db";
import { templatePaths } from "@/lib/template";
import path from "path";
import { NextRequest } from "next/server";
import { playground } from "@/db/schema";
import { eq } from "drizzle-orm";

function validateJsonStructure(data: unknown): boolean {
  try {
    JSON.parse(JSON.stringify(data)); // Ensures it's serializable
    return true;
  } catch (error) {
    console.error("Invalid JSON structure:", error);
    return false;
  }
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!id) {
    return Response.json({ error: "Missing playground ID" }, { status: 400 });
  }

  const [playgroundData] = await db
    .select()
    .from(playground)
    .where(eq(playground.id, id))
    .limit(1);

  if (!playgroundData) {
    return Response.json({ error: "Playground not found" }, { status: 404 });
  }

  const templateKey = playgroundData.template as keyof typeof templatePaths;
  const templatePath = templatePaths[templateKey];

  if (!templatePath) {
    return Response.json({ error: "Invalid template" }, { status: 404 });
  }

  try {
    const inputPath = path.join(process.cwd(), templatePath);
    const result = await scanTemplateDirectory(inputPath);

    // Validate the JSON structure before returning it.
    if (!validateJsonStructure(result.items)) {
      return Response.json({ error: "Invalid JSON structure" }, { status: 500 });
    }

    return Response.json({ success: true, templateJson: result }, { status: 200 });
  } catch (error) {
    console.error("Error generating template JSON:", error);
    return Response.json({ error: "Failed to generate template" }, { status: 500 });
  }
}
