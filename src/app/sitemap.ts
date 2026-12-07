import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Add new routes here. `lastModified` is left out on purpose: stamping every
 * page with the build time tells crawlers nothing and gets the field ignored.
 */
const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/solutions", priority: 0.9 },
  { path: "/services", priority: 0.9 },
  { path: "/services/security-strategy", priority: 0.8 },
  { path: "/services/it-support", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/resources", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    priority,
  }));
}
