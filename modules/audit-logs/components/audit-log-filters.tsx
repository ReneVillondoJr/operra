import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  auditLogCategories,
  type AuditLogCategoryFilter,
  type AuditLogOutcomeFilter,
} from "../schema";

export default function AuditLogFilters({
  search,
  category,
  outcome,
  hasFilters,
  onSearchChange,
  onCategoryChange,
  onOutcomeChange,
  onClear,
}: {
  search: string;
  category: AuditLogCategoryFilter;
  outcome: AuditLogOutcomeFilter;
  hasFilters: boolean;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: AuditLogCategoryFilter) => void;
  onOutcomeChange: (value: AuditLogOutcomeFilter) => void;
  onClear: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b p-3">
      <label className="min-w-52 flex-1 sm:max-w-xs">
        <span className="sr-only">Search audit events</span>
        <Input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search events, people, or IP..."
          className="h-8 text-xs"
        />
      </label>
      <label className="sr-only" htmlFor="audit-category">Filter by category</label>
      <select
        id="audit-category"
        value={category}
        onChange={(event) => onCategoryChange(event.target.value as AuditLogCategoryFilter)}
        className="h-8 rounded-lg border border-input bg-background px-2.5 text-xs text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <option value="all">All categories</option>
        {auditLogCategories.map((item) => <option key={item} value={item}>{item}</option>)}
      </select>
      <label className="sr-only" htmlFor="audit-outcome">Filter by outcome</label>
      <select
        id="audit-outcome"
        value={outcome}
        onChange={(event) => onOutcomeChange(event.target.value as AuditLogOutcomeFilter)}
        className="h-8 rounded-lg border border-input bg-background px-2.5 text-xs text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <option value="all">All outcomes</option>
        <option value="Success">Success</option>
        <option value="Blocked">Blocked</option>
      </select>
      {hasFilters && (
        <Button type="button" variant="ghost" size="sm" onClick={onClear} className="h-8 text-xs">
          <RotateCcw className="size-3.5" />
          Clear
        </Button>
      )}
    </div>
  );
}
