import { useTranslations } from "next-intl";

// "How it works": an accent bar, a serif statement, and three numbered steps
// of the booking process — consultation, drawing, session.
const rows = [
  {
    labelKey: "step1Label",
    bodyKey: "step1Body",
    numeral: "01",
    accent: "text-terracotta",
  },
  {
    labelKey: "step2Label",
    bodyKey: "step2Body",
    numeral: "02",
    accent: "text-blush",
  },
  {
    labelKey: "step3Label",
    bodyKey: "step3Body",
    numeral: "03",
    accent: "text-ink",
  },
] as const;

export function Manifesto() {
  const t = useTranslations("home");

  return (
    <section className="px-global pt-24">
      <div className="h-2.5 w-full max-w-[560px] bg-blush" />
      <span className="mt-8 block font-mono text-xs uppercase tracking-[0.2em] text-muted">
        {t("processKicker")}
      </span>
      <h2 className="mt-4 max-w-3xl font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.04] tracking-tightest text-ink">
        {t("processTitle1")}
        <br />
        {t("processTitle2")}
      </h2>

      <div className="mt-16 border-t border-grid">
        {rows.map((row) => (
          <div
            key={row.labelKey}
            className="grid grid-cols-1 items-stretch gap-1 border-b border-grid md:grid-cols-[1.2fr_1fr_2fr] md:gap-10"
          >
            <div
              className={`flex min-h-0 items-center justify-start border-grid pt-4 font-display text-7xl md:min-h-[160px] md:justify-center md:border-r md:pt-0 ${row.accent}`}
              aria-hidden="true"
            >
              {row.numeral}
            </div>
            <h3 className="self-center py-1 text-base font-semibold tracking-body text-ink md:py-8">
              {t(row.labelKey)}
            </h3>
            <p className="max-w-md self-center pb-4 pt-1 text-sm leading-relaxed tracking-body text-muted md:py-8">
              {t(row.bodyKey)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
