import type { Metadata } from "next";
import { HomelabDeep } from "@/components/sections/homelab";
import { PageHero } from "@/components/layout/page-hero";
import { Shell } from "@/components/layout/shell";
import { site } from "@/content/site";
import { getDictionary, getLocale } from "@/lib/i18n";
import { locales } from "@/lib/locales";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return {
    title: `${t.homelab.title} · ${site.name}`,
    description: t.homelab.intro,
    alternates: {
      canonical: `/${locale}/homelab`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/homelab`])),
    },
    openGraph: { title: t.homelab.title, description: t.homelab.intro, url: `/${locale}/homelab` },
  };
}

export default async function HomelabPage() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <Shell t={t} locale={locale} path="/homelab" page="homelab">
      <PageHero back={{ href: `/${locale}#homelab`, label: t.homelab.page.back }} title={t.homelab.title} lead={t.homelab.intro} />
      <HomelabDeep t={t.homelab.page} />
    </Shell>
  );
}
