import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: ["/thank-you", "/insights/"],
    },
    sitemap: "https://www.cabjatra.com/sitemap.xml",
  };
}
