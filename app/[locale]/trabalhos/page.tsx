import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { WorkGrid } from "@/components/sections/work-grid";
import { works } from "@/lib/work";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("nav");
  return { title: t("trabalhos") };
}

export default async function TrabalhosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("work");

  return (
    <main className="w-full pt-nav">
      <header className="px-global py-24">
        <h1 className="max-w-3xl font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.96] tracking-tightest text-ink">
          {t("title")}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed tracking-body text-muted">
          {t("subtitle")}
        </p>
      </header>

      <section className="border-t border-grid pb-24 pt-12">
        <WorkGrid items={works} filterable />
      </section>
    </main>
  );
}
