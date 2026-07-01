import { useTranslations } from "next-intl";
import Image from "next/image";
import { ContactForm } from "@/components/forms/contact-form";
import { photos } from "@/lib/photos";

// Contact section — the site's main conversion point. The form builds a
// pre-filled WhatsApp message, no backend required.
export function ContactSection() {
  const t = useTranslations("home");

  return (
    <section id="contato" className="border-t border-grid scroll-mt-nav">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative order-2 min-h-[280px] overflow-hidden md:order-1 md:min-h-0">
          <Image
            src={photos.studioBench}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="order-1 flex flex-col justify-center gap-8 border-grid px-global py-16 md:order-2 md:border-l">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {t("contactKicker")}
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.02] tracking-tightest text-ink">
              {t("contactTitle")}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed tracking-body text-muted">
              {t("contactBody")}
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
