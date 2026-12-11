import type { Metadata } from "next";
import { History } from "@/components/sections/history";
import { PageHero } from "@/components/layout/page-hero";
import { Shell } from "@/components/layout/shell";
import { site } from "@/content/site";
import { getDictionary, getLocale } from "@/lib/i18n";
import { locales } from "@/lib/locales";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return {
    title: `${t.history.title} · ${site.name}`,
    description: t.history.lead,
    alternates: {
      canonical: `/${locale}/history`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/history`])),
    },
    openGraph: { title: t.history.title, description: t.history.lead, url: `/${locale}/history` },
  };
}

export default async function HistoryPage() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <Shell t={t} locale={locale} path="/history">
      <PageHero back={{ href: `/${locale}`, label: t.history.back }} title={t.history.title} lead={t.history.lead} />
      <History t={t.history} />
    </Shell>
  );
}
