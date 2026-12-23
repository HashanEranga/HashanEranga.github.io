import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/projects";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, images: [`${site.url}/images/hashan-eranga.jpg`] },
    { url: `${site.url}/about/` },
    ...caseStudies.map(({ slug }) => ({ url: `${site.url}/projects/${slug}/` })),
  ];
}
