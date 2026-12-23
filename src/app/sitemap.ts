import type { MetadataRoute } from "next";
import { profile, projects, publications } from "@/data/cv";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: `${profile.website}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${profile.website}/research/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...publications.map((pub) => ({
      url: `${profile.website}/research/${pub.slug}/`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.85,
    })),
    ...projects.map((proj) => ({
      url: `${profile.website}/projects/${proj.id}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
