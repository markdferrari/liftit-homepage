import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";

export const dynamic = "force-static";

export function GET() {
  const screen = readFileSync("public/images/bench-press.png").toString(
    "base64",
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#0b0c10",
        color: "white",
        padding: 80,
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 84,
          letterSpacing: -4,
        }}
      >
        <div style={{ fontSize: 54, marginBottom: 74 }}>LiftIt.fit</div>
        <div>Track your lifts.</div>
        <div style={{ color: "#ff424d" }}>Beat your best.</div>
        <div style={{ fontSize: 34, letterSpacing: 0, marginTop: 42 }}>
          Free workout tracker &amp; gym log
        </div>
      </div>
      {/* ImageResponse embeds the screen directly in the generated PNG. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        width="315"
        height="700"
        alt=""
        src={`data:image/png;base64,${screen}`}
        style={{ border: "6px solid #45464e", borderRadius: 40 }}
      />
    </div>,
    { width: 1200, height: 630 },
  );
}
