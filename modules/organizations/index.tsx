"use client";

import HeaderNavbar from "@/components/layouts/header-navbar";
import OrganizationList from "./components/organization-list";
import { useOrganizations } from "./hooks/use-organizations";

export default function OrganizationsModule() {
  const { search, setSearch, visibleOrganizations } = useOrganizations();

  return (
    <>
      <HeaderNavbar search={search} onSearchChange={setSearch} pageLabel="Organizations" searchPlaceholder="Search organizations..." />
      <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6">
          <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">PLATFORM DIRECTORY</p>
          <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Organizations</h1>
          <p className="mt-1.5 text-xs text-muted-foreground">Review customer organizations and the workspaces they use.</p>
        </section>
        <OrganizationList organizations={visibleOrganizations} search={search} />
      </main>
    </>
  );
}
