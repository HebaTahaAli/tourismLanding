
"use client";

import Link from "next/link";
import {
  Plane,
  FileCheck2,
  Hotel,
  MapPinned,
  ShieldCheck,
  Headset,
  ArrowUpLeft,
} from "lucide-react";

type ServicesSectionProps = {
  locale?: string;
};

const services = [
  {
    id: "flights",
    icon: Plane,
    title: "حجوزات الطيران",
    description:
      "نساعدك في الوصول إلى وجهتك من خلال خيارات حجز طيران تناسب خطط سفرك.",
    titleEn: "Flight Booking",
    descriptionEn:
      "Find flight options that fit your destination and travel plans.",
  },
  {
    id: "visas",
    icon: FileCheck2,
    title: "خدمات التأشيرات",
    description:
      "دعم في إجراءات التأشيرات وتجهيز المستندات المطلوبة حسب وجهتك.",
    titleEn: "Visa Services",
    descriptionEn:
      "Get support with visa procedures and required travel documents.",
  },
  {
    id: "hotels",
    icon: Hotel,
    title: "حجز الفنادق",
    description:
      "اكتشف خيارات إقامة متنوعة تناسب احتياجاتك وميزانيتك.",
    titleEn: "Hotel Booking",
    descriptionEn:
      "Explore accommodation options that match your needs and budget.",
  },
  {
    id: "programs",
    icon: MapPinned,
    title: "برامج السفر",
    description:
      "خطط سفر منظمة تساعدك على ترتيب تفاصيل رحلتك بسهولة.",
    titleEn: "Travel Programs",
    descriptionEn:
      "Organized travel plans to help you arrange your trip with ease.",
  },
  {
    id: "insurance",
    icon: ShieldCheck,
    title: "تأمين السفر",
    description:
      "تعرّف على خيارات تأمين السفر المناسبة لاحتياجات رحلتك.",
    titleEn: "Travel Insurance",
    descriptionEn:
      "Explore travel insurance options suited to your journey.",
  },
  {
    id: "assistance",
    icon: Headset,
    title: "المساعدة والدعم",
    description:
      "فريقنا جاهز لمساعدتك في الاستفسارات وترتيبات السفر.",
    titleEn: "Travel Assistance",
    descriptionEn:
      "Get help with your questions and travel arrangements.",
  },
];

export default function ServicesSection({
  locale = "ar",
}: ServicesSectionProps) {
  const isArabic = locale !== "en";

  return (
    <section
      id="services"
      dir={isArabic ? "rtl" : "ltr"}
      className="mt-5 bg-background px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary">
            {isArabic ? "خدماتنا" : "Our Services"}
          </span>

          <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            {isArabic
              ? "كل خدمات السفر في مكان واحد"
              : "Everything You Need to Travel"}
          </h2>

          <p className="mt-4 text-base leading-8 text-muted-foreground sm:text-lg">
            {isArabic
              ? "نوفر لك مجموعة متكاملة من خدمات السفر لتسهيل التخطيط لرحلتك من البداية وحتى الوصول."
              : "Explore our travel services and make planning your next journey easier."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl sm:p-7"
              >
                <div className="mb-5 flex size-14 items-center justify-center rounded-xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <h3 className="text-xl font-bold text-foreground">
                  {isArabic ? service.title : service.titleEn}
                </h3>

                <p className="mt-3 min-h-14 text-sm leading-7 text-muted-foreground sm:text-base">
                  {isArabic
                    ? service.description
                    : service.descriptionEn}
                </p>

                <Link
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-primary transition-opacity hover:opacity-75"
                >
                  <span>
                    {isArabic ? "اعرف المزيد" : "Learn More"}
                  </span>

                  <ArrowUpLeft
                    size={18}
                    className={isArabic ? "" : "rotate-[-90deg]"}
                  />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
