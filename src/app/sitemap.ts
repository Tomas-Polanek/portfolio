import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { defaultLocale, locales } from "@/lib/locales";
import { projectSlug } from "@/lib/projects";

/** Home, homelab and every curated project page, each in both languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/homelab", ...projects.map((p) => `/projects/${projectSlug(p)}`)];
  return paths.flatMap((path) => {
    const languages = {
      ...Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])),
      "x-default": `${site.url}/${defaultLocale}${path}`,
    };
    return locales.map((l) => ({
      url: `${site.url}/${l}${path}`,
      changeFrequency: "monthly" as const,
      priority: path ? 0.7 : 1,
      alternates: { languages },
    }));
  });
}
