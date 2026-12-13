import { ImageResponse } from "next/og";
import { SAWAD_DATA } from "@/data/sawad";

export const runtime = "edge";

export const alt = SAWAD_DATA.site.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px",
          backgroundColor: "#151312",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            fontSize: "64px",
            fontWeight: 700,
            marginBottom: "16px",
          }}
        >
          {SAWAD_DATA.profile.name}
        </div>
        <div
          style={{
            fontSize: "28px",
            color: "#998f8f",
            maxWidth: "820px",
          }}
        >
          {SAWAD_DATA.site.description}
        </div>
      </div>
    ),
    { ...size }
  );
}
