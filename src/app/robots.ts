import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Diz aos buscadores que podem ler o site inteiro, menos a API do formulário.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
