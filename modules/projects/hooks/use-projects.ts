"use client";

import { useMemo, useState } from "react";
import { projects } from "../data/projects";

export function useProjects() {
  const [search, setSearch] = useState("");
  const visibleProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((project) =>
      [project.name, project.description, project.owner, project.status].some((value) => value.toLowerCase().includes(query)),
    );
  }, [search]);

  return { search, setSearch, visibleProjects };
}
