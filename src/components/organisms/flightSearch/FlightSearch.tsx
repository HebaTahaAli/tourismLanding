
"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import {
  Plane,
  MapPin,
  CalendarDays,
  Users,
  ArrowLeftRight,
  MessageCircle,
} from "lucide-react";

type FlightSearchSectionProps = {
  locale?: string;
  whatsappNumber?: string;
};

type TripType = "round" | "one-way";

function getLocalDate() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function FlightSearchSection({
  locale = "ar",
  whatsappNumber = "",
}: FlightSearchSectionProps) {
  const isArabic = locale === "ar";

  const [tripType, setTripType] = useState<TripType>("round");

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const [passengers, setPassengers] = useState("1");

  const [today, setToday] = useState("");
  const [formError, setFormError] = useState("");

  // Set the local date after hydration.
  useEffect(() => {
    setToday(getLocalDate());
  }, []);

  function swapLocations() {
    setFrom(to);
    setTo(from);
    setFormError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const cleanFrom = from.trim();
    const cleanTo = to.trim();

    const cleanWhatsappNumber = whatsappNumber.replace(/\D/g, "");

    // Required fields validation.
    if (
      !cleanFrom ||
      !cleanTo ||
      !departure ||
      (tripType === "round" && !returnDate)
    ) {
      setFormError(
        isArabic
          ? "يرجى إدخال جميع بيانات الرحلة المطلوبة."
          : "Please complete all required flight details."
      );
      return;
    }

    // Prevent identical departure and destination.
    if (cleanFrom.toLowerCase() === cleanTo.toLowerCase()) {
      setFormError(
        isArabic
          ? "مدينة المغادرة والوصول يجب أن تكونا مختلفتين."
          : "Departure and destination cities must be different."
      );
      return;
    }

    // Validate departure date.
    if (today && departure < today) {
      setFormError(
        isArabic
          ? "تاريخ المغادرة يجب أن يكون اليوم أو بعده."
          : "Departure date cannot be in the past."
      );
      return;
    }

    // Validate return date.
    if (
      tripType === "round" &&
      returnDate < departure
    ) {
      setFormError(
        isArabic
          ? "تاريخ العودة يجب أن يكون بعد تاريخ المغادرة أو في نفس اليوم."
          : "Return date must be on or after departure date."
      );
      return;
    }

    // Validate WhatsApp number.
    if (!/^\d{8,15}$/.test(cleanWhatsappNumber)) {
      setFormError(
        isArabic
          ? "رقم واتساب الشركة غير متاح أو غير صحيح."
          : "The company's WhatsApp number is missing or invalid."
      );
      return;
    }

    const tripLabel = isArabic
      ? tripType === "round"
        ? "ذهاب وعودة"
        : "ذهاب فقط"
      : tripType === "round"
        ? "Round Trip"
        : "One Way";

    const message = isArabic
      ? `مرحبًا، أريد الاستفسار عن حجز رحلة طيران.

من: ${cleanFrom}
إلى: ${cleanTo}
نوع الرحلة: ${tripLabel}
تاريخ المغادرة: ${departure}
${tripType === "round" ? `تاريخ العودة: ${returnDate}\n` : ""}عدد المسافرين: ${passengers}`
      : `Hello, I would like to inquire about a flight booking.

From: ${cleanFrom}
To: ${cleanTo}
Trip type: ${tripLabel}
Departure: ${departure}
${tripType === "round" ? `Return: ${returnDate}\n` : ""}Passengers: ${passengers}`;

    const whatsappUrl =
      `https://wa.me/${cleanWhatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="flight-search"
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-background px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-primary">
            <Plane size={17} />
            {isArabic ? "خطط لرحلتك القادمة" : "Plan Your Next Trip"}
          </span>

          <h2 className="mt-5 text-3xl font-bold text-foreground sm:text-4xl">
            {isArabic ? "ابحث عن رحلتك القادمة" : "Find Your Next Flight"}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-muted-foreground">
            {isArabic
              ? "أدخل تفاصيل رحلتك وسنتواصل معك لمساعدتك في معرفة خيارات الطيران المتاحة."
              : "Enter your trip details and contact our team to explore available flight options."}
          </p>
        </div>

        {/* Flight Search Form */}
        <div className="mx-auto max-w-5xl rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-8">

          {/* Trip Type */}
          <div className="mb-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setTripType("round");
                setFormError("");
              }}
              aria-pressed={tripType === "round"}
              className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                tripType === "round"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-background text-foreground hover:border-primary"
              }`}
            >
              {isArabic ? "ذهاب وعودة" : "Round Trip"}
            </button>

            <button
              type="button"
              onClick={() => {
                setTripType("one-way");
                setFormError("");
              }}
              aria-pressed={tripType === "one-way"}
              className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                tripType === "one-way"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-background text-foreground hover:border-primary"
              }`}
            >
              {isArabic ? "ذهاب فقط" : "One Way"}
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* Departure City */}
              <div>
                <label
                  htmlFor="flight-from"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  {isArabic ? "من أين؟" : "From"}
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 focus-within:border-primary">
                  <MapPin size={20} className="shrink-0 text-primary" />

                  <input
                    id="flight-from"
                    required
                    value={from}
                    onChange={(event) => {
                      setFrom(event.target.value);
                      setFormError("");
                    }}
                    placeholder={isArabic ? "مدينة المغادرة" : "Departure city"}
                    className="min-w-0 flex-1 bg-transparent py-4 text-foreground outline-none placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              {/* Destination City */}
              <div>
                <label
                  htmlFor="flight-to"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  {isArabic ? "إلى أين؟" : "To"}
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 focus-within:border-primary">
                  <Plane size={20} className="shrink-0 text-primary" />

                  <input
                    id="flight-to"
                    required
                    value={to}
                    onChange={(event) => {
                      setTo(event.target.value);
                      setFormError("");
                    }}
                    placeholder={isArabic ? "مدينة الوصول" : "Destination city"}
                    className="min-w-0 flex-1 bg-transparent py-4 text-foreground outline-none placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              {/* Departure Date */}
              <div>
                <label
                  htmlFor="departure-date"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  {isArabic ? "تاريخ المغادرة" : "Departure Date"}
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 focus-within:border-primary">
                  <CalendarDays size={20} className="shrink-0 text-primary" />

                  <input
                    id="departure-date"
                    type="date"
                    required
                    min={today || undefined}
                    value={departure}
                    onChange={(event) => {
                      setDeparture(event.target.value);
                      setFormError("");
                    }}
                    className="min-w-0 flex-1 bg-transparent py-4 text-foreground outline-none"
                  />
                </div>
              </div>

              {/* Return Date */}
              {tripType === "round" && (
                <div>
                  <label
                    htmlFor="return-date"
                    className="mb-2 block text-sm font-semibold text-foreground"
                  >
                    {isArabic ? "تاريخ العودة" : "Return Date"}
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 focus-within:border-primary">
                    <CalendarDays size={20} className="shrink-0 text-primary" />

                    <input
                      id="return-date"
                      type="date"
                      required
                      min={departure || today || undefined}
                      value={returnDate}
                      onChange={(event) => {
                        setReturnDate(event.target.value);
                        setFormError("");
                      }}
                      className="min-w-0 flex-1 bg-transparent py-4 text-foreground outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Passengers */}
              <div>
                <label
                  htmlFor="passengers"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  {isArabic ? "عدد المسافرين" : "Passengers"}
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 focus-within:border-primary">
                  <Users size={20} className="shrink-0 text-primary" />

                  <select
                    id="passengers"
                    value={passengers}
                    onChange={(event) => setPassengers(event.target.value)}
                    className="w-full bg-transparent py-4 text-foreground outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((count) => (
                      <option key={count} value={count}>
                        {count}{" "}
                        {isArabic
                          ? count === 1
                            ? "مسافر"
                            : "مسافرين"
                          : count === 1
                            ? "Passenger"
                            : "Passengers"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

            </div>

            {/* Swap Locations */}
            <button
              type="button"
              onClick={swapLocations}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-75"
            >
              <ArrowLeftRight size={18} />
              {isArabic
                ? "تبديل مدينتي المغادرة والوصول"
                : "Swap Locations"}
            </button>

            {/* Validation Message */}
            {formError && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {formError}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-bold text-primary-foreground transition hover:opacity-90"
            >
              <MessageCircle size={20} />

              {isArabic
                ? "استفسر عن الرحلة عبر واتساب"
                : "Inquire via WhatsApp"}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}
