/** Slow, endless strip of items. Pauses on hover; static for reduced motion. */
export function Marquee({ items }) {
  const row = [...items, ...items];
  return (
    <div
      className="marquee overflow-hidden"
      aria-label="Technologies we work with"
    >
      <ul className="marquee-track flex w-max items-center">
        {row.map((item, i) => (
          <li
            key={`${item}${i}`}
            aria-hidden={i >= items.length}
            className="flex items-center gap-8 pr-8 text-lg font-medium whitespace-nowrap sm:gap-12 sm:pr-12"
          >
            {item}
            <span className="bg-brand size-1.5" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}
