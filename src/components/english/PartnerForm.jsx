"use client";

import { useRef, useState } from "react";
import { HiCheckCircle, HiExclamationTriangle } from "react-icons/hi2";
import { contactApi } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";

const EMPTY = { institution: "", contactName: "", contactRole: "", email: "", groupSize: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function fieldClasses(hasError) {
  return `w-full rounded-lg border bg-white px-4 py-3 text-sm text-heading outline-none transition focus:ring-2 ${
    hasError ? "border-red-400 focus:ring-red-100" : "border-border focus:border-brand focus:ring-brand/15"
  }`;
}

/**
 * Partner (institutional) inquiry. Submits through the existing contact
 * endpoint with inquiryType "partner"; the server enforces the same required
 * fields, so this validation only gives faster feedback.
 */
export default function PartnerForm({ copy }) {
  const { locale } = useLanguage();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [formError, setFormError] = useState("");
  // Set synchronously, so a second click in the same tick cannot start a second submission.
  const inFlight = useRef(false);

  const update = (field) => (event) => {
    const { value } = event.target;
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => (previous[field] ? { ...previous, [field]: undefined } : previous));
  };

  function validate() {
    const next = {};
    const groupSize = Number(values.groupSize);
    if (values.institution.trim().length < 2) next.institution = copy.errors.institution;
    if (values.contactName.trim().length < 2) next.contactName = copy.errors.contactName;
    if (values.contactRole.trim().length < 2) next.contactRole = copy.errors.contactRole;
    if (!EMAIL_PATTERN.test(values.email.trim())) next.email = copy.errors.email;
    if (!Number.isInteger(groupSize) || groupSize < 1 || groupSize > 100000) next.groupSize = copy.errors.groupSize;
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    setFormError("");
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      // One announced summary (role="alert") plus focus on the first invalid field,
      // so screen-reader users hear that the form failed.
      setFormError(copy.errors.summary);
      setStatus("error");
      const firstInvalid = fields.find((field) => nextErrors[field.key]);
      if (firstInvalid) document.getElementById(`partner-${firstInvalid.key}`)?.focus();
      return;
    }
    setErrors({});
    inFlight.current = true;
    setStatus("submitting");

    const institution = values.institution.trim();
    const role = values.contactRole.trim();
    const size = Number(values.groupSize);
    try {
      await contactApi.submit({
        name: values.contactName.trim(),
        email: values.email.trim(),
        organization: institution,
        inquiryType: "partner",
        contactRole: role,
        groupSize: size,
        subject: "English Academy partnership request",
        message: `Partnership request from ${institution}. Contact role: ${role}. Estimated group size: ${size}.`,
        locale,
      });
      setStatus("success");
      setValues(EMPTY);
    } catch (caught) {
      // Server messages are English-only and can expose internals, so show translated copy only.
      setFormError(caught?.status === 429 ? copy.rateLimited : copy.error);
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-800">
        <HiCheckCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        {copy.success}
      </div>
    );
  }

  const fields = [
    { key: "institution", label: copy.fields.institution, type: "text", span: true },
    { key: "contactName", label: copy.fields.contactName, type: "text" },
    { key: "contactRole", label: copy.fields.contactRole, type: "text" },
    { key: "email", label: copy.fields.email, type: "email" },
    { key: "groupSize", label: copy.fields.groupSize, type: "number", min: 1, max: 100000 },
  ];

  return (
    <section id="partner-form" aria-labelledby="partner-form-title" className="scroll-mt-24 rounded-2xl border border-border bg-white p-6 sm:p-8">
      <h2 id="partner-form-title" className="text-2xl font-bold text-heading">{copy.title}</h2>
      <p className="mt-2 text-sm text-body">{copy.intro}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.key} className={field.span ? "sm:col-span-2" : ""}>
            <label htmlFor={`partner-${field.key}`} className="mb-1.5 block text-sm font-semibold text-heading">
              {field.label} <span aria-hidden="true" className="text-red-600">*</span>
            </label>
            <input
              id={`partner-${field.key}`}
              name={field.key}
              type={field.type}
              min={field.min}
              max={field.max}
              value={values[field.key]}
              onChange={update(field.key)}
              required
              aria-invalid={Boolean(errors[field.key])}
              aria-describedby={errors[field.key] ? `partner-${field.key}-error` : undefined}
              className={fieldClasses(Boolean(errors[field.key]))}
            />
            {errors[field.key] && (
              <p id={`partner-${field.key}-error`} className="mt-1.5 text-xs text-red-600">
                {errors[field.key]}
              </p>
            )}
          </div>
        ))}

        {status === "error" && formError && (
          <div role="alert" className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:col-span-2">
            <HiExclamationTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
            {formError}
          </div>
        )}

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {status === "submitting" ? copy.submitting : copy.submit}
          </button>
        </div>
      </form>
    </section>
  );
}
