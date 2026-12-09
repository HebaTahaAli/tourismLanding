
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  MapPin,
  Headset,
  Plane,
  CircleHelp,
  CheckCircle2,
} from "lucide-react";

import ContactForm from "./ContactForm";
import { siteConfig } from "@/config/site";

type ContactPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === "ar";

  return {
    title: isArabic
      ? `تواصل معنا | ${siteConfig.name}`
      : `Contact Us | ${siteConfig.name}`,
    description: isArabic
      ? "تواصل معنا للاستفسار عن تذاكر الطيران والتأشيرات والفنادق وخدمات السفر."
      : "Contact us for inquiries about flights, visas, hotels, and travel services.",
  };
}

const content = {
  ar: {
    badge: "تواصل معنا",
    title: "خلينا نساعدك",
    titleAccent: "تخطط لرحلتك القادمة",
    description:
      "عندك سؤال عن إحدى خدماتنا؟ ابعتلنا استفسارك، وفريقنا هيساعدك في معرفة التفاصيل والخطوات التالية.",
    whatsapp: "تواصل عبر WhatsApp",

    formTitle: "ابعتلنا استفسارك",
    formDescription:
      "املأ البيانات التالية، واختار الخدمة اللي محتاج تستفسر عنها.",

    infoLabel: "معلومات التواصل",
    infoTitle: "يسعدنا التواصل معك",
    infoDescription:
      "اختار وسيلة التواصل المناسبة لك، وشاركنا تفاصيل الخدمة اللي بتدور عليها.",

    phoneTitle: "اتصل بنا",
    phoneDescription: "للاستفسار عن الخدمات المتاحة",

    emailTitle: "راسلنا",
    emailDescription: "لإرسال الاستفسارات والتفاصيل",

    whatsappTitle: "واتساب",
    whatsappDescription: "تواصل معنا مباشرة عبر واتساب",

    locationTitle: "موقعنا",
    locationFallback: "يمكنك التواصل معنا لمعرفة موقع الشركة.",

    hoursTitle: "مواعيد العمل",
    hoursDescription:
      "تواصل معنا لمعرفة مواعيد العمل وأوقات استقبال الاستفسارات.",

    exploreQuestion: "مش متأكد من الخدمة المناسبة؟",
    exploreServices: "استكشف خدماتنا",

    stepsTitle: "ماذا يحدث بعد التواصل؟",
    steps: [
      {
        title: "نستقبل استفسارك",
        description:
          "شاركنا الخدمة والوجهة والتفاصيل اللي محتاج مساعدة فيها.",
      },
      {
        title: "نراجع التفاصيل",
        description:
          "نناقش معك المعلومات المطلوبة والخيارات المتاحة.",
      },
      {
        title: "نوضح الخطوات التالية",
        description:
          "نساعدك في معرفة الإجراءات اللازمة قبل تأكيد أي ترتيبات.",
      },
    ],

    faqLabel: "الأسئلة الشائعة",
    faqTitle: "قبل ما تتواصل معنا",

    faqs: [
      {
        question: "هل يمكنني الاستفسار عن أكثر من خدمة؟",
        answer:
          "نعم، يمكنك ذكر جميع الخدمات التي تحتاج إليها في رسالتك.",
      },
      {
        question: "هل إرسال الاستفسار يؤكد الحجز؟",
        answer:
          "لا، إرسال الاستفسار لا يُعد تأكيدًا لأي حجز. يتم توضيح الخيارات والتفاصيل قبل تأكيد الترتيبات.",
      },
      {
        question: "ما المعلومات التي أرسلها عن رحلتي؟",
        answer:
          "يمكنك ذكر الوجهة وتواريخ السفر التقريبية وعدد المسافرين والخدمة المطلوبة. لا ترسل بيانات جواز السفر أو بيانات الدفع في رسالة الاستفسار.",
      },
    ],

    finalTitle: "لسه عندك سؤال؟",
    finalDescription:
      "ابدأ محادثة معنا، وشاركنا تفاصيل احتياجاتك.",
    finalCta: "ابدأ محادثة",
  },

  en: {
    badge: "Contact Us",
    title: "Let us help you",
    titleAccent: "plan your next journey",
    description:
      "Have a question about our services? Send us your inquiry and our team will help you understand the details and next steps.",
    whatsapp: "Contact us on WhatsApp",

    formTitle: "Send us an inquiry",
    formDescription:
      "Fill in the details below and select the service you want to ask about.",

    infoLabel: "Contact Information",
    infoTitle: "We would love to hear from you",
    infoDescription:
      "Choose your preferred contact method and tell us about the service you need.",

    phoneTitle: "Call Us",
    phoneDescription: "Ask about our available services",

    emailTitle: "Email Us",
    emailDescription: "Send your questions and details",

    whatsappTitle: "WhatsApp",
    whatsappDescription: "Contact us directly through WhatsApp",

    locationTitle: "Our Location",
    locationFallback: "Contact us to learn more about our location.",

    hoursTitle: "Working Hours",
    hoursDescription:
      "Contact us to ask about our working hours and availability.",

    exploreQuestion: "Not sure which service you need?",
    exploreServices: "Explore our services",

    stepsTitle: "What happens next?",
    steps: [
      {
        title: "We receive your inquiry",
        description:
          "Tell us about the service, destination, and details you need help with.",
      },
      {
        title: "We review the details",
        description:
          "We discuss the required information and available options with you.",
      },
      {
        title: "We explain the next steps",
        description:
          "We help you understand the process before any arrangements are confirmed.",
      },
    ],

    faqLabel: "FAQs",
    faqTitle: "Before you contact us",

    faqs: [
      {
        question: "Can I ask about multiple services?",
        answer:
          "Yes. You can include all the services you need in your message.",
      },
      {
        question: "Does sending an inquiry confirm a booking?",
        answer:
          "No. Sending an inquiry does not confirm a booking. Options and details are discussed before arrangements are confirmed.",
      },
      {
        question: "What travel details should I include?",
        answer:
          "You can include your destination, approximate travel dates, number of travelers, and requested service. Do not send passport or payment details in your inquiry.",
      },
    ],

    finalTitle: "Still have a question?",
    finalDescription:
      "Start a conversation and tell us what you need.",
    finalCta: "Start a Conversation",
  },
};

export default async function ContactPage({
  params,
}: ContactPageProps) {
  const { locale } = await params;

  const isArabic = locale === "ar";
  const t = isArabic ? content.ar : content.en;
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  // Company contact information
  const { phone, whatsapp, email, address } = siteConfig.contact;

  // Normalize WhatsApp number for wa.me links
  const cleanWhatsAppNumber = whatsapp.replace(/\D/g, "");

  const whatsappUrl = cleanWhatsAppNumber
    ? `https://wa.me/${cleanWhatsAppNumber}`
    : null;

  const hasPhone = Boolean(phone.trim());
  const hasEmail = Boolean(email.trim());
  const hasAddress = Boolean(address.trim());

  const phoneUrl = hasPhone
    ? `tel:${phone.replace(/[^\d+]/g, "")}`
    : null;

  const emailUrl = hasEmail
    ? `mailto:${email.trim()}`
    : null;

  const contactMethods = [
    {
      title: t.phoneTitle,
      description: t.phoneDescription,
      value: phone,
      href: phoneUrl,
      icon: Phone,
      visible: hasPhone,
    },
    {
      title: t.emailTitle,
      description: t.emailDescription,
      value: email,
      href: emailUrl,
      icon: Mail,
      visible: hasEmail,
    },
    {
      title: t.whatsappTitle,
      description: t.whatsappDescription,
      value: whatsapp,
      href: whatsappUrl,
      icon: MessageCircle,
      visible: Boolean(whatsappUrl),
    },
  ];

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

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:px-12 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm">
              <MessageCircle size={17} />
              {t.badge}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {t.title}

              <span className="mt-2 block text-white/75">
                {t.titleAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl leading-8 text-white/80 sm:text-lg">
              {t.description}
            </p>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary transition hover:bg-white/90"
              >
                <MessageCircle size={19} />
                {t.whatsapp}
                <Arrow size={18} />
              </a>
            )}
          </div>

          {/* Contact Information Card */}
          <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm sm:p-8">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-primary">
              <Headset size={28} />
            </span>

            <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
              {t.infoTitle}
            </h2>

            <p className="mt-3 leading-8 text-white/80">
              {t.infoDescription}
            </p>

            <div className="mt-7 space-y-5">
              {contactMethods
                .filter((method) => method.visible)
                .map((method) => {
                  const Icon = method.icon;

                  return (
                    <a
                      key={method.title}
                      href={method.href!}
                      target={
                        method.icon === MessageCircle
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        method.icon === MessageCircle
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="flex items-start gap-4 transition hover:opacity-80"
                    >
                      <Icon size={21} className="mt-1 shrink-0" />

                      <span className="min-w-0">
                        <span className="block font-semibold">
                          {method.title}
                        </span>

                        <span className="mt-1 block text-sm text-white/75">
                          {method.description}
                        </span>

                        <span
                          dir="auto"
                          className="mt-1 block break-all text-sm text-white/90"
                        >
                          {method.value}
                        </span>
                      </span>
                    </a>
                  );
                })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form and Information */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          {/* Contact Form */}
          <div className="rounded-3xl border border-border bg-surface p-5 sm:p-8 lg:p-10">
            <span className="text-sm font-bold text-primary">
              {t.badge}
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {t.formTitle}
            </h2>

            <p className="mt-3 leading-8 text-muted-foreground">
              {t.formDescription}
            </p>

            <div className="mt-8">
              <ContactForm
                locale={locale}
                whatsappNumber={whatsapp}
              />
            </div>
          </div>

          {/* Additional Information */}
          <aside className="space-y-5">
            <div>
              <span className="text-sm font-bold text-primary">
                {t.infoLabel}
              </span>

              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                {t.infoTitle}
              </h2>

              <p className="mt-3 leading-8 text-muted-foreground">
                {t.infoDescription}
              </p>
            </div>

            {/* Location */}
            <div className="rounded-2xl border border-border bg-surface p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <MapPin size={22} />
              </span>

              <h3 className="mt-4 font-bold">
                {t.locationTitle}
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {hasAddress ? address : t.locationFallback}
              </p>
            </div>

            {/* Working Hours */}
            <div className="rounded-2xl border border-border bg-surface p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <Clock size={22} />
              </span>

              <h3 className="mt-4 font-bold">
                {t.hoursTitle}
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {t.hoursDescription}
              </p>
            </div>

            {/* Services Link */}
            <div className="rounded-2xl bg-secondary/60 p-5">
              <div className="flex items-center gap-3">
                <CircleHelp
                  size={22}
                  className="shrink-0 text-primary"
                />

                <p className="font-semibold">
                  {t.exploreQuestion}
                </p>
              </div>

              <Link
                href={`/${locale}/services`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:gap-3"
              >
                {t.exploreServices}
                <Arrow size={17} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-secondary/50 px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-3xl font-bold sm:text-4xl">
            {t.stepsTitle}
          </h2>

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

      {/* FAQ */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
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

      {/* Final CTA */}
      {whatsappUrl && (
        <section className="px-5 pb-20 sm:px-8 lg:px-12 lg:pb-24">
          <div className="mx-auto max-w-7xl rounded-3xl bg-primary px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Plane size={28} />
            </span>

            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold sm:text-4xl">
              {t.finalTitle}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/80">
              {t.finalDescription}
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-primary transition hover:bg-white/90"
            >
              <MessageCircle size={19} />
              {t.finalCta}
              <Arrow size={18} />
            </a>
          </div>
        </section>
      )}
    </main>
  );
}
