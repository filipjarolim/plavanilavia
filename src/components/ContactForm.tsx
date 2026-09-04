"use client";

import { sendContact, type FormState } from "@/app/actions/forms";
import { useActionState } from "react";

export function ContactForm() {
  const [state, action, pending] = useActionState(
    sendContact,
    null as FormState,
  );

  return (
    <form action={action} className="form">
      <p className="hp" aria-hidden="true">
        <label>
          Web
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <label>
        Vaše jméno a příjmení (vyžadováno)
        <input type="text" name="name" required autoComplete="name" />
      </label>
      <label>
        Váš e-mail (vyžadováno)
        <input type="email" name="email" required autoComplete="email" />
      </label>
      <label>
        Vaše zpráva
        <textarea name="message" rows={6} required />
      </label>
      {state ? (
        <p className={state.ok ? "form-ok" : "form-err"} role="status">
          {state.message}
        </p>
      ) : null}
      <button type="submit" className="btn" disabled={pending}>
        {pending ? "Odesílám…" : "Odeslat"}
      </button>
    </form>
  );
}
