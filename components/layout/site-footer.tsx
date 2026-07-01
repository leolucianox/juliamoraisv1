import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LogoMark } from "@/components/ui/logo-mark";
import { brand } from "@/lib/brand";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const columns = [
  {
    titleKey: "columnsExplore",
    links: [
      { label: "Trabalhos", href: "/trabalhos" },
      { label: "Sobre", href: "/sobre" },
    ],
  },
  {
    titleKey: "columnsStudio",
    links: [
      { label: "Como funciona", href: "/sobre#atendimento" },
      {
        label: "Fale no WhatsApp",
        href: buildWhatsAppUrl("Olá, Julia! Vim pelo site e quero saber mais."),
        external: true,
      },
    ],
  },
] as const;

export function SiteFooter() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-grid">
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr]">
        {/* Brand */}
        <div className="flex flex-col justify-center gap-4 border-grid px-global py-14 md:border-r">
          <LogoMark withSquares />
          <p className="max-w-xs text-sm tracking-body text-muted">
            {t("tagline")}
          </p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-6 px-global py-14">
          {columns.map((col) => (
            <div key={col.titleKey}>
              <h4 className="mb-3 font-mono text-xs uppercase tracking-wide text-muted">
                {t(col.titleKey)}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link, i) =>
                  "external" in link && link.external ? (
                    <li key={`${link.label}-${i}`}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm tracking-body text-ink transition-colors hover:text-terracotta"
                      >
                        {link.label}
                      </a>
                    </li>
                  ) : (
                    <li key={`${link.label}-${i}`}>
                      <Link
                        href={link.href}
                        className="text-sm tracking-body text-ink transition-colors hover:text-terracotta"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-grid px-global py-6 font-mono text-xs text-muted">
        <span>
          &copy; {new Date().getFullYear()} {brand.name}. {t("rights")}
        </span>
        <span className="text-terracotta">{brand.domain}</span>
      </div>
    </footer>
  );
}
