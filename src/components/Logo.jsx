const sources = {
  brand: "/brand/khawman-mark.svg",
  black: "/brand/khawman-mark-black.svg",
  white: "/brand/khawman-mark-white.svg",
};

/** The Khawman symbol. Decorative by default; pass `label` when it stands alone. */
export function Logo({ tone = "brand", className = "", label }) {
  return (
    <img
      src={sources[tone]}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      className={className}
      draggable="false"
    />
  );
}
