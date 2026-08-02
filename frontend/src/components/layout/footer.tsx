"use client";

import Link from "next/link";
import { Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { SERVICES } from "@/data/services";
import { TEL_URL, WHATSAPP_URL } from "@/lib/utils";
import { useLanguage } from "@/components/language";

const social = [
  { label: "Facebook", href: SITE.social.facebook, Icon: Share2 },
  { label: "Instagram", href: SITE.social.instagram, Icon: Globe },
  { label: "LinkedIn", href: SITE.social.linkedin, Icon: Share2 },
  { label: "YouTube", href: SITE.social.youtube, Icon: Globe },
];

export function Footer() {
  const { t, navLabel, serviceTitle } = useLanguage();

  return (
    <footer className="bg-primary-dark text-white">
      <div className="border-b border-white/10 bg-primary">
        <div className="container-narrow flex flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <h3 className="font-display text-lg font-bold sm:text-xl">{t.footerSpread}</h3>
            <p className="mt-1 text-sm text-white/75">{t.footerSpreadSub}</p>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {social.map(({ Icon, href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-highlight hover:text-primary-dark"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-narrow section-pad !pb-10 !pt-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-sm font-bold ring-2 ring-highlight/30">
                NI
              </span>
              <div>
                <p className="font-display text-lg font-bold">{SITE.name}</p>
                <p className="text-xs text-highlight">{t.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/75">{t.footerAbout}</p>
            <a
              href={TEL_URL}
              className="mt-4 inline-block font-display text-lg font-bold text-phone hover:opacity-90"
            >
              {SITE.phone}
            </a>
          </div>

          <div>
            <h3 className="font-display mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              {t.quickLinks}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-highlight">
                    {navLabel(l.href, l.label)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/about" className="hover:text-highlight">
                  {t.navAbout}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              {t.services}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="hover:text-highlight">
                    {serviceTitle(s.slug, s.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              {t.contact}
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{SITE.location}</span>
              </li>
              <li className="flex gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={TEL_URL} className="hover:text-highlight">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${SITE.email}`} className="hover:text-highlight">
                  {SITE.email}
                </a>
              </li>
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold shadow-lg transition hover:brightness-110"
            >
              {t.whatsappUs}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {t.allRights}
          </p>
          <p>{t.footerLegal}</p>
        </div>
      </div>
    </footer>
  );
}
