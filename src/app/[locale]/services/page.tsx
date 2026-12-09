
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  CheckCircle2,
  Plane,
  Stamp,
  Hotel,
  MapPinned,
  ShieldCheck,
  Headset,
  Sparkles,
} from "lucide-react";

import { siteConfig } from "@/config/site";

type ServicesPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({
  params,
}: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === "ar";

  return {
    title: isArabic
      ? "خدماتنا | Travel Services"
      : "Our Services | Travel Services",
    description: isArabic
      ? "اكتشف خدمات الطيران والتأشيرات والفنادق وبرامج السفر وتأمين السفر والمساعدة."
      : "Explore our flight, visa, hotel, travel program, insurance, and assistance services.",
  };
}

const services = [
  {
    id: "flights",
    icon: Plane,
    number: "01",
    titleAr: "حجوزات الطيران",
    titleEn: "Flight Reservations",
    descriptionAr:
      "نساعدك في العثور على رحلات الطيران المناسبة لوجهتك وموعد سفرك وميزانيتك.",
    descriptionEn:
      "We help you find suitable flights based on your destination, travel dates, and budget.",
    featuresAr: [
      "مقارنة خيارات الرحلات",
      "رحلات ذهاب وعودة",
      "مساعدة قبل السفر",
    ],
    featuresEn: [
      "Compare flight options",
      "One-way and round trips",
      "Pre-travel assistance",
    ],
  },
  {
    id: "visas",
    icon: Stamp,
    number: "02",
    titleAr: "خدمات التأشيرات",
    titleEn: "Visa Services",
    descriptionAr:
      "نساعدك في التعرف على متطلبات التأشيرة وتجهيز المستندات المطلوبة وفقًا لوجهتك.",
    descriptionEn:
      "Get guidance on visa requirements and the documents needed for your destination.",
    featuresAr: [
      "التعرف على المتطلبات",
      "مراجعة المستندات",
      "متابعة خطوات التقديم",
    ],
    featuresEn: [
      "Understand requirements",
      "Document checklist",
      "Application guidance",
    ],
  },
  {
    id: "hotels",
    icon: Hotel,
    number: "03",
    titleAr: "حجوزات الفنادق",
    titleEn: "Hotel Reservations",
    descriptionAr:
      "نساعدك في اختيار أماكن إقامة تناسب احتياجاتك وميزانيتك ومكان وجهتك.",
    descriptionEn:
      "Find accommodation options that suit your needs, budget, and destination.",
    featuresAr: [
      "خيارات إقامة متنوعة",
      "مواقع مناسبة",
      "مساعدة في الاختيار",
    ],
    featuresEn: [
      "Different accommodation options",
      "Convenient locations",
      "Selection assistance",
    ],
  },
  {
    id: "programs",
    icon: MapPinned,
    number: "04",
    titleAr: "برامج السفر",
    titleEn: "Travel Programs",
    descriptionAr:
      "خطط لرحلتك بسهولة من خلال برامج سفر يمكن تنسيقها حسب وجهتك ومدة إقامتك.",
    descriptionEn:
      "Plan your trip with travel programs tailored to your destination and length of stay.",
    featuresAr: [
      "تنسيق برنامج الرحلة",
      "اقتراح الوجهات",
      "تنظيم تفاصيل السفر",
    ],
    featuresEn: [
      "Trip planning",
      "Destination suggestions",
      "Travel arrangements",
    ],
  },
  {
    id: "insurance",
    icon: ShieldCheck,
    number: "05",
    titleAr: "تأمين السفر",
    titleEn: "Travel Insurance",
    descriptionAr:
      "نساعدك في التعرف على خيارات تأمين السفر المناسبة لرحلتك ومتطلبات وجهتك.",
    descriptionEn:
      "Explore travel insurance options that suit your trip and destination requirements.",
    featuresAr: [
      "التعرف على التغطيات",
      "مراجعة المتطلبات",
      "المساعدة في الاختيار",
    ],
    featuresEn: [
      "Understand coverage",
      "Review requirements",
      "Selection assistance",
    ],
  },
  {
    id: "assistance",
    icon: Headset,
    number: "06",
    titleAr: "المساعدة قبل السفر",
    titleEn: "Travel Assistance",
    descriptionAr:
      "نجيب عن استفساراتك ونساعدك في ترتيب تفاصيل رحلتك قبل موعد المغادرة.",
    descriptionEn:
      "Get answers to your questions and help arranging your trip before departure.",
    featuresAr: [
      "الإجابة عن الاستفسارات",
      "توضيح الإجراءات",
      "المساعدة في تجهيز الرحلة",
    ],
    featuresEn: [
      "Answer your questions",
      "Clarify travel procedures",
      "Pre-departure guidance",
    ],
  },
];

const content = {
  ar: {
    badge: "خدماتنا",
    title: "كل ما تحتاجه لرحلتك",
    titleAccent: "في مكان واحد",
    description:
      "من اختيار رحلة الطيران إلى تجهيز تفاصيل سفرك، نساعدك في الوصول إلى الخيارات المناسبة لاحتياجاتك.",
    primaryCta: "تواصل معنا الآن",
    secondaryCta: "اكتشف خدماتنا",
    servicesLabel: "ماذا نقدم لك؟",
    servicesTitle: "خدمات سفر مصممة لتناسبك",
    servicesDescription:
      "اختر الخدمة التي تحتاجها، وسيكون فريقنا جاهزًا لمساعدتك في معرفة الخيارات والخطوات التالية.",
    featureLabel: "ما الذي يميز خدماتنا؟",
    featureTitle: "رحلتك تبدأ بخطوة واضحة",
    featureDescription:
      "نهتم بتوضيح الخيارات والإجراءات حتى تتمكن من التخطيط لرحلتك بثقة.",
    benefits: [
      {
        title: "خيارات تناسب احتياجاتك",
        description:
          "نساعدك في استكشاف الخيارات المناسبة لوجهتك وميزانيتك.",
      },
      {
        title: "تواصل مباشر",
        description:
          "يمكنك الاستفسار عن الخدمات والتفاصيل من خلال فريقنا.",
      },
      {
        title: "خطوات واضحة",
        description:
          "نوضح لك المعلومات والمتطلبات اللازمة قبل اتخاذ القرار.",
      },
    ],
    stepsLabel: "كيف نعمل؟",
    stepsTitle: "من الاستفسار إلى تجهيز رحلتك",
    steps: [
      {
        title: "أخبرنا باحتياجاتك",
        description:
          "حدد الخدمة والوجهة والتفاصيل التي تحتاج إلى المساعدة فيها.",
      },
      {
        title: "استكشف الخيارات",
        description:
          "نتواصل معك لمناقشة الخيارات المتاحة والخطوات المناسبة.",
      },
      {
        title: "استعد لرحلتك",
        description:
          "راجع التفاصيل والمتطلبات قبل تأكيد أي حجز أو إجراء.",
      },
    ],
    faqLabel: "الأسئلة الشائعة",
    faqTitle: "هل لديك استفسار؟",
    faqs: [
      {
        question: "كيف يمكنني طلب إحدى الخدمات؟",
        answer:
          "يمكنك التواصل معنا عبر WhatsApp وتوضيح الخدمة والوجهة والتفاصيل المطلوبة، وسنساعدك في معرفة الخطوات التالية.",
      },
      {
        question: "هل يمكنني الاستفسار عن أكثر من خدمة؟",
        answer:
          "نعم، يمكنك الاستفسار عن الطيران والتأشيرات والفنادق وباقي الخدمات في الوقت نفسه.",
      },
      {
        question: "هل يتم الحجز مباشرة من خلال الموقع؟",
        answer:
          "لا، هذا القالب مخصص لعرض الخدمات واستقبال الاستفسارات. يتم التواصل مع الشركة لمناقشة الخيارات وتأكيد الترتيبات.",
      },
    ],
    finalTitle: "جاهز تبدأ تخطط لرحلتك؟",
    finalDescription:
      "تواصل معنا وأخبرنا بما تحتاجه، وسنساعدك في استكشاف الخيارات المناسبة.",
    finalCta: "تحدث معنا عبر WhatsApp",
    learnMore: "استفسر عن الخدمة",
  },

  en: {
    badge: "Our Services",
    title: "Everything you need",
    titleAccent: "for your journey",
    description:
      "From finding flight options to preparing your travel details, we help you explore services that fit your needs.",
    primaryCta: "Contact Us",
    secondaryCta: "Explore Services",
    servicesLabel: "What We Offer",
    servicesTitle: "Travel services tailored to you",
    servicesDescription:
      "Choose the service you need and our team will help you understand the available options and next steps.",
    featureLabel: "Why Our Services?",
    featureTitle: "Your journey starts with clarity",
    featureDescription:
      "We help explain your options and travel requirements so you can plan with confidence.",
    benefits: [
      {
        title: "Options for your needs",
        description:
          "Explore options that suit your destination and budget.",
      },
      {
        title: "Direct communication",
        description:
          "Ask our team about services, details, and requirements.",
      },
      {
        title: "Clear next steps",
        description:
          "Understand the information you need before making a decision.",
      },
    ],
    stepsLabel: "How It Works",
    stepsTitle: "From inquiry to travel preparation",
    steps: [
      {
        title: "Tell us what you need",
        description:
          "Share your service, destination, and travel requirements.",
      },
      {
        title: "Explore your options",
        description:
          "Discuss available options and suitable next steps with our team.",
      },
      {
        title: "Prepare for your trip",
        description:
          "Review the details and requirements before confirming arrangements.",
      },
    ],
    faqLabel: "FAQs",
    faqTitle: "Have a question?",
    faqs: [
      {
        question: "How can I request a service?",
        answer:
          "Contact us on WhatsApp, share the service and destination you need, and our team will explain the next steps.",
      },
      {
        question: "Can I ask about multiple services?",
        answer:
          "Yes. You can inquire about flights, visas, hotels, and other services at the same time.",
      },
      {
        question: "Can I book directly through the website?",
        answer:
          "No. This template presents services and collects inquiries. Contact the company to discuss options and confirm arrangements.",
      },
    ],
    finalTitle: "Ready to plan your next journey?",
    finalDescription:
      "Tell us what you need and let us help you explore suitable travel options.",
    finalCta: "Chat with us on WhatsApp",
    learnMore: "Ask about this service",
  },
};

export default async function ServicesPage({
  params,
}: ServicesPageProps) {
  const { locale } = await params;

  const isArabic = locale === "ar";
  const t = isArabic ? content.ar : content.en;

  const DirectionArrow = isArabic ? ArrowLeft : ArrowRight;

  const whatsappNumber = siteConfig.contact.whatsapp.replace(/\D/g, "");

  const whatsappMessage = isArabic
    ? "مرحباً، أريد الاستفسار عن خدماتكم."
    : "Hello, I would like to inquire about your services.";

  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`
    : null;

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={isArabic ? "ar" : "en"}
      className="min-h-screen bg-background text-foreground"
    >
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-16 -z-10 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:px-12 lg:py-28">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm">
              <Sparkles size={16} />
              {t.badge}
            </span>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {t.title}
              <span className="mt-2 block text-white/75">
                {t.titleAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              {t.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary transition hover:bg-white/90"
              >
                {t.primaryCta}
                <DirectionArrow size={18} />
              </Link>

              <a
                href="#services"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                {t.secondaryCta}
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/85">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} />
                {isArabic ? "خدمات سفر متنوعة" : "Multiple travel services"}
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} />
                {isArabic ? "تواصل مباشر" : "Direct communication"}
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-5 rounded-[2rem] bg-white/10 blur-2xl" />

            <div className="relative rounded-[2rem] border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-sm sm:p-6">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <a
                      key={service.id}
                      href={`#${service.id}`}
                      className="group rounded-2xl border border-white/15 bg-white/10 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/20 sm:p-5"
                    >
                      <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary">
                        <Icon size={22} />
                      </span>

                      <span className="block text-sm font-semibold sm:text-base">
                        {isArabic ? service.titleAr : service.titleEn}
                      </span>

                      <span className="mt-2 flex items-center gap-1 text-xs text-white/65">
                        {isArabic ? "اكتشف الخدمة" : "Explore service"}

                        <ArrowUpLeft
                          size={14}
                          className={isArabic ? "" : "rotate-180"}
                        />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
            <span className="text-sm font-bold text-primary">
              {t.servicesLabel}
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              {t.servicesTitle}
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              {t.servicesDescription}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              const features = isArabic
                ? service.featuresAr
                : service.featuresEn;

              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="group flex h-full scroll-mt-28 flex-col rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary transition group-hover:bg-primary group-hover:text-white">
                      <Icon size={26} strokeWidth={1.8} />
                    </span>

                    <span className="text-sm font-semibold text-muted-foreground/60">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {isArabic ? service.titleAr : service.titleEn}
                  </h3>

                  <p className="mt-3 leading-7 text-muted-foreground">
                    {isArabic
                      ? service.descriptionAr
                      : service.descriptionEn}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm leading-6"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-1 shrink-0 text-primary"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/${locale}/contact`}
                    className="mt-7 inline-flex items-center gap-2 border-t border-border pt-5 text-sm font-bold text-primary transition hover:gap-3"
                  >
                    {t.learnMore}
                    <DirectionArrow size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary/60 px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="text-sm font-bold text-primary">
              {t.featureLabel}
            </span>

            <h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
              {t.featureTitle}
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-muted-foreground">
              {t.featureDescription}
            </p>

            <Link
              href={`/${locale}/contact`}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              {t.primaryCta}
              <DirectionArrow size={18} />
            </Link>
          </div>

          <div className="grid gap-4">
            {t.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="flex gap-4 rounded-2xl border border-border bg-surface p-5 sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <CheckCircle2 size={22} />
                </span>

                <div>
                  <h3 className="font-bold">{benefit.title}</h3>

                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold text-primary">
              {t.stepsLabel}
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {t.stepsTitle}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {t.steps.map((step, index) => (
              <article
                key={step.title}
                className="relative rounded-2xl border border-border bg-surface p-6 sm:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {`0${index + 1}`}
                </span>

                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary/50 px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <span className="text-sm font-bold text-primary">
              {t.faqLabel}
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {t.faqTitle}
            </h2>
          </div>

          <div className="space-y-4">
            {t.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-border bg-surface p-5 open:border-primary/30 sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                  <span>{faq.question}</span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-8 text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section
        id="contact"
        className="scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Plane size={28} />
          </span>

          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
            {t.finalTitle}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/80">
            {t.finalDescription}
          </p>

          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-primary transition hover:bg-white/90"
            >
              {t.finalCta}
              <DirectionArrow size={18} />
            </a>
          ) : (
            <Link
              href={`/${locale}/contact`}
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-primary transition hover:bg-white/90"
            >
              {t.primaryCta}
              <DirectionArrow size={18} />
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
