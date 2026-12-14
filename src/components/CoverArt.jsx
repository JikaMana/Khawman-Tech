import { Logo } from "@/components/Logo";

const themes = [
  { bg: "bg-brand", tone: "white", chip: "bg-white/15 text-paper" },
  { bg: "bg-ink", tone: "white", chip: "bg-white/15 text-paper" },
  { bg: "bg-mist", tone: "brand", chip: "bg-brand/10 text-brand" },
];

/** Abstract card cover built from the brand mark. No photography. */
export function CoverArt({ index = 0, label }) {
  const theme = themes[index % themes.length];
  const flip = index % 2 === 1;
  return (
    <div className={`relative aspect-[4/3] overflow-hidden ${theme.bg}`}>
      <div
        className="blueprint absolute inset-0 opacity-40"
        aria-hidden="true"
      />
      <Logo
        tone={theme.tone}
        className={`absolute -bottom-6 w-[78%] opacity-90 transition-transform duration-700 ease-out group-hover:scale-110 ${
          flip ? "-left-8 origin-bottom-left" : "-right-8 origin-bottom-right"
        }`}
      />
      {label && (
        <span
          className={`eyebrow absolute top-4 left-4 px-3 py-1.5 ${theme.chip}`}
        >
          {label}
        </span>
      )}
    </div>
  );
}
