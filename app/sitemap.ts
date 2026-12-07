import type { MetadataRoute } from "next";
import { hotel } from "@/lib/hotel";
import { rooms } from "@/lib/rooms";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "phong/", "gioi-thieu/", "thu-vien/", "vi-tri/", "tien-nghi/", "faq/", "lien-he/", "tra-cuu/",
    ...rooms.map(({ slug }) => `phong/${slug}/`)];
  return routes.map((route) => ({ url: `${hotel.url}${route}` }));
}
