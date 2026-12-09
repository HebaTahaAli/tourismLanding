
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";

const LanguageSwitcher = () => {
  const pathname = usePathname();

  const segments = pathname.split("/");
  const currentLocale = segments[1];

  const isValidLocale = ["ar", "en"].includes(currentLocale);

  const nextLocale = currentLocale === "ar" ? "en" : "ar";

  const nextPath = isValidLocale
    ? pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${nextLocale}`)
    : `/${nextLocale}${pathname === "/" ? "" : pathname}`;

  return (
    <Link
      href={nextPath}
      aria-label={
        nextLocale === "en"
          ? "Switch to English"
          : "Switch to Arabic"
      }
      className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
    >
      <Languages size={18} />

      <span>
        {nextLocale === "en" ? "English" : "العربية"}
      </span>
    </Link>
  );
};

export default LanguageSwitcher;
