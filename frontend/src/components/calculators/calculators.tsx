"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5 text-sm">
      <span className="font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-secondary";

export function HealthCalculator() {
  const [age, setAge] = useState(30);
  const [members, setMembers] = useState(2);
  const [cover, setCover] = useState(500000);
  const estimate = useMemo(() => {
    const base = cover * 0.012;
    const ageFactor = 1 + Math.max(0, age - 25) * 0.015;
    const memberFactor = 1 + (members - 1) * 0.35;
    return Math.round(base * ageFactor * memberFactor);
  }, [age, members, cover]);

  return (
    <div className="space-y-4">
      <Field label="Age of eldest member">
        <input type="number" min={18} max={80} value={age} onChange={(e) => setAge(+e.target.value)} className={inputClass} />
      </Field>
      <Field label="Number of members">
        <input type="number" min={1} max={8} value={members} onChange={(e) => setMembers(+e.target.value)} className={inputClass} />
      </Field>
      <Field label="Sum insured (₹)">
        <input type="number" step={100000} min={100000} value={cover} onChange={(e) => setCover(+e.target.value)} className={inputClass} />
      </Field>
      <Result label="Indicative annual premium" value={estimate} />
    </div>
  );
}

export function VehicleCalculator() {
  const [idv, setIdv] = useState(500000);
  const [year, setYear] = useState(2022);
  const [type, setType] = useState<"car" | "bike">("car");
  const estimate = useMemo(() => {
    const age = Math.max(0, new Date().getFullYear() - year);
    const rate = type === "car" ? 0.028 : 0.018;
    return Math.round(idv * rate * (1 + age * 0.04));
  }, [idv, year, type]);

  return (
    <div className="space-y-4">
      <Field label="Vehicle type">
        <select value={type} onChange={(e) => setType(e.target.value as "car" | "bike")} className={inputClass}>
          <option value="car">Car</option>
          <option value="bike">Bike</option>
        </select>
      </Field>
      <Field label="IDV (₹)">
        <input type="number" value={idv} onChange={(e) => setIdv(+e.target.value)} className={inputClass} />
      </Field>
      <Field label="Manufacturing year">
        <input type="number" min={2005} max={new Date().getFullYear()} value={year} onChange={(e) => setYear(+e.target.value)} className={inputClass} />
      </Field>
      <Result label="Indicative comprehensive premium" value={estimate} />
    </div>
  );
}

export function LifeCalculator() {
  const [age, setAge] = useState(32);
  const [cover, setCover] = useState(5000000);
  const [term, setTerm] = useState(25);
  const estimate = useMemo(() => {
    const rate = 0.0018 + Math.max(0, age - 25) * 0.00008;
    return Math.round(cover * rate * (term / 30));
  }, [age, cover, term]);

  return (
    <div className="space-y-4">
      <Field label="Age">
        <input type="number" min={18} max={65} value={age} onChange={(e) => setAge(+e.target.value)} className={inputClass} />
      </Field>
      <Field label="Cover amount (₹)">
        <input type="number" step={500000} value={cover} onChange={(e) => setCover(+e.target.value)} className={inputClass} />
      </Field>
      <Field label="Policy term (years)">
        <input type="number" min={5} max={40} value={term} onChange={(e) => setTerm(+e.target.value)} className={inputClass} />
      </Field>
      <Result label="Indicative annual premium" value={estimate} />
    </div>
  );
}

export function EmiCalculator() {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(10.5);
  const [months, setMonths] = useState(36);
  const emi = useMemo(() => {
    const r = rate / 12 / 100;
    if (r === 0) return principal / months;
    return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  }, [principal, rate, months]);

  return (
    <div className="space-y-4">
      <Field label="Loan amount (₹)">
        <input type="number" value={principal} onChange={(e) => setPrincipal(+e.target.value)} className={inputClass} />
      </Field>
      <Field label="Interest rate (% p.a.)">
        <input type="number" step={0.1} value={rate} onChange={(e) => setRate(+e.target.value)} className={inputClass} />
      </Field>
      <Field label="Tenure (months)">
        <input type="number" value={months} onChange={(e) => setMonths(+e.target.value)} className={inputClass} />
      </Field>
      <Result label="Estimated EMI" value={Math.round(emi)} />
    </div>
  );
}

export function EligibilityCalculator() {
  const [income, setIncome] = useState(50000);
  const [obligations, setObligations] = useState(10000);
  const [multiplier, setMultiplier] = useState(20);
  const eligible = useMemo(() => {
    const surplus = Math.max(0, income - obligations);
    return Math.round(surplus * multiplier);
  }, [income, obligations, multiplier]);

  return (
    <div className="space-y-4">
      <Field label="Monthly income (₹)">
        <input type="number" value={income} onChange={(e) => setIncome(+e.target.value)} className={inputClass} />
      </Field>
      <Field label="Existing EMI / obligations (₹)">
        <input type="number" value={obligations} onChange={(e) => setObligations(+e.target.value)} className={inputClass} />
      </Field>
      <Field label="Income multiplier">
        <input type="number" min={10} max={60} value={multiplier} onChange={(e) => setMultiplier(+e.target.value)} className={inputClass} />
      </Field>
      <Result label="Indicative eligibility" value={eligible} />
    </div>
  );
}

function Result({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-primary/5 p-4 dark:bg-white/5">
      <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
      <p className="font-display mt-1 text-2xl font-bold text-primary dark:text-accent">
        {formatCurrency(value)}
      </p>
      <p className="mt-2 text-xs text-muted">
        Estimate only. Final premiums/eligibility depend on underwriting and partner policies.
      </p>
      <Button href="/contact" size="sm" className="mt-3">
        Get Free Consultation
      </Button>
    </div>
  );
}
