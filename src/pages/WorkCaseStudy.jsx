import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/components/SEO";
import { CtaBand } from "@/components/CtaBand";
import { work } from "@/data/content";

export default function WorkCaseStudy() {
  const { slug } = useParams();
  const project = work.find((item) => item.slug === slug);

  if (!project) return <Navigate to="/work" replace />;

  const { caseStudy } = project;

  return (
    <>
      <SEO
        title={`${project.title} Case Study | Khawman Technologies`}
        description={caseStudy.overview}
        path={`/work/${project.slug}`}
        type="article"
      />

      <header className="pt-32 pb-12 sm:pt-44 sm:pb-16">
        <div className="wrap">
          <Link
            to="/work"
            className="link-underline inline-flex items-center gap-2 text-sm font-semibold"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All projects
          </Link>
          <p className="eyebrow reveal text-brand mt-10">{project.kind}</p>
          <h1 className="display reveal mt-5 max-w-4xl text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[1.02]">
            {project.title}
          </h1>
          <p className="reveal text-muted mt-8 max-w-3xl text-lg sm:text-xl">
            {caseStudy.overview}
          </p>
        </div>
      </header>

      <section className="pb-20 sm:pb-28">
        <div className="wrap">
          <img
            src={project.img}
            alt={`${project.title} project`}
            className="aspect-[16/9] w-full bg-mist object-cover"
          />
        </div>
      </section>

      <section className="border-line border-t py-20 sm:py-28">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {[
              ["The challenge", caseStudy.challenge],
              ["The approach", caseStudy.approach],
              ["The outcome", caseStudy.outcome],
            ].map(([heading, text]) => (
              <section key={heading}>
                <p className="eyebrow text-brand">{heading}</p>
                <p className="text-ink/90 mt-4 max-w-3xl text-lg leading-[1.75]">
                  {text}
                </p>
              </section>
            ))}
          </div>

          <aside className="bg-mist h-fit p-7 sm:p-9 lg:col-span-4">
            <h2 className="display text-2xl">Project at a glance</h2>
            <p className="eyebrow text-muted mt-8">Project type</p>
            <p className="mt-2 font-semibold">{project.kind}</p>
            <p className="eyebrow text-muted mt-8">Highlights</p>
            <ul className="mt-4 space-y-3">
              {caseStudy.capabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-3">
                  <span
                    className="bg-brand mt-2.5 size-1.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <CtaBand title="Have a project in mind?" />
    </>
  );
}
