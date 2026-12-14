import { useId, useState } from "react";
import { Plus } from "lucide-react";

export function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <ul className="border-line border-t">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li
            key={item.q}
            className="reveal border-line border-b"
            style={{ "--d": `${i * 50}ms` }}
          >
            <h3>
              <button
                type="button"
                id={`${base}-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="display text-xl sm:text-2xl">{item.q}</span>
                <Plus
                  size={22}
                  aria-hidden="true"
                  className={`text-brand shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                />
              </button>
            </h3>
            <div
              id={`${base}-panel-${i}`}
              role="region"
              aria-labelledby={`${base}-btn-${i}`}
              className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="text-muted max-w-2xl pb-6">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
