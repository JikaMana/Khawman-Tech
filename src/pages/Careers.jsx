import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { contact } from "@/config/site";
import { SEO } from "@/components/SEO";
import { PageHeader } from "@/components/PageHeader";

const pathways = [
  {
    number: "01",
    title: "Technical",
    text: "Build and maintain thoughtful digital products with our engineering and product teams.",
    roles: "Engineering · Product · Design · Quality assurance",
    subject: "Technical careers",
  },
  {
    number: "02",
    title: "Non-technical",
    text: "Help our teams and clients do their best work through the craft that happens beyond code.",
    roles: "Operations · Business · Marketing · Client support",
    subject: "Non-technical careers",
  },
  {
    number: "03",
    title: "Internships",
    text: "Learn through meaningful work, guidance from the team, and a closer look at how digital products are made.",
    roles: "Early-career opportunities across our teams",
    subject: "Internship opportunities",
  },
];

export default function Careers() {
  return (
    <>
      <SEO
        title="Careers at Khawman Technologies"
        description="Explore technical, non-technical and internship opportunities at Khawman Technologies."
        path="/careers"
      />
      <PageHeader eyebrow="Careers" title="Build what comes next.">
        We’re growing a team of thoughtful people who care about making useful,
        dependable technology. Explore our career pathways and get in touch
        about full-time, part-time, or internship opportunities.
      </PageHeader>

      <section className="border-line border-t py-20 sm:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <p className="eyebrow text-brand">Find your path</p>
            </div>
            <div className="lg:col-span-9">
              <ul className="border-line border-t">
                {pathways.map((pathway) => (
                  <li
                    key={pathway.number}
                    className="reveal border-line grid gap-5 border-b py-8 sm:grid-cols-12 sm:gap-8 sm:py-10"
                  >
                    <span className="display text-brand sm:col-span-1">
                      {pathway.number}
                    </span>
                    <div className="sm:col-span-7">
                      <h2 className="display text-3xl sm:text-4xl">
                        {pathway.title}
                      </h2>
                      <p className="text-muted mt-4 max-w-xl">
                        {pathway.text}
                      </p>
                      <p className="text-muted mt-5 text-sm">{pathway.roles}</p>
                    </div>
                    <div className="sm:col-span-4 sm:flex sm:justify-end">
                      <a
                        href={`mailto:${contact.email}?subject=${encodeURIComponent(pathway.subject)}`}
                        className="link-underline inline-flex h-fit items-center gap-2 font-semibold"
                      >
                        Get in touch <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <p className="eyebrow text-brand">How we work</p>
            <h2 className="display mt-5 text-4xl sm:text-5xl">
              A team built for good work, wherever you are.
            </h2>
            <p className="text-muted mt-5 max-w-2xl">
              We work remotely with people across locations. Whether you’re
              looking for a full-time role, part-time work, or an internship,
              tell us what you do and how you’d like to contribute.
            </p>
          </div>
          <div className="md:col-span-4 md:flex md:justify-end">
            <Link to="/contact" className="btn btn-primary">
              Talk to our team <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
