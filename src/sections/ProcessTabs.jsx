import { useState } from "react";
import { process } from "@/data/content";

export function ProcessTabs() {
  const [active, setActive] = useState(0);
  const step = process[active];

  return (
    <section className="pb-24 sm:pb-32">
      <div className="wrap">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
          <p className="eyebrow text-brand lg:col-span-3">How we work</p>
          <h2 className="display reveal text-[clamp(1.75rem,3.8vw,3.25rem)] leading-[1.15] lg:col-span-9">
            Five stages, each with a clear outcome.
          </h2>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-x-10">
          <div
            role="tablist"
            aria-label="Project stages"
            aria-orientation="vertical"
            className="reveal border-line border-t lg:col-span-5"
          >
            {process.map((s, i) => (
              <button
                key={s.title}
                role="tab"
                type="button"
                id={`stage-tab-${i}`}
                aria-selected={i === active}
                aria-controls="stage-panel"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`border-line flex w-full items-baseline gap-5 border-b py-5 text-left transition-all duration-300 ${
                  i === active
                    ? "text-brand pl-3"
                    : "text-ink/60 hover:text-ink"
                }`}
              >
                <span className="display w-8">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display text-2xl sm:text-3xl">{s.title}</span>
              </button>
            ))}
          </div>

          <div
            id="stage-panel"
            role="tabpanel"
            aria-labelledby={`stage-tab-${active}`}
            className="reveal blueprint border-line border p-8 sm:p-12 lg:col-span-7"
          >
            <div key={active} className="wf">
              <p className="eyebrow text-brand">
                Stage {active + 1} of {process.length}
              </p>
              <h3 className="display mt-4 text-3xl sm:text-4xl">
                {step.title}
              </h3>
              <p className="text-muted mt-4 max-w-lg text-lg">{step.text}</p>
              <ul className="border-line mt-8 space-y-3 border-t pt-6">
                {step.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="bg-brand mt-2.5 size-1.5 shrink-0"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
