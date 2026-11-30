import type { MetadataRoute } from "next";
import { MENU_ITEMS } from "@/data/menu";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/menu",
    "/chefs",
    "/gallery",
    "/reservations",
    "/private-dining",
    "/events",
    "/reviews",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ];
  const now = new Date();
  return [
    ...routes.map((r) => ({
      url: `${SITE.url}${r}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : 0.7,
    })),
    ...MENU_ITEMS.map((i) => ({
      url: `${SITE.url}/menu/${i.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
