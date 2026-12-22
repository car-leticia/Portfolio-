import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Lista de páginas do site para os buscadores. Hoje é uma página só.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, changeFrequency: "monthly", priority: 1 }];
}
