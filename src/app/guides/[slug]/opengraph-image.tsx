import { ImageResponse } from "next/og";
import { getGuideBySlug, GUIDES } from "@/data/guides";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export default async function GuideOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  const title = guide?.title ?? "GSVA Lab Editorial Guide";
  const category = guide?.category ?? "Guide";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090A0C",
          padding: "64px 72px",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              color: "#F5F5F7",
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            GSVA Lab · Guides
          </span>
          <div
            style={{
              backgroundColor: "#CCFF00",
              color: "#090A0C",
              fontSize: 16,
              fontWeight: 700,
              padding: "8px 18px",
              borderRadius: 9999,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            {category}
          </div>
        </div>

        <div
          style={{
            color: "#F5F5F7",
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            maxWidth: 1000,
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "#8E929B",
            fontSize: 20,
          }}
        >
          <span>gsvalab.com/guides</span>
          <span>100% Client-Side Workflows</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
