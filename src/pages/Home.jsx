import { SEO } from "@/components/SEO";
import { CtaBand } from "@/components/CtaBand";
import { site } from "@/config/site";
import { services } from "@/data/content";
import { Hero } from "@/sections/Hero";
import { Statement } from "@/sections/Statement";
import { ServiceExplorer } from "@/sections/ServiceExplorer";
import { WorkGrid } from "@/sections/WorkGrid";
import { LatestPosts } from "@/sections/LatestPosts";

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.division,
  parentOrganization: { "@type": "Organization", name: site.name },
  description:
    "Software engineering company building web platforms and mobile applications for clients worldwide.",
  areaServed: "Worldwide",
  serviceType: services.map((service) => service.title),
  ...(site.url && {
    url: site.url,
    logo: `${site.url}/brand/khawman-mark.png`,
  }),
};

export default function Home() {
  return (
    <>
      <SEO
        title={`${site.division} | ${site.tagline}`}
        description="Khawman Technologies designs, builds and maintains web platforms and mobile applications for clients worldwide. Remote-first software engineering."
        schema={schema}
      />
      <Hero />
      <Statement withLink />
      <ServiceExplorer />
      <WorkGrid limit={3} showHeading />
      <LatestPosts />
      <CtaBand />
    </>
  );
}
