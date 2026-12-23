import type { MetadataRoute } from "next";
import { profile } from "@/data/cv";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.headline}`,
    short_name: profile.name,
    description: profile.summary,
    start_url: "/",
    display: "standalone",
    background_color: "#08090C",
    theme_color: "#10B981",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: profile.portraitJpg,
        sizes: "460x460",
        type: "image/jpeg",
      },
    ],
  };
}
