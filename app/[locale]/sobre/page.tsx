import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { routing } from "@/i18n/routing";
import { brand } from "@/lib/brand";
import { photos } from "@/lib/photos";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("nav");
  return { title: t("sobre") };
}

const values = [
  { labelKey: "value1Label", bodyKey: "value1Body", accent: "text-terracotta" },
  { labelKey: "value2Label", bodyKey: "value2Body", accent: "text-blush" },
  { labelKey: "value3Label", bodyKey: "value3Body", accent: "text-ink" },
] as const;

const DEFAULT_MESSAGE =
  "Olá, Julia! Vi a página Sobre no site e quero agendar uma consulta para tatuagem.";

export default async function SobrePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <main className="w-full">
      <header className="grid min-h-[60vh] grid-cols-1 border-b border-grid md:grid-cols-2">
        <div className="flex flex-col justify-center gap-6 px-global pb-20 pt-28 md:py-20">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {t("intro")}
          </span>
          <h1 className="max-w-xl font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98] tracking-tightest text-ink">
            {t("title1")}
            <br />
            <span className="text-terracotta">{t("title2")}</span>
          </h1>
        </div>
        <div className="relative min-h-[420px] overflow-hidden md:min-h-0">
          <Image
            src={photos.aboutPortrait}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </header>

      <section className="flex min-h-[40vh] flex-col justify-center border-b border-grid px-global py-16">
        <div className="max-w-2xl space-y-6 text-base leading-relaxed tracking-body text-muted">
          <p>{t("bio1")}</p>
          <p>{t("bio2")}</p>
          <p>{t("bio3")}</p>
        </div>
      </section>

      <section className="border-b border-grid px-global py-16">
        <h2 className="mb-10 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {t("valuesTitle")}
        </h2>
        <div className="grid grid-cols-1 gap-px bg-grid sm:grid-cols-3">
          {values.map((v) => (
            <div key={v.labelKey} className="flex flex-col gap-4 bg-paper p-8">
              <span className={`font-display text-3xl tracking-tightest ${v.accent}`}>
                {t(v.labelKey)}
              </span>
              <p className="text-sm leading-relaxed tracking-body text-muted">{t(v.bodyKey)}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="atendimento" className="grid scroll-mt-nav grid-cols-1 md:grid-cols-2">
        <div className="relative order-2 min-h-[280px] overflow-hidden md:order-1 md:min-h-0">
          <Image
            src={photos.aboutAtWork}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="order-1 flex flex-col justify-center gap-6 border-grid px-global py-16 md:order-2 md:border-l">
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.05] tracking-tightest text-ink">
            {t("attendanceTitle")}
          </h2>
          <p className="max-w-md text-sm leading-relaxed tracking-body text-muted">
            {t("attendanceBody")}
          </p>
          <p className="font-mono text-xs uppercase tracking-wide text-muted">{brand.address}</p>
          <a
            href={buildWhatsAppUrl(DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center justify-center rounded-full bg-terracotta px-8 py-3 text-sm font-medium tracking-body text-paper transition-opacity hover:opacity-90"
          >
            {t("ctaButton")}
          </a>
        </div>
      </section>
    </main>
  );
}
