"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { BodyRegion, WorkPiece } from "@/lib/work";

interface WorkGridProps {
  items: WorkPiece[];
  /** Shows the region filter row (used on /trabalhos, not on the home preview). */
  filterable?: boolean;
}

const regionFilterKey: Record<BodyRegion, string> = {
  pulso: "filterPulso",
  antebraco: "filterAntebraco",
  mao: "filterMao",
  braco: "filterBraco",
};

export function WorkGrid({ items, filterable = false }: WorkGridProps) {
  const t = useTranslations("work");
  const [active, setActive] = useState<BodyRegion | "all">("all");

  const regions = Array.from(new Set(items.map((w) => w.region)));
  const visible = active === "all" ? items : items.filter((w) => w.region === active);

  return (
    <div>
      {filterable && (
        <div className="mb-8 flex flex-wrap gap-2 px-global">
          <button
            onClick={() => setActive("all")}
            className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-wide transition-colors ${
              active === "all"
                ? "border-terracotta bg-terracotta text-paper"
                : "border-grid text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {t("filterAll")}
          </button>
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setActive(region)}
              className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-wide transition-colors ${
                active === region
                  ? "border-terracotta bg-terracotta text-paper"
                  : "border-grid text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {t(regionFilterKey[region])}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-px bg-grid md:grid-cols-4">
        {visible.map((work) => (
          <div key={work.slug} className="group relative aspect-[4/5] overflow-hidden bg-paper">
            <Image
              src={work.src}
              alt={work.alt}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-paper/90 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wide text-ink">
              {t(regionFilterKey[work.region])}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
