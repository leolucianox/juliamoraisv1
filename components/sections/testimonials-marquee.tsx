"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { testimonials } from "@/lib/testimonials";

// Infinite-loop testimonial marquee, same mechanic as the old in-use marquee:
// the list repeats 4× so a travelled half always exceeds the viewport.
const loop = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

export function TestimonialsMarquee() {
  const t = useTranslations("home");

  return (
    <section className="overflow-hidden border-t border-grid py-20">
      <h2 className="px-global text-center font-display text-[clamp(1.75rem,4vw,3rem)] leading-[1.1] tracking-tightest text-ink">
        {t("testimonialsTitle")}
      </h2>

      <div className="mt-12 overflow-hidden">
        <motion.div
          className="flex w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 50, ease: "linear", repeat: Infinity }}
        >
          {loop.map((item, i) => (
            <div
              key={i}
              className="mr-3 flex h-56 w-72 shrink-0 flex-col justify-between border border-grid bg-paper p-6"
            >
              <p className="text-sm leading-relaxed tracking-body text-ink">
                &ldquo;{item.body}&rdquo;
              </p>
              <span className="font-mono text-xs uppercase tracking-wide text-muted">
                {item.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
