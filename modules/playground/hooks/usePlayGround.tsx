import { useState, useEffect, useCallback, useRef } from "react";
import { toast } from "sonner";

import type { TemplateFolder } from "../lib/path-to-json";
import { getPlaygroundById, SaveUpdatedCode } from "../actions";

type PlaygroundData = NonNullable<Awaited<ReturnType<typeof getPlaygroundById>>>;

interface UsePlaygroundReturn {
  playgroundData: PlaygroundData | null;
  templateData: TemplateFolder | null;
  isLoading: boolean;
  error: string | null;
  loadPlayground: () => Promise<void>;
  saveTemplateData: (data: TemplateFolder) => Promise<void>;
}

export const usePlayground = (id: string): UsePlaygroundReturn => {
  const [playgroundData, setPlaygroundData] = useState<PlaygroundData | null>(
    null
  );
  const [templateData, setTemplateData] = useState<TemplateFolder | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const loadedId = useRef<string | null>(null);
  const loadGeneration = useRef(0);

  const loadPlayground = useCallback(async () => {
    if (!id) return;

    const generation = ++loadGeneration.current;
    const isCurrentLoad = () => loadGeneration.current === generation;

    try {
      setIsLoading(true);
      setError(null);
      setPlaygroundData(null);
      setTemplateData(null);

      const data = await getPlaygroundById(id);
      if (!isCurrentLoad()) return;
      if (!data) {
        throw new Error(`Playground not found: ${id}`);
      }

      setPlaygroundData(data);
      const rawContent = data?.templateFile?.content;

      if (rawContent !== null && rawContent !== undefined) {
        const parsedContent =
          typeof rawContent === "string" ? JSON.parse(rawContent) : rawContent;
        if (
          typeof parsedContent === "object" &&
          parsedContent !== null &&
          "folderName" in parsedContent &&
          typeof parsedContent.folderName === "string" &&
          "items" in parsedContent &&
          Array.isArray(parsedContent.items)
        ) {
          setTemplateData(parsedContent);
          toast.success("playground loaded successfully");
          return;
        }
      }

      const res = await fetch(`/api/template/${id}`);
      if (!isCurrentLoad()) return;

      if (!res.ok) throw new Error(`Failed to load template: ${res.status}`);

      const templateRes = await res.json();
      if (!isCurrentLoad()) return;

      let loadedTemplateData: TemplateFolder;
      if (templateRes.templateJson && Array.isArray(templateRes.templateJson)) {
        loadedTemplateData = {
          folderName: "Root",
          items: templateRes.templateJson,
        };
      } else {
        loadedTemplateData = templateRes.templateJson || {
            folderName: "Root",
            items: [],
          };
      }
      setTemplateData(loadedTemplateData);
      setPlaygroundData({
        ...data,
        templateFile: { content: loadedTemplateData },
      });
      toast.success("Template loaded successfully");
    } catch (error) {
      if (!isCurrentLoad()) return;
      console.error("Error loading playground:", error);
      setError("Failed to load playground data");
      toast.error("Failed to load playground data");
    } finally {
      if (isCurrentLoad()) {
        setIsLoading(false);
      }
    }
  }, [id]);

  const saveTemplateData = useCallback(async (data: TemplateFolder) => {
    try {
      await SaveUpdatedCode(id, data);
      setTemplateData(data);
      setPlaygroundData((current) =>
        current ? { ...current, templateFile: { content: data } } : current
      );
      toast.success("Changes saved successfully");
    } catch (error) {
      console.error("Error saving template data:", error);
      toast.error("Failed to save changes");
      throw error;
    }
  }, [id]);

  useEffect(() => {
    if (loadedId.current === id) return;
    loadedId.current = id;
    void loadPlayground();
  }, [id, loadPlayground]);

  return {
    playgroundData,
    templateData,
    isLoading,
    error,
    loadPlayground,
    saveTemplateData,
  };
};
