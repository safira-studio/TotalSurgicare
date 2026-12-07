import {
  boxFaces,
  flatRect,
  leftWall,
  leftWallText,
  pts,
  rightWall,
  toScreen,
  type Box,
  type Point3,
} from "@/components/hospital/isometric";

interface FaceFill {
  top: string;
  left: string;
  right: string;
}

const WALL: FaceFill = {
  top: "#FFFFFF",
  left: "url(#hs-wall-left)",
  right: "url(#hs-wall-right)",
};
const SLAB: FaceFill = { top: "#FFFFFF", left: "#EEF5F7", right: "#CFE2E8" };
const METAL: FaceFill = { top: "#F3F7F9", left: "#DDE8EC", right: "#C3D5DC" };
const AMBULANCE: FaceFill = { top: "#FFFFFF", left: "#F1F6F8", right: "#D2E1E7" };

/** A box drawn as its three visible faces, with crisp white top edges. */
const Solid = ({ box, fill, edges = false }: { box: Box; fill: FaceFill; edges?: boolean }) => {
  const faces = boxFaces(box);
  const { x, y, z, w, d, h } = box;

  return (
    <g>
      <polygon fill={fill.right} points={faces.right} />
      <polygon fill={fill.left} points={faces.left} />
      <polygon fill={fill.top} points={faces.top} />
      {edges && (
        <>
          <polygon fill="none" points={faces.top} stroke="#FFFFFF" strokeLinejoin="round" strokeWidth="0.9" />
          <polyline
            fill="none"
            points={pts([[x + w, y + d, z], [x + w, y + d, z + h]])}
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="0.8"
          />
        </>
      )}
    </g>
  );
};

type WallSide = "left" | "right";

const wallRect = (side: WallSide) => (side === "left" ? leftWall : rightWall);
const wallPoint = (side: WallSide, plane: number, a: number, z: number): Point3 =>
  side === "left" ? [a, plane, z] : [plane, a, z];

interface GlassBandProps {
  side: WallSide;
  plane: number;
  a0: number;
  a1: number;
  z0: number;
  z1: number;
  pane: number;
  seed: number;
}

/** One continuous strip of glass with mullions and a few lit panes. */
const GlassBand = ({ side, plane, a0, a1, z0, z1, pane, seed }: GlassBandProps) => {
  const rect = wallRect(side);
  const count = Math.max(1, Math.round((a1 - a0) / pane));
  const step = (a1 - a0) / count;
  const cells = Array.from({ length: count }, (_, k) => k);
  const mullions = cells
    .slice(1)
    .map((k) => {
      const a = a0 + k * step;
      const [x1, y1] = toScreen(wallPoint(side, plane, a, z0));
      const [x2, y2] = toScreen(wallPoint(side, plane, a, z1));

      return `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
    })
    .join("");

  return (
    <g>
      <polygon fill={`url(#hs-glass-${side})`} points={rect(plane, a0, a1, z0, z1)} />
      {cells
        .filter((k) => (seed * 7 + k * 5) % 9 < 2)
        .map((k) => (
          <polygon
            key={k}
            className={(seed + k) % 2 === 0 ? "art-twinkle" : undefined}
            fill="#FFD58A"
            fillOpacity="0.92"
            points={rect(plane, a0 + k * step + 0.5, a0 + (k + 1) * step - 0.5, z0 + 0.5, z1 - 0.5)}
            style={{ animationDelay: `${-((seed * 3 + k) % 6)}s` }}
          />
        ))}
      <path d={mullions} stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="0.7" />
      <polyline
        fill="none"
        points={pts([wallPoint(side, plane, a0, z0), wallPoint(side, plane, a1, z0)])}
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="0.9"
      />
    </g>
  );
};

interface RibbonsProps {
  side: WallSide;
  plane: number;
  a0: number;
  a1: number;
  floors: readonly number[];
  floorHeight: number;
  seed: number;
}

/** Ribbon windows: one glass band per floor. */
const Ribbons = ({ side, plane, a0, a1, floors, floorHeight, seed }: RibbonsProps) => (
  <g>
    {floors.map((zf, i) => (
      <GlassBand
        key={zf}
        a0={a0}
        a1={a1}
        pane={8}
        plane={plane}
        seed={seed + i}
        side={side}
        z0={zf + floorHeight * 0.3}
        z1={zf + floorHeight * 0.8}
      />
    ))}
  </g>
);

const Tree = ({ x, y, scale }: { x: number; y: number; scale: number }) => {
  const [sx, sy] = toScreen([x, y, 0]);
  const r = 9.5 * scale;

  return (
    <g>
      <ellipse cx={sx + 7} cy={sy + 1} fill="#0B1E30" opacity="0.16" rx={r * 1.2} ry={r * 0.5} />
      <rect fill="#2F5C5E" height={r * 1.5} rx="1" width="2.6" x={sx - 1.3} y={sy - r * 1.5} />
      <circle cx={sx} cy={sy - r * 2} fill="url(#hs-tree)" r={r} />
      <circle cx={sx - r * 0.32} cy={sy - r * 2.38} fill="#FFFFFF" opacity="0.2" r={r * 0.32} />
    </g>
  );
};

const byDepth = (a: readonly number[], b: readonly number[]) => a[0] + a[1] - (b[0] + b[1]);
const backTrees = [[58, -112, 1], [92, -118, 0.9], [116, -94, 1.05], [64, -60, 0.85], [112, -54, 0.95]].sort(byDepth);
const frontTrees = [[-110, 78, 1], [-84, 104, 1.1], [-60, 80, 0.85], [-112, 114, 0.9], [118, 112, 1], [94, 118, 0.8]].sort(byDepth);

const Car = ({ x, y, light }: { x: number; y: number; light: boolean }) => {
  const body: FaceFill = light
    ? { top: "#FFFFFF", left: "#EAF1F4", right: "#CADBE1" }
    : { top: "#3B5D7C", left: "#2B4C6A", right: "#1E3A55" };

  return (
    <g>
      <Solid box={{ x, y, z: 1.2, w: 17, d: 9, h: 5.5 }} fill={body} />
      <Solid box={{ x: x + 4, y: y + 1, z: 6.7, w: 9, d: 7, h: 4 }} fill={body} />
      <polygon fill="#17324A" points={leftWall(y + 8, x + 5, x + 12, 7.4, 10.2)} />
      <polygon fill="#17324A" points={rightWall(x + 13, y + 2, y + 7, 7.4, 10.2)} />
    </g>
  );
};

// Building massing, drawn back to front.
const PLATFORM: Box = { x: -130, y: -130, z: -16, w: 260, d: 260, h: 16 };
const TOWER: Box = { x: -55, y: -95, z: 0, w: 80, d: 70, h: 176 };
const WING: Box = { x: -115, y: -25, z: 0, w: 80, d: 80, h: 64 };
const PODIUM: Box = { x: -35, y: -25, z: 0, w: 130, d: 70, h: 40 };

// Rooftop sign: an upright plus standing in the plane y = SIGN_Y, facing the viewer.
const SIGN_Y = -33;
const SIGN_DEPTH = 7;
const SIGN_X = -15;
const SIGN_Z = 200;
const ARM = 16;
const HALF = 5;
const signOutline: [number, number][] = [
  [SIGN_X - HALF, SIGN_Z + ARM],
  [SIGN_X + HALF, SIGN_Z + ARM],
  [SIGN_X + HALF, SIGN_Z + HALF],
  [SIGN_X + ARM, SIGN_Z + HALF],
  [SIGN_X + ARM, SIGN_Z - HALF],
  [SIGN_X + HALF, SIGN_Z - HALF],
  [SIGN_X + HALF, SIGN_Z - ARM],
  [SIGN_X - HALF, SIGN_Z - ARM],
  [SIGN_X - HALF, SIGN_Z - HALF],
  [SIGN_X - ARM, SIGN_Z - HALF],
  [SIGN_X - ARM, SIGN_Z + HALF],
  [SIGN_X - HALF, SIGN_Z + HALF],
];
const signFront = pts(signOutline.map(([u, v]) => [u, SIGN_Y, v] as const));
const SIGN_FACES: FaceFill = { top: "#FFE7A8", left: "#F4A300", right: "#C98500" };
const signBoxes: Box[] = [
  { x: SIGN_X - ARM, y: SIGN_Y - SIGN_DEPTH, z: SIGN_Z - HALF, w: ARM - HALF, d: SIGN_DEPTH, h: HALF * 2 },
  { x: SIGN_X - HALF, y: SIGN_Y - SIGN_DEPTH, z: SIGN_Z - ARM, w: HALF * 2, d: SIGN_DEPTH, h: ARM * 2 },
  { x: SIGN_X + HALF, y: SIGN_Y - SIGN_DEPTH, z: SIGN_Z - HALF, w: ARM - HALF, d: SIGN_DEPTH, h: HALF * 2 },
];

const floorsOf = (from: number, to: number) =>
  Array.from({ length: (to - from) / 16 + 1 }, (_, i) => from + i * 16);

// ponytail: decorative scene; geometry is hand-placed, not a general iso engine.
export default function HospitalBuilding() {
  const [glowX, glowY] = toScreen([SIGN_X, SIGN_Y, SIGN_Z]);
  const [antennaX, antennaY] = toScreen([-39, -83, 184]);
  const [wheelA, wheelB] = [toScreen([64, 78, 2.5]), toScreen([88, 78, 2.5])];
  const towerFaces = boxFaces(TOWER);

  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      viewBox="0 0 600 500"
    >
      <defs>
        <radialGradient cx="50%" cy="55%" id="hs-glow" r="55%">
          <stop offset="0" stopColor="#99E5EE" stopOpacity="0.5" />
          <stop offset="1" stopColor="#99E5EE" stopOpacity="0" />
        </radialGradient>
        <pattern height="24" id="hs-dots" patternUnits="userSpaceOnUse" width="24">
          <circle cx="2" cy="2" fill="#FFFFFF" fillOpacity="0.14" r="1.2" />
        </pattern>
        <linearGradient id="hs-wall-left" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E2F1F4" />
        </linearGradient>
        <linearGradient id="hs-wall-right" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#D2EAEF" />
          <stop offset="1" stopColor="#ACD6DF" />
        </linearGradient>
        <linearGradient id="hs-glass-left" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3D6F8C" />
          <stop offset="1" stopColor="#1C3955" />
        </linearGradient>
        <linearGradient id="hs-glass-right" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2C5672" />
          <stop offset="1" stopColor="#142B44" />
        </linearGradient>
        <linearGradient id="hs-glass-core" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7FD8E2" />
          <stop offset="1" stopColor="#168896" />
        </linearGradient>
        <linearGradient id="hs-plat-top" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#F4FBFC" />
          <stop offset="1" stopColor="#D6EEF2" />
        </linearGradient>
        <linearGradient id="hs-plat-left" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#C5E6EC" />
          <stop offset="1" stopColor="#A4D4DD" />
        </linearGradient>
        <linearGradient id="hs-plat-right" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#92CAD4" />
          <stop offset="1" stopColor="#74B4C0" />
        </linearGradient>
        <linearGradient id="hs-sign" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFE08A" />
          <stop offset="1" stopColor="#F4A300" />
        </linearGradient>
        <radialGradient id="hs-sign-glow">
          <stop offset="0" stopColor="#FFC94D" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFC94D" stopOpacity="0" />
        </radialGradient>
        <radialGradient cx="35%" cy="30%" id="hs-tree" r="75%">
          <stop offset="0" stopColor="#7FDCC5" />
          <stop offset="1" stopColor="#1B8A79" />
        </radialGradient>
        <filter height="200%" id="hs-bloom" width="200%" x="-50%" y="-50%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter height="160%" id="hs-soft" width="140%" x="-20%" y="-30%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <clipPath id="hs-plat-clip">
          <polygon points={flatRect(-130, 130, -130, 130, 0)} />
        </clipPath>
        <clipPath id="hs-tower-clip">
          <polygon points={towerFaces.left} />
          <polygon points={towerFaces.right} />
        </clipPath>
      </defs>

      <rect fill="url(#hs-dots)" height="500" width="600" />
      <rect fill="url(#hs-glow)" height="500" width="600" />
      <ellipse
        className="art-ping"
        cx="300"
        cy="326"
        fill="none"
        rx="268"
        ry="155"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
      />

      {/* platform */}
      <polygon fill="#061423" filter="url(#hs-soft)" opacity="0.5" points={flatRect(-130, 130, -130, 130, -34)} />
      <Solid box={PLATFORM} fill={{ top: "url(#hs-plat-top)", left: "url(#hs-plat-left)", right: "url(#hs-plat-right)" }} />

      {/* ground: lawns, road, parking and cast shadows */}
      <g clipPath="url(#hs-plat-clip)">
        <polygon fill="#CBEBDC" points={flatRect(38, 126, -126, -34)} />
        <polygon fill="#CBEBDC" points={flatRect(-126, -44, 62, 126)} />
        <polygon fill="#C9DEE4" points={flatRect(-40, 130, 58, 92)} />
        <polyline
          fill="none"
          points={pts([[-38, 75, 0], [130, 75, 0]])}
          stroke="#FFFFFF"
          strokeDasharray="5 5"
          strokeWidth="1.2"
        />
        <polygon fill="#FFFFFF" points={flatRect(12, 48, 45, 58)} />
        {[-22, -4, 14, 32, 50].map((y) => (
          <polyline key={y} fill="none" points={pts([[100, y, 0], [124, y, 0]])} stroke="#FFFFFF" strokeWidth="1" />
        ))}
        <g fill="#0B1E30" opacity="0.16">
          <polygon points={flatRect(-55, 95, -95, -25)} />
          <polygon points={flatRect(-115, -9, -25, 55)} />
          <polygon points={flatRect(-35, 111, -25, 45)} />
          <polygon points={flatRect(10, 52, 45, 58)} />
          <polygon points={flatRect(58, 104, 62, 78)} />
          <polygon points={flatRect(104, 124, -16, -7)} />
          <polygon points={flatRect(104, 124, 8, 17)} />
        </g>
      </g>
      <polyline
        fill="none"
        points={pts([[-130, 130, 0], [130, 130, 0], [130, -130, 0]])}
        stroke="#FFFFFF"
        strokeOpacity="0.9"
        strokeWidth="1.1"
      />

      {/* tower */}
      <Solid box={TOWER} edges fill={WALL} />
      <Ribbons a0={-52} a1={4} floorHeight={16} floors={floorsOf(16, 144)} plane={-25} seed={1} side="left" />
      <Ribbons a0={-92} a1={-28} floorHeight={16} floors={floorsOf(0, 144)} plane={25} seed={11} side="right" />
      <polygon fill="url(#hs-glass-core)" points={leftWall(-25, 8, 21, 6, 160)} />
      <path
        d={floorsOf(16, 144)
          .map((z) => {
            const [x1, y1] = toScreen([8, -25, z]);
            const [x2, y2] = toScreen([21, -25, z]);

            return `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
          })
          .join("")}
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />
      <polygon fill="#00A9B7" points={leftWall(-25, -55, 25, 164, 171)} />
      <polygon fill="#0A8E9A" points={rightWall(25, -95, -25, 164, 171)} />
      <g clipPath="url(#hs-tower-clip)">
        <polygon className="art-shine" fill="#FFFFFF" opacity="0.22" points="262,40 284,40 234,330 212,330" />
      </g>
      <polygon fill="#E7F2F5" points={flatRect(-52, 22, -92, -28, 176.05)} />
      <Solid box={{ x: -48, y: -90, z: 176, w: 18, d: 14, h: 8 }} fill={METAL} />
      <line stroke="#8FA3AD" strokeWidth="1.2" x1={antennaX} x2={antennaX} y1={antennaY} y2={antennaY - 18} />
      <circle className="art-blink" cx={antennaX} cy={antennaY - 18} fill="#FF5A5F" r="2" />

      {/* rooftop sign: upright glowing plus */}
      <ellipse className="art-glow" cx={glowX} cy={glowY} fill="url(#hs-sign-glow)" rx="48" ry="42" />
      <Solid box={{ x: -27, y: -44, z: 176, w: 24, d: 14, h: 4 }} fill={SLAB} />
      <Solid box={{ x: -17, y: -39, z: 180, w: 4, d: 4, h: 4 }} fill={{ top: "#8FA3AD", left: "#6F848F", right: "#566A75" }} />
      <polygon fill="#FFC94D" filter="url(#hs-bloom)" opacity="0.85" points={signFront} />
      {signBoxes.map((box) => (
        <Solid key={`${box.x}-${box.z}`} box={box} fill={SIGN_FACES} />
      ))}
      <polygon fill="url(#hs-sign)" points={signFront} stroke="#FFF3CF" strokeLinejoin="round" strokeWidth="0.8" />

      {backTrees.map(([x, y, s]) => (
        <Tree key={`${x}${y}`} scale={s} x={x} y={y} />
      ))}

      {/* wing */}
      <Solid box={WING} edges fill={WALL} />
      <Ribbons a0={-112} a1={-38} floorHeight={16} floors={floorsOf(0, 48)} plane={55} seed={21} side="left" />
      <Ribbons a0={-22} a1={52} floorHeight={16} floors={floorsOf(0, 48)} plane={-35} seed={31} side="right" />
      <polygon fill="#E7F2F5" points={flatRect(-112, -38, -22, 52, 64.05)} />

      {/* entrance block */}
      <Solid box={PODIUM} edges fill={WALL} />
      <GlassBand a0={-32} a1={92} pane={8} plane={45} seed={40} side="left" z0={2} z1={15} />
      <GlassBand a0={-22} a1={42} pane={8} plane={95} seed={44} side="right" z0={2} z1={15} />
      <polygon fill="#0F2236" points={leftWall(45, 20, 40, 0.3, 13)} />
      <polyline fill="none" points={pts([[30, 45, 0.3], [30, 45, 13]])} stroke="#5E7C90" strokeWidth="0.8" />
      <polygon fill="#00A9B7" points={leftWall(45, -35, 95, 17, 24.5)} />
      <polygon fill="#0A8E9A" points={rightWall(95, -25, 45, 17, 24.5)} />
      <g fill="#FFFFFF">
        <polygon points={leftWall(45, -15, -8.6, 19.9, 21.6)} />
        <polygon points={leftWall(45, -12.65, -10.95, 17.9, 23.6)} />
      </g>
      <text
        fill="#FFFFFF"
        fontSize="5.6"
        fontWeight="700"
        letterSpacing="0.9"
        transform={leftWallText(-5, 45, 18.9)}
      >
        TOTAL SURGICARE
      </text>
      <GlassBand a0={-32} a1={92} pane={8} plane={45} seed={50} side="left" z0={27.5} z1={36.5} />
      <GlassBand a0={-22} a1={42} pane={8} plane={95} seed={54} side="right" z0={27.5} z1={36.5} />
      <polygon fill="#0B1E30" opacity="0.12" points={leftWall(45, 10, 50, 10.5, 15)} />
      <polygon fill="#E7F2F5" points={flatRect(-32, 92, -22, 42, 40.05)} />
      <polygon fill="#BFE6D3" points={flatRect(-26, 2, 10, 38, 40.1)} />
      {[10, 36, 62].map((x) => (
        <polygon key={x} fill="url(#hs-glass-left)" points={flatRect(x, x + 18, -14, -2, 40.1)} />
      ))}

      {/* entrance canopy */}
      <Solid box={{ x: 13, y: 55, z: 0, w: 2, d: 2, h: 15 }} fill={SLAB} />
      <Solid box={{ x: 45, y: 55, z: 0, w: 2, d: 2, h: 15 }} fill={SLAB} />
      <Solid box={{ x: 10, y: 45, z: 15, w: 40, d: 13, h: 2.6 }} fill={{ top: "#FFFFFF", left: "#00A9B7", right: "#0A8E9A" }} />

      <Car light={false} x={104} y={-16} />
      <Car light x={104} y={8} />

      {/* ambulance */}
      <Solid box={{ x: 58, y: 62, z: 2.5, w: 26, d: 16, h: 17 }} fill={AMBULANCE} />
      <Solid box={{ x: 84, y: 62, z: 2.5, w: 10, d: 16, h: 12.5 }} fill={AMBULANCE} />
      <polygon fill="#E5484D" points={leftWall(78, 58, 94, 8, 10.4)} />
      <polygon fill="#C53B40" points={rightWall(94, 62, 78, 8, 10.4)} />
      <g fill="#E5484D">
        <polygon points={leftWall(78, 66, 75, 12.4, 15)} />
        <polygon points={leftWall(78, 69.3, 71.7, 10, 17.4)} />
      </g>
      <polygon fill="#17324A" points={rightWall(94, 64, 76, 9, 13.6)} />
      <polygon fill="#17324A" points={leftWall(78, 85.5, 92.5, 9.6, 13.6)} />
      {[wheelA, wheelB].map(([cx, cy]) => (
        <g key={cx}>
          <ellipse cx={cx} cy={cy} fill="#1B2A41" rx="3.3" ry="3.6" />
          <circle cx={cx} cy={cy} fill="#8FA3AD" r="1.2" />
        </g>
      ))}
      <g className="art-blink">
        <Solid box={{ x: 67, y: 66, z: 19.5, w: 4, d: 8, h: 2.4 }} fill={{ top: "#FF7A7E", left: "#E5484D", right: "#B83136" }} />
      </g>
      <g className="art-blink" style={{ animationDelay: "-0.6s" }}>
        <Solid box={{ x: 71, y: 66, z: 19.5, w: 4, d: 8, h: 2.4 }} fill={{ top: "#7FB2FF", left: "#3B82F6", right: "#2563C9" }} />
      </g>

      {frontTrees.map(([x, y, s]) => (
        <Tree key={`${x}${y}`} scale={s} x={x} y={y} />
      ))}

      {/* drifting medical crosses */}
      {[
        [70, 410, "0s"],
        [140, 480, "-2s"],
        [480, 440, "-1s"],
        [545, 480, "-3.4s"],
        [400, 490, "-4.6s"],
      ].map(([cx, cy, delay]) => (
        <g key={`${cx}-${cy}`} transform={`translate(${cx} ${cy})`}>
          <path
            className="art-rise"
            d="M-5 0H5M0 -5V5"
            stroke="#FFFFFF"
            strokeLinecap="round"
            strokeOpacity="0.7"
            strokeWidth="2"
            style={{ animationDelay: String(delay) }}
          />
        </g>
      ))}
    </svg>
  );
}
