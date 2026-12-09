
import {
  MessageCircle,
  ClipboardList,
  SearchCheck,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

type HowItWorksProps = {
  locale?: string;
};

const steps = [
  {
    id: "contact",
    icon: MessageCircle,
    title: {
      ar: "تواصل معنا",
      en: "Contact Us",
    },
    description: {
      ar: "شاركنا وجهتك وتفاصيل السفر التي تحتاج إلى المساعدة فيها.",
      en: "Tell us your destination and what you need for your trip.",
    },
  },
  {
    id: "requirements",
    icon: ClipboardList,
    title: {
      ar: "حدد احتياجاتك",
      en: "Share Your Needs",
    },
    description: {
      ar: "نراجع معك متطلبات الرحلة والخدمات المناسبة لخطتك.",
      en: "We discuss your travel requirements and suitable services.",
    },
  },
  {
    id: "options",
    icon: SearchCheck,
    title: {
      ar: "راجع الخيارات",
      en: "Review Your Options",
    },
    description: {
      ar: "نساعدك في التعرف على الخيارات المتاحة والتفاصيل المتعلقة بها.",
      en: "Explore available options and review their details with our team.",
    },
  },
  {
    id: "confirmation",
    icon: CheckCircle2,
    title: {
      ar: "أكد ترتيباتك",
      en: "Confirm Your Plans",
    },
    description: {
      ar: "بعد اختيارك، تواصل مع فريقنا لاستكمال إجراءات الخدمة المطلوبة.",
      en: "Once you choose, coordinate with our team to complete the requested arrangements.",
    },
  },
];

export default function HowItWorks({
  locale = "ar",
}: HowItWorksProps) {
  const isArabic = locale === "ar";

  return (
    <section
      id="travel-process"
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="how-it-works-title"
      className="bg-background px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <span className="inline-flex rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary">
            {isArabic ? "خطوات بسيطة" : "Simple Steps"}
          </span>

          <h2
            id="how-it-works-title"
            className="mt-5 text-3xl font-bold leading-tight text-foreground sm:text-4xl"
          >
            {isArabic
              ? "رحلتك تبدأ بأربع خطوات"
              : "Your Journey in Four Steps"}
          </h2>

          <p className="mt-4 text-base leading-8 text-muted-foreground sm:text-lg">
            {isArabic
              ? "نجعل ترتيب خدمات السفر أسهل من خلال خطوات واضحة تبدأ بالتواصل معنا."
              : "We make arranging travel services easier with a clear process that starts with contacting us."}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.id}
                className="group relative rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 sm:p-6"
              >
                {/* Icon and Number */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground sm:size-14">
                    <Icon
                      size={25}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  <span
                    aria-hidden="true"
                    className="text-3xl font-bold text-primary/20"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Step Content */}
                <h3 className="text-lg font-bold text-foreground">
                  {step.title[isArabic ? "ar" : "en"]}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {step.description[isArabic ? "ar" : "en"]}
                </p>

                {/* Direction Indicator */}
                {index < steps.length - 1 && (
                  <ArrowLeft
                    aria-hidden="true"
                    size={20}
                    className={`absolute top-10 hidden text-primary/40 lg:block ${
                      isArabic
                        ? "-left-3"
                        : "-right-3 rotate-180"
                    }`}
                  />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
