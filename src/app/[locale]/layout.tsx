
import Header from "../../components/organisms/header/Header";
import Footer from "../../components/organisms/footer/Footer";
import FloatingActions from "../../components/organisms/floatingActions/FloatingActions";

import { siteConfig } from "@/config/site";

import "../globals.css";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  const normalizedLocale = locale.trim().toLowerCase();
  const isArabic = normalizedLocale === "ar";

  const {
    phone,
    whatsapp,
    email,
  } = siteConfig.contact;

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || whatsapp;

  return (
    <div
      lang={normalizedLocale}
      dir={isArabic ? "rtl" : "ltr"}
      className="flex min-h-full flex-1 flex-col"
    >
      <Header locale={normalizedLocale} />

      {children}

      <FloatingActions
        locale={normalizedLocale}
        whatsappNumber={whatsappNumber}
      />

  <Footer locale={locale} />
    </div>
  );
}
