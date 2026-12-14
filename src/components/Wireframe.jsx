/**
 * Abstract product wireframes drawn in a single colour (currentColor) at
 * different opacities, so they work on white and on brand green.
 */
const f = (o) => ({ fill: "currentColor", fillOpacity: o });
const s = (o) => ({
  fill: "none",
  stroke: "currentColor",
  strokeOpacity: o,
  strokeWidth: 1.5,
});

function Site() {
  return (
    <>
      <rect x="20" y="20" width="360" height="260" rx="6" {...s(0.4)} />
      <line
        x1="20"
        y1="48"
        x2="380"
        y2="48"
        stroke="currentColor"
        strokeOpacity="0.3"
      />
      {[34, 46, 58].map((x) => (
        <circle key={x} cx={x} cy="34" r="3" {...f(0.4)} />
      ))}
      <rect x="250" y="29" width="110" height="10" rx="2" {...f(0.18)} />
      <rect x="44" y="76" width="190" height="14" rx="2" {...f(0.9)} />
      <rect x="44" y="98" width="140" height="14" rx="2" {...f(0.9)} />
      <rect x="44" y="128" width="200" height="6" rx="2" {...f(0.28)} />
      <rect x="44" y="142" width="170" height="6" rx="2" {...f(0.28)} />
      <rect x="44" y="164" width="86" height="26" rx="2" {...f(0.9)} />
      <rect
        x="260"
        y="70"
        width="100"
        height="120"
        rx="3"
        {...f(0.1)}
        {...s(0.3)}
      />
      {[44, 150, 256].map((x) => (
        <rect
          key={x}
          x={x}
          y="212"
          width="100"
          height="52"
          rx="3"
          {...f(0.07)}
          stroke="currentColor"
          strokeOpacity="0.28"
        />
      ))}
    </>
  );
}

function App() {
  const bars = [44, 70, 54, 96, 78, 112, 88];
  return (
    <>
      <rect x="20" y="20" width="360" height="260" rx="6" {...s(0.4)} />
      <rect
        x="20"
        y="20"
        width="70"
        height="260"
        rx="6"
        {...f(0.08)}
        stroke="currentColor"
        strokeOpacity="0.3"
      />
      {[44, 66, 88, 110].map((y) => (
        <rect
          key={y}
          x="34"
          y={y}
          width="42"
          height="8"
          rx="2"
          {...f(y === 44 ? 0.9 : 0.3)}
        />
      ))}
      {[106, 196, 286].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="34"
            width="82"
            height="46"
            rx="3"
            {...f(0.07)}
            stroke="currentColor"
            strokeOpacity="0.28"
          />
          <rect x={x + 10} y="46" width="30" height="6" rx="2" {...f(0.3)} />
          <rect x={x + 10} y="58" width="48" height="10" rx="2" {...f(0.9)} />
        </g>
      ))}
      {bars.map((h, i) => (
        <rect
          key={i}
          className="bar"
          x={110 + i * 36}
          y={206 - h}
          width="22"
          height={h}
          rx="2"
          {...f(i === 5 ? 0.9 : 0.35)}
          style={{ animationDelay: `${i * 60}ms` }}
        />
      ))}
      <line
        x1="106"
        y1="208"
        x2="366"
        y2="208"
        stroke="currentColor"
        strokeOpacity="0.3"
      />
      {[222, 238, 254].map((y) => (
        <rect
          key={y}
          x="106"
          y={y}
          width="260"
          height="8"
          rx="2"
          {...f(0.13)}
        />
      ))}
    </>
  );
}

function Store() {
  return (
    <>
      <rect x="20" y="20" width="360" height="260" rx="6" {...s(0.4)} />
      <rect x="34" y="32" width="70" height="10" rx="2" {...f(0.9)} />
      <rect x="320" y="30" width="46" height="14" rx="3" {...f(0.9)} />
      <line
        x1="20"
        y1="56"
        x2="380"
        y2="56"
        stroke="currentColor"
        strokeOpacity="0.3"
      />
      {[0, 1, 2].map((c) =>
        [0, 1].map((r) => (
          <g key={`${c}${r}`}>
            <rect
              x={34 + c * 114}
              y={68 + r * 100}
              width="104"
              height="90"
              rx="3"
              {...f(0.05)}
              stroke="currentColor"
              strokeOpacity="0.28"
            />
            <rect
              x={42 + c * 114}
              y={76 + r * 100}
              width="88"
              height="42"
              rx="2"
              {...f(0.13)}
            />
            <rect
              x={42 + c * 114}
              y={126 + r * 100}
              width="56"
              height="6"
              rx="2"
              {...f(0.4)}
            />
            <rect
              x={42 + c * 114}
              y={138 + r * 100}
              width="32"
              height="8"
              rx="2"
              {...f(0.9)}
            />
            <circle cx={118 + c * 114} cy={142 + r * 100} r="7" {...f(0.9)} />
          </g>
        )),
      )}
    </>
  );
}

function Mobile() {
  return (
    <>
      <rect
        x="62"
        y="40"
        width="96"
        height="220"
        rx="14"
        {...f(0.05)}
        {...s(0.25)}
      />
      <rect
        x="242"
        y="40"
        width="96"
        height="220"
        rx="14"
        {...f(0.05)}
        {...s(0.25)}
      />
      <rect
        x="140"
        y="14"
        width="120"
        height="272"
        rx="20"
        {...f(0.04)}
        {...s(0.6)}
      />
      <rect x="180" y="24" width="40" height="6" rx="3" {...f(0.4)} />
      <rect x="154" y="44" width="92" height="24" rx="3" {...f(0.9)} />
      {[84, 128, 172].map((y) => (
        <g key={y}>
          <circle cx="170" cy={y + 14} r="12" {...f(0.25)} />
          <rect x="190" y={y + 4} width="52" height="7" rx="2" {...f(0.6)} />
          <rect x="190" y={y + 17} width="36" height="6" rx="2" {...f(0.25)} />
        </g>
      ))}
      <line
        x1="140"
        y1="248"
        x2="260"
        y2="248"
        stroke="currentColor"
        strokeOpacity="0.3"
      />
      {[162, 192, 222].map((x, i) => (
        <circle key={x} cx={x} cy="266" r="6" {...f(i === 0 ? 0.9 : 0.3)} />
      ))}
    </>
  );
}

function Design() {
  return (
    <>
      <rect x="20" y="20" width="360" height="260" rx="6" {...s(0.4)} />
      {[0.9, 0.55, 0.25, 0.08].map((o, i) => (
        <rect
          key={i}
          x={36 + i * 86}
          y="36"
          width="74"
          height="62"
          rx="3"
          {...f(o)}
          stroke="currentColor"
          strokeOpacity="0.3"
        />
      ))}
      <text
        x="40"
        y="168"
        fontSize="58"
        fontFamily="Georgia, serif"
        fill="currentColor"
      >
        Aa
      </text>
      <text
        x="140"
        y="168"
        fontSize="58"
        fontFamily="Arial, sans-serif"
        fill="currentColor"
        fillOpacity="0.55"
      >
        Aa
      </text>
      <rect x="36" y="200" width="104" height="34" rx="3" {...f(0.9)} />
      <rect x="152" y="200" width="104" height="34" rx="3" {...s(0.7)} />
      <rect x="268" y="200" width="96" height="34" rx="3" {...s(0.3)} />
      <rect x="36" y="248" width="150" height="6" rx="2" {...f(0.25)} />
      <rect x="36" y="260" width="110" height="6" rx="2" {...f(0.25)} />
      <line
        x1="230"
        y1="128"
        x2="364"
        y2="128"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeDasharray="4 4"
      />
      <line
        x1="230"
        y1="150"
        x2="364"
        y2="150"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeDasharray="4 4"
      />
    </>
  );
}

function Support() {
  return (
    <>
      <rect x="20" y="20" width="360" height="260" rx="6" {...s(0.4)} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle
            cx="50"
            cy={56 + i * 46}
            r="9"
            {...f(i === 4 ? 0.2 : 0.9)}
            className={i === 4 ? "animate-pulse" : ""}
          />
          {i < 4 && (
            <path
              d={`M45 ${56 + i * 46} l4 4 l7 -8`}
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <rect
            x="74"
            y={49 + i * 46}
            width={170 - i * 12}
            height="8"
            rx="2"
            {...f(0.6)}
          />
          <rect
            x="74"
            y={62 + i * 46}
            width="110"
            height="6"
            rx="2"
            {...f(0.22)}
          />
          <rect
            x="306"
            y={48 + i * 46}
            width="58"
            height="18"
            rx="9"
            {...f(i === 4 ? 0.12 : 0.9)}
          />
        </g>
      ))}
    </>
  );
}

const views = {
  site: Site,
  app: App,
  store: Store,
  mobile: Mobile,
  design: Design,
  support: Support,
};

export function Wireframe({ kind = "site", className = "" }) {
  const View = views[kind] ?? Site;
  return (
    <svg
      key={kind}
      viewBox="0 0 400 300"
      role="img"
      aria-label={`${kind} wireframe`}
      className={`wf ${className}`}
    >
      <View />
    </svg>
  );
}
