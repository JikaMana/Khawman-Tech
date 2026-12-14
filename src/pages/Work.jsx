import { SEO } from "@/components/SEO";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { WorkGrid } from "@/sections/WorkGrid";

export default function Work() {
  return (
    <>
      <SEO
        title="Web & Mobile App Portfolio | Khawman Technologies"
        description="Explore websites, e-commerce stores, web platforms and mobile apps built by Khawman Technologies for businesses and organisations."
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
