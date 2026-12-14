import { SEO } from "@/components/SEO";
import { CtaBand } from "@/components/CtaBand";
import { contact, site } from "@/config/site";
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
    "Nigeria-based web development and software engineering agency building websites, web applications and mobile apps for clients in Nigeria and worldwide.",
  areaServed: [{ "@type": "Country", name: "Nigeria" }, "Worldwide"],
  serviceType: services.map((service) => service.title),
  telephone: contact.phone,
  email: contact.email,
  ...(site.url && {
    url: site.url,
    logo: `${site.url}/brand/khawman-mark.png`,
  }),
};

export default function Home() {
  return (
    <>
      <SEO
        title="Web Development Agency in Nigeria | Khawman Technologies"
        description="Nigeria-based web development agency building business websites, custom web applications, e-commerce platforms and mobile apps for teams in Nigeria and worldwide."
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
