"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { cn } from "@/lib/utils";
import { WorkGrid, WorkSections } from "@/components/agency/work-grid";
import {
  WORK_CATEGORIES,
  resolveStyle,
  type Project,
  type WorkCategory,
} from "@/lib/agency/work";

// The /work style filter, read in the browser. Reading ?style= on the server
// made /work render on every request; here the page is prerendered once and
// the filter applies after load. The Suspense fallback is the unfiltered view:
// every section with its first projects. Crawlers reach the rest through the
// sitemap and each project page's "Next project" link.

function useActiveStyle(): WorkCategory | undefined {
  return resolveStyle(useSearchParams().get("style") ?? undefined);
}

export function WorkFilterNav() {
  return (
    <Suspense fallback={<FilterNav active={undefined} />}>
      <FilterNavFromUrl />
    </Suspense>
  );
}

export function FilteredWorkGrid({ projects }: { projects: Project[] }) {
  return (
    <Suspense fallback={<WorkSections projects={projects} />}>
      <GridFromUrl projects={projects} />
    </Suspense>
  );
}

function FilterNavFromUrl() {
  return <FilterNav active={useActiveStyle()} />;
}

function GridFromUrl({ projects }: { projects: Project[] }) {
  const style = useActiveStyle();
  return style ? <WorkGrid projects={projects} category={style} priority /> : <WorkSections projects={projects} />;
}

function FilterNav({ active }: { active: WorkCategory | undefined }) {
  return (
    <nav className="flex flex-wrap gap-2" aria-label="Filter by style">
      <FilterChip href="/work" active={!active}>
        All
      </FilterChip>
      {WORK_CATEGORIES.map((c) => (
        <FilterChip key={c.id} href={`/work?style=${c.id}`} active={active === c.id}>
          {c.label}
        </FilterChip>
      ))}
    </nav>
  );
}

function FilterChip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full border px-4 text-sm transition-colors",
        active
          ? "border-accent-primary bg-accent-primary text-accent-contrast"
          : "border-strong text-secondary-foreground hover:text-foreground"
      )}
    >
      {children}
    </Link>
  );
}
