"use client";

import Image from "next/image";
import { useActionState, useEffect, useId, useRef, useState } from "react";
import { submitInquiry } from "@/app/actions/contact";
import { Arrow } from "@/components/ui/arrow";
import {
  budgetOptions,
  initialContactState,
  needOptions,
  needValues,
  type ContactState,
} from "@/lib/contact";

export function ContactForm() {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(
    submitInquiry,
    initialContactState,
  );
  const [editing, setEditing] = useState(false);
  const formId = useId();
  const startedRef = useRef<HTMLInputElement>(null);
  const needRef = useRef<HTMLSelectElement>(null);
  const showSuccess = state.status === "success" && !editing;

  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
    const intent = new URLSearchParams(window.location.search).get("intent");
    if (
      needRef.current &&
      intent &&
      (needValues as readonly string[]).includes(intent)
    ) {
      needRef.current.value = intent;
    }
  }, []);

  useEffect(() => {
    if (state.status !== "error" || !state.fieldErrors) return;
    const first = Object.keys(state.fieldErrors)[0];
    if (!first) return;
    document.getElementById(`${formId}-${first}`)?.focus();
  }, [state, formId]);

  const errorFor = (field: string) => state.fieldErrors?.[field as keyof NonNullable<ContactState["fieldErrors"]>];

  if (showSuccess) {
    return (
      <div className="form-success">
        <Image
          src="/images/lena/lena-photo.webp"
          alt=""
          width={989}
          height={1024}
          className="happy-lena"
        />
        <p role="status">{state.message}</p>
        <button
          type="button"
          className="btn btn-secondary is-on-dark"
          onClick={() => setEditing(true)}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" action={formAction} noValidate onSubmit={() => setEditing(false)}>
      <div className="honeypot" aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />

      <div className="form-row">
        <Field
          id={`${formId}-name`}
          name="name"
          label="Name"
          error={errorFor("name")}
          autoComplete="name"
          required
        />
        <Field
          id={`${formId}-email`}
          name="email"
          label="Email"
          type="email"
          error={errorFor("email")}
          autoComplete="email"
          required
        />
      </div>

      <div className="field">
        <label htmlFor={`${formId}-need`}>What do you need?</label>
        <select
          ref={needRef}
          id={`${formId}-need`}
          name="need"
          defaultValue=""
          required
          aria-required="true"
          aria-invalid={errorFor("need") ? true : undefined}
          aria-describedby={errorFor("need") ? `${formId}-need-error` : undefined}
        >
          <option value="">Select a service</option>
          {needOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errorFor("need") ? (
          <p id={`${formId}-need-error`} className="field-error">
            {errorFor("need")}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor={`${formId}-budget`}>Estimated budget</label>
        <select id={`${formId}-budget`} name="budget" defaultValue="">
          <option value="">Optional</option>
          {budgetOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <Field
        id={`${formId}-details`}
        name="details"
        label="Project details"
        error={errorFor("details")}
        multiline
        required
      />

      <div className="form-footer">
        <button type="submit" className="btn btn-accent" disabled={pending}>
          {pending ? "Sending" : "Send message"} {!pending ? <Arrow /> : null}
        </button>
        <p id={`${formId}-status`} role="status" aria-live="polite">
          {state.status === "error" ? state.message : ""}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  error,
  type = "text",
  autoComplete,
  multiline = false,
  required = false,
}: {
  id: string;
  name: string;
  label: string;
  error?: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  required?: boolean;
}) {
  const describedBy = error ? `${id}-error` : undefined;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={4}
          required={required}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
      )}
      {error ? (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
