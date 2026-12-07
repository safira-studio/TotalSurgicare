import type { BlogArtKey } from "@/components/data/blog";

interface BlogArtProps {
  art: BlogArtKey;
  className?: string;
}

// Decorative, motion-only illustrations: aria-hidden, animated with CSS from
// globals.css (.art-*), which switches animation off for reduced-motion users.
const frame = "h-full w-full";

const Pulse = () => (
  <svg aria-hidden="true" className={frame} preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 250">
    <rect fill="#1B2A41" height="250" width="400" />
    <g stroke="#00A9B7" strokeOpacity="0.18">
      {[50, 100, 150, 200].map((y) => (
        <line key={y} x1="0" x2="400" y1={y} y2={y} />
      ))}
      {[80, 160, 240, 320].map((x) => (
        <line key={x} x1={x} x2={x} y1="0" y2="250" />
      ))}
    </g>
    <path
      className="art-draw"
      d="M0 130 H90 L110 130 L125 70 L145 190 L165 100 L180 130 H260 L278 130 L292 90 L308 160 L322 130 H400"
      fill="none"
      pathLength="1"
      stroke="#F4A300"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="4"
    />
    <circle className="art-ping" cx="145" cy="190" fill="#F4A300" r="6" />
  </svg>
);

const Cells = () => (
  <svg aria-hidden="true" className={frame} preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 250">
    <rect fill="#E6F6F8" height="250" width="400" />
    {[
      { x: 90, y: 150, r: 54, f: "#00A9B7", d: "0s" },
      { x: 210, y: 90, r: 38, f: "#F4A300", d: "-2s" },
      { x: 310, y: 160, r: 62, f: "#1B2A41", d: "-4s" },
      { x: 160, y: 200, r: 22, f: "#99E5EE", d: "-1s" },
      { x: 345, y: 55, r: 26, f: "#00A9B7", d: "-3s" },
    ].map((c) => (
      <circle
        key={`${c.x}-${c.y}`}
        className="art-float"
        cx={c.x}
        cy={c.y}
        fill={c.f}
        fillOpacity="0.88"
        r={c.r}
        style={{ animationDelay: c.d }}
      />
    ))}
  </svg>
);

const Orbit = () => (
  <svg aria-hidden="true" className={frame} preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 250">
    <rect fill="#F7F4EE" height="250" width="400" />
    <g fill="none" stroke="#1B2A41" strokeOpacity="0.25">
      <ellipse cx="200" cy="125" rx="150" ry="52" />
      <ellipse cx="200" cy="125" rx="105" ry="92" />
    </g>
    <circle cx="200" cy="125" fill="#00A9B7" r="34" />
    <circle cx="200" cy="125" fill="#99E5EE" r="14" />
    <g className="art-orbit">
      <circle cx="350" cy="125" fill="#F4A300" r="11" />
    </g>
    <g className="art-orbit art-orbit-slow">
      <circle cx="95" cy="125" fill="#1B2A41" r="8" />
    </g>
  </svg>
);

const Drops = () => (
  <svg aria-hidden="true" className={frame} preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 250">
    <rect fill="#00757F" height="250" width="400" />
    <path
      className="art-wave"
      d="M0 190 Q50 170 100 190 T200 190 T300 190 T400 190 T500 190 V250 H0Z"
      fill="#99E5EE"
      fillOpacity="0.35"
    />
    {[
      { x: 70, r: 12, d: "0s" },
      { x: 150, r: 8, d: "-1.5s" },
      { x: 235, r: 15, d: "-3s" },
      { x: 305, r: 9, d: "-4.5s" },
      { x: 350, r: 6, d: "-2.2s" },
    ].map((b) => (
      <circle
        key={b.x}
        className="art-rise"
        cx={b.x}
        cy="215"
        fill="#F7F4EE"
        fillOpacity="0.85"
        r={b.r}
        style={{ animationDelay: b.d }}
      />
    ))}
  </svg>
);

const Shield = () => (
  <svg aria-hidden="true" className={frame} preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 250">
    <rect fill="#F4A300" fillOpacity="0.16" height="250" width="400" />
    <circle className="art-ping" cx="200" cy="125" fill="none" r="95" stroke="#00A9B7" strokeOpacity="0.5" strokeWidth="2" />
    <path
      className="art-float"
      d="M200 38 L275 68 V125 C275 170 242 200 200 214 C158 200 125 170 125 125 V68 Z"
      fill="#1B2A41"
    />
    <path
      className="art-draw"
      d="M165 126 L192 153 L238 100"
      fill="none"
      pathLength="1"
      stroke="#F4A300"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="9"
    />
  </svg>
);

const arts: Record<BlogArtKey, () => React.ReactElement> = {
  pulse: Pulse,
  cells: Cells,
  orbit: Orbit,
  drops: Drops,
  shield: Shield,
};

export default function BlogArt({ art, className }: BlogArtProps) {
  const Art = arts[art];

  return (
    <div className={className}>
      <Art />
    </div>
  );
}
