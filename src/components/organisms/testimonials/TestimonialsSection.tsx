
import { Star, Quote } from "lucide-react";

type TestimonialsSectionProps = {
  locale?: string;
};

const testimonials = [
  {
    id: 1,
    name: "أحمد محمد",
    role: "عميل",
    text: "تجربة ممتازة وسرعة في الرد، وساعدوني في اختيار أنسب رحلة لاحتياجاتي.",
    rating: 5,
  },
  {
    id: 2,
    name: "سارة علي",
    role: "عميلة",
    text: "خدمة التأشيرات كانت واضحة وسهلة، وفريق العمل تابع معايا كل خطوة.",
    rating: 5,
  },
  {
    id: 3,
    name: "محمود حسن",
    role: "عميل",
    text: "تواصل سريع ومعلومات واضحة عن الرحلات والأسعار. تجربة مريحة جدًا.",
    rating: 5,
  },
];

export default function TestimonialsSection({
  locale = "ar",
}: TestimonialsSectionProps) {
  const isArabic = locale === "ar";

  return (
    <section
      id="testimonials"
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="testimonials-title"
      className="bg-background px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-secondary px-4 py-2 text-sm font-medium text-primary">
            {isArabic ? "آراء العملاء" : "Testimonials"}
          </span>

          <h2
            id="testimonials-title"
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {isArabic
              ? "تجارب عملائنا تهمنا"
              : "Our Customers' Experiences Matter"}
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            {isArabic
              ? "نسعى لتقديم تجربة مريحة ودعم واضح في كل خطوة من رحلتك."
              : "We aim to provide a smooth experience and clear support at every step of your journey."}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="rounded-2xl border border-border bg-surface p-6 transition-shadow duration-300 hover:shadow-lg sm:p-8"
            >
              {/* Rating and Quote */}
              <div className="mb-5 flex items-center justify-between">
                <div
                  className="flex gap-1"
                  role="img"
                  aria-label={
                    isArabic
                      ? `${testimonial.rating} من 5 نجوم`
                      : `${testimonial.rating} out of 5 stars`
                  }
                >
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star
                      key={index}
                      size={18}
                      className="fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <Quote
                  size={30}
                  className="text-primary/30"
                  aria-hidden="true"
                />
              </div>

              {/* Testimonial Text */}
              <p className="min-h-24 leading-7 text-muted-foreground">
                “{testimonial.text}”
              </p>

              {/* Customer Info */}
              <div className="mt-6 border-t border-border pt-5">
                <h3 className="font-semibold text-foreground">
                  {testimonial.name}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {isArabic ? testimonial.role : "Customer"}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
