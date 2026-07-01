"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { PillButton } from "@/components/ui/pill-button";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const inputClass =
  "min-w-0 w-full border border-grid bg-transparent px-4 py-3 text-sm tracking-body text-ink outline-none placeholder:text-muted focus:border-ink";

export function ContactForm() {
  const t = useTranslations("home");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [idea, setIdea] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (name.trim().length < 2) {
      setError(t("formErrorName"));
      return;
    }
    if (message.trim().length < 10) {
      setError(t("formErrorMessage"));
      return;
    }

    setError(null);
    const text = buildWhatsAppMessage({ name, phone, idea, message });
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={t("formName")}
        aria-label={t("formName")}
        className={inputClass}
      />
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder={t("formPhone")}
        aria-label={t("formPhone")}
        className={inputClass}
      />
      <input
        type="text"
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder={t("formIdea")}
        aria-label={t("formIdea")}
        className={inputClass}
      />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={t("formMessage")}
        aria-label={t("formMessage")}
        rows={4}
        className={inputClass}
      />
      {error && <p className="text-sm text-terracotta">{error}</p>}
      <PillButton type="submit" variant="accent" className="self-start">
        {t("formSubmit")}
      </PillButton>
    </form>
  );
}
