import type { SVGProps } from "react";

/*
 * ulo brand geometry. The mark lives in a 100×100 box; the wordmark is
 * Bricolage Grotesque SemiBold converted to outlines, in font units with the
 * baseline at y=0. Both are drawn from these constants everywhere (nav, hero
 * reveal, favicon, Open Graph image) so they cannot drift apart.
 */

/** Mark A — the roof chevron over a lowercase u. Stroked at 9 units. */
export const ROOF = "M14 46 L50 16 L86 46";
export const U = "M30 46 V64 A20 20 0 0 0 70 64 V46";
export const STROKE = 9;

/** Mark B — the house of modules. The first block is the root module. */
export const HOUSE_ROOF = "50,8 90,44 10,44";
export const ROOMS = [
  { id: "root", x: 22, y: 50 },
  { id: "tr", x: 52, y: 50 },
  { id: "br", x: 52, y: 74 },
  { id: "bl", x: 22, y: 74 },
] as const;
export const ROOM_W = 26;
export const ROOM_H = 20;

/** "ulo" outlined, with the Igbo sub-dots under u and o (ụlọ). */
export const WORD_PATH =
  "M207.6 13.6Q118.9 13.6 77.3 -49.3Q35.6 -112.3 35.6 -243.6V-522.0H162.6V-244.9Q162.6 -166.0 183.3 -132.5Q204.0 -99.0 248.0 -99.0Q276.6 -99.0 299.4 -113.0Q322.3 -127.0 338.6 -155.6Q354.9 -184.3 363.4 -229.1Q371.9 -273.9 371.9 -336.6V-522.0H498.6V-250.9L499.3 0.0H387.9L395.3 -213.3H387.6Q379.9 -133.9 358.1 -83.9Q336.3 -33.9 299.1 -10.1Q261.9 13.6 207.6 13.6Z M551.3 0.0V-690.0H678.0V0.0Z M970.3 13.6Q896.9 13.6 839.3 -16.6Q781.6 -47.0 748.8 -108.0Q715.9 -169.0 715.9 -260.6Q715.9 -354.3 749.6 -415.1Q783.3 -476.0 840.8 -506.0Q898.3 -536.0 970.3 -536.0Q1044.6 -536.0 1101.8 -505.3Q1159.0 -474.6 1191.5 -413.5Q1224.0 -352.3 1224.0 -260.0Q1224.0 -166.0 1190.6 -105.3Q1157.3 -44.6 1099.8 -15.4Q1042.3 13.6 970.3 13.6ZM972.6 -83.6Q1011.6 -83.6 1038.9 -103.5Q1066.3 -123.3 1080.9 -161.5Q1095.6 -199.6 1095.6 -253.3Q1095.6 -310.3 1080.1 -350.3Q1064.6 -390.3 1035.9 -412.1Q1007.3 -433.9 967.3 -433.9Q929.0 -433.9 901.5 -413.4Q874.0 -392.9 859.1 -354.3Q844.3 -315.6 844.3 -262.0Q844.3 -178.3 878.3 -131.0Q912.3 -83.6 972.6 -83.6Z";
export const DOTS = [267.5, 970] as const;
export const DOT_CY = 118;
export const DOT_R = 46;

/** Lockup: the mark scaled ×9 with its lowest stroke edge on the baseline. */
export const LOCKUP_VIEWBOX = "-4.5 -783 2267.3 1037";
export const MARK_SCALE = 9;
export const MARK_Y = -796.5;
export const WORD_X = 948.8;

/** sessionStorage key: set once the landing reveal has played this session. */
export const REVEAL_KEY = "ulo-reveal-played";

type SvgProps = Omit<SVGProps<SVGSVGElement>, "viewBox" | "children">;

/** The Roof mark on its own, in currentColor. */
export function Mark({ title, ...props }: SvgProps & { title?: string }) {
  return (
    <svg
      viewBox="8 8 84 84"
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d={ROOF} strokeLinejoin="miter" />
      <path d={U} />
    </svg>
  );
}

/** Mark and wordmark together. Letters take currentColor, the dots take rust. */
export function Lockup({ title = "ulo", ...props }: SvgProps & { title?: string }) {
  return (
    <svg viewBox={LOCKUP_VIEWBOX} role="img" {...props}>
      <title>{title}</title>
      <g
        transform={`translate(0 ${MARK_Y}) scale(${MARK_SCALE})`}
        fill="none"
        stroke="currentColor"
        strokeWidth={STROKE}
      >
        <path d={ROOF} strokeLinejoin="miter" />
        <path d={U} />
      </g>
      <g transform={`translate(${WORD_X} 0)`}>
        <path d={WORD_PATH} fill="currentColor" />
        {DOTS.map((cx) => (
          <circle key={cx} cx={cx} cy={DOT_CY} r={DOT_R} fill="var(--color-rust)" />
        ))}
      </g>
    </svg>
  );
}
