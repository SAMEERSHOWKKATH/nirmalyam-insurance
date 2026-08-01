"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";

export default function AppointmentPage() {
  const [done, setDone] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Appointments"
        title="Book a Free Consultation"
        description="Choose a preferred time and our advisors in Alathur will confirm your appointment."
      />
      <section className="section-pad bg-background">
        <div className="container-narrow max-w-xl">
          {done ? (
            <div className="rounded-2xl border border-secondary/30 bg-secondary/10 p-8 text-center text-secondary">
              Appointment request received. We will confirm shortly via phone or WhatsApp.
            </div>
          ) : (
            <form
              className="grid gap-4 rounded-2xl border border-border bg-surface p-6 shadow-[var(--shadow-soft)]"
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
            >
              <input
                required
                name="name"
                placeholder="Full name"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
              />
              <input
                required
                name="phone"
                type="tel"
                placeholder="Phone"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
              />
              <input
                required
                name="datetime"
                type="datetime-local"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
              />
              <select
                name="service"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
                defaultValue="Health Insurance"
              >
                <option>Health Insurance</option>
                <option>Vehicle Insurance</option>
                <option>Life Insurance</option>
                <option>Claims Assistance</option>
                <option>Passport / PAN</option>
                <option>Loan Advisory</option>
              </select>
              <textarea
                name="notes"
                rows={4}
                placeholder="Notes (optional)"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
              />
              <Button type="submit" size="lg">
                Book Appointment
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
