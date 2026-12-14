import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { planner } from "@/data/content";

function Chip({ selected, onClick, children, multi = false }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-11 border px-4 text-sm font-semibold transition-colors ${
        selected
          ? "border-paper bg-paper text-brand"
          : "border-line-inverse text-paper hover:border-paper"
      }`}
    >
      {multi && <span aria-hidden="true">{selected ? "✓ " : "+ "}</span>}
      {children}
    </button>
  );
}

/** Turns three choices into a starting brief. No pricing, no promises. */
export function Planner() {
  const [type, setType] = useState(null);
  const [needs, setNeeds] = useState([]);
  const [stage, setStage] = useState(null);

  const toggle = (id) =>
    setNeeds((n) => (n.includes(id) ? n.filter((x) => x !== id) : [...n, id]));
  const typeData = planner.types.find((t) => t.id === type);
  const stageData = planner.stages.find((s) => s.id === stage);
  const needNotes = planner.needs.filter((n) => needs.includes(n.id));
  const ready = typeData && stageData;

  const brief = ready
    ? [
        `Project type: ${typeData.id}`,
        `Stage: ${stageData.id}`,
        needNotes.length
          ? `Needs: ${needNotes.map((n) => n.id).join(", ")}`
          : null,
        "",
        `Suggested approach: ${typeData.approach}`,
        `First step: ${stageData.first}`,
      ]
        .filter((line) => line !== null)
        .join("\n")
    : "";

  const label = "eyebrow mb-4 text-paper/70";

  return (
    <section className="on-dark bg-brand text-paper py-24 sm:py-32">
      <div className="wrap grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-paper/70">Project planner</p>
          <h2 className="display reveal mt-6 text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.15]">
            Shape your brief in a minute.
          </h2>
          <p className="reveal text-paper/80 mt-5 max-w-sm">
            Answer three quick questions and get a suggested approach to send
            us. It is a starting point for a conversation, not a quote.
          </p>
        </div>

        <div className="space-y-10 lg:col-span-8">
          <fieldset>
            <legend className={label}>1. What are you building?</legend>
            <div className="flex flex-wrap gap-2">
              {planner.types.map((t) => (
                <Chip
                  key={t.id}
                  selected={type === t.id}
                  onClick={() => setType(t.id)}
                >
                  {t.id}
                </Chip>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={label}>
              2. What does it need? (optional, choose any)
            </legend>
            <div className="flex flex-wrap gap-2">
              {planner.needs.map((n) => (
                <Chip
                  key={n.id}
                  multi
                  selected={needs.includes(n.id)}
                  onClick={() => toggle(n.id)}
                >
                  {n.id}
                </Chip>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={label}>3. Where are you now?</legend>
            <div className="flex flex-wrap gap-2">
              {planner.stages.map((s) => (
                <Chip
                  key={s.id}
                  selected={stage === s.id}
                  onClick={() => setStage(s.id)}
                >
                  {s.id}
                </Chip>
              ))}
            </div>
          </fieldset>

          <div
            className="border-line-inverse border p-6 sm:p-8"
            aria-live="polite"
          >
            {ready ? (
              <div className="wf">
                <p className="eyebrow text-paper/70">
                  Suggested starting point
                </p>
                <p className="display mt-3 text-2xl">{typeData.approach}</p>
                {needNotes.length > 0 && (
                  <ul className="text-paper/90 mt-5 space-y-2">
                    {needNotes.map((n) => (
                      <li key={n.id} className="flex items-start gap-3">
                        <span
                          className="bg-paper mt-2.5 size-1.5 shrink-0"
                          aria-hidden="true"
                        />
                        {n.note}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="text-paper/90 mt-5">
                  <strong className="font-semibold">First step:</strong>{" "}
                  {stageData.first}
                </p>
                <Link
                  to="/contact"
                  state={{ service: typeData.id, brief }}
                  className="btn btn-inverse mt-8"
                >
                  Send this brief
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <p className="text-paper/70">
                Choose what you are building and where you are now to see a
                suggested starting point.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
