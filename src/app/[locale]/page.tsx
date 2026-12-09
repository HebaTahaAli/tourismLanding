
import HeroSection from "@/components/organisms/hero/Hero";
import ServicesSection from "@/components/organisms/services/Services";
import WhyChooseUsSection from "@/components/organisms/whyChooseUs/WhyChooseUs";
import FlightSearchSection from "@/components/organisms/flightSearch/FlightSearch";
import HowItWorks from "@/components/organisms/howItWorks/HowItWorks";
import TestimonialsSection from "@/components/organisms/testimonials/TestimonialsSection";
import FAQSection from "@/components/organisms/faq/FAQSection";
import ContactSection from "@/components/organisms/contact/ContactSection";

import { siteConfig } from "@/config/site";

type HomeProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;

  const { whatsapp } = siteConfig.contact;

  return (
    <main className="flex min-h-screen flex-col bg-background font-sans">
      <HeroSection locale={locale} />

      <ServicesSection locale={locale} />

      <WhyChooseUsSection locale={locale} />

      <FlightSearchSection
        locale={locale}
        whatsappNumber={whatsapp}
      />

      <HowItWorks locale={locale} />

      <TestimonialsSection locale={locale} />

      <FAQSection locale={locale} />

      <ContactSection locale={locale} />
    </main>
  );
}
