import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

// Replace with the production origin once deployed.
const BASE = "https://juliamoraistattoo.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/trabalhos", "/sobre"];

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${BASE}/${locale}${path}`,
      lastModified: new Date(),
    })),
  );
}
