
import Link from "next/link";
import {
  Plane,
  MessageCircle,
  Mail,
  Phone,
  ArrowUp,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import { brandConfig } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { footerConfig } from "@/config/footer";

type FooterProps = {
  locale?: string;
};

const socialIcons = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
};

export default function Footer({ locale = "ar" }: FooterProps) {
  const isArabic = locale === "ar";
  const currentYear = new Date().getFullYear();
  const homeHref = `/${locale}`;

  const getLabel = (label: { ar: string; en: string }) =>
    isArabic ? label.ar : label.en;

  // Contact information from siteConfig
  const { phone, whatsapp, email, address } = siteConfig.contact;

  const cleanWhatsappNumber = whatsapp.replace(/\D/g, "");

  // Social links
  const socialLinks = Object.entries(siteConfig.social ?? {}).flatMap(
    ([platform, href]) => {
      if (
        !(platform in socialIcons) ||
        typeof href !== "string" ||
        !href.trim()
      ) {
        return [];
      }

      const Icon = socialIcons[platform as keyof typeof socialIcons];

      return [{ platform, href, Icon }];
    }
  );

  return (
    <footer
      dir={isArabic ? "rtl" : "ltr"}
      className="border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              href={homeHref}
              className="inline-flex items-center gap-3"
              aria-label={isArabic ? "العودة للرئيسية" : "Back to home"}
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Plane size={25} />
              </span>

              <span className="text-xl font-extrabold text-foreground">
                {brandConfig.name}
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
              {getLabel(footerConfig.description)}
            </p>

            {socialLinks.length > 0 && (
              <div className="mt-5 flex gap-3">
                {socialLinks.map(({ platform, href, Icon }) => (
                  <a
                    key={platform}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={platform}
                    title={platform}
                    className="flex size-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-bold text-foreground">
              {getLabel(footerConfig.headings.quickLinks)}
            </h2>

            <ul className="mt-5 space-y-3">
              {footerConfig.quickLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={`${homeHref}${link.href}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {getLabel(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-lg font-bold text-foreground">
              {getLabel(footerConfig.headings.services)}
            </h2>

            <ul className="mt-5 space-y-3">
              {footerConfig.serviceLinks.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`${homeHref}#services`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {getLabel(service.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-lg font-bold text-foreground">
              {getLabel(footerConfig.headings.contact)}
            </h2>

            <div className="mt-5 space-y-4">
              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <Phone size={18} className="shrink-0" />
                  <span dir="ltr">{phone}</span>
                </a>
              )}

              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <Mail size={18} className="shrink-0" />
                  <span className="break-all">{email}</span>
                </a>
              )}

              {address && (
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin size={18} className="mt-1 shrink-0" />
                  <span>{address}</span>
                </div>
              )}

              {cleanWhatsappNumber && (
                <a
                  href={`https://wa.me/${cleanWhatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <MessageCircle size={18} className="shrink-0" />
                  <span>{getLabel(footerConfig.whatsappLabel)}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-center text-sm text-muted-foreground sm:text-start">
            © {currentYear} {brandConfig.name}.{" "}
            {getLabel(footerConfig.allRightsReserved)}
          </p>

          <Link
            href={`${homeHref}#home`}
            className="inline-flex items-center justify-center gap-2 text-sm font-medium text-primary transition-opacity hover:opacity-75"
          >
            {getLabel(footerConfig.backToTop)}
            <ArrowUp size={17} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
