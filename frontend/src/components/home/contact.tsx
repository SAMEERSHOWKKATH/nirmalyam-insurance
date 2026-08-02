"use client";

import { useState } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { SITE } from "@/lib/constants";
import { FadeIn } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { TEL_URL, WHATSAPP_URL } from "@/lib/utils";
import { useLanguage } from "@/components/language";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  return (
    <section id="contact" className="section-pad bg-surface">
      <div className="container-narrow">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow">{t.contactEyebrow}</p>
          <h2 className="section-title">{t.contactTitle}</h2>
        </FadeIn>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <FadeIn>
            <div className="space-y-5 rounded-2xl border border-border bg-background p-6 shadow-[var(--shadow-soft)]">
              <div className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 text-secondary" />
                <div>
                  <p className="font-semibold">{t.officeAddress}</p>
                  {SITE.addressLines.map((line) => (
                    <p key={line} className="text-sm text-muted">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 text-secondary" />
                <div>
                  <p className="font-semibold">{t.phone}</p>
                  <a href={TEL_URL} className="text-sm font-bold text-primary hover:text-secondary">
                    {SITE.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-1 h-5 w-5 text-secondary" />
                <div>
                  <p className="font-semibold">{t.email}</p>
                  <a href={`mailto:${SITE.email}`} className="text-sm text-muted hover:underline">
                    {SITE.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-1 h-5 w-5 text-secondary" />
                <div>
                  <p className="font-semibold">{t.businessHours}</p>
                  <p className="text-sm text-muted">{SITE.hours}</p>
                </div>
              </div>
              <Button href={WHATSAPP_URL} external variant="whatsapp" className="w-full">
                <MessageCircle className="h-4 w-4" />
                {t.whatsappUs}
              </Button>
              <div className="overflow-hidden rounded-2xl border border-border">
                <iframe
                  title="Nirmalyam Insurance location map"
                  src={SITE.mapEmbed}
                  className="h-56 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <form
              className="rounded-2xl border border-border bg-background p-6 shadow-[var(--shadow-soft)]"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const data = new FormData(form);
                try {
                  await fetch("/api/leads", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      name: data.get("name"),
                      phone: data.get("phone"),
                      email: data.get("email") || "",
                      service_interest: data.get("service") || "",
                      message: data.get("message"),
                      source: "website",
                    }),
                  });
                } catch {
                  /* still show success for UX when offline */
                }
                setSubmitted(true);
              }}
            >
              <h3 className="font-display text-xl font-semibold">{t.sendMessage}</h3>
              <p className="mt-1 text-sm text-muted">{t.sendHint}</p>

              {submitted ? (
                <div className="mt-8 rounded-2xl bg-secondary/10 p-6 text-center text-secondary">
                  {t.thankYou}
                </div>
              ) : (
                <div className="mt-6 grid gap-4">
                  <input
                    required
                    name="name"
                    placeholder={t.fullName}
                    className="rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
                  />
                  <input
                    required
                    type="tel"
                    name="phone"
                    placeholder={t.phoneNumber}
                    className="rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder={t.emailOptional}
                    className="rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
                  />
                  <select
                    name="service"
                    className="rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      {t.selectService}
                    </option>
                    <option>Health Insurance</option>
                    <option>Vehicle Insurance</option>
                    <option>Life Insurance</option>
                    <option>Passport Services</option>
                    <option>PAN Card Services</option>
                    <option>Loan Advisory</option>
                    <option>Claims Assistance</option>
                    <option>Other</option>
                  </select>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder={t.howCanHelp}
                    className="rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
                  />
                  <Button type="submit" size="lg" className="w-full">
                    <Send className="h-4 w-4" />
                    {t.submitEnquiry}
                  </Button>
                </div>
              )}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
