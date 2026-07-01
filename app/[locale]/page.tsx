import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { Manifesto } from "@/components/sections/manifesto";
import { WorkPreview } from "@/components/sections/work-preview";
import { Spotlight } from "@/components/sections/spotlight";
import { ContactSection } from "@/components/sections/contact-section";
import { TestimonialsMarquee } from "@/components/sections/testimonials-marquee";
import { FinalCta } from "@/components/sections/final-cta";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="w-full">
      <Hero />
      <Manifesto />
      <WorkPreview />
      <Spotlight />
      <ContactSection />
      <TestimonialsMarquee />
      <FinalCta />
    </main>
  );
}
