import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Wireframe } from "@/components/Wireframe";
import { services } from "@/data/content";

/** Hover, focus or tap a service to preview it. */
export function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section className="on-dark bg-brand text-paper py-24 sm:py-32 lg:py-40">
      <div className="wrap">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
          <p className="eyebrow text-paper/70 lg:col-span-3">Services</p>
          <h2 className="display reveal text-[clamp(1.75rem,3.8vw,3.25rem)] leading-[1.15] lg:col-span-9">
            Web, mobile and design, from first sketch to long-term support.
          </h2>
        </div>

        <div className="mt-16 grid gap-10 sm:mt-24 lg:grid-cols-12 lg:gap-x-10">
          <ul className="reveal border-line-inverse border-t lg:col-span-6">
            {services.map((service, i) => {
              const isActive = i === active;
              return (
                <li key={service.slug} className="border-line-inverse border-b">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`group flex w-full items-baseline gap-5 py-5 text-left transition-all duration-300 sm:py-6 ${
                      isActive
                        ? "text-paper pl-3"
                        : "text-paper/60 hover:text-paper"
                    }`}
                  >
                    <span className="display w-8 text-base">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="display text-2xl sm:text-3xl">
                      {service.title}
                    </span>
                    <ArrowRight
                      size={20}
                      aria-hidden="true"
                      className={`ml-auto self-center transition-all duration-300 ${isActive ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="reveal lg:col-span-6" style={{ "--d": "100ms" }}>
            <div
              className="border-line-inverse border p-6 sm:p-8"
              aria-live="polite"
            >
              <Wireframe
                kind={current.visual}
                className="text-paper mx-auto w-full max-w-sm"
              />
              <h3 className="display mt-8 text-2xl">{current.title}</h3>
              <p className="text-paper/80 mt-3 max-w-md">{current.text}</p>
              <Link
                to={`/services#${current.slug}`}
                className="link-underline mt-6 inline-flex items-center gap-2 font-semibold"
              >
                Explore {current.title.toLowerCase()}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
