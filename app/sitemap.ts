import { execSync } from "node:child_process";

import type { MetadataRoute } from "next";

const SITE = "https://ninadnaik.me";

/**
 * Homepage lastmod is the newest commit that touched the page or its content.
 * Omitted if git is unavailable, rather than stamped with a fake timestamp.
 */
function lastModified(paths: string[]): Date | undefined {
  let newest = 0;
  for (const path of paths) {
    try {
      const stamp = execSync(`git log -1 --format=%cI -- ${path}`, {
        encoding: "utf8",
      }).trim();
      const time = Date.parse(stamp);
      if (!Number.isNaN(time) && time > newest) newest = time;
    } catch {
      // A missing git history is not a reason to invent a date.
    }
  }
  return newest > 0 ? new Date(newest) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastmod = lastModified([
    "app/page.tsx",
    "app/layout.tsx",
    "content/portfolio.yaml",
  ]);

  return [
    {
      url: SITE,
      ...(lastmod ? { lastModified: lastmod } : {}),
    },
  ];
}
