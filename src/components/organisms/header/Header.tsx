
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

import { brandConfig } from "@/config/brand";
import { navigationConfig } from "@/config/navigation";
import LanguageSwitcher from "@/components/atoms/languageSwitcher/LanguageSwitcher";

type HeaderProps = {
  locale?: string;
};

export default function Header({ locale = "ar" }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isArabic = locale === "ar";
  const basePath = `/${locale}`;

  const getLabel = (label: { ar: string; en: string }) =>
    isArabic ? label.ar : label.en;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      dir={isArabic ? "rtl" : "ltr"}
      className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md"
    >
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href={basePath}
          className="flex shrink-0 items-center gap-2"
          aria-label={getLabel({
            ar: "الرئيسية",
            en: "Home",
          })}
        >
          <Image
            src={brandConfig.logo}
            width={50}
            height={50}
            alt={brandConfig.name}
          />

          <span className="text-xl font-bold text-foreground">
            {brandConfig.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label={isArabic ? "القائمة الرئيسية" : "Main navigation"}
          className="hidden items-center gap-7 md:flex"
        >
          {navigationConfig.links.map((link) => (
            <Link
              key={link.href || "home"}
              href={`${basePath}${link.href}`}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {getLabel(link.label)}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />

          <Link
            href={`${basePath}${navigationConfig.cta.href}`}
            className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {getLabel(navigationConfig.cta.label)}
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={
              isMenuOpen
                ? getLabel({ ar: "إغلاق القائمة", en: "Close menu" })
                : getLabel({ ar: "فتح القائمة", en: "Open menu" })
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-foreground hover:bg-secondary"
          >
            {isMenuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={isArabic ? "قائمة الموبايل" : "Mobile navigation"}
          className="border-t border-border bg-background px-4 py-4 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigationConfig.links.map((link) => (
              <Link
                key={link.href || "home"}
                href={`${basePath}${link.href}`}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary"
              >
                {getLabel(link.label)}
              </Link>
            ))}

            <Link
              href={`${basePath}${navigationConfig.cta.href}`}
              onClick={closeMenu}
              className="mt-2 rounded-lg bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              {getLabel(navigationConfig.cta.label)}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
