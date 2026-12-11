import type { Metadata } from "next";
import { HomelabDetail } from "@/components/v2/homelab";
import { PageHero } from "@/components/v2/page-hero";
import { Shell } from "@/components/v2/shell";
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
      <PageHero back={{ href: `/${locale}#homelab`, label: t.nav.home }} title={t.homelab.title} lead={t.homelab.intro} />
      <HomelabDetail t={t.homelab} explodeLabel={t.overview.explodeBuild} />
    </Shell>
  );
}
