
"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import Link from "next/link";

type FAQSectionProps = {
  locale?: string;
};

const faqs = [
  {
    question: {
      ar: "كيف يمكنني الاستفسار عن تذاكر الطيران؟",
      en: "How can I inquire about flight tickets?",
    },
    answer: {
      ar: "يمكنك استخدام نموذج الاستفسار عن الرحلات أو التواصل معنا مباشرة عبر واتساب لمعرفة الخيارات والأسعار المتاحة.",
      en: "Use the flight inquiry form or contact us directly through WhatsApp to ask about available options and prices.",
    },
  },
  {
    question: {
      ar: "هل تساعدون في إجراءات التأشيرات؟",
      en: "Do you assist with visa procedures?",
    },
    answer: {
      ar: "نقدم المساعدة في التعرف على متطلبات التأشيرة والمستندات المطلوبة حسب وجهتك. تختلف الشروط والقرارات حسب الدولة والجهة المختصة.",
      en: "We help you understand visa requirements and required documents for your destination. Requirements and decisions depend on the destination and relevant authorities.",
    },
  },
  {
    question: {
      ar: "هل يمكنني الاستفسار عن الفنادق وبرامج السفر؟",
      en: "Can I ask about hotels and travel programs?",
    },
    answer: {
      ar: "نعم، يمكنك التواصل مع فريقنا لمعرفة خيارات الإقامة وبرامج السفر المناسبة لاحتياجاتك وميزانيتك.",
      en: "Yes, contact our team to explore accommodation options and travel programs that suit your needs and budget.",
    },
  },
  {
    question: {
      ar: "هل يتم تأكيد الحجز من خلال الموقع؟",
      en: "Can I confirm a booking through the website?",
    },
    answer: {
      ar: "الموقع مخصص للاستفسار عن الخدمات. يتابع فريقنا معك تفاصيل الطلب والتأكيد من خلال قنوات التواصل المتاحة.",
      en: "The website is designed for service inquiries. Our team will follow up with you about the request and confirmation through the available contact channels.",
    },
  },
  {
    question: {
      ar: "كيف يمكنني التواصل مع فريق الدعم؟",
      en: "How can I contact customer support?",
    },
    answer: {
      ar: "يمكنك الانتقال إلى قسم التواصل أو الضغط على زر واتساب للتواصل مع الفريق والاستفسار عن الخدمات.",
      en: "Visit the contact section or use the WhatsApp button to reach our team and ask about our services.",
    },
  },
];

export default function FAQSection({ locale = "ar" }: FAQSectionProps) {
  const isArabic = locale === "ar";
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="faq-title"
      className="bg-background px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Section Heading */}
        <div>
          <span className="inline-block rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary">
            {isArabic ? "الأسئلة الشائعة" : "FAQ"}
          </span>

          <h2
            id="faq-title"
            className="mt-5 text-3xl font-bold leading-tight text-foreground sm:text-4xl"
          >
            {isArabic ? "هل لديك استفسار؟" : "Have Any Questions?"}
          </h2>

          <p className="mt-4 leading-8 text-muted-foreground">
            {isArabic
              ? "جمعنا لك إجابات عن الأسئلة الأكثر شيوعًا لمساعدتك في معرفة المزيد عن خدماتنا."
              : "We've gathered answers to common questions to help you learn more about our services."}
          </p>

          <Link
            href="#contact"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <MessageCircle size={19} aria-hidden="true" />
            {isArabic ? "تواصل معنا" : "Contact Us"}
          </Link>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                key={questionId}
                className="overflow-hidden rounded-2xl border border-border bg-surface"
              >
                <button
                  id={questionId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-start sm:p-6"
                >
                  <span className="font-semibold leading-7 text-foreground">
                    {isArabic ? faq.question.ar : faq.question.en}
                  </span>

                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className={`shrink-0 text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    className="px-5 pb-5 sm:px-6 sm:pb-6"
                  >
                    <p className="border-t border-border pt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                      {isArabic ? faq.answer.ar : faq.answer.en}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
