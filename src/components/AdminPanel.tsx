"use client";

import {
  loginAdmin,
  logoutAdmin,
  saveSeason,
  type AdminState,
} from "@/app/actions/admin";
import type { Season } from "@/content/season";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useTransition } from "react";

function breakLines(breaks: { dates: string; name: string }[]) {
  return breaks.map((b) => `${b.dates} | ${b.name}`).join("\n");
}

export function AdminLogin() {
  const router = useRouter();
  const [state, action, pending] = useActionState(
    loginAdmin,
    null as AdminState,
  );

  useEffect(() => {
    if (state?.ok) router.refresh();
  }, [state, router]);

  return (
    <form action={action} className="form max-w-md">
      <label>
        Heslo administrace
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
        />
      </label>
      {state && !state.ok ? (
        <p className="form-err" role="status">
          {state.message}
        </p>
      ) : null}
      <button type="submit" className="btn" disabled={pending}>
        {pending ? "Přihlašuji…" : "Přihlásit"}
      </button>
    </form>
  );
}

export function AdminEditor({ season }: { season: Season }) {
  const router = useRouter();
  const [state, action, pending] = useActionState(
    saveSeason,
    null as AdminState,
  );
  const [loggingOut, startLogout] = useTransition();

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 text-sm text-[var(--ink-soft)]">
          Úpravy se uloží do webu přes GitHub (zdarma, bez databáze). Po uložení
          Vercel stránku přestaví.
        </p>
        <button
          type="button"
          className="btn-ghost"
          disabled={loggingOut}
          onClick={() =>
            startLogout(async () => {
              await logoutAdmin();
              router.refresh();
            })
          }
        >
          Odhlásit
        </button>
      </div>

      <form action={action} className="form space-y-8">
        <section className="space-y-3">
          <h2 className="m-0 text-lg font-semibold text-[var(--ink)]">
            Obecné
          </h2>
          <label>
            Školní rok
            <input name="label" defaultValue={season.label} required />
          </label>
          <label>
            Nadpis rozvrhu
            <input
              name="scheduleTitle"
              defaultValue={season.scheduleTitle}
              required
            />
          </label>
          <label>
            Místo (bazén)
            <input name="venue" defaultValue={season.venue} required />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label>
              Kurzovné / pololetí (Kč)
              <input
                name="feePerTermKc"
                type="number"
                defaultValue={season.feePerTermKc}
                required
              />
            </label>
            <label>
              Záloha (Kč)
              <input
                name="depositKc"
                type="number"
                defaultValue={season.depositKc}
                required
              />
            </label>
          </div>
          <label>
            Záloha splatná do
            <input name="depositDue" defaultValue={season.depositDue} required />
          </label>
          <label>
            Poznámka k platbě
            <textarea
              name="accountNote"
              rows={2}
              defaultValue={season.accountNote}
            />
          </label>
          <label>
            Max. náhrad / pololetí
            <input
              name="maxReplacements"
              type="number"
              defaultValue={season.maxReplacements}
              required
            />
          </label>
        </section>

        <section className="space-y-4">
          <h2 className="m-0 text-lg font-semibold text-[var(--ink)]">
            Rozvrh a obsazenost
          </h2>
          <p className="m-0 text-sm text-[var(--ink-soft)]">
            Každý termín na nový řádek, např.{" "}
            <code>17.00–17.30, 2 místa</code> nebo{" "}
            <code>17.00–17.30, obsazeno</code>.
          </p>
          {season.rows.map((row, i) => (
            <fieldset
              key={row.group}
              className="space-y-2 rounded-md border border-[var(--line)] p-4"
            >
              <legend className="px-1 font-semibold text-[var(--ink)]">
                Skupina {i + 1}
              </legend>
              <label>
                Název
                <input
                  name={`row_${i}_group`}
                  defaultValue={row.group}
                  required
                />
              </label>
              <label>
                Úterý
                <textarea
                  name={`row_${i}_tuesday`}
                  rows={3}
                  defaultValue={row.tuesday.join("\n")}
                />
              </label>
              <label>
                Čtvrtek
                <textarea
                  name={`row_${i}_thursday`}
                  rows={3}
                  defaultValue={row.thursday.join("\n")}
                />
              </label>
            </fieldset>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="m-0 text-lg font-semibold text-[var(--ink)]">
            Organizace pololetí
          </h2>
          <p className="m-0 text-sm text-[var(--ink-soft)]">
            Přestávky: jeden řádek = <code>datum | název</code>
          </p>
          {season.terms.map((term, i) => (
            <fieldset
              key={term.name}
              className="space-y-2 rounded-md border border-[var(--line)] p-4"
            >
              <legend className="px-1 font-semibold text-[var(--ink)]">
                {term.name}
              </legend>
              <label>
                Název
                <input
                  name={`term_${i}_name`}
                  defaultValue={term.name}
                  required
                />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label>
                  Od
                  <input
                    name={`term_${i}_from`}
                    defaultValue={term.from}
                    required
                  />
                </label>
                <label>
                  Do
                  <input name={`term_${i}_to`} defaultValue={term.to} required />
                </label>
              </div>
              <label>
                Neplaveme
                <textarea
                  name={`term_${i}_breaks`}
                  rows={3}
                  defaultValue={breakLines(term.breaks)}
                />
              </label>
            </fieldset>
          ))}
        </section>

        {state ? (
          <p className={state.ok ? "form-ok" : "form-err"} role="status">
            {state.message}
          </p>
        ) : null}

        <button type="submit" className="btn" disabled={pending}>
          {pending ? "Ukládám…" : "Uložit změny na web"}
        </button>
      </form>
    </div>
  );
}
