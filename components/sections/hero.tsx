"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { PillButton } from "@/components/ui/pill-button";
import { EASE_EXPO } from "@/lib/motion";
import { photos } from "@/lib/photos";

// Hero: a photo of the process (left), the headline + two CTAs (center), and
// a terracotta band + diagonal evoking a single fine line (right).
export function Hero() {
  const t = useTranslations("home");

  return (
    <section className="relative">
      <div className="grid min-h-screen grid-cols-1 border-b border-grid md:grid-cols-[1.3fr_2.2fr_1fr]">
        {/* Left — process photo */}
        <div className="relative hidden border-r border-grid md:block">
          <Image
            src={photos.heroProcess}
            alt=""
            fill
            sizes="(min-width: 768px) 26vw, 0vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Center — kicker + animated display headline + body + CTA */}
        <div className="flex flex-col justify-center gap-8 px-global py-28">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted"
          >
            {t("heroKicker")}
          </motion.span>

          <motion.h1
            initial={{ fontWeight: 100, opacity: 0 }}
            animate={{ fontWeight: 500, opacity: 1 }}
            transition={{ duration: 1.3, ease: EASE_EXPO }}
            className="font-display text-[clamp(2.75rem,8vw,7rem)] leading-[0.94] tracking-tightest text-ink"
          >
            {t("heroLine1")}
            <br />
            <span className="text-terracotta">{t("heroLine2")}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE_EXPO }}
            className="max-w-md text-base leading-relaxed tracking-body text-muted"
          >
            {t("heroBody")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: EASE_EXPO }}
            className="flex flex-nowrap items-center gap-2 sm:gap-3"
          >
            <Link href="/trabalhos">
              <PillButton variant="solid" className="!px-5 !py-2.5 sm:!px-8 sm:!py-3">
                {t("heroCtaPrimary")}
              </PillButton>
            </Link>
            <a href="#contato">
              <PillButton variant="outline" className="!px-5 !py-2.5 sm:!px-8 sm:!py-3">
                {t("heroCtaSecondary")}
              </PillButton>
            </a>
          </motion.div>
        </div>

        {/* Right — diagonal + terracotta band */}
        <div className="relative hidden border-l border-grid md:block">
          <svg
            className="absolute inset-0 h-full w-full text-grid"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="100"
              x2="100"
              y2="0"
              stroke="currentColor"
              strokeWidth="0.4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="absolute inset-y-0 right-0 w-8 bg-terracotta" />
        </div>
      </div>
    </section>
  );
}
