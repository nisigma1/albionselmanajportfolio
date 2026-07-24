import type { MetadataRoute } from "next";
import { metadataContent } from "@/data/portfolio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${metadataContent.siteUrl}/sitemap.xml`,
  };
}
