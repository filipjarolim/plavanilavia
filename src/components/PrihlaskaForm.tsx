"use client";

import { sendPrihlaska, type FormState } from "@/app/actions/forms";
import { season } from "@/content/season";
import Link from "next/link";
import { useActionState } from "react";

export function PrihlaskaForm() {
  const [state, action, pending] = useActionState(
    sendPrihlaska,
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

      <h2 className="form-heading">Dítě</h2>
      <label>
        Jméno a příjmení dítěte
        <input type="text" name="childName" required autoComplete="off" />
      </label>
      <label>
        Datum narození dítěte
        <input type="date" name="childBirth" required />
      </label>
      <label>
        Zvolená skupinka
        <select name="group" required defaultValue="">
          <option value="" disabled>
            Zvolte prosím možnost
          </option>
          {season.groups.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </label>
      <label>
        Zvolený termín
        <input
          type="text"
          name="term"
          required
          placeholder="např. čtvrtek 17.00"
        />
      </label>

      <h2 className="form-heading">Zákonný zástupce</h2>
      <label>
        Jméno a příjmení rodiče (zákonného zástupce)
        <input type="text" name="parentName" required autoComplete="name" />
      </label>
      <label>
        Telefon rodiče (zákonného zástupce)
        <input type="tel" name="parentPhone" required autoComplete="tel" />
      </label>
      <label>
        E-mail rodiče (zákonného zástupce)
        <input type="email" name="parentEmail" required autoComplete="email" />
      </label>
      <label className="form-check">
        <input type="checkbox" name="consent" value="ano" required />
        <span>
          Souhlasím s provozními podmínkami (
          <Link href="/pravidla">pravidly</Link>) PŠ Lavia
        </span>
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
