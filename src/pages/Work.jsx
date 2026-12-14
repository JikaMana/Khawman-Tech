import { SEO } from "@/components/SEO";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { WorkGrid } from "@/sections/WorkGrid";

export default function Work() {
  return (
    <>
      <SEO
        title="Work | Khawman Technologies"
        description="Selected websites, platforms and mobile apps built by Khawman Technologies."
        path="/work"
      />
      <PageHeader eyebrow="Work" title="Selected projects.">
        Websites, platforms and mobile apps across education, retail, recycling
        and startups. Filter by type.
      </PageHeader>
      <WorkGrid filterable />
      <CtaBand />
    </>
  );
}
