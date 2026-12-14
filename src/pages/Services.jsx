import { SEO } from "@/components/SEO";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { ServiceDetails } from "@/sections/ServiceDetails";
import { Planner } from "@/sections/Planner";
import { FAQ } from "@/sections/FAQ";

export default function Services() {
  return (
    <>
      <SEO
        title="Services | Khawman Technologies"
        description="Websites, web applications, e-commerce, mobile apps, UI/UX design and ongoing support from Khawman Technologies."
        path="/services"
      />
      <PageHeader
        eyebrow="Services"
        title="Web, mobile and design, end to end."
      >
        From the first sketch to long-term support, we take responsibility for
        the whole product, not just a handover.
      </PageHeader>
      <ServiceDetails />
      <Planner />
      <FAQ />
      <CtaBand />
    </>
  );
}
