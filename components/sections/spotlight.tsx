import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { PillButton } from "@/components/ui/pill-button";
import { photos } from "@/lib/photos";

// "About Julia" teaser — short bio + CTA to the full /sobre page, with a
// large atmosphere photo standing in for the old typeface specimen.
export function Spotlight() {
  const t = useTranslations("home");

  return (
    <section className="border-t border-grid">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col justify-between gap-10 border-grid px-global py-16 md:border-r">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {t("aboutKicker")}
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.02] tracking-tightest text-ink">
              {t("aboutTitle")}
              <br />
              {t("aboutTitle2")}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed tracking-body text-muted">
              {t("aboutBody")}
            </p>
          </div>
          <Link href="/sobre" className="self-start">
            <PillButton variant="outline">{t("aboutCta")}</PillButton>
          </Link>
        </div>

        <div className="relative min-h-[360px] overflow-hidden md:min-h-0">
          <Image
            src={photos.aboutPortrait}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
