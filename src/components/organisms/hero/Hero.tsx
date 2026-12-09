
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Globe2,
  Headset,
  Hotel,
  MessageCircle,
  Plane,
  ShieldCheck,
} from "lucide-react";

type HeroProps = {
  locale?: string;
};

export default function HeroSection({ locale = "ar" }: HeroProps) {
const normalizedLocale = String(locale).trim().toLowerCase();
const isArabic = normalizedLocale === "ar";

console.log({
  locale,
  normalizedLocale,
  isArabic,
});

  const content = {
    badge: isArabic ? "شريكك في خدمات السفر" : "Your Travel Services Partner",
    title: isArabic ? "رحلتك تبدأ من هنا،" : "Your Journey Starts Here,",
    titleAccent: isArabic
      ? "ونحن معك في كل خطوة"
      : "And We're With You Every Step",
    description: isArabic
      ? "اكتشف خدمات تذاكر الطيران والتأشيرات والفنادق ومختلف خدمات السفر حول العالم. تواصل معنا لمعرفة التفاصيل والحصول على المساعدة المناسبة لرحلتك."
      : "Explore flight tickets, visa assistance, hotels, and travel services around the world. Contact us for details and personalized support for your journey.",
    servicesButton: isArabic ? "اكتشف خدماتنا" : "Explore Our Services",
    contactButton: isArabic ? "تواصل معنا" : "Contact Us",
    features: [
      {
        icon: ShieldCheck,
        title: isArabic ? "خدمات موثوقة" : "Reliable Services",
        description: isArabic
          ? "مساعدتك في ترتيبات السفر"
          : "Support with your travel arrangements",
      },
      {
        icon: Globe2,
        title: isArabic ? "وجهات حول العالم" : "Worldwide Destinations",
        description: isArabic
          ? "خيارات سفر متنوعة"
          : "A variety of travel options",
      },
      {
        icon: Headset,
        title: isArabic ? "دعم ومتابعة" : "Ongoing Support",
        description: isArabic
          ? "معك للإجابة عن استفساراتك"
          : "Here to answer your questions",
      },
    ],
    cardEyebrow: isArabic ? "خطط لرحلتك القادمة" : "Plan Your Next Trip",
    cardTitle: isArabic ? "العالم أقرب إليك" : "The World Is Closer",
    cardDescription: isArabic
      ? "أخبرنا بوجهتك، وسنساعدك في التعرّف على الخدمات المناسبة لاحتياجات سفرك."
      : "Tell us your destination, and we'll help you explore services that suit your travel needs.",
    travelServices: [
      {
        icon: Plane,
        title: isArabic ? "تذاكر الطيران" : "Flight Tickets",
        description: isArabic
          ? "استفسر عن رحلتك ووجهتك القادمة"
          : "Ask about your next flight and destination",
      },
      {
        icon: BadgeCheck,
        title: isArabic ? "خدمات التأشيرات" : "Visa Services",
        description: isArabic
          ? "مساعدة في إجراءات ومتطلبات السفر"
          : "Assistance with visa procedures and requirements",
      },
      {
        icon: Hotel,
        title: isArabic ? "الفنادق والإقامة" : "Hotels & Accommodation",
        description: isArabic
          ? "خيارات إقامة تناسب احتياجاتك"
          : "Accommodation options for your needs",
      },
    ],
    contactNote: isArabic
      ? "تواصل مع فريقنا للاستفسار عن الأسعار والتفاصيل وخيارات السفر المتاحة."
      : "Contact our team to ask about prices, details, and available travel options.",
    contactCta: isArabic
      ? "استفسر عن خدمات السفر"
      : "Ask About Travel Services",
  };
console.log("Current locale:", locale);
console.log("Is Arabic:", isArabic);
  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative isolate mt-5 overflow-hidden bg-background"
    >
      {/* Background decoration */}
      <div className="absolute -left-32 -top-24 -z-10 size-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        {/* Hero content */}
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-sm font-medium text-foreground">
            <BadgeCheck size={18} className="text-accent" />
            <span>{content.badge}</span>
          </div>

          <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {content.title}
            <span className="mt-2 block text-accent">
              {content.titleAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            {content.description}
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#services"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {content.servicesButton}
              <ArrowLeft
                size={19}
                className={isArabic ? "" : "rotate-180"}
              />
            </Link>

            <Link
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              <MessageCircle size={19} />
              {content.contactButton}
            </Link>
          </div>

          {/* Trust features */}
          <div className="mt-10 grid grid-cols-1 gap-5 border-t border-border pt-7 sm:grid-cols-3">
            {content.features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="flex items-start gap-3"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon size={21} />
                  </span>

                  <div>
                    <h2 className="text-sm font-bold text-foreground">
                      {feature.title}
                    </h2>

                    <p className="mt-1 text-xs leading-6 text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Travel services visual */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -right-5 top-10 -z-10 size-32 rounded-full bg-accent/20 blur-2xl" />

          <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-xl">
            {/* Card header */}
            <div className="bg-primary p-6 text-primary-foreground sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm opacity-80">
                    {content.cardEyebrow}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold">
                    {content.cardTitle}
                  </h2>
                </div>

                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-foreground/10">
                  <Globe2 size={30} />
                </span>
              </div>

              <p className="mt-4 text-sm leading-7 opacity-85">
                {content.cardDescription}
              </p>
            </div>

            {/* Services list */}
            <div className="space-y-3 p-5 sm:p-6">
              {content.travelServices.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="flex items-center gap-4 rounded-2xl border border-border bg-background p-4 transition-colors hover:bg-secondary"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={24} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-foreground">
                        {service.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {service.description}
                      </p>
                    </div>

                    <ArrowLeft
                      size={18}
                      className={`shrink-0 text-muted-foreground ${
                        isArabic ? "" : "rotate-180"
                      }`}
                    />
                  </div>
                );
              })}

              {/* Contact note */}
              <div className="flex items-start gap-3 rounded-2xl bg-accent/10 p-4">
                <ShieldCheck
                  size={22}
                  className="mt-0.5 shrink-0 text-accent"
                />

                <p className="text-sm leading-7 text-foreground">
                  {content.contactNote}
                </p>
              </div>

              {/* Contact CTA */}
              <Link
                href="#contact"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                {content.contactCta}
                <ArrowLeft
                  size={18}
                  className={isArabic ? "" : "rotate-180"}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
