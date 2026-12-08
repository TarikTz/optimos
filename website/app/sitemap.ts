import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Same form as the homepage canonical (no trailing slash), so the two signals agree.
    { url: SITE.url, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/support`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}/heic-to-jpeg`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/png-to-webp`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/compress-png`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
