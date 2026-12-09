
"use client";

import { type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";

type ContactFormProps = {
  locale: string;
  whatsappNumber: string;
};

export default function ContactForm({
  locale,
  whatsappNumber,
}: ContactFormProps) {
  const isArabic = locale === "ar";
  const DirectionIcon = isArabic ? ArrowLeft : ArrowRight;

  const text = {
    name: isArabic ? "الاسم بالكامل" : "Full name",
    email: isArabic ? "البريد الإلكتروني" : "Email address",
    phone: isArabic ? "رقم الهاتف" : "Phone number",
    service: isArabic ? "الخدمة المطلوبة" : "Service required",
    message: isArabic ? "تفاصيل الاستفسار" : "Inquiry details",

    namePlaceholder: isArabic ? "اكتبي اسمك" : "Enter your name",
    emailPlaceholder: "example@email.com",
    phonePlaceholder: isArabic
      ? "أدخلي رقم هاتفك"
      : "Enter your phone number",
    servicePlaceholder: isArabic
      ? "اختاري الخدمة"
      : "Choose a service",
    messagePlaceholder: isArabic
      ? "اكتبي تفاصيل استفسارك هنا..."
      : "Tell us how we can help...",

    send: isArabic
      ? "إرسال الاستفسار عبر واتساب"
      : "Send inquiry via WhatsApp",

    note: isArabic
      ? "سيتم فتح واتساب برسالة تحتوي على بياناتك لمراجعتها وإرسالها."
      : "WhatsApp will open with your details ready for you to review and send.",

    missingNumber: isArabic
      ? "يرجى ضبط رقم واتساب الصحيح في إعدادات الموقع."
      : "Please configure a valid WhatsApp number.",

    services: [
      {
        value: "flights",
        label: isArabic ? "تذاكر الطيران" : "Flight tickets",
      },
      {
        value: "visas",
        label: isArabic ? "التأشيرات" : "Visa services",
      },
      {
        value: "hotels",
        label: isArabic ? "حجز الفنادق" : "Hotel reservations",
      },
      {
        value: "programs",
        label: isArabic ? "برامج السفر" : "Travel programs",
      },
      {
        value: "insurance",
        label: isArabic ? "تأمين السفر" : "Travel insurance",
      },
      {
        value: "assistance",
        label: isArabic ? "خدمات المساعدة" : "Travel assistance",
      },
      {
        value: "other",
        label: isArabic ? "خدمة أخرى" : "Other",
      },
    ],
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const serviceValue = String(formData.get("service") ?? "");
    const message = String(formData.get("message") ?? "").trim();

    const selectedService = text.services.find(
      (service) => service.value === serviceValue
    );

    if (!name || !email || !serviceValue || !message) {
      return;
    }

    const cleanNumber = whatsappNumber.replace(/\D/g, "");

    if (!cleanNumber) {
      window.alert(text.missingNumber);
      return;
    }

    const whatsappMessage = [
      isArabic ? "استفسار جديد من الموقع" : "New website inquiry",
      "",
      `${text.name}: ${name}`,
      `${text.email}: ${email}`,
      `${text.phone}: ${phone || (isArabic ? "لم يُذكر" : "Not provided")}`,
      `${text.service}: ${selectedService?.label ?? serviceValue}`,
      "",
      `${text.message}:`,
      message,
    ].join("\n");

    const whatsappUrl = new URL(`https://wa.me/${cleanNumber}`);

    whatsappUrl.searchParams.set("text", whatsappMessage);

    window.open(
      whatsappUrl.toString(),
      "_blank",
      "noopener,noreferrer"
    );
  }

  const inputClasses =
    "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10";

  const labelClasses =
    "block text-sm font-semibold text-foreground";

  return (
    <form
      onSubmit={handleSubmit}
      dir={isArabic ? "rtl" : "ltr"}
      lang={isArabic ? "ar" : "en"}
      className="space-y-5"
    >
      {/* Personal Information */}
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label htmlFor="contact-name" className={labelClasses}>
            {text.name} <span className="text-error">*</span>
          </label>

          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={text.namePlaceholder}
            className={inputClasses}
            required
            maxLength={100}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="contact-email" className={labelClasses}>
            {text.email} <span className="text-error">*</span>
          </label>

          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={text.emailPlaceholder}
            className={inputClasses}
            required
            maxLength={254}
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="contact-phone" className={labelClasses}>
            {text.phone}
          </label>

          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={text.phonePlaceholder}
            className={inputClasses}
            maxLength={20}
          />
        </div>

        {/* Service */}
        <div>
          <label htmlFor="contact-service" className={labelClasses}>
            {text.service} <span className="text-error">*</span>
          </label>

          <select
            id="contact-service"
            name="service"
            defaultValue=""
            className={inputClasses}
            required
          >
            <option value="" disabled>
              {text.servicePlaceholder}
            </option>

            {text.services.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className={labelClasses}>
          {text.message} <span className="text-error">*</span>
        </label>

        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder={text.messagePlaceholder}
          className={`${inputClasses} resize-y`}
          required
          maxLength={2000}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto"
      >
        <Send size={18} />

        <span>{text.send}</span>

        <DirectionIcon size={18} />
      </button>

      {/* Note */}
      <p className="text-sm leading-6 text-muted-foreground">
        {text.note}
      </p>
    </form>
  );
}
