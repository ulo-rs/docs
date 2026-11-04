import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Ulo: structure for Rust services";

const INK = "#0e0e0c";
const BRAND = "#d0612f";
const FG = "#f2f0ea";
const MUTED = "#9c9a93";
// The published light-on-dark lockup, so the logo here cannot drift from the
// one in public/brand. This route is prerendered at build time, so the file is
// always on disk here.
const LOCKUP =
  "data:image/svg+xml;base64," +
  readFileSync(join(process.cwd(), "public/brand/ulo-lockup-light.svg")).toString("base64");

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: INK,
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex" }}>
          <img width="176" height="80" src={LOCKUP} alt="" />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 82,
              lineHeight: 1.05,
              color: FG,
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            Structure for Rust services.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              lineHeight: 1.4,
              color: MUTED,
              maxWidth: 900,
            }}
          >
            Modules, dependency injection, and one set of guards, interceptors
            and error handlers across HTTP, WebSocket, RPC, gRPC and GraphQL.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", height: 3, width: 64, background: BRAND }} />
          <div style={{ display: "flex", fontSize: 26, color: MUTED }}>
            hyper · axum · actix-web · poem · rocket · salvo
          </div>
        </div>
      </div>
    ),
    size,
  );
}
