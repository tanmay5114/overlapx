import { Section, SectionHeading } from "@/components/agency/section";
import { FilteredWorkGrid, WorkFilterNav } from "@/components/agency/work-filter";
import { FinalCta, FreeResources, LaunchGalleryPromo } from "@/components/agency/blocks";
import { PROJECTS } from "@/lib/agency/work";
import { pageMetadata } from "@/lib/agency/seo";

export const metadata = pageMetadata({
  title: "Work: launch videos, AI films and motion graphics · OverlapX",
  description:
    "Motion graphics, AI films, hype videos, founder videos, event films and breakdowns made by OverlapX for crypto, AI and product teams on X. Each video comes with its brief.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <Section className="pb-10 sm:pb-12">
        <SectionHeading
          as="h1"
          eyebrow="Work"
          title="Every style the timeline rewards."
          lead="Filter by style. Each project shows the brief and the video and, where we have public numbers, what it did on the feed."
          className="mb-10 sm:mb-12"
        />
        <WorkFilterNav />
      </Section>
      <Section className="pt-0 sm:pt-0">
        <FilteredWorkGrid projects={PROJECTS} />
      </Section>
      <LaunchGalleryPromo />
      <FreeResources items={["idea", "creatorFit"]} />
      <FinalCta />
    </>
  );
}
