"use client";

import { useMemo, useState } from "react";
import { organizations } from "../data/organizations";

export function useOrganizations() {
  const [search, setSearch] = useState("");
  const visibleOrganizations = useMemo(() => {
    const query = search.trim().toLowerCase();
    return organizations.filter((organization) =>
      [organization.name, organization.slug, organization.plan, organization.status].some((value) => value.toLowerCase().includes(query)),
    );
  }, [search]);

  return { search, setSearch, visibleOrganizations };
}
