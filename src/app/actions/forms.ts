"use server";

import { site } from "@/lib/site";

export type FormState = {
  ok: boolean;
  message: string;
} | null;

function text(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

function recipients() {
  const raw = process.env.FORM_TO ?? site.formEmail;
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

async function notifySheet(payload: Record<string, string>) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, receivedAt: new Date().toISOString() }),
    });
  } catch {
    // Tabulka je záloha — e-mail má přednost.
  }
}

async function sendMail(subject: string, body: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return {
      ok: false as const,
      message:
        "Odesílání zatím není nastavené. Napište prosím na " +
        site.email +
        " nebo " +
        site.formEmail +
        ".",
    };
  }

  const to = recipients();
  const from =
    process.env.FORM_FROM ??
    "Plavecká škola Lavia <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      text: body,
      reply_to: replyTo || undefined,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("Resend send failed", res.status, detail);
    return {
      ok: false as const,
      message:
        "Během odesílání zprávy nastala chyba. Zkuste to prosím později.",
    };
  }

  return {
    ok: true as const,
    message: "Děkujeme Vám. Vaše zpráva byla úspěšně odeslána.",
  };
}

export async function sendContact(
  _prev: FormState,
  form: FormData,
): Promise<FormState> {
  if (text(form, "website")) {
    return { ok: true, message: "Děkujeme Vám. Vaše zpráva byla úspěšně odeslána." };
  }

  const name = text(form, "name");
  const email = text(form, "email");
  const message = text(form, "message");

  if (!name || !email || !message) {
    return { ok: false, message: "Vyplňte prosím jméno, e-mail i zprávu." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "Zadaná e-mailová adresa není platná." };
  }

  const body = `Od: ${name} <${email}>\n\nZpráva:\n${message}\n`;
  const result = await sendMail(
    "Plavání Lavia Brno | KONTAKT",
    body,
    email,
  );
  if (result.ok) {
    await notifySheet({
      type: "kontakt",
      name,
      email,
      message,
    });
  }
  return result;
}

export async function sendPrihlaska(
  _prev: FormState,
  form: FormData,
): Promise<FormState> {
  if (text(form, "website")) {
    return { ok: true, message: "Děkujeme Vám. Vaše zpráva byla úspěšně odeslána." };
  }

  const childName = text(form, "childName");
  const childBirth = text(form, "childBirth");
  const group = text(form, "group");
  const term = text(form, "term");
  const parentName = text(form, "parentName");
  const parentPhone = text(form, "parentPhone");
  const parentEmail = text(form, "parentEmail");
  const consent = text(form, "consent");

  if (
    !childName ||
    !childBirth ||
    !group ||
    !term ||
    !parentName ||
    !parentPhone ||
    !parentEmail
  ) {
    return { ok: false, message: "Vyplňte prosím všechna povinná pole." };
  }
  if (!consent) {
    return {
      ok: false,
      message: "Před odesláním je nutný souhlas s pravidly PŠ Lavia.",
    };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parentEmail)) {
    return { ok: false, message: "Zadaná e-mailová adresa není platná." };
  }

  const body = [
    "Dítě",
    `Jméno: ${childName}`,
    `Datum narození: ${childBirth}`,
    `Skupinka: ${group}`,
    `Termín: ${term}`,
    "",
    "Zákonný zástupce",
    `Jméno: ${parentName}`,
    `Telefon: ${parentPhone}`,
    `E-mail: ${parentEmail}`,
    `Souhlas s pravidly: ano`,
  ].join("\n");

  const result = await sendMail(
    "Přihláška | Plavání Lavia Brno",
    body,
    parentEmail,
  );
  if (result.ok) {
    await notifySheet({
      type: "prihlaska",
      childName,
      childBirth,
      group,
      term,
      parentName,
      parentPhone,
      parentEmail,
    });
  }
  return result;
}
