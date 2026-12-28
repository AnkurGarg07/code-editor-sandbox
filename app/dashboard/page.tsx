import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { deletePlaygroundForCurrentUser, duplicatePlaygroundForCurrentUser, getAllPlaygroundsForCurrentUser, updatePlaygroundForCurrentUser } from "@/modules/dashboard/actions";

import EmptyState from "@/modules/dashboard/components/EmptyState";

import ProjectTable from "@/modules/dashboard/components/ProjectTable";
import DashboardActions from "@/modules/dashboard/components/DashboardActions";

async function DashboardProjects() {
  const playgrounds = await getAllPlaygroundsForCurrentUser();

  return (
    <div className="mt-10 flex flex-col justify-center items-center w-full">
      {playgrounds.length === 0 ? (
        <EmptyState />
      ) : (
        <ProjectTable projects={playgrounds}
        onUpdateProject={updatePlaygroundForCurrentUser}
        onDeleteProject={deletePlaygroundForCurrentUser}
        onDuplicateProject={duplicatePlaygroundForCurrentUser}/>

      )}
    </div>
  );
}

function DashboardProjectsFallback() {
  return (
    <div
      className="mt-10 flex flex-col gap-3 w-full"
      aria-label="Loading projects"
      role="status"
    >
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
    </div>
  );
}

const DashboardPage = () => {
  return (
    <div className="flex flex-col justify-start items-center min-h-screen mx-auto max-w-7xl px-4 py-10">
      {/* <AddNewBtn />
        <AddRepo /> */}
      <DashboardActions />

      <Suspense fallback={<DashboardProjectsFallback />}>
        <DashboardProjects />
      </Suspense>
    </div>
  );
};

export default DashboardPage;
