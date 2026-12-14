import { Link } from "react-router-dom";

export function CtaBand({ title = "Have a project in mind?" }) {
  return (
    <section className="border-line border-t py-24 sm:py-32">
      <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <h2 className="display reveal max-w-2xl text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.08]">
          {title}
        </h2>
        <Link to="/contact" className="btn btn-primary reveal">
          Start a conversation
        </Link>
      </div>
    </section>
  );
}
