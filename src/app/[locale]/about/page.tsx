
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Target,
  HeartHandshake,
  ShieldCheck,
  Headset,
  Plane,
  CheckCircle2,
  Sparkles,
  Globe2,
  MessagesSquare,
} from "lucide-react";

type AboutPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === "ar";

  return {
    title: isArabic ? "من نحن | Travel Services" : "About Us | Travel Services",
    description: isArabic
      ? "تعرف على رؤيتنا ورسالتنا وكيف نساعدك في التخطيط لرحلتك واختيار خدمات السفر المناسبة."
      : "Learn about our vision, mission, and how we help you explore travel services for your next journey.",
  };
}

const content = {
  ar: {
    badge: "من نحن",
    heroTitle: "نساعدك تخطط لرحلتك",
    heroAccent: "بكل وضوح وثقة",
    heroDescription:
      "نؤمن أن التخطيط لرحلة جيدة يبدأ بمعلومات واضحة وخيارات مناسبة. لذلك نساعدك في استكشاف خدمات السفر التي تناسب احتياجاتك.",
    primaryCta: "اكتشف خدماتنا",
    secondaryCta: "تواصل معنا",

    introLabel: "قصتنا",
    introTitle: "شريكك في التخطيط لتجربة سفرك",
    introDescription:
      "نقدم منصة للتعريف بخدمات السفر ومساعدة العملاء في الوصول إلى الخيارات المناسبة لرحلاتهم. من تذاكر الطيران والتأشيرات إلى الفنادق وبرامج السفر، نعمل على توضيح التفاصيل وتسهيل التواصل بشأن احتياجاتك.",
    introSecond:
      "هدفنا أن تحصل على المعلومات التي تحتاجها، وتفهم الخطوات التالية، وتتواصل بسهولة للاستفسار عن الخدمات والترتيبات المتاحة.",

    valuesLabel: "ما الذي نؤمن به؟",
    valuesTitle: "قيم توجه كل خطوة",
    valuesDescription:
      "نعتمد على مبادئ بسيطة تساعدنا على تقديم تجربة تواصل واضحة ومفيدة.",

    values: [
      {
        icon: Target,
        title: "الوضوح",
        description:
          "نحرص على توضيح المعلومات والمتطلبات والخطوات قبل اتخاذ القرارات.",
      },
      {
        icon: HeartHandshake,
        title: "الاهتمام باحتياجاتك",
        description:
          "نستمع إلى استفساراتك ونساعدك في استكشاف الخيارات التي تناسب رحلتك.",
      },
      {
        icon: ShieldCheck,
        title: "المصداقية",
        description:
          "نسعى إلى تقديم معلومات واضحة دون وعود غير مؤكدة بشأن الحجوزات أو التأشيرات.",
      },
      {
        icon: MessagesSquare,
        title: "سهولة التواصل",
        description:
          "نجعل الوصول إلينا وطرح الأسئلة حول الخدمات خطوة بسيطة ومباشرة.",
      },
    ],

    missionLabel: "رسالتنا ورؤيتنا",
    missionTitle: "نجعل التخطيط للسفر أكثر سهولة",
    missionDescription:
      "نسعى إلى تسهيل رحلة العميل من أول استفسار حتى فهم الخيارات المناسبة وتجهيز متطلبات السفر.",
    missionPoints: [
      "تقديم معلومات منظمة عن خدمات السفر.",
      "تسهيل التواصل والاستفسار عن الخيارات المتاحة.",
      "مساعدة العملاء على فهم متطلبات رحلاتهم.",
    ],

    visionTitle: "رؤيتنا",
    visionDescription:
      "أن نكون نقطة بداية موثوقة لكل من يبحث عن خدمات سفر واضحة ومنظمة تناسب احتياجاته.",

    processLabel: "كيف نساعدك؟",
    processTitle: "خطوات بسيطة تبدأ باحتياجاتك",

    steps: [
      {
        title: "نستمع إليك",
        description:
          "تخبرنا بوجهتك ونوع الخدمة التي تبحث عنها وتفاصيل رحلتك.",
      },
      {
        title: "نوضح الخيارات",
        description:
          "نساعدك في التعرف على الخيارات والمتطلبات والخطوات المناسبة.",
      },
      {
        title: "تستعد لرحلتك",
        description:
          "تراجع التفاصيل مع فريقنا قبل تأكيد الحجوزات أو أي ترتيبات.",
      },
    ],

    servicesLabel: "خدماتنا",
    servicesTitle: "كل ما تحتاجه لرحلتك",
    servicesDescription:
      "يمكنك الاستفسار عن مجموعة من خدمات السفر من خلال التواصل مع فريقنا.",

    services: [
      { icon: Plane, title: "تذاكر الطيران" },
      { icon: Globe2, title: "التأشيرات" },
      { icon: Compass, title: "الفنادق" },
      { icon: Plane, title: "برامج السفر" },
      { icon: ShieldCheck, title: "تأمين السفر" },
      { icon: Headset, title: "المساعدة قبل السفر" },
    ],

    servicesCta: "عرض جميع الخدمات",

    finalTitle: "رحلتك القادمة تبدأ من هنا",
    finalDescription:
      "تواصل معنا، وشاركنا احتياجاتك لنساعدك في معرفة الخيارات والخطوات التالية.",
    finalCta: "تواصل معنا الآن",
  },

  en: {
    badge: "About Us",
    heroTitle: "Helping you plan your journey",
    heroAccent: "with clarity and confidence",
    heroDescription:
      "We believe a good travel plan starts with clear information and suitable options. We help you explore travel services that match your needs.",
    primaryCta: "Explore Our Services",
    secondaryCta: "Contact Us",

    introLabel: "Our Story",
    introTitle: "Your partner in travel planning",
    introDescription:
      "We provide a place to explore travel services and help customers discover options for their trips. From flights and visas to hotels and travel programs, we aim to make the details easier to understand.",
    introSecond:
      "Our goal is to help you access useful information, understand the next steps, and contact our team to ask about available services and arrangements.",

    valuesLabel: "What We Believe In",
    valuesTitle: "Values behind every step",
    valuesDescription:
      "We follow simple principles to make every interaction clear and helpful.",

    values: [
      {
        icon: Target,
        title: "Clarity",
        description:
          "We aim to explain information, requirements, and next steps before decisions are made.",
      },
      {
        icon: HeartHandshake,
        title: "Your Needs Matter",
        description:
          "We listen to your questions and help you explore options for your journey.",
      },
      {
        icon: ShieldCheck,
        title: "Transparency",
        description:
          "We provide clear information without making unverified promises about bookings or visas.",
      },
      {
        icon: MessagesSquare,
        title: "Easy Communication",
        description:
          "We make it simple to reach us and ask questions about our services.",
      },
    ],

    missionLabel: "Our Mission & Vision",
    missionTitle: "Making travel planning easier",
    missionDescription:
      "We aim to simplify the process from your first inquiry to understanding suitable options and preparing your travel requirements.",
    missionPoints: [
      "Provide organized information about travel services.",
      "Make it easier to ask about available options.",
      "Help customers understand their travel requirements.",
    ],

    visionTitle: "Our Vision",
    visionDescription:
      "To be a trusted starting point for people looking for clear and organized travel services that meet their needs.",

    processLabel: "How We Help",
    processTitle: "Simple steps built around your needs",

    steps: [
      {
        title: "We Listen",
        description:
          "Tell us your destination, the service you need, and your travel details.",
      },
      {
        title: "We Explore Options",
        description:
          "We help you understand suitable options, requirements, and next steps.",
      },
      {
        title: "You Prepare",
        description:
          "Review the details with our team before confirming bookings or arrangements.",
      },
    ],

    servicesLabel: "Our Services",
    servicesTitle: "Everything you need for your journey",
    servicesDescription:
      "Ask our team about a range of travel services and available options.",

    services: [
      { icon: Plane, title: "Flight Reservations" },
      { icon: Globe2, title: "Visa Services" },
      { icon: Compass, title: "Hotel Reservations" },
      { icon: Plane, title: "Travel Programs" },
      { icon: ShieldCheck, title: "Travel Insurance" },
      { icon: Headset, title: "Pre-travel Assistance" },
    ],

    servicesCta: "View All Services",

    finalTitle: "Your next journey starts here",
    finalDescription:
      "Tell us what you need and let us help you understand the available options and next steps.",
    finalCta: "Contact Us Today",
  },
};

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  const isArabic = locale === "ar";
  const t = isArabic ? content.ar : content.en;
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={isArabic ? "ar" : "en"}
      className="min-h-screen bg-background text-foreground"
    >
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary text-white">
        <div className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-28 -right-16 -z-10 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:px-12 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm">
              <Sparkles size={16} />
              {t.badge}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {t.heroTitle}
              <span className="mt-2 block text-white/75">
                {t.heroAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              {t.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/services`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary transition hover:bg-white/90"
              >
                {t.primaryCta}
                <Arrow size={18} />
              </Link>

              <Link
                href={`/${locale}/contact`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                {t.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-[2rem] border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-primary">
                <Compass size={32} />
              </div>

              <h2 className="mt-7 text-2xl font-bold sm:text-3xl">
                {t.missionTitle}
              </h2>

              <p className="mt-4 leading-8 text-white/80">
                {t.missionDescription}
              </p>

              <div className="mt-7 space-y-4">
                {t.missionPoints.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 shrink-0" size={19} />
                    <span className="text-sm leading-7 text-white/90">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="absolute -inset-3 -z-10 rounded-3xl bg-secondary" />

            <div className="flex min-h-80 flex-col justify-between rounded-3xl bg-primary p-7 text-white sm:min-h-96 sm:p-10">
              <Globe2 size={42} strokeWidth={1.5} />

              <div>
                <span className="text-sm text-white/70">
                  {t.introLabel}
                </span>

                <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                  {t.introTitle}
                </h2>
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-white/20 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <Plane size={23} />
                </span>

                <span className="text-sm font-medium">
                  {isArabic
                    ? "خطط لرحلتك بخطوات واضحة"
                    : "Plan your journey, one step at a time"}
                </span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-sm font-bold text-primary">
              {t.introLabel}
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              {t.introTitle}
            </h2>

            <p className="mt-6 leading-8 text-muted-foreground">
              {t.introDescription}
            </p>

            <p className="mt-4 leading-8 text-muted-foreground">
              {t.introSecond}
            </p>

            <Link
              href={`/${locale}/services`}
              className="mt-7 inline-flex items-center gap-2 font-bold text-primary transition hover:gap-3"
            >
              {t.primaryCta}
              <Arrow size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary/50 px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold text-primary">
              {t.valuesLabel}
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {t.valuesTitle}
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              {t.valuesDescription}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <Icon size={26} strokeWidth={1.8} />
                  </span>

                  <h3 className="mt-6 text-xl font-bold">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-border bg-surface p-7 sm:p-10">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
              <Target size={27} />
            </span>

            <h2 className="mt-6 text-2xl font-bold">
              {t.missionLabel}
            </h2>

            <h3 className="mt-3 text-xl font-semibold">
              {t.missionTitle}
            </h3>

            <p className="mt-4 leading-8 text-muted-foreground">
              {t.missionDescription}
            </p>

            <ul className="mt-5 space-y-3">
              {t.missionPoints.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-1 shrink-0 text-primary"
                    size={18}
                  />

                  <span className="text-sm leading-7">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl bg-primary p-7 text-white sm:p-10">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Compass size={27} />
            </span>

            <h2 className="mt-6 text-2xl font-bold">
              {t.visionTitle}
            </h2>

            <p className="mt-4 leading-8 text-white/80">
              {t.visionDescription}
            </p>

            <div className="mt-8 flex items-start gap-3 border-t border-white/20 pt-6">
              <Sparkles size={21} className="mt-1 shrink-0" />

              <p className="text-sm leading-7 text-white/85">
                {isArabic
                  ? "نضع احتياجات العميل ووضوح المعلومات في مقدمة أولوياتنا."
                  : "We put customer needs and clear information at the center of our approach."}
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Process */}
      <section className="bg-secondary/50 px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold text-primary">
              {t.processLabel}
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {t.processTitle}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {t.steps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {`0${index + 1}`}
                </span>

                <h3 className="mt-6 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold text-primary">
              {t.servicesLabel}
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {t.servicesTitle}
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              {t.servicesDescription}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon size={23} />
                  </span>

                  <span className="font-semibold">
                    {service.title}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-9 text-center">
            <Link
              href={`/${locale}/services`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              {t.servicesCta}
              <Arrow size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-primary px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Headset size={28} />
          </span>

          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
            {t.finalTitle}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/80">
            {t.finalDescription}
          </p>

          <Link
            href={`/${locale}/contact`}
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-primary transition hover:bg-white/90"
          >
            {t.finalCta}
            <Arrow size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
