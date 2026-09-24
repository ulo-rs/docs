"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  DOTS,
  DOT_CY,
  DOT_R,
  LOCKUP_VIEWBOX,
  REVEAL_KEY,
  MARK_SCALE,
  MARK_Y,
  ROOMS,
  ROOM_H,
  ROOM_W,
  STROKE,
  U,
  WORD_PATH,
  WORD_X,
} from "./mark";

/*
 * The landing-page reveal: the root module arrives, three more wire in, the
 * roof drops on (mark B, the house of modules), the rooms fold into the u and
 * the roof thins to a chevron (mark A), then the name arrives.
 *
 * The server renders the finished lockup. The inline script in
 * <LogoRevealArm /> marks <html data-ulo-reveal="armed"> before first paint
 * when the reveal should play, which hides the static frame until this
 * component takes over — so there is no flash of the end state. A CSS
 * fallback un-hides it if hydration never happens.
 *
 * Frames are written straight to the SVG attributes rather than through React
 * state: 60 renders a second of an otherwise static tree buys nothing.
 */

const TOTAL = 2900;

/** Moments a viewer can name. Times in ms. */
const T = {
  root: 0,
  wire: [350, 550, 750], // tr, br, bl
  roof: 1000,
  collapse: 1500,
  arc: 1800,
  name: 2150,
} as const;

const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const outCubic = (p: number) => 1 - (1 - p) ** 3;
const inOut = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const outBack = (p: number) => 1 + 2.5 * (p - 1) ** 3 + 1.5 * (p - 1) ** 2;
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

// Roof: the solid triangle of mark B, and the outline of mark A's 9-unit
// chevron, as six matching points so one can morph into the other.
const HW = STROKE / 2;
const LEN = Math.hypot(36, 30);
const NX = -30 / LEN;
const NY = -36 / LEN;
const APEX = HW / (36 / LEN);
const CHEVRON: [number, number][] = [
  [50, 16 - APEX],
  [86 - NX * HW, 46 + NY * HW],
  [86 + NX * HW, 46 - NY * HW],
  [50, 16 + APEX],
  [14 - NX * HW, 46 - NY * HW],
  [14 + NX * HW, 46 + NY * HW],
];
const SOLID: [number, number][] = [
  [50, 8],
  [90, 44],
  [90, 44],
  [50, 44],
  [10, 44],
  [10, 44],
];
const points = (p: number) =>
  SOLID.map(
    ([x, y], i) =>
      `${lerp(x, CHEVRON[i][0], p).toFixed(2)},${lerp(y, CHEVRON[i][1], p).toFixed(2)}`,
  ).join(" ");

// Each room folds into a leg of the u.
const LEG_L = [30 - HW, 46, STROKE, 18];
const LEG_R = [70 - HW, 46, STROKE, 18];
const FOLDS_TO = { root: LEG_L, bl: LEG_L, tr: LEG_R, br: LEG_R } as const;
const ARRIVES_FROM = { root: [0, 0], tr: [8, 0], br: [6, 6], bl: [0, 8] } as const;
const ARRIVES_AT = { root: T.root, tr: T.wire[0], br: T.wire[1], bl: T.wire[2] } as const;

// The mark starts centred in the lockup's box, then slides to its place.
const MARK_CENTRE_X = 679;
const QUARTER = (Math.PI * 20) / 2;

function rgb(value: string): [number, number, number] {
  const s = value.trim();
  if (s.startsWith("#")) {
    const n = parseInt(s.slice(1, 7), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const m = s.match(/[\d.]+/g);
  return m ? [Number(m[0]), Number(m[1]), Number(m[2])] : [0, 0, 0];
}

type Parts = {
  svg: SVGSVGElement;
  mark: SVGGElement;
  roofDrop: SVGGElement;
  roof: SVGPolygonElement;
  rooms: Record<(typeof ROOMS)[number]["id"], SVGRectElement>;
  arcs: SVGPathElement[];
  u: SVGPathElement;
  word: SVGGElement;
  dots: SVGCircleElement[];
};

function draw(parts: Parts, t: number) {
  const { svg, mark, roofDrop, roof, rooms, arcs, u, word, dots } = parts;
  const style = getComputedStyle(svg);
  const ink = rgb(style.color);
  const rust = rgb(style.getPropertyValue("--color-rust") || "#C4552B");

  // Root, wire-up, then the fold into the u's legs.
  const fold = inOut(seg(t, T.collapse, T.collapse + 350));
  const folded = t >= T.arc + 300;
  for (const room of ROOMS) {
    const el = rooms[room.id];
    const start = ARRIVES_AT[room.id];
    const p = seg(t, start, start + (room.id === "root" ? 320 : 260));
    const e = outBack(p);
    const s = room.id === "root" ? lerp(0.4, 1, e) : 1;
    const [ox, oy] = ARRIVES_FROM[room.id];
    const w = ROOM_W * s;
    const h = ROOM_H * s;
    const from = [
      room.x + (ROOM_W - w) / 2 + ox * (1 - e),
      room.y + (ROOM_H - h) / 2 + oy * (1 - e),
      w,
      h,
    ];
    const to = FOLDS_TO[room.id];
    el.setAttribute("x", lerp(from[0], to[0], fold).toFixed(2));
    el.setAttribute("y", lerp(from[1], to[1], fold).toFixed(2));
    el.setAttribute("width", Math.max(0, lerp(from[2], to[2], fold)).toFixed(2));
    el.setAttribute("height", Math.max(0, lerp(from[3], to[3], fold)).toFixed(2));
    el.style.opacity = folded || t < start ? "0" : String(outCubic(p));
  }
  const c = rust.map((v, i) => Math.round(lerp(v, ink[i], fold)));
  rooms.root.setAttribute("fill", `rgb(${c.join(",")})`);

  // Roof drops on, then thins to the chevron.
  const drop = seg(t, T.roof, T.roof + 320);
  roofDrop.setAttribute("transform", `translate(0 ${(-16 * (1 - outBack(drop))).toFixed(2)})`);
  roof.style.opacity = String(outCubic(seg(t, T.roof, T.roof + 150)));
  roof.setAttribute("points", points(inOut(seg(t, T.collapse, T.collapse + 400))));

  // The bowl of the u draws in between the legs, then the clean path takes over.
  const offset = (QUARTER * (1 - outCubic(seg(t, T.arc, T.arc + 300)))).toFixed(2);
  for (const arc of arcs) {
    arc.style.strokeDashoffset = offset;
    arc.style.opacity = t >= T.arc && !folded ? "1" : "0";
  }
  u.style.opacity = folded ? "1" : "0";

  // The name.
  const slide = inOut(seg(t, T.name, T.name + 400));
  mark.setAttribute(
    "transform",
    `translate(${(MARK_CENTRE_X * (1 - slide)).toFixed(1)} ${MARK_Y}) scale(${MARK_SCALE})`,
  );
  const enter = outCubic(seg(t, T.name + 100, T.name + 450));
  word.setAttribute("transform", `translate(${(WORD_X + 80 * (1 - enter)).toFixed(1)} 0)`);
  word.style.opacity = String(enter);
  dots.forEach((dot, i) => {
    const at = T.name + 350 + i * 80;
    const p = seg(t, at, at + 260);
    dot.setAttribute("r", t < at ? "0" : Math.max(0, DOT_R * outBack(p)).toFixed(2));
  });
}

export function LogoReveal({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const frame = useRef(0);

  const play = useCallback(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const q = <E extends Element>(part: string) =>
      svg.querySelector(`[data-part="${part}"]`) as E;
    const parts: Parts = {
      svg,
      mark: q("mark"),
      roofDrop: q("roof-drop"),
      roof: q("roof"),
      rooms: {
        root: q("room-root"),
        tr: q("room-tr"),
        br: q("room-br"),
        bl: q("room-bl"),
      },
      arcs: [q("arc-l"), q("arc-r")],
      u: q("u"),
      word: q("word"),
      dots: [q("dot-0"), q("dot-1")],
    };
    cancelAnimationFrame(frame.current);
    draw(parts, 0);
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(TOTAL, now - start);
      draw(parts, t);
      if (t < TOTAL) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.uloReveal === "armed") {
      play();
      delete root.dataset.uloReveal;
      try {
        sessionStorage.setItem(REVEAL_KEY, "1");
      } catch {
        // Storage can be blocked; the reveal then plays on every visit.
      }
    }
    return () => cancelAnimationFrame(frame.current);
  }, [play]);

  const replay = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    play();
  };

  // Everything below is the finished lockup; draw() moves it back in time.
  return (
    <button
      type="button"
      onClick={replay}
      aria-label="ulo — play the logo animation"
      className={`ulo-reveal block cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-fd-ring ${className ?? ""}`}
    >
      <svg ref={svgRef} viewBox={LOCKUP_VIEWBOX} className="block h-auto w-full overflow-visible" aria-hidden>
        <g data-part="mark" transform={`translate(0 ${MARK_Y}) scale(${MARK_SCALE})`}>
          <g data-part="roof-drop">
            <polygon data-part="roof" points={points(1)} fill="currentColor" />
          </g>
          {ROOMS.map((room) => (
            <rect
              key={room.id}
              data-part={`room-${room.id}`}
              x={room.x}
              y={room.y}
              width={ROOM_W}
              height={ROOM_H}
              fill={room.id === "root" ? "var(--color-rust)" : "currentColor"}
              style={{ opacity: 0 }}
            />
          ))}
          {["M30 64 A20 20 0 0 0 50 84", "M70 64 A20 20 0 0 1 50 84"].map((d, i) => (
            <path
              key={d}
              data-part={i === 0 ? "arc-l" : "arc-r"}
              d={d}
              fill="none"
              stroke="currentColor"
              strokeWidth={STROKE}
              strokeDasharray={`${QUARTER} ${QUARTER}`}
              style={{ opacity: 0 }}
            />
          ))}
          <path data-part="u" d={U} fill="none" stroke="currentColor" strokeWidth={STROKE} />
        </g>
        <g data-part="word" transform={`translate(${WORD_X} 0)`}>
          <path d={WORD_PATH} fill="currentColor" />
          {DOTS.map((cx, i) => (
            <circle key={cx} data-part={`dot-${i}`} cx={cx} cy={DOT_CY} r={DOT_R} fill="var(--color-rust)" />
          ))}
        </g>
      </svg>
    </button>
  );
}
