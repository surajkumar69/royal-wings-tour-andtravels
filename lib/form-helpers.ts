import type { FormEvent } from "react";
import { buildWhatsAppUrl } from "@/lib/site-config";

export interface WhatsAppSubmissionState {
  url: string;
  summary: string;
}

/**
 * Syncs `aria-invalid` after user interaction (`blur` / `invalid`) and clears
 * it on `input` once the field satisfies native HTML constraints.
 */
export function handleFieldBlur(el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
  if (!el.checkValidity) return;
  const isValid = el.validity.valid;
  el.setAttribute("aria-invalid", isValid ? "false" : "true");
  el.classList.toggle("user-invalid-fallback", !isValid);
}

export function handleFieldInput(el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
  if (el.getAttribute("aria-invalid") === "true" && el.validity.valid) {
    el.setAttribute("aria-invalid", "false");
    el.classList.remove("user-invalid-fallback");
  }
}

/**
 * Validates the form using native browser constraints, focuses the first invalid
 * control if invalid, or builds the WhatsApp enquiry URL and opens it safely.
 */
export function submitToWhatsApp(
  event: FormEvent<HTMLFormElement>,
  buildMessage: (data: FormData) => string
): WhatsAppSubmissionState | null {
  event.preventDefault();
  const form = event.currentTarget;

  const controls: Array<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement> = [];
  for (let i = 0; i < form.elements.length; i++) {
    const el = form.elements.item(i);
    if (
      el instanceof HTMLInputElement ||
      el instanceof HTMLSelectElement ||
      el instanceof HTMLTextAreaElement
    ) {
      controls.push(el);
    }
  }

  let firstInvalid: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null = null;
  for (const control of controls) {
    const valid = control.validity.valid;
    control.setAttribute("aria-invalid", valid ? "false" : "true");
    control.classList.toggle("user-invalid-fallback", !valid);
    if (!valid && !firstInvalid) {
      firstInvalid = control;
    }
  }

  if (firstInvalid) {
    firstInvalid.focus();
    firstInvalid.reportValidity();
    return null;
  }

  const formData = new FormData(form);
  const message = buildMessage(formData);
  const url = buildWhatsAppUrl(message);

  window.open(url, "_blank", "noopener,noreferrer");
  return { url, summary: message };
}
