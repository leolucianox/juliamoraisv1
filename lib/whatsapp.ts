import { brand } from "@/lib/brand";

interface ContactPayload {
  name: string;
  phone?: string;
  idea?: string;
  message: string;
}

export function buildWhatsAppMessage({ name, phone, idea, message }: ContactPayload) {
  return [
    `Olá, Julia! Meu nome é ${name}.`,
    idea ? `Ideia/região: ${idea}` : null,
    message,
    phone ? `Meu contato: ${phone}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${brand.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
