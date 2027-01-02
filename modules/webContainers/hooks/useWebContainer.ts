import { useState, useEffect, useCallback } from "react";
import { WebContainer } from "@webcontainer/api";

interface WebContainerSession {
  projectId: string;
  promise: Promise<WebContainer>;
  serverUrl: string | null;
}

interface WebContainerWindow extends Window {
  __codeEditorWebContainerSession?: WebContainerSession;
}

function getWebContainerSession(projectId: string): WebContainerSession {
  const browserWindow = window as WebContainerWindow;
  const existingSession = browserWindow.__codeEditorWebContainerSession;

  if (existingSession?.projectId === projectId) {
    return existingSession;
  }

  const promise = existingSession
    ? existingSession.promise.then(
        (instance) => {
          instance.teardown();
          return WebContainer.boot();
        },
        () => WebContainer.boot(),
      )
    : WebContainer.boot();
  const session = { projectId, promise, serverUrl: null };
  browserWindow.__codeEditorWebContainerSession = session;

  void promise.catch(() => {
    if (browserWindow.__codeEditorWebContainerSession === session) {
      delete browserWindow.__codeEditorWebContainerSession;
    }
  });

  return session;
}

interface webContainerReturn {
  serverUrl: string | null;
  isLoading: boolean;
  error: string | null;
  instance: WebContainer | null;
  writeFileSync: (path: string, content: string) => Promise<void>;
}

interface WebContainerState {
  projectId: string;
  serverUrl: string | null;
  isLoading: boolean;
  error: string | null;
  instance: WebContainer | null;
}

export const useWebContainer = (projectId: string): webContainerReturn => {
  const [containerState, setContainerState] = useState<WebContainerState>({
    projectId,
    serverUrl: null,
    isLoading: true,
    error: null,
    instance: null,
  });
  const isCurrentProject = containerState.projectId === projectId;
  const serverUrl = isCurrentProject ? containerState.serverUrl : null;
  const isLoading = !isCurrentProject || containerState.isLoading;
  const error = isCurrentProject ? containerState.error : null;
  const instance = isCurrentProject ? containerState.instance : null;

  useEffect(() => {
    let mounted = true;
    let unsubscribeFromServerReady: (() => void) | undefined;
    const session = getWebContainerSession(projectId);

    session.promise
      .then((webcontainerInstance) => {
        if (!mounted) return;

        unsubscribeFromServerReady = webcontainerInstance.on(
          "server-ready",
          (_port, url) => {
            session.serverUrl = url;
            if (mounted) {
              setContainerState((current) =>
                current.projectId === projectId
                  ? { ...current, serverUrl: url }
                  : current,
              );
            }
          },
        );

        setContainerState({
          projectId,
          serverUrl: session.serverUrl,
          isLoading: false,
          error: null,
          instance: webcontainerInstance,
        });
      })
      .catch((error: unknown) => {
        console.error("Failed to initialize WebContainer:", error);
        if (mounted) {
          setContainerState({
            projectId,
            serverUrl: null,
            isLoading: false,
            error:
              error instanceof Error
                ? error.message
                : "Failed to initialize WebContainer",
            instance: null,
          });
        }
      });

    return () => {
      mounted = false;
      unsubscribeFromServerReady?.();
    };
  }, [projectId]);

  const writeFileSync = useCallback(
    async (path: string, content: string): Promise<void> => {
      if (!instance) {
        throw new Error("WebContainer instance is not available");
      }

      try {
        const pathParts = path.split("/");
        const folderPath = pathParts.slice(0, -1).join("/");

        if (folderPath) {
          await instance.fs.mkdir(folderPath, { recursive: true }); // Create folder structure recursively
        }

        await instance.fs.writeFile(path, content);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to write file";
        console.error(`Failed to write file at ${path}:`, err);
        throw new Error(`Failed to write file at ${path}: ${errorMessage}`);
      }
    },
    [instance]
  );

  return { serverUrl, isLoading, error, instance, writeFileSync };
};

