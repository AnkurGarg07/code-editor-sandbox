"use client";

import { usePlayground } from "@/modules/playground/hooks/usePlayGround";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { TemplateFileTree } from "@/modules/playground/components/playground-explorer";
import { useEffect, useState } from "react";
import type { TemplateFile } from "@/modules/playground/lib/path-to-json";
import { useFileExplorer } from "@/modules/playground/hooks/useFileExplorer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { FileText, Save, Settings, X } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaygroundEditor } from "@/modules/playground/components/playground-editor";
import { useWebContainer } from "@/modules/webContainers/hooks/useWebContainer";
import { WebContainerPreview } from "@/modules/webContainers/components/webcontainer-preview";

export default function PlaygroundClient({ id }: { id: string }) {
  const { playgroundData, templateData } = usePlayground(id);
  const [isPreviewVisible, setIsPreviewVisible] = useState(false);
  const {
    serverUrl,
    isLoading: containerLoading,
    error: containerError,
    instance,
  } = useWebContainer(id);
  // const [activeFile, setActiveFile] = useState<TemplateFile | undefined>();
  const {
    setTemplateData,
    setActiveFileId,
    setPlaygroundId,
    activeFileId,
    closeAllFiles,
    closeFile,
    openFile,
    openFiles,
  } = useFileExplorer();

  useEffect(() => {
    setPlaygroundId(id);
  }, [id, setPlaygroundId]);

  useEffect(() => {
    if (templateData && !openFiles.length) {
      setTemplateData(templateData);
    }
  }, [templateData, setTemplateData, openFiles.length]);

  const handleFileSelect = (file: TemplateFile) => {
    console.log("Selected file:", file);
    openFile(file);
  };

  const activeFile = openFiles.find((file) => file.id === activeFileId);
  const hasUnsavedChanges = openFiles.some((file) => file.hasUnsavedChanges);

  return (
    <>
      <TemplateFileTree
        data={templateData ?? { folderName: "Root", items: [] }}
        onFileSelect={handleFileSelect}
        selectedFile={activeFile}
        title="File Explorer"
        onAddFile={() => {}}
        onAddFolder={() => {}}
        onDeleteFile={() => {}}
        onDeleteFolder={() => {}}
        onRenameFile={() => {}}
        onRenameFolder={() => {}}
      />
      <SidebarInset className="min-h-0 min-w-0 overflow-hidden">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />

          <div className="flex flex-1 items-center gap-2">
            <div className="flex flex-col flex-1">
              <h1 className="text-sm font-medium">
                {playgroundData?.name || "Code Playground"}
              </h1>
              <p className="text-xs text-muted-foreground">
                {openFiles.length} File(s) Open
                {hasUnsavedChanges && " • Unsaved changes"}
              </p>
            </div>

            <div className="flex items-center gap-1">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {}}
                      disabled={!activeFile || !activeFile.hasUnsavedChanges}
                    >
                      <Save className="h-4 w-4" />
                    </Button>
                  }
                />
                <TooltipContent>Save (Ctrl+S)</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {}}
                      disabled={!hasUnsavedChanges}
                    >
                      <Save className="h-4 w-4" /> All
                    </Button>
                  }
                />
                <TooltipContent>Save All (Ctrl+Shift+S)</TooltipContent>
              </Tooltip>

              {/* <ToggleAI
                isEnabled={()=>{}}
                onToggle={()=>{}}
                suggestionLoading={()=>{}}
               /> */}

              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4" />
                    </Button>
                  }
                />
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={() => setIsPreviewVisible(!isPreviewVisible)}
                  >
                    {isPreviewVisible ? "Hide Preview" : "Preview"}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={closeAllFiles}>
                    Close All Files
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          {openFiles.length > 0 || isPreviewVisible ? (
            <div className="flex min-h-0 flex-1 flex-col">
              {openFiles.length > 0 && (
                <div className="border-b bg-muted/30">
                  <Tabs
                    value={activeFileId || ""}
                    onValueChange={setActiveFileId}
                  >
                    <div className="flex items-center justify-between px-4 py-2">
                      <TabsList className="h-8 bg-transparent p-0">
                        {openFiles.map((file) => (
                          <TabsTrigger
                            key={file.id}
                            value={file.id}
                            className="relative h-8 px-3 data-[state=active]:bg-background data-[state=active]:shadow-sm group"
                          >
                            <div className="flex items-center gap-2">
                              <FileText className="h-3 w-3" />
                              <span>
                                {file.filename}.{file.fileExtension}
                              </span>
                              {file.hasUnsavedChanges && (
                                <span className="h-2 w-2 rounded-full bg-orange-500" />
                              )}
                              <span
                                className="ml-2 h-4 w-4 hover:bg-destructive hover:text-destructive-foreground rounded-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  closeFile(file.id);
                                }}
                              >
                                <X className="h-3 w-3" />
                              </span>
                            </div>
                          </TabsTrigger>
                        ))}
                      </TabsList>

                      {openFiles.length > 1 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={closeAllFiles}
                          className="h-6 px-2 text-xs"
                        >
                          Close All
                        </Button>
                      )}
                    </div>
                  </Tabs>
                </div>
              )}
              <div className="min-h-0 flex-1 overflow-hidden">
                <ResizablePanelGroup>
                  <ResizablePanel
                    defaultSize={isPreviewVisible ? "50%" : "100%"}
                  >
                    {openFiles.length > 0 ? (
                      <PlaygroundEditor
                        activeFile={activeFile}
                        content={activeFile?.content || ""}
                        onContentChange={() => {}}
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-4 text-muted-foreground">
                        <FileText className="h-16 w-16 text-muted-foreground" />
                        <div className="text-center">
                          <p className="text-lg font-medium">No files open</p>
                          <p className="text-sm text-muted-foreground">
                            Select a file from the sidebar to start editing
                          </p>
                        </div>
                      </div>
                    )}
                  </ResizablePanel>
                  {isPreviewVisible && templateData && (
                    <>
                      <ResizableHandle />
                      <ResizablePanel defaultSize="50%">
                        <WebContainerPreview
                          key={id}
                          templateData={templateData}
                          instance={instance}
                          isLoading={containerLoading}
                          error={containerError}
                          serverUrl={serverUrl}
                        />
                      </ResizablePanel>
                    </>
                  )}
                </ResizablePanelGroup>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-muted-foreground">
              <FileText className="h-16 w-16 text-muted-foreground" />
              <div className="text-center">
                <p className="text-lg font-medium">No files open</p>
                <p className="text-sm text-muted-foreground">
                  Select a file from the sidebar to start editing
                </p>
              </div>
            </div>
          )}
        </div>
      </SidebarInset>
    </>
  );
}
