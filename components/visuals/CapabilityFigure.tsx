import { cn } from "@/components/site/cn";

/**
 * Capabilities figures (task 12 §9.4, extended to four in task 14 §4): one line drawing per capability — Capture,
 * Simulate, Train, Supervise. Amber marks what we do; sand lines are the scene. Strokes draw on via `.rc-line`
 * (see DrawOnView). Decorative. "test" is kept as an alias for "train" so any stale reference still renders.
 */
export type FigureKind = "capture" | "simulate" | "train" | "supervise" | "test";

type P2 = [number, number];
type P3 = [number, number, number];

/** Isometric projection of a 3D point into the 320×200 viewBox. */
const S = 1.35;
const iso = ([x, y, z]: P3): P2 => [(x - y) * 0.866 * S + 150, (x + y) * 0.5 * S - z * S + 88];
const path3 = (list: P3[], close = true) =>
  "M" + list.map((p) => iso(p).map((v) => v.toFixed(1)).join(",")).join(" L") + (close ? " Z" : "");
const seg3 = (a: P3, b: P3) => path3([a, b], false);
const cuboid = (x: number, y: number, z: number, w: number, d: number, h: number) =>
  [
    path3([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]),
    path3([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]),
    path3([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]),
  ].join(" ");
const poly = (list: P2[], close = false) =>
  "M" + list.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" L") + (close ? " Z" : "");

const SCENE = "stroke-[rgb(var(--rc-body)/0.8)]";
const MARK = "stroke-[rgb(var(--rc-amber))]";
const DOT = "fill-[rgb(var(--rc-amber))] stroke-none";

function Dot({ at, r = 2 }: { at: P2; r?: number }) {
  return <circle cx={at[0]} cy={at[1]} r={r} className={DOT} />;
}

/** FIG. 02 · SIMULATE: an isometric room scanned into a dashed volume, a wireframe mesh, and a point cloud. */
function SimulateScene() {
  const scanCloud: P3[] = [[36, 10, 44], [40, 20, 52], [44, 30, 47], [38, 40, 55], [42, 50, 43], [36, 56, 49], [50, 44, 46]];
  const mesh: [P3, P3][] = [
    [[34, 6, 50], [46, 6, 50]],
    [[34, 6, 40], [46, 6, 40]],
    [[34, 6, 50], [34, 6, 40]],
    [[46, 6, 50], [46, 6, 40]],
  ];
  return (
    <>
      {/* the room: floor, a back rack, a side bay */}
      <path d={path3([[-5, -5, 0], [95, -5, 0], [95, 70, 0], [-5, 70, 0]])} className={cn("rc-line", SCENE)} pathLength={1} />
      <path d={cuboid(8, 6, 0, 12, 52, 40)} className={cn("rc-line", SCENE)} pathLength={1} />
      <path d={cuboid(78, 0, 0, 16, 30, 26)} className={cn("rc-line", SCENE)} pathLength={1} />
      {/* the scan: a dashed volume over the rack, a small wireframe patch, and a point cloud */}
      <path d={path3([[34, 6, 50], [46, 6, 50], [46, 58, 50], [34, 58, 50]])} fill="none" strokeDasharray="3 3" className={MARK} />
      <path
        d={[seg3([34, 6, 40], [34, 6, 50]), seg3([46, 6, 40], [46, 6, 50]), seg3([46, 58, 40], [46, 58, 50]), seg3([34, 58, 40], [34, 58, 50]), seg3([34, 20, 50], [46, 20, 50]), seg3([34, 32, 50], [46, 32, 50]), seg3([34, 44, 50], [46, 44, 50])].join(" ")}
        fill="none"
        strokeDasharray="3 3"
        className={MARK}
      />
      {mesh.map(([a, b], i) => (
        <path key={i} d={seg3(a, b)} className={MARK} />
      ))}
      {scanCloud.map((p) => (
        <Dot key={p.join()} at={iso(p)} r={1.6} />
      ))}
      {/* the rendered output: a small panel with a mesh glyph, bottom right */}
      <rect x={236} y={138} width={60} height={46} rx={5} className={cn("rc-line", SCENE)} pathLength={1} />
      <path d="M244,172 L258,150 L270,162 L284,146" className={cn("rc-line", MARK)} pathLength={1} />
      <path d="M236,164 H296 M256,138 V184" className={SCENE} />
    </>
  );
}

/** FIG. 02 · CAPTURE: a head-camera frame with hand keypoints lifting a carton, and a five-frame strip with one flagged. */
function CaptureScene() {
  const hand = (wx: number, wy: number) => {
    const lines: P2[][] = [];
    for (let k = -2; k <= 2; k++) {
      const a = k * 0.42;
      const base: P2 = [wx + k * 6, wy - 4];
      const p1: P2 = [base[0] + Math.sin(a) * 14, base[1] - Math.cos(a) * 14];
      const p2: P2 = [p1[0] + Math.sin(a * 0.5) * 9, p1[1] - Math.cos(a * 0.5) * 9];
      lines.push([base, p1, p2]);
    }
    const palm: P2[] = [[wx - 14, wy - 6], [wx - 12, wy + 8], [wx + 12, wy + 8], [wx + 14, wy - 6]];
    return { lines, palm };
  };
  const left = hand(116, 140);
  const right = hand(204, 140);
  const frames = [0, 1, 2, 3, 4];
  return (
    <>
      <rect x={40} y={10} width={240} height={116} rx={14} className={cn("rc-line", SCENE)} pathLength={1} />
      <circle cx={262} cy={22} r={3.5} className={DOT} />
      <path d={poly(left.palm, true)} className={cn("rc-line", SCENE)} pathLength={1} />
      <path d={poly(right.palm, true)} className={cn("rc-line", SCENE)} pathLength={1} />
      <path d={[...left.lines, ...right.lines].map((l) => poly(l)).join(" ")} className={cn("rc-line", SCENE)} pathLength={1} />
      {[...left.lines, ...right.lines].flat().map((p, i) => (
        <Dot key={i} at={p} r={1.8} />
      ))}
      <path d="M132,110 H188 V76 H132 Z M132,76 L146,62 H202 L188,76 M188,76 L202,62 V96 L188,110" className={cn("rc-line", SCENE)} pathLength={1} />
      {frames.map((i) => (
        <rect
          key={i}
          x={36 + i * 56}
          y={150}
          width={44}
          height={32}
          rx={3}
          className={cn("rc-line", i === 3 ? MARK : SCENE)}
          pathLength={1}
        />
      ))}
      <path d="M236,150 V140 H246" className={cn("rc-line", MARK)} pathLength={1} />
    </>
  );
}

/** FIG. 03 · TRAIN: a robot arm at the packing station, an evaluation tally, and a dashed link to a remote operator. */
function TrainScene() {
  const arm: P2[] = [[96, 170], [96, 140], [126, 96], [160, 84], [170, 126]];
  return (
    <>
      <path d="M56,170 H262" className={cn("rc-line", SCENE)} pathLength={1} />
      <path d="M66,170 V186 M252,170 V186" className={SCENE} />
      <path d="M150,170 V150 H178 V170" className={cn("rc-line", SCENE)} pathLength={1} />
      <path d={poly(arm)} className={cn("rc-line", MARK)} pathLength={1} />
      {arm.map((p, i) => (
        <Dot key={i} at={p} r={2.6} />
      ))}
      <ellipse cx={96} cy={170} rx={14} ry={4} className={SCENE} />
      <path d="M166,138 V146 M174,138 V146" className={MARK} />
      <rect x={226} y={24} width={70} height={60} rx={6} className={cn("rc-line", SCENE)} pathLength={1} />
      <path d="M238,46 l4,4 l8,-8 M256,46 l4,4 l8,-8 M238,66 l4,4 l8,-8" className={SCENE} />
      <path d="M256,62 l10,10 M266,62 l-10,10" className={MARK} />
      <path d="M170,126 C206,122 240,140 280,146" fill="none" strokeDasharray="3 3" className={MARK} />
      <circle cx={294} cy={136} r={6} className={SCENE} />
      <path d="M282,176 Q294,150 306,176" className={SCENE} />
      <path d="M288,132 Q294,122 300,132" className={MARK} />
    </>
  );
}

/** FIG. 04 · SUPERVISE: an operator console, a grid of robot feeds with one flagged, and a joystick link to it. */
function SuperviseScene() {
  const tiles: [number, number][] = [[64, 30], [122, 30], [180, 30], [64, 78], [122, 78], [180, 78]];
  const flagged = tiles[4];
  return (
    <>
      <rect x={50} y={16} width={144} height={76} rx={4} className={cn("rc-line", SCENE)} pathLength={1} />
      {tiles.map(([x, y], i) => {
        const isFlagged = x === flagged[0] && y === flagged[1];
        return (
          <g key={i}>
            <rect x={x} y={y} width={38} height={28} rx={2} className={cn("rc-line", isFlagged ? MARK : SCENE)} pathLength={1} />
            {isFlagged && <path d={`M${x + 19},${y + 8} v8 M${x + 19},${y + 20} h0.2`} className={MARK} />}
          </g>
        );
      })}
      {/* the operator's input device, bottom centre, linked to the flagged tile */}
      <path d="M100,160 h40 l-6,-14 h-28 z" className={cn("rc-line", SCENE)} pathLength={1} />
      <circle cx={120} cy={146} r={5} className={cn("rc-line", MARK)} pathLength={1} />
      <path d="M120,141 V128" className={cn("rc-line", MARK)} pathLength={1} />
      <path d={`M126,138 C150,120 160,110 ${flagged[0] + 19},${flagged[1] + 28 + 6}`} fill="none" strokeDasharray="3 3" className={MARK} />
      {/* a robot arm at the far right, the far end of the link */}
      <path d={poly([[232, 170], [232, 140], [254, 110], [280, 100], [288, 134]])} className={cn("rc-line", MARK)} pathLength={1} />
      <ellipse cx={232} cy={170} rx={12} ry={3.5} className={SCENE} />
      <path d="M280,100 C290,98 298,104 296,112" fill="none" strokeDasharray="3 3" className={MARK} />
    </>
  );
}

export default function CapabilityFigure({ kind }: { kind: FigureKind }) {
  const Scene =
    kind === "capture"
      ? CaptureScene
      : kind === "simulate"
        ? SimulateScene
        : kind === "supervise"
          ? SuperviseScene
          : TrainScene; // "train" and the legacy "test" alias
  return (
    <svg
      viewBox="0 0 320 200"
      className="h-full w-full"
      fill="none"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <Scene />
    </svg>
  );
}
