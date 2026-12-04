"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import HeaderNavbar from "@/components/layouts/header-navbar";
import { initialWorkspaces, type PlatformWorkspace } from "../schema";
import PlatformHeader from "./platform-header";
import PlatformMetrics from "./platform-metrics";
import WorkspaceTable from "./workspace-table";

export default function PlatformContent() {
  const router = useRouter();
  const [workspaces, setWorkspaces] = useState(initialWorkspaces);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All workspaces");
  const [notice, setNotice] = useState("");
  const visibleWorkspaces = useMemo(() => workspaces.filter((workspace) => {
    const matchesQuery = `${workspace.name} ${workspace.plan} ${workspace.status}`.toLowerCase().includes(query.trim().toLowerCase());
    const matchesFilter = filter === "All workspaces" || workspace.status === filter;
    return matchesQuery && matchesFilter;
  }), [filter, query, workspaces]);

  function addWorkspace() {
    const name = `New workspace ${workspaces.length - initialWorkspaces.length + 1}`;
    const workspace: PlatformWorkspace = {
      name,
      slug: name.toLowerCase().replaceAll(" ", "-"),
      plan: "Starter",
      members: 1,
      conversations: 0,
      status: "Trial",
      initials: "NW",
      color: "bg-indigo-100 text-indigo-700",
    };
    setWorkspaces((current) => [workspace, ...current]);
    setFilter("All workspaces");
    setQuery("");
    setNotice(`${name} created`);
    window.setTimeout(() => setNotice(""), 2600);
  }

  function exportWorkspaces() {
    const rows = [
      ["Workspace", "Slug", "Plan", "Members", "Conversations", "Status"],
      ...visibleWorkspaces.map((workspace) => [workspace.name, workspace.slug, workspace.plan, String(workspace.members), String(workspace.conversations), workspace.status]),
    ];
    const csv = rows.map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "operra-workspaces.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return <>
    <HeaderNavbar search={query} onSearchChange={setQuery} />
    <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
      <PlatformHeader onCreateWorkspace={addWorkspace} />
      <PlatformMetrics workspaces={workspaces} />
      <WorkspaceTable
        workspaces={visibleWorkspaces}
        totalCount={workspaces.length}
        query={query}
        onQueryChange={setQuery}
        filter={filter}
        onFilterChange={setFilter}
        onExport={exportWorkspaces}
        onOpenWorkspace={(slug) => router.push(`/workspace/${slug}/inbox`)}
      />
      <footer className="flex justify-between px-0.5 py-5 text-[9px] text-muted-foreground"><span>Platform operations</span><span>Operra <span className="px-1 text-border">·</span> Admin</span></footer>
    </main>
    {notice && <div role="status" className="fixed bottom-5 right-5 z-50 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 shadow-lg">{notice}</div>}
  </>;
}
