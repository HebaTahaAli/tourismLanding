
"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";

type FloatingActionsProps = {
  locale?: string;
  whatsappNumber?: string;
};

export default function FloatingActions({
  locale = "ar",
  whatsappNumber = "",
}: FloatingActionsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const isArabic = locale === "ar";

  const cleanNumber = whatsappNumber.replace(/\D/g, "");

  const message = isArabic
    ? "مرحباً، أريد الاستفسار عن خدماتكم"
    : "Hello, I would like to inquire about your services";

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div
      dir="ltr"
      className="fixed bottom-6 end-6 z-50 flex flex-col items-center gap-3"
    >
      {showScrollTop && (
        <button
          type="button"
          onClick={handleScrollTop}
          aria-label={isArabic ? "العودة للأعلى" : "Scroll to top"}
          className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <ArrowUp size={22} aria-hidden="true" />
        </button>
      )}

      {cleanNumber && (
        <a
          href={`https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            isArabic
              ? "تواصل معنا عبر واتساب"
              : "Contact us on WhatsApp"
          }
          className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
        >
          <MessageCircle size={27} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
