import { Link } from "react-router-dom";

export function Statement({ withLink = false }) {
  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <div className="wrap grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
        <p className="eyebrow text-brand lg:col-span-3">About</p>
        <div className="lg:col-span-9">
          <p className="display reveal text-[clamp(1.75rem,3.8vw,3.25rem)] leading-[1.15]">
            Khawman Technologies is a software engineering company. We build for
            founders and organisations who need their software to keep working
            as they grow.
          </p>
          <p className="reveal text-muted mt-8 max-w-2xl text-lg">
            Our work is remote-first and international. We keep teams small,
            decisions visible and the codebase readable, so what we hand over is
            something your own people can run.
          </p>
          {withLink && (
            <Link
              to="/about"
              className="link-underline reveal mt-8 inline-block font-semibold"
            >
              How we work
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
