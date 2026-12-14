import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Wireframe } from "@/components/Wireframe";
import { services, technologies } from "@/data/content";

export function ServiceDetails() {
  const [active, setActive] = useState(services[0].slug);

  // Highlight the service currently in view.
  useEffect(() => {
    const els = services
      .map((s) => document.getElementById(s.slug))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="pb-24 sm:pb-32">
      <div className="wrap grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <nav aria-label="Services" className="hidden lg:col-span-3 lg:block">
          <ul className="border-line sticky top-28 border-l">
            {services.map((s) => (
              <li key={s.slug}>
                <a
                  href={`#${s.slug}`}
                  className={`-ml-px block border-l-2 py-2.5 pl-5 text-[0.9375rem] font-medium transition-colors ${
                    active === s.slug
                      ? "border-brand text-brand"
                      : "text-ink/60 hover:text-ink border-transparent"
                  }`}
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-9">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="reveal border-line grid scroll-mt-28 gap-8 border-t py-12 first:border-t-0 first:pt-0 md:grid-cols-2 md:gap-10"
            >
              <div>
                <span className="display text-brand text-lg">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="display mt-4 text-3xl sm:text-4xl">{s.title}</h2>
                <p className="text-muted mt-4 text-lg">{s.detail}</p>
                <ul className="mt-6 space-y-2">
                  {s.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        className="bg-brand mt-2.5 size-1.5 shrink-0"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  state={{ service: serviceOption(s.title) }}
                  className="link-underline mt-8 inline-flex items-center gap-2 font-semibold"
                >
                  Discuss {s.title.toLowerCase()}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <div className="blueprint border-line text-brand self-start border p-5">
                <Wireframe kind={s.visual} className="w-full" />
              </div>
            </article>
          ))}

          <div className="reveal border-line border-t pt-12">
            <p className="eyebrow text-brand">Technology</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {technologies.map((t) => (
                <li
                  key={t}
                  className="border-line border px-4 py-2 text-[0.9375rem] font-medium"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function serviceOption(title) {
  const map = {
    Websites: "Website",
    "Web applications": "Web application",
    "E-commerce": "E-commerce",
    "Mobile apps": "Mobile app",
    "UI/UX design": "UI/UX design",
    "Maintenance and support": "Maintenance and support",
  };
  return map[title] ?? "";
}
