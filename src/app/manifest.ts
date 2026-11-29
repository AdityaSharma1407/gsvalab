import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GSVA Lab",
    short_name: "GSVA Lab",
    description:
      "Parent hub and complete directory for GSVA Lab browser-first utilities and home renovation calculators.",
    start_url: "/",
    display: "standalone",
    background_color: "#090A0C",
    theme_color: "#090A0C",
    icons: [
      {
        src: "/icon",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
