import { SEO } from "@/components/SEO";
import { PageHeader } from "@/components/PageHeader";
import { contact } from "@/config/site";

export default function LegalPage({ title, path }) {
  return (
    <>
      <SEO
        title={`${title} | Khawman Technologies`}
        description={`${title} for Khawman Technologies.`}
        path={path}
      />
      <PageHeader eyebrow="Legal" title={title}>
        This page is being prepared. Please check back soon for updates.
      </PageHeader>
      <section className="border-line border-t py-16 sm:py-24">
        <div className="wrap">
          <p className="text-muted max-w-2xl">
            For questions in the meantime, contact us at{" "}
            <a
              className="link-underline text-ink"
              href={`mailto:${contact.email}`}
            >
              {contact.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
