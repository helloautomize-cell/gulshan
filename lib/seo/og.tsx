import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export function ogImage(kicker: string, title: string, sub?: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #3A2A23 0%, #6E3424 54%, #AD4426 100%)",
          color: "#FBF6F1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: 3 }}>RITUAL DENTISTRY</div>
          <div style={{ fontSize: 22, opacity: 0.78 }}>Pitampura · Delhi</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, fontWeight: 800, textTransform: "uppercase", letterSpacing: 4, color: "#F3B29E", marginBottom: 18 }}>
            {kicker}
          </div>
          <div style={{ fontSize: title.length > 58 ? 50 : 60, fontWeight: 800, lineHeight: 1.08, maxWidth: 1020 }}>
            {title}
          </div>
          {sub ? <div style={{ fontSize: 27, lineHeight: 1.35, opacity: 0.88, marginTop: 20, maxWidth: 940 }}>{sub}</div> : null}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 23, opacity: 0.82 }}>
          <div>Dr. Smita Saraf · BDS</div>
          <div>Careful dentistry, explained plainly</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
