import { ImageResponse } from "next/og";

export const alt =
  "Asset Room - A curated library of design and development resources";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#181715",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 4,
              backgroundColor: "#cc785c",
            }}
          />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 6,
              color: "#faf9f5",
              textTransform: "uppercase",
            }}
          >
            Asset Room
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 72,
              lineHeight: 1.08,
              color: "#faf9f5",
              letterSpacing: -1.5,
              maxWidth: 920,
            }}
          >
            Your library of useful things.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#a09d96",
              maxWidth: 780,
              lineHeight: 1.35,
            }}
          >
            A curated collection of UI kits, design systems, icons, animations,
            and developer tools.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: 128,
            height: 6,
            backgroundColor: "#cc785c",
            borderRadius: 4,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
