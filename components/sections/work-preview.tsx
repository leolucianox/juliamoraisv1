import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { WorkGrid } from "./work-grid";
import { getFeaturedWorks } from "@/lib/work";

// Homepage preview of recent work — a small featured subset, full gallery
// lives at /trabalhos.
export function WorkPreview() {
  const t = useTranslations("home");
  const items = getFeaturedWorks();

  return (
    <section className="border-t border-grid">
      <div className="flex flex-wrap items-end justify-between gap-4 px-global pb-8 pt-24">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {t("worksKicker")}
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] tracking-tightest text-ink">
            {t("worksTitle")}
            <br />
            {t("worksSubtitle")}
          </h2>
        </div>
        <Link
          href="/trabalhos"
          className="group flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-ink transition-colors hover:text-terracotta"
        >
          {t("worksCta")}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
      <WorkGrid items={items} />
    </section>
  );
}
