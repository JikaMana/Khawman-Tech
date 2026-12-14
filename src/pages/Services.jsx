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
        title="Web Development Services in Nigeria | Khawman Technologies"
        description="Website design, custom web apps, e-commerce, mobile app development and UI/UX design for Nigerian businesses and teams worldwide."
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
