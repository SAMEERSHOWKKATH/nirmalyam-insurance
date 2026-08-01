"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Car,
  HeartPulse,
  Hospital,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/motion";
import { SITE, STATS } from "@/lib/constants";
import { TEL_URL, WHATSAPP_URL } from "@/lib/utils";

const floatingIcons = [
  { Icon: ShieldCheck, x: "8%", y: "22%", delay: 0 },
  { Icon: HeartPulse, x: "78%", y: "18%", delay: 0.3 },
  { Icon: Car, x: "85%", y: "58%", delay: 0.6 },
  { Icon: Hospital, x: "12%", y: "62%", delay: 0.9 },
  { Icon: Users, x: "70%", y: "78%", delay: 1.1 },
  { Icon: Building2, x: "22%", y: "80%", delay: 1.4 },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden hero-mesh text-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'0.04\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60" />

      {floatingIcons.map(({ Icon, x, y, delay }) => (
        <motion.div
          key={x + y}
          className="pointer-events-none absolute hidden rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-md md:block"
          style={{ left: x, top: y }}
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, delay, ease: "easeInOut" }}
        >
          <Icon className="h-6 w-6 text-white/90" />
        </motion.div>
      ))}

      <div className="relative container-narrow flex min-h-[100svh] flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent sm:text-base"
        >
          Nirmalyam Insurance · Alathur, Palakkad
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display max-w-4xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl"
        >
          Protect Your Future with Confidence
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg"
        >
          Simple, trusted insurance and financial help for families, students, professionals,
          and businesses across Kerala. Free consultation — talk to us anytime.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <Button href="/contact" variant="accent" size="lg" className="w-full sm:w-auto">
            Get Free Consultation
          </Button>
          <Button href={WHATSAPP_URL} external variant="whatsapp" size="lg" className="w-full sm:w-auto">
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </Button>
          <Button href={TEL_URL} external variant="outline" size="lg" className="w-full sm:w-auto">
            <Phone className="h-4 w-4" />
            Call {SITE.phone}
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="mt-4 text-sm text-white/70"
        >
          Prefer to estimate first?{" "}
          <a href="/calculators" className="font-semibold text-accent underline-offset-2 hover:underline">
            Try our free calculators
          </a>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/20 bg-white/10 px-4 py-4 backdrop-blur-md"
            >
              <p className="font-display text-2xl font-bold text-accent sm:text-3xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
