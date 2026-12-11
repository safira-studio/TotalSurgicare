// Isometric projection for the hospital illustration.
// x runs to the screen's lower right, y to its lower left, z straight up.

export type Point3 = readonly [number, number, number];

const ORIGIN_X = 300;
const ORIGIN_Y = 318;
const COS30 = 0.866;

export const toScreen = ([x, y, z]: Point3): [number, number] => [
  ORIGIN_X + (x - y) * COS30,
  ORIGIN_Y + (x + y) * 0.5 - z,
];

export const pts = (points: readonly Point3[]): string =>
  points
    .map((p) =>
      toScreen(p)
        .map((n) => n.toFixed(1))
        .join(",")
    )
    .join(" ");

export interface Box {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
}

export interface BoxFaces {
  top: string;
  left: string;
  right: string;
}

/** The three faces the camera sees: top, left (plane y + d) and right (plane x + w). */
export const boxFaces = ({ x, y, z, w, d, h }: Box): BoxFaces => ({
  top: pts([
    [x, y, z + h],
    [x + w, y, z + h],
    [x + w, y + d, z + h],
    [x, y + d, z + h],
  ]),
  left: pts([
    [x, y + d, z],
    [x + w, y + d, z],
    [x + w, y + d, z + h],
    [x, y + d, z + h],
  ]),
  right: pts([
    [x + w, y, z],
    [x + w, y + d, z],
    [x + w, y + d, z + h],
    [x + w, y, z + h],
  ]),
});

/** Rectangle on a wall facing +y (the plane y), spanning a0..a1 along x. */
export const leftWall = (
  y: number,
  a0: number,
  a1: number,
  z0: number,
  z1: number
): string =>
  pts([
    [a0, y, z0],
    [a1, y, z0],
    [a1, y, z1],
    [a0, y, z1],
  ]);

/** Rectangle on a wall facing +x (the plane x), spanning a0..a1 along y. */
export const rightWall = (
  x: number,
  a0: number,
  a1: number,
  z0: number,
  z1: number
): string =>
  pts([
    [x, a0, z0],
    [x, a1, z0],
    [x, a1, z1],
    [x, a0, z1],
  ]);

/** Rectangle lying flat at height z. */
export const flatRect = (
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  z = 0
): string =>
  pts([
    [x0, y0, z],
    [x1, y0, z],
    [x1, y1, z],
    [x0, y1, z],
  ]);

/** Circle lying flat at height z, as a polygon. */
export const flatCircle = (
  cx: number,
  cy: number,
  r: number,
  z: number,
  segments = 48
): string =>
  pts(
    Array.from({ length: segments }, (_, i) => {
      const t = (i / segments) * Math.PI * 2;

      return [cx + r * Math.cos(t), cy + r * Math.sin(t), z] as const;
    })
  );

/** Transform that paints SVG text flat onto a wall facing +y, baseline at (x, y, z). */
export const leftWallText = (x: number, y: number, z: number): string => {
  const [sx, sy] = toScreen([x, y, z]);

  return `matrix(0.866 0.5 0 1 ${sx.toFixed(1)} ${sy.toFixed(1)})`;
};
