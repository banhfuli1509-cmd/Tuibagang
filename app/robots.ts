import type { MetadataRoute } from "next";
import { hotel } from "@/lib/hotel";

export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/quan-tri/", "/tra-cuu/"] },
    sitemap: `${hotel.url}sitemap.xml`,
  };
}
