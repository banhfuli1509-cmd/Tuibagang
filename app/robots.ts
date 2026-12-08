import type { MetadataRoute } from "next";
import { hotel } from "@/lib/hotel";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const basePath = (process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "").replace(/\/+$/, "");
  const disallow = basePath
    ? [`${basePath}/quan-tri/`, `${basePath}/tra-cuu/`, "/quan-tri/", "/tra-cuu/"]
    : ["/quan-tri/", "/tra-cuu/"];

  return {
    rules: { userAgent: "*", allow: "/", disallow },
    sitemap: `${hotel.url}sitemap.xml`,
  };
}
