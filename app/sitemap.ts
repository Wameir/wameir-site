import type { MetadataRoute } from "next";
import { GROUPS } from "@/lib/goals";
import { SITE_URL } from "@/lib/seo";

/*
 * When each page's content last changed, for <lastmod>. Bump a date when that
 * page's copy changes; site-wide tweaks (footer, styling) don't count. A goal
 * page missing here falls back to the newest date.
 */
const LAST_UPDATED: Record<string, string> = {
  "/": "2026-12-03",
  "/selling": "2026-10-15",
  "/approach": "2026-10-15",
  "/team": "2026-10-15",
  "/faq": "2026-10-15",
  "/working-toward": "2026-10-15",
  "/lower-taxes": "2026-09-29",
  "/home-monitoring": "2026-09-29",
  "/lower-insurance": "2026-09-29",
  "/privacy": "2026-12-04",
};
const NEWEST = Object.values(LAST_UPDATED).sort().at(-1)!;

/*
 * Every indexable route. Goal pages come from lib/goals, so a new one is listed
 * as soon as its goal carries a link.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const goalPages = GROUPS.flatMap((g) => g.goals.flatMap((goal) => (goal.link ? [goal.link.href] : [])));
  const routes = ["/", "/selling", "/approach", "/team", "/faq", "/working-toward", ...goalPages, "/privacy"];
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_UPDATED[path] ?? NEWEST,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
