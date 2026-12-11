import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { defaultLocale, locales } from "@/lib/locales";
import { getTaggedProjects, projectSlug } from "@/lib/projects";

/** Home, homelab, site history and every project page (curated and GitHub-tagged), each in both languages. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = new Set([...projects, ...(await getTaggedProjects())].map(projectSlug));
  const paths = ["", "/homelab", "/history", ...[...slugs].map((slug) => `/projects/${slug}`)];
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
