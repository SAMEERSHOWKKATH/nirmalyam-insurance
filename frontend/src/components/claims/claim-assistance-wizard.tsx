"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Loader2,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  API_BASE,
  CLAIM_DOC_TYPES,
  CLAIM_TYPES,
  ClaimFormState,
  INSURERS,
  POLICY_TYPES,
  UploadItem,
  emptyClaimForm,
  isValidEmail,
  isValidMobile,
  validateFile,
} from "@/lib/claims";

const STEPS = [
  "Personal Info",
  "Policy Info",
  "Claim Info",
  "Documents",
  "Review & Submit",
];

type Props = {
  open: boolean;
  onClose: () => void;
};

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-left">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-secondary";

export function ClaimAssistanceWizard({ open, onClose }: Props) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<ClaimFormState>(emptyClaimForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [successId, setSuccessId] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [activeDocType, setActiveDocType] = useState<string>("policy_copy");

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !submitting) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, submitting]);

  useEffect(() => {
    if (open) {
      setStep(0);
      setForm(emptyClaimForm());
      setErrors({});
      setUploads([]);
      setSubmitError("");
      setSuccessId("");
      setWhatsappUrl("");
    }
  }, [open]);

  const setField = <K extends keyof ClaimFormState>(key: K, value: ClaimFormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  const validateStep = useCallback(
    (s: number) => {
      const next: Record<string, string> = {};
      if (s === 0) {
        if (!form.full_name.trim()) next.full_name = "Full name is required";
        if (!isValidMobile(form.mobile)) next.mobile = "Enter a valid 10-digit Indian mobile";
        if (!isValidEmail(form.email)) next.email = "Enter a valid email address";
        if (!form.address.trim()) next.address = "Address is required";
      }
      if (s === 1) {
        if (!form.insurance_company.trim()) next.insurance_company = "Insurance company required";
        if (!form.policy_number.trim()) next.policy_number = "Policy number required";
        if (!form.policy_type.trim()) next.policy_type = "Policy type required";
        if (!form.policy_holder_name.trim()) next.policy_holder_name = "Policy holder name required";
      }
      if (s === 2) {
        if (!form.claim_type) next.claim_type = "Select claim type";
        if (!form.incident_date) next.incident_date = "Incident date required";
        if (!form.incident_location.trim()) next.incident_location = "Location required";
        if (form.description.trim().length < 20)
          next.description = "Please describe the incident in at least 20 characters";
      }
      if (s === 3) {
        const required = CLAIM_DOC_TYPES.filter((d) => d.required).map((d) => d.value);
        for (const r of required) {
          if (!uploads.some((u) => u.docType === r && !u.error)) {
            next.documents = `Please upload: ${CLAIM_DOC_TYPES.find((d) => d.value === r)?.label}`;
            break;
          }
        }
        if (uploads.some((u) => u.error)) next.documents = "Remove invalid files before continuing";
      }
      setErrors(next);
      return Object.keys(next).length === 0;
    },
    [form, uploads]
  );

  const addFiles = (fileList: FileList | File[], docType = activeDocType) => {
    const files = Array.from(fileList);
    const items: UploadItem[] = files.map((file) => {
      const err = validateFile(file);
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const isImage = file.type.startsWith("image/");
      return {
        id,
        docType,
        file,
        previewUrl: isImage ? URL.createObjectURL(file) : undefined,
        progress: err ? 0 : 100,
        error: err || undefined,
      };
    });
    setUploads((prev) => [...prev, ...items]);
    setErrors((e) => {
      const n = { ...e };
      delete n.documents;
      return n;
    });
  };

  const removeUpload = (id: string) => {
    setUploads((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const progressPct = useMemo(() => ((step + 1) / STEPS.length) * 100, [step]);

  const submit = async () => {
    if (!validateStep(3) && step === 3) return;
    if (!validateStep(4) && step < 4) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      const mobile = form.mobile.replace(/\D/g, "").slice(-10);
      fd.set("mobile", mobile);
      uploads
        .filter((u) => !u.error)
        .forEach((u) => {
          fd.append("files", u.file);
          fd.append("doc_types", u.docType);
        });

      const res = await fetch(`${API_BASE}/insurance/claim-assistance/`, {
        method: "POST",
        body: fd,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg =
          data.detail ||
          data.mobile?.[0] ||
          data.email?.[0] ||
          data.non_field_errors?.[0] ||
          "Submission failed. Please try again.";
        throw new Error(typeof msg === "string" ? msg : "Submission failed");
      }
      setSuccessId(data.claim_id || "Submitted");
      if (data.whatsapp_url) {
        setWhatsappUrl(data.whatsapp_url);
        window.open(data.whatsapp_url, "_blank", "noopener,noreferrer");
      }
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[80] flex items-stretch justify-center bg-slate-950/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="claim-assist-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
          className="relative flex h-[100svh] w-full max-w-4xl flex-col overflow-hidden bg-white shadow-2xl sm:my-4 sm:h-[min(920px,94svh)] sm:rounded-3xl"
        >
          <header className="border-b border-border bg-primary px-4 py-4 text-white sm:px-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-highlight">
                  Nirmalyam Insurance
                </p>
                <h2 id="claim-assist-title" className="font-display text-xl font-bold sm:text-2xl">
                  Claim Assistance
                </h2>
                <p className="mt-1 text-sm text-white/75">
                  Step {step + 1} of {STEPS.length}: {STEPS[step]}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-white/10 p-2 hover:bg-white/20"
                aria-label="Close"
                disabled={submitting}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
              <motion.div
                className="h-full rounded-full bg-accent"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35 }}
              />
            </div>
            <div className="mt-3 hidden gap-2 sm:flex">
              {STEPS.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    if (i < step) setStep(i);
                  }}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    i === step
                      ? "bg-white text-primary"
                      : i < step
                        ? "bg-secondary/30 text-white"
                        : "bg-white/10 text-white/60"
                  }`}
                >
                  {i + 1}. {label}
                </button>
              ))}
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
            {successId ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-16 w-16 text-secondary" />
                <h3 className="font-display mt-4 text-2xl font-bold text-primary">
                  Claim Assistance Submitted
                </h3>
                <p className="mt-2 max-w-md text-muted">
                  Your request is under <strong>Pending Review</strong>. Save your Claim ID for
                  follow-up.
                </p>
                <p className="mt-4 rounded-full bg-primary/10 px-5 py-2 font-display text-lg font-bold text-primary">
                  {successId}
                </p>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
                  >
                    Send full details on WhatsApp
                  </a>
                )}
                <p className="mt-3 max-w-sm text-xs text-muted">
                  WhatsApp opens with the complete claim summary for our team (+91 62381 55582).
                  Tap Send to notify us.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                {step === 0 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full Name *" error={errors.full_name}>
                      <input
                        className={inputClass}
                        value={form.full_name}
                        onChange={(e) => setField("full_name", e.target.value)}
                        autoComplete="name"
                      />
                    </Field>
                    <Field label="Mobile Number *" error={errors.mobile}>
                      <input
                        className={inputClass}
                        value={form.mobile}
                        onChange={(e) => setField("mobile", e.target.value)}
                        inputMode="tel"
                        placeholder="10-digit mobile"
                      />
                    </Field>
                    <Field label="Email Address *" error={errors.email}>
                      <input
                        className={inputClass}
                        type="email"
                        value={form.email}
                        onChange={(e) => setField("email", e.target.value)}
                        autoComplete="email"
                      />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Address *" error={errors.address}>
                        <textarea
                          className={inputClass}
                          rows={3}
                          value={form.address}
                          onChange={(e) => setField("address", e.target.value)}
                        />
                      </Field>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Insurance Company *" error={errors.insurance_company}>
                      <select
                        className={inputClass}
                        value={form.insurance_company}
                        onChange={(e) => setField("insurance_company", e.target.value)}
                      >
                        <option value="">Select company</option>
                        {INSURERS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Policy Number *" error={errors.policy_number}>
                      <input
                        className={inputClass}
                        value={form.policy_number}
                        onChange={(e) => setField("policy_number", e.target.value)}
                      />
                    </Field>
                    <Field label="Policy Type *" error={errors.policy_type}>
                      <select
                        className={inputClass}
                        value={form.policy_type}
                        onChange={(e) => setField("policy_type", e.target.value)}
                      >
                        <option value="">Select type</option>
                        {POLICY_TYPES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Policy Holder Name *" error={errors.policy_holder_name}>
                      <input
                        className={inputClass}
                        value={form.policy_holder_name}
                        onChange={(e) => setField("policy_holder_name", e.target.value)}
                      />
                    </Field>
                  </div>
                )}

                {step === 2 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Claim Type *" error={errors.claim_type}>
                      <select
                        className={inputClass}
                        value={form.claim_type}
                        onChange={(e) => setField("claim_type", e.target.value)}
                      >
                        <option value="">Select claim type</option>
                        {CLAIM_TYPES.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Date of Incident *" error={errors.incident_date}>
                      <input
                        className={inputClass}
                        type="date"
                        max={new Date().toISOString().slice(0, 10)}
                        value={form.incident_date}
                        onChange={(e) => setField("incident_date", e.target.value)}
                      />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Incident Location *" error={errors.incident_location}>
                        <input
                          className={inputClass}
                          value={form.incident_location}
                          onChange={(e) => setField("incident_location", e.target.value)}
                        />
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="Description of Incident *" error={errors.description}>
                        <textarea
                          className={inputClass}
                          rows={5}
                          placeholder="Describe what happened, injuries/damage, hospital/police details, etc."
                          value={form.description}
                          onChange={(e) => setField("description", e.target.value)}
                        />
                      </Field>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {CLAIM_DOC_TYPES.map((d) => (
                        <button
                          key={d.value}
                          type="button"
                          onClick={() => setActiveDocType(d.value)}
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                            activeDocType === d.value
                              ? "bg-primary text-white"
                              : "bg-surface text-muted hover:bg-primary/10"
                          }`}
                        >
                          {d.label}
                          {d.required ? " *" : ""}
                        </button>
                      ))}
                    </div>

                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOver(true);
                      }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOver(false);
                        if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
                      }}
                      className={`rounded-2xl border-2 border-dashed p-8 text-center transition ${
                        dragOver
                          ? "border-secondary bg-secondary/5"
                          : "border-border bg-surface/60"
                      }`}
                    >
                      <UploadCloud className="mx-auto h-10 w-10 text-primary" />
                      <p className="mt-3 font-semibold text-foreground">
                        Drag & drop files for{" "}
                        {CLAIM_DOC_TYPES.find((d) => d.value === activeDocType)?.label}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        PDF, JPG, PNG, DOC, DOCX · Max 20 MB each
                      </p>
                      <label className="mt-4 inline-flex cursor-pointer rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white">
                        Browse files
                        <input
                          type="file"
                          className="hidden"
                          multiple
                          accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                          onChange={(e) => {
                            if (e.target.files?.length) addFiles(e.target.files);
                            e.target.value = "";
                          }}
                        />
                      </label>
                    </div>
                    {errors.documents && (
                      <p className="text-sm text-red-600">{errors.documents}</p>
                    )}

                    <ul className="space-y-2">
                      {uploads.map((u) => (
                        <li
                          key={u.id}
                          className="flex items-center gap-3 rounded-xl border border-border bg-background p-3"
                        >
                          {u.previewUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={u.previewUrl}
                              alt=""
                              className="h-12 w-12 rounded-lg object-cover"
                            />
                          ) : (
                            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                              <FileText className="h-5 w-5" />
                            </span>
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{u.file.name}</p>
                            <p className="text-xs text-muted">
                              {CLAIM_DOC_TYPES.find((d) => d.value === u.docType)?.label} ·{" "}
                              {(u.file.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                            {u.error ? (
                              <p className="text-xs text-red-600">{u.error}</p>
                            ) : (
                              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface">
                                <div
                                  className="h-full bg-secondary"
                                  style={{ width: `${u.progress}%` }}
                                />
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeUpload(u.id)}
                            className="rounded-full p-2 text-muted hover:bg-red-50 hover:text-red-600"
                            aria-label="Remove file"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    {[
                      {
                        title: "Personal Information",
                        edit: 0,
                        rows: [
                          ["Name", form.full_name],
                          ["Mobile", form.mobile],
                          ["Email", form.email],
                          ["Address", form.address],
                        ],
                      },
                      {
                        title: "Policy Information",
                        edit: 1,
                        rows: [
                          ["Insurer", form.insurance_company],
                          ["Policy No", form.policy_number],
                          ["Type", form.policy_type],
                          ["Holder", form.policy_holder_name],
                        ],
                      },
                      {
                        title: "Claim Information",
                        edit: 2,
                        rows: [
                          [
                            "Claim Type",
                            CLAIM_TYPES.find((c) => c.value === form.claim_type)?.label || "",
                          ],
                          ["Incident Date", form.incident_date],
                          ["Location", form.incident_location],
                          ["Description", form.description],
                        ],
                      },
                    ].map((section) => (
                      <div
                        key={section.title}
                        className="rounded-2xl border border-border bg-surface/50 p-4"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <h3 className="font-display font-semibold text-primary">
                            {section.title}
                          </h3>
                          <button
                            type="button"
                            className="text-xs font-semibold text-secondary hover:underline"
                            onClick={() => setStep(section.edit)}
                          >
                            Edit
                          </button>
                        </div>
                        <dl className="grid gap-2 text-sm sm:grid-cols-2">
                          {section.rows.map(([k, v]) => (
                            <div key={k} className={k === "Description" || k === "Address" ? "sm:col-span-2" : ""}>
                              <dt className="text-xs text-muted">{k}</dt>
                              <dd className="font-medium whitespace-pre-wrap">{v}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}

                    <div className="rounded-2xl border border-border bg-surface/50 p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="font-display font-semibold text-primary">
                          Uploaded Documents ({uploads.filter((u) => !u.error).length})
                        </h3>
                        <button
                          type="button"
                          className="text-xs font-semibold text-secondary hover:underline"
                          onClick={() => setStep(3)}
                        >
                          Edit
                        </button>
                      </div>
                      <ul className="space-y-1 text-sm">
                        {uploads
                          .filter((u) => !u.error)
                          .map((u) => (
                            <li key={u.id}>
                              {CLAIM_DOC_TYPES.find((d) => d.value === u.docType)?.label}:{" "}
                              {u.file.name}
                            </li>
                          ))}
                      </ul>
                    </div>

                    {submitError && (
                      <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                        {submitError}
                      </p>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          {!successId && (
            <footer className="flex items-center justify-between gap-3 border-t border-border bg-background px-4 py-4 sm:px-6">
              <button
                type="button"
                disabled={step === 0 || submitting}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-primary disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (validateStep(step)) setStep((s) => s + 1);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={submit}
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    "Submit Claim Assistance"
                  )}
                </button>
              )}
            </footer>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
