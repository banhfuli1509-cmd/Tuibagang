import type { MetadataRoute } from "next";
import { hotel } from "@/lib/hotel";
import { rooms } from "@/lib/rooms";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "vi/", priority: 0.9, changeFrequency: "weekly" },
    { path: "en/", priority: 0.9, changeFrequency: "weekly" },
    { path: "phong/", priority: 0.9, changeFrequency: "weekly" },
    { path: "vi/phong/", priority: 0.8, changeFrequency: "weekly" },
    { path: "en/phong/", priority: 0.85, changeFrequency: "weekly" },
    { path: "gioi-thieu/", priority: 0.8, changeFrequency: "monthly" },
    { path: "thu-vien/", priority: 0.8, changeFrequency: "monthly" },
    { path: "vi-tri/", priority: 0.8, changeFrequency: "monthly" },
    { path: "vi/vi-tri/", priority: 0.75, changeFrequency: "monthly" },
    { path: "en/vi-tri/", priority: 0.8, changeFrequency: "monthly" },
    { path: "tien-nghi/", priority: 0.8, changeFrequency: "monthly" },
    { path: "faq/", priority: 0.7, changeFrequency: "monthly" },
    { path: "lien-he/", priority: 0.9, changeFrequency: "monthly" },
    { path: "vi/lien-he/", priority: 0.8, changeFrequency: "monthly" },
    { path: "en/lien-he/", priority: 0.85, changeFrequency: "monthly" },
  ];

  const roomRoutes = rooms.flatMap(({ slug }) => [
    { path: `phong/${slug}/`, priority: 0.85, changeFrequency: "weekly" as const },
    { path: `vi/phong/${slug}/`, priority: 0.75, changeFrequency: "weekly" as const },
    { path: `en/phong/${slug}/`, priority: 0.8, changeFrequency: "weekly" as const },
  ]);

  return [...staticRoutes, ...roomRoutes].map(({ path, priority, changeFrequency }) => ({
    url: `${hotel.url}${path}`,
    changeFrequency,
    priority,
  }));
}
