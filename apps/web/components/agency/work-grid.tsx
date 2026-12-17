import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/agency/reveal";
import { VideoFrame } from "@/components/agency/video-frame";
import {
  PREVIEW_SLOTS,
  WORK_CATEGORIES,
  categoryById,
  type PreviewSlot,
  type Project,
  type WorkCategory,
} from "@/lib/agency/work";

/**
 * Portfolio grid. Real projects link to their case page; while the portfolio
 * is empty the grid shows PREVIEW_SLOTS, labelled as previews and unlinked, so
 * nothing on the page claims work that is not there.
 */
export function WorkGrid({
  projects,
  category,
  limit,
  className,
  priority = false,
}: {
  projects: Project[];
  category?: WorkCategory;
  limit?: number;
  className?: string;
  /** The grid is the top of the page (/work): prioritise the first poster. */
  priority?: boolean;
}) {
  const shown = category ? projects.filter((p) => p.category === category) : projects;
  const slots = PREVIEW_SLOTS.filter((s) => !category || s.category === category);

  return (
    <div className={cn("grid gap-x-6 gap-y-12 sm:grid-cols-2", className)}>
      {projects.length > 0
        ? shown.slice(0, limit).map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 120}>
              <ProjectCard project={p} priority={priority && i === 0} />
            </Reveal>
          ))
        : slots.slice(0, limit).map((s, i) => (
            <Reveal key={s.key} delay={(i % 2) * 120}>
              <SlotCard slot={s} />
            </Reveal>
          ))}
      {projects.length > 0 && shown.length === 0 ? (
        <p className="text-secondary-foreground">No projects in this category yet.</p>
      ) : null}
    </div>
  );
}

/** Projects shown per section before "See all". Even, so rows stay full. */
const SECTION_LIMIT = 4;

/**
 * The unfiltered /work page: one block per style with its own heading, so a
 * 30-video portfolio reads as a few short shelves instead of one long scroll.
 * Longer sections link to their filtered view.
 */
export function WorkSections({ projects }: { projects: Project[] }) {
  const sections = WORK_CATEGORIES.map((c) => ({
    ...c,
    items: projects.filter((p) => p.category === c.id),
  })).filter((c) => c.items.length > 0);
  if (sections.length === 0) return <WorkGrid projects={projects} priority />;

  return (
    <div className="space-y-20 sm:space-y-28">
      {sections.map((c, i) => (
        <section key={c.id} aria-labelledby={`style-${c.id}`}>
          <div className="mb-8 flex flex-col gap-3 border-t border-default pt-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <div>
              <h2 id={`style-${c.id}`} className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                {c.title}
              </h2>
              <p className="mt-2 max-w-xl text-secondary-foreground">{c.blurb}</p>
            </div>
            {c.items.length > SECTION_LIMIT ? (
              <Link
                href={`/work?style=${c.id}`}
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start text-sm font-medium text-accent-ink hover:underline sm:self-auto"
              >
                See all {c.items.length} <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
          <WorkGrid projects={c.items} limit={SECTION_LIMIT} priority={i === 0} />
        </section>
      ))}
    </div>
  );
}

function ProjectCard({ project, priority }: { project: Project; priority: boolean }) {
  const cat = categoryById(project.category);
  const headline = project.metrics?.[0];
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="overflow-hidden rounded-2xl border border-default transition-colors group-hover:border-strong">
        <VideoFrame
          video={project.video}
          category={project.category}
          aspect="16:9"
          fit={project.aspect === "16:9" ? "cover" : "contain"}
          priority={priority}
          className="transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {cat.label}
            {project.client ? ` · ${project.client}` : ""}
          </p>
          <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">{project.title}</h3>
        </div>
        {headline ? (
          <div className="text-right">
            <p className="text-xl font-semibold tracking-tight text-accent-ink">{headline.value}</p>
            <p className="text-xs text-muted-foreground">{headline.label}</p>
          </div>
        ) : (
          <ArrowUpRight className="mt-1 h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
        )}
      </div>
    </Link>
  );
}

function SlotCard({ slot }: { slot: PreviewSlot }) {
  const cat = categoryById(slot.category);
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-default">
        <VideoFrame video={null} category={slot.category} aspect="16:9" />
      </div>
      <div className="mt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{cat.label}</p>
        <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">{cat.title}</h3>
        <p className="mt-1 text-sm text-secondary-foreground">{cat.blurb}</p>
      </div>
    </div>
  );
}
