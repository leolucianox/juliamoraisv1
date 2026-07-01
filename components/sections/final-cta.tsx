"use client";

import { useTranslations } from "next-intl";
import { PillButton } from "@/components/ui/pill-button";
import { CheckerGrid } from "@/components/ui/checker-grid";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const DEFAULT_MESSAGE =
  "Olá, Julia! Vim pelo site e quero agendar uma consulta para tatuagem.";

// Inverted hero motif: band + diagonal on the LEFT, registration grid on the
// RIGHT, CTA centred. Final conversion point — straight to WhatsApp.
export function FinalCta() {
  const t = useTranslations("home");

  function handleClick() {
    window.open(buildWhatsAppUrl(DEFAULT_MESSAGE), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="relative grid grid-cols-1 border-t border-grid md:grid-cols-[1fr_2fr_1fr]">
      {/* Left — terracotta band + diagonal */}
      <div className="relative hidden border-r border-grid md:block">
        <div className="absolute inset-y-0 left-0 w-6 bg-terracotta" />
        <svg
          className="absolute inset-0 h-full w-full text-grid"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <line
            x1="14"
            y1="0"
            x2="100"
            y2="100"
            stroke="currentColor"
            strokeWidth="0.4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* Center — headline + CTA */}
      <div className="flex flex-col items-center justify-center gap-8 px-global py-28 text-center">
        <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.0] tracking-tightest text-ink">
          {t("finalCtaTitle1")}
          <br />
          {t("finalCtaTitle2")}
        </h2>
        <p className="max-w-sm text-sm leading-relaxed tracking-body text-muted">
          {t("finalCtaBody")}
        </p>
        <PillButton variant="accent" className="px-10 py-4" onClick={handleClick}>
          {t("finalCtaButton")}
        </PillButton>
      </div>

      {/* Right — registration grid + ink band */}
      <div className="relative hidden border-l border-grid md:block">
        <CheckerGrid
          cols={6}
          rows={8}
          filled={[
            { col: 2, row: 2, color: "sand" },
            { col: 3, row: 2, color: "sand" },
            { col: 3, row: 5, color: "terracotta" },
            { col: 5, row: 6, color: "blush" },
          ]}
          className="absolute inset-0"
        />
      </div>
    </section>
  );
}
