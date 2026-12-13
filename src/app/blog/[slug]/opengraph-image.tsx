import { ImageResponse } from "next/og";
import { SAWAD_DATA } from "@/data/sawad";

export const runtime = "edge";

export const alt = "Design Thoughts Article";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = SAWAD_DATA.blog.items.find((item) => item.slug === slug);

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
        <div style={{ fontSize: "24px", color: "#f46c38", marginBottom: "16px" }}>
          {SAWAD_DATA.profile.name}
        </div>
        <div style={{ fontSize: "52px", fontWeight: 700, marginBottom: "16px" }}>
          {post?.title ?? "Design Thoughts"}
        </div>
        <div style={{ fontSize: "24px", color: "#998f8f", maxWidth: "900px" }}>
          {post?.excerpt ?? SAWAD_DATA.site.description}
        </div>
      </div>
    ),
    { ...size }
  );
}
