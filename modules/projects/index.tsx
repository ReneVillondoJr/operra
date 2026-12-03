"use client";

import HeaderNavbar from "@/components/layouts/header-navbar";
import ProjectList from "./components/project-list";
import { useProjects } from "./hooks/use-projects";

export default function ProjectsModule() {
  const { search, setSearch, visibleProjects } = useProjects();

  return (
    <>
      <HeaderNavbar search={search} onSearchChange={setSearch} pageLabel="Projects" searchPlaceholder="Search projects..." />
      <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6">
          <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">WORKSPACE DIRECTORY</p>
          <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Projects</h1>
          <p className="mt-1.5 text-xs text-muted-foreground">Track work that helps your team support customers.</p>
        </section>
        <ProjectList projects={visibleProjects} search={search} />
      </main>
    </>
  );
}
