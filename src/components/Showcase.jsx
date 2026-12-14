import { useEffect, useState } from "react";
import { Wireframe } from "@/components/Wireframe";

const tabs = [
  {
    id: "site",
    label: "Websites",
    caption: "Responsive websites and landing pages",
  },
  {
    id: "app",
    label: "Platforms",
    caption: "Dashboards and custom web applications",
  },
  {
    id: "mobile",
    label: "Mobile",
    caption: "Cross-platform apps for iOS and Android",
  },
  { id: "design", label: "Design", caption: "Interfaces and design systems" },
];
const DURATION = 4800;

/** Hero panel: cycles through what we build. Pauses on hover and focus. */
export function Showcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (e) => setReduced(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const running = !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setActive((i) => (i + 1) % tabs.length),
      DURATION,
    );
    return () => clearTimeout(timer);
  }, [active, running]);

  const current = tabs[active];

  return (
    <div
      className="border-line bg-paper border shadow-[0_40px_80px_-40px_rgb(23_76_60/0.45)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        role="tablist"
        aria-label="What we build"
        className="border-line grid grid-cols-4 border-b"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            role="tab"
            type="button"
            id={`showcase-tab-${tab.id}`}
            aria-selected={i === active}
            aria-controls="showcase-panel"
            onClick={() => setActive(i)}
            className={`relative px-2 py-3.5 text-[0.8125rem] font-semibold transition-colors sm:text-sm ${
              i === active ? "text-brand" : "text-ink/60 hover:text-ink"
            }`}
          >
            {tab.label}
            {i === active && (
              <span
                className="bg-brand/15 absolute inset-x-0 bottom-0 h-0.5 overflow-hidden"
                aria-hidden="true"
              >
                <span
                  key={`${active}-${running}`}
                  className={`bg-brand block h-full ${running ? "progress-run" : ""}`}
                  style={{ "--dur": `${DURATION}ms`, width: "100%" }}
                />
              </span>
            )}
          </button>
        ))}
      </div>

      <div
        id="showcase-panel"
        role="tabpanel"
        aria-labelledby={`showcase-tab-${current.id}`}
        className="blueprint text-brand p-5 sm:p-8"
      >
        <Wireframe kind={current.id} className="mx-auto w-full max-w-md" />
      </div>

      <p
        className="border-line text-muted border-t px-5 py-3.5 text-sm"
        aria-live="polite"
      >
        {current.caption}
      </p>
    </div>
  );
}
