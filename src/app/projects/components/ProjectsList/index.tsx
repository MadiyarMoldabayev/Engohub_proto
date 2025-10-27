import { Suspense } from "react";
import { getProjects } from "@/features/projects/api";
import ProjectsList from "./ProjectsList";
import ProjectsListSkeleton from "./skeleton";

export default function ProjectsSection() {
  return (
    <Suspense fallback={<ProjectsListSkeleton />}>
      <ProjectsListWrapper />
    </Suspense>
  );
}

async function ProjectsListWrapper() {
  const projects = await getProjects();
  return <ProjectsList projects={projects} />;
}
