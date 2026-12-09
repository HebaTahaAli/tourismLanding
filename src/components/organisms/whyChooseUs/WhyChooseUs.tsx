
import {
  ShieldCheck,
  Headset,
  BadgeCheck,
  Wallet,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "ثقة وشفافية",
    description:
      "نوضح لك تفاصيل الخدمات والإجراءات لمساعدتك على اتخاذ قرار مناسب.",
  },
  {
    id: 2,
    icon: Headset,
    title: "دعم مستمر",
    description:
      "نساعدك في استفساراتك ونرشدك خلال خطوات تجهيز رحلتك.",
  },
  {
    id: 3,
    icon: BadgeCheck,
    title: "خدمات متكاملة",
    description:
      "من تذاكر الطيران والتأشيرات إلى الفنادق وتأمين السفر، كل احتياجاتك في مكان واحد.",
  },
  {
    id: 4,
    icon: Wallet,
    title: "خيارات تناسبك",
    description:
      "نساعدك في استكشاف الخيارات المتاحة بما يتناسب مع احتياجاتك وميزانيتك.",
  },
];

type WhyChooseUsSectionProps = {
  locale?: string;
};

export default function WhyChooseUsSection({
  locale = "ar",
}: WhyChooseUsSectionProps) {
  const isArabic = locale !== "en";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-surface px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Section Content */}
          <div>
            <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary">
              {isArabic ? "لماذا نحن؟" : "Why Choose Us?"}
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              {isArabic
                ? "رحلتك تبدأ مع شريك سفر يهتم بتفاصيلك"
                : "Your Journey Starts with the Right Travel Partner"}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">
              {isArabic
                ? "نعمل على تسهيل ترتيبات السفر من خلال خدمات متنوعة، ومعلومات واضحة، ومساعدة تناسب احتياجات كل مسافر."
                : "We simplify travel arrangements with helpful services, clear information, and support tailored to every traveler."}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-xl border border-border bg-background px-5 py-4">
                <p className="font-bold text-primary">
                  {isArabic ? "خدمات متنوعة" : "Multiple Services"}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {isArabic
                    ? "احتياجات سفرك في مكان واحد"
                    : "Your travel needs in one place"}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-background px-5 py-4">
                <p className="font-bold text-primary">
                  {isArabic ? "اهتمام بالتفاصيل" : "Attention to Detail"}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {isArabic
                    ? "مساعدة في خطوات رحلتك"
                    : "Help throughout your planning"}
                </p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              const titles = [
                ["ثقة وشفافية", "Trust & Transparency"],
                ["دعم مستمر", "Ongoing Support"],
                ["خدمات متكاملة", "Complete Services"],
                ["خيارات تناسبك", "Flexible Options"],
              ];

              const descriptions = [
                [
                  "نوضح لك تفاصيل الخدمات والإجراءات لمساعدتك على اتخاذ قرار مناسب.",
                  "Clear information to help you make informed decisions.",
                ],
                [
                  "نساعدك في استفساراتك ونرشدك خلال خطوات تجهيز رحلتك.",
                  "Guidance and assistance with your travel arrangements.",
                ],
                [
                  "من تذاكر الطيران والتأشيرات إلى الفنادق وتأمين السفر، كل احتياجاتك في مكان واحد.",
                  "Flights, visas, hotels, and travel insurance in one place.",
                ],
                [
                  "نساعدك في استكشاف الخيارات المتاحة بما يتناسب مع احتياجاتك وميزانيتك.",
                  "Explore options that suit your needs and budget.",
                ],
              ];

              return (
                <article
                  key={feature.id}
                  className="rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-foreground">
                    {titles[feature.id - 1][isArabic ? 0 : 1]}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {descriptions[feature.id - 1][isArabic ? 0 : 1]}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
