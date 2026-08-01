import Link from "next/link";
import { Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { SERVICES } from "@/data/services";
import { TEL_URL, WHATSAPP_URL } from "@/lib/utils";

const social = [
  { label: "Facebook", href: SITE.social.facebook, Icon: Share2 },
  { label: "Instagram", href: SITE.social.instagram, Icon: Globe },
  { label: "LinkedIn", href: SITE.social.linkedin, Icon: Share2 },
  { label: "YouTube", href: SITE.social.youtube, Icon: Globe },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-white">
      <div className="container-narrow section-pad !pb-10 !pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-sm font-bold">
                NI
              </span>
              <div>
                <p className="font-display text-lg font-bold">{SITE.name}</p>
                <p className="text-xs text-white/70">{SITE.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/75">
              Trusted insurance solutions and financial advisory for individuals, families,
              students, professionals, and businesses across Kerala.
            </p>
          </div>

          <div>
            <h3 className="font-display mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{SITE.location}</span>
              </li>
              <li className="flex gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={TEL_URL} className="hover:text-white">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white">
                  {SITE.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              {social.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white/10 p-2 transition hover:bg-white/20"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-xl bg-[#25D366] px-4 py-2 text-sm font-semibold"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>
            Partner brands shown for advisory comparison only — not ownership or official
            affiliation.
          </p>
        </div>
      </div>
    </footer>
  );
}
