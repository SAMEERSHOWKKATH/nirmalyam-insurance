import Link from "next/link";
import { Calculator, MessageCircle, Phone, Shield } from "lucide-react";
import { SITE } from "@/lib/constants";
import { TEL_URL, WHATSAPP_URL } from "@/lib/utils";

const actions = [
  {
    href: "/contact",
    label: "Free consultation",
    hint: "Talk to an advisor",
    icon: Shield,
  },
  {
    href: "/calculators",
    label: "Quick calculators",
    hint: "Estimate premium & EMI",
    icon: Calculator,
  },
  {
    href: TEL_URL,
    label: "Call now",
    hint: SITE.phone,
    icon: Phone,
    external: true,
  },
  {
    href: WHATSAPP_URL,
    label: "WhatsApp help",
    hint: "Usually fastest reply",
    icon: MessageCircle,
    external: true,
  },
];

export function FriendlyHelpBar() {
  return (
    <section className="relative z-10 -mt-8 px-4 sm:px-6 lg:px-8">
      <div className="container-narrow">
        <div className="grid gap-3 rounded-2xl border border-border bg-white p-3 shadow-[var(--shadow-soft)] sm:grid-cols-2 lg:grid-cols-4 dark:bg-surface">
          {actions.map((item) => {
            const className =
              "flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-surface dark:hover:bg-white/5";
            const content = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">{item.label}</span>
                  <span className="block text-xs text-muted">{item.hint}</span>
                </span>
              </>
            );
            return item.external ? (
              <a key={item.label} href={item.href} className={className} target="_blank" rel="noopener noreferrer">
                {content}
              </a>
            ) : (
              <Link key={item.label} href={item.href} className={className}>
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
