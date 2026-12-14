import { principles } from "@/data/content";

export function Principles() {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="wrap grid gap-5 md:grid-cols-3">
        {principles.map((item, i) => (
          <div
            key={item.title}
            className="reveal group border-line hover:border-brand hover:bg-brand hover:text-paper border p-8 transition-colors duration-300 sm:p-10"
            style={{ "--d": `${i * 90}ms` }}
          >
            <span className="display text-brand group-hover:text-paper/70 text-lg transition-colors">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="display mt-10 text-3xl">{item.title}</h3>
            <p className="text-muted group-hover:text-paper/85 mt-4 transition-colors">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
