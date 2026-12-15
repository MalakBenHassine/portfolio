"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { profile } from "@/data/profile";
import { buttonClasses } from "@/lib/buttonStyles";
import { cn } from "@/lib/cn";

type FormStatus = "idle" | "submitting" | "sent" | "mail-client" | "error";

const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

const statusMessages: Record<Exclude<FormStatus, "idle" | "submitting">, string> = {
  sent: "Thanks — your message has been delivered. I'll get back to you soon.",
  "mail-client": "Your email app should now be open with the message ready to send.",
  error: `Something went wrong. Please email me directly at ${profile.email}.`,
};

const inputClasses =
  "mt-1.5 block w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-[15px] text-ink placeholder:text-muted focus:border-accent focus:outline-none";

function readField(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
}

/** Sends through Formspree when configured, otherwise opens the visitor's email app. */
export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (!formspreeId) {
      const name = readField(data, "name");
      const email = readField(data, "email");
      const message = readField(data, "message");
      const subject = encodeURIComponent(`Portfolio contact — ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("mail-client");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Formspree responded with ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const isSubmitting = status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => (status === "sent" || status === "error") && setStatus("idle")}
      className="card p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm text-muted">
            Name
          </label>
          <input id="contact-name" name="name" type="text" required autoComplete="name" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm text-muted">
            Email
          </label>
          <input id="contact-email" name="email" type="email" required autoComplete="email" className={inputClasses} />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="text-sm text-muted">
          Message
        </label>
        <textarea id="contact-message" name="message" required minLength={10} rows={5} className={cn(inputClasses, "resize-y")} />
      </div>

      {/* Honeypot: hidden from people, filled in by bots */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="contact-gotcha">Leave this field empty</label>
        <input id="contact-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={isSubmitting} className={buttonClasses("primary", "disabled:cursor-wait")}>
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-muted">
          {status === "idle" || isSubmitting ? "" : statusMessages[status]}
        </p>
      </div>
    </form>
  );
}
