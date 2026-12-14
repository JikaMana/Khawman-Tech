import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CoverArt } from "@/components/CoverArt";
import { work } from "@/data/content";

const kinds = ["All", ...new Set(work.map((p) => p.kind))];

function Card({ project, index }) {
  const inner = (
    <>
      {project.img ? (
        <div className="relative aspect-[4/3] overflow-hidden bg-mist">
          <img
            src={project.img}
            alt={`${project.title} project preview`}
            className="size-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <span className="eyebrow absolute top-4 left-4 bg-paper/90 px-3 py-1.5 text-ink">
            {project.kind}
          </span>
        </div>
      ) : (
        <CoverArt index={index} label={project.kind} />
      )}
      <div className="mt-5 flex items-start justify-between gap-4">
        <h3 className="display group-hover:text-brand text-2xl transition-colors duration-200 sm:text-3xl">
          {project.title}
        </h3>
        {project.href && (
          <ArrowUpRight
            size={24}
            aria-hidden="true"
            className="text-brand mt-1 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        )}
      </div>
      <p className="text-muted mt-3 max-w-md">{project.text}</p>
    </>
  );
  const cls = "reveal group block";
  const style = { "--d": `${(index % 3) * 80}ms` };

  return project.href ? (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cls}
      style={style}
      aria-label={`${project.title}, ${project.kind} (opens in a new tab)`}
    >
      {inner}
    </a>
  ) : (
    <div className={cls} style={style}>
      {inner}
    </div>
  );
}

/** Project cards. `filterable` adds category chips; `limit` shows a preview. */
export function WorkGrid({ limit, filterable = false, showHeading = false }) {
  const [kind, setKind] = useState("All");
  const filtered = work.filter((p) => kind === "All" || p.kind === kind);
  const items = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section
      className={showHeading ? "py-24 sm:py-32 lg:py-40" : "pb-24 sm:pb-32"}
    >
      <div className="wrap">
        {showHeading && (
          <div className="mb-16 grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
            <p className="eyebrow text-brand lg:col-span-3">Selected work</p>
            <h2 className="display reveal text-[clamp(1.75rem,3.8vw,3.25rem)] leading-[1.15] lg:col-span-9">
              Websites, platforms and mobile apps we have built.
            </h2>
          </div>
        )}

        {filterable && (
          <div
            className="mb-12 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects"
          >
            {kinds.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                onClick={() => setKind(k)}
                className={`min-h-11 border px-5 text-sm font-semibold transition-colors ${
                  kind === k
                    ? "border-brand bg-brand text-paper"
                    : "border-line hover:border-brand hover:text-brand"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        )}

        <div
          key={kind}
          className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((project, i) => (
            <Card key={project.title} project={project} index={i} />
          ))}
        </div>

        {limit && (
          <div className="mt-14">
            <Link to="/work" className="btn btn-primary">
              All projects
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
