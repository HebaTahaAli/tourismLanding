
"use client";

import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";

import { siteConfig } from "@/config/site";

type ContactSectionProps = {
  locale?: string;
};

const services = [
  { value: "flights", ar: "تذاكر الطيران", en: "Flight Tickets" },
  { value: "visas", ar: "التأشيرات", en: "Visa Services" },
  { value: "hotels", ar: "الفنادق", en: "Hotels" },
  { value: "programs", ar: "برامج السفر", en: "Travel Programs" },
  { value: "insurance", ar: "تأمين السفر", en: "Travel Insurance" },
  { value: "other", ar: "خدمات أخرى", en: "Other Services" },
];

export default function ContactSection({
  locale = "ar",
}: ContactSectionProps) {
  const isArabic = locale === "ar";

  const whatsappNumber = siteConfig.contact.whatsapp;
  const cleanWhatsappNumber = whatsappNumber.replace(/\D/g, "");

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState("flights");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      cleanWhatsappNumber.length < 8 ||
      cleanWhatsappNumber.length > 15
    ) {
      alert(
        isArabic
          ? "رقم واتساب الشركة غير مضبوط بشكل صحيح."
          : "The company WhatsApp number is not configured correctly."
      );
      return;
    }

    const selectedService = services.find(
      (item) => item.value === service
    );

    const whatsappMessage = [
      isArabic ? "استفسار جديد من الموقع" : "New website inquiry",
      `${isArabic ? "الاسم" : "Name"}: ${name}`,
      `${isArabic ? "رقم التواصل" : "Contact"}: ${contact}`,
      `${isArabic ? "الخدمة المطلوبة" : "Requested service"}: ${
        isArabic ? selectedService?.ar : selectedService?.en
      }`,
      `${isArabic ? "التفاصيل" : "Details"}: ${message}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${cleanWhatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  const isWhatsappConfigured =
    cleanWhatsappNumber.length >= 8 &&
    cleanWhatsappNumber.length <= 15;

  const whatsappUrl = isWhatsappConfigured
    ? `https://wa.me/${cleanWhatsappNumber}`
    : "#contact-form";

  return (
    <section
      id="contact"
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="contact-heading"
      className="bg-background px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary">
            {isArabic ? "تواصل معنا" : "Contact Us"}
          </span>

          <h2
            id="contact-heading"
            className="mt-4 text-3xl font-bold text-foreground sm:text-4xl"
          >
            {isArabic
              ? "دعنا نساعدك في رحلتك القادمة"
              : "Let Us Help With Your Next Journey"}
          </h2>

          <p className="mt-4 leading-8 text-muted-foreground">
            {isArabic
              ? "أرسل استفسارك، وسيتواصل معك فريقنا لمساعدتك في معرفة التفاصيل والخيارات المتاحة."
              : "Send us your inquiry, and our team will help you explore the available options and details."}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* WhatsApp Information */}
          <div className="flex flex-col justify-between rounded-3xl bg-primary p-6 text-primary-foreground sm:p-8 lg:col-span-2">
            <div>
              <span className="flex size-14 items-center justify-center rounded-2xl bg-white/10">
                <MessageCircle size={30} aria-hidden="true" />
              </span>

              <h3 className="mt-6 text-2xl font-bold">
                {isArabic ? "تواصل معنا عبر واتساب" : "Chat With Us on WhatsApp"}
              </h3>

              <p className="mt-3 text-sm leading-7 opacity-80">
                {isArabic
                  ? "يسعدنا استقبال استفساراتك ومساعدتك في اختيار خدمات السفر المناسبة لك. تواصل معنا مباشرة عبر واتساب."
                  : "We are happy to receive your inquiries and help you choose the right travel services. Contact us directly through WhatsApp."}
              </p>
            </div>

            <a
              href={whatsappUrl}
              target={isWhatsappConfigured ? "_blank" : undefined}
              rel={
                isWhatsappConfigured
                  ? "noopener noreferrer"
                  : undefined
              }
              className="mt-9 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-primary transition-opacity hover:opacity-90"
            >
              <MessageCircle size={20} aria-hidden="true" />
              {isArabic ? "ابدأ المحادثة" : "Start a Conversation"}
            </a>
          </div>

          {/* Contact Form */}
          <div
            id="contact-form"
            className="rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:col-span-3"
          >
            <h3 className="text-2xl font-bold text-foreground">
              {isArabic ? "أرسل استفسارك" : "Send Your Inquiry"}
            </h3>

            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              {isArabic
                ? "املأ البيانات التالية، وسنجهز رسالتك للتواصل عبر واتساب."
                : "Fill in the details below to prepare your WhatsApp inquiry."}
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    {isArabic ? "الاسم" : "Name"}
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    autoComplete="name"
                    placeholder={isArabic ? "اكتب اسمك" : "Enter your name"}
                    className="min-h-12 w-full rounded-xl border border-border bg-background px-4 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>

                {/* Contact */}
                <div>
                  <label
                    htmlFor="contact-method"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    {isArabic ? "رقم التواصل أو البريد" : "Phone or Email"}
                  </label>

                  <input
                    id="contact-method"
                    type="text"
                    value={contact}
                    onChange={(event) => setContact(event.target.value)}
                    required
                    placeholder={
                      isArabic
                        ? "أدخل وسيلة التواصل"
                        : "Enter your contact details"
                    }
                    className="min-h-12 w-full rounded-xl border border-border bg-background px-4 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label
                  htmlFor="contact-service"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  {isArabic ? "الخدمة المطلوبة" : "Service Needed"}
                </label>

                <select
                  id="contact-service"
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                  className="min-h-12 w-full rounded-xl border border-border bg-background px-4 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                >
                  {services.map((item) => (
                    <option key={item.value} value={item.value}>
                      {isArabic ? item.ar : item.en}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  {isArabic ? "تفاصيل الاستفسار" : "Inquiry Details"}
                </label>

                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                  rows={5}
                  placeholder={
                    isArabic
                      ? "اكتب تفاصيل رحلتك أو استفسارك..."
                      : "Tell us about your trip or inquiry..."
                  }
                  className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Send size={18} aria-hidden="true" />
                {isArabic
                  ? "إرسال الاستفسار عبر واتساب"
                  : "Send Inquiry via WhatsApp"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
