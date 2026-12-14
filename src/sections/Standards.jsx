import { Check } from "lucide-react";
import { standards } from "@/data/content";

export function Standards() {
  return (
    <section className="on-dark bg-ink text-paper py-24 sm:py-32">
      <div className="wrap grid gap-y-8 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-5">
          <p className="eyebrow text-paper/60">Standards</p>
          <h2 className="display reveal mt-6 text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.15]">
            What every project is held to.
          </h2>
        </div>
        <ul className="lg:col-span-6 lg:col-start-7">
          {standards.map((item, i) => (
            <li
              key={item}
              className="reveal border-line-inverse flex items-center gap-4 border-b py-5 first:border-t"
              style={{ "--d": `${i * 70}ms` }}
            >
              <Check
                size={20}
                aria-hidden="true"
                className="text-paper shrink-0"
              />
              <span className="text-lg">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
