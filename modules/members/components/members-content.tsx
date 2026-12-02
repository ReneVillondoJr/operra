"use client";

import { useMemo, useState } from "react";
import HeaderNavbar from "@/components/layouts/header-navbar";
import { Button } from "@/components/ui/button";
import { teamMembers } from "@/modules/settings/data/settings";
import type { Member, MemberFilter } from "../schema";
import InviteMemberDialog from "./invite-member-dialog";
import MemberList from "./member-list";
import MemberMetrics from "./member-metrics";

export default function MembersContent() {
  const [members, setMembers] = useState<Member[]>(teamMembers);
  const [filter, setFilter] = useState<MemberFilter>("all");
  const [search, setSearch] = useState("");
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleMembers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return members.filter((member) => {
      const matchesFilter = filter === "all" || member.status.toLowerCase() === filter;
      const matchesSearch = !query || [member.name, member.email, member.role].some((value) => value.toLowerCase().includes(query));
      return matchesFilter && matchesSearch;
    });
  }, [filter, members, search]);

  function addMember(member: Member) {
    setMembers((current) => [...current, member]);
    setFilter("all");
    setSearch("");
    setIsInviteOpen(false);
    setNotice(`Invitation sent to ${member.email}`);
    window.setTimeout(() => setNotice(""), 2600);
  }

  return (
    <>
      <HeaderNavbar search={search} onSearchChange={setSearch} pageLabel="Members" searchPlaceholder="Search members..." />
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-11 lg:py-9">
        <section className="mb-6 flex items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[9px] font-semibold tracking-[.12em] text-muted-foreground">WORKSPACE ADMINISTRATION</p>
            <h1 className="text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">Members</h1>
            <p className="mt-1.5 text-xs text-muted-foreground">Manage your team and invite people to this workspace.</p>
          </div>
          <Button type="button" onClick={() => setIsInviteOpen(true)} className="shrink-0 text-xs">Invite member</Button>
        </section>

        <MemberMetrics members={members} />
        <MemberList members={members} visibleMembers={visibleMembers} filter={filter} onFilterChange={setFilter} />
      </div>

      <InviteMemberDialog open={isInviteOpen} onOpenChange={setIsInviteOpen} members={members} onInvite={addMember} />
      {notice && <div role="status" className="fixed bottom-5 right-5 z-50 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 shadow-lg">{notice}</div>}
    </>
  );
}
